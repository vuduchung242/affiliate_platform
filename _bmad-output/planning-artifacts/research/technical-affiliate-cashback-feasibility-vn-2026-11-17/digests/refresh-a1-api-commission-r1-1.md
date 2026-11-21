# Refresh digest — Assistant A1, round 1

- Assistant: A1
- Round: 1
- Date: 2026-11-18 (all sources accessed 2026-11-18)
- Questions owned: refresh of prior refs [1], [12], [14], [25], [29], [17], [18], [10], [46]: data access, sub_id link generation, order reconciliation, commission economics, anti-bot, app deeplinks (Shopee / TikTok Shop / Lazada / AccessTrade VN)
- Budget used: about 20 tool calls, about 11 distinct sources read.
- Firewall: no project files were read. Every claim below traces to a source retrieved in this run.

## Refresh verdicts

| Ref | Verdict | What changed / nuance | Evidence |
|---|---|---|---|
| [1] Shopee Affiliate Open API | **confirmed (schema); freshness still-unverifiable** | The VN endpoint, productOfferV2 filters, generateShortLink subIds (max 5), conversionReport/validatedReport and error codes 10031/10033/10034/10035 are confirmed in the same community SDK. New details this run: conversionReport and validatedReport take `limit` max 500/page with a `scrollId` that expires after 30 s and works once; error 10030 = rate limit (no numbers published); 10020 = signature/auth; 10032 = invalid affiliate ID; 11000–11002 = business, params and bind-account errors. productOfferV2 `limit` defaults to 10 and no maximum is stated, so the prior "~50 results" is **not confirmed**. No webhook is mentioned anywhere. No 2025–2026 changelog and no official public docs were found. subId charset/length limits were not found. | github.com/bcat95/shopee-aff (commit dates not visible); github.com/snja/shopee-affiliate-openapi (archived 2024-10, minimal); WebSearch found no official schema |
| [12] TikTok Shop via AccessTrade | **changed (refined)** | AccessTrade now documents a **Version 2 ("updated version")** next to v1. `GET /v2/tiktokshop_product_feeds` searches by `title_keywords` with `sort_field` (incl. HIGH_COMMISSION_RATE, BEST_SELLERS) and `page_token` paging. It returns commission.rate in hundredths of a percent (range 100–8000), sales/original price, units_sold (only if the creator granted data sharing), shop and category_chains. It has no category, price or commission *filters*. `POST /v2/tiktokshop_product_feeds/create_link` takes product_url, utm_* and **sub1–sub4** (docs say sub_1 but the examples use sub1), returns aff_short_url/aff_url, and supports `minify=true`. No rate limits or dates are documented. An official TikTok Shop Affiliate API for VN third-party publishers is **still-unverifiable**. Only a 2024 TikTok dev blog title (affiliate APIs launch) and vendor pages turned up, nothing VN-specific. | AccessTrade VN developer docs (v2 pages) |
| [14] No flash-sale API | **confirmed (AccessTrade surface only)** | The full AccessTrade VN docs index (llms.txt) has no flash-sale endpoint, only vouchers/coupons/deals, active promotions, datafeeds and top-selling products. Shopee productOfferV2 `listType` 0–5 has undocumented semantics (see leads). | developers.accesstrade.vn/llms.txt |
| [25] AccessTrade VN /v1/transactions + postback | **confirmed (API); postback for VN still-unverifiable** | Confirmed: since/until are required; **update_time_start/update_time_end** support incremental sync; status 0 hold/pending, 1 approved, 2 rejected; `is_confirmed` exists; 10 req/min. Response fields include utm_source/campaign/medium/content/term and `_extra` click params. The transactions page does **not** document separate sub params. Postback: the VN docs index has no postback or webhook page and the VN FAQ does not mention it. The only postback spec (GET, one call per item, sub IDs passed back, retry 10 min later up to 3 attempts) is still ACCESSTRADE **Global**. | AccessTrade VN transactions doc; llms.txt index; help.accesstrade.vn FAQ; support.accesstrade.global |
| [29] AccessTrade VN reconciliation | **confirmed; contradiction persists (unresolvable by recency)** | Policy page: Tiki/Lazada/Sendo/Shopee "đối soát sau 2 – 4 tháng". FAQ: Tiki/Lazada/Shopee "từ 2-3 tháng". Neither page carries a publish or update date (both show only "Copyright 2021"), so recency can't break the tie. **Plan on 2–4 months (the conservative bound).** Confirmed: only approved commission is paid, minimum 200,000 VND, payment runs on the 18th and 25th (moved to the next working day on weekends or holidays). New from the FAQ: orders from month T are reconciled at the earliest on the 18th/25th of T+1. | help.accesstrade.vn policy page + FAQ |
| [17] Lazada base commission/cap | **still-unverifiable for 2026 (stale)** | No 2026 commission table was found. The official 2025-03 blog confirms per-product base commission of 60,000 VND for strategic partners (>300 orders/month) vs 30,000 VND for others, with a "tối đa 6%" headline. An earlier 2024-06 policy capped strategic partners at **100,000 VND**, so the cap has come down over time. Livestream (LazTalent) exclusion is confirmed in the 2024 policy. Choice/Retail exclusion was not re-verified. The prior 3–6% range was not re-verified as a category table. | lazada.vn/blog/sale-giua-thang-03-tai-lazada (2025-03); lazada.vn/blog/cap-nhat-hoa-hong-goc-lazada-affiliates (2024-07) |
| [18] Shopee VN cap ~30k/order, 7-day window | **still-unverifiable (third-party only)** | A second third-party publisher (Ecomobi, claims "updated 2026") states max 30,000 VND/order. GHN repeats the 7-day window. No official Shopee VN 2026 category/cap table was found. Shopee's own blog lists three commission types (basic, Xtra, bonus). | ecomobi.com/vi/cach-lam-shopee-affiliate; ghn.vn; shopee.vn/blog (via search snippets) |
| [10] Lazada x5sec anti-bot | **confirmed (low confidence, vendor self-reports)** | 2026 Apify listings (one says it was measured Oct 2026) report an x5sec 302 redirect blocking PDP/reviews/seller pages, datacenter IPs blocked, and residential proxies or TLS impersonation used as workarounds. One vendor claims no CAPTCHA, which conflicts with the others. | apify.com/subimpact/lazada-scraper and others (via search) |
| [46] Custom scheme deeplink keeps attribution | **still-unverifiable** | No 2025–2026 evidence turned up either way on whether affiliate short links opening the app (including in-app browsers like Zalo/Facebook) keep attribution. Third-party guides only repeat that commission requires links generated by Shopee's affiliate system. | ghn.vn, cellphones.com.vn (via search); nothing primary |

## Findings

- **Claim:** Shopee VN Affiliate Open API is GraphQL at `https://open-api.affiliate.shopee.vn/graphql` (POST). generateShortLink takes `originUrl` + optional `subIds` string array, up to 5, which surface as `utmContent` in reports.
  - Source: https://github.com/bcat95/shopee-aff
  - Publisher: community SDK (bcat95)
  - pub_date: unknown (24 commits, dates not visible); prior run dated it 2024-11
  - Accessed: 2026-11-18
  - Confidence: medium
  - Class: api-capability, tracking
- **Claim:** conversionReport filters by purchase/completion time (Unix), shop, order, product, category L1–3, order status, buyer type, device, product type, fraud status and campaign partner/type. `limit` max 500 per page; `scrollId` expires in 30 s and can be used once. validatedReport needs `validationId` (from Billing Information).
  - Source: https://github.com/bcat95/shopee-aff
  - Publisher: community SDK
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: medium
  - Class: api-capability, settlement
- **Claim:** Shopee Open API error codes are 10020 (signature/auth/timestamp), 10030 (rate limit exceeded; numbers not published), 10031 (access denied), 10032 (invalid affiliate ID), 10033 (account frozen), 10034 (affiliate ID blacklisted), 10035 (no Open API access), and 11000/11001/11002 (business/params/bind account).
  - Source: https://github.com/bcat95/shopee-aff
  - Publisher: community SDK
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: medium
  - Class: rate-limit, api-capability
- **Claim:** productOfferV2 filters are shopId, itemId, productCatId, listType (0–5), matchId, keyword, sortType (1–5), page, isAMSOffer and isKeySeller. Default limit is 10 and no maximum is stated, so the prior "~50 results" is unconfirmed.
  - Source: https://github.com/bcat95/shopee-aff
  - Publisher: community SDK
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: medium
  - Class: api-capability
- **Claim:** No webhook or push mechanism for Shopee Affiliate Open API is documented in any source found. Reports are pull-only.
  - Source: https://github.com/bcat95/shopee-aff; WebSearch found no official docs
  - Publisher: community SDK
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: medium (absence of evidence)
  - Class: tracking
- **Claim:** Shopee affiliate Open API access needs an approved affiliate account. The App ID/Secret sit in the dashboard's Open API section, and requests are SHA256-signed. One source, for Brazil, says approval takes ~5–15 days.
  - Source: Apify actor viralanalyzer/shopee-affiliate-products; github gregojoao/shopee-affiliate (via search snippets)
  - Publisher: third-party
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: low-medium
  - Class: api-capability
- **Claim:** AccessTrade VN TikTok Shop product search v2 is `GET https://api.accesstrade.vn/v2/tiktokshop_product_feeds`.
  - Parameters: title_keywords, sort_field (RECOMMENDED, BEST_SELLERS, LOW_PRICE, HIGH_PRICE, NEWLY_RELEASED, HIGH_COMMISSION_RATE), limit, page_token; product_ids is undocumented but shown in an example.
  - Returns: id, title, sales_price/original_price (min/max), commission{rate in 1/100 %, amount, currency}, units_sold (conditional), shop{name,id}, detail_link, main_image_url, category_chains, has_inventory, next_page_token, total_count.
  - Not available: category, price or commission filters. No rate limit is documented.
  - Source: https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high
  - Class: api-capability
- **Claim:** AccessTrade VN TikTok Shop create link v2 is `POST https://api.accesstrade.vn/v2/tiktokshop_product_feeds/create_link`.
  - Body: product_url (vt.tiktok.com / shop.tiktok.com), optional product_id, utm_source/medium/campaign/content, sub1–sub4.
  - `minify=true` returns only link info.
  - Returns aff_short_url and aff_url. Fails with "The link is not part of the campaign" for products outside the program.
  - Not documented: length/charset limits, rate limit.
  - Source: https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/create-link-v2.md
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high
  - Class: api-capability, tracking
- **Claim:** The AccessTrade VN docs index has: campaigns, tracking link, transactions, orders v2, order products, product detail, datafeeds, TikTok Shop v1/v2, vouchers/coupons/deals, active promotions, top-selling products and errors. It has **no** postback, webhook, flash-sale or Shopee-specific endpoint.
  - Source: https://developers.accesstrade.vn/llms.txt
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high
  - Class: api-capability, tracking
- **Claim:** AccessTrade VN `GET /v1/transactions` details:
  - Required: since/until (ISO 8601).
  - Optional: update_time_start/update_time_end, page/offset/limit (default 100), merchant, utm_source/campaign/medium/content, status (0 hold, 1 approved, 2 rejected), is_confirmed, transaction_id list.
  - Response: click/transaction/update/confirmed times, reason_rejected, commission, product fields, utm_* including utm_term, and `_extra` (device/os/browser/click params).
  - Limit: 10 requests/minute.
  - Source: https://developers.accesstrade.vn/api-accesstrade-tai-lieu-tich-hop/get-the-list-of-transaction
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high
  - Class: settlement, rate-limit, tracking
- **Claim:** The postback spec (GET to the publisher URL, one request per item, click sub IDs passed back, non-200 retried after 10 min, max 3 attempts) is documented only for ACCESSTRADE Global, not AccessTrade VN.
  - Source: https://support.accesstrade.global/system-integration/what-is-postback-and-how-to-use.html (via search)
  - Publisher: ACCESSTRADE Global
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: medium (for Global); VN applicability unverified
  - Class: tracking
- **Claim:** AccessTrade VN policy page says Tiki/Lazada/Sendo/Shopee campaigns reconcile after **2–4 months**. Only approved commission is paid, minimum is 200,000 VND, and payment runs on the 18th and 25th (next working day if that falls on a weekend or holiday).
  - Source: https://help.accesstrade.vn/knowledgebase/chinh-sach-doi-soat-va-thanh-toan/
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high (content); conflict on duration
  - Class: settlement
- **Claim:** AccessTrade VN FAQ says Tiki/Lazada/Shopee reconcile over **2–3 months**, while MB Bank takes 1 month. Orders from month T are reconciled at the earliest on the 18th/25th of month T+1. There are two payment runs a month and the 200,000 VND minimum applies.
  - Source: https://help.accesstrade.vn/faq-publisher/
  - Publisher: AccessTrade VN (primary)
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: high (content); conflicts with the policy page
  - Class: settlement
- **Claim:** Lazada VN base commission (official blog, campaign dated 13/03/2025): strategic partners (>300 orders/month) get the highest base commission of 60,000 VND; potential and other partners (<300/month) get 30,000 VND. The headline says "X2 Hoa hồng gốc tối đa 6%", with no category table.
  - Source: https://www.lazada.vn/blog/sale-giua-thang-03-tai-lazada/
  - Publisher: Lazada VN (primary)
  - pub_date: 2025-03
  - Accessed: 2026-11-18
  - Confidence: medium (stale, more than 6 months old)
  - Class: commission-rate
- **Claim:** Lazada's earlier base-commission policy (effective 2024-06-25) capped strategic partners at up to 100,000 VND per product and 30,000 VND for others. It excluded LazTalent (livestream) partners and partners working via third parties.
  - Source: https://www.lazada.vn/blog/cap-nhat-hoa-hong-goc-lazada-affiliates/
  - Publisher: Lazada VN (primary)
  - pub_date: 2024-07
  - Accessed: 2026-11-18
  - Confidence: high (historical)
  - Class: commission-rate
- **Claim:** Lazada news in 2026: it joined Meta Affiliate Partnerships (Facebook product tagging, Instagram "soon"), launched a LazAffiliate collection page in Jan 2026, and moved to a monthly two-batch payout from 2025-08-01. These came from search snippets and were not opened.
  - Source: advertisingvietnam.com; lazada.vn/blog/trang-thu-thap-lazada-affiliate; lazada.vn/blog/quy-trinh-thanh-toan-va-doi-soat-hoa-hong-tai-lazaffiliate (via search)
  - Publisher: mixed
  - pub_date: 2025-08 to 2026-07
  - Accessed: 2026-11-18
  - Confidence: low
  - Class: settlement, commission-rate
- **Claim:** Shopee VN commission = order value × rate, max 30,000 VND/order, with the source claiming it was "updated 2026". Shopee attributes orders within 7 days of the click.
  - Source: https://ecomobi.com/vi/cach-lam-shopee-affiliate/ ; https://ghn.vn/blogs/tip-ban-hang/muc-hoa-hong-tiep-thi-lien-ket-shopee (via search snippets)
  - Publisher: Ecomobi (an affiliate network, third-party); GHN (third-party)
  - pub_date: 2026 (claimed) / 2025-10
  - Accessed: 2026-11-18
  - Confidence: low-medium
  - Class: commission-rate, tracking
- **Claim:** Lazada anti-bot in 2026: vendor actors report an x5sec 302 redirect blocking product detail, review and seller pages, with datacenter IPs blocked. Workarounds are residential proxies or TLS impersonation. One vendor claims no CAPTCHA, which contradicts the rest.
  - Source: https://apify.com/subimpact/lazada-scraper ; https://apify.com/aa5734814/lazada-product-scraper (via search)
  - Publisher: Apify vendors
  - pub_date: 2026 (one says Oct 2026)
  - Accessed: 2026-11-18
  - Confidence: low
  - Class: anti-bot
- **Claim:** TikTok Shop affiliate commissions depend on purchases within a 24-hour cookie window. Vietnam is a supported market for the TikTok Shop Affiliate Program.
  - Source: involve.asia; printify.com (via search snippets)
  - Publisher: third-party
  - pub_date: unknown
  - Accessed: 2026-11-18
  - Confidence: low
  - Class: tracking

## Leads worth chasing

- **Official Shopee VN Open API docs** are behind login at affiliate.shopee.vn (Open API section). Only an authenticated account can confirm subId charset/length, the productOfferV2 limit max, rate-limit numbers and any 2025–2026 additions.
- **Shopee productOfferV2 `listType` 0–5 semantics:** one value may correspond to a flash-sale or top-performing list. This is the only plausible flash-sale data path; check it against official docs.
- **Shopee BR SDK (github.com/gregojoao/shopee-affiliate):** a recent .NET SDK with conversionReport, a click-metrics endpoint and order-ID lookup. It may show schema additions such as click reports that also apply to VN.
- **AccessTrade VN "Lấy danh sách đơn hàng v2"** (orders v2) and "Create tracking link" pages were not read this run. They may document sub1–sub4 on generic campaigns and better incremental-sync fields than /v1/transactions.
- **AccessTrade VN postback:** check the publisher dashboard UI (pub2.accesstrade.vn settings) or ask AT VN support directly. The public docs are silent.
- **Lazada 2026 commission:** the LazAffiliate app and campaign posts at lazada.vn/blog for 2026 (?p=3285 etc. were listed but not opened). The 2025-08 payout-cycle post deserves a read for settlement timing.
- **Ecomobi** as an alternative VN network: it may expose Shopee/TikTok product APIs with sub IDs. Not investigated.
- **TikTok developers blog** post "2024-tiktok-shop-affiliate-apis-launch-developer-opportunity": check whether the affiliate creator APIs are available to VN partners in 2026.

## Looked for, could not find

- Official, public Shopee Affiliate Open API schema/changelog for 2025–2026; any Shopee affiliate webhook; subId length/charset limits; numeric rate limits.
- Official Shopee VN 2026 commission-by-category table or per-order cap.
- Official Lazada VN 2026 base-commission table; 2026 confirmation of the Choice/Retail exclusion.
- AccessTrade VN-specific postback documentation.
- A dated version of the AccessTrade VN policy or FAQ pages to settle the 2–4 vs 2–3 months conflict.
- Any 2025–2026 evidence (primary or credible secondary) on whether Shopee/Lazada affiliate short links keep attribution when opened from Zalo/Facebook in-app browsers or via custom URL schemes.
- Official TikTok Shop documentation on Affiliate API eligibility for VN third-party publishers.
- Any official or network API exposing flash-sale items.
