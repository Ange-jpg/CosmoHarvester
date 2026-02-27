import { scrapeNASA } from "./news.scraper";
import { saveNewsBatch } from "./news.repository";

export async function executeScraping() {
  const scraped = await scrapeNASA();
  const insertedCount = await saveNewsBatch(scraped);

  return {
    totalScraped: scraped.length,
    inserted: insertedCount,
    duplicates: scraped.length - insertedCount,
  };
}