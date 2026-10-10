import os
import sys
import glob
import wave
import time
import subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
from rembg import remove, new_session

def find_intro_video():
    candidates = glob.glob("*.mp4") + glob.glob("*.mov")
    candidates = [c for c in candidates if "Character_introducing" in c or "intro" in c.lower()]
    if candidates:
        return candidates[0]
    all_vids = glob.glob("*.mp4") + glob.glob("*.mov")
    if all_vids:
        return all_vids[0]
    raise FileNotFoundError("Could not find intro video (.mp4 or .mov)")

def main():
    start_time = time.time()
    input_video = find_intro_video()
    print(f"[1/6] Found input video: {input_video}")

    os.makedirs("temp_build/raw_frames", exist_ok=True)
    os.makedirs("temp_build/alpha_frames", exist_ok=True)
    os.makedirs("temp_build/loop_alpha_frames", exist_ok=True)
    os.makedirs("temp_build/loop_paper_frames", exist_ok=True)
    os.makedirs("public/hero", exist_ok=True)

    raw_files = sorted(glob.glob("temp_build/raw_frames/frame_*.png"))
    if not raw_files:
        print("[2/6] Extracting raw cropped frames (768x960)...")
        crop_w, crop_h = 848, 1060
        crop_x, crop_y = 536, 10
        vf_crop = f"crop={crop_w}:{crop_h}:{crop_x}:{crop_y},scale=768:960,fps=24"

        subprocess.run([
            "ffmpeg", "-y",
            "-ss", "0.0",
            "-t", "10.0",
            "-i", input_video,
            "-vf", vf_crop,
            "temp_build/raw_frames/frame_%04d.png"
        ], check=True)
        raw_files = sorted(glob.glob("temp_build/raw_frames/frame_*.png"))

    total_frames = len(raw_files)
    print(f"Total raw frames: {total_frames}")

    # Check which alpha frames exist
    existing_alpha = set(os.path.basename(p) for p in glob.glob("temp_build/alpha_frames/frame_*.png"))
    needed = [i for i in range(1, total_frames + 1) if f"frame_{i:04d}.png" not in existing_alpha]
    
    if needed:
        print(f"[3/6] Generating transparent alpha masks for remaining {len(needed)} frames with rembg (u2netp)...")
        session = new_session("u2netp")

        def process_frame(idx):
            raw_p = f"temp_build/raw_frames/frame_{idx:04d}.png"
            alpha_p = f"temp_build/alpha_frames/frame_{idx:04d}.png"
            img = Image.open(raw_p)
            out = remove(img, session=session)
            out.save(alpha_p)

        with ThreadPoolExecutor(max_workers=3) as executor:
            for i, _ in enumerate(executor.map(process_frame, needed), 1):
                if i % 30 == 0 or i == len(needed):
                    print(f"  Processed {i}/{len(needed)} frames")
    else:
        print(f"[3/6] All {total_frames} transparent alpha frames already generated!")

    # 3. Create seamless video loop
    # Fade duration: 12 frames (0.5s @ 24fps)
    fade_frames = 12
    # Lead frames: from frame 13 to (total_frames - fade_frames)
    lead_start = 13
    lead_end = total_frames - fade_frames
    tail_start = lead_end + 1
    tail_end = total_frames
    head_start = 1
    head_end = fade_frames

    print(f"[4/6] Crossfading frames for seamless loop: lead {lead_start}..{lead_end}, tail {tail_start}..{tail_end} x head {head_start}..{head_end}...")
    lead_frames = [Image.open(f"temp_build/alpha_frames/frame_{i:04d}.png") for i in range(lead_start, lead_end + 1)]
    tail_frames = [np.array(Image.open(f"temp_build/alpha_frames/frame_{i:04d}.png"), dtype=np.float32) for i in range(tail_start, tail_end + 1)]
    head_frames = [np.array(Image.open(f"temp_build/alpha_frames/frame_{i:04d}.png"), dtype=np.float32) for i in range(head_start, head_end + 1)]

    blended_frames = []
    for k in range(fade_frames):
        alpha = k / float(fade_frames)
        blended = (1.0 - alpha) * tail_frames[k] + alpha * head_frames[k]
        blended = np.clip(blended, 0, 255).astype(np.uint8)
        blended_frames.append(Image.fromarray(blended, "RGBA"))

    all_loop_frames = lead_frames + blended_frames
    loop_count = len(all_loop_frames)
    print(f"Total seamless loop frames: {loop_count} ({loop_count/24.0:.3f}s)")

    # Save loop frames (both transparent RGBA and composited on #f4f2ee paper background)
    paper_color = (244, 242, 238, 255) # #f4f2ee
    for idx, f in enumerate(all_loop_frames, 1):
        f.save(f"temp_build/loop_alpha_frames/loop_{idx:04d}.png")
        
        # Paper composite for MP4 fallback
        bg = Image.new("RGBA", f.size, paper_color)
        comp = Image.alpha_composite(bg, f).convert("RGB")
        comp.save(f"temp_build/loop_paper_frames/loop_{idx:04d}.png")

    # 4. Audio loop processing
    print(f"[5/6] Building sample-accurate audio loop ({loop_count/24.0:.3f}s)...")
    raw_audio_wav = "temp_build/raw_audio.wav"
    subprocess.run([
        "ffmpeg", "-y", "-i", input_video,
        "-t", "10.0",
        "-vn", "-acodec", "pcm_s16le", "-ar", "48000", "-ac", "2",
        raw_audio_wav
    ], check=True)

    with wave.open(raw_audio_wav, "rb") as w:
        n_channels = w.getnchannels()
        sampwidth = w.getsampwidth()
        framerate = w.getframerate()
        n_frames = w.getnframes()
        raw_bytes = w.readframes(n_frames)

    audio_data = np.frombuffer(raw_bytes, dtype=np.int16).reshape(-1, n_channels)
    # Audio target matching total_frames
    target_samples = int(total_frames / 24.0 * framerate)
    audio_data = audio_data[:target_samples]
    fade_samples = int(0.5 * framerate) # 24000 samples

    N = len(audio_data)
    C = fade_samples
    lead_part = audio_data[C : N - C]
    tail_part = audio_data[N - C : N].astype(np.float64)
    head_part = audio_data[0 : C].astype(np.float64)

    alpha_weight = np.linspace(0.0, 1.0, C)[:, np.newaxis]
    blended_audio = (1.0 - alpha_weight) * tail_part + alpha_weight * head_part
    blended_audio = np.clip(blended_audio, -32768, 32767).astype(np.int16)
    loop_audio = np.concatenate([lead_part, blended_audio], axis=0)

    loop_audio_wav = "temp_build/loop_audio.wav"
    with wave.open(loop_audio_wav, "wb") as w:
        w.setnchannels(n_channels)
        w.setsampwidth(sampwidth)
        w.setframerate(framerate)
        w.writeframes(loop_audio.tobytes())

    # 5. Export hero.webm (VP9 yuva420p transparent video + Opus audio)
    # and hero.mp4 (H.264 composited onto #f4f2ee + AAC audio)
    print("[6/6] Encoding public/hero/hero.webm and public/hero/hero.mp4...")
    
    # hero.webm: VP9 yuva420p (True Alpha Transparency)
    subprocess.run([
        "ffmpeg", "-y",
        "-framerate", "24",
        "-i", "temp_build/loop_alpha_frames/loop_%04d.png",
        "-i", loop_audio_wav,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libvpx-vp9",
        "-pix_fmt", "yuva420p",
        "-crf", "30",
        "-b:v", "0",
        "-c:a", "libopus", "-b:a", "80k",
        "public/hero/hero.webm"
    ], check=True)
    print("  [OK] public/hero/hero.webm exported (VP9 yuva420p transparent video).")

    # hero.mp4: H.264 on #f4f2ee paper background
    subprocess.run([
        "ffmpeg", "-y",
        "-framerate", "24",
        "-i", "temp_build/loop_paper_frames/loop_%04d.png",
        "-i", loop_audio_wav,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "22",
        "-preset", "slow",
        "-c:a", "aac", "-b:a", "96k",
        "-movflags", "+faststart",
        "public/hero/hero.mp4"
    ], check=True)
    print("  [OK] public/hero/hero.mp4 exported (H.264 seamless paper composite).")

    # Update portrait-bust.webp with clean transparent crop
    bust_frame = all_loop_frames[10] # clear front-facing frame
    bust_crop = bust_frame.crop((144, 30, 624, 630)).resize((480, 600), Image.Resampling.LANCZOS)
    bust_bg = Image.new("RGBA", (480, 600), (255, 255, 255, 255))
    bust_final = Image.alpha_composite(bust_bg, bust_crop).convert("RGB")
    bust_final.save("public/portrait-bust.webp", "WEBP", quality=95)
    print("  [OK] public/portrait-bust.webp updated.")

    total_time = time.time() - start_time
    print(f"\nHero transparent pipeline finished in {total_time:.1f} seconds!")

if __name__ == "__main__":
    main()
