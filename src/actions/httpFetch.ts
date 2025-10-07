import fetch from "node-fetch";
import { httpFetchSchema } from "../validators.js";

export async function httpFetch(input: unknown) {
  const parsed = httpFetchSchema.parse(input);
  const u = new URL(parsed.url);
  const allow = (process.env.ALLOWLISTED_HOSTS || "")
    .split(",")
    .map((s: string) => s.trim())
    .filter(Boolean);
  if (!allow.includes(u.host)) throw new Error("host not allowlisted");
  if (parsed.query) Object.entries(parsed.query).forEach(([k,v]) => u.searchParams.set(k, String(v)));
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), parsed.timeoutMs);
  const resp = await fetch(u, {
    method: parsed.method,
    headers: parsed.headers,
    body: typeof parsed.body === "string" ? parsed.body : (parsed.body ? JSON.stringify(parsed.body) : undefined),
    signal: (ctrl as any).signal
  } as any);
  clearTimeout(id);
  const text = await resp.text();
  let json: any = undefined;
  try { json = JSON.parse(text); } catch {}
  return { status: resp.status, headers: Object.fromEntries(resp.headers.entries()), bodyText: json ? undefined : text, bodyJson: json };
}
