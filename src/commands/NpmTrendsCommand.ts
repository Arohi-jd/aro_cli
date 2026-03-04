import axios from "axios";
import { Command } from "../core/Command";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

interface NpmDownloadResponse {
  downloads: number;
  package: string;
  start: string;
  end: string;
}

export class NpmTrendsCommand extends Command {
  public readonly name = "npm-trends";
  public readonly description = "Get npm weekly download trends";
  public readonly usage = "aro npm-trends <package>";

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const packageName = args[0];
    if (!packageName) return;

    try {
      const url = `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(packageName)}`;
      const response = await axios.get<NpmDownloadResponse>(url);
      Logger.title(`npm Trends: ${response.data.package}`);
      Logger.info(`Downloads (last week): ${response.data.downloads.toLocaleString()}`);
      Logger.info(`Period: ${response.data.start} to ${response.data.end}`);
    } catch {
      Logger.error("Could not fetch npm trends.");
      process.exitCode = 1;
    }
  }
}
