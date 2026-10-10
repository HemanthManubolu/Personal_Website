import os
import sys
import glob
import wave
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def find_intro_video():
    candidates = glob.glob("*.mp4") + glob.glob("*.mov")
    candidates = [c for c in candidates if "Character_introducing" in c or "intro" in c.lower()]
    if candidates:
        return candidates[0]
    all_vids = glob.glob("*.mp4") + glob.glob("*.mov")
    if all_vids:
        return all_vids[0]
    raise FileNotFoundError("Could not find intro video (.mp4 or .mov)")

def build_hero_assets():
    input_video = find_intro_video()
    print(f"[1/5] Using input video: {input_video}")
    
    os.makedirs("public/hero", exist_ok=True)
    os.makedirs("public", exist_ok=True)
    os.makedirs("temp_build", exist_ok=True)
    
    # Crop parameters for 1920x1080 source:
    # 848x1060 crop scaled to 768x960 (4:5 aspect ratio)
    crop_w, crop_h = 848, 1060
    crop_x, crop_y = 536, 10
    
    print("[2/5] Creating seamless looping video stream...")
    # First 10.0 seconds
    # Segment A: 0.5s to 10.0s (duration 9.5s)
    # Segment B: 0.0s to 0.5s (duration 0.5s)
    # Crossfade Segment A and Segment B with duration 0.5s at offset 9.0s -> output duration 9.5s
    vf_base = f"crop={crop_w}:{crop_h}:{crop_x}:{crop_y},scale=768:960,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,fps=24"
    
    filter_complex = (
        f"[0:v]trim=start=0:end=10,setpts=PTS-STARTPTS,{vf_base},split=2[v_all1][v_all2];"
        f"[v_all1]trim=start=0.5:end=10,setpts=PTS-STARTPTS,fps=24[partA];"
        f"[v_all2]trim=start=0:end=0.5,setpts=PTS-STARTPTS,fps=24[partB];"
        f"[partA][partB]xfade=transition=fade:duration=0.5:offset=9.0,fps=24[v_loop]"
    )
    
    temp_loop_v = "temp_build/loop_video.mp4"
    cmd_v = [
        "ffmpeg", "-y", "-i", input_video,
        "-filter_complex", filter_complex,
        "-map", "[v_loop]",
        "-c:v", "libx264", "-crf", "18", "-preset", "fast", "-pix_fmt", "yuv420p",
        "-an",
        temp_loop_v
    ]
    subprocess.run(cmd_v, check=True)
    print("Video loop stream rendered.")
    
    print("[3/5] Processing audio with sample-accurate numpy cross-fade...")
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
        
    audio_data = np.frombuffer(raw_bytes, dtype=np.int16)
    audio_data = audio_data.reshape(-1, n_channels)
    
    sample_rate = framerate # 48000
    target_samples = int(10.0 * sample_rate)
    audio_data = audio_data[:target_samples]
    
    fade_samples = int(0.5 * sample_rate) # 24000
    
    # Segment 1: from fade_samples to target_samples (456000 samples)
    # Segment 2: from 0 to fade_samples (24000 samples)
    # Crossfade tail of Segment 1 with Segment 2
    N = len(audio_data)
    C = fade_samples
    
    lead_part = audio_data[C : N - C] # 0.5s to 9.5s
    tail_part = audio_data[N - C : N].astype(np.float64) # 9.5s to 10.0s
    head_part = audio_data[0 : C].astype(np.float64) # 0.0s to 0.5s
    
    # Linear crossfade weights
    alpha = np.linspace(0.0, 1.0, C)[:, np.newaxis]
    blended = (1.0 - alpha) * tail_part + alpha * head_part
    blended = np.clip(blended, -32768, 32767).astype(np.int16)
    
    loop_audio = np.concatenate([lead_part, blended], axis=0)
    
    loop_audio_wav = "temp_build/loop_audio.wav"
    with wave.open(loop_audio_wav, "wb") as w:
        w.setnchannels(n_channels)
        w.setsampwidth(sampwidth)
        w.setframerate(framerate)
        w.writeframes(loop_audio.tobytes())
        
    print(f"Sample-accurate audio loop created: {len(loop_audio)} frames ({len(loop_audio)/framerate:.2f}s).")
    
    print("[4/5] Exporting hero.mp4 and hero.webm...")
    # 4. Export hero.mp4 (H.264 CRF 24 slow + AAC 96k + faststart)
    subprocess.run([
        "ffmpeg", "-y",
        "-i", temp_loop_v,
        "-i", loop_audio_wav,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "96k",
        "-movflags", "+faststart",
        "public/hero/hero.mp4"
    ], check=True)
    print("public/hero/hero.mp4 created.")
    
    # 4. Export hero.webm (VP9 CRF 36 + Opus 80k)
    subprocess.run([
        "ffmpeg", "-y",
        "-i", temp_loop_v,
        "-i", loop_audio_wav,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0",
        "-c:a", "libopus", "-b:a", "80k",
        "public/hero/hero.webm"
    ], check=True)
    print("public/hero/hero.webm created.")
    
    print("[5/5] Generating portrait-bust.webp and og.jpg...")
    # Frame extraction from video at t=0.5s for portrait bust (head-to-shirt crop)
    frame_still = "temp_build/portrait_frame.png"
    subprocess.run([
        "ffmpeg", "-y",
        "-ss", "0.5",
        "-i", input_video,
        "-vframes", "1",
        frame_still
    ], check=True)
    
    img = Image.open(frame_still)
    # Subject center x=960, head y=41, shirt y ~ 500
    # Head-to-shirt 480x600 crop:
    # Width: 480 (from 960 - 240 = 720 to 1200)
    # Height: 600 (from y=20 to y=620)
    crop_box = (720, 20, 1200, 620)
    bust = img.crop(crop_box)
    bust = bust.resize((480, 600), Image.Resampling.LANCZOS)
    bust.save("public/portrait-bust.webp", "WEBP", quality=92)
    print("public/portrait-bust.webp created.")
    
    # OpenGraph image (1200x630)
    og_img = Image.new("RGB", (1200, 630), color="#f4f2ee")
    # Draw simple elegant card & paste portrait
    draw = ImageDraw.Draw(og_img)
    # Paste resized bust on the right
    bust_thumb = bust.resize((360, 450), Image.Resampling.LANCZOS)
    og_img.paste(bust_thumb, (760, 90))
    # Border around thumbnail
    draw.rectangle([759, 89, 760 + 361, 90 + 451], outline="#d0cdc5", width=1)
    
    # Text placeholder / drawing
    # Fallback to default font or simple text
    try:
        font_large = ImageFont.truetype("arialbd.ttf", 52)
        font_sub = ImageFont.truetype("arial.ttf", 26)
        font_meta = ImageFont.truetype("arial.ttf", 20)
    except:
        font_large = font_sub = font_meta = ImageFont.load_default()
        
    draw.text((100, 180), "Hemanth Manubolu", fill="#0d0d0d", font=font_large)
    draw.text((100, 255), "Full Stack Developer", fill="#3a3a3a", font=font_sub)
    draw.text((100, 310), "AI-Driven Systems · Distributed Architecture · Modern Web", fill="#77756f", font=font_meta)
    draw.line([(100, 360), (660, 360)], fill="#d0cdc5", width=1)
    draw.text((100, 390), "B.Tech Computer Science Engineering · SRM University", fill="#77756f", font=font_meta)
    draw.text((100, 425), "github.com/HemanthManubolu · manuboluhemanth18@gmail.com", fill="#a9a6a0", font=font_meta)
    
    og_img.save("public/og.jpg", "JPEG", quality=90)
    print("public/og.jpg created.")
    
    print("\nHero assets pipeline completed successfully!")

if __name__ == "__main__":
    build_hero_assets()
