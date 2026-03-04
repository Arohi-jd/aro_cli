import os from "os";
import { Command } from "../core/Command";
import { Logger } from "../utils/Logger";

export class SystemInfoCommand extends Command {
  public readonly name = "system-info";
  public readonly description = "Display system information";
  public readonly usage = "aro system-info";

  public async execute(_args: string[]): Promise<void> {
    const totalMem = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
    const freeMem = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
    const upTimeHours = (os.uptime() / 3600).toFixed(2);

    Logger.title("System Information");
    Logger.info(`Platform: ${os.platform()} (${os.arch()})`);
    Logger.info(`Hostname: ${os.hostname()}`);
    Logger.info(`CPU Cores: ${os.cpus().length}`);
    Logger.info(`Total Memory: ${totalMem} GB`);
    Logger.info(`Free Memory: ${freeMem} GB`);
    Logger.info(`Uptime: ${upTimeHours} hours`);
    Logger.info(`Node Version: ${process.version}`);
  }
}
