/**
 * Standalone pure-TS domain normalization, GS1 GTIN-14 Modulo-10 validation,
 * and SMB/Mid-Market scope helpers (zero private app imports).
 */

export const DEFAULT_SITE_ORIGIN = "https://siteready.agiscorecard.com" as const;

const DOMAIN_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

export function normalizeDomainSlug(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") return null;
  let cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;
  cleaned = cleaned
    .replace(/^https?:\/\//, "")
    .replace(/[/?#].*$/, "")
    .replace(/:\d+$/, "")
    .replace(/^www\./, "")
    .replace(/\.+$/, "");
  if (!cleaned || cleaned.length > 253 || !DOMAIN_RE.test(cleaned)) {
    return null;
  }
  return cleaned;
}

const SUPPORTED_GTIN_LENGTHS = new Set([8, 12, 13, 14]);

export function validateAndNormalizeGtin(rawInput: string): {
  valid: boolean;
  gtin14: string | null;
  error?: string;
} {
  const trimmed = typeof rawInput === "string" ? rawInput.trim() : "";
  if (!/^\d+$/.test(trimmed) || !SUPPORTED_GTIN_LENGTHS.has(trimmed.length)) {
    return { valid: false, gtin14: null, error: "GTIN must be 8, 12, 13, or 14 ASCII digits." };
  }
  const padded14 = trimmed.padStart(14, "0");
  if (padded14 === "00000000000000") {
    return { valid: false, gtin14: null, error: "All-zero GTIN is invalid." };
  }
  let sum = 0;
  for (let i = 0; i < 13; i += 1) {
    sum += (padded14.charCodeAt(i) - 48) * (i % 2 === 0 ? 3 : 1);
  }
  const expected = (10 - (sum % 10)) % 10;
  const actual = padded14.charCodeAt(13) - 48;
  if (actual !== expected) {
    return {
      valid: false,
      gtin14: null,
      error: `Invalid GS1 Modulo-10 check digit: expected ${expected}, got ${actual}.`,
    };
  }
  return { valid: true, gtin14: padded14 };
}

const ENTERPRISE_DENYLIST_TOKENS = [
  "ecoflow",
  "anker",
  "ankersolix",
  "sigenergy",
  "jackery",
  "bluetti",
  "bluettipower",
  "zendure",
  "byd",
  "huawei",
  "sungrow",
  "sungrowpower",
  "sunsharetek",
  "growatt",
  "goodwe",
  "deye",
  "deyeinverter",
  "catl",
  "sonnen",
  "senec",
  "tesla",
  "bosch-ebike",
  "shimano",
  "giant-bicycles",
  "specialized",
] as const;

export function isEnterpriseExcludedInput(...values: Array<string | null | undefined>): {
  excluded: boolean;
  matchedToken?: string;
} {
  const joined = values
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
    .join(" ")
    .toLowerCase();
  if (joined.includes("\u601d\u683c")) {
    return { excluded: true, matchedToken: "sigenergy" };
  }
  for (const token of ENTERPRISE_DENYLIST_TOKENS) {
    const re = new RegExp(`(?:^|[^a-z0-9])${token.replace(/-/g, "[-.]?")}(?:$|[^a-z0-9])`, "i");
    if (re.test(joined)) {
      return { excluded: true, matchedToken: token };
    }
  }
  return { excluded: false };
}
