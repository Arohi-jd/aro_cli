import axios from "axios";

interface QuotableResponse {
  content: string;
  author: string;
}

interface ZenQuoteResponse {
  q: string;
  a: string;
}

export class QuoteService {
  public async getRandomQuote(): Promise<{ quote: string; author: string }> {
    try {
      const response = await axios.get<QuotableResponse>("https://api.quotable.io/random");
      return { quote: response.data.content, author: response.data.author };
    } catch {
      const fallback = await axios.get<ZenQuoteResponse[]>("https://zenquotes.io/api/random");
      const quote = fallback.data[0];

      if (!quote) {
        throw new Error("No quote available right now.");
      }

      return { quote: quote.q, author: quote.a };
    }
  }
}
