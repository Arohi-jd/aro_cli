import { Command } from "./Command";
import { Logger } from "../utils/Logger";

export class CLI {
  private readonly commands = new Map<string, Command>();

  public register(command: Command): void {
    this.commands.set(command.name, command);
  }

  public async run(argv: string[]): Promise<void> {
    const [commandName, ...args] = argv;

    if (!commandName || commandName === "help" || commandName === "--help") {
      this.printHelp();
      return;
    }

    const command = this.commands.get(commandName);

    if (!command) {
      Logger.error(`Unknown command: ${commandName}`);
      this.printHelp();
      process.exitCode = 1;
      return;
    }

    await command.execute(args);
  }

  private printHelp(): void {
    Logger.title("Aro CLI - Available Commands");

    for (const command of this.commands.values()) {
      Logger.info(`${command.usage.padEnd(30)} ${command.description}`);
    }

    Logger.info("\nRun: aro <command> [arguments]");
  }
}
