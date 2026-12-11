import { TRACKED_REPOS } from "@/data/projects";
import { fetchGitHubStars } from "@/lib/github";
import HomeView from "@/components/HomeView";

// ISR: 每小时刷新一次开源项目 Star 数
export const revalidate = 3600;

export default async function Home() {
  const stars = await fetchGitHubStars(TRACKED_REPOS);

  return <HomeView stars={stars} />;
}
