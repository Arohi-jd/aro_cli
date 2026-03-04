import { Command } from "../core/Command";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class GreetCommand extends Command {
  public readonly name = "greet";
  public readonly description = "Greet a person";
  public readonly usage = "aro greet <name>";

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const name = args.join(" ").trim();
    if (!Validator.ensureNonEmpty(name, "Name")) {
      return;
    }

    Logger.success(`Hello, ${name}! Welcome to Aro CLI.`);
  }
}
