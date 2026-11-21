# D1 Data Access: Digest r1-1

Dimension: D1 Data access (Shopee, TikTok Shop, Lazada, Tiki; scraping; short links)
Accessed: 2026-11-17. Budget used: about 16 tool calls, 8 sources read.

Freshness caveat: most sources are undated or dated only by a "(c) 2026" footer. No source confirms its API claims within the last 12 months. Each finding carries its own confidence rating.

## Findings

### a) Shopee Affiliate Open API (VN)

1. The Vietnam Shopee Affiliate Open API is a GraphQL endpoint at `https://open-api.affiliate.shopee.vn/graphql`. Each request is signed with SHA256 (header `Authorization: SHA256 Credential=<appId>, Signature=..., Timestamp=...`), using an app_id and secret issued from the affiliate portal. The official endpoint list is said to be at affiliate.shopee.vn/open_api/list. | https://github.com/bcat95/shopee-aff | bcat95 (GitHub, VN developer, third-party docs) | unknown (footer (c) 2026; changelog entry 2024-11-15) | accessed 2026-11-17 | medium | api-capability
2. `productOfferV2` supports keyword search by product name. It also filters by shopId, itemId, productCatId, listType (0-5) and matchId, sorts by relevance, sales, price or commission, and pages with page/limit (default 10). Returned fields: productName, imageUrl, priceMin, priceMax, priceDiscountRate, sales, commissionRate, sellerCommissionRate, shopeeCommissionRate, commission, shopName and offerLink. **Affiliates can get name, image, price, shop and per-item commission without being sellers.** | https://github.com/bcat95/shopee-aff | bcat95 | unknown | accessed 2026-11-17 | medium | api-capability
3. `shopOfferV2` covers shop-level offers: filter by shopId, keyword, shopType (Official, Preferred, Preferred+) and isKeySeller; returns commissionRate, shopName, ratingStar, remainingBudget and offerLink. The `generateShortLink` mutation takes originUrl plus up to 5 subIds and returns shortLink. `conversionReport` and `validatedReport` cover commissions, up to 500 rows per page. | https://github.com/bcat95/shopee-aff | bcat95 | unknown | accessed 2026-11-17 | medium | api-capability
4. No flash-sale field or flash-sale query appears in the documented productOfferV2 and shopOfferV2 schemas. `listType` may cover curated lists, but what its values mean was not confirmed. | https://github.com/bcat95/shopee-aff | bcat95 | unknown | accessed 2026-11-17 | low | api-capability
5. No numeric rate limit is published in the sources read. Known error codes: 10030 rate limit exceeded, 10031 access denied, 10033 account frozen, 10034 affiliate ID blacklisted, 10035 "no access to Open API platform, contact Shopee". **Open API access is therefore gated per affiliate account, and Shopee can freeze or blacklist an account.** | https://github.com/bcat95/shopee-aff | bcat95 | unknown | accessed 2026-11-17 | medium | rate-limit / access-requirement
6. A third-party integrator describes access the same way: register on the regional affiliate site (affiliate.shopee.vn for VN), open the "Open API" section and generate an App ID and key. Keyword search returns at most 50 results per query. Import by pasting a product URL is supported. Price sync via cron is recommended. | https://ce-docs.keywordrush.com/modules/affiliate/shopee | KeywordRush (Content Egg plugin docs) | unknown | accessed 2026-11-17 | medium | access-requirement / api-capability
7. A Brazil-focused vendor says Open API approval is manual and estimates about 5-15 days. It also says Open Platform v2 (the seller API) is a separate system with separate credentials. This was seen only in search snippets and is not verified for VN. | https://apify.com/viralanalyzer/shopee-affiliate-products | viralanalyzer (Apify actor, vendor) | unknown | accessed 2026-11-17 | low | access-requirement

### b) TikTok Shop

8. TikTok's official developer blog lists Affiliate API capabilities: create and manage open and targeted collaborations, search creators, find products in open collaborations by category, commission rate and keywords, generate affiliate product promotion links, and search affiliate orders. Developers register as an "Affiliate app developer" through TikTok Shop Partner Center. The blog does not name supported markets (Vietnam is not mentioned), does not separate seller and creator roles, and does not mention price fields. | https://developers.tiktok.com/blog/2024-tiktok-shop-affiliate-apis-launch-developer-opportunity | TikTok for Developers (official) | unknown (URL slug suggests 2024; older than 12 months) | accessed 2026-11-17 | medium | api-capability / access-requirement
9. AccessTrade VN documents a publisher API for TikTok Shop campaigns: `GET /v2/tiktokshop_product_feeds` with title_keywords, sort_field (RECOMMENDED, BEST_SELLERS, LOW_PRICE, HIGH_PRICE, NEWLY_RELEASED, HIGH_COMMISSION_RATE), limit and page_token. It returns id, title, main_image_url, detail_link, shop.name, original_price and sales_price (min/max), commission (rate and amount), units_sold, has_inventory and sale_region. There is also a "create link" endpoint (v1 and v2). **This is a realistic way for a VN third-party site to get TikTok Shop keyword search, prices and affiliate links without its own Partner Center app.** The docs have errors (inconsistent commission-rate units, a dev host in the example request). | https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md | AccessTrade Vietnam (official network docs) | unknown | accessed 2026-11-17 | medium | api-capability
10. Secondary blogs say TikTok Shop VN affiliate creators need 1,000 or more followers, must be 18 or older and must pass ID verification. One vendor (AfterShip) says its affiliate tool is US-only. **No primary source confirms that the TikTok Shop Affiliate (creator) API is open to Vietnam apps.** | (search snippets: lilachbullock.com/tiktok-shop-in-vietnam, aftership.com/en/affiliates) | secondary blogs and vendor | unknown | accessed 2026-11-17 | low | access-requirement

### c) Lazada

11. The AccessTrade VN datafeeds API (`GET https://api.accesstrade.vn/v1/datafeeds`) filters by campaign (e.g. `lazada`) and domain (`lazada.vn`), by original price, promo price, discount amount and discount rate, by status_discount (on promotion), and by update date, with up to 200 items per page. It returns name, price, discount (the promo price), image, url, aff_link, product_id, sku, merchant and update_time. **There is no keyword parameter, so it is a bulk feed for local indexing, not live search.** The example merchant is `lazadaapp`. | https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md | AccessTrade Vietnam (official network docs) | unknown | accessed 2026-11-17 | high (the doc exists); low (whether the Lazada feed is currently populated) | api-capability
12. The AccessTrade publisher API also offers create tracking link (deeplink), product detail, top-selling products, vouchers/coupons/deals, active promotions, and commission ratio per campaign. These could feed a hot-deal aggregator. | https://developers.accesstrade.vn/llms.txt | AccessTrade Vietnam | unknown | accessed 2026-11-17 | high | api-capability
13. No documentation was found for a Lazada-native affiliate "getlink" or product-feed API. Snippets suggest some products are excluded from Lazada's affiliate program or cannot be deeplinked (Involve Asia help centre). A Lazada TH affiliate page shows its "Data-Feed Manager" in a "Connection Fail" state. The Lazada Open Platform at open.lazada.com is seller-oriented (OAuth for sellers). | https://helpcentre.involve.asia/portal/en/kb/articles/lazada-product-link-generation ; https://pages.lazada.co.th/wow/i/th/corp/affiliate-advertising | Involve Asia; Lazada TH | unknown | accessed 2026-11-17 | low | access-requirement

### d) Tiki

14. Several paid scrapers on Apify (marketing pages, 2025-2026) say they use Tiki's unofficial public endpoint `tiki.vn/api/v2/products` with no login or API key, and that it works without a proxy or with datacenter proxies. The product ID comes from the URL (`.../p<id>`). One listing says Tiki has no public developer API for product search. open.tiki.vn is a seller-facing API. **This suggests the unofficial endpoint still works in 2025-2026; not verified directly.** | https://apify.com/crawlerbros/tiki-product-scraper ; https://apify.com/logiover/tiki-vn-scraper | Apify actor vendors | unknown (2025-2026 per listings) | accessed 2026-11-17 | low-medium | api-capability / anti-bot
15. Tiki does not appear in the AccessTrade datafeed doc examples (only Lazada does). Whether a Tiki datafeed or campaign is active on AccessTrade or other VN networks was not established. | https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md | AccessTrade | unknown | accessed 2026-11-17 | low | other

### e) Scraping reality

16. A 2026 DEV Community post calls Shopee and Lazada scraping "notoriously difficult": aggressive anti-bot protection, constant proxy rotation and frequent structure changes. It promotes a paid RapidAPI "SEA eCommerce API" and names no specific mechanism. This is weak evidence, but consistent with the market of paid Shopee/Lazada scraping APIs (Apify, SOAX, chartedsea) seen in results. | https://dev.to/james_lee_c7ed0cc1b173724/how-to-get-lazada-and-shopee-product-data-in-2026-no-proxies-required-67d | DEV Community (vendor-authored) | 2026-03 | accessed 2026-11-17 | low | anti-bot
17. No primary or recent developer report on Shopee's af-ac-enc-dat header, login wall for search, Lazada slider captcha, or TikTok Shop web protections was retrieved this run. Unverified belief (training data only, not evidence): Shopee web search requires login and signed anti-bot headers, and Lazada serves slider captchas (x5sec/punish) under load. | n/a | n/a | n/a | accessed 2026-11-17 | low | anti-bot

### f) Short-link resolution

18. Nothing retrieved this run. Unverified belief (training data only): s.shopee.vn and shp.ee 30x-redirect to shopee.vn URLs that contain `i.<shopid>.<itemid>` or `/product/<shopid>/<itemid>`; vt.tiktok.com redirects to a TikTok URL; s.lazada.vn and ti.ki redirect to product URLs. Some may use JS or app-intent interstitials rather than plain HTTP 30x. **This needs a live curl test.** | n/a | n/a | n/a | accessed 2026-11-17 | low | other

## Leads worth chasing

- Read the official Shopee VN docs at affiliate.shopee.vn/open_api/list (they need a login and are JS-rendered; check from an affiliate account). Confirm rate limits (commonly cited about 2000 req/hour, unverified), what `listType` values mean, and whether there is a flash-sale or "shopeeOfferV2" campaign query.
- Run curl `-I -L` on sample shp.ee, s.shopee.vn, vt.tiktok.com, s.lazada.vn and ti.ki links to settle question (f) empirically.
- Check AccessTrade's live campaign list (`lay-danh-sach-campaigns`, `api-get-campaign-new`) for Tiki, Lazada, Shopee and TikTok availability and approval status. Test whether `/v1/datafeeds?campaign=tikivn` and `campaign=lazada` return current rows.
- Read the AccessTrade TikTok Shop integration overview for its prerequisites (linked TikTok creator account? follower minimum?).
- TikTok Shop Partner Center docs (partner.tiktokshop.com/docv2): the creator-side "Affiliate Creator" API scopes and which markets are enabled (VN?).
- Involve Asia API (api.involve.asia) and Ecomobi as alternative VN networks for Lazada and Tiki feeds.
- data.addlivetag.com (third-party data API for Shopee, TikTok and Lazada cross-reference, price history; per the bcat95 repo it requires an API key from 2026-10-01). A possible paid shortcut; check reliability and ToS.
- ToS: Shopee VN affiliate terms (shopee.vn/affiliate/dieu-kien-hop-tac...) and Lazada Affiliate T&C (terms.alicdn.com/...20230406232247688) for scraping and data-display clauses.

## Looked for but could not find

- Official, dated Shopee documentation of productOfferV2 (only third-party mirrors found).
- Published numeric Shopee Affiliate Open API rate limits.
- Any Shopee affiliate API field or query for flash-sale items.
- Primary confirmation that the TikTok Shop Affiliate (creator) API is available in Vietnam, and its follower or app-review requirements.
- Documentation of a Lazada-native affiliate API (getlink or product feed) for VN.
- Any Tiki affiliate API or datafeed; status of the unofficial tiki.vn/api beyond vendor claims.
- Recent (2024-2026) primary developer reports on Shopee, Lazada or TikTok Shop anti-bot specifics, and ToS anti-scraping clauses (not reached within budget).
- Short-link redirect behaviour (not tested; no source).
