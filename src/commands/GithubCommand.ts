import { Command } from "../core/Command";
import { GithubService } from "../services/GithubService";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class GithubCommand extends Command {
  public readonly name = "github";
  public readonly description = "Get GitHub user details";
  public readonly usage = "aro github <username>";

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
      const user = await this.githubService.getUser(username);
      Logger.title("GitHub User");
      Logger.info(`Username: ${user.login}`);
      Logger.info(`Name: ${user.name ?? "N/A"}`);
      Logger.info(`Bio: ${user.bio ?? "N/A"}`);
      Logger.info(`Public Repos: ${user.public_repos}`);
      Logger.info(`Followers: ${user.followers}`);
      Logger.info(`Following: ${user.following}`);
      Logger.info(`Profile: ${user.html_url}`);
    } catch {
      Logger.error("Could not fetch GitHub user details.");
      process.exitCode = 1;
    }
  }
}
