import { Router } from "express";
import { scrapeNewsController } from "./news.controller";

const router = Router();

router.post("/scrape", scrapeNewsController);

export default router;