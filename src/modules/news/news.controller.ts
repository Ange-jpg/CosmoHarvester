import { Request, Response } from "express";
import { executeScraping } from "./news.service";

export async function scrapeNewsController(
  req: Request,
  res: Response
) {
  try {
    const result = await executeScraping();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Error executing scraping",
    });
  }
}