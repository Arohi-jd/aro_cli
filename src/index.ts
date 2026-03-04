#!/usr/bin/env node

import { CLI } from "./core/CLI";

import { GithubCommand } from "./commands/GithubCommand";
import { WeatherCommand } from "./commands/WeatherCommand";
import { QuoteCommand } from "./commands/QuoteCommand";
import { RepoStatsCommand } from "./commands/RepoStatsCommand";
import { JokeCommand } from "./commands/JokeCommand";
import { NpmTrendsCommand } from "./commands/NpmTrendsCommand";
import { CryptoCommand } from "./commands/CryptoCommand";
import { NewsCommand } from "./commands/NewsCommand";
import { FileInfoCommand } from "./commands/FileInfoCommand";
import { GreetCommand } from "./commands/GreetCommand";
import { SystemInfoCommand } from "./commands/SystemInfoCommand";

import { GithubService } from "./services/GithubService";
import { WeatherService } from "./services/WeatherService";
import { QuoteService } from "./services/QuoteService";
import { CryptoService } from "./services/CryptoService";
import { NewsService } from "./services/NewsService";
import { Logger } from "./utils/Logger";

async function main(): Promise<void> {
  const cli = new CLI();

  const githubService = new GithubService();
  const weatherService = new WeatherService();
  const quoteService = new QuoteService();
  const cryptoService = new CryptoService();
  const newsService = new NewsService();

  cli.register(new GithubCommand(githubService));
  cli.register(new WeatherCommand(weatherService));
  cli.register(new QuoteCommand(quoteService));
  cli.register(new RepoStatsCommand(githubService));
  cli.register(new JokeCommand());
  cli.register(new NpmTrendsCommand());
  cli.register(new CryptoCommand(cryptoService));
  cli.register(new NewsCommand(newsService));
  cli.register(new FileInfoCommand());
  cli.register(new GreetCommand());
  cli.register(new SystemInfoCommand());

  await cli.run(process.argv.slice(2));
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unexpected error";
  Logger.error(message);
  process.exit(1);
});
