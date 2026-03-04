import chalk from "chalk";

export class Logger {
  public static title(message: string): void {
    console.log(chalk.cyan.bold(`\n${message}`));
  }

  public static info(message: string): void {
    console.log(chalk.white(message));
  }

  public static success(message: string): void {
    console.log(chalk.green(message));
  }

  public static error(message: string): void {
    console.error(chalk.red(message));
  }
}
