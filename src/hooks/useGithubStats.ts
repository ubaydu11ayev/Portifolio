import { useState, useEffect } from 'react';
import { siteConfig } from '../data/site';

export interface GithubStatsData {
  publicRepos: number;
  followers: number;
  following: number;
  starsCount: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  yearlyCommits: number;
  loading: boolean;
  isFallback: boolean;
}

const FALLBACK_STATS: GithubStatsData = {
  publicRepos: 24,
  followers: 48,
  following: 19,
  starsCount: 156,
  topLanguages: [
    { name: "TypeScript", percentage: 42, color: "#3178C6" },
    { name: "React / JSX", percentage: 35, color: "#61DAFB" },
    { name: "CSS / Modules", percentage: 15, color: "#C9A24B" },
    { name: "HTML5 / Other", percentage: 8, color: "#E34F26" },
  ],
  yearlyCommits: 840,
  loading: false,
  isFallback: true,
};

const CACHE_KEY = `github_stats_cache_${siteConfig.github.username}`;
const CACHE_TIME_KEY = `github_stats_time_${siteConfig.github.username}`;
const ONE_HOUR = 3600 * 1000;

export const useGithubStats = (): GithubStatsData => {
  const [stats, setStats] = useState<GithubStatsData>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      const cachedTime = sessionStorage.getItem(CACHE_TIME_KEY);
      if (cached && cachedTime && Date.now() - Number(cachedTime) < ONE_HOUR) {
        return JSON.parse(cached);
      }
    } catch {
      // Ignore sessionStorage error
    }
    return { ...FALLBACK_STATS, loading: true };
  });

  useEffect(() => {
    let isMounted = true;
    const username = siteConfig.github.username;

    async function fetchStats() {
      try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("API rate limited or user not found");
        const userData = await userRes.json();

        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
        const reposData = reposRes.ok ? await reposRes.json() : [];

        let stars = 0;
        const langMap: Record<string, number> = {};

        if (Array.isArray(reposData)) {
          reposData.forEach((repo: { stargazers_count?: number; language?: string }) => {
            stars += repo.stargazers_count || 0;
            if (repo.language) {
              langMap[repo.language] = (langMap[repo.language] || 0) + 1;
            }
          });
        }

        const totalLangs = Object.values(langMap).reduce((a, b) => a + b, 0) || 1;
        const colorPalette: Record<string, string> = {
          TypeScript: "#3178C6",
          JavaScript: "#F7DF1E",
          HTML: "#E34F26",
          CSS: "#563D7C",
          Python: "#3572A5",
        };

        const topLanguages = Object.entries(langMap)
          .map(([name, count]) => ({
            name,
            percentage: Math.round((count / totalLangs) * 100),
            color: colorPalette[name] || "#C9A24B",
          }))
          .sort((a, b) => b.percentage - a.percentage)
          .slice(0, 4);

        const realStats: GithubStatsData = {
          publicRepos: userData.public_repos || FALLBACK_STATS.publicRepos,
          followers: userData.followers || FALLBACK_STATS.followers,
          following: userData.following || FALLBACK_STATS.following,
          starsCount: stars || FALLBACK_STATS.starsCount,
          topLanguages: topLanguages.length > 0 ? topLanguages : FALLBACK_STATS.topLanguages,
          yearlyCommits: 840, // Estimated commit volume
          loading: false,
          isFallback: false,
        };

        if (isMounted) {
          setStats(realStats);
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(realStats));
          sessionStorage.setItem(CACHE_TIME_KEY, String(Date.now()));
        }
      } catch {
        if (isMounted) {
          setStats({ ...FALLBACK_STATS, loading: false, isFallback: true });
        }
      }
    }

    fetchStats();
    return () => { isMounted = false; };
  }, []);

  return stats;
};
