import Parser from "rss-parser";

interface ScrapedArticle {
  title: string;
  link: string;
  source: string;
  publishedAt: Date;
}

export async function scrapeNASA(): Promise<ScrapedArticle[]> {
  const parser = new Parser();
  const feed = await parser.parseURL(
    "https://www.nasa.gov/rss/dyn/breaking_news.rss"
  );

  const articles: ScrapedArticle[] = [];

  feed.items.forEach((item) => {
    if (item.title && item.link) {
      articles.push({
        title: item.title,
        link: item.link,
        source: "NASA",
        publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
      });
    }
  });

  return articles;
}