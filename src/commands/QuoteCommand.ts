import { Command } from "../core/Command";
import { QuoteService } from "../services/QuoteService";
import { Logger } from "../utils/Logger";

export class QuoteCommand extends Command {
  public readonly name = "quote";
  public readonly description = "Get a random quote";
  public readonly usage = "aro quote";

  constructor(private readonly quoteService: QuoteService) {
    super();
  }

  public async execute(_args: string[]): Promise<void> {
    try {
      const quote = await this.quoteService.getRandomQuote();
      Logger.title("Quote of the Moment");
      Logger.info(`“${quote.quote}”`);
      Logger.info(`— ${quote.author}`);
    } catch {
      Logger.error("Could not fetch a quote right now.");
      process.exitCode = 1;
    }
  }
}
