import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  StorefrontKitError,
  compileShopifyLiquidBlock,
} from "../compiler/shopify-liquid-compiler.js";
import {
  MAX_WOOCOMMERCE_ZIP_BYTES,
  buildWooCommerceComplianceZip,
} from "../compiler/woocommerce-zip-builder.js";

describe("shopify-woocommerce-eu-battery-dpp storefront kit", () => {
  it("compiles a zero-cookie, WCAG 2.2 AA Shopify OS 2.0 Liquid block with GS1 GTIN-14 JSON-LD", () => {
    const out = compileShopifyLiquidBlock({
      domain: "voltbike-eu.example",
      brandName: "VoltBike GmbH",
      modelName: "VB-720 LMT Pack",
      gtin14: "4006381333931",
      dppOrigin: "https://dpp.voltbike-eu.example",
      chemistry: "LiFePO4",
      ratedEnergyKwh: 0.72,
    });
    expect(out.dppRouteMode).toBe("GS1_GTIN14");
    expect(out.dppPath).toBe("/01/04006381333931");
    expect(out.dppUrl).toBe("https://dpp.voltbike-eu.example/01/04006381333931");
    expect(out.liquidSource).toContain("product.metafields.siteready.dpp_url");
    expect(out.liquidSource).toContain("min-height: 44px");
    expect(out.liquidSource).toContain(":focus-visible");
    expect(out.liquidSource).toContain("application/ld+json");
    expect(out.liquidSource).not.toContain("document.cookie");
    expect(out.liquidSource).not.toContain("googletagmanager.com");
  });

  it("builds a <8KB WooCommerce compliance plugin ZIP with strict WordPress escaping", () => {
    const zip = buildWooCommerceComplianceZip({
      domain: "balkon-power.example",
      brandName: "BalkonPower GmbH",
      modelName: "BP-2560 Storage",
      gtin14: "4006381333931",
      dppOrigin: "https://dpp.balkon-power.example",
      chemistry: "LiFePO4",
      ratedEnergyKwh: 2.56,
    });
    expect(zip.byteLength).toBeGreaterThan(500);
    expect(zip.byteLength).toBeLessThanOrEqual(MAX_WOOCOMMERCE_ZIP_BYTES);
    expect(zip.phpSource).toContain("defined( 'ABSPATH' )");
    expect(zip.phpSource).toContain("esc_url(");
    expect(zip.phpSource).toContain("esc_html(");
    expect(zip.phpSource).toContain("wp_json_encode(");
    expect(zip.phpSource).not.toContain("setcookie");
  });

  it("excludes enterprise denylist brands from SMB template compiler", () => {
    expect(() =>
      compileShopifyLiquidBlock({
        domain: "ecoflow.com",
        brandName: "EcoFlow",
      })
    ).toThrow(StorefrontKitError);
  });

  it("ships a formula-injection-safe Google Sheets =AI() 3,000-cell EU Battery supplier audit CSV template", () => {
    const csvPath = resolve(
      process.cwd(),
      "templates/google-sheets/eu-battery-supplier-ai-audit-3000.csv"
    );
    const csv = readFileSync(csvPath, "utf8").trim();
    const lines = csv.split(/\r?\n/);
    expect(lines.length).toBe(4);
    expect(lines[0]).toContain("prompt_text_for_google_sheets_ai_function");
    for (const line of lines) {
      for (const cell of line.split(",")) {
        const unquoted = cell.replace(/^"/, "");
        expect(/^[=+\-@]/.test(unquoted)).toBe(false);
      }
    }
  });
});
