import cors from "cors";
import express from "express";
import { apiRouter } from "./routes";
import { errorMiddleware } from "./shared/errorMiddleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", apiRouter);
app.use(errorMiddleware);

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
