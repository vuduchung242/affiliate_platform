# D1 Data Access: Empirical probe (lead, round 2)

Method: one unauthenticated HTTPS GET per endpoint from a Windows desktop on a Vietnamese residential connection (presumed) on 2026-11-17. Desktop Chrome user-agent; no cookies, no login, no proxy. This snapshot shows behaviour at low volume and says nothing about behaviour at scale. Publisher of every finding is "direct observation".

## Findings

1. Tiki `GET https://tiki.vn/api/v2/products?limit=3&q=iphone` returned HTTP 200 with JSON product data (id, sku, name, url_path, seller_name, brand, price, original_price, badges). Example: "Apple iPhone 17 Pro", price 30,500,000 VND, seller "Tiki Trading". **The unofficial Tiki search API works without auth (low volume).** | https://tiki.vn/api/v2/products | direct observation | 2026-11 | accessed 2026-11-17 | high (at low volume) | api-capability
2. Shopee `GET https://shopee.vn/api/v4/search/search_items?keyword=iphone...` returned HTTP 403 with body `{"is_login":false,"action_type":2,"error":90309999,"redirect_to_error_page":true}`. **Unauthenticated keyword search on Shopee web is blocked by anti-bot.** | https://shopee.vn/api/v4/search/search_items | direct observation | 2026-11 | accessed 2026-11-17 | high | anti-bot
3. Shopee `GET https://shopee.vn/api/v4/pdp/get_pc?item_id=..&shop_id=..` (product detail) returned the same 403 / error 90309999. **Product detail is blocked as well.** | https://shopee.vn/api/v4/pdp/get_pc | direct observation | 2026-11 | accessed 2026-11-17 | high | anti-bot
4. Shopee `GET https://shopee.vn/api/v4/flash_sale/get_all_sessions` and `.../flash_sale/flash_sale_get_items?limit=3...` both returned `error:0` with data: session banners, then items carrying itemid, shopid, promotionid, raw_discount and price_before_discount (in Shopee's ×100000 VND unit). **The public Shopee flash-sale listing was readable without auth at the probe time.** This is an unofficial endpoint and may be blocked at any time. | https://shopee.vn/api/v4/flash_sale/flash_sale_get_items | direct observation | 2026-11 | accessed 2026-11-17 | medium (single probe; fragile) | api-capability
5. Lazada `GET https://www.lazada.vn/catalog/?ajax=true&q=iphone` returned JSON containing `listItems` with prices (e.g. "41999000", "37990000"). No "punish", "x5sec" or "captcha" marker appeared in the response. **Lazada search JSON works at low volume. Behaviour under repeated requests was not tested.** | https://www.lazada.vn/catalog/?ajax=true | direct observation | 2026-11 | accessed 2026-11-17 | medium | api-capability / anti-bot
6. TikTok Shop `https://www.tiktok.com/shop/vn` redirected to `https://shop.tiktok.com/vn` and returned HTTP 200. Only the HTML shell was checked; no product or search data was tested. | https://shop.tiktok.com/vn | direct observation | 2026-11 | accessed 2026-11-17 | low | other

## Not tested
- Short-link redirects (no sample links available).
- Rate tolerance or ban thresholds for any endpoint.
