import axios from "axios";

type CoinPriceResponse = Record<string, { usd: number }>;

export class CryptoService {
  public async getCoinPrice(coinId: string): Promise<number> {
    const id = coinId.trim().toLowerCase();
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(id)}&vs_currencies=usd`;
    const response = await axios.get<CoinPriceResponse>(url);
    const value = response.data[id]?.usd;

    if (typeof value !== "number") {
      throw new Error(`Coin not found: ${coinId}`);
    }

    return value;
  }
}
