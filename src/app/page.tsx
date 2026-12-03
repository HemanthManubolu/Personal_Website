import { App } from "@/components/App";
import { getLeetCodeStats } from "@/lib/leetcode";

export default async function Home() {
  const leetcode = await getLeetCodeStats();
  return <App leetcode={leetcode} />;
}
