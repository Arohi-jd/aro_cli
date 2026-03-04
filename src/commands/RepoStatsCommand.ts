import { Command } from "../core/Command";
import { GithubService } from "../services/GithubService";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class RepoStatsCommand extends Command {
  public readonly name = "repo-stats";
  public readonly description = "Get GitHub repository stats for a user";
  public readonly usage = "aro repo-stats <username>";

  constructor(private readonly githubService: GithubService) {
    super();
  }

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const username = args[0];
    if (!username) return;

    try {
      const stats = await this.githubService.getRepoStats(username);
      Logger.title(`Repo Stats for ${username}`);
      Logger.info(`Total Repositories: ${stats.totalRepos}`);
      Logger.info(`Total Stars: ${stats.totalStars}`);
      Logger.info(`Total Forks: ${stats.totalForks}`);
      Logger.info(`Total Open Issues: ${stats.totalOpenIssues}`);
    } catch {
      Logger.error("Could not fetch repository stats.");
      process.exitCode = 1;
    }
  }
}
