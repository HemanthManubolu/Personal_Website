export interface LeetCodeStats {
  total: number;
  easy: number;
  medium: number;
  hard: number;
}

export const LEETCODE_USERNAME = "Hemanth_2606";

/**
 * Reads the solved-problem counts from LeetCode's public GraphQL endpoint.
 * Runs at build time (the site is a static export), so the numbers refresh
 * on every deploy. Returns null on any failure so the build never breaks and
 * the achievement card falls back to the values in data.ts.
 */
export async function getLeetCodeStats(): Promise<LeetCodeStats | null> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com"
      },
      body: JSON.stringify({
        query:
          "query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}",
        variables: { u: LEETCODE_USERNAME }
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return null;
    const json = await res.json();
    const rows: { difficulty: string; count: number }[] | undefined =
      json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    if (!rows) return null;
    const pick = (d: string) => rows.find((r) => r.difficulty === d)?.count;
    const stats = {
      total: pick("All"),
      easy: pick("Easy"),
      medium: pick("Medium"),
      hard: pick("Hard")
    };
    if (Object.values(stats).some((v) => typeof v !== "number" || !Number.isFinite(v))) {
      return null;
    }
    return stats as LeetCodeStats;
  } catch {
    return null;
  }
}
