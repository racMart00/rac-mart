import { readFileSync } from "node:fs";
import { join } from "node:path";

export type SiteMode = "production" | "staging";

/** Staging builds set PUBLIC_SITE_MODE=staging in CI. */
export function getSiteMode(): SiteMode {
  const raw = (import.meta.env.PUBLIC_SITE_MODE || "").toLowerCase();
  if (raw === "staging" || raw === "preview") return "staging";
  return "production";
}

export function isStaging(): boolean {
  return getSiteMode() === "staging";
}

export function appVersion(): string {
  try {
    const pkg = JSON.parse(
      readFileSync(join(process.cwd(), "package.json"), "utf8"),
    ) as { version?: string };
    return pkg.version || "0";
  } catch {
    return "0";
  }
}

/** HTML response headers: staging stays SEO-safe and avoids sticky HTML cache while testing. */
export function htmlHeaders(mode: SiteMode = getSiteMode()): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "text/html; charset=utf-8",
  };
  if (mode === "staging") {
    headers["X-Robots-Tag"] = "noindex, nofollow, noarchive";
    headers["Cache-Control"] = "public, max-age=0, must-revalidate";
  }
  return headers;
}
