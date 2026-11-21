# Digest B1 — Landscape, round 1

- Assistant: B1
- Round: 1
- Date: 2026-11-18 (all sources accessed 2026-11-18)
- Questions: D1 vertical map · D3 cashback patterns by network · D6 multi-vertical competitors
- Budget used: 20 tool calls, about 12 distinct sources (8 fetched pages; the rest are search-result snippets, marked as such)
- Caveat: several network directory pages (pub.accesstrade.vn returned 503, brandsvietnam.com returned 403, and Involve Asia offer pages) could not be fetched directly. Claims based only on a search-engine snippet are marked **[snippet]** and capped at medium confidence.

---

## D1 vertical map

| Vertical | Networks / programmes seen (VN-available) | Example merchants seen | Payout type seen | Source(s) |
|---|---|---|---|---|
| E-commerce marketplaces | AccessTrade VN; Involve Asia (VN offers) | Shopee, Lazada, Tiki, TikTok Shop, AliExpress VN | CPS (% of order) | S1, S6, S11 |
| Fashion / apparel | AccessTrade VN (category logo); Involve Asia | Adidas VN (Involve Asia CPS 4.2%); Uniqlo VN, H&M, Puma (on ShopBack VN) | CPS | S1, S6 [snippet], S10 |
| Cosmetics / beauty | AccessTrade VN | Beauty Box (MoMo, up to 12.6%) | CPS (implied by % display) | S1, S11 |
| Pharma / health | AccessTrade VN (category logo "Dược phẩm") | none named | not seen | S1 |
| Electronics / appliances | AccessTrade VN | Thế Giới Di Động, Điện Máy Xanh, FPT Shop, CellphoneS, Nguyễn Kim, Hoàng Hà, ShopDunk (MoMo); Samsung (TichLuy); Apple Store Online (ShopBack VN) | CPS (implied) | S1, S11, S9, S10 |
| Mother & baby | n/a at network level | Con Cưng (MoMo, TichLuy, ShopBack VN) | CPS (implied) | S9, S10, S11 |
| Grocery / F&B | n/a at network level | Kingfoodmart (ShopBack VN); MoMo has a "food & drink" category | CPS (implied) | S10, S11 |
| Travel (OTA, airlines, activities) | AccessTrade VN ("Du lịch"); Involve Asia regional (AirAsia, Bangkok Airways, Omio, Tiqets, HopeGoo, Trip.com) | Agoda, Trip.com, Traveloka, Klook, Booking.com, Skyscanner (ShopBack VN); Traveloka, Booking.com (TichLuy); Booking.com (MoMo promo) | CPS | S1, S5 [snippet], S9, S10 |
| Transport tickets | n/a | Vexere (ShopBack VN, 1.5%) | CPS | S10 |
| Education | AccessTrade VN ("Giáo dục" category logo) | none named | not seen | S1 |
| Finance — banking / cards / loans | AccessTrade VN (Financial Publisher model; loans, cards, bank accounts; webinar "Beyond Affiliate", 30-10-2026) | VPBank (80K VND/eKYC), MB Bank (60K VND/registration + eKYC); both from older forum posts | CPL / CPA per eKYC | S2 [snippet], S3 [snippet] |
| Finance — securities / investment | AccessTrade VN (expanding into securities, webinar 30-10-2026) | none named | not seen | S2 [snippet] |
| Insurance | AccessTrade VN | MB Life "Điểm Tựa Viện Phí" (webinar 11-11-2026, eKYC flow); AccessTrade × MB Life digital insurance distribution partnership | commission recorded after eKYC; exact model not seen | S2 [snippet] |
| Games / entertainment | Involve Asia (regional: LapakGaming); ShopBack VN lists an "entertainment" section and Survey Wall | Survey Wall (up to 50%, ShopBack VN) | CPS / per-task | S5 [snippet], S10 |
| Deals / click-based | Involve Asia | Deals (VN) – Shopple, 110 VND per unique click (2022, stale) | CPUC | S6 |
| Software / VPN | Involve Asia (international) | iMobie, Proton VPN | CPS | S5 [snippet] |
| Telecom, real estate, auto | Looked for these; no VN evidence found this round | none | none | none |

### D1 claims

1. {claim: "AccessTrade VN describes itself as working with 1,000+ brands in these categories: cosmetics, pharmaceuticals, fashion, electronics/appliances, education, travel, finance/banking and e-commerce. It also self-reports 2.5M+ publishers, 95M+ clicks/month and 65K+ quality leads/month.", source: https://accesstrade.vn/, publisher: AccessTrade Vietnam, pub_date: unknown (live page), accessed: 2026-11-18, confidence: medium (self-reported marketing figures; the category list itself is high), class: player-landscape}
2. {claim: "AccessTrade states its payout models as CPA in the forms CPS, CPL and CPQL (qualified lead). It also runs a D2C programme (ACCESS D2C, commissions up to 45%) and a D2C app, DiMuaDi.", source: https://accesstrade.vn/, publisher: AccessTrade Vietnam, pub_date: unknown, accessed: 2026-11-18, confidence: high, class: program-terms}
3. {claim: "AccessTrade ran a webinar on 30-10-2026, 'Beyond Affiliate', about the Financial Publisher model, traffic sources, and expanding from loan, card and bank campaigns into securities and investment campaigns.", source: https://www.brandsvietnam.com/congdong/topic/webinar-30-10-2026-beyond-affiliate-mo-rong-co-hoi-voi-cac-chien-dich-tai-chinh-chung-khoan-tren-accesstrade, publisher: Brands Vietnam (AccessTrade's own post), pub_date: 2026-10, accessed: 2026-11-18, confidence: medium [snippet; page returned 403], class: player-landscape}
4. {claim: "AccessTrade ran a webinar on 11-11-2026 for publishers and KOCs on the MB Life 'Điểm Tựa Viện Phí' insurance campaign, covering the eKYC flow and how commission is recorded. There is also a separate AccessTrade × MB Life partnership for digital insurance distribution.", source: https://www.brandsvietnam.com/congdong/topic/webinar-11-11-2026-chinh-phuc-chien-dich-mb-life-diem-tua-vien-phi ; https://www.brandsvietnam.com/congdong/topic/accesstrade-va-mb-life-hop-tac-mo-rong-phan-phoi-bao-hiem-so, publisher: Brands Vietnam (AccessTrade posts), pub_date: 2026-11 / unknown, accessed: 2026-11-18, confidence: medium [snippet], class: player-landscape}
5. {claim: "Bank campaigns on AccessTrade have paid a fixed amount per eKYC: VPBank 80K VND/eKYC, and MB Bank 60K VND per successful registration + eKYC. These are older forum figures, not current rates.", source: https://www.brandsvietnam.com/congdong/topic/327571-Tu-cong-nhan-may-den-cao-thu-affiliate-voi-thu-nhap-8-con-so (and related), publisher: Brands Vietnam forum, pub_date: unknown (likely 2023), accessed: 2026-11-18, confidence: low [snippet, stale], class: program-terms}
6. {claim: "Involve Asia's VN offers in 2022 included Tiki VN (up to 13.5%), AliExpress VN (2.1%), Adidas VN (4.2%) and Deals VN–Shopple (CPUC, 110 VND per unique click). This list is stale, so treat it only as evidence that Involve Asia carries VN e-commerce and CPC-type offers.", source: https://involve.asia/blog/high-converting-affiliate-offers-to-promote-in-vietnam/, publisher: Involve Asia, pub_date: 2022-03, accessed: 2026-11-18, confidence: medium (primary but stale), class: player-landscape}
7. {claim: "Involve Asia's directory lists Adidas VN as CPS, 4.2%, with 86.67% approval. It lists Lazada Vietnam as available through Involve Asia.", source: https://app.involve.asia/directory/adidas-vn-affiliate-program ; https://involve.asia/blog/lazada-vietnam-affiliate-program/, publisher: Involve Asia, pub_date: unknown, accessed: 2026-11-18, confidence: medium [snippet], class: player-landscape}

---

## D3 cashback patterns

1. {claim: "Involve Asia defines 14 promotion methods. 'Cashback & Loyalty' ('rewards users with cashback or points after purchases') is a separate method from 'Incentivized Traffic' ('rewards users for clicks, sign-ups, or purchases'). Incentivized traffic is 'allowed only if clearly stated in the offer' and is 'often discouraged without advertiser approval'. Advertisers mark each method per offer, and a method not marked 'Allowed' must not be used. Never-allowed methods: adult, gambling, and brand bidding unless specified.", source: https://helpcentre.involve.asia/portal/en/kb/articles/available-promotion-methods, publisher: Involve Asia Help Centre, pub_date: unknown, accessed: 2026-11-18, confidence: high, class: program-terms}
2. {claim: "Involve Asia does not state any general rule that cashback must be pre-approved. Permission is set per offer through the allowed-methods list.", source: same as above, publisher: Involve Asia, pub_date: unknown, accessed: 2026-11-18, confidence: medium (absence of a statement), class: program-terms}
3. {claim: "Offers vary. Cashback is listed as allowed on iMobie CPS, AirAsia Travel, Omio and HopeGoo. It is listed as restricted on Skyscanner, and on LapakGaming and Huawei MY CPS, which ban 'Cashback, Reward Points, Incentives, Charity'.", source: https://app.involve.asia/directory/imobie-affiliate-program ; https://app.involve.asia/directory/airasia-travel-cps-affiliate-program ; https://www.cuelinks.com/campaigns/skyscanner-17-affiliate-program ; https://www.cuelinks.com/campaigns/lapakgaming-cps-affiliate-program, publisher: Involve Asia directory; Cuelinks (an aggregator mirroring offers), pub_date: unknown, accessed: 2026-11-18, confidence: medium [snippet], class: program-terms}
4. {claim: "No finance or credit-card offer was found that explicitly lists 'Cashback' as prohibited. The RinggitPlus Credit Card MY CPL offer on Involve Asia lists brand bidding, gambling, adult, bot traffic and misleading ads as prohibited, and requires dashboard-supplied or advertiser-approved creatives. The hypothesis that finance and lead-gen offers exclude cashback is therefore UNVERIFIED this round.", source: https://app.involve.asia/directory/ringgit-plus-credit-card-malaysia-affiliate-program, publisher: Involve Asia, pub_date: unknown, accessed: 2026-11-18, confidence: low [snippet], class: program-terms}
5. {claim: "Admitad treats cashback as a defined traffic type: the publisher receives the advertiser's reward and passes part of it to the shopper. Admitad says 'some advertisers do not allow it'. Each programme page has a Traffic types section (Program rules → Traffic types), and advertisers set each source to 'Allowed' or 'Needs approval'. Actions from forbidden sources are declined, and repeat violations can disconnect the ad space or block the account. If a source is not clearly covered, the publisher should request permission.", source: https://admitad.useresponse.com/knowledge-base/article/what-types-of-traffic-are-there-in-admitad_1 ; https://support.mitgo.com/hc/en-us/articles/4405920514193 ; https://support.mitgo.com/hc/en-us/articles/33314104247954, publisher: Admitad / Mitgo knowledge base, pub_date: unknown, accessed: 2026-11-18, confidence: medium [snippet of primary KB], class: program-terms}
6. {claim: "Admitad says actions that use its tracking promo codes are always attributed to Admitad. This matters for cashback attribution when a buyer also uses a coupon.", source: https://admitad.useresponse.com/knowledge-base/article/tracking-promo-codes, publisher: Admitad KB, pub_date: unknown, accessed: 2026-11-18, confidence: medium [snippet], class: program-terms}
7. {claim: "Network cashback publishers exist at scale in VN. AccessTrade powers MoMo's 'Hoàn tiền mua sắm' and says confirmed cashback reaches MoMo after at least 30–60 days, although brands linked to MoMo payments can pay out within 48 hours.", source: https://www.brandsvietnam.com/congdong/topic/accesstrade-x-momo-chinh-thuc-ra-mat-tien-ich-hoan-tien-mua-sam-tai-ung-dung-momo, publisher: Brands Vietnam (AccessTrade post), pub_date: unknown, accessed: 2026-11-18, confidence: medium [snippet], class: industry-structure}

---

## D6 competitors

1. {claim: "Since 2026-11-18, shopback.vn returns 301 to tichluy.vn/gioi-thieu (utm_content=sb_vn, utm_source=satellite_redirect). goshopback.vn is LIVE with active offers. No exit announcement was found. The relationship between ShopBack and TichLuy is UNVERIFIED: a search found no rebrand or acquisition report.", source: https://www.shopback.vn/ ; https://www.goshopback.vn/, publisher: ShopBack / TichLuy, pub_date: live, accessed: 2026-11-18, confidence: high (that the redirect exists) / low (what it means), class: competitor}
2. {claim: "The ShopBack VN tagline is 'Mua sắm, đặt đơn du lịch và giải trí để Hoàn Tiền' (shopping, travel, entertainment). It features Shopping merchants (Shopee Official 0.1%, Tiki Official up to 6%, Adidas 4%, H&M 6%, Uniqlo 1.2%, Apple 1%, CellphoneS up to 3%, Con Cưng up to 4.7%, Kingfoodmart up to 3%, Taobao 20%, eBay up to 2%, Vexere 1.5%), Travel merchants (Agoda up to 20%, Klook up to 20%, Traveloka up to 12%, Trip.com up to 6%, Booking.com up to 5.5%, Skyscanner up to 4.2%) and Survey Wall (up to 50%). No finance, insurance or telecom merchants are shown. Rates are shown as % or 'Hoàn tiền đến X%'. No fixed VND amounts and no tracking times are shown.", source: https://www.goshopback.vn/, publisher: ShopBack Vietnam, pub_date: live, accessed: 2026-11-18, confidence: high, class: competitor}
3. {claim: "ShopBack officially launched in VN on 2020-08-08 after a beta from late 2019.", source: https://corporate.shopback.com/blog/shopback-officially-launches-in-vietnam-following-months-of-strong-growth ; https://e.vnexpress.net/news/business/shopback-launches-cashback-reward-platform-in-vietnam-4145553.html, publisher: ShopBack corporate; VnExpress, pub_date: 2020-08, accessed: 2026-11-18, confidence: high (stale, background only), class: competitor}
4. {claim: "ShopBack group swung to profit in FY2025 (year ended 2025-03-31), 'largely driven by fair value gains'. It cut about 24% of jobs while retreating from pay-later, and in 2025 expanded into North America. No segment or vertical revenue breakdown was obtainable because the article is paywalled.", source: https://media.dealstreetasia.com/stories/shopback-earnings-2025-478514 ; https://ca.finance.yahoo.com/news/temasek-backed-shopback-cuts-24-100341017.html ; https://jobs.lever.co/shopback-2/e77ed437-0caf-4578-a455-ccdc6c32af4e, publisher: DealStreetAsia; Bloomberg via Yahoo; ShopBack job posting, pub_date: 2026-04 / unknown / unknown, accessed: 2026-11-18, confidence: medium, class: competitor}
5. {claim: "TichLuy.vn is a VN cashback site active since 2016. It names Lazada, Shopee, Tiki, Con Cưng, AEON eShop, Samsung, Fado, Traveloka and Booking.com, plus '100+ partners in many other fields'. Rates are displayed as 'hoàn tiền đến X%' (e.g. Tiki up to 37%) or a flat % (Samsung 2%, Fado 4%). It offers a 10,000đ sign-up bonus and a 50,000đ minimum bank withdrawal. Its App Store listing says up to 30% at 199+ brands.", source: https://www.tichluy.vn/gioi-thieu, publisher: TichLuy, pub_date: unknown (©2016 footer), accessed: 2026-11-18, confidence: medium, class: competitor}
6. {claim: "MoMo 'Hoàn tiền mua sắm' merchant categories are e-commerce, electronics, beauty & health, fashion, travel & transport, mother & baby, food & drink, and other. Named merchants: Shopee (up to 30%), Lazada (up to 35.64%), TikTok Shop ('Hoàn theo sản phẩm', i.e. by product), Thế Giới Di Động (up to 7%), Beauty Box (up to 12.6%), with 'hàng trăm thương hiệu' (hundreds of brands) claimed. Order status appears within 1–3 days. Fast-cashback partners pay within 48 hours. Withdrawal is possible from 1,000 VND. Finance and insurance appear as separate MoMo services, not as cashback merchants. Promotions dated 2026-03 to 2026-06 show fixed-VND bonuses (e.g. +10K/+20K on a first order, +15K on electronics).", source: https://www.momo.vn/hoan-tien-mua-sam, publisher: MoMo (M_Service), pub_date: live (news items 2026-03 to 2026-06), accessed: 2026-11-18, confidence: high, class: competitor}
7. {claim: "MoMo reclaims cashback if an order is cancelled or returned after payout (terms of a January 2026 promotion).", source: https://www.momo.vn/hoi-dap/thanh-toan-va-mua-sam-ctgr4/hoan-tien (and promo pages), publisher: MoMo, pub_date: 2026-01, accessed: 2026-11-18, confidence: medium [snippet], class: program-terms}
8. {claim: "Finhay, an investment app, launched 'Hoàn tiền 1 chạm' (one-touch cashback) on 2026-03-12. The user pastes a voucher code inside the shopping app and the order is recorded automatically. Finhay claims rates up to 15× basic cashback. Cashbag is another VN cashback app advertising up to 30% for new users.", source: https://www.finhay.com.vn/tinh-nang-hoan-tien-1-cham-finhay ; https://apps.apple.com/us/app/-/id1458593582, publisher: Finhay; Apple App Store, pub_date: 2026-03 / unknown, accessed: 2026-11-18, confidence: medium [snippet; marketing register], class: competitor}
9. {claim: "VTC News (2026-01-31) reports that cashback has become a shopping habit for young Vietnamese, and that banks and wallets are building cashback shopping sections into their apps, so users choose by card or wallet rather than by a standalone app.", source: https://vtcnews.vn/hoan-tien-thuc-day-hanh-vi-mua-sam-cua-gioi-tre-goc-nhin-chuyen-gia-ar1000752.html, publisher: VTC News, pub_date: 2026-01, accessed: 2026-11-18, confidence: medium [snippet], class: industry-structure}

**Pattern observed (inference, medium confidence):** every VN consumer cashback surface checked (goshopback.vn, TichLuy, MoMo) organises merchants by retail category plus travel. Each shows rates as "% / up to X%" per store and uses fixed-VND amounts only for promotional bonuses. None of them features finance or insurance as cashback merchants, even though AccessTrade actively pushes finance and insurance CPL/eKYC campaigns to publishers.

---

## Glossary terms encountered

- **CPS (Cost per Sale)**: commission paid as a % of order value or a fixed amount per confirmed sale.
- **CPA (Cost per Action)**: payment per defined action. AccessTrade uses CPA as the umbrella term for CPS, CPL and CPQL.
- **CPL (Cost per Lead)**: payment per submitted lead (form, registration).
- **CPQL (Cost per Qualified Lead)**: payment only for leads that pass the advertiser's qualification check (AccessTrade term).
- **CPUC (Cost per Unique Click)**: payment per unique click (Involve Asia Deals VN offer).
- **CPI (Cost per Install)**: payment per app install (not seen this round).
- **eKYC**: electronic identity verification. It is the conversion event in VN bank and insurance campaigns (e.g. 60–80K VND per eKYC).
- **Financial Publisher**: AccessTrade's label for publishers specialised in loan, card, bank and securities campaigns.
- **KOC (Key Opinion Consumer)**: a creator-consumer publisher type addressed by AccessTrade.
- **Promotion method / traffic type**: a per-offer list of the channels a publisher may use (Involve Asia: "Available Promotion Methods"; Admitad: "Traffic types").
- **Cashback & Loyalty (method)**: the publisher returns part of its commission or points to the buyer after purchase. Involve Asia lists it separately from incentivized traffic.
- **Incentivized traffic**: users are rewarded for clicks, sign-ups or purchases. It is usually allowed only when stated explicitly or approved.
- **"Needs approval"**: Admitad's per-source setting between Allowed and Forbidden. The publisher must request permission first.
- **Approval rate**: the share of conversions the advertiser approves (e.g. Adidas VN 86.67%).
- **Validation period**: the time the advertiser takes to confirm or reject a conversion (e.g. HopeGoo 28 days).
- **Cookie period / cookie window**: the attribution window after a click (e.g. HopeGoo 30 days).
- **Tracking promo code**: a coupon code that attributes the conversion to the network or publisher without a click (Admitad).
- **Brand bidding**: bidding on an advertiser's brand terms in paid search. Commonly forbidden.
- **Sub-affiliate network**: an intermediary that aggregates publishers under a network (Involve Asia method #14). A cashback app that aggregates end users is structurally similar.
- **Đối soát**: VN term for reconciliation or validation of commissions (30–60 days per AccessTrade/MoMo).
- **"Hoàn đến X%" / "Hoàn theo sản phẩm"**: VN rate display meaning "up to X%" or "cashback varies by product".
- **Sub-ID, postback, EPC**: not encountered in the sources this round; definitions not verified here.

---

## Leads worth chasing

1. **What the shopback.vn → tichluy.vn redirect means** (utm_source=satellite_redirect, utm_content=sb_vn). Possible domain sale, acquisition or SEO arrangement. Check ShopBack's corporate press, VN business press ("ShopBack Việt Nam" 2026), and the TichLuy owner (company registry).
2. **AccessTrade campaign directory** (pub.accesstrade.vn returned 503). Try again, or use the AccessTrade publisher app or the public "chiến dịch" pages, for category counts and per-campaign "traffic allowed" fields (does it have a cashback/incentive flag?).
3. **Brands Vietnam pages blocked (403)**: AccessTrade × MB Life, AccessTrade × MoMo launch, and the 30-10-2026 finance webinar. Try a cache or the AccessTrade blog mirror.
4. **Finance and insurance stance on cashback**: open specific Involve Asia finance offers (UOB CASA/credit card post https://involve.asia/?p=70788, CIMB credit card) and AccessTrade bank campaigns to see whether cashback/incentive is allowed. This is the key test of the hypothesis that finance excludes cashback.
5. **ShopBack FY2025 filing** (ACRA / DealStreetAsia full text) for revenue mix. Also check ShopBack's travel emphasis in other markets.
6. **Ecomobi, MasOffer, Adpia, Dinos**: VN networks not reached this round. Their vertical directories (MasOffer is known for finance CPL, but that is an unverified belief).
7. **Global networks' VN availability**: CJ, Impact, Partnerize, Awin, and Admitad's VN offer list; also Admitad's "Types of publishers" page (https://academy.affiliate.admitad.com/en/publishers/business-models) for a formal cashback publisher category.
8. **Finhay "Hoàn tiền 1 chạm"**: a fintech-embedded cashback using voucher codes rather than click tracking. Check which network powers it.

## Looked for, could not find

- An AccessTrade VN campaign directory with per-category counts (503 / not indexed).
- Any explicit network rule that cashback publishers must be pre-approved network-wide. Found only per-offer flags (Involve Asia "Allowed") and Admitad's "Needs approval" per source.
- A finance, credit-card or insurance offer that explicitly says "cashback not allowed". This remains UNVERIFIED.
- Evidence of telecom, real-estate or auto affiliate programmes available to VN publishers.
- Revenue by vertical for any cashback competitor (ShopBack FY2025 article paywalled; nothing for MoMo or TichLuy).
- Tracking or confirmation times on ShopBack VN and TichLuy landing pages (not displayed).
- No queries were run this round, for budget reasons, on Ecomobi, MasOffer, Adpia, Dinos, CJ, Impact, Partnerize, Awin, TopCashback, Rakuten, ZaloPay, ShopeePay, VNPay, Hoantien or Sohoan.
