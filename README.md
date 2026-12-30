# Shopify & WooCommerce EU Battery Passport (2023/1542) + German § 14 BFSG Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![CI](https://github.com/f-tiger/shopify-woocommerce-eu-battery-dpp/actions/workflows/ci.yml/badge.svg)](https://github.com/f-tiger/shopify-woocommerce-eu-battery-dpp/actions/workflows/ci.yml)

> **Live Domain Check (Free, No Login):** Check your Shopify or WooCommerce store's `/01/` GS1 Digital Link endpoint and EU Battery Passport (2023/1542) readiness ahead of Feb 18, 2027 -> **[https://www.siteready-eu.com/](https://www.siteready-eu.com/)**

**Languages / 语言 / Sprachen:** [English Guide](./guides/en/README.md) · [Deutsch (Praxisleitfaden)](./guides/de/README.md) · [中文跨境出海工程指南](./guides/zh/README.md)

The first **MIT-licensed, zero-cookie, zero-OAuth** storefront kit for **SMB & Mid-Market EU D2C brands and OEMs** selling **LMT E-bikes**, **>2 kWh balcony/home energy storage (Balkonkraftwerk / ESS)**, and **portable power stations** on **Shopify** or **WooCommerce** ahead of the **2027-02-18 EU Battery Regulation (EU) 2023/1542 Article 77** deadline.

## Shopify EU Battery Passport QR Code 2027

In our `n=273` empirical benchmark, **0/124 (`0.0%`)** EU Shopify storefronts served a live `/01/` GS1 Digital Link Battery Passport endpoint and **115/124 (`92.7%`)** shipped auto-generated Shopify UCP boilerplate on `/llms.txt`. Use the zero-cookie OS 2.0 Liquid section below and verify your store at [https://www.siteready-eu.com/](https://www.siteready-eu.com/).

## WooCommerce EU Batterieverordnung 2027 GS1 Digital Link

Across **22 EU WooCommerce stores** benchmarked, **0/22 (`0.0%`)** served a zero-cookie `/01/` GS1 Digital Link route under TDDDG § 25, and only **11/22 (`50.0%`)** exposed `/llms.txt`. EU Dec 2026 guidance defers carbon-footprint display (Row 17) and delays supply-chain due diligence to Aug 2027 — existing technical specs suffice to lock print-ready CMYK K100 QR codes (`$79` `id.<domain>` CNAME lock).

## EN 301 549 BFSG Online-Shop Check

Only **22/202 (`10.9%`)** EU SMB stores linked to a German § 14 BFSG accessibility statement and only **11/202 (`5.4%`)** passed all 6 deterministic WCAG 2.2 AA DOM checks. Run an instant check at [https://www.siteready-eu.com/](https://www.siteready-eu.com/).

## What Is Inside

| Component | Path | Guarantees |
| --- | --- | --- |
| **Shopify Online Store 2.0 Section** | [`shopify/sections/eu-battery-dpp-block.liquid`](./shopify/sections/eu-battery-dpp-block.liquid) | Zero Shopify App OAuth, zero cookies, zero external blocking JS, WCAG 2.2 AA `>=7.2:1` contrast, `44px` touch targets, `product.metafields.siteready.dpp_url` support, Schema.org `Product` JSON-LD, German § 14 BFSG link |
| **WooCommerce / WordPress Drop-in Plugin (`< 8 KB` ZIP)** | [`woocommerce/siteready-eu-compliance/`](./woocommerce/siteready-eu-compliance/siteready-eu-compliance.php) | Strict WordPress escaping (`ABSPATH`, `esc_url`, `esc_html`, `esc_attr`, `wp_json_encode`), per-SKU `_siteready_dpp_url` post meta override, zero cookies, zero external JS |
| **Standalone Pure-TS Compilers** | [`compiler/`](./compiler/) | Pure TypeScript + `fflate` (`0` private dependencies, `0` native bindings) |
| **Trilingual Compliance Engineering Guides** | [`guides/zh/`](./guides/zh/README.md) · [`guides/de/`](./guides/de/README.md) · [`guides/en/`](./guides/en/README.md) | 4 fatal production traps: LMT zero-2kWh exemption, RGB 4-color black QR smudging vs CMYK K100, `/01/*` cookie leaks under TDDDG § 25, and native BFSG DOM fixes vs risky JS overlays |

## 60-Second Install

### Shopify (Online Store 2.0)
1. Copy [`shopify/sections/eu-battery-dpp-block.liquid`](./shopify/sections/eu-battery-dpp-block.liquid) into your theme's `sections/` folder.
2. Add the **EU Battery DPP & BFSG Compliance Block** section in Shopify Theme Editor on your product template.
3. Optional per-SKU URL: define a Product Metafield `siteready.dpp_url` pointing to your isolated zero-cookie `/01/{gtin14}/21/{serial}` Battery Passport endpoint (never a tracked Shopify `/pages/...` route!).

### WooCommerce / WordPress
1. Zip [`woocommerce/siteready-eu-compliance/`](./woocommerce/siteready-eu-compliance/) (or run `pnpm build && pnpm generate:templates`) and upload in **WordPress Admin → Plugins → Add New → Upload Plugin**.
2. Optional per-SKU URL: set custom field `_siteready_dpp_url` on each battery product.

## Verify Your Passport Route & GTIN-14 (Zero npm Required)

Pair this storefront block with [SiteReady AI (`f-tiger/siteready-ai`)](https://github.com/f-tiger/siteready-ai):

- **GitHub Marketplace Action (`<2s`)**: Add [`uses: f-tiger/siteready-ai@v1`](https://github.com/marketplace/actions/siteready-ai-llms-txt-v2-1-wcag-2-2-aa-eu-battery-dpp-audit) with `dpp_gtin`, `dpp_serial`, or batch `dpp_csv` in CI.
- **Official MCP Registry + MIT Agent Skills (`96.3%` Eval Pattern)**: `claude mcp add --transport http siteready https://siteready.agiscorecard.com/api/mcp` + `npx skills add f-tiger/siteready-ai` (matching Google's April 2026 MCP + Agent Skills pairing: `96.3%` pass rate with `63%` fewer tokens) or install [`siteready-mcp-1.3.0.mcpb`](https://github.com/f-tiger/siteready-ai/releases/download/v1.3.0/siteready-mcp-1.3.0.mcpb).
- **Chrome Auto Browse, `/` Shopping Skills & Google Sheets `=AI()` 3,000-Cell Supplier Triage**: Import [`templates/google-sheets/eu-battery-supplier-ai-audit-3000.csv`](./templates/google-sheets/eu-battery-supplier-ai-audit-3000.csv) into Google Sheets (`=AI(H2)` fills up to 3,000 supplier rows per request with clickable web citations) and test accessible checkout DOM labels, Universal Cart `gtin14` offers, and Google Merchant Center's **Jan 31, 2027 `>=500×500px` crawlable `image_link`** requirement at [`siteready-eu.com/chrome-auto-browse-readiness`](https://siteready-eu.com/chrome-auto-browse-readiness?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit).
- **Zero-Install `n8n` Automation Templates**: [`woocommerce-ai-shopping-readiness-check.json`](https://github.com/f-tiger/siteready-ai/blob/main/templates/n8n/woocommerce-ai-shopping-readiness-check.json) · [`overlay-widget-vs-source-dom-audit.json`](https://github.com/f-tiger/siteready-ai/blob/main/templates/n8n/overlay-widget-vs-source-dom-audit.json) · [`eu-battery-dpp-bom-validator.json`](https://github.com/f-tiger/siteready-ai/blob/main/templates/n8n/eu-battery-dpp-bom-validator.json) · [`competitor-llms-wcag-drift-monitor.json`](https://github.com/f-tiger/siteready-ai/blob/main/templates/n8n/competitor-llms-wcag-drift-monitor.json).
- **Zero-Overlay EAA/BFSG Migration Checklist (FTC Dec 2026 Refund Window -> Mar 17, 2027)**: [`guides/eaa-bfsg-overlay-vs-source-dom-checklist.md`](./guides/eaa-bfsg-overlay-vs-source-dom-checklist.md) · [`siteready-eu.com/vs/accessibe`](https://siteready-eu.com/vs/accessibe?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit).
- **Self-Serve Profound Alternative (`$9.90 / $29 / $99` & `$79 / $499 / $1,499` EU DPP)**: [`siteready-eu.com/vs/profound`](https://siteready-eu.com/vs/profound?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit).
- **Shopify / WooCommerce Agency & Creator Partner Program (`1:30` Client Audit Multiplier)**: Run free pre-sales EU Battery DPP + AI Shopping (`UCP`/`ACP`) client scorecards, unlock 25-domain agency Fix-Packs (`$99`), or earn `35%` partner share -> [`siteready-eu.com/partners`](https://siteready-eu.com/partners?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit).
- **Also Shipping Hardware / D2C SKUs to the US? (`2026` CBP Form 7501 & Section 301 Calculator)**: Verify 3-line CBP Form 7501 duty stacking (`Ch. 99 §301 -> §232 -> Base + MPF`) and Alibaba/1688 landed cost -> [`source.agiscorecard.com`](https://source.agiscorecard.com/?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit_us_bridge).
- **Local CLI (from GitHub source)**:

```bash
git clone --depth 1 https://github.com/f-tiger/siteready-ai.git
cd siteready-ai && pnpm install && pnpm build

# Validate GTIN-14 Modulo-10 & LMT / >2kWh Art. 77 applicability
node packages/eu-battery-dpp/dist/cli.js check-gtin 4006381333931 --serial BAT2027DE01 --category LMT_EBIKE

# Scan your live /01/* passport route for illegal Set-Cookie / GA4 / Shopify pixels (TDDDG § 25)
node packages/eu-battery-dpp/dist/cli.js scan-cookies https://dpp.your-store.example/01/04006381333931/21/BAT2027DE01
```

## Need the Zero-Cookie `/01/*` EU Backend & CMYK K100 Print Vectors?

A storefront block only renders the front-end compliance links. Your QR codes and product links still require an isolated, zero-cookie **EU (`weur`) GS1 Digital Link** backend and **CMYK K100 (`0 0 0 1 setcmykcolor`)** print-ready EPS/PDF files so corrugated cartons do not fail customs scanners:

- **Pre-Shipment CMYK K100 Lock (`$79`, 100% credited toward annual `$420`/`$1,420`)**: Lock GTIN-14 routing before factory carton printing, keep pending lab carbon footprint/recycled shares honestly `null` + `missing_reason`, and export a standalone Cloudflare Worker `.zip` Escape Hatch anytime -> [SiteReady AI EU Battery DPP](https://siteready-eu.com/eu-battery?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit)

## Also Selling on WooCommerce? Don't Miss Google AI Mode (`UCP`) & ChatGPT Shopping (`ACP`)

In our December 2026 empirical scan of **273 reachable EU SMB & OSS sites** (`24` Negative-ICP enterprises excluded):

- **`115 / 273` (`42.1%`)** served Shopify's native UCP boilerplate in `/llms.txt` — while **`93 / 273` (`34.1%`)** lacked `/llms.txt` completely.
- **`0 / 273` (`0.0%`)** passed Nov 2026 `llms.txt` v2.1 (`Base URL:` + relative headings, no `## Optional`).
- **`0 / 273` (`0.0%`)** exposed a live GS1 Digital Link DPP route; only **`22 / 273` (`8.1%`)** linked a BFSG accessibility statement (`4,134` automated DOM errors, `15.14` avg/site; **`3 / 3`** overlay-widget sites still failed WCAG DOM checks).

Test your WooCommerce, Shopware, Magento, or custom storefront free in 10 seconds -> [WooCommerce AI Shopping Rescue](https://siteready-eu.com/woocommerce-ai-shopping-rescue?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit) · [Agency Partner Hub (`/partners`)](https://siteready-eu.com/partners?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit) · [Live AI-Readiness Benchmarks](https://siteready-eu.com/benchmarks?utm_source=github_oss&utm_medium=oss&utm_campaign=shopify_woo_dpp_kit) · [Download CC-BY-4.0 Dataset (CSV)](https://github.com/f-tiger/siteready-ai/blob/main/benchmarks/eu-smb-ai-readiness-2026-12.csv) · [(JSON)](https://github.com/f-tiger/siteready-ai/blob/main/benchmarks/eu-smb-ai-readiness-2026-12.json) · [Dataset Card](https://github.com/f-tiger/siteready-ai/tree/main/benchmarks) · [Sample Scorecard](https://siteready-eu.com/check/siteready-eu.com)

> **Disclaimer**: Automated DOM checks cover ~35% of machine-testable WCAG 2.2 AA rules and are not legal advice. SiteReady AI operates strictly as a technical compliance compiler and edge mirror, NOT as the statutory 10-year EU Economic Operator under Regulation (EU) 2023/1542.
