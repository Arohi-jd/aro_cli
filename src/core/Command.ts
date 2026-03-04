export abstract class Command {
  public abstract readonly name: string;
  public abstract readonly description: string;
  public abstract readonly usage: string;

  public abstract execute(args: string[]): Promise<void>;
}
