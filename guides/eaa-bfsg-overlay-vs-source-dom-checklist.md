# EAA / German BFSG § 14 & Zero-Overlay Source-DOM Checklist (Shopify & WooCommerce)

> **Regulatory Context (Factual Timeline):** On **April 22, 2025**, the FTC approved a $1 million final order barring accessiBe from claiming automated overlay widgets automatically make websites WCAG-compliant without competent and reliable evidence ([FTC press release](https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million)). On **December 17, 2026**, the FTC opened a refund claims process for merchants (claims deadline: **March 17, 2027**). In our December 2026 empirical scan of **273 EU SMB storefronts**, **3/3** overlay-widget storefronts still failed automated source-DOM WCAG 2.2 AA checks.

## Why Agencies & Merchants Replace Overlays With Source-DOM Fixes

1. **Zero injected JavaScript widget bloat:** Fix underlying Liquid / PHP / HTML templates directly instead of layering a third-party overlay script over broken checkout forms.
2. **German BFSG § 14 / Anlage 3 truthfulness:** Only **22/202 (10.9%)** EU SMB stores in our benchmark linked a German § 14 BFSG accessibility statement, and **11/202 (5.4%)** passed all 6 deterministic WCAG 2.2 AA DOM checks.
3. **Dual compliance ahead of Feb 18, 2027:** Hardware/E-bike/portable-power merchants can pair source-DOM accessibility fixes with zero-cookie `/01/{gtin14}/21/{serial}` EU Battery Passport routing (`Reg. (EU) 2023/1542` & `TDDDG § 25`).

## 60-Second Verification Checklist

- [ ] Run a free, login-free 6-check source-DOM audit: [`https://siteready-eu.com/check/<your-domain>`](https://siteready-eu.com/vs/accessibe?utm_source=github_oss&utm_medium=guide&utm_campaign=dpp_overlay_checklist)
- [ ] Verify `<html lang="...">`, `<header>` / `<main>` landmarks, single `<h1>`, heading hierarchy (`H1 -> H2 -> H3`), explicit `<label for="...">` form controls, and image `alt` text inside theme source files.
- [ ] Keep mobile viewports (`375px` / `360px` WebView) free of horizontal overflow, `>=16px` inputs (no iOS zoom), and `>=44px` tap targets.
- [ ] Publish an honest DE/EN BFSG § 14 accessibility statement documenting actual conformance status and contact channels.
- [ ] Verify AI shopping crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) receive `HTTP 200` on product/price pages and `/llms.txt` v2.1 (no deprecated `## Optional`).
- [ ] Automate daily regression checks via [`overlay-widget-vs-source-dom-audit.json`](https://github.com/f-tiger/siteready-ai/blob/main/templates/n8n/overlay-widget-vs-source-dom-audit.json) (`n8n`) or `uses: f-tiger/siteready-ai@v1` (GitHub Action).

## Free Tools & One-Time Packs (No Recurring Overlay SaaS)

- **Comparison & Migration Timeline (`$9.90` / `$29` / `$99` one-time):** [SiteReady AI vs. accessiBe (`siteready-eu.com/vs/accessibe`)](https://siteready-eu.com/vs/accessibe?utm_source=github_oss&utm_medium=guide&utm_campaign=dpp_overlay_checklist)
- **Agency 1:30 Client Scorecard & 25-Domain Pack (`$99`):** [Partner Program (`siteready-eu.com/partners`)](https://siteready-eu.com/partners?utm_source=github_oss&utm_medium=guide&utm_campaign=dpp_overlay_checklist)
- **EU Battery Passport Kit (`$79` CMYK K100 QR lock, 100% credited):** [EU Battery DPP (`siteready-eu.com/eu-battery`)](https://siteready-eu.com/eu-battery?utm_source=github_oss&utm_medium=guide&utm_campaign=dpp_overlay_checklist)

> **Disclaimer:** Automated DOM checks cover ~35% of machine-testable WCAG 2.2 AA rules and are not legal advice. Manual assistive-technology testing remains required for full ADA / EAA / BFSG conformance. SiteReady AI operates strictly as a technical compliance compiler and edge mirror, NOT as the statutory 10-year EU Economic Operator under Regulation (EU) 2023/1542.
