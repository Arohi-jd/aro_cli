# Aro CLI

Object-Oriented CLI tool built with Node.js + TypeScript.

## Commands

- `aro github <username>`
- `aro weather <city>`
- `aro quote`
- `aro repo-stats <username>`
- `aro joke`
- `aro npm-trends <package>`
- `aro crypto <coin>`
- `aro news <topic>`
- `aro fileinfo <filename>`
- `aro greet <name>`
- `aro system-info`

## Project Structure

```text
aro-cli/
│
├── src/
│   ├── core/
│   │     ├── Command.ts
│   │     ├── CLI.ts
│   │
│   ├── commands/
│   │     ├── GithubCommand.ts
│   │     ├── WeatherCommand.ts
│   │     ├── QuoteCommand.ts
│   │     ├── RepoStatsCommand.ts
│   │     ├── JokeCommand.ts
│   │     ├── NpmTrendsCommand.ts
│   │     ├── CryptoCommand.ts
│   │     ├── NewsCommand.ts
│   │     ├── FileInfoCommand.ts
│   │     ├── GreetCommand.ts
│   │     ├── SystemInfoCommand.ts
│   │
│   ├── services/
│   │     ├── GithubService.ts
│   │     ├── WeatherService.ts
│   │     ├── QuoteService.ts
│   │     ├── CryptoService.ts
│   │     ├── NewsService.ts
│   │
│   ├── utils/
│   │     ├── Validator.ts
│   │     ├── Logger.ts
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

1. Install dependencies
	- `npm install`
2. Build
	- `npm run build`
3. Link globally
	- `npm link`

Now run commands like:

- `aro quote`
- `aro github torvalds`
