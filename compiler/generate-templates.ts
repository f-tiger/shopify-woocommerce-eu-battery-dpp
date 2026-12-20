import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileShopifyLiquidBlock } from "./shopify-liquid-compiler.js";
import { buildWooCommerceComplianceZip } from "./woocommerce-zip-builder.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const sampleInput = {
  domain: "your-eu-store.example",
  brandName: "Your EU Battery Brand",
  modelName: "LMT 720Wh / BESS 2.5kWh Battery Pack",
  gtin14: "4006381333931",
  dppOrigin: "https://dpp.your-eu-store.example",
  chemistry: "LiFePO4",
  ratedEnergyKwh: 2.56,
};

const shopify = compileShopifyLiquidBlock(sampleInput);
fs.writeFileSync(
  path.join(repoRoot, "shopify/sections/eu-battery-dpp-block.liquid"),
  shopify.liquidSource,
  "utf8"
);

const woo = buildWooCommerceComplianceZip(sampleInput);
fs.writeFileSync(
  path.join(repoRoot, "woocommerce/siteready-eu-compliance/siteready-eu-compliance.php"),
  woo.phpSource,
  "utf8"
);
fs.writeFileSync(
  path.join(repoRoot, "woocommerce/siteready-eu-compliance/readme.txt"),
  woo.readmeTxt,
  "utf8"
);

console.log(
  `Generated templates: Shopify Liquid (${shopify.byteLength} bytes), WooCommerce ZIP (${woo.byteLength} bytes <= 8192).`
);
