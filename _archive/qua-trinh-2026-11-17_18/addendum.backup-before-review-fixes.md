---
title: Addendum — Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
created: 2026-11-17
updated: 2026-11-18
---

# Addendum cho PRD

Tài liệu này giữ những chi tiết có giá trị cho các bước sau (kiến trúc, thiết kế giải pháp) nhưng không thuộc phần năng lực của [prd.md](prd.md). Các số `[n]` trỏ tới phụ lục nguồn trong research.md.

## A. Ngăn xếp công nghệ đề xuất trong plan.md

Đây là đầu vào cho `bmad-architecture`, chưa phải quyết định cuối.

**Giao diện cho Thành viên**
- React 18/19 dạng SPA, build bằng Vite.
- Ưu tiên giao diện di động, có chế độ sáng và tối.
- PWA với `manifest.json` và Service Worker.
- Có thể đóng gói thành app Android hoặc iOS bằng Capacitor sau này.

**Backend**
- Node.js v24, Express, REST API, xác thực bằng JWT.
- `axios` để lần theo redirect của link rút gọn.
- `cheerio` để đọc HTML nhẹ.
- Regex để tách ID shop và ID sản phẩm.

**Cơ sở dữ liệu**
- Plan đề xuất SQLite cho MVP rồi chuyển sang PostgreSQL qua ORM (Prisma hoặc Sequelize).
- `[NOTE: PRD có NFR-4 (bút toán chỉ thêm, đối chiếu hằng ngày) và NFR-7 (100.000 Thành viên). Phạm vi đã mở rộng thành toàn bộ tính năng với CMS đa người dùng, nên kiến trúc nên cân nhắc dùng PostgreSQL ngay từ đầu.]`

**CMS và Social Publisher**
- CMS là ứng dụng frontend riêng (`/admin` hoặc `/cms`).
- Social Publisher Engine gồm:
  - module AI;
  - máy trạng thái duyệt bài;
  - lịch đăng;
  - kết nối Meta API.

**Cấu trúc thư mục:** `/server` (API, giải mã link, thu thập dữ liệu, DB) và `/client` (React).

**Sơ đồ luồng gốc trong plan:**
- Client → API Gateway (Auth, Wallet & Cashback Balance Engine).
- API Gateway nối tới bốn khối:
  - URL Resolver;
  - Deal & Price Scraper;
  - Affiliate SubID Engine;
  - Database.

## B. Tuyến dữ liệu theo từng Sàn (theo research)

| Hạng mục | Shopee | Lazada | TikTok Shop | Tiki |
|---|---|---|---|---|
| Dữ liệu Sản phẩm và tìm kiếm | Affiliate Open API GraphQL `productOfferV2` (từ khóa, `shopId`, `itemId`; khoảng 50 kết quả mỗi lần) [1][2] | AccessTrade datafeed, **không tìm theo từ khóa**, phải tự lập chỉ mục [13]. JSON web trả được giá, nhưng bị captcha x5sec khi gọi nhiều và T&C cấm cào [6][10][11] | AccessTrade `tiktokshop_product_feeds` (có tìm theo từ khóa) [12]; Ecomobi LinkShare [20] | `tiki.vn/api/v2/products` không chính thức, lưu lượng thấp, dễ gãy [3] |
| Cào web | **Không khả thi**: lỗi 403 `90309999`, header mã hóa `x-sap-sec`, captcha, chặn IP datacenter [4][7][8][54][55] | Một phần, vi phạm T&C | — | Được, lưu lượng thấp |
| Flash sale | Endpoint không chính thức `api/v4/flash_sale/flash_sale_get_items`, tầng SSR (Apify xtracto) [5][9] | Không có | Không có | API không chính thức |
| Sinh link | `generateShortLink`, tối đa 5 `subIds` [1] | AccessTrade sub1–sub4 [56] | AccessTrade sub1–sub4 / Ecomobi | AccessTrade nếu có chiến dịch |
| Báo cáo đơn | `conversionReport` (`utmContent`, `orderStatus` UNPAID/PENDING/COMPLETED/CANCELLED, `fraudStatus`, `itemTotalCommission`); `validatedReport` [1][28][30] | AccessTrade `/v1/transactions` (status 0 = chờ, 1 = duyệt, 2 = hủy; lọc `utm_*`; đồng bộ tăng dần theo `update_time`) [25] | Như Lazada | Như Lazada |
| Push | Không có webhook, chỉ polling | Postback, thử lại 3 lần (chưa xác nhận cho VN) [26] | Như Lazada | Như Lazada |
| Giới hạn | Mã lỗi 10031/10033/10034/10035 (bị từ chối, đóng băng, blacklist) | 10 request/phút (AccessTrade) | 10 request/phút | 10 request/phút |
| Cookie | 7 ngày, cả app và web [24] | Chưa rõ | Chưa rõ | Chưa rõ |
| Đối soát | Hằng tháng (nguồn blog); 2–4 tháng nếu qua AccessTrade | 2–4 tháng; tối thiểu 200.000đ; trả ngày 18 và 25 [29] | Khoảng 21–30 ngày [31] | 2–4 tháng |
| Hoa hồng | Tính trên Giá trị thuần; trần khoảng 30.000đ/đơn (chưa xác minh) [18][51] | 3–6%, trần 30.000–60.000đ/đơn; không tính đơn livestream và hàng Choice/Retail [17] | 5–20% (Ecomobi) | Chưa rõ |

**Gợi ý ánh xạ Trạng thái đơn** (cho FR-22):

| Trạng thái đơn chung | Shopee | AccessTrade |
|---|---|---|
| Chờ duyệt | UNPAID, PENDING, COMPLETED khi chưa có trong `validatedReport` | 0 |
| Đã duyệt | Dòng có trong `validatedReport` | 1 |
| Đã hủy | CANCELLED, hoặc `fraudStatus` bị gắn cờ | 2 |
| Bị thu hồi | Khoản bù trừ hoặc thu hồi sau khi đã trả (cơ chế cần xác minh trên dashboard) [52] | Hủy sau khi đã duyệt (cần xác minh) |

**Ghép Nhóm sản phẩm tương đương (cho FR-19, SM-8; theo research D6f)**
1. Chặn ứng viên theo Ngành hàng và khoảng giá.
2. Dùng LLM hoặc cross-encoder xác minh từng cặp.
3. Có người duyệt cho Sản phẩm nhiều traffic.
4. Ưu tiên ngành có thương hiệu và model rõ ràng.

Không feed nào trả GTIN hay model; trường `brand` của AccessTrade thường trống. GPT-4o đạt 81,6 F1 zero-shot và 87,1 F1 khi fine-tune trên bộ có 80% ca khó; chưa có benchmark tiếng Việt. Muốn precision ≥95% thì phải đặt ngưỡng chặt và chấp nhận độ phủ thấp.

## C. Cơ chế mở thẳng app Sàn (cho FR-9)

- **Plan đề xuất:** custom scheme `shopee://`, `snssdk1180://`, `lazada://`, `tiki://`, kèm `sub_id`.
- **Research:** không tìm thấy bằng chứng custom scheme giữ được attribution. Shopee chỉ trả hoa hồng cho link do hệ thống affiliate sinh, và dùng hạ tầng deep link riêng [46][53].
- **Khuyến nghị R4:**
  - Dùng short link affiliate. Short link này tự mở app qua Universal Link (iOS) hoặc App Link (Android).
  - Kiểm thử bằng đơn nhỏ trên Safari, Chrome, trình duyệt trong Zalo và trong Facebook.
  - Kiểm tra `utmContent` hoặc sub trong báo cáo đơn.
- **Cần xác minh:** cách chuyển hướng của từng short link (30x hay JS), bằng `curl -IL`. Với Shopee TH, link đi qua `an_redir?origin_link=` và URL sản phẩm kết thúc bằng `-i.<shopid>.<itemid>` [45]. Link `vt.tiktok.com` có thể phải mở bằng trình duyệt mới lấy được link gốc [50].

## D. Sub_id (cho FR-8, FR-53)

- Shopee chưa công bố giới hạn độ dài và ký tự của sub_id. Vì vậy, mã hóa mã Thành viên thành chuỗi chữ-số ngắn, không chứa dữ liệu cá nhân.
- Gợi ý phân bổ:
  - Link của Thành viên: `sub1` = mã Thành viên, `sub2` = mã Lượt chuyển đổi, `sub3` = kênh (web hoặc pwa).
  - Link của Bài đăng: `sub1` = kênh (fb, ig hoặc tt), `sub2` = mã Bài đăng, `sub3` = mã Sản phẩm (theo plan).
  - Cần một tiền tố để phân biệt hai loại link.

## E. Social Publisher — chi tiết API (cho §5.5)

**Facebook (Meta Graph API v27.0)**
- Hỗ trợ bài link, bài ảnh, đặt lịch trong khoảng 10 phút đến 30 ngày.
- Quyền cần có: `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_read_user_engagement`.
- Standard Access đủ khi chỉ đăng Page của chính chủ (chưa xác minh) [58][59][60].

**Instagram Content Publishing**
- Yêu cầu tài khoản Business hoặc Creator.
- Hỗ trợ ảnh JPEG, carousel tối đa 20, Reels, Story.
- Giới hạn khoảng 50 bài mỗi 24 giờ.
- Từ 07/2026 có công cụ affiliate Shopee trên Instagram tại VN [61][62][76].

**TikTok Content Posting API**
- App chưa qua audit chỉ đăng được `SELF_ONLY`, tối đa 5 user mỗi 24 giờ.
- Khoảng 15 bài/creator/ngày; 6 request/phút/token.
- Bắt buộc có bản xem trước và người dùng đồng ý từng bài.
- Có cờ `is_aigc`.
- Cấm app chèn thương hiệu, logo hoặc watermark [63][64][65].

**Tín hiệu cho Điểm xu hướng (FR-77), theo tuyến dữ liệu ở §B:**

| Sàn | Tín hiệu bán hàng có thể có | Ghi chú |
|---|---|---|
| Shopee | `productOfferV2`: lượng bán, % giảm, tỉ lệ hoa hồng [1][2] | Tốc độ tăng lượng bán tính bằng chênh lệch giữa các lần lấy dữ liệu (cần lưu snapshot) |
| TikTok Shop | AccessTrade `tiktokshop_product_feeds`: giá, hoa hồng [12] | Chưa rõ có lượng bán không |
| Lazada | AccessTrade datafeed: giá, giá khuyến mãi [13] | Không có lượng bán; chỉ dựa trên Deal và dữ liệu nội bộ (PRD §13 Q17) |
| Tiki | API không chính thức [3] | Dễ gãy |
| Mọi Sàn | Dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo Sản phẩm và theo Bài đăng | Có sẵn sau khi nền tảng chạy một thời gian; lúc ra mắt sẽ gặp vấn đề khởi đầu nguội (chưa có dữ liệu) |

**Video của shop (FR-78):**
- Nguồn video: trường media của Sản phẩm trong feed hoặc API, nếu có. Cần xác minh feed của từng kênh có trả URL video không.
- Instagram Reels và TikTok có giới hạn định dạng, độ dài và dung lượng riêng. Hệ thống có thể cần chuyển mã (transcode) nhưng không được sửa nội dung.
- Meta giảm phân phối nội dung không nguyên bản [68]. Đăng lại video của shop có thể bị coi là nội dung không nguyên bản.

**Tín hiệu xu hướng theo Nhà bán (cho FR-77; theo research D6c)**

| Nhà bán / kênh | Tín hiệu lấy được | Thiếu |
|---|---|---|
| Shopee (`productOfferV2`) | Lượng bán tích lũy, rating, % giảm, `categoryIds`; sắp theo lượt bán hoặc hoa hồng; tối đa 500 kết quả | Tốc độ bán (phải tự lưu ảnh chụp); bảng xếp hạng ngành |
| TikTok Shop (AccessTrade v2) | `units_sold` (bị ẩn nếu creator không cho chia sẻ), sắp BEST_SELLERS hoặc hoa hồng, `category_chains` 3 cấp | Rating; lọc theo ngành |
| Lazada (AccessTrade `/v1/datafeeds`) | Giá, giá khuyến mại, % giảm, ngành, `update_time` | Lượng bán, rating, thương hiệu |
| Mọi merchant AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm bán chạy theo merchant | Không rõ căn cứ xếp hạng |
| Tiki | Không có feed | — |

Bảng xếp hạng ngay trên sàn không có kênh chính thức; muốn lấy phải cào, mà cào thì không được phép.

## F. Chuyển khoản thủ công (cho FR-30)

- Mã QR chuyển khoản có thể sinh theo chuẩn VietQR/NAPAS 247, với nội dung chứa mã Yêu cầu chi trả.
- File lô nên theo định dạng nhập hàng loạt của ngân hàng mà Chủ hệ thống dùng.
- `[ASSUMPTION: chưa biết Chủ hệ thống dùng ngân hàng nào]`

## G. Phương án phạm vi đã cân nhắc

**Khuyến nghị của research (R1):**
- MVP chỉ gồm Trụ cột 1.
- Hoãn so sánh giá (chờ nghiên cứu ghép sản phẩm), flash sale (chỉ best-effort), Tiki (chưa có kênh affiliate), Social Publisher (để giai đoạn 2, chỉ Facebook) và Referral (để sau, chỉ một cấp).
- Bỏ "% trọn đời", custom scheme, huy hiệu "RẺ NHẤT", và việc cào Shopee.

**Quyết định của anh Hung ngày 2026-11-17:**
- Làm toàn bộ tính năng ngay từ bản đầu.
- Không có ví: lưu Tài khoản nhận tiền, Chủ hệ thống chuyển khoản tay.
- Giới thiệu dùng Dịch vụ chính sách cấu hình theo kỳ.

**Quyết định của anh Hung ngày 2026-11-18:**
- Social Publisher trở thành Trụ cột 4.
- Được dùng lại video của shop. Plan và research trước đó ghi "Không đăng lại video của shop".
- Có gợi ý Sản phẩm xu hướng theo Ngành phụ trách của từng Biên tập viên.
- Đăng lại Sản phẩm theo Thời gian nghỉ đăng lại của từng kênh. Sản phẩm được gợi ý lại khi có lý do mới. Biên tập viên vẫn đăng tay được, hệ thống chỉ cảnh báo.
- Sản phẩm phải mở rộng ra mọi lĩnh vực (du lịch, e-learning…), không gói gọn trong TMĐT. Mọi trụ cột áp dụng cho mọi Lĩnh vực.
- Theo quyết định này, PRD đổi khái niệm "Sàn" thành "Nhà bán" thuộc "Lĩnh vực". Bốn Sàn TMĐT là những Nhà bán đầu tiên.

**PRD đã giữ lại các điều kiện an toàn của research dưới dạng yêu cầu:**
- dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49, addendum §B);
- kiểm thử attribution là điều kiện phát hành (FR-9);
- nhãn "giá thấp nhất" có phạm vi và thời điểm (FR-18);
- giới thiệu một cấp (FR-33);
- tắt được hoàn tiền theo từng Nhà bán (§7).

**Mô hình tài chính tham khảo (R10):**
- Một đơn 30 triệu đồng chỉ hoàn khoảng 21.000đ nếu Tỉ lệ chia là 70% và trần là 30.000đ.
- Thời gian chờ 2–4 tháng.
- Thuế TNCN 5% tính trên thu nhập affiliate của Chủ hệ thống.
- Nên ưu tiên ngành có Hoa hồng cao và đơn giá vừa, như thời trang và mỹ phẩm.

**Quyết định ngày 2026-11-18 khi cập nhật PRD từ research làm mới**

| Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận |
|---|---|---|---|
| FR-78 dùng lại video của shop | (a) chỉ dùng creative của chương trình hoặc media có văn bản đồng ý của shop; (b) giữ dùng lại nguyên bản; (c) bỏ FR-78 | (b) | Rủi ro điều khoản Lazada và hạ phân phối MXH được chấp nhận; giảm thiểu bằng cờ cảnh báo và tắt theo Nhà bán |
| Luật 122 Điều 25 eKYC | (a) tách link khỏi việc chia sẻ + hỏi luật sư; (b) eKYC khi đăng ký; (c) eKYC trước lần chi đầu | Chưa làm eKYC; đăng ký bằng số điện thoại hoặc email | Ưu tiên ra mắt; Thành viên tự chịu nếu khai sai Tài khoản nhận tiền; xem lại ở §13 Q21 |
| Khấu trừ thuế NĐ 253/2026 | (a) có sẵn khấu trừ, chờ kế toán; (b) giới hạn mỗi lần chi dưới 5 triệu; (c) chỉ xuất dữ liệu | (a) | (b) có thể bị coi là chia nhỏ để né thuế |
| SM-8 | (a) precision cao trên nhóm hiển thị, độ phủ thấp; (b) hạ mục tiêu xuống khoảng 85%; (c) giữ ≥95% trên mọi nhóm | (a) | (c) nhiều khả năng không đạt được; (b) so sánh nhầm khoảng 1/7 |

## H. Đối thủ (tham khảo cho UX và định vị)

| Đối thủ | Cách vận hành | Nguồn |
|---|---|---|
| MoMo "Hoàn Tiền Mua Sắm" | Quảng cáo hoàn tới 30% cho Shopee và 35,64% cho Lazada, có cả TikTok Shop. Mức này nhiều khả năng đến từ thỏa thuận riêng hoặc trợ giá | [21] |
| hoantienapp | Đối soát 30–75 ngày | [22] |
| tikke | Tiền hoàn là phần chia từ hoa hồng; mất nếu đơn bị hủy hoặc trả hàng | [23] |

## I. Khung Lĩnh vực động — gợi ý cho kiến trúc (FR-80 đến FR-88, NFR-11)

**Nguyên tắc:** Lĩnh vực, Nhà bán và Chương trình là dữ liệu. Code chỉ biết các khái niệm chung: Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, mẫu hoa hồng, Mẫu vòng đời đơn. Không có nhánh code riêng cho một Lĩnh vực cụ thể (kiểu `if linh_vuc == "du_lich"`).

**Mô hình dữ liệu gợi ý**
- `Lĩnh vực` 1—n `Ngành hàng`. `Lĩnh vực` có `Hồ sơ Lĩnh vực` (có phiên bản): lược đồ thuộc tính (JSON Schema hoặc tương đương), tham số giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị.
- `Nhà bán` n—n `Lĩnh vực`. `Nhà bán` 1—n `Chương trình`. `Chương trình` n—1 `Bộ kết nối`.
- `Chương trình` giữ: Quyền hoàn tiền kèm bằng chứng, giới hạn điều khoản, quy tắc hoa hồng (mẫu + tham số, có phiên bản), cookie, tiền tệ, ngưỡng thanh toán, ánh xạ trạng thái, Năng lực.
- `Sản phẩm` lưu thuộc tính chung (tên, ảnh, giá, Nhà bán) ở cột cố định, và thuộc tính theo Lĩnh vực ở trường dạng tài liệu, được kiểm theo lược đồ. Khóa của giá, Lịch sử giá và Cảnh báo giá gồm cả bộ tham số.
- `Đơn ghi nhận` có các mốc ngày chung (đặt, bắt đầu dịch vụ, kết thúc dịch vụ, duyệt, kênh trả), tiền tệ gốc và tỉ giá quy đổi. Lĩnh vực nào dùng mốc nào do Mẫu vòng đời đơn quyết định.

**Giao diện Bộ kết nối**
- Thao tác: `nhận diện link`, `lấy thông tin Sản phẩm`, `tìm kiếm`, `lấy giá theo tham số`, `sinh link`, `lấy Đơn ghi nhận` (kéo / postback / nhập file), `lấy Deal/Voucher`, `lấy xu hướng & media`, `lấy tỉ lệ hoa hồng`, `kiểm tra sức khỏe`.
- Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Năng lực Chương trình được dựng từ khai báo này, giao với điều khoản của Chương trình.
- Bộ kết nối Mạng affiliate là đòn bẩy lớn nhất: một Bộ kết nối Impact hay Involve Asia mở được rất nhiều Nhà bán ở nhiều Lĩnh vực chỉ bằng cấu hình.
- Bộ kết nối chung (link mẫu có `{sub_id}`, postback có ánh xạ trường, nhập file CSV/Excel, datafeed CSV/XML) phủ các Nhà bán nhỏ hoặc các mạng chưa có API.
- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng, chạy được trên sandbox hoặc trên dữ liệu đã ghi lại.

**Ranh giới code:** chỉ ba việc cần phát hành phiên bản mới: Bộ kết nối cho một API riêng, kiểu dữ liệu hoặc loại tham số mới, mẫu hoa hồng mới (PRD §5.16).

**Đặc điểm các Lĩnh vực đã khảo sát** *(ví dụ để kiểm tra độ tổng quát của khung, theo research domain; không phải danh sách Lĩnh vực của sản phẩm)*
- Du lịch: giá theo bộ tham số (ngày, số khách); hoa hồng duyệt sau ngày dùng dịch vụ (Agoda chỉ trả cho "Materialized Transaction"; ShopBack ghi Trip.com khoảng 120 ngày sau chuyến đi); trả bằng USD; tỉ lệ hủy cao; quy tắc Reselling. Khung xử lý được du lịch thì phần lớn Lĩnh vực khác là trường hợp đơn giản hơn.
- E-learning, SaaS: chỉ khách mới, chỉ kỳ thuê bao đầu, tạm giữ 30–45 ngày, ít datafeed.
- App: sự kiện cài app hoặc sự kiện trong app, đo qua MMP.
- Tài chính, bảo hiểm: trả số tiền cố định theo lead hoặc eKYC; mặc định chặn.
