import { Logger } from "./Logger";

export class Validator {
  public static requireArgs(args: string[], count: number, usage: string): boolean {
    if (args.length < count) {
      Logger.error(`Missing argument(s). Usage: ${usage}`);
      return false;
    }

    return true;
  }

  public static ensureNonEmpty(value: string, field: string): boolean {
    if (!value.trim()) {
      Logger.error(`${field} cannot be empty.`);
      return false;
    }

    return true;
  }
}
