/** EmberDash Kitchen pack media resolver. */

const LOCAL_THEMES =
  process.env.NEXT_PUBLIC_THEME_ASSET_BASE ||
  "http://localhost:4000/uploads/themes";

const EMBERDASH_THEME_KEY = "emberdash-kitchen";

function resolveKey(): string {
  if (typeof window !== "undefined") {
    const w = window as Window & { __LESTOW_THEME_ASSET_KEY__?: string };
    if (w.__LESTOW_THEME_ASSET_KEY__?.trim()) return w.__LESTOW_THEME_ASSET_KEY__.trim();
    try {
      const pathKey = window.location.pathname.match(/\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i);
      if (pathKey?.[1] && /emberdash/i.test(pathKey[1])) return pathKey[1];
      const q = new URLSearchParams(window.location.search).get("templateId");
      if (q && /emberdash/i.test(q)) return q.trim();
    } catch {
      /* ignore */
    }
  }
  return EMBERDASH_THEME_KEY;
}

export function emberDashAsset(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "").replace(/^assets\//i, "");
  return `${LOCAL_THEMES}/${resolveKey()}/assets/${cleaned.split("/").map(encodeURIComponent).join("/")}`;
}

export function mapThemeUploadAssetsInData<T>(data: T): T {
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      const t = value.trim();
      if (!t || /^(data:|blob:|#|mailto:|tel:)/i.test(t)) return value;
      if (/^https?:/i.test(t)) return t;
      if (/\.(webp|png|jpe?g|gif|svg|mp4|webm|avif)(\?|$)/i.test(t)) return emberDashAsset(t);
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = walk(v);
      return out;
    }
    return value;
  };
  return walk(data) as T;
}

export function toLestowHref(url?: string | null) {
  const raw = String(url ?? "").trim();
  if (!raw || raw === "#" || raw === "/") return "#home";
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
  const hash = raw.indexOf("#");
  if (hash >= 0) {
    const id = raw.slice(hash + 1);
    return id ? `#${id}` : "#home";
  }
  const slug = raw.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!slug || slug === "home") return "#home";
  return `#${slug}`;
}
