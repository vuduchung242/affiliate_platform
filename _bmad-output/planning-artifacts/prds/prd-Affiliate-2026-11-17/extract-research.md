---
title: 'Trích xuất định hướng PRD từ nghiên cứu kỹ thuật khả thi cashback affiliate VN'
source: '_bmad-output/planning-artifacts/research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md'
created: '2026-11-17'
note: 'Số trong ngoặc vuông [n] là số tham chiếu nguồn trong Phụ lục nguồn của research.md. R1–R12 là mã khuyến nghị trong research.md. Đây là trích xuất từ nghiên cứu, không phải tư vấn pháp lý.'
---

# Trích xuất nghiên cứu cho PRD: Nền tảng săn deal, so sánh giá & cashback affiliate đa sàn (VN)

**Kết luận tổng của nghiên cứu:** Có thể sang PRD, nhưng plan.md phải sửa ở 5 điểm (3 giả định sai/chưa chứng minh + 2 rủi ro pháp lý). Lõi kỹ thuật "dán link → hiển thị sản phẩm → sinh link affiliate có sub_id → đối soát đơn" khả thi với Shopee, Lazada, TikTok Shop qua API affiliate chính thức hoặc API mạng affiliate. Nghiên cứu ghi nhận 22 claim đã xác minh, 13 claim chưa xác minh; 13/25 claim D1–D4 (19/39 tính cả D5) có nguồn đã quá hạn → cần chạy Refresh trước **2026-12-01**.

---

## 1. Phán quyết theo từng giả định của plan.md

| # | Giả định trong plan.md | Phán quyết | Bằng chứng | Nguồn |
|---|---|---|---|---|
| A1 | Lõi "dán link → hoàn tiền" (sinh link affiliate có sub_id, đối soát đơn) khả thi | **Đứng vững** | Shopee Affiliate Open API (`generateShortLink` tối đa 5 subIds, `conversionReport`, `validatedReport`); AccessTrade `/v1/transactions` lọc theo `utm_*`, link nhận `sub1`–`sub4` | [1][25][28][30][56] |
| A2 | "So sánh giá đa sàn" lấy dữ liệu bằng cào web | **Thất bại** (Shopee) / **Một phần** (Lazada, Tiki) | Shopee `search_items`/`pdp/get_pc` trả 403 mã `90309999` ngay request đầu; header mã hóa, captcha, fingerprinting, chặn IP datacenter. Lazada JSON trả giá 1 lần nhưng bị captcha x5sec khi gọi nhiều (chưa xác minh) và điều khoản Sponsored Services cấm cào. Tiki API không chính thức trả dữ liệu ở lưu lượng thấp. Product matching giữa các sàn **chưa được nghiên cứu** | [3][4][6][7][8][10][11][54][55] |
| A3 | "Săn deal" / trang flash sale | **Thất bại** (đường chính thống) / chỉ best-effort | Không có API flash sale chính thức (Shopee Open API, AccessTrade `offers_informations` chỉ cấp chiến dịch/coupon). Endpoint `flash_sale_get_items` trả dữ liệu không cần đăng nhập tại thời điểm thử; tầng SEO/SSR theo Apify — không chính thức, dễ gãy | [1][5][9][14] |
| A4 | Số tiền hoàn hấp dẫn, "Deal chồng Deal" | **Thất bại** | Hoa hồng tính trên giá trị thuần (sau voucher, phí ship); trần/đơn: Shopee ~30.000đ (chưa xác minh), Lazada 30.000–60.000đ; Lazada gốc 3–6%. Chia 70% cho user → đơn 30 triệu chỉ hoàn ~21.000đ, sau 2–4 tháng, trước thuế 5% | [17][18][29][42][51] |
| A5 | Sàn cho phép mô hình cashback | **Chưa chứng minh** (một phần) | Lazada Điều 50 (bản 24/04/2023): chỉ được quảng bá cashback đã được *duyệt rõ ràng*. Shopee: không trích đoạn nào cho phép/cấm; loại người mua bot/"không chân thật"; được thu hồi hoa hồng (bản 2023). AccessTrade: FAQ không nhắc cashback, không khuyến khích tự mua. Ecomobi LinkShare: không nói về cashback. Thực tế MoMo, hoantienapp, tikke vẫn hoạt động công khai 2026 | [16][19][20][21][22][23][24][51][52] |
| A6 | Đối soát theo sub_id realtime/webhook | **Một phần** | Shopee không có webhook → chỉ polling. AccessTrade có postback (thử lại 3 lần) nhưng trang mô tả là global, chưa xác nhận VN; giới hạn 10 req/phút. Involve Asia có postback `{aff_sub}`–`{aff_sub5}`. Giới hạn độ dài/ký tự sub_id Shopee chưa rõ | [1][25][26][27][28] |
| A7 | Smart Deeplink mở thẳng app (`shopee://`, `lazada://`) giữ attribution | **Chưa có bằng chứng** (nghiêng về thất bại) | Shopee chỉ trả hoa hồng cho link do hệ thống affiliate sinh; Shopee dùng hạ tầng deep link riêng. Phải đi qua short link affiliate + Universal Link/App Link | [46][53] |
| A8 | Ví hoàn tiền rút được tiền | **Rủi ro pháp lý** (một phần) | NĐ 52/2024: ví điện tử (nạp, rút, thanh toán) cần giấy phép NHNN, vốn tối thiểu 50 tỷ. Áp lên số dư cashback là suy luận (chưa xác minh) | [37] |
| A9 | Thưởng giới thiệu "% trọn đời" | **Rủi ro pháp lý** (nghiêng về thất bại) | NĐ 40/2018 (sửa bởi NĐ 18/2023): hưởng lợi từ kết quả người khác là yếu tố đa cấp; BCT cảnh báo app hoàn tiền dấu hiệu đa cấp (2020). Việc xếp thưởng 1 cấp vào nhóm này là suy luận | [38][39][47] |
| A10 | Huy hiệu "RẺ NHẤT TẠI…" | **Thất bại** | Dùng từ "nhất"/"rẻ nhất" cần tài liệu chứng minh hợp pháp, ghi tên/số hiệu/ngày (Luật Quảng cáo Đ.8 k.11, TT 12/2026) | [41] |
| A11 | Social Publisher đăng tự động đa kênh, dựng slideshow phủ chữ giá | **Một phần** | Facebook Page đăng qua Graph API được. Instagram đăng được nhưng link caption không bấm được. TikTok bắt buộc người xác nhận từng bài, cấm app chèn thương hiệu/watermark (nhiều khả năng cả link/chữ quảng bá). Lazada cấm chỉnh sửa tài liệu quảng bá. Mỗi bài phải gắn nhãn quảng cáo | [16][59][60][61][62][64][65][71] |
| A12 | Đa sàn gồm cả Tiki | **Một phần** | Không có API affiliate/datafeed Tiki được xác nhận; không tìm thấy điều khoản/tỉ lệ hoa hồng Tiki 2025–2026; chỉ có API không chính thức | [3] |

---

## 2. Dữ kiện theo từng sàn

### 2.1 Shopee
- **Truy cập dữ liệu (chính thống):** Shopee Affiliate Open API, GraphQL tại `open-api.affiliate.shopee.vn`. Affiliate không cần là người bán. Query `productOfferV2` tìm theo từ khóa, `shopId`, `itemId`; trả tên, ảnh, giá min/max, % giảm, lượng bán, tỉ lệ hoa hồng, tên shop, `offerLink`. Tối đa ~50 kết quả/lần tìm [1][2]. Tài liệu chính thức sau đăng nhập; thông tin từ 2 nguồn bên thứ ba thống nhất (độ tin cậy trung bình). Schema [1] bản 2024-11 → **lỗi thời**.
- **Quyền truy cập:** cấp theo tài khoản; có thể bị từ chối, đóng băng, blacklist (mã lỗi 10031/10033/10034/10035) [1].
- **Flash sale:** không có field/query flash sale trong Open API [1][14]. Endpoint không chính thức `api/v4/flash_sale/flash_sale_get_items` trả itemid, shopid, % giảm, giá gốc khi không đăng nhập (thời điểm thử) [5]; Apify xác nhận lấy được qua tầng SEO/SSR [9].
- **Cào web / chống bot:** `search_items`, `pdp/get_pc` → 403 mã `90309999` ngay request đầu [4][7]; header mã hóa `x-sap-sec`/`af-ac-enc-dat` [54]; bắt buộc đăng nhập + captcha + fingerprinting [8]; chặn IP datacenter [55]. **Không khả thi.**
- **Affiliate program:** có (Shopee Affiliate / PPP). Chỉ link do hệ thống affiliate sinh mới được tính [53].
- **Hoa hồng:** tính trên "Giá Trị Mua Thuần Hoàn Tất" [51]; trần ~30.000đ/đơn theo blog GHN 10/2025 (**chưa xác minh**, lỗi thời) [18]. Bảng tỉ lệ theo ngành chưa có.
- **Cashback trong T&C:** không đọc được toàn văn (503 với fetch, trang chặn với trình duyệt thật) [24]. Không có trích đoạn nhắc cashback. Loại người mua bot/"không chân thật" [24][51]; "Hành Vi Bị Cấm" (danh sách đầy đủ chưa đọc được) [24]; quyền bù trừ/thu hồi hoa hồng đã trả (bản 18/08/2023) [52].
- **Tracking sub_id:** mutation `generateShortLink` nhận tối đa 5 `subIds`; `conversionReport` trả sub_id trong `utmContent`, `orderStatus` (UNPAID/PENDING/COMPLETED/CANCELLED), `fraudStatus`, hoa hồng (`itemTotalCommission`); mỗi dòng = đơn + sản phẩm [1][30]. `validatedReport` = các dòng đã duyệt để trả [1][28]. Giới hạn độ dài/ký tự sub_id chưa rõ → mã hóa `user_id` thành chuỗi ngắn chữ-số.
- **Postback/webhook:** **không có** → chỉ polling [1][28].
- **Cookie:** 7 ngày cho cả app và web (trích đoạn điều khoản 12/2025) [24]; GHN cũng nhắc "đặt hàng trong 7 ngày" [18].
- **Thời gian đối soát:** lịch trả hàng tháng chỉ có nguồn blog. Qua AccessTrade: 2–4 tháng [29].
- **Short link:** `shp.ee`; với Shopee TH, short link chuyển qua `an_redir?origin_link=<URL đích>`, URL sản phẩm kết thúc `-i.<shopid>.<itemid>` [45] (chưa xác minh cho VN; chưa rõ 30x hay JS).
- **Instagram:** từ 07/2026 Shopee và Meta mở công cụ affiliate trên Instagram tại VN (Reels, Feed) [76] (một nguồn).

### 2.2 Lazada
- **API affiliate gốc:** chưa tìm thấy.
- **Qua AccessTrade:** datafeed Lazada (giá, giá KM, link affiliate) nhưng **không có tham số từ khóa** → chỉ index sẵn, không search trực tiếp [13].
- **Cào web:** `www.lazada.vn/catalog/?ajax=true&q=...` trả giá với 1 request [6]; gọi nhiều → captcha x5sec, cần IP dân dụng trong nước [10] (**chưa xác minh, nguồn 2024 lỗi thời**). Điều khoản Sponsored Services Lazada VN (hiệu lực 08/2026) cấm cào tự động khi chưa được phép [11] (điều khoản cho nhà quảng cáo, không phải người mua).
- **Hoa hồng:** gốc 3–6%, trần 30.000–60.000đ/đơn; không tính đơn livestream và hàng Choice/Retail (bản 03/2025, lỗi thời) [17].
- **Cashback trong T&C:** Điều 50 (bản 24/04/2023): *chỉ được quảng bá voucher, cashback hoặc ưu đãi khác mà Lazada đã duyệt rõ ràng* [16]. Chưa xác nhận còn hiện hành.
- **Điều khoản khác:** quyền chargeback với giao dịch "bất thường"; cấm sub-affiliate khi chưa có chấp thuận bằng văn bản; khoản 13 chỉ cấp quyền sử dụng giới hạn, **cấm chỉnh sửa tài liệu quảng bá**; khoản 14 yêu cầu **Fan Page, không dùng trang cá nhân**; khoản 48 **cấm pop-up** [16].
- **Tracking/đối soát:** qua AccessTrade (sub1–sub4, `/v1/transactions`); đối soát 2–4 tháng [29].
- **Short link:** `s.lazada.vn` — cơ chế chuyển hướng chưa rõ.

### 2.3 TikTok Shop
- **API chính thức:** TikTok Shop Affiliate API (tìm sản phẩm, sinh link, tra đơn) nhưng **không nguồn nào xác nhận mở cho VN** [15].
- **Qua AccessTrade VN:** endpoint `tiktokshop_product_feeds` hỗ trợ tìm theo từ khóa, trả giá gốc, giá bán, hoa hồng; có API tạo link [12] (nguồn 2025-07, lỗi thời).
- **Qua Ecomobi "LinkShare / Non-account":** website tham gia không cần tài khoản TikTok; hoa hồng 5–20% tùy sản phẩm; cấm bán lại, spam, cookie dropping; không nói về cashback [20].
- **Affiliate program:** mặc định dành cho creator (nguồn thứ cấp, độ tin cậy thấp) [57].
- **Thời gian xác nhận hoa hồng:** ~21–30 ngày sau đơn, gồm giao hàng + 14 ngày đổi trả (nguồn thứ cấp, thấp) [31].
- **Short link:** `vt.tiktok.com` — Metric.vn phải mở bằng trình duyệt mới lấy được link gốc [50].
- **Gắn link trong video:** TikTok Shop gắn sản phẩm trực tiếp vào video qua giỏ hàng [78] (độ tin cậy thấp).

### 2.4 Tiki
- **API affiliate / datafeed:** không xác nhận được.
- **API không chính thức:** `tiki.vn/api/v2/products` trả sản phẩm và giá khi không xác thực, lưu lượng thấp [3] (rất dễ gãy).
- **Hoa hồng/điều khoản:** không tìm thấy cho 2025–2026; kênh tham gia (AccessTrade? CityAds?) chưa rõ.
- **Đối soát qua AccessTrade:** chiến dịch Tiki 2–4 tháng [29]. Short link `ti.ki` chưa rõ cơ chế.

### 2.5 Bảng tổng hợp

| Hạng mục | Shopee | Lazada | TikTok Shop | Tiki |
|---|---|---|---|---|
| Đường dữ liệu chính | Affiliate Open API (GraphQL) | AccessTrade datafeed (không search) / web JSON | AccessTrade `tiktokshop_product_feeds` / Ecomobi | API không chính thức |
| Cào web | Không khả thi (403 `90309999`) | Được 1 lần, chặn khi nhiều; T&C cấm | — | Được, lưu lượng thấp |
| Flash sale chính thức | Không | Không | Không | Không |
| Hoa hồng | Trên giá trị thuần; trần ~30k/đơn (CXM) | 3–6%, trần 30–60k/đơn | 5–20% (Ecomobi) | Chưa rõ |
| Cashback trong T&C | Không đề cập | Cần duyệt rõ ràng (Đ.50) | Không đề cập | Chưa rõ |
| Sub_id | 5 subIds | sub1–sub4 (AccessTrade) | sub1–sub4 (AccessTrade) | sub1–sub4 (AccessTrade, nếu có chiến dịch) |
| Webhook/postback | Không (polling) | AccessTrade postback (CXM cho VN) | AccessTrade postback (CXM) | — |
| Cookie | 7 ngày | Chưa rõ | Chưa rõ | Chưa rõ |
| Đối soát | Hàng tháng (blog); 2–4 tháng qua AT | 2–4 tháng | ~21–30 ngày | 2–4 tháng |

(CXM = chưa xác minh)

---

## 3. Hệ thống / đối tác bên ngoài

| Đối tác | Cung cấp | Ràng buộc | Nguồn |
|---|---|---|---|
| **Shopee Affiliate Open API** | GraphQL `productOfferV2` (search, ~50 kết quả), `generateShortLink` (5 subIds), `conversionReport`, `validatedReport` | Cấp theo tài khoản, có thể bị từ chối/đóng băng/blacklist (10031/10033/10034/10035); không flash sale; không webhook; tài liệu sau đăng nhập; giới hạn sub_id chưa rõ | [1][2][28][30] |
| **AccessTrade VN** | Gom 3/4 sàn (Lazada, TikTok Shop, Tiki) vào 1 API: datafeed Lazada, `tiktokshop_product_feeds` (search keyword), API tạo link (sub1–sub4), `/v1/transactions` (status 0 chờ/1 duyệt/2 hủy, lọc `utm_*`, `update_time` để sync tăng dần), postback (thử lại 3 lần) | **10 request/phút**; đối soát 2–4 tháng (policy) vs 2–3 tháng (FAQ); chỉ trả khoản "được duyệt", **tối thiểu 200.000đ**, trả **ngày 18 và 25** hàng tháng; không khuyến khích tự mua; cấm mua hộ, mua để bán lại, gian lận; mỗi chiến dịch có "lý do hủy" riêng; điều khoản chiến dịch chỉ xem khi đăng nhập; `offers_informations` chỉ cấp chiến dịch/coupon; tài liệu 2021–2022 (lỗi thời) | [12][13][14][19][25][26][29][56] |
| **Involve Asia** | Postback với `{aff_sub}`–`{aff_sub5}` | Chưa đánh giá độ phủ sàn VN | [27] |
| **Ecomobi** | TikTok "LinkShare / Non-account" cho website, 5–20% hoa hồng | Cấm bán lại, spam, cookie dropping; không đề cập cashback | [20][31] |
| **TikTok Shop Affiliate API** | Tìm sản phẩm, sinh link, tra đơn | Không xác nhận mở cho VN | [15] |
| **TikTok Content Posting API** | Direct Post video + bài ảnh; cờ nhãn quảng bá, `is_aigc` | App chưa audit: chỉ `SELF_ONLY`, tối đa 5 user/24h; ~15 bài/creator/ngày; 6 req/phút/token; ảnh phải từ domain đã xác minh; bắt buộc preview + chọn visibility (không default) + đồng ý từng bài; cấm chèn thương hiệu/logo/watermark; chưa rõ mở cho tài khoản VN | [63][64][65] |
| **Meta Graph API (Facebook Pages)** | v27.0 (04/11/2026): bài link, bài ảnh, đặt lịch 10 phút–30 ngày | Quyền `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_read_user_engagement` (+`publish_video`); Standard Access cho người có vai trò trong app không cần App Review (suy ra không cần review khi chỉ đăng Page của chính chủ — CXM); Meta cấm tự động tần suất rất cao, link gây hiểu lầm, chuyển hướng ngầm; giảm phân phối nội dung không nguyên bản | [58][59][60][68][69] |
| **Instagram Content Publishing** | Ảnh JPEG, carousel ≤20, Reels, Story | Tài khoản Business/Creator; 50–100 bài/24h (tính 50); link caption không bấm được | [61][62] |
| **Shopee × Meta affiliate trên Instagram** | Nhận hoa hồng qua Reels/Feed (VN, từ 07/2026) | Một nguồn | [76] |
| **Apify / ScrapeOps (vendor cào)** | Actor cào Shopee, flash sale Shopee VN (xtracto), Lazada | Xác nhận chống bot Shopee (90309999, cần đăng nhập, chặn datacenter IP); Lazada cần proxy dân dụng | [7][8][9][10][54][55] |
| **Proxy dân dụng VN** | Cần cho cào Lazada ở quy mô | Chưa xác minh; vi phạm T&C Sponsored Services | [10][11] |
| **MoMo / đơn vị chi hộ (payment rails)** | Kênh chi tiền hoàn ưu tiên, giảm việc tự lưu số TK ngân hàng | Hướng "chi hộ" là suy luận; MoMo cũng là đối thủ | [21][40] |
| **Metric.vn** | Tham chiếu cách resolve `vt.tiktok.com` (phải mở trình duyệt) | — | [50] |

---

## 4. Ràng buộc pháp lý / tuân thủ tại Việt Nam → yêu cầu

| Văn bản | Nội dung | Nghĩa vụ → yêu cầu PRD | Nguồn |
|---|---|---|---|
| **Luật TMĐT 122/2025/QH15** (hiệu lực 01/07/2026) + **NĐ 248/2026** hướng dẫn | Đ.3 định nghĩa "người tiếp thị liên kết" và "đơn vị cung cấp dịch vụ tiếp thị liên kết" | Xác định vai trò pháp lý của nền tảng | [32][33][36] |
| Luật 122/2025 **Điều 26** | Người tiếp thị liên kết phải cung cấp thông tin định danh, gỡ link vi phạm, từ chối quảng bá đa cấp không phép | Yêu cầu: hồ sơ định danh chủ thể; cơ chế gỡ link/sản phẩm theo yêu cầu (takedown); chặn quảng bá đa cấp không phép | [35] |
| Luật 122/2025 **Điều 14** | Nền tảng bán trực tiếp: thông báo; nền tảng trung gian và "tích hợp": phải là pháp nhân, phải đăng ký | Điều kiện tiên quyết: lập pháp nhân/hộ kinh doanh (R9); phân loại web hoàn tiền/so sánh giá **chưa có kết luận** — rủi ro bị xếp "tích hợp" (CXM) | [34] |
| **NĐ 52/2024** (thanh toán không dùng tiền mặt) | Ví điện tử (nạp, rút, thanh toán) chỉ do ngân hàng/tổ chức trung gian được NHNN cấp phép, vốn ≥50 tỷ | Ví = "sổ ghi nhận khuyến mãi": không nạp, không chuyển P2P, chỉ ghi số dư sau khi sàn duyệt; hỏi luật sư trước khi chi tiền thật (R6). Áp dụng là suy luận | [37] |
| **NĐ 40/2018** (sửa bởi **NĐ 18/2023**) đa cấp; cảnh báo BCT 2020 | Đa cấp = mạng nhiều cấp, hưởng lợi từ kết quả người khác. Dấu hiệu BCT nêu: hoa hồng theo tầng, phí nâng cấp tài khoản, hoàn 80–100% bằng điểm | Referral chỉ 1 cấp, có thời hạn, không thu phí, không điểm/token; bỏ "% trọn đời" hoặc luật sư rà soát (R7) | [38][39][47] |
| **Luật BVDLCN 91/2025** + **NĐ 356/2025** (hiệu lực 01/01/2026) | Số tài khoản ngân hàng = **dữ liệu nhạy cảm**. DN nhỏ/startup miễn DPIA và DPO, nhưng **mất miễn trừ** nếu trực tiếp xử lý dữ liệu nhạy cảm (một nguồn) | Tránh tự lưu STK ngân hàng: chi qua MoMo/chi hộ; nếu lưu → cần DPIA, DPO, mã hóa, đồng ý xử lý dữ liệu | [40] |
| **Luật Quảng cáo** Đ.8 k.11 + **TT 12/2026** | Dùng "nhất", "rẻ nhất" cần tài liệu chứng minh hợp pháp, ghi tên/số hiệu/ngày trong quảng cáo | Bỏ "RẺ NHẤT"; dùng "Giá thấp nhất trong các kết quả tìm thấy lúc HH:MM" (R8); thận trọng gắn nhãn "sale ảo" cho shop cụ thể (chưa có nguồn về rủi ro, có thể vướng Luật Cạnh tranh/BLDS) | [41] |
| **Luật Quảng cáo sửa đổi 75/2025** (hiệu lực 01/01/2026) | Đ.23: nội dung quảng cáo/tài trợ trên MXH phải có dấu hiệu phân biệt (không quy định hashtag cụ thể). Đ.15a: người chuyển tải QC chịu trách nhiệm nội dung; người có ảnh hưởng phải kiểm tra giấy tờ sản phẩm và không QC sản phẩm chưa dùng | Mỗi bài social gắn nhãn quảng cáo + "có link tiếp thị liên kết" (R12); chưa rõ Page affiliate có là "người có ảnh hưởng" không | [71] |
| **NĐ 342/2025** (hiệu lực 15/02/2026) | Quy định riêng cho mỹ phẩm, thực phẩm bảo vệ sức khỏe, thiết bị y tế, thuốc...; TPBVSK phải có câu "Thực phẩm này không phải là thuốc…", khớp nội dung đã xác nhận; từ 01/07/2026 xác nhận chuyển về UBND tỉnh, giấy xác nhận do chủ sản phẩm giữ | Bản đầu loại các ngành hàng này khỏi Social Publisher (R12) | [72][73] |
| **Luật Trí tuệ nhân tạo 134/2025** (hiệu lực 01/03/2026) + **NĐ 142/2026 Điều 18** (hiệu lực 01/05/2026) | Dùng AI cho mục đích thương mại phải thông báo nội dung AI nếu có thể gây nhầm lẫn; nhãn có thể đặt trong caption | Caption AI → gắn nhãn AI; dùng cờ `is_aigc` trên TikTok; tránh ảnh sản phẩm do AI tạo/chỉnh | [65][74][75] |
| **Thuế TNCN – CV 7403/CT-TMĐT** | Thu nhập affiliate = thu nhập kinh doanh, TNCN 5% | Đưa thuế 5% vào mô hình tài chính (R10) | [42] |
| **NĐ 141/2026** | Cá nhân/hộ kinh doanh doanh thu ≤1 tỷ/năm miễn GTGT và TNCN | Lựa chọn hình thức pháp lý ban đầu | [43][49] |
| **NĐ 117/2025** | Sàn có chức năng thanh toán khấu trừ thuế thay người bán | Tham khảo nghĩa vụ khấu trừ | [48] |
| **NĐ 253/2026** (một nguồn khác ghi NĐ 252/2026 — CXM) | Ngưỡng khấu trừ 10% khi chi trả cho cá nhân nâng lên 5 triệu đồng/lần | Có thể ảnh hưởng chi tiền hoàn; **chưa rõ** chi cashback có phát sinh nghĩa vụ khấu trừ | [44] |
| **Bản quyền ảnh** | Ảnh sản phẩm có thể được bảo hộ như tác phẩm nhiếp ảnh (nguồn yếu) | Dùng ảnh gốc, không chỉnh sửa; kiểm tra quyền dùng ảnh theo T&C affiliate | [16][77] |

---

## 5. Đối thủ và cách vận hành

| Đối thủ | Cách vận hành | Nguồn |
|---|---|---|
| **MoMo "Hoàn Tiền Mua Sắm"** (2026) | Quảng cáo hoàn Shopee tới 30%, Lazada tới 35,64%, có TikTok Shop. Mức này cao hơn hẳn hoa hồng gốc → nhiều khả năng thỏa thuận riêng hoặc trợ giá (suy luận, CXM). Có lợi thế ví sẵn có | [21] |
| **hoantienapp** | Web/app hoàn tiền độc lập; thời gian đối soát 30–75 ngày | [22] |
| **tikke** | Tiền hoàn là phần chia từ hoa hồng; mất nếu đơn hủy hoặc trả hàng | [23] |
| App hoàn tiền kiểu đa cấp (2020) | Bị BCT cảnh báo: hoa hồng theo tầng, phí nâng cấp tài khoản, hoàn 80–100% bằng điểm | [38][47] |

Hàm ý: mô hình cashback đang chạy công khai năm 2026 dù T&C sàn không cho phép tường minh; dữ liệu đối thủ [21] đến hạn kiểm tra lại 2026-12-01.

---

## 6. Rủi ro, giảm thiểu và điều chỉnh phạm vi MVP

### 6.1 Rủi ro và giảm thiểu

| Rủi ro | Mức | Giảm thiểu | Mã KN | Nguồn |
|---|---|---|---|---|
| Sàn không cho phép cashback / thu hồi hoa hồng / blacklist tài khoản API | Cao | Trước khi code: đăng ký Shopee Affiliate Open API, AccessTrade, Ecomobi; hỏi bằng văn bản từng chương trình về cashback; xin văn bản duyệt cashback Lazada | R3 | [1][16][19][24][52] |
| Số tiền hoàn quá nhỏ, chậm → thông điệp sản phẩm không hấp dẫn | Cao | Tính lại mô hình tài chính: trần/đơn, giá trị thuần, thuế 5%, tỉ lệ hủy/trả; tập trung ngành hoa hồng cao, đơn giá vừa (thời trang, mỹ phẩm); hàng công nghệ đắt khoản hoàn gần như không đáng kể | R10 | [17][18][42][51] |
| Cào Shopee bị chặn; flash sale endpoint gãy | Cao | Mọi dữ liệu Shopee qua API affiliate; flash sale = best-effort, có thể ngừng bất cứ lúc nào | R2 | [4][5][7][9] |
| Mất attribution khi deeplink | Trung bình | Không dùng custom scheme; dùng short link affiliate để Universal Link/App Link tự mở app; thử đơn nhỏ trên Safari, Chrome, Zalo, Facebook, kiểm `utmContent` | R4 | [46][53] |
| Số dư bị ghi nhận rồi bị hủy/thu hồi | Cao | Polling `conversionReport`/`validatedReport` và `/v1/transactions` (+postback nếu có); chỉ ghi "khả dụng" khi sàn duyệt (`validatedReport` hoặc AccessTrade status=1); "chờ duyệt" hiển thị dự kiến 1–4 tháng | R5 | [1][25][29][31] |
| Ví bị coi là ví điện tử | Trung bình | Ví tối giản: không nạp, không P2P; chi qua MoMo/chi hộ; hỏi luật sư NĐ 52/2024 trước khi chi tiền thật | R6 | [37] |
| Referral bị coi là đa cấp | Trung bình | Chỉ 1 cấp, có thời hạn, không phí, không điểm/token; bỏ "% trọn đời" | R7 | [38][39] |
| Vi phạm quảng cáo "rẻ nhất" | Cao | Bỏ chữ "RẺ NHẤT", dùng mô tả có mốc thời gian | R8 | [41] |
| Không có pháp nhân / chưa đăng ký nền tảng / thuế | Trung bình | Đăng ký hộ kinh doanh hoặc công ty trước khi chi tiền thật | R9 | [34][35][42][43] |
| Social Publisher vi phạm chính sách TikTok/Meta/Lazada, luật QC | Trung bình | "Trợ lý soạn bài": soạn nháp, người duyệt rồi đăng; bản đầu chỉ Facebook Fan Page; Instagram ưu tiên công cụ affiliate Shopee; TikTok để sau | R11 | [59][60][61][64][65][76] |
| Nội dung bài đăng vi phạm (nhãn QC, nhãn AI, ngành hàng đặc biệt, chỉnh sửa ảnh) | Trung bình | Bắt buộc nhãn QC + "có link tiếp thị liên kết" + nhãn AI; ảnh gốc không chỉnh, không phủ chữ; loại mỹ phẩm, TPCN, thiết bị y tế, thuốc; giới hạn tần suất đăng | R12 | [16][64][68][71][72][75] |
| Phụ thuộc mạng affiliate (AccessTrade) | Trung bình | Chấp nhận phụ thuộc đổi lấy 1 API đối soát cho 3/4 sàn; theo dõi điều khoản từng chiến dịch (chỉ xem khi đăng nhập); cân nhắc Involve Asia/Ecomobi làm phương án dự phòng | — | [19][27] |
| Nguồn lỗi thời (19/39 claim) | Trung bình | Kiểm tra lại khi có tài khoản affiliate; chạy Refresh trước 2026-12-01 | — | Bản đồ staleness |
| Chất lượng so sánh giá không đồng đều; product matching chưa nghiên cứu | Cao (cho Trụ cột 3) | Hoãn Trụ cột 3; chạy thêm Deep Recon technical riêng cho product matching | R1 | — |

### 6.2 Điều chỉnh phạm vi MVP

**Giữ trong MVP (Trụ cột 1 — dán link → hoàn tiền) [R1]:**
- Shopee qua Affiliate Open API; Lazada và TikTok Shop qua AccessTrade.
- Resolve link dán vào → hiển thị sản phẩm → sinh link affiliate có sub_id (user_id mã hóa ngắn, chữ-số).
- Đối soát bằng polling; trạng thái chờ duyệt / khả dụng / hủy; chỉ khả dụng khi sàn duyệt.
- Ví dạng sổ ghi nhận, không nạp, không P2P; chi qua MoMo/chi hộ.
- Copy UX: bỏ "RẺ NHẤT"; hiển thị thời gian chờ 1–4 tháng; giải thích trần hoa hồng và mất hoàn tiền khi hủy/trả.
- Deeplink = short link affiliate (không custom scheme).

**Hoãn sang giai đoạn sau:**
- So sánh giá đa sàn (Trụ cột 3) — chờ nghiên cứu product matching; dữ liệu không đồng đều.
- Trang flash sale / săn deal — chỉ best-effort nếu làm.
- Tiki — chưa có kênh affiliate xác nhận.
- Social Publisher (Giai đoạn 2) — chỉ "trợ lý soạn bài", Facebook Page trước; TikTok sau khi xác minh luồng nháp/audit.
- Referral (Giai đoạn sau) — chỉ 1 cấp, có thời hạn.

**Bỏ:**
- Cào dữ liệu Shopee.
- Huy hiệu "RẺ NHẤT TẠI…".
- Thưởng giới thiệu "% trọn đời" (trừ khi luật sư duyệt).
- Mở app bằng custom scheme `shopee://`/`lazada://`.
- Đăng tự động hoàn toàn; slideshow phủ chữ tên/giá lên ảnh người bán.
- Ngành mỹ phẩm, TPCN, thiết bị y tế, thuốc trong Social Publisher bản đầu.

**Điều kiện tiên quyết trước khi chi tiền thật:** pháp nhân/hộ kinh doanh (R9), ý kiến luật sư về ví (R6), văn bản xác nhận cashback từ các chương trình (R3).

---

## 7. Câu hỏi mở / claim chưa xác minh

### 7.1 Câu hỏi chặn PRD (3 câu đầu)
1. **Điều khoản Shopee VN về cashback** — cần đăng nhập tài khoản affiliate đọc toàn văn hoặc hỏi Shopee Affiliate support bằng văn bản.
2. **Chi tiền hoàn: thuế và ví** — có phải khấu trừ thuế không (ngưỡng 5 triệu/lần NĐ 253/2026?), có bị coi là ví điện tử (NĐ 52/2024) không — cần luật sư/kế toán.
3. **Phân loại web hoàn tiền theo Luật 122/2025 và NĐ 248/2026** — đọc toàn văn NĐ 248 hoặc hỏi luật sư / Cục TMĐT (Bộ Công Thương).

### 7.2 Câu hỏi trả lời song song với thiết kế
4. Trần hoa hồng Shopee hiện hành và bảng tỉ lệ theo ngành (xem dashboard).
5. Hoa hồng affiliate Tiki 2026 và kênh tham gia (AccessTrade, CityAds?).
6. Deeplink có giữ attribution không (custom scheme vs universal link, webview Zalo/FB) — thử đơn thật, kiểm `utmContent`.
7. Short link (`shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`) chuyển hướng 30x hay JS — chạy `curl -IL`.
8. Page affiliate có là "người có ảnh hưởng" theo Luật Quảng cáo 75/2025 không (ngưỡng follower, nghĩa vụ "đã dùng sản phẩm") — đọc Đ.15a, NĐ 342/2025.
9. TikTok Content Posting API có mở cho tài khoản VN không; luồng nháp `video.upload` có tránh audit không.
10. Danh sách "Hành Vi Bị Cấm" của Shopee affiliate và quyền dùng ảnh sản phẩm.
11. Product matching giữa các sàn — chưa nghiên cứu.
12. Rủi ro pháp lý khi nêu tên shop "sale ảo" (Luật Cạnh tranh, BLDS) — chưa có nguồn.

### 7.3 Claim chưa xác minh / độ tin cậy thấp được nghiên cứu đánh dấu
- Trần Shopee 30.000đ/đơn (chỉ blog GHN) [18].
- Lazada Điều 50 còn hiệu lực hay không [16].
- Captcha x5sec và yêu cầu proxy dân dụng của Lazada [10].
- Postback AccessTrade áp dụng cho VN [26]; link AccessTrade nhận sub1–sub4 (độ tin cậy trung bình) [56].
- Mâu thuẫn chu kỳ đối soát AccessTrade: 2–4 tháng [29] vs 2–3 tháng [19].
- TikTok xác nhận hoa hồng 21–30 ngày [31]; TikTok affiliate mặc định cho creator [57].
- MoMo 30–35% đến từ thỏa thuận riêng/trợ giá (suy luận) [21].
- Áp NĐ 52/2024 cho số dư cashback (suy luận) [37]; hướng "chi hộ" (suy luận).
- Thưởng giới thiệu 1 cấp có bị xếp đa cấp không (suy luận) [39].
- Mất miễn trừ DPIA/DPO khi xử lý STK ngân hàng (một nguồn) [40].
- Số hiệu NĐ 253/2026 vs NĐ 252/2026 về khấu trừ [44].
- Web hoàn tiền bị xếp nền tảng "tích hợp" [34].
- Facebook Page chính chủ không cần App Review [60].
- TikTok cấm cả link/chữ quảng bá do app chèn (độ tin cậy trung bình) [64]; nhắc tên Shopee/Lazada trên TikTok bị giảm hiển thị [67]; TikTok chỉ hợp sản phẩm TikTok Shop gắn giỏ hàng [78].
- Link caption Instagram không bấm được (nguồn bên thứ ba) [62]; công cụ affiliate Shopee trên Instagram (một nguồn) [76].
- Page affiliate là "người có ảnh hưởng" (suy luận) [71]; cần nhãn AI cho caption AI (độ tin cậy trung bình) [75].
- Cơ chế short link `an_redir` (Shopee TH) áp cho VN [45]; `vt.tiktok.com` cần trình duyệt [50].
- Bản quyền ảnh sản phẩm (nguồn yếu) [77].

### 7.4 Nguồn lỗi thời cần kiểm tra lại (theo bản đồ staleness)
- Lỗi thời: [1] schema Shopee Open API (2024-11); [12][20] TikTok qua AccessTrade/Ecomobi; [16] Lazada Điều 50 (2023-04); [17][18] trần hoa hồng; [25][29] AccessTrade API và chu kỳ đối soát (2021–2022); [37] NĐ 52/2024 áp cho ví hoàn tiền; [10] captcha Lazada; [62][67] link Instagram/TikTok nhắc sàn khác; [71] Luật Quảng cáo 75/2025 (nguồn tóm tắt, cần đọc toàn văn).
- Sắp đến hạn 2026-12-01: [21] đối thủ; [24] điều khoản Shopee; [32][34] Luật 122/2025 và phân loại.
- Còn mới: [4] (kiểm lại 2027-02-01); [3][5] (2027-05-01, dễ gãy); [59][60][61] (2027-05-01); [64][65] (2027-02-01); [72][75] (2027-05-01).
