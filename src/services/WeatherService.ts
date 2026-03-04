import axios from "axios";

interface OpenMeteoGeoResponse {
  results?: Array<{
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
}

interface OpenMeteoWeatherResponse {
  current?: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
  };
}

const WEATHER_CODE_MAP: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snowfall",
  73: "Moderate snowfall",
  75: "Heavy snowfall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

export class WeatherService {
  public async getWeather(city: string): Promise<{
    city: string;
    temperatureC: string;
    temperatureF: string;
    description: string;
    humidity: string;
    feelsLikeC: string;
  }> {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await axios.get<OpenMeteoGeoResponse>(geoUrl, { timeout: 8000 });
    const location = geoResponse.data.results?.[0];

    if (!location) {
      throw new Error(`City not found: ${city}`);
    }

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}` +
      `&longitude=${location.longitude}` +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code" +
      "&timezone=auto";

    const weatherResponse = await axios.get<OpenMeteoWeatherResponse>(weatherUrl, { timeout: 8000 });
    const current = weatherResponse.data.current;

    if (!current) {
      throw new Error("Weather data unavailable.");
    }

    const tempC = current.temperature_2m;
    const tempF = (tempC * 9) / 5 + 32;
    const description = WEATHER_CODE_MAP[current.weather_code] ?? "Unknown weather";

    return {
      city: `${location.name}${location.country ? `, ${location.country}` : ""}`,
      temperatureC: tempC.toFixed(1),
      temperatureF: tempF.toFixed(1),
      description,
      humidity: String(current.relative_humidity_2m),
      feelsLikeC: current.apparent_temperature.toFixed(1)
    };
  }
}
