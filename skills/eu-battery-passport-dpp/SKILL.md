---
name: eu-battery-passport-dpp
description: Compile Regulation (EU) 2023/1542 EU Battery Digital Product Passports (mandatory 2027-02-18 for LMT e-bikes, e-scooters, and >2kWh industrial/home energy storage), generate GS1 Digital Link (/01/{gtin}/21/{serial}) ISO/IEC 18004 QR codes and CMYK K100 print vectors, and enforce cookie-free GDPR/TDDDG public passport pages for Shopify and WooCommerce brands.
---

# EU Battery Digital Product Passport (`eu-battery-passport-dpp`)

Regulation (EU) 2023/1542 Articles 77–78 mandate an electronic **Battery Passport** accessible via QR code starting **18 February 2027** for all LMT batteries (e-bikes, e-scooters), industrial batteries `>2 kWh` (balcony/home storage, portable power stations), and EV batteries placed on the EU market.

## 1. Mandatory Technical Architecture

1. **GS1 Digital Link URI Resolution**:
   - Format: `https://dpp.yourdomain.eu/01/{14-digit-GTIN}/21/{serial_or_lot}`
   - Must resolve cleanly on mobile scanners without login walls, app installs, or third-party ad trackers.
2. **Strict Cookie-Free & Tracker-Free Public Passport Isolation (EU TDDDG § 25)**:
   - Statutory customer compliance documents under `/01/*` must render with **zero tracking cookies, zero analytics scripts, and zero external font requests**.
3. **Truthful Null Handling for Unverified Lab Metrics**:
   - Never fabricate carbon footprint (`kg CO2e/kWh`) or recycled cobalt/lithium/nickel shares. Keep unverified lab values `null` with an explicit `missing_reason` until notified-body test certificates are uploaded.
4. **Physical Label Print Durability**:
   - Export pure-black **CMYK K100 (`0 0 0 1 setcmykcolor`) EPS/PDF vector QR labels** with ISO/IEC 18004 Error Correction Level `Q` or `H` for laser engraving or thermal labels.

## 2. Live Pre-Check & Self-Serve Compiler

- Test any Shopify or WooCommerce battery product URL or compile a print-ready GS1 Digital Link QR + BYOC Cloudflare Worker Escape-Hatch `.zip` at `https://siteready-eu.com/eu-battery` (`$79` 2027 Price-Lock Reserve / `$499` Single-Brand Passport Compiler).
