import { Command } from "../core/Command";
import { WeatherService } from "../services/WeatherService";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";

export class WeatherCommand extends Command {
  public readonly name = "weather";
  public readonly description = "Get weather for a city";
  public readonly usage = "aro weather <city>";

  constructor(private readonly weatherService: WeatherService) {
    super();
  }

  public async execute(args: string[]): Promise<void> {
    if (!Validator.requireArgs(args, 1, this.usage)) {
      return;
    }

    const city = args.join(" ");
    if (!Validator.ensureNonEmpty(city, "City")) {
      return;
    }

    try {
      const weather = await this.weatherService.getWeather(city);
      Logger.title(`Weather in ${weather.city}`);
      Logger.info(`Condition: ${weather.description}`);
      Logger.info(`Temperature: ${weather.temperatureC}°C / ${weather.temperatureF}°F`);
      Logger.info(`Feels Like: ${weather.feelsLikeC}°C`);
      Logger.info(`Humidity: ${weather.humidity}%`);
    } catch {
      Logger.error("Could not fetch weather data.");
      process.exitCode = 1;
    }
  }
}
