import { Command } from "../core/Command";
import { NewsService } from "../services/NewsService";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class NewsCommand extends Command {
  public readonly name = "news";
  public readonly description = "Get top news links for a topic";
  public readonly usage = "aro news <topic>";

  constructor(private readonly newsService: NewsService) {
    super();
  }

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const topic = args.join(" ");
    if (!Validator.ensureNonEmpty(topic, "Topic")) {
      return;
    }

    try {
      const items = await this.newsService.searchTopic(topic);

      if (items.length === 0) {
        Logger.info("No news found for this topic.");
        return;
      }

      Logger.title(`Top News for: ${topic}`);
      items.forEach((item, index) => {
        Logger.info(`${index + 1}. ${item.title}`);
        Logger.info(`   Author: ${item.author} | Points: ${item.points}`);
        Logger.info(`   URL: ${item.url}`);
      });
    } catch {
      Logger.error("Could not fetch news.");
      process.exitCode = 1;
    }
  }
}
