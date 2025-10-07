import { z } from "zod";

export const httpFetchSchema = z.object({
  url: z.string().url(),
  method: z.enum(["GET","POST","PUT","PATCH","DELETE"]).default("GET"),
  headers: z.record(z.string()).optional(),
  query: z.record(z.string()).optional(),
  body: z.union([z.record(z.any()), z.string()]).optional(),
  timeoutMs: z.number().int().min(100).max(20000).default(8000)
});

export const writeFileSchema = z.object({
  relativePath: z.string().regex(/^[A-Za-z0-9_\-/.]+$/),
  content: z.string(),
  overwrite: z.boolean().default(false)
});
