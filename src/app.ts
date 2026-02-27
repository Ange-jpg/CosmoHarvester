import express from "express";
import newsRoutes from "./modules/news/news.routes";

const app = express();

app.use(express.json());

app.use("/api/news", newsRoutes);

export default app;