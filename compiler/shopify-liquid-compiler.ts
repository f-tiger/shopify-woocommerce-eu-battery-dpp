import {
  DEFAULT_SITE_ORIGIN,
  isEnterpriseExcludedInput,
  normalizeDomainSlug,
  validateAndNormalizeGtin,
} from "./helpers.js";

/**
 * Zero-OAuth, Zero-Cookie Shopify Online Store 2.0 Liquid Block Compiler
 * for Regulation (EU) 2023/1542 (EU Battery Passport) & German §14 BFSG.
 */

export const SHOPIFY_LIQUID_FILENAME = "eu-battery-dpp-block.liquid";

export interface StorefrontKitInput {
  domain: string;
  brandName: string;
  brandSlug?: string | null;
  skuSlug?: string | null;
  modelName?: string | null;
  gtin14?: string | null;
  dppOrigin?: string | null;
  siteReadyOrigin?: string | null;
  bfsgStatementUrl?: string | null;
  chemistry?: string | null;
  ratedEnergyKwh?: number | null;
  includeAttributionLink?: boolean;
}

export interface CompiledShopifyLiquidBundle {
  filename: typeof SHOPIFY_LIQUID_FILENAME;
  liquidSource: string;
  domain: string;
  dppUrl: string;
  dppPath: string;
  dppRouteMode: "GS1_GTIN14" | "PERMANENT_SHORTLINK";
  bfsgStatementUrl: string;
  peerBadgeUrl: string;
  byteLength: number;
}

export class StorefrontKitError extends Error {
  public readonly code: "NEGATIVE_ICP_EXCLUDED" | "INVALID_DOMAIN" | "INVALID_ORIGIN";
  constructor(
    code: "NEGATIVE_ICP_EXCLUDED" | "INVALID_DOMAIN" | "INVALID_ORIGIN",
    message: string
  ) {
    super(message);
    this.name = "StorefrontKitError";
    this.code = code;
  }
}

export function slugifyStorefrontSegment(
  raw: string | null | undefined,
  fallback: string
): string {
  const cleaned = (raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned.length > 0 ? cleaned : fallback;
}

function escapeHtmlText(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHttpsOrigin(rawOrigin: string | null | undefined, fallback: string): string {
  const candidate = (rawOrigin ?? "").trim();
  if (!candidate) return fallback.replace(/\/+$/, "");
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      throw new StorefrontKitError("INVALID_ORIGIN", "Origin must use https:// or http://.");
    }
    return `${parsed.protocol}//${parsed.host}`;
  } catch (err) {
    if (err instanceof StorefrontKitError) throw err;
    throw new StorefrontKitError("INVALID_ORIGIN", `Invalid origin URL: ${candidate}`);
  }
}

export function resolveStorefrontKitUrls(input: StorefrontKitInput) {
  const icp = isEnterpriseExcludedInput(
    input.domain,
    input.brandName,
    input.dppOrigin,
    input.bfsgStatementUrl
  );
  if (icp.excluded) {
    throw new StorefrontKitError(
      "NEGATIVE_ICP_EXCLUDED",
      `Domain/brand "${icp.matchedToken}" is outside the SMB/Mid-Market template scope.`
    );
  }

  const normalizedDomain = normalizeDomainSlug(input.domain);
  if (!normalizedDomain) {
    throw new StorefrontKitError(
      "INVALID_DOMAIN",
      "A valid public SMB merchant domain is required."
    );
  }

  const siteOrigin = sanitizeHttpsOrigin(input.siteReadyOrigin, DEFAULT_SITE_ORIGIN);
  const dppOrigin = sanitizeHttpsOrigin(input.dppOrigin, siteOrigin);

  let normalizedGtin14: string | null = null;
  if (typeof input.gtin14 === "string" && input.gtin14.trim()) {
    const check = validateAndNormalizeGtin(input.gtin14.trim());
    if (check.valid && check.gtin14) {
      normalizedGtin14 = check.gtin14;
    }
  }

  const brandSlug = slugifyStorefrontSegment(
    input.brandSlug?.trim() || input.brandName.trim() || normalizedDomain.split(".")[0],
    "eu-brand"
  );
  const skuSlug = slugifyStorefrontSegment(
    input.skuSlug ?? input.modelName ?? "flagship-battery",
    "flagship-battery"
  );
  const dppRouteMode: "GS1_GTIN14" | "PERMANENT_SHORTLINK" = normalizedGtin14
    ? "GS1_GTIN14"
    : "PERMANENT_SHORTLINK";
  const dppPath = normalizedGtin14 ? `/01/${normalizedGtin14}` : `/p/${brandSlug}/${skuSlug}`;
  const dppUrl = `${dppOrigin}${dppPath}`;

  let bfsgStatementUrl = `https://${normalizedDomain}/pages/barrierefreiheitserklaerung`;
  if (input.bfsgStatementUrl?.trim()) {
    try {
      const parsed = new URL(input.bfsgStatementUrl.trim());
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        bfsgStatementUrl = parsed.toString();
      }
    } catch {
      // keep fallback
    }
  }

  const peerBadgeUrl = `${siteOrigin}/eu-battery?ref=storefront_badge&src=${encodeURIComponent(
    normalizedDomain
  )}`;

  return {
    normalizedDomain,
    siteOrigin,
    dppOrigin,
    dppPath,
    dppUrl,
    dppRouteMode,
    bfsgStatementUrl,
    peerBadgeUrl,
    brandSlug,
    skuSlug,
    normalizedGtin14,
  };
}

export function compileShopifyLiquidBlock(
  input: StorefrontKitInput
): CompiledShopifyLiquidBundle {
  const urls = resolveStorefrontKitUrls(input);
  const safeBrand = escapeHtmlText(input.brandName.trim() || urls.normalizedDomain);
  const safeModel = escapeHtmlText(
    (input.modelName ?? "").trim() || `${input.brandName.trim()} EU Battery SKU`
  );
  const includeAttr = input.includeAttributionLink ?? true;

  const additionalProperties: Array<Record<string, unknown>> = [
    {
      "@type": "PropertyValue",
      name: "EU_Battery_DPP_URI",
      propertyID: "https://eur-lex.europa.eu/eli/reg/2023/1542/oj",
      value: urls.dppUrl,
    },
    {
      "@type": "PropertyValue",
      name: "BFSG_Sec14_Barrierefreiheitserklaerung",
      value: urls.bfsgStatementUrl,
    },
  ];
  if (input.chemistry?.trim()) {
    additionalProperties.push({
      "@type": "PropertyValue",
      name: "Battery_Cell_Chemistry",
      value: input.chemistry.trim(),
    });
  }
  if (typeof input.ratedEnergyKwh === "number" && Number.isFinite(input.ratedEnergyKwh) && input.ratedEnergyKwh > 0) {
    additionalProperties.push({
      "@type": "PropertyValue",
      name: "Rated_Energy_Capacity_kWh",
      unitCode: "KWH",
      value: Number(input.ratedEnergyKwh.toFixed(3)),
    });
  }

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: (input.modelName ?? "").trim() || `${input.brandName.trim()} Battery System`,
    brand: { "@type": "Brand", name: input.brandName.trim() || urls.normalizedDomain },
    ...(urls.normalizedGtin14 ? { gtin14: urls.normalizedGtin14 } : {}),
    additionalProperty: additionalProperties,
  };
  const serializedJsonLd = JSON.stringify(productJsonLd, null, 2).replace(/</g, "\\u003c");

  const schemaDefinition = {
    name: "EU Battery DPP & BFSG",
    tag: "section",
    class: "sr-eu-dpp-wrapper",
    settings: [
      {
        type: "text",
        id: "heading_de",
        label: "Compliance Heading (DE/EN)",
        default: "EU-Batteriepass & Barrierefreiheit (VO (EU) 2023/1542)",
      },
      {
        type: "url",
        id: "default_dpp_url",
        label: "EU Battery Digital Product Passport URL",
      },
      {
        type: "url",
        id: "bfsg_statement_url",
        label: "§14 BFSG Barrierefreiheitserklärung URL",
      },
    ],
    presets: [{ name: "EU Battery DPP & BFSG Compliance Block" }],
  };

  const attributionBlock = includeAttr
    ? `  <p class="sr-eu-dpp-meta">
    Technischer DPP- &amp; WCAG-2.2-AA-Preflight kompiliert mit
    <a href="${escapeHtmlText(urls.peerBadgeUrl)}" rel="noopener">SiteReady AI Technical Compliance Preflight</a>
    (automatisierte technische Prüfung; gesetzliche Wirtschaftsakteur-Pflicht verbleibt beim Händler).
  </p>`
    : "";

  const liquidSource = `{% comment %}
  MIT Zero-Cookie EU Battery DPP (VO (EU) 2023/1542) & §14 BFSG Shopify OS 2.0 Section
  Domain: ${escapeHtmlText(urls.normalizedDomain)} · Zero cookies · Zero external JS · WCAG 2.2 AA contrast >= 7.2:1
{% endcomment %}
{%- assign sr_dpp_url = product.metafields.siteready.dpp_url | default: section.settings.default_dpp_url | default: '${escapeHtmlText(urls.dppUrl)}' -%}
{%- assign sr_bfsg_url = section.settings.bfsg_statement_url | default: '${escapeHtmlText(urls.bfsgStatementUrl)}' -%}
{%- assign sr_heading = section.settings.heading_de | default: 'EU-Batteriepass & Barrierefreiheit (VO (EU) 2023/1542)' -%}

<style>
  .sr-eu-dpp-card { background-color: #ffffff; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px 18px; margin: 16px 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; line-height: 1.5; }
  .sr-eu-dpp-title { margin: 0 0 8px 0; font-size: 1rem; font-weight: 700; color: #0f172a; }
  .sr-eu-dpp-desc { margin: 0 0 12px 0; font-size: 0.875rem; color: #1e293b; }
  .sr-eu-dpp-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .sr-eu-dpp-btn { display: inline-flex; align-items: center; min-height: 44px; padding: 10px 14px; border-radius: 6px; background-color: #065f46; color: #ffffff !important; font-size: 0.875rem; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
  .sr-eu-dpp-bfsg-link { display: inline-flex; align-items: center; min-height: 44px; padding: 10px 12px; border-radius: 6px; border: 1px solid #334155; background-color: #f8fafc; color: #0f172a !important; font-size: 0.875rem; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
  .sr-eu-dpp-btn:focus-visible, .sr-eu-dpp-bfsg-link:focus-visible, .sr-eu-dpp-meta a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
  .sr-eu-dpp-meta { margin: 12px 0 0 0; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 0.75rem; color: #334155; }
  .sr-eu-dpp-meta a { color: #0f172a; text-decoration: underline; text-underline-offset: 2px; }
</style>

<div class="sr-eu-dpp-card" role="region" aria-labelledby="sr-eu-dpp-heading-{{ section.id | default: 'main' }}">
  <h2 id="sr-eu-dpp-heading-{{ section.id | default: 'main' }}" class="sr-eu-dpp-title">
    {{ sr_heading | escape }}
  </h2>
  <p class="sr-eu-dpp-desc">
    Technische Produktdaten gemäß Verordnung (EU) 2023/1542 (Anhang VI &amp; XIII) für <strong>{{ product.title | default: '${safeModel}' | escape }}</strong> (${safeBrand}).
  </p>
  <div class="sr-eu-dpp-actions">
    <a class="sr-eu-dpp-btn" href="{{ sr_dpp_url | escape }}" rel="noopener">
      Digitalen EU-Batteriepass öffnen (${escapeHtmlText(urls.dppPath)})
    </a>
    <a class="sr-eu-dpp-bfsg-link" href="{{ sr_bfsg_url | escape }}">
      Barrierefreiheitserklärung (§14 BFSG)
    </a>
  </div>
${attributionBlock}
</div>

<script type="application/ld+json">
${serializedJsonLd}
</script>

{% schema %}
${JSON.stringify(schemaDefinition, null, 2)}
{% endschema %}
`;

  return {
    filename: SHOPIFY_LIQUID_FILENAME,
    liquidSource,
    domain: urls.normalizedDomain,
    dppUrl: urls.dppUrl,
    dppPath: urls.dppPath,
    dppRouteMode: urls.dppRouteMode,
    bfsgStatementUrl: urls.bfsgStatementUrl,
    peerBadgeUrl: urls.peerBadgeUrl,
    byteLength: new TextEncoder().encode(liquidSource).byteLength,
  };
}
