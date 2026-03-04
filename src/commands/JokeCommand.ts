import axios from "axios";
import { Command } from "../core/Command";
import { Logger } from "../utils/Logger";

interface JokeResponse {
  setup: string;
  punchline: string;
}

export class JokeCommand extends Command {
  public readonly name = "joke";
  public readonly description = "Get a random joke";
  public readonly usage = "aro joke";

  public async execute(_args: string[]): Promise<void> {
    try {
      const response = await axios.get<JokeResponse>("https://official-joke-api.appspot.com/random_joke");
      Logger.title("Random Joke");
      Logger.info(response.data.setup);
      Logger.info(response.data.punchline);
    } catch {
      Logger.error("Could not fetch a joke right now.");
      process.exitCode = 1;
    }
  }
}
