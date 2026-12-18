import { defaultContent, type SiteContent } from "@/content";

// Alamat WordPress (backend). Setelah cutover DNS: VITE_WP_URL=https://cms.forteglissant.com
const WP_URL = (import.meta.env.VITE_WP_URL as string | undefined) ?? "https://forteglissant.com";
const SLUG = "site-content";
const CACHE_KEY = "fg-site-content-v1";

const KEYS = Object.keys(defaultContent) as (keyof SiteContent)[];

// Gabungkan per bagian: hanya bagian yang tipenya sama (array/objek) yang dipakai.
export function mergeContent(remote: unknown): SiteContent {
  const out = { ...defaultContent } as Record<string, unknown>;
  if (remote && typeof remote === "object") {
    for (const k of KEYS) {
      const v = (remote as Record<string, unknown>)[k];
      const d = defaultContent[k] as unknown;
      if (v === undefined) continue;
      if (Array.isArray(d) ? Array.isArray(v) : typeof v === "object" && v !== null) {
        out[k] = v;
      }
    }
  }
  return out as SiteContent;
}

export function cachedContent(): SiteContent {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) return mergeContent(JSON.parse(raw));
  } catch {
    /* abaikan */
  }
  return defaultContent;
}

export async function fetchContent(signal?: AbortSignal): Promise<SiteContent | null> {
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/pages?slug=${SLUG}&_fields=content.rendered`,
      { signal, headers: { Accept: "application/json" } },
    );
    if (!res.ok) return null;
    const pages = (await res.json()) as { content?: { rendered?: string } }[];
    const html = pages[0]?.content?.rendered;
    if (!html) return null;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const text = doc.querySelector("pre")?.textContent ?? "";
    const json = JSON.parse(text);
    localStorage.setItem(CACHE_KEY, JSON.stringify(json));
    return mergeContent(json);
  } catch {
    return null; // jaringan/JSON rusak: pakai konten cadangan
  }
}
