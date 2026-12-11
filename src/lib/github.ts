export interface RepoStats {
  [repo: string]: number;
}

// 当 GitHub API 限流或离线时使用的保守兜底数据
const FALLBACK_STARS: RepoStats = {
  "toheart/goanalysis": 238,
  "toheart/cocursor": 18,
  "toheart/go-react-openspec-starter": 0,
  "toheart/team-task-demo": 0,
  "toheart/ai-pipeline": 0,
  "toheart/cursor-agent": 0,
  "toheart/claude-code-companion": 0,
};

/**
 * 从 GitHub API 批量获取仓库 star 数（支持 Next.js ISR 缓存）
 */
export async function fetchGitHubStars(repos: string[]): Promise<RepoStats> {
  const stats: RepoStats = {};

  await Promise.all(
    repos.map(async (repo) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}`, {
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
          next: { revalidate: 3600 },
        });

        if (res.ok) {
          const data = await res.json();
          stats[repo] =
            typeof data.stargazers_count === "number"
              ? data.stargazers_count
              : (FALLBACK_STARS[repo] ?? 0);
        } else {
          stats[repo] = FALLBACK_STARS[repo] ?? 0;
        }
      } catch {
        stats[repo] = FALLBACK_STARS[repo] ?? 0;
      }
    })
  );

  return stats;
}

export function sumStars(stats: RepoStats): number {
  return Object.values(stats).reduce((acc, n) => acc + (n > 0 ? n : 0), 0);
}
