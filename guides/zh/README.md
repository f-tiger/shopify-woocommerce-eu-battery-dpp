# 2027 欧盟电池护照（(EU) 2023/1542）与德国 § 14 BFSG 独立站合规工程实战指南（中文版）

面向深圳/东莞/华南出海 **E-bike（电助力自行车）、>2 kWh 阳台光伏/家储（Balkonkraftwerk / ESS）与便携储能** 的 Shopify / WooCommerce 独立站研发与合规团队。

- **华南彩盒/铭牌春节前印厂锁版参考截单日**：`2027-01-18`
- **欧盟电池法规 (EU) 2023/1542 第 77 条数字电池护照强制生效日**：`2027-02-18`

---

## 跨境独立站最容易踩爆的 4 个工程生死坑

### 坑 1：误以为“小于 2 kWh 就不用做电池护照”——LMT 电助力自行车 **100% 无 2 kWh 豁免**
- 根据 **Regulation (EU) 2023/1542 第 77 条第 1 款**，凡属于 **LMT（轻型交通工具：电助力自行车、电动滑板车等）** 的电池，哪怕容量只有 `0.36 kWh` / `0.5 kWh` / `0.72 kWh`，都**没有任何 2 kWh 豁免**，必须从 `2027-02-18` 起为每一颗/每批产品提供带 GS1 Digital Link（`/01/{gtin14}/21/{serial}`）的电子数字电池护照（`ITEM_DPP`）。
- 只有**非 LMT 且容量 ≤ 2 kWh 的便携电池**适用第 13(6) 条的批次二维码（`BATCH_QR`，`/01/{gtin14}/10/{batch}`）。

### 坑 2：直接用普通网页工具导出 RGB 四色黑二维码印在瓦楞纸箱和电池铭牌上
- 普通二维码生成器导出的是 `RGB (0,0,0)` PNG/SVG，印厂转 CMYK 时会变成 **四色套印黑（C75 M68 Y67 K90）**。在瓦楞纸箱柔性版印刷或热转印电池铭牌上，四色网点稍有 0.1mm 偏移就会导致 **二维码糊码、边缘发虚，欧盟海关或市场监管扫码枪直接拒识**。
- **工程硬标准**：必须使用纯单黑 **`0 0 0 1 setcmykcolor`（CMYK K100，C=0 M=0 Y=0 K=100）** 的 PostScript EPS / 矢量 PDF，保证最小物理边长 **`>= 12 mm`** 与标准 **4-module 物理静区（Quiet Zone）**。

### 坑 3：把 `/01/{gtin14}/21/{serial}` 电池护照页直接建在 Shopify / WordPress 主站普通页面里
- 如果你用 Shopify `/pages/battery-passport` 或带主站主题页头页脚的 WordPress 页面承载法定电池护照，浏览器一打开就会自动写入 `_shopify_s`、`_shopify_y`、`_ga`、Meta/TikTok 像素或 Google Fonts 外部请求，直接触发 **德国 TDDDG § 25（原 TTDSG）无同意植入 Cookie 违规** 与 **GDPR 数据最小化风险**。
- **正确架构**：
  1. 在 Shopify / WooCommerce 商品页仅安装本仓库提供的**零 Cookie 前端挂件**（[`shopify/sections/eu-battery-dpp-block.liquid`](../../shopify/sections/eu-battery-dpp-block.liquid) / [`woocommerce/siteready-eu-compliance/`](../../woocommerce/siteready-eu-compliance/siteready-eu-compliance.php)）；
  2. 将挂件和实体二维码统一指向**物理隔离的零 Cookie、零 GA4、零外部字体的西欧边缘端点**（例如通过客户自有子域 `dpp.yourbrand.eu` BYOC CNAME）；
  3. 从开源仓库直跑免费 MIT CLI 一秒自查线上护照页是否泄密 Cookie（零 npm 安装依赖，亦可在 CI 使用 [GitHub Marketplace Action](https://github.com/marketplace/actions/siteready-ai-llms-txt-v2-1-wcag-2-2-aa-eu-battery-dpp-audit) `f-tiger/siteready-ai@v1`）：
     ```bash
     git clone --depth 1 https://github.com/f-tiger/siteready-ai.git && cd siteready-ai && pnpm install && pnpm build
     node packages/eu-battery-dpp/dist/cli.js scan-cookies https://dpp.yourbrand.eu/01/04006381333931/21/BAT2027DE01
     ```

### 坑 4：为应对德国 § 14 BFSG 无障碍警告信（Abmahnung）而安装第三方 JS 无障碍悬浮窗
- 德国《无障碍强化法》（BFSG，对应欧盟 EAA）要求面向德国消费者的电商网站满足 WCAG 2.2 AA 核心可访问性并提供德语 **《无障碍声明》（Barrierefreiheitserklärung，§ 14 BFSG）**。
- 欧盟官方与欧洲残障人论坛（EDF）明确不认可第三方 JS 无障碍悬浮窗（Overlay），且近期爆发过主流悬浮窗供应链安全事故；正确做法是**做原生主题 DOM 修复**（`<html lang="de">`、`<main>` 地标、表单 `<label>`、图片 `alt`、44px 触控热区、`:focus-visible` 焦点框与 >=4.5:1 对比度），并挂载原生声明页链接。

---

## 实验室碳足迹 / 再生钴报告还没出，春节前怎么锁版印箱？

**严禁伪造碳足迹或再生材料百分比！** 正确的合规工程路径是：
1. 先用本仓库挂件 + GitHub 开源 CLI 校验 GTIN-14 Modulo-10 并生成一页中英双语审批单：
   ```bash
   node packages/eu-battery-dpp/dist/cli.js approval-sheet --brand "你的品牌" --gtin 4006381333931 --category LMT_EBIKE --kwh 0.72
   ```
2. 通过 [SiteReady AI EU Battery DPP (`$79` 印前锁码)](https://siteready.agiscorecard.com/eu-battery?utm_source=github_oss&utm_medium=oss&utm_campaign=zh_guide) 先锁定永久 GS1 路由并交付印厂纯黑 K100 EPS/PDF 矢量文件；尚未拿到实验室报告的碳足迹/再生钴字段诚实保留 `null` + `missing_reason`，节后拿到报告再一键补录发布（`$79` 100% 抵扣 `$420/$1,420` 年度托管，且支持随时导出独立 Cloudflare Worker `.zip` 自托管 Escape Hatch，零厂商锁定）。

> **免责边界**：自动化 DOM 检查仅覆盖约 35% 的机器可测 WCAG 2.2 AA 规则且不构成法律意见；SiteReady AI 仅作为技术合规编译器与边缘镜像，不承担欧盟法规 (EU) 2023/1542 下 10 年法定欧盟经济运营商（Economic Operator）责任。
