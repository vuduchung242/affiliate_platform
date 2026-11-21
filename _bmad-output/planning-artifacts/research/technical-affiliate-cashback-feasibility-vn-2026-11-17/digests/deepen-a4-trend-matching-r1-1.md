# Digest: A4, round 1: trend signals (c) and cross-marketplace matching (f)

- Agent: A4 (deepen), round 1
- Date: 2026-11-18 (all sources accessed 2026-11-18)
- Questions:
  - (c) Can a "trending product per category" score be computed from official affiliate data (Shopee Affiliate Open API, AccessTrade VN datafeeds/APIs for Lazada/TikTok Shop/Tiki, Ecomobi, Involve Asia)?
  - (f) How feasible and accurate is cross-marketplace product matching, and do official feeds expose identifiers (GTIN, brand, model)?
- Budget used: about 19 tool calls and 8 sources read in full (plus search snippets). Two fetches failed (an AccessTrade 404 and a connection error on the PriceRunner blog).

---

## Findings — (c) trend signals

### Summary table: marketplace × signal × official channel

| Marketplace / channel | Signal | Available via official channel? | Source |
|---|---|---|---|
| Shopee (Affiliate Open API `productOfferV2`) | Total historical sales (`sales`) | yes (reported by a secondary source) | Apify actor wrapping the official Open API [S1] |
| Shopee (`productOfferV2`) | Rating (0–5) | yes (secondary) | [S1] |
| Shopee (`productOfferV2`) | Discount % / priceMin / priceMax | yes (secondary) | [S1] |
| Shopee (`productOfferV2`) | Sort by sales (`sortType=2`), by commission (`5`), by price (`3`/`4`) | yes (secondary) | [S1] |
| Shopee (`productOfferV2`) | Category IDs | yes (secondary) | [S1] |
| Shopee | Sold-in-period / velocity (e.g. sales in the last 7 days) | unknown; probably no. Only a cumulative count was seen | [S1] |
| Shopee | Category rankings / "top products" endpoint | unknown. Not seen in the operations list | [S1] |
| Shopee | Item datafeeds (`listItemFeeds`, `getItemFeedData`, FULL/DELTA) | yes (secondary). Feed field list not seen | [S1] |
| Lazada (AccessTrade `/v1/datafeeds`) | Price, promo price, discount amount/rate, category (`cate`), `update_time` | yes | AccessTrade docs [S2] |
| Lazada (AccessTrade `/v1/datafeeds`) | Sales volume, rating, best-seller flag, brand, GTIN | no (not in the documented fields) | [S2] |
| Any AT merchant (AccessTrade `/v1/top_products`) | "Top selling products" per merchant and date range, with category_id/name | yes, but the basis is undocumented (likely AT-network orders, not marketplace sales) | [S3] |
| TikTok Shop (AccessTrade `/v2/tiktokshop_product_feeds`) | `units_sold` (per SKU-indexed total), sort `BEST_SELLERS` / `HIGH_COMMISSION_RATE` / `NEWLY_RELEASED` | yes, but `units_sold` is omitted when the creator lacks data-sharing permission | [S4] |
| TikTok Shop (AT v2) | Original/sale price ranges, commission rate, `category_chains` (≤3 levels), `has_inventory` | yes | [S4] |
| TikTok Shop (AT v2) | Rating / review count | no (not in the documented fields) | [S4] |
| TikTok Shop (AT v2) | Category filter in the request | no. Only `title_keywords` (required) plus sort | [S4] |
| Tiki (AccessTrade) | Any product feed | unknown. Tiki is not named in the AT docs; only lazada and lazadaapp appear as datafeed examples | [S2][S5] |
| Involve Asia datafeed | Sales/trending | no evidence. The help centre lists name, price, URL, image, description and category only | [S6] (snippet) |
| Ecomobi | Trending/top endpoints | could not find | none |

### Claims

1. **Claim:** Shopee Affiliate Open API operations include `productOfferV2` (products), `shopOfferV2`, `shopeeOfferV2` (campaigns), `conversionReport`, `listItemFeeds` + `getItemFeedData` (feeds, FULL/DELTA modes) and `generateBatchShortLink`.
   - Source: https://apify.com/viralanalyzer/shopee-affiliate-products (publisher: Apify community actor "viralanalyzer". Third-party wrapper, Brazil endpoint)
   - pub_date: 2026-06 (changelog v4.1, 2026-06-30). Accessed: 2026-11-18
   - Confidence: medium (secondary source; operation names match the official GraphQL naming; not verified against VN docs)
   - Class: api-capability
2. **Claim:** `productOfferV2` output includes `sales` ("Total historical sales"), `rating` (0–5), `price`/`priceMin`/`priceMax`, `discountPct`, `categoryIds`, `shopType` (Mall/Star), `isOfficialShop`, several commission-rate fields, and `periodStartTime`/`periodEndTime`. No GTIN, brand or model fields are listed.
   - Source: [S1], same as above
   - Confidence: medium (the fields are the actor's output names, which may be renamed from the raw GraphQL fields; the Brazil API may differ from VN)
   - Class: data-signal
3. **Claim:** `sortType` enum: 1=Relevance, 2=Sales, 3=Price high→low, 4=Price low→high, 5=Commission high→low. The page cap is 500 results per query, and the rate-limit error code is 10030 (no numeric quota stated).
   - Source: [S1]. Accessed: 2026-11-18
   - Confidence: medium
   - Class: api-capability
4. **Implication (inference, not a sourced fact):** Shopee exposes only a cumulative sales count. A "trending" (velocity) score therefore has to come from the platform polling the same itemIds over time and differencing `sales` (Δsales/Δt) per category. That is allowed, since it uses the official API, but it is subject to the 500-result cap and the rate limits.
   - Confidence: medium (follows from claims 2 and 3)
   - Class: data-signal
5. **Claim:** AccessTrade `GET /v1/datafeeds` returns `cate, desc, discount, campaign, domain, image, name, price, product_id, sku, url, aff_link, status_discount, discount_amount, discount_rate, update_time` (plus `merchant` and `promotion` in the sample). Filters cover campaign, domain, price, discount and update_time ranges; `limit` max is 200. There are no sales, rating, brand or GTIN fields, and update frequency is undocumented.
   - Source: https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md (publisher: AccessTrade VN, official)
   - pub_date: unknown. Accessed: 2026-11-18
   - Confidence: high (official docs; they may be stale relative to production)
   - Class: api-capability
6. **Claim:** AccessTrade `GET /v1/top_products?date_from&date_to&merchant` returns "top selling products" with `category_id, category_name, desc, image, link, aff_link, price, discount, total, name, product_id` (and `brand`, `product_category`, `short_desc` in the sample). The sample notes "1 trong số 50 sản phẩm trả về" (one of the 50 products returned). The page does not say whether the ranking is based on AccessTrade-attributed orders or marketplace-wide sales.
   - Source: https://developers.accesstrade.vn/api-publisher-vietnamese/top-cac-san-pham-ban-chay-nhat.md (AccessTrade VN, official)
   - pub_date: unknown. Accessed: 2026-11-18
   - Confidence: high on the fields. The ranking basis is unknown; the `total` field ("số lượng sản phẩm", quantity of products) hints at counts from AT's own network.
   - Class: api-capability / data-signal
7. **Claim:** AccessTrade TikTok Shop product search v2 (`GET /v2/tiktokshop_product_feeds`) supports `sort_field` ∈ {RECOMMENDED, BEST_SELLERS, LOW_PRICE, HIGH_PRICE, NEWLY_RELEASED, HIGH_COMMISSION_RATE}. Required params are `title_keywords` and `limit`; pagination is by `page_token`. It returns `units_sold` ("Total number of units sold. Units are indexed to SKU"), which is omitted when "the creator has not given permission for precise data sharing". It also returns `original_price`/`sales_price` min/max, commission rate (in hundredths of a percent), `category_chains` (up to 3 levels with `is_leaf`), `has_inventory`, and shop name. There is no rating or review field and no category filter.
   - Source: https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md (AccessTrade VN, official)
   - pub_date: unknown (labelled "updated version"). Accessed: 2026-11-18
   - Confidence: high (the doc has internal inconsistencies: a `HIGH_COMMISSIOM_RATE` typo, an example using `sort_field=units_sold`, and conflicting commission ranges)
   - Class: api-capability / data-signal
8. **Claim:** The AccessTrade developer sitemap has no Shopee-, Lazada- or Tiki-specific API sections. TikTok Shop is the only platform with a dedicated integration section.
   - Source: https://developers.accesstrade.vn/sitemap.md (AccessTrade VN, official)
   - pub_date: unknown. Accessed: 2026-11-18
   - Confidence: high (on what the docs contain)
   - Class: api-capability
9. **Claim:** The Involve Asia data feed is described as a file with name, price, product URL, image URL, description and category, downloaded through a Data Feed URL in the publisher Tools section. No sales field is mentioned.
   - Source: https://helpcentre.involve.asia/portal/en/kb/articles/what-is-a-data-feed (Involve Asia help centre; seen only as a search snippet, not fetched)
   - pub_date: unknown. Accessed: 2026-11-18
   - Confidence: low
   - Class: api-capability

**Bottom line for (c):** A per-category trending score is feasible from official data for **Shopee** (cumulative `sales` + rating + discount + categoryIds; compute velocity by snapshot differencing) and for **TikTok Shop via AccessTrade** (`units_sold` + BEST_SELLERS sort + category_chains, with gaps where sharing permission is missing, and keyword-driven discovery only). For **Lazada via the AT datafeed**, the only trend proxies are discount, price changes, `update_time` and the AT `top_products` list, whose basis is unknown. There is no evidence of any **Tiki** feed. Marketplace-side rankings ("top search", "best seller" badges, Lazada sold counts) were not found in any official channel, so they appear to need scraping (off-limits).

---

## Findings — (f) product matching

1. **Claim:** The WDC Products benchmark has 11,715 offers describing 2,162 product entities, built from schema.org offers on thousands of e-shops. State-of-the-art pair-wise matchers reach Top-F1 between 0.64 and 0.89, depending on the variant (corner-case ratio, unseen entities, training size).
   - Source: https://arxiv.org/pdf/2301.09521.pdf (Peeters, Der, Bizer; University of Mannheim). Numbers taken from the search snippet; the paper was not fetched in full.
   - pub_date: 2023-01. Accessed: 2026-11-18
   - Confidence: medium-high
   - Class: matching-accuracy
2. **Claim:** On WDC Products (80% corner cases), GPT-4o scores 81.64 F1 zero-shot and 87.07 fine-tuned. GPT-4o-mini scores 81.61 zero-shot and 84.38 fine-tuned (with structured explanations). Llama 3.1 8B goes from 53.36 to 69.19 when fine-tuned; Llama 3.1 70B goes from 75.19 to 72.66. Fine-tuning helps smaller models but gives mixed results for larger ones. The tables have minor inconsistencies across the paper.
   - Source: https://arxiv.org/html/2409.08185v2 (Steiner, Peeters, Bizer, "Fine-tuning LLMs for Entity Matching")
   - pub_date: 2025-05 (v2). Accessed: 2026-11-18
   - Confidence: high
   - Class: matching-accuracy / matching-method
3. **Claim:** In an earlier zero-shot study, GPT-4 (0613) reached about 89.6 F1 on WDC Products 80%cc-seen-medium and about 95.8 on Abt-Buy.
   - Source: aggregator (paperswithcode2.com) summarizing Peeters, Steiner, Bizer 2023 (arXiv 2310.11244); seen only as a search snippet
   - pub_date: 2023-10. Accessed: 2026-11-18
   - Confidence: medium (aggregator, not verified against the paper)
   - Class: matching-accuracy
4. **Claim:** Cốc Cốc (Vietnamese search and shopping) built attribute extraction on about 2 million product listings across 29 categories, gathered via muarenhat.vn, which crawls Tiki, Shopee and Lazada, to "support an e-commerce platform with a system of price comparison". The method:
   - dictionary and regex tagging of brand, gender, age, size and product code;
   - MinHash/LSH clustering on character trigrams (Jaccard thresholds 0.3–0.9);
   - frequent n-gram and position analysis to build product-name dictionaries.

   No precision, recall or F1 is reported. Stated difficulties: no Vietnamese entity dictionaries or benchmark datasets; seller titles with no syntax, stuffed with filler such as "chất lượng cao" (high quality) and "hàng chính hãng" (genuine goods); codes like "gr5" and "mini"; bracketed promotions and quantities.
   - Source: https://careers.coccoc.com/blogs/attribution-extraction-of-e-commerce-product-listing-part-1 (Cốc Cốc engineering blog)
   - pub_date: 2022-11. Accessed: 2026-11-18
   - Confidence: high (on the method description). Note that the source data was obtained by crawling.
   - Class: matching-method / competitor
5. **Claim:** None of the official feeds examined exposes GTIN, EAN, barcode or model number:
   - AccessTrade `/v1/datafeeds` has `sku` and `product_id` (marketplace-internal), but no brand and no GTIN;
   - AccessTrade `/v1/product_detail` has `brand` and `category_name`/`category_id` (empty in the example), `shop_id` and `shop_name`, but no GTIN, model, rating or sales;
   - the AT TikTok v2 feed has no brand or GTIN;
   - the Shopee `productOfferV2` output (via [S1]) has no brand or GTIN.
   - Sources: [S2]; https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-chi-tiet-san-pham.md; [S4]; [S1]. Accessed: 2026-11-18
   - Confidence: high for AT; medium for Shopee
   - Class: api-capability
6. **Implication (inference):** Because no identifiers are available, cross-marketplace matching must rely on title text, image, price band and category. Under the WDC/LLM evidence, expect roughly 0.8–0.87 F1 on hard cases with LLM pair-matching. Vietnamese seller titles (filler terms, codes, bundles) add difficulty that has no published Vietnamese benchmark. A realistic design is candidate blocking (MinHash/embeddings within the same category and price band), then LLM or cross-encoder verification, then human review for high-traffic SKUs. Restricting matching to brand/model-rich categories (electronics, cosmetics with official Mall shops) should help.
   - Confidence: medium (synthesis)
   - Class: matching-method
7. **Claim:** General price-comparison engines describe multi-modal (image + text + category), per-category models and hybrid pipelines with crowdsourced or human labels. Examples are a USPTO patent (11978106), an SMU tech offer, Price2Spy's ML series and Semantics3. None gives Vietnam-specific numbers.
   - Source: search snippets only (e.g. https://www.price2spy.com/blog/part-1-product-matching-via-machine-learning-introduction-to-the-project/)
   - pub_date: various/unknown. Accessed: 2026-11-18
   - Confidence: low
   - Class: matching-method
8. **Claim:** Websosanh describes itself (in a recruitment post) as the first and largest price-comparison site in Vietnam. Third-party reviews warn that its displayed prices can diverge from actual store prices because data is aggregated from many sources, and that paid merchants may be prioritised. No technical matching description was found.
   - Source: https://itviec.com/companies/websosanh ; https://www.sapo.vn/blog/top-7-website-so-sanh-gia-truc-tuyen (snippets)
   - pub_date: unknown. Accessed: 2026-11-18
   - Confidence: low
   - Class: competitor

---

## Leads worth chasing

- Official Shopee Affiliate Open API docs for VN (affiliate.shopee.vn → Open API, GraphQL explorer). Confirm the `productOfferV2` raw field names (e.g. `sales`, `ratingStar`, `priceDiscountRate`, `productCatIds`), any `listType` or category filter, and the `getItemFeedData` feed columns. Check whether the feed includes brand or category, and how often it refreshes.
- The AccessTrade `top_products` ranking basis, `total` semantics and supported merchants. Ask AT support or test with a publisher token.
- Whether AccessTrade has any Tiki or Shopee datafeed campaign (the docs only show lazada/lazadaapp). Also check whether the `datafeeds` endpoint still serves Lazada in 2026.
- The AT TikTok v1 search endpoint, in case it differs (e.g. category filter), and the conditions under which `units_sold` is withheld.
- Ecomobi publisher API docs (no result this round). Try queries like "Ecomobi passio API" or "ecomobi publisher api document".
- Parts 2 and 3 of the Cốc Cốc blog series (it may report NER or matching accuracy), plus PriceRunner's engineering blog (the fetch failed) for production automation rates.
- The WDC Products paper in full (2301.09521) for seen/unseen breakdowns, and any 2025–2026 LLM entity-matching papers (e.g. on cost-efficient matching with small models).

## Looked for, could not find

- Official Shopee VN docs page (only a third-party wrapper, Brazil endpoint, was found).
- Sold-in-period or velocity fields in any official feed (only cumulative counts found).
- Marketplace category rankings or a "top products" endpoint from Shopee or Lazada affiliate programs.
- Rating fields in the AccessTrade feeds (Lazada or TikTok).
- Any Tiki feed in the AccessTrade docs.
- Ecomobi API documentation with trending or top endpoints.
- Involve Asia field-level datafeed schema (only a help-centre snippet).
- GTIN, EAN or barcode in any official affiliate feed.
- A peer-reviewed Vietnamese cross-marketplace product-matching study with precision/recall.
- Technical descriptions of matching at websosanh, iPrice, Metric.vn or Beecost.

## Source index

- [S1] https://apify.com/viralanalyzer/shopee-affiliate-products (2026-06)
- [S2] https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md (unknown)
- [S3] https://developers.accesstrade.vn/api-publisher-vietnamese/top-cac-san-pham-ban-chay-nhat.md (unknown)
- [S4] https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md (unknown)
- [S5] https://developers.accesstrade.vn/sitemap.md (unknown)
- [S6] https://helpcentre.involve.asia/portal/en/kb/articles/what-is-a-data-feed (snippet)
- [S7] https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-chi-tiet-san-pham.md (unknown)
- [S8] https://arxiv.org/html/2409.08185v2 (2025-05)
- [S9] https://arxiv.org/pdf/2301.09521.pdf (2023-01, snippet)
- [S10] https://careers.coccoc.com/blogs/attribution-extraction-of-e-commerce-product-listing-part-1 (2022-11)
