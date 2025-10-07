import express, { Request, Response } from "express";
import helmet from "helmet";
import morgan from "morgan";
import pino from "pino";
import { apiKey } from "./auth.js";
import { httpFetch } from "./actions/httpFetch.js";
import { writeFileSafe } from "./actions/writeFile.js";

const app = express();
const log = pino();
const PORT: number = Number(process.env.PORT || 8787);

app.use(helmet());
app.use(express.json({ limit: "512kb" }));
app.use(morgan("tiny"));

app.get("/health", (_req: Request, res: Response) => res.json({ ok: true }));

app.use(apiKey);

app.post("/v1/http_fetch", async (req: Request, res: Response) => {
  try { const r = await httpFetch(req.body as unknown); res.json({ ok: true, result: r }); }
  catch (e: any) { log.warn(e); res.status(400).json({ ok: false, error: e.message }); }
});

app.post("/v1/write_file", async (req: Request, res: Response) => {
  try { const r = await writeFileSafe(req.body as unknown); res.json({ ok: true, result: r }); }
  catch (e: any) { log.warn(e); res.status(400).json({ ok: false, error: e.message }); }
});

app.listen(PORT, () => console.log(`tool-gateway listening on ${PORT}`));
