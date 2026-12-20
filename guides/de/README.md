# Praxisleitfaden 2027: EU-Batteriepass (VO (EU) 2023/1542) & § 14 BFSG für Shopify & WooCommerce

Technischer Leitfaden für europäische E-Bike-, Balkonkraftwerk-/Heimspeicher- (>2 kWh) und Powerstation-Händler sowie Importeure vor dem verpflichtenden Stichtag **18.02.2027 (Artikel 77 VO (EU) 2023/1542)**.

---

## Die 4 häufigsten technischen Stolperfallen in der Praxis

### 1. Irrtum „Unter 2 kWh kein Batteriepass“ — LMT-E-Bike-Batterien haben **keine** 2-kWh-Ausnahme
- Gemäß **Artikel 77 Absatz 1 VO (EU) 2023/1542** benötigt **jede LMT-Batterie** (leichte Verkehrsmittel wie Pedelecs, E-Bikes, E-Scooter) ab dem **18.02.2027** einen elektronischen Batteriepass auf Artikelebene (`/01/{gtin14}/21/{serial}`), **unabhängig von der Kapazität** (auch bei 360 Wh / 500 Wh / 720 Wh).
- Die 2-kWh-Schwelle gilt ausschließlich für Industriebatterien (`INDUSTRIAL_OVER_2KWH` → Artikel 77 `ITEM_DPP`). Gerätebatterien <= 2 kWh benötigen weiterhin den QR-Code nach Artikel 13(6) / Anhang VI (`BATCH_QR`, `/01/{gtin14}/10/{batch}`).

### 2. RGB-4-Farb-Schwarz ruiniert QR-Codes auf Wellpappe & Typenschildern
- Standard-QR-Generatoren exportieren RGB-Schwarz, das im Druck als 4-Farb-Schwarz (CMYK-Mischschwarz) separiert wird. Schon minimale Passerabweichungen auf Versandkartons oder Typenschildern führen zu unlesbaren QR-Codes bei Zoll- und Marktüberwachungskontrollen.
- **Druckstandard**: Ausschließliche Verwendung von **Rein-Schwarz CMYK K100 (`0 0 0 1 setcmykcolor`)** als Vektor-EPS/PDF mit **>= 12 mm** physischer Kantenlänge und 4-Modul-Ruhezone.

### 3. Cookie- und Tracking-Lecks auf `/01/*`-Batteriepass-Seiten (TDDDG § 25 & DSGVO)
- Wer die gesetzliche GS1-Digital-Link-Zielseite direkt als normale Shopify- oder WordPress-Unterseite ausspielt, lädt automatisch `_shopify_s`, `_ga`, Meta/TikTok-Pixel oder Google Fonts — ein Verstoß gegen **§ 25 TDDDG** und den Grundsatz der Datenminimierung (Art. 5 DSGVO).
- **Saubere Trennung**:
  1. Im Shop nur den **cookie-freien Frontend-Block** aus diesem Repository einbinden ([Shopify Liquid](../../shopify/sections/eu-battery-dpp-block.liquid) / [WooCommerce Plugin](../../woocommerce/siteready-eu-compliance/siteready-eu-compliance.php));
  2. Die gesetzliche `/01/*`-Seite auf einer isolierten, cookie- und analytics-freien EU-Subdomain (`dpp.ihr-shop.de` via BYOC CNAME) ausliefern;
  3. Bestehende URLs sofort mit dem kostenlosen MIT-CLI direkt aus GitHub prüfen (oder in CI per [GitHub Marketplace Action](https://github.com/marketplace/actions/siteready-ai-llms-txt-v2-1-wcag-2-2-aa-eu-battery-dpp-audit) `f-tiger/siteready-ai@v1`):
     ```bash
     git clone --depth 1 https://github.com/f-tiger/siteready-ai.git && cd siteready-ai && pnpm install && pnpm build
     node packages/eu-battery-dpp/dist/cli.js scan-cookies https://dpp.ihr-shop.de/01/04006381333931/21/BAT2027DE01
     ```

### 4. § 14 BFSG (Barrierefreiheitsstärkungsgesetz): Native DOM-Fixes statt riskanter JS-Overlays
- JS-Barrierefreiheits-Overlays beheben strukturelle WCAG-2.2-AA-Mängel im DOM nicht zuverlässig und bergen zudem Supply-Chain-Risiken.
- Setzen Sie auf **native semantische HTML/CSS-Strukturen** (Kontrast >= 4,5:1, 44-px-Klickflächen, sichtbare `:focus-visible`-Rahmen, `<main>`-Landmark, vollständige `<label>`/`alt`-Attribute) plus eine klar verlinkte **Barrierefreiheitserklärung nach § 14 BFSG**.

## Weiterführende Werkzeuge (Open-Core)

- **Kostenlose lokale Prüfung (MIT CLI)**: [`@siteready/eu-battery-dpp`](https://github.com/f-tiger/siteready-ai)
- **Druckfertige CMYK-K100-Vektoren, EU-VIES-Reparaturbetrieb-Gate & Cloudflare-Worker-`.zip`-Self-Custody**: [SiteReady AI EU-Batteriepass](https://siteready.agiscorecard.com/eu-battery?utm_source=github_oss&utm_medium=oss&utm_campaign=de_guide) · [Lieferanten-Check für Importeure](https://siteready.agiscorecard.com/de/lieferanten-batteriepass-check?utm_source=github_oss&utm_medium=oss&utm_campaign=de_guide)

> **Rechtlicher Hinweis**: Automatisierte DOM-Prüfungen decken ca. 35 % der maschinell prüfbaren WCAG-2.2-AA-Kriterien ab und ersetzen keine Rechtsberatung. SiteReady AI fungiert ausschließlich als technischer Compliance-Compiler und Edge-Mirror, nicht als gesetzlicher Wirtschaftsakteur nach VO (EU) 2023/1542.
