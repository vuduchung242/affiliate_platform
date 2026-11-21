# B3 — E-learning merchants and commission-model patterns (round 1, digest 1)

- Researcher: B3
- Round: 1
- Date: 2026-11-18 (all "accessed" dates below = 2026-11-18)
- Questions served:
  - Part A: which e-learning merchants are reachable by a Vietnamese publisher, and through which route; for each, D2 (commission model, rate, cookie, validation/refund window, payout threshold), D3 (cashback/incentive permission), D4 (catalogue/price feed, coupons, sub-ID, postback/reporting, app deeplinks).
  - Part B: a quick scan of other verticals to pull out commission-model patterns; then a synthesised pattern list with the fields a data model needs.
- Budget used: about 24 tool calls. 8 pages fetched and read in full; other claims rest on search-result snippets and are labelled that way (lower confidence).
- Method caveat: AccessTrade VN campaign pages (pub.accesstrade.vn) need a login and were not reachable. Brandsvietnam pages returned HTTP 403. udemy partnersupport returned 403. Involve Asia directory pages rendered no terms.

## E-learning merchant × capability table

Legend: "S" = search-snippet only (page not opened), "F" = fetched and read this run. "unknown" = not evidenced this run.

| Merchant | VN route | Commission model & rate | Cookie | Validation / refund window | Cashback allowed? | Catalogue / price data | Coupons | Sub-ID | Postback / reporting | App deeplink |
|---|---|---|---|---|---|---|---|---|---|---|
| **Coursera** | Impact (official page: "on Impact's network"). Whether VN publishers are accepted: unknown [coursera.org/about/affiliates F] | CPS %. "Up to 45%", baseline 15–45% with performance bonuses. Subscriptions (Coursera Plus etc.): **first month's transaction only**. Multiple purchases per user commissionable. Existing Coursera users eligible. Footnote excludes "Degrees and Certificate purchases" (contradicts the listing of professional certificates; unresolved) [F] | 30 days, last qualified click wins [F] | unknown | not stated on page | "product merchandiser field, updated daily" through Impact (a feed-like asset; format unknown) [F] | unknown | unknown (Impact generally supports subIds; not evidenced this run) | unknown (Impact) | unknown |
| **Udemy** | Impact is the only network open to new applicants (Udemy partner help centre, S). Involve Asia lists "Udemy US – CPS" (directory page had no visible terms, F) | CPS. Baseline 10% of valid affiliate sales, rising with performance [S, Udemy help centre]. Snippet attributes 14% monthly / 7% annual plan rates to the Involve Asia listing [S, unverified] | 7 days [S, Udemy help centre] | unknown | unknown | unknown | unknown | unknown | unknown | unknown |
| **edX** | Impact.com [edx.org/affiliate-program F] | CPS %. **Rate tiered by publisher type**: 5% for voucher/coupon/discount sites, 10% for other affiliates. Applies to verified certificates and pay-only courses. Master's and Boot Camp content may not be promoted. Student-applies-to-university purchases earn nothing (S) [F] | 60 days [F] | unknown | not stated; coupon sites accepted at the lower 5% tier [F] | none mentioned (links and banners only) [F] | coupon sites allowed at 5% [F] | unknown | via Impact (reporting and payments) [F] | unknown |
| **ELSA Speak** | (a) Impact, direct programme [blog.elsaspeak.com F, 2023-08]. (b) Indoleads offer open to **Vietnam**, Thailand and Indonesia GEOs [indoleads F]. Cuelinks page says paused by advertiser (S) | CPS. Pro and Premium plans, 3 or 12 months; rate "generous", not stated [F]. Aggregator affi.io: 20–25% on Indoleads (S, unverified) | 30 days on Indoleads [F]; affi.io says 1 day (S, conflicts; Indoleads page preferred) | **Hold period 45 days** (Indoleads) [F] | not stated | no XML/CSV feed on Indoleads [F] | unknown | unknown | unknown | **Deeplinking: No** on Indoleads. Traffic goes to the website even though the product is an app [F] |
| **Gitiho** | Indoleads (GEO Vietnam) [indoleads F]. CityAds listing (S, affilitizer: active since 2023-12) | CPS; rate not shown publicly [F] | 30 days [F]; affi.io says 1 day (S, conflicts) | **Hold 30 days** [F] | not stated | no XML/CSV feed; deeplink No [F] | "Promocodes: No" [F] | unknown | unknown | No (deeplink No) [F] |
| **Unica** | Has its **own affiliate system**: an affiliate ID plus token API on unica.vn, evidenced indirectly by a third-party WooCommerce plugin [wordpress.org plugin F]. Not found on AccessTrade or Indoleads this run | unknown (no commission terms found) | unknown | unknown | unknown | **API exists**: `POST unica.vn/api/getToken` (username/password → affiliate ID + token), `GET unica.vn/api/getCourseList`, `GET unica.vn/api/courses`. Course catalogue with thumbnails and IDs used as SKU. Price fields not confirmed [F, third-party plugin, not endorsed by Unica] | the plugin appends an optional coupon code to affiliate links [F] | unknown | unknown | unknown |
| **Kyna / KynaBiz** | unknown. Majority stake sold to Navigos Group in 2019 (e27, S) | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown |
| **Edumall** | status unknown: no evidence either way this run | unknown | | | | | | | | |
| **Hocmai** | no affiliate programme found. Only a loyalty-points scheme ("HMpoint") surfaced (S) | unknown | | | | | | | | |
| **Prep (prepedu.com)** | no affiliate programme found. Its terms define "Partner" broadly. "PrepTalk Cashback" is a student tuition-refund promotion, not an affiliate payout (S) | unknown | | | | | | | | |
| **Topica / Native** | not searched (budget) | unknown | | | | | | | | |
| **LinkedIn Learning** | Impact and FlexOffers (aggregators, S) | **CPL per free-trial signup** (aggregators conflict: $10 / $15) plus up to 35% CPS on purchases; "up to $40 per monthly subscription" (S, unverified) | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown |
| **Skillshare** | Impact (aggregator, S) | **Fixed per trial signup** (~$7, S, unverified). The official blog gives no rate | 30 days (S) | unknown | unknown | unknown | unknown | unknown | unknown | unknown |
| **Duolingo** | not searched (budget) | unknown | | | | | | | | |

## Other-vertical pattern scan

| Vertical | Example programme | Trigger event | Payout basis | Validation delay | Cancellation / refund rule | Source |
|---|---|---|---|---|---|---|
| Hosting / SaaS | Hostinger (VN page) | New customer's **first purchase** (no renewals, no upgrades; 1-month plans excluded) | % revenue share **varying by product**: up to 40% hosting/Website Builder/Reach, up to 60% AI Builder 1-month, up to 40% domains/email only in special offers. Base excludes taxes, fees and add-ons. **Rate rises with volume** | 30-day refund guarantee; only commissions older than **45 days** are payable; payouts after the 15th of the month, on request | Cancel inside the 30-day guarantee voids the commission. Existing customers don't count. Newer cookie overwrites older (last click). Brand bidding banned | hostinger.com/vn/affiliate/faqs (F) |
| Travel (telco-operated) | VNPT vé máy bay on ACCESSTRADE | successful order | 4.67% per successful order | unknown | unknown | brandsvietnam webinar snippet (S), 2026-11 |
| Banking / finance (note only) | MB Bank app on ACCESSTRADE | **registration** (CPR, "Cost Per Register") rather than account opening; other campaigns cover loans, card opening, banking | fixed per action (amount unknown) | unknown | advertiser-specific rules; a violation means the commission is not paid | advertisingvietnam / brandsvietnam snippets (S) |
| Mobile app (CPI / in-app) | ACCESSTRADE app campaigns via MMPs (Airbridge; AppsFlyer/Adjust/Firebase per AT docs) | install, sign-up, in-app purchase events | unknown | reconciled ("đối soát") against third-party MMP tracking; reinstall cases may go unrecorded | unknown | airbridge.io (F, updated 2026-03); AT doc snippet (S) |
| Telecom | ACCESSTRADE × MobiFone KV2 (signed 2024-10) | dedicated sales links for telecom packages | unknown | unknown | unknown | brandsvietnam snippet (S) |
| Food delivery, ride-hailing, games top-up, insurance, real estate, auto | not reached (budget) | — | — | — | — | — |

## Commission-model patterns (synthesis)

**INFERENCE.** These patterns are synthesised from the evidence above plus structural reasoning. The evidence base per pattern is noted.

| # | Pattern | Fields a data model needs | Examples evidenced this run |
|---|---|---|---|
| P1 | **CPS-% (flat)** | rate_pct; commission_base (net of tax/fees/add-ons?); currency; cookie_days; attribution (last-click); eligible_product_scope / exclusions | Udemy 10% (S), Gitiho CPS, ELSA CPS |
| P2 | **CPS-% tiered by product/category** | rate table keyed by product_category or plan_sku; excluded categories (blacklist); per-category "promo-only" flag | Hostinger 40%/60%/domains-promo-only; edX excludes Master's/Boot Camp; Coursera excludes degrees |
| P3 | **CPS-% tiered by publisher type** | rate keyed by publisher_type (coupon/voucher site vs. content vs. cashback); the platform's own declared type | edX 5% coupon sites vs. 10% others |
| P4 | **Performance / volume tier** | tier thresholds (volume or revenue over a period); evaluation period; whether it applies retroactively | Coursera 15–45% with bonuses; Udemy "increase based on performance"; Hostinger "rate rises as you refer more" |
| P5 | **First-payment-only on subscriptions** | is_subscription; commissionable_period = first billing cycle; renewal_commission = false; plan_term (1/3/12 months) | Coursera (first month only); Hostinger (no renewals/upgrades). ELSA 3/12-month plans (whether renewals pay is unknown) |
| P6 | **New-customer-only** | new_customer_required (bool); definition source (advertiser decides); existing-customer status reported back | Hostinger (existing customers don't count). Contrast: Coursera explicitly pays on existing users |
| P7 | **Multi-purchase in window** | allow_multiple_conversions_per_click; cross-product attribution in window | Coursera (each eligible product bought inside the cookie window) |
| P8 | **CPL / CPA-fixed per approved action** | fixed_amount + currency; action_type (trial_signup, register, account_open, card_issue, loan_disbursal); approval criteria; approval SLA | LinkedIn Learning / Skillshare trial signups (S); MB Bank CPR (S) |
| P9 | **Hybrid (CPL + CPS)** | multiple payout rules per programme, each with its own trigger and lifecycle | LinkedIn Learning: trial fee + % of purchase (S) |
| P10 | **CPI / in-app event (MMP-attributed)** | event_name; MMP (AppsFlyer/Adjust/Airbridge/Firebase); click_id passthrough; reinstall policy; reconciliation source = MMP | ACCESSTRADE app campaigns (F/S) |
| P11 | **Validated-after-hold (refund window)** | hold_days (30/45); refund_window_days; status machine pending → approved / rejected / reversed; payable_after_days; reversal-after-approval allowed? | ELSA 45-day hold; Gitiho 30-day hold; Hostinger 30-day refund + 45-day payable age |
| P12 | **Payout-threshold and cycle (network-side)** | min_payout per method; min_conversions; payout_day; request-based vs. automatic | Hostinger $100 PayPal / $500 bank + 3 conversions, after the 15th |
| P13 | **Traffic-source restrictions** | allowed/blocked source flags (cashback, coupon, brand-bidding, social, email); "deeplink allowed"; promo-code availability | Hostinger brand-bidding ban; edX coupon-site tier; Gitiho Promocodes: No; ELSA and Gitiho Deeplinking: No |
| P14 | **Validated-after-service-date** | service_date; validation after consumption | **not evidenced this run** (hypothesis for travel/hotel) |

Cross-cutting fields that fall out of the patterns (inference): programme_id; network (direct / Impact / Indoleads / ACCESSTRADE / Involve Asia / CityAds); geo_allowed; cookie_days; attribution_model; rule list [{trigger_event, payout_type (%/fixed), rate/amount, base, product_scope, customer_scope, period_scope}]; hold_days; refund_window_days; status lifecycle with reversal; payout threshold; traffic-source policy (incl. a cashback_permitted tri-state: allowed / forbidden / unstated); data capabilities {feed, coupon feed, deeplink, sub-ID, postback}.

## Findings

| # | Claim | Source URL | Publisher | pub_date | Accessed | Confidence | Class |
|---|---|---|---|---|---|---|---|
| 1 | Coursera affiliate pays up to 45% (baseline 15–45% plus bonuses) on eligible purchases within 30 days of click; last qualified click wins | https://www.coursera.org/about/affiliates | Coursera | unknown (footer 2026) | 2026-11-18 | high | commission-model |
| 2 | Coursera commissions only the first month's transaction on subscriptions; multiple purchases per user are commissionable; existing users eligible | same | Coursera | unknown | 2026-11-18 | high | commission-model |
| 3 | Coursera programme runs on Impact; offers a "product merchandiser field, updated daily" | same | Coursera | unknown | 2026-11-18 | medium (feed format unclear) | api-capability |
| 4 | Coursera page excludes "Degrees and Certificate purchases" yet lists professional certificates as eligible (internal inconsistency) | same | Coursera | unknown | 2026-11-18 | medium | program-terms |
| 5 | edX pays 5% to voucher/coupon/discount sites and 10% to other affiliates on verified certificates and pay-only courses; 60-day cookie; via Impact.com; Master's/Boot Camp promotion not allowed | https://www.edx.org/affiliate-program | edX | unknown (footer 2026) | 2026-11-18 | high | commission-model / program-terms |
| 6 | Udemy: Impact is the only network for new applicants; baseline 10% of valid sales; 7-day cookie | https://partnersupport.udemy.com/hc/en-us/articles/360049413973 (403; snippet only) | Udemy | 2026 (per snippet) | 2026-11-18 | medium | commission-model |
| 7 | ELSA runs a direct affiliate programme on Impact covering Pro/Premium 3- and 12-month plans; rate not published | https://blog.elsaspeak.com/en/empower-language-learners-elsas-affiliate-program | ELSA | 2023-08 | 2026-11-18 | medium (stale) | program-terms |
| 8 | ELSA CPS offer on Indoleads is open to Vietnam/Thailand/Indonesia GEOs: 30-day cookie, 45-day hold, no deeplinking, no XML/CSV feed | https://indoleads.com/blog/new-offer-launched-elsa-speak-affiliate-program/ | Indoleads | 2024-04 (modified 2025-06) | 2026-11-18 | medium | settlement / tracking |
| 9 | Gitiho CPS offer on Indoleads (Vietnam): 30-day cookie, 30-day hold, no promocodes, no deeplinking, no feeds | https://indoleads.com/?p=16360 | Indoleads | 2021-12 (modified 2025-08) | 2026-11-18 | medium | settlement / tracking |
| 10 | Unica.vn exposes affiliate API endpoints (getToken with username/password → affiliate ID and token; getCourseList; courses), used by a third-party plugin for daily catalogue import plus coupon-on-link | https://snd.wordpress.org/plugins/unica-woo-affiliate-1/ | WordPress.org (third-party plugin, v2.0.6) | 2025-02 (modified 2026-11) | 2026-11-18 | medium (indirect; not Unica docs) | api-capability |
| 11 | Hostinger VN affiliate: first purchase of a new customer only, no renewals or upgrades; up to 40% (hosting) / 60% (AI Builder 1-mo); 30-day cookie with newer-cookie overwrite; cancel within the 30-day guarantee voids commission; payable only after 45 days; min $100 PayPal / $500 bank with 3 conversions; brand bidding banned | https://www.hostinger.com/vn/affiliate/faqs | Hostinger | unknown | 2026-11-18 | high | commission-model / settlement |
| 12 | ACCESSTRADE app campaigns integrate with MMPs (Airbridge tracking links; postbacks of installs, sign-ups, in-app purchases) | https://www.airbridge.io/vi/blog/accesstrade-integration | Airbridge | 2025-08 (updated 2026-03) | 2026-11-18 | medium (vendor marketing) | tracking |
| 13 | ACCESSTRADE reconciles app metrics against third-party MMP tracking (AppsFlyer/Adjust/Firebase); reinstalls may go unrecorded | brandsvietnam AT article 329641 (snippet only) | ACCESSTRADE VN | unknown | 2026-11-18 | low | tracking / settlement |
| 14 | ACCESSTRADE used a CPR (cost per register) model for MB Bank; finance-app campaigns reportedly near 90% of publisher revenue | advertisingvietnam.com p18436 / p19175 (snippets) | Advertising Vietnam | unknown | 2026-11-18 | low | commission-model |
| 15 | VNPT airline-ticket campaign on ACCESSTRADE: 4.67% per successful order, 30-day cookie | brandsvietnam webinar 13-11-2026 (snippet) | ACCESSTRADE VN | 2026-11 | 2026-11-18 | low-medium | commission-model |
| 16 | LinkedIn Learning pays a fixed fee per free-trial signup plus % of purchases; Skillshare pays a fixed fee per trial (amounts conflict across aggregators) | aggregators (uppromote, affilimate; snippets) | aggregators | unknown | 2026-11-18 | low | commission-model |
| 17 | Kyna.vn/KynaBiz majority stake sold to Navigos Group (2019) | https://e27.co/dream-viet-education-sells-two-learning-units-to-hr-services-firm-navigos-group-in-vietnam-20191226/ | e27 | 2019-12 | 2026-11-18 | medium (stale) | program-terms |

## Glossary terms encountered

- **CPS**: cost per sale (percentage of the sale or a fixed amount per order).
- **CPL**: cost per lead (e.g., free-trial signup).
- **CPR**: cost per register (ACCESSTRADE's term for MB Bank: pays on registration, not account opening).
- **CPA**: cost per action (approved action).
- **CPI**: cost per install.
- **Hold period**: days before a conversion is approved for payout (Indoleads term).
- **Đối soát**: reconciliation of conversions between network and advertiser.
- **Last qualified click**: attribution rule (Coursera); "newer cookie overwrites older" (Hostinger).
- **Product merchandiser field**: an Impact-side asset Coursera mentions, updated daily.
- **MMP**: mobile measurement partner (AppsFlyer, Adjust, Airbridge, Firebase).
- **Postback**: server-to-server conversion notification.
- **Brand bidding**: PPC on the merchant's trademark terms; commonly banned.
- **Deeplinking (network flag)**: whether publishers may link to arbitrary landing pages.

## Leads worth chasing

1. **ACCESSTRADE VN campaign pages** (login-gated): check whether Unica, Hocmai, Gitiho, ELSA, Prep, Topica Native or Edumall run there, and get their commission tables, cashback-traffic permission and validation days. A publisher account is required.
2. **Unica's own affiliate programme terms** (unica.vn/affiliate or similar): rate, payout, and whether the API returns price/sale price.
3. **Impact programme T&Cs** for Coursera, Udemy, edX and ELSA: the incentive/cashback traffic clause (Impact contracts often classify "Loyalty/Rewards" partners separately), VN eligibility, subId1–3 parameters, and the Impact Partner API (actions/reports).
4. **Involve Asia directory entries** (render client-side): Udemy US 14%/7% plan rates; other VN education offers.
5. **Indoleads publisher dashboard**: the actual ELSA and Gitiho rates and traffic-source rules (cashback allowed?).
6. **Topica Native, Duolingo, Kyna English, Edumall**: not covered.
7. **Food delivery, ride-hailing, game top-up, insurance, real estate, auto** patterns (e.g., Grab, Be, Garena top-up, Bảo Việt or insurance CPL on ACCESSTRADE): not reached.
8. Udemy help-centre pages (403 to fetcher): confirm the 10% / 7-day figures directly.

## Looked for, could not find

- Commission rates for any Vietnamese e-learning merchant (Unica, Gitiho, ELSA VN, Hocmai, Prep, Kyna).
- Any public statement on cashback/incentive-traffic permission for any e-learning programme. edX's coupon-site tier is the closest, and it covers coupon sites, not cashback.
- Payout thresholds for the Coursera, edX, ELSA and Gitiho programmes.
- Sub-ID or postback documentation specific to any e-learning programme.
- App deeplink support for ELSA (Indoleads: none) or Duolingo (not searched).
- Edumall's current operating status.
- Hocmai and Prep affiliate programmes: none found. Prep's "cashback" is a tuition-refund promotion.
- ACCESSTRADE telecom/eSIM commission campaigns: only a 2024 MobiFone KV2 partnership announcement surfaced, with no terms.
- Banking CPA amounts and approval timelines on ACCESSTRADE (the Brandsvietnam webinar page returned 403).
- Any example of "validated-after-service-date" (P14).
