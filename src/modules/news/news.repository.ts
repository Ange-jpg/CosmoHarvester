import { PrismaClient } from "@prisma/client";
import { ScrapedNews } from "./news.types";

const prisma = new PrismaClient();

export async function saveNewsBatch(news: ScrapedNews[]) {
  let inserted = 0;

  for (const article of news) {
    try {
      await prisma.news.create({
        data: article,
      });
      inserted++;
    } catch (error: any) {
      // Si es duplicado, lo ignoramos
      if (error.code !== "P2002") {
        throw error;
      }
    }
  }

  return inserted;
}