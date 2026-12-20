# 2027 EU Battery Passport ((EU) 2023/1542) & German § 14 BFSG Engineering Playbook (EN)

Built for Shopify & WooCommerce D2C hardware brands and EU importers preparing for the **2027-02-18** mandatory enforcement of **Regulation (EU) 2023/1542 Article 77**.

---

## The 4 Production Engineering Traps to Avoid

1. **Zero 2 kWh Exemption for LMT / E-Bike Batteries**:
   - Under Article 77(1), **every Light Means of Transport (LMT) battery** (e-bikes, e-scooters) requires an item-level Digital Battery Passport (`/01/{gtin14}/21/{serial}`) by `2027-02-18` even if capacity is 0.36–0.72 kWh. The >2 kWh threshold applies to industrial batteries (`INDUSTRIAL_OVER_2KWH`).
2. **RGB 4-Color Black QR Smudging on Cartons & Nameplates**:
   - Standard web PNG/SVG QR generators output RGB black, which print shops separate into 4-color composite CMYK black that smudges on corrugated cardboard and fails barcode scanners. Always print pure-black **CMYK K100 (`0 0 0 1 setcmykcolor`)** vector EPS/PDF at `>= 12 mm` with a 4-module quiet zone.
3. **Cookie & Analytics Leaks on Statutory `/01/*` Passport Routes (EU TDDDG § 25)**:
   - Serving `/01/{gtin14}/21/{serial}` from a regular Shopify or WordPress theme leaks `_shopify_s`, `_ga`, and ad pixels. Keep the storefront block on your shop ([Shopify Liquid](../../shopify/sections/eu-battery-dpp-block.liquid) / [WooCommerce Plugin](../../woocommerce/siteready-eu-compliance/siteready-eu-compliance.php)) and point passport links to an isolated zero-cookie EU endpoint. Verify live endpoints directly from GitHub source (or via [GitHub Marketplace Action](https://github.com/marketplace/actions/siteready-ai-llms-txt-v2-1-wcag-2-2-aa-eu-battery-dpp-audit) `f-tiger/siteready-ai@v1`):
     ```bash
     git clone --depth 1 https://github.com/f-tiger/siteready-ai.git && cd siteready-ai && pnpm install && pnpm build
     node packages/eu-battery-dpp/dist/cli.js scan-cookies https://dpp.your-store.example/01/04006381333931/21/BAT2027DE01
     ```
4. **Native DOM Accessibility vs Risky JS Overlays (German § 14 BFSG / EAA)**:
   - Third-party JS accessibility overlays fail structural WCAG 2.2 AA audits and introduce supply-chain risk. Ship native semantic markup (`>=4.5:1` contrast, `44px` touch targets, `:focus-visible`, explicit `<label>`/`alt`, `<main>` landmark) plus a statutory § 14 BFSG statement link.

## Honest Pending-Lab Workflow (Never Fabricate Metrics)

If accredited carbon footprint or recycled cobalt/lithium/nickel lab reports are still pending before carton printing, **never invent placeholder percentages**. Lock your canonical GS1 Digital Link route now with explicit `null` + `missing_reason` slots and publish final lab metrics once certified -> [SiteReady AI EU Battery DPP](https://siteready.agiscorecard.com/eu-battery?utm_source=github_oss&utm_medium=oss&utm_campaign=en_guide).

> **Disclaimer**: Automated DOM checks cover ~35% of machine-testable WCAG 2.2 AA rules and are not legal advice. SiteReady AI operates strictly as a technical compliance compiler and edge mirror, NOT as the statutory 10-year EU Economic Operator under Regulation (EU) 2023/1542.
