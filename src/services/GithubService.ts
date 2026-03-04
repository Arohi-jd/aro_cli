import axios from "axios";

export interface GithubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GithubRepo {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
}

export class GithubService {
  public async getUser(username: string): Promise<GithubUser> {
    const response = await axios.get<GithubUser>(`https://api.github.com/users/${username}`);
    return response.data;
  }

  public async getRepoStats(username: string): Promise<{ totalRepos: number; totalStars: number; totalForks: number; totalOpenIssues: number }> {
    const response = await axios.get<GithubRepo[]>(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
    );

    const repos = response.data;
    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
    const totalOpenIssues = repos.reduce((sum, repo) => sum + repo.open_issues_count, 0);

    return {
      totalRepos: repos.length,
      totalStars,
      totalForks,
      totalOpenIssues
    };
  }
}
