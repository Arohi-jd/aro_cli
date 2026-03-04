import { Command } from "../core/Command";
import { CryptoService } from "../services/CryptoService";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class CryptoCommand extends Command {
  public readonly name = "crypto";
  public readonly description = "Get crypto coin price in USD";
  public readonly usage = "aro crypto <coin>";

  constructor(private readonly cryptoService: CryptoService) {
    super();
  }

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const coin = args[0];
    if (!coin) return;

    try {
      const price = await this.cryptoService.getCoinPrice(coin);
      Logger.title(`Crypto Price: ${coin.toLowerCase()}`);
      Logger.info(`USD: $${price.toLocaleString()}`);
    } catch {
      Logger.error("Could not fetch crypto price. Use CoinGecko coin id (e.g., bitcoin, ethereum)." );
      process.exitCode = 1;
    }
  }
}
