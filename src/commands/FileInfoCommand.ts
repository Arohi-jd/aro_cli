import { promises as fs } from "fs";
import path from "path";
import { Command } from "../core/Command";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class FileInfoCommand extends Command {
  public readonly name = "fileinfo";
  public readonly description = "Get local file information";
  public readonly usage = "aro fileinfo <filename>";

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const input = args.join(" ");
    const filePath = path.resolve(process.cwd(), input);

    try {
      const stats = await fs.stat(filePath);
      Logger.title("File Information");
      Logger.info(`Path: ${filePath}`);
      Logger.info(`Type: ${stats.isDirectory() ? "Directory" : "File"}`);
      Logger.info(`Size: ${stats.size} bytes`);
      Logger.info(`Created: ${stats.birthtime.toLocaleString()}`);
      Logger.info(`Modified: ${stats.mtime.toLocaleString()}`);
    } catch {
      Logger.error("File not found or cannot be accessed.");
      process.exitCode = 1;
    }
  }
}
