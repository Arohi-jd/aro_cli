import axios from "axios";

interface HNHit {
  title: string | null;
  url: string | null;
  author: string;
  points: number | null;
}

interface HNResponse {
  hits: HNHit[];
}

export class NewsService {
  public async searchTopic(topic: string): Promise<Array<{ title: string; url: string; author: string; points: number }>> {
    const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(topic)}&tags=story`;
    const response = await axios.get<HNResponse>(url);

    return response.data.hits
      .filter((hit) => Boolean(hit.title))
      .slice(0, 5)
      .map((hit) => ({
        title: hit.title ?? "Untitled",
        url: hit.url ?? "No URL",
        author: hit.author,
        points: hit.points ?? 0
      }));
  }
}
