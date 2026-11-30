---
title: Addendum — Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
created: 2026-11-17
updated: 2026-11-26
---

# Addendum cho PRD

Tài liệu này giữ những chi tiết có giá trị cho các bước sau (kiến trúc, thiết kế giải pháp) nhưng không thuộc phần năng lực của [prd.md](prd.md). Các số `[n]` trỏ tới phụ lục nguồn của research kỹ thuật, `[D-n]` tới phụ lục nguồn của research domain (đường dẫn ở quy ước của §J), `[M-n]` tới phụ lục nguồn của research mạng affiliate trực tiếp (`market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`). `K` kèm số (K1–K13) là khuyến nghị của research mạng affiliate trực tiếp, khác với mục §K. `R` kèm số không gạch nối (R1, R4…) là khuyến nghị của research kỹ thuật, khác với rủi ro `R-n` trong PRD §10.

## A. Ngăn xếp công nghệ đề xuất trong plan.md

Đây là đầu vào cho `bmad-architecture`, chưa phải quyết định cuối.

**Giao diện cho Thành viên**
- React 18/19 dạng SPA, build bằng Vite.
- Ưu tiên giao diện di động, có chế độ sáng và tối.
- PWA với `manifest.json` và Service Worker.
- Có thể đóng gói thành app Android hoặc iOS bằng Capacitor sau này.

**Backend**
- Node.js v24, Express, REST API, xác thực bằng JWT.
- `axios` để lần theo chuyển hướng (redirect) của link rút gọn.
- `cheerio` để phân tích HTML gọn nhẹ.
- Regex để tách ID shop và ID sản phẩm.

**Cơ sở dữ liệu**
- Plan đề xuất SQLite cho MVP rồi chuyển sang PostgreSQL qua ORM (Prisma hoặc Sequelize). `[NOTE: "MVP" ở đây đã bị thay bởi quyết định 2026-11-17 làm toàn bộ tính năng.]`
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
- Client → API Gateway (Auth, Wallet & Cashback Balance Engine). `[NOTE: "Wallet" ở đây là Sổ hoàn tiền, không phải ví điện tử (PRD §7, NFR-9).]`
- API Gateway nối tới bốn khối:
  - URL Resolver;
  - Deal & Price Scraper;
  - Affiliate SubID Engine;
  - Database.

**Định hướng cảm giác và phong cách** *(từ plan; đầu vào cho `bmad-ux`, chưa phải quyết định thiết kế)*
- Chuyển tab tức thì, không tải lại trang (PRD NFR-1: dưới 300 ms).
- Vuốt và chạm mượt như app gốc.
- Dùng toàn màn hình như app thật khi cài dạng PWA (chế độ standalone).
- Phong cách Glassmorphic UI. Lưu ý: hiệu ứng kính mờ phải được kiểm tra để độ tương phản đạt WCAG 2.1 AA (PRD NFR-8).

## B. Tuyến dữ liệu theo từng Sàn TMĐT (theo research)

| Hạng mục | Shopee | Lazada | TikTok Shop | Tiki |
|---|---|---|---|---|
| Dữ liệu Sản phẩm và tìm kiếm | Affiliate Open API GraphQL `productOfferV2` (từ khóa, `shopId`, `itemId`; mặc định 10 kết quả mỗi trang, wrapper ghi tối đa 500 [99]) [1][2] | AccessTrade datafeed, **không tìm theo từ khóa**, phải tự lập chỉ mục [13]. JSON web trả được giá, nhưng bị captcha x5sec khi gọi nhiều và T&C cấm cào [6][10][11]; **không dùng khi T&C cấm** (PRD NFR-12) | AccessTrade `tiktokshop_product_feeds` (có tìm theo từ khóa) [12]; Ecomobi LinkShare [20] | `tiki.vn/api/v2/products` không chính thức, lưu lượng thấp, dễ gãy [3] |
| Cào web | **Không khả thi**: lỗi 403 `90309999`, header mã hóa `x-sap-sec`, captcha, chặn IP datacenter [4][7][8][54][55] | Một phần, vi phạm T&C | — | Được, lưu lượng thấp |
| Flash sale | Endpoint không chính thức `api/v4/flash_sale/flash_sale_get_items`, tầng SSR (Apify xtracto) [5][9]; **không dùng** (PRD NFR-12) | Không có | Không có | API không chính thức |
| Sinh link | `generateShortLink`, tối đa 5 `subIds` [1] | AccessTrade sub1–sub4 [56] | AccessTrade sub1–sub4 / Ecomobi | AccessTrade nếu có chiến dịch |
| Báo cáo đơn | `conversionReport` (`utmContent`, `orderStatus` UNPAID/PENDING/COMPLETED/CANCELLED, `fraudStatus`, `itemTotalCommission`); `validatedReport` [1][28][30] | AccessTrade `/v1/transactions` (status 0 = chờ, 1 = duyệt, 2 = hủy; lọc `utm_*`; đồng bộ tăng dần theo `update_time`) [25] | Như Lazada | Như Lazada |
| Push | Không có webhook, chỉ polling | Postback, thử lại 3 lần (chưa xác nhận cho VN) [26] | Như Lazada | Như Lazada |
| Giới hạn | Mã lỗi 10031/10033/10034/10035 (bị từ chối, đóng băng, blacklist) | AccessTrade: 10 request/phút có nguồn cho `/v1/transactions` [25]; endpoint khác chưa rõ | Như Lazada | — |
| Cookie | 7 ngày, cả app và web [24] | Chưa rõ | Chưa rõ | Chưa rõ |
| Đối soát | Hằng tháng (nguồn blog); 2–4 tháng nếu qua AccessTrade | 2–4 tháng; tối thiểu 200.000đ; trả ngày 18 và 25 [29] | Khoảng 21–30 ngày [31] | 2–4 tháng |
| Hoa hồng | Tính trên Giá trị thuần; trần khoảng 30.000đ/đơn (chưa xác minh) [18][51] | 3–6%, trần 30.000–60.000đ/đơn; không tính đơn livestream và hàng Choice/Retail [17] | 5–20% (Ecomobi) | Chưa rõ |

Endpoint, hạn mức và trạng thái bằng chứng chi tiết theo từng luồng nằm ở §J.1.

`[NOTE: cột Tiki chỉ để tham khảo. Tiki không có trong dữ liệu khởi tạo và chỉ được cấu hình khi có Chương trình (PRD §9.1, R-6). API không chính thức của Tiki không được dùng (PRD NFR-12).]`

**Giới hạn của Shopee Affiliate Open API (cho FR-20):** `conversionReport` trả tối đa 500 dòng mỗi trang; `scrollId` hết hạn sau 30 giây và chỉ dùng một lần; mã 10030 là lỗi giới hạn tần suất. Mã 10031–10035 là bị từ chối, đóng băng hoặc blacklist (PRD R-21).

**Sinh link AccessTrade (cho FR-8, NFR-10):** cần xác minh link được sinh qua API hay dựng được theo mẫu link với sub1–sub4. Nếu dựng được theo mẫu, sinh link không tốn hạn mức 10 request/phút. Postback của AccessTrade chưa xác nhận cho VN, nên đồng bộ định kỳ là đường chính.

**Thời điểm đặt đơn (PRD §3, B8):** mỗi Bộ kết nối ánh xạ trường thời điểm đặt đơn của kênh; múi giờ của dữ liệu kênh được khai cho từng Chương trình (PRD §3, FR-85). Kênh không có trường này thì dùng thời điểm của Lượt chuyển đổi gốc.

**Câu hỏi mở về TikTok Shop:** có làm kênh TikTok Shop Partner không; đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không; Shopee có là Nhà bán ưu tiên khi kiểm thử attribution không. Xem PRD §13 Q28.

**Gợi ý ánh xạ Trạng thái đơn** (cho FR-22):

| Trạng thái đơn chung | Shopee | AccessTrade |
|---|---|---|
| Chờ duyệt | UNPAID, PENDING, COMPLETED khi chưa có trong `validatedReport` | 0 |
| Bị gắn cờ | `fraudStatus` bị gắn cờ; chờ Kiểm soát rủi ro (PRD FR-22) | — |
| Đã duyệt | Dòng có trong `validatedReport` | 1 |
| Đã hủy | CANCELLED | 2 |
| Bị thu hồi | Khoản bù trừ hoặc thu hồi sau khi đã trả (cơ chế cần xác minh trên dashboard) [52] | Hủy sau khi đã duyệt (cần xác minh) |

**Ghép Nhóm sản phẩm tương đương (cho FR-19, SM-8; theo research D6f)**
1. Chặn ứng viên theo Ngành hàng và khoảng giá.
2. Dùng LLM hoặc cross-encoder để xác minh từng cặp.
3. Có người duyệt cho Sản phẩm có nhiều lượt truy cập.
4. Ưu tiên ngành có thương hiệu và model rõ ràng.

Không feed nào trả GTIN hay model; trường `brand` của AccessTrade thường trống. GPT-4o đạt 81,6 F1 zero-shot và 87,1 F1 khi fine-tune trên bộ có 80% ca khó; chưa có benchmark tiếng Việt. Muốn precision ≥95% thì phải đặt ngưỡng chặt và chấp nhận độ phủ thấp.

## C. Cơ chế mở thẳng app Nhà bán (cho FR-9, FR-53)

- **Plan đề xuất:** custom scheme `shopee://`, `snssdk1180://`, `lazada://`, `tiki://`, kèm `sub_id`.
- **Research:** không tìm thấy bằng chứng custom scheme giữ được attribution. Shopee chỉ trả Hoa hồng cho link do hệ thống affiliate sinh, và dùng hạ tầng deeplink riêng [46][53].
- **Khuyến nghị R4:**
  - Dùng link rút gọn affiliate. Link này tự mở app qua Universal Link (iOS) hoặc App Link (Android).
  - Kiểm thử bằng đơn nhỏ trên Safari, Chrome, trình duyệt trong Zalo và trong Facebook.
  - Kiểm tra `utmContent` hoặc sub trong báo cáo đơn.
- **Đếm click Bài đăng ở chế độ link (a) (PRD FR-53):** link rút gọn của nền tảng chuyển hướng 302 phía máy chủ sang Link hoàn tiền, để đếm click. Cách này phải qua bộ kiểm thử attribution trước khi dùng (PRD FR-9).
- **Cần xác minh:** cách chuyển hướng của từng link rút gọn (30x hay JS) bằng `curl -IL`. Với Shopee TH, link đi qua `an_redir?origin_link=` và URL sản phẩm kết thúc bằng `-i.<shopid>.<itemid>` [45]. Link `vt.tiktok.com` có thể phải mở bằng trình duyệt mới lấy được link gốc [50].

## D. Sub_id (cho FR-8, FR-53, FR-56)

- Shopee chưa công bố giới hạn độ dài và ký tự của sub_id. Vì vậy, mã hóa mã Thành viên thành chuỗi chữ và số ngắn, không chứa dữ liệu cá nhân.
- Gợi ý phân bổ:
  - Link của Thành viên: `sub1` = mã Thành viên, `sub2` = mã Lượt chuyển đổi, `sub3` = kênh (web hoặc pwa).
  - Link của Bài đăng: `sub1` = kênh (fb, ig hoặc tt), `sub2` = mã Bài đăng, `sub3` = mã Sản phẩm (theo plan).
  - Link của Khách: `sub1` = tiền tố loại khách, `sub2` = mã Lượt chuyển đổi (PRD FR-8).
  - Cần một tiền tố để phân biệt bốn loại link (Thành viên, Bài đăng, khách, Sale), khớp PRD §3.
- Bài đăng ở chế độ link (b): link về trang Sản phẩm mang tham số mã Bài đăng. Lượt chuyển đổi sinh từ trang đó lưu Bài đăng nguồn, còn Sub_id vẫn là của Thành viên (PRD FR-8, FR-56).
- Trang link Instagram (PRD FR-53): mỗi mục dùng Sub_id loại Bài đăng của Bài đăng Instagram tương ứng.

## E. Social Publisher — chi tiết API (cho §5.5)

**Facebook (Meta Graph API v27.0)**
- Hỗ trợ bài link, bài ảnh, đặt lịch trong khoảng 10 phút đến 30 ngày.
- Quyền cần có: `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_read_user_engagement`.
- Standard Access đủ khi chỉ đăng Page của chính chủ (chưa xác minh) [58][59][60].

**Instagram Content Publishing**
- Yêu cầu tài khoản Business hoặc Creator.
- Hỗ trợ ảnh JPEG, carousel tối đa 20, Reels, Story.
- Giới hạn khoảng 50 bài mỗi 24 giờ.
- Từ 07/2026 có công cụ affiliate Shopee trên Instagram tại VN [61][62][76]. Khi dùng công cụ này, Hoa hồng không đi qua Sub_id của hệ thống, nên chỉ đo được ở mức kênh (PRD FR-53, FR-56).
- Content Publishing API không đặt được link vào bio hay Story. Link của Bài đăng Instagram nằm trên Trang link Instagram ở bio (PRD FR-53); Story có gắn link thì đăng tay.

**TikTok Content Posting API**
- App chưa qua audit chỉ đăng được `SELF_ONLY`, tối đa 5 user mỗi 24 giờ.
- Khoảng 15 bài/creator/ngày; 6 request/phút/token.
- Bắt buộc có bản xem trước và người dùng đồng ý từng bài.
- Có cờ `is_aigc`. Gói đăng tay có checklist bật nhãn nội dung quảng bá và `is_aigc` khi có AI tham gia viết (PRD FR-55).
- Cấm app chèn thương hiệu, logo hoặc watermark [63][64][65].

**Video của Shop (FR-78):**
- Nguồn video: trường media của Sản phẩm trong feed hoặc API, nếu có. Cần xác minh feed của từng kênh có trả URL video không.
- Instagram Reels và TikTok có giới hạn định dạng, độ dài và dung lượng riêng. Các phép biến đổi được phép: chuyển mã (transcode), đổi độ phân giải, thêm viền để đổi tỉ lệ khung hình (PRD FR-78). Không được sửa nội dung.
- Meta giảm phân phối nội dung không nguyên bản [69]. Đăng lại video của Shop có thể bị coi là nội dung không nguyên bản.

**Tín hiệu xu hướng theo Nhà bán (cho FR-77; theo research D6c)**

| Nhà bán / kênh | Tín hiệu lấy được | Thiếu |
|---|---|---|
| Shopee (`productOfferV2`) | Lượng bán tích lũy, rating, % giảm, `categoryIds`; sắp theo lượt bán hoặc hoa hồng; tối đa 500 kết quả (theo wrapper [99]) | Tốc độ bán (phải tự lưu ảnh chụp); bảng xếp hạng ngành |
| TikTok Shop (AccessTrade v2) | `units_sold` (bị ẩn nếu creator không cho chia sẻ), sắp BEST_SELLERS hoặc hoa hồng, `category_chains` 3 cấp | Rating; lọc theo ngành |
| Lazada (AccessTrade `/v1/datafeeds`) | Giá, giá khuyến mại, % giảm, ngành, `update_time` | Lượng bán, rating, thương hiệu |
| Mọi Nhà bán trên AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm bán chạy theo Nhà bán | Không rõ căn cứ xếp hạng |
| Tiki | Không có feed; chưa có Chương trình (PRD R-6) | — |
| Mọi Nhà bán | Dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo Sản phẩm và theo Bài đăng | Có sẵn sau khi nền tảng chạy một thời gian; lúc ra mắt gặp vấn đề khởi đầu nguội (chưa có dữ liệu) |

Endpoint và giới hạn chi tiết nằm ở §J.1, dòng J-8.1 đến J-8.4.

Bảng xếp hạng ngay trên Sàn TMĐT không có kênh chính thức; muốn lấy phải cào, mà cào thì không được phép.

## F. Chuyển khoản thủ công (cho FR-29, FR-30, FR-90)

- Mã QR chuyển khoản có thể sinh theo chuẩn VietQR/NAPAS 247, với nội dung chuyển khoản chứa mã Yêu cầu chi trả.
- File lô nên theo định dạng nhập hàng loạt của ngân hàng mà Chủ hệ thống dùng.
- `[ASSUMPTION: chưa biết Chủ hệ thống dùng ngân hàng nào]`
- Khuyến nghị chọn ngân hàng có phân quyền tạo lệnh và duyệt lệnh (maker/checker) cho tài khoản chi trả. Khi một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống (PRD §4.2), lớp kiểm soát chính là đối chiếu sao kê (PRD FR-90).
- **Kiểm tên chủ tài khoản (PRD FR-29):** ở bản đầu, Kế toán nhập tay tên mà ngân hàng trả về khi tạo lệnh. Trường dữ liệu nên được thiết kế để sau này nâng lên tra tên tự động qua dịch vụ tra cứu tên tài khoản (NAPAS 247 hoặc VietQR, qua một nhà cung cấp) mà không đổi luồng. Việc tra cứu tên không phải chi hộ, nên không trái PRD §9.2.
- **Đối chiếu sao kê (PRD FR-90):** nhập sao kê theo định dạng xuất (CSV hoặc Excel) của ngân hàng chi trả; khớp theo mã Yêu cầu chi trả trong nội dung chuyển khoản.

## G. Phương án phạm vi đã cân nhắc và các quyết định

Mục này gồm khuyến nghị cắt phạm vi của research, các quyết định của anh Hung theo thứ tự thời gian, và bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD. Khi một quyết định thay cho quyết định trước, bảng ghi rõ phần bị thay, ở cột "Thay cho" hoặc trong ghi chú in nghiêng.

### G.1 Khuyến nghị của research

**Cắt phạm vi (R1):**
- MVP chỉ gồm Trụ cột 1.
- Hoãn so sánh giá (chờ nghiên cứu ghép sản phẩm), flash sale (chỉ best-effort), Tiki (chưa có kênh affiliate), Social Publisher (để giai đoạn 2, chỉ Facebook) và Referral (để sau, chỉ một cấp).
- Bỏ "% trọn đời", custom scheme, huy hiệu "RẺ NHẤT", và việc cào Shopee.

**Mô hình tài chính tham khảo (R10):**
- Một đơn 30 triệu đồng chỉ hoàn khoảng 21.000đ nếu Tỉ lệ chia là 70% và trần là 30.000đ.
- Thời gian chờ 2–4 tháng.
- Thuế TNCN 5% tính trên thu nhập affiliate của Chủ hệ thống.
- Nên ưu tiên ngành có Hoa hồng cao và đơn giá vừa, như thời trang và mỹ phẩm.

**PRD đã giữ lại các điều kiện an toàn của research dưới dạng yêu cầu:**
- dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (NFR-12, FR-49, §B);
- kiểm thử attribution là điều kiện phát hành (FR-9);
- nhãn "giá thấp nhất" có phạm vi và thời điểm (FR-18);
- giới thiệu một cấp (FR-33);
- tắt được hoàn tiền theo từng Chương trình (§7, FR-31, FR-85).

### G.2 Quyết định của anh Hung

Các đợt quyết định xếp theo thứ tự thời gian, mỗi đợt một tiểu mục. Mã B1–B13 là của review ngày 2026-11-18; mã B1–B5 là của review ngày 2026-11-26. Ở các mục khác của addendum, mã B không ghi ngày là của review ngày 2026-11-18.

#### Ngày 2026-11-17

- Làm toàn bộ tính năng ngay từ bản đầu.
- Không có ví: lưu Tài khoản nhận tiền, Chủ hệ thống chuyển khoản tay.
- Giới thiệu dùng Dịch vụ chính sách cấu hình theo kỳ.

#### Ngày 2026-11-18

- Social Publisher trở thành Trụ cột 4.
- Được dùng lại video của shop. Plan và research trước đó ghi "Không đăng lại video của shop".
- Có gợi ý Sản phẩm xu hướng theo Ngành phụ trách của từng Biên tập viên.
- Đăng lại Sản phẩm theo Thời gian nghỉ đăng lại của từng kênh. Sản phẩm được gợi ý lại khi có lý do mới. Biên tập viên vẫn đăng tay được, hệ thống chỉ cảnh báo.
- Sản phẩm phải mở rộng ra mọi lĩnh vực (du lịch, e-learning…), không gói gọn trong TMĐT. Mọi trụ cột áp dụng cho mọi Lĩnh vực.
- Theo quyết định này, PRD đổi khái niệm "Sàn" thành "Nhà bán" thuộc "Lĩnh vực". Bốn Sàn TMĐT là những Nhà bán đầu tiên. `[NOTE: quyết định B6 sau review (2026-11-18) bỏ Tiki khỏi dữ liệu khởi tạo; lúc ra mắt có ba Sàn TMĐT.]`

#### Ngày 2026-11-18, khi cập nhật PRD từ research làm mới

| Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận |
|---|---|---|---|
| FR-78 dùng lại video của shop | (a) chỉ dùng creative của chương trình hoặc media có văn bản đồng ý của shop; (b) giữ dùng lại nguyên bản; (c) bỏ FR-78 | (b) | Rủi ro điều khoản Lazada và hạ phân phối MXH được chấp nhận; giảm thiểu bằng cờ cảnh báo và tắt theo Nhà bán |
| Luật 122 Điều 25 eKYC | (a) tách link khỏi việc chia sẻ + hỏi luật sư; (b) eKYC khi đăng ký; (c) eKYC trước lần chi đầu | Chưa làm eKYC; đăng ký bằng số điện thoại hoặc email | Ưu tiên ra mắt; Thành viên tự chịu nếu khai sai Tài khoản nhận tiền; xem lại ở §13 Q21 |
| Khấu trừ thuế NĐ 253/2026 | (a) có sẵn khấu trừ, chờ kế toán; (b) giới hạn mỗi lần chi dưới 5 triệu; (c) chỉ xuất dữ liệu | (a) | (b) có thể bị coi là chia nhỏ để né thuế |
| SM-8 | (a) precision cao trên nhóm hiển thị, độ phủ thấp; (b) hạ mục tiêu xuống khoảng 85%; (c) giữ ≥95% trên mọi nhóm | (a) | (c) nhiều khả năng không đạt được; (b) so sánh nhầm khoảng 1/7 |

#### Ngày 2026-11-18, sau review PRD (nhóm B của `review-consolidated.md`)

| Mã | Chủ đề | Anh chọn | Chỗ sửa trong PRD |
|---|---|---|---|
| B1 | Tách quyền chi trả với đội nhỏ | Tách quyền tính theo Tài khoản quản trị; một người được giữ hai tài khoản (Kế toán và Chủ hệ thống), mỗi tài khoản đăng nhập và 2FA riêng; một tài khoản không làm hai bước liên tiếp. Đây là tự kiểm; lớp bảo vệ thật là đối chiếu sao kê. Không mở rộng chế độ đội nhỏ sang chi trả | §4.2, FR-29, FR-59, FR-90 |
| B2 | Bù cho việc chưa eKYC | Kế toán so tên ngân hàng trả về với tên chủ tài khoản đã khai; không khớp thì từ chối, tiền về Số dư khả dụng, báo Thành viên sửa. Form làm nổi bật ba trường ngân hàng. Bỏ so với họ tên tự khai | FR-2, FR-29, FR-30 |
| B3 | Biện pháp bù Điều 25 | Để ngỏ; không thêm eKYC, công tắc tắt Giới thiệu hay phát hiện chia sẻ link. Xem lại khi hệ thống lớn, có doanh thu hoặc có yêu cầu pháp luật | §7, R-18, Q21 |
| B4 | Quyền API và văn bản cashback | Là điều kiện mở từng Chương trình; khung và luồng lõi xây song song. *Phần văn bản cashback đã bị thay bởi quyết định bổ sung bên dưới* | §9.1, §9.3, FR-85, FR-88, R-21 |
| B5 | Điều kiện ra mắt | Thêm §9.3; chưa đạt thì phần đó ra mắt ở trạng thái tắt | §9.3, FR-91 |
| B6 | Tiki | Chỉ cấu hình khi có Chương trình; không có loại Nhà bán "chỉ tham khảo giá" | §1, §3, §4.3, §9.1, FR-80, R-6 |
| B7 | Mỹ phẩm trong Social Publisher | Không có danh sách chặn riêng cho Social Publisher; chỉ cảnh báo. Chấp nhận rủi ro quảng cáo sản phẩm đặc biệt | FR-49, FR-51, FR-64, FR-84, §7, R-24 |
| B8 | Mốc áp Chính sách | Thời điểm đặt đơn do kênh báo; không có thì thời điểm bấm link. Cấm phê duyệt hồi tố | §3, FR-7, FR-8, FR-24, FR-32, FR-33, FR-34 |
| B9 | Thưởng giới thiệu và đa cấp | Giữ quy tắc cấu hình theo kỳ, một cấp; không thêm trần, không gửi luật sư; chấp nhận rủi ro | FR-33, R-20 |
| B10 | Điều kiện khả dụng | Chỉ một lựa chọn: Chủ hệ thống đã nhận tiền cho Kỳ đối soát. *Nay xét theo từng đơn, xem quyết định bổ sung bên dưới* | §3, FR-23, FR-25, FR-85, R-9 |
| B11 | Media của Lazada | Không tắt riêng Lazada; Biên tập viên tích chọn dùng media hay tự dựng review; cờ cảnh báo chỉ để thông tin | FR-78, §7, R-13 |
| B12 | Thẻ Deal | Hiện đủ Giá deal (kèm % giảm của sàn), Hoàn tiền dự kiến, Giá sau hoàn; không dùng "kịch sàn", "nhất" | §3, FR-12, §7 |
| B13 | Thời điểm khai Tài khoản nhận tiền | Cấu hình "lúc đăng ký" (mặc định) hoặc "trước Yêu cầu chi trả đầu tiên" | FR-2, FR-28, Q9 |

#### Ngày 2026-11-18, quyết định bổ sung sau khi sửa PRD theo review

| Chủ đề | Anh chọn | Thay cho | Chỗ sửa trong PRD |
|---|---|---|---|
| Quyền hoàn tiền | Không cần văn bản cho phép cashback. Đăng ký được làm affiliate của Chương trình là bật được hoàn tiền: Quyền hoàn tiền mặc định *Cho phép*. Admin vận hành vẫn đặt *Cấm* khi điều khoản cấm rõ. Bằng chứng tùy chọn; trở lại *Cho phép* không cần Owner duyệt; mọi lần đổi ghi Nhật ký kiểm toán. Bỏ trạng thái *Chưa rõ*. Chấp nhận rủi ro Lazada khoản 50 | Phần "văn bản cashback" của B4; ĐK-2 bị bỏ | §3, §4.2, FR-7, FR-85, FR-88, FR-75, §7, §9.1, §9.3, R-1, R-15, Q1 |
| Link gốc có tracking của bên thứ ba | Bỏ tham số tracking cũ rồi sinh Link hoàn tiền; mặc định bật; Admin vận hành tắt được theo Chương trình | Mặc định tắt chờ văn bản của kênh | FR-5, FR-85, R-1, Q1 |
| Thưởng khuyến mại | Số tiền cố định mỗi Đơn ghi nhận (ví dụ +5.000đ), cấu hình theo đợt và phạm vi (Lĩnh vực, Nhà bán, Ngành hàng, Sản phẩm), cộng thêm ngoài việc tăng Tỉ lệ chia. Là tiền trợ giá, không bị giới hạn bởi Hoa hồng. Trần tiền ghi mỗi đơn chỉ áp cho Hoàn tiền đơn cộng Thưởng giới thiệu, cắt Thưởng giới thiệu trước. Bỏ phiên bản Chính sách "trợ giá" | Rào chặn tổng chi gồm cả Thưởng khuyến mại, có ngoại lệ "trợ giá" | §3, §4.2, FR-24, FR-32, FR-33, FR-35, FR-36 |
| Chi trả | Tự động theo Kỳ chi trả tháng: chốt ngày 15, chi ngày 20 (cấu hình được). Hệ thống tự tạo Yêu cầu chi trả cho Thành viên có Số dư khả dụng từ ngưỡng; Thành viên không bấm rút tiền. Bút toán khả dụng khi Kế toán đã đánh dấu đơn là kênh đã trả, theo từng đơn. Trang Sổ hoàn tiền có lịch sử hoàn tiền theo từng đơn | Thành viên tự tạo Yêu cầu chi trả; khả dụng theo cả Kỳ đối soát | §1, §2.3 UJ-1 và UJ-6, §3, §4.1, §4.2, FR-2, FR-3, FR-4, FR-23, FR-25 đến FR-29, FR-57, FR-58, FR-63, FR-70, FR-72, FR-74, FR-89 đến FR-91, NFR-8, NFR-9, §9.3, R-9, R-19, R-22, SM-4, Q2, Q10 |

#### Ngày 2026-11-25 và 2026-11-26: Mạng affiliate trực tiếp, Chính sách phí, Chính sách thuế

Theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`, khuyến nghị K1–K13.

| Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận | Chỗ sửa trong PRD |
|---|---|---|---|---|
| Phạm vi | (a) mạng cho Nhà bán có website riêng; (b) cả Shop trên Sàn TMĐT; (c) không làm, dựa vào AccessTrade | (a). Sàn TMĐT vẫn đi qua chương trình affiliate của sàn | Nhà bán có website mà chưa có chương trình affiliate là khoảng trống; sàn đã có kênh riêng | §1, §2, §3, §4, §5.19, §9.1 |
| Ghi nhận đơn | (a) chỉ Postback S2S; (b) chỉ plugin; (c) bốn cách: S2S làm nền, plugin, Mã nhúng JS, xác nhận hoặc tải file làm dự phòng | (c), kèm Kiểm tra tích hợp. Mỗi cách là một loại Bộ kết nối; dùng lại khung FR-80 đến FR-88 | S2S tin cậy nhất [M-55][M-56]; plugin hạ rào cản tích hợp; Mã nhúng không giữ được cookie 30 ngày trên Safari [M-53] | FR-86, FR-102 đến FR-107 |
| Thứ tự plugin | (a) WooCommerce trước; (b) Haravan trước; (c) theo K5: WooCommerce và Haravan, rồi Sapo, rồi Shopify | (c). Nhanh.vn và KiotViet không có plugin, dùng S2S hoặc tải file | Hai nguồn thị phần lệch nhau [M-50][M-51]; Nhanh.vn và KiotViet khó gắn `click_id` [M-44][M-46] | FR-104, Q37 |
| Tracking | (a) cookie do JavaScript đặt; (b) cookie first-party do máy chủ đặt; (c) chỉ đọc `landing_site` | (b), ghi `click_id` vào thuộc tính đơn, dự phòng bằng (c). Cookie 30 ngày, trần 90; last click giữa các Sale; `channel` để khử trùng lặp giữa các mạng | Theo K6, K7 và Sản phẩm 4 [M-53][M-56][M-57] | FR-99, FR-102, FR-103 |
| Xác thực postback | Token; HMAC; IP allowlist; Basic Auth | Token bắt buộc; HMAC khuyến nghị; IP allowlist tùy chọn | HMAC trên postback mới thấy ở bước revision của Admitad [M-69] | FR-86, FR-103, NFR-17 |
| Thời hạn khóa đơn | (a) cố định 30 ngày; (b) thời hạn trả hàng + 7 ngày | (b), trần 90 ngày, tự duyệt khi hết hạn (Nhà bán bật hoặc tắt); sau khóa dùng Giao dịch bù trừ | Theo K10 [M-58][M-59][M-60] | FR-108 |
| Thu tiền Nhà bán | (a) chỉ trả trước; (b) chỉ đối soát tháng; (c) cả hai song song; (d) thu qua đơn vị trung gian thanh toán có phép | (c). Tài khoản trả trước có công tắc riêng, tắt nếu ý kiến pháp lý về NĐ 52/2024 bất lợi; không gọi là ví; không rút, không chuyển; hóa đơn mỗi lần nạp. *Trạng thái lúc ra mắt chốt ở B1 bên dưới (bật). Phần "hóa đơn mỗi lần nạp" bị thay bởi B2: mỗi lần nạp có chứng từ nạp tiền, hóa đơn GTGT chỉ trên Doanh thu của nền tảng* | Rủi ro bị coi là thu hộ, chi hộ [M-86][M-87] được giảm theo K2; (d) để dự phòng | FR-91, FR-109 đến FR-111, §7, ĐK-12, R-26 |
| Chi Hoa hồng sale | (a) chi khi đơn được duyệt; (b) chi khi đã nhận tiền của Nhà bán | (b), có trạng thái *Chờ nhãn hàng thanh toán* (K9) | Chủ hệ thống không ứng tiền thay Nhà bán [M-16] | FR-25, FR-113 |
| Cách lấy phí | (a) cộng phí trên hoa hồng; (b) cắt từ hoa hồng; (c) phí cố định; (d) dịch vụ tính phí cấu hình động | (d): Chính sách phí là loại chính sách thứ tư trong Dịch vụ chính sách. Quy tắc gồm bên chịu, sự kiện, cách tính, cơ sở, giới hạn, phạm vi, cờ "hoàn được". Phí chuyển khoản và ngưỡng chi trả của app hoàn tiền chuyển vào khung chung, giữ mặc định cũ | Gồm được cả (a), (b), (c). Biểu khởi điểm 3% GMV hoặc 20% hoa hồng là suy luận từ mốc quốc tế [M-9][M-11][M-12][M-14] | FR-28, FR-29, FR-35, FR-94, FR-95 |
| Thuế | (a) giữ FR-89 mặc định 10% từ 5 triệu đồng/lần; (b) bộ máy thuế có tham số, mặc định không khấu trừ (K1); (c) luôn khấu trừ thay 5% + 5% | (b): Chính sách thuế; mẫu khấu trừ thay và mẫu 10% có sẵn để bật khi cần. FR-89 giữ số cũ, viết lại thành phần thực thi; nội dung mới thay cho bản "Khấu trừ thuế TNCN khi chi trả" có mặc định 10% cho khoản từ 5 triệu đồng/lần | CV 7403 xếp thu nhập affiliate là thu nhập kinh doanh [M-90][M-91]; 10% chỉ cho tiền công [M-20]; khấu trừ thay chưa có nguồn [M-94] | FR-89, FR-96, §7, ĐK-5, ĐK-13, R-19 |
| eKYC Sale | (a) eKYC bắt buộc trước khi cấp link (K3); (b) chưa làm, giữ sẵn chỗ gắn | (b). Anh chấp nhận rủi ro; không phải Điều kiện ra mắt | Nguồn lực của hệ thống mới; research cho rằng Điều 25 bắt buộc từ 01/07/2026 [M-82] | FR-91, FR-100, §7, §9.2, R-25, Q32 |
| Tài khoản của Sale | (a) tài khoản Sale riêng; (b) dùng chung tài khoản Thành viên, đăng ký Hồ sơ Sale | (b) `[ASSUMPTION]` | Ít ma sát. Sổ hoa hồng sale tách khỏi Sổ hoàn tiền để áp thuế theo loại thu nhập (Q40) | §3, §4.1, FR-100, FR-113 |
| Link sàn cho Sale | (a) không cho; (b) chỉ qua MCN, TAP hoặc chấp thuận của Lazada (K4); (c) cờ theo Chương trình, mặc định tắt, Owner bật khi có tư cách hoặc tự chấp nhận rủi ro | (c) | Link phát lại từ tài khoản của Chủ hệ thống có thể bị thu hồi hoa hồng hoặc khóa tài khoản, ảnh hưởng cả app hoàn tiền [M-106][M-110] | FR-85, FR-101, ĐK-14, R-29 |
| Gian lận | (a) K11 nguyên bản, có "một eKYC một tài khoản"; (b) K11 bỏ phần eKYC | (b): thay bằng chống trùng số điện thoại và Tài khoản nhận tiền | Chưa có eKYC | FR-70, FR-116 |
| Tuân thủ | — | Theo K12: sàng lọc Nhà bán theo Điều 25.1.b, quy trình gỡ link, đầu mối trả lời cơ quan TMĐT, Điều khoản Sale theo Điều 26 và Điều 15a Luật Quảng cáo | [M-82][M-83][M-102] | FR-97, FR-100, FR-115, §7 |
| Điều kiện ra mắt | (a) đủ năm mục của K13; (b) bỏ eKYC và hồ sơ đánh giá tác động khỏi danh sách | (b): Tài khoản trả trước khi có ý kiến pháp lý; công văn hỏi thuế; cờ link sàn; Kiểm tra tích hợp cho từng plugin. *Phần Tài khoản trả trước bị thay bởi B1 bên dưới: ĐK-12 là điều kiện để giữ công tắc bật* | Theo nguyên tắc B5: phần chưa đạt ra mắt ở trạng thái tắt. Hồ sơ đánh giá tác động để ở Q41; anh chấp nhận rủi ro bị xử phạt (R-33) | §9.3 ĐK-12 đến ĐK-15, R-33 |

#### Ngày 2026-11-26, sau review lần hai (nhóm B của `review-consolidated-2026-11-26.md`)

Các quyết định này thay cho khuyến nghị của review khi khác nhau.

| Mã | Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận | Chỗ sửa trong PRD |
|---|---|---|---|---|---|
| B1 | Công tắc Tài khoản trả trước lúc ra mắt | (a) tắt cho tới khi có ý kiến luật sư bằng văn bản (khuyến nghị của review và research K2); (b) bật từ ngày đầu, tắt khi có ý kiến bất lợi; (c) bật có giới hạn: chỉ Nhà bán ở *Thử nghiệm nội bộ*, hoặc có trần tiền nạp mỗi Nhà bán | (b). Ý kiến pháp lý không còn là điều kiện bật, mà là điều kiện để giữ công tắc bật. Ý kiến bất lợi thì tắt, và Nhà bán chuyển sang Hợp đồng đối soát theo quy trình đổi hình thức | Anh chấp nhận rủi ro giấy phép NHNN; R-26 nâng lên mức Nghiêm trọng. Nền tảng giữ tiền nạp của Nhà bán khi chưa có ý kiến pháp lý | §2.3 UJ-9, §3, §5.19, §7, §9.3 ĐK-12, R-26, Q30, FR-91, FR-97, FR-109, FR-119 |
| B2 | Mẫu ghi sổ và cách xuất hóa đơn của Mạng trực tiếp | (a) kiểu Awin: ghi doanh thu trên tổng tiền, tự chi Sale theo hợp đồng riêng (khuyến nghị của review và research); (b) kiểu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Phí, Hoa hồng sale là khoản thu để chuyển cho Sale; (c) hoãn chọn, chỉ chạy *Thử nghiệm nội bộ* tới khi kế toán và luật sư trả lời | (b). Hoa hồng sale ghi vào Phải trả Sale, không ghi doanh thu, không có trên hóa đơn GTGT. Mỗi lần nạp có chứng từ nạp tiền thay cho hóa đơn | Thuế chỉ tính trên Phí. Research cảnh báo mẫu này gần thu hộ, chi hộ, và rủi ro áp cho cả Hợp đồng đối soát. Cộng với B1, đây là mức rủi ro giấy phép cao nhất; anh chấp nhận. Với đơn không có Sale, Hoa hồng gốc vẫn là doanh thu của nền tảng `[ASSUMPTION]` | §3, §4.3, §5.19, §7, §9.3 ĐK-13, R-26, Q30, Q31, NFR-4, FR-95, FR-109, FR-111, FR-113, §K.9 |
| B3 | Sale mua qua Link sale hoặc Mã sale của chính mình | (a) chặn: đơn tính như Thành viên mua qua app; (b) cho phép, có Phí phía Sale riêng hoặc tỉ lệ thấp hơn; (c) cho phép, chỉ theo dõi | (a). Nhận diện bằng cùng tài khoản, cùng số điện thoại, hoặc cùng Tài khoản nhận tiền | Giữ biên lợi nhuận: ở ví dụ của FR-95, Chủ hệ thống giữ 25.000đ thay vì 10.000đ. Người mua vẫn được hoàn tiền nên không thấy bị phạt | §2.3 UJ-10, §3, §4.1, FR-100, FR-101, FR-103, FR-112, FR-116, R-28, §K.1, §K.7 |
| B4 | Số CCCD hoặc mã số thuế của Sale cá nhân | (a) bắt buộc khai trước Yêu cầu chi trả đầu tiên, cấu hình đổi được như B13; (b) trường tùy chọn; (c) không thu | (a). Chỉ khai số, không eKYC. Ngưỡng thuế năm tính theo người | Bảng kê thuế đủ trường; một người dùng nhiều tài khoản không né được ngưỡng năm. Thêm dữ liệu nhạy cảm: mã hóa khi lưu, che khi hiển thị | §3, §7, NFR-5, FR-28, FR-70, FR-74, FR-89, FR-96, FR-100, Q29 |
| B5 | Đơn từ Mã nhúng JavaScript | (a) không tự duyệt; chỉ khóa khi Nhà bán xác nhận; quá 90 ngày thì tự hủy; (b) giữ tự duyệt, gắn nhãn "chưa xác thực"; (c) giữ tự duyệt, chỉ thêm biện pháp kỹ thuật; (d) tắt Mã nhúng | (a). Nhà bán xác nhận trong Cổng Nhà bán: từng đơn, hàng loạt, hoặc bằng file khớp mã đơn | Mã của Mã nhúng không giữ kín được, chỉ Nhà bán biết đơn nào là thật. Nhà bán không bị trừ tiền cho đơn không có thật. Nhà bán lười xác nhận thì Sale mất đơn; nhắc việc và SM-C8 theo dõi | §3, FR-22, FR-86, FR-99, FR-105 đến FR-108, FR-116, R-28, §K.2, §K.7 |

### G.3 Đối chiếu tên tính năng trong plan với thuật ngữ PRD

| Tên trong plan | Thuật ngữ và mục trong PRD |
|---|---|
| Smart Deeplink | Link hoàn tiền mở thẳng app Nhà bán (FR-8, FR-9) |
| Quick Cashback Link Converter | Chuyển đổi link nhận hoàn tiền, Trụ cột 1 (§5.2) |
| Flash Sale & Hot Deals Aggregator | Săn Deal, Deal chồng Deal, Trụ cột 2 (§5.3) |
| Price Tracker | Lịch sử giá (FR-41, FR-42) |
| Price Drop Alert | Cảnh báo giá (FR-44, FR-45) |
| Referral Viral Engine | Giới thiệu bạn bè và Chính sách giới thiệu (§5.9, FR-33) |
| Giá thực chi, Giá Siêu Rẻ Kịch Sàn | Giá sau hoàn (§3); nhãn hiển thị không dùng "kịch sàn" (FR-12) |
| Wallet, ví | Sổ hoàn tiền (§3); không phải ví điện tử (§7) |
| Rút tiền | Không có thao tác rút tiền; hệ thống tự tạo Yêu cầu chi trả theo Kỳ chi trả (FR-28, FR-29) |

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

**Ranh giới code:** chỉ ba việc sau cần phát hành phiên bản mới: Bộ kết nối cho một API riêng, kiểu dữ liệu hoặc loại tham số mới, mẫu hoa hồng mới (PRD §5.16).

**Đặc điểm các Lĩnh vực đã khảo sát** *(ví dụ để kiểm tra độ tổng quát của khung, theo research domain; không phải danh sách Lĩnh vực của sản phẩm)*
- Du lịch: giá theo bộ tham số (ngày, số khách); hoa hồng duyệt sau ngày dùng dịch vụ (Agoda chỉ trả cho "Materialized Transaction"; ShopBack ghi Trip.com khoảng 120 ngày sau chuyến đi); trả bằng USD; tỉ lệ hủy cao; quy tắc Reselling. Nếu khung xử lý được du lịch thì phần lớn Lĩnh vực khác là trường hợp đơn giản hơn.
- E-learning, SaaS: chỉ khách mới, chỉ kỳ thuê bao đầu, tạm giữ 30–45 ngày, ít datafeed.
- App: sự kiện cài app hoặc sự kiện trong app, đo qua MMP.
- Tài chính, bảo hiểm: trả số tiền cố định theo lead hoặc eKYC; mặc định chặn.

## J. Danh mục API bên ngoài theo luồng (cho §9.3, FR-86, FR-88)

Mục này liệt kê mọi hệ thống bên ngoài mà các luồng của PRD cần gọi tới, và những gì phải xin hoặc đăng ký trước khi mở từng luồng. Danh mục này bổ sung cho §B (tuyến dữ liệu theo Sàn TMĐT), §C (deeplink), §D (Sub_id), §E (Social Publisher) và §F (chuyển khoản) ở trên, không thay thế các mục đó.

**Quy ước:**
- `[n]` trỏ tới phụ lục nguồn của research kỹ thuật (`technical-affiliate-cashback-feasibility-vn-2026-11-17`). `[D-n]` trỏ tới phụ lục nguồn của research domain (`domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18`).
- Endpoint, tên thao tác và hạn mức chỉ được ghi khi nguồn có ghi. Chỗ nào không rõ thì ghi "?".
- Với nhà cung cấp mà cả hai research đều không nhắc tới (SMS OTP, email, Google, Zalo, Telegram, Web Push, LLM, VietQR), bảng chỉ nêu loại quyền hoặc đăng ký ở mức chung. Việc chọn nhà cung cấp làm ở bước kiến trúc.
- **Trạng thái bằng chứng:**
  - ✔ có tài liệu chính thức của nhà cung cấp;
  - ~ chỉ có nguồn thứ cấp (wrapper, blog, bên thứ ba);
  - ? chưa rõ, chưa nghiên cứu;
  - ✖ không có kênh chính thức (chỉ có đường không chính thức, hoặc research xác nhận là không có).
- Mã dòng `J-x.y` dùng để tham chiếu từ J.2 và J.3.

### J.1 Bảng theo luồng

| Mã | Luồng | Nhà cung cấp / API | Thao tác hoặc endpoint đã biết | Dùng cho FR | Cần xin / đăng ký | Hạn mức, giới hạn đã biết | Bằng chứng | Nguồn |
|---|---|---|---|---|---|---|---|---|
| J-1.1 | 1. Nhận diện link & thông tin Sản phẩm | Shopee Affiliate Open API (GraphQL, `open-api.affiliate.shopee.vn`) | `productOfferV2`: tìm theo từ khóa, `shopId` hoặc `itemId`; trả tên, ảnh, giá min/max, % giảm, lượng bán, tỉ lệ Hoa hồng, tên Shop, `offerLink` | FR-5, FR-6, FR-7, FR-49, FR-69 | Tài khoản Shopee Affiliate (không cần là người bán), rồi xin quyền Open API. Quyền cấp theo từng tài khoản và có thể bị từ chối | Mã lỗi 10031/10033/10034/10035 (từ chối, đóng băng, blacklist); 10030 là lỗi giới hạn tần suất. Số kết quả mỗi lần: mặc định 10, mức tối đa chưa có nguồn chính thức ([2] ghi khoảng 50, wrapper [99] ghi 500). Tài liệu chính thức nằm sau trang đăng nhập | ~ | [1][2][99] |
| J-1.2 | 1. Nhận diện link | Chuyển hướng HTTP của link rút gọn Nhà bán (không phải API) | `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`. Shopee TH đi qua `an_redir?origin_link=<URL đích>`, URL sản phẩm kết thúc bằng `-i.<shopid>.<itemid>`. Link `vt.tiktok.com` có thể phải mở bằng trình duyệt mới lấy được link gốc | FR-5 | Không cần đăng ký. Cần chạy `curl -IL` trên link thật lấy từ dashboard affiliate | Chưa rõ chuyển hướng bằng 30x hay JS | ? | [45][50] |
| J-1.3 | 1. Thông tin Sản phẩm (Lazada) | AccessTrade VN Publisher API | `/v1/datafeeds` (giá, giá khuyến mại, % giảm, ngành, `update_time`, link affiliate); `product_detail` (có trường `brand`) | FR-6, FR-7, FR-49 | Tài khoản publisher AccessTrade, khóa API, được duyệt vào chiến dịch Lazada | Không tìm theo từ khóa; không có lượt bán, rating, GTIN hay model; `brand` thường để trống. Mức 10 request/phút có nguồn cho `/v1/transactions` [25]; các endpoint khác: ? | ✔ | [13][100][102] |
| J-1.4 | 1. Thông tin Sản phẩm (TikTok Shop) | AccessTrade VN API v2 | `tiktokshop_product_feeds` (`title_keywords`; trả giá gốc, giá bán, hoa hồng, `units_sold`, `category_chains` 3 cấp) | FR-6, FR-7, FR-49 | Như J-1.3, thêm chiến dịch TikTok Shop | `units_sold` bị ẩn nếu creator không cho chia sẻ dữ liệu; không có rating | ✔ | [12][79] |
| J-1.5 | 1. Thông tin Sản phẩm (TikTok Shop) | TikTok Shop Affiliate API (của TikTok) | Tìm sản phẩm, sinh link, tra đơn (tên endpoint: ?) | FR-6, FR-8, FR-20 | ? | Không nguồn nào xác nhận API mở cho Việt Nam | ? | [15] |
| J-1.6 | 1. Thông tin Sản phẩm (Tiki) | `tiki.vn/api/v2/products` (không chính thức) | Trả sản phẩm và giá khi không xác thực | — (không dùng, PRD NFR-12, B6) | Không có kênh đăng ký | Chỉ dùng được ở lưu lượng thấp; dễ gãy | ✖ | [3] |
| J-2.1 | 2. Sinh Link hoàn tiền (Shopee) | Shopee Affiliate Open API | Mutation `generateShortLink`, tối đa 5 `subIds` | FR-8, FR-53, FR-82 | Như J-1.1 | Giới hạn độ dài và ký tự của sub_id chưa rõ (xem §D). Cookie 7 ngày, cả app và web. Chỉ link do hệ thống affiliate sinh mới được tính Hoa hồng | ~ | [1][24][53] |
| J-2.2 | 2. Sinh Link hoàn tiền (Lazada và chiến dịch AccessTrade khác) | AccessTrade VN API | Tạo link tracking, nhận `sub1`–`sub4` | FR-8, FR-53, FR-82 | Như J-1.3, cho từng chiến dịch | Độ tin cậy trung bình về sub1–sub4. Trang chính sách đối soát nhắc chiến dịch Shopee, Lazada, Tiki [29], nhưng mục lục tài liệu API không có Shopee [81] | ✔ | [56][29][81] |
| J-2.3 | 2. Sinh Link hoàn tiền (TikTok Shop) | AccessTrade VN API v2 | Create link v2, nhận `sub1`–`sub4` | FR-8, FR-53 | Như J-1.4 | ? | ✔ | [80] |
| J-2.4 | 2. Sinh Link hoàn tiền (TikTok Shop, dự phòng) | Ecomobi LinkShare / Non-account | Website tham gia mà không cần tài khoản TikTok (endpoint: ?) | FR-8, FR-53 | Tài khoản Ecomobi | Hoa hồng 5–20% tùy sản phẩm; cấm bán lại, spam, cookie dropping; không nói gì về cashback | ~ | [20] |
| J-2.5 | 2. Deeplink mở app | Universal Link (iOS) / App Link (Android) của chính link rút gọn affiliate (không phải API) | Không có thao tác API. Shopee dùng hạ tầng deeplink riêng để đưa người dùng từ link vào app | FR-9 | Không cần đăng ký. Cần đơn thử thật trên Safari iOS, Chrome Android, trình duyệt trong Zalo và trong Facebook, cho từng Nhà bán | Không có bằng chứng custom scheme (`shopee://`, `lazada://`) giữ được attribution | ✖ (với custom scheme) / ? (với Universal/App Link) | [46][53] |
| J-3.1 | 3. Đồng bộ đơn (Shopee) | Shopee Affiliate Open API | `conversionReport`: sub_id trong `utmContent`, `orderStatus` (UNPAID/PENDING/COMPLETED/CANCELLED), `fraudStatus`, `itemTotalCommission`; mỗi dòng là một cặp đơn + sản phẩm | FR-20, FR-21, FR-22, FR-56 | Như J-1.1 | Tối đa 500 dòng mỗi trang; `scrollId` hết hạn sau 30 giây và chỉ dùng một lần; mã 10030 là lỗi giới hạn tần suất; **không có webhook**, chỉ polling | ✔ (sự tồn tại của báo cáo [28]) / ~ (chi tiết trường) | [1][28][30] |
| J-3.2 | 3. Đối soát (Shopee) | Shopee Affiliate Open API | `validatedReport`: các dòng đã được duyệt để trả tiền | FR-22, FR-23, FR-25 | Như J-1.1 | Lịch trả tiền hằng tháng chỉ có nguồn blog. Cơ chế thu hồi sau khi đã trả cần xác minh trên dashboard [52] | ✔ / ~ | [1][28][52] |
| J-3.3 | 3. Đồng bộ đơn (AccessTrade) | AccessTrade VN API | `/v1/transactions`: lọc theo `utm_*`, `status` (0 chờ, 1 duyệt, 2 hủy), `since`/`until`, `update_time_start`/`update_time_end` để đồng bộ tăng dần | FR-20, FR-21, FR-22, FR-23 | Như J-1.3 | 10 request/phút | ✔ | [25] |
| J-3.4 | 3. Đồng bộ đơn (AccessTrade, đẩy) | Postback AccessTrade | Gửi khi phát sinh hoặc khi duyệt/hủy, thử lại 3 lần | FR-20 | Hỏi AccessTrade VN có hỗ trợ postback cho publisher VN không | Trang mô tả là trang ACCESSTRADE toàn cầu; mục lục tài liệu VN không có postback | ? (cho VN) | [26][81] |
| J-3.5 | 3. Đối soát tiền về (AccessTrade) | Chính sách thanh toán AccessTrade (không có API đã biết) | Chỉ trả khoản "được duyệt", tối thiểu 200.000đ, trả ngày 18 và 25 hằng tháng | FR-23, FR-25 | Như J-1.3; khai thông tin nhận tiền với AccessTrade (chi tiết: ?) | Đối soát 2–4 tháng theo trang chính sách, 2–3 tháng theo FAQ; dùng 2–4 tháng. API lấy số tiền thực trả: ? (FR-23 cho Kế toán nhập tay) | ✔ (chính sách) / ? (API) | [29][19] |
| J-3.6 | 3. Đồng bộ đơn (Involve Asia) | Postback Involve Asia | Postback với `{aff_sub}`–`{aff_sub5}` | FR-20, FR-21 | Tài khoản publisher Involve Asia | ? | ✔ | [27] |
| J-3.7 | 3. Đồng bộ đơn (Ecomobi) | Báo cáo đơn Ecomobi | ? (PRD §4.3 có nêu "báo cáo đơn", research không có tài liệu) | FR-20 | Như J-2.4 | TikTok Shop xác nhận hoa hồng khoảng 21–30 ngày sau đơn (nguồn thứ cấp) | ? | [20][31] |
| J-3.8 | 3. Đồng bộ đơn (mạng chưa có API) | Bộ kết nối chung: nhập file đối soát CSV/Excel (không phải API) | Theo bảng ánh xạ cột (FR-86) | FR-20, FR-86 | Xin mẫu file báo cáo của từng mạng | ? | ? | — |
| J-4.1 | 4. Deal (Shopee) | Shopee Affiliate Open API | `productOfferV2` có % giảm, giá min/max; tham số `listType` 0–5 là đầu mối mới, chưa rõ nghĩa | FR-11, FR-12, FR-14 | Như J-1.1 | Không có trường hay query nào cho flash sale | ~ | [1][14][99] |
| J-4.2 | 4. Flash sale (Shopee) | Endpoint web không chính thức `shopee.vn/api/v4/flash_sale/flash_sale_get_items`; tầng SEO/SSR (theo Apify xtracto) | Trả itemid, shopid, % giảm, giá gốc khi không đăng nhập (tại thời điểm thử) | FR-11, FR-12 | Không có kênh đăng ký | Có thể bị chặn bất cứ lúc nào; **không dùng** (PRD NFR-12) | ✖ | [5][9] |
| J-4.3 | 4. Deal (AccessTrade) | AccessTrade VN API | `offers_informations`: thông tin khuyến mại ở cấp chiến dịch và coupon | FR-11, FR-46 | Như J-1.3 | Không có flash sale; mục lục tài liệu không có endpoint flash sale | ✔ | [14][81] |
| J-4.4 | 4. Deal (Lazada, TikTok Shop) | AccessTrade VN `/v1/datafeeds`, `tiktokshop_product_feeds` | Giá khuyến mại, % giảm (Lazada); giá gốc, giá bán (TikTok Shop) | FR-11, FR-14 | Như J-1.3, J-1.4 | Không có thời điểm bắt đầu/kết thúc deal hay tỉ lệ đã bán: ? (không nguồn nào ghi) | ✔ | [100][79] |
| J-5.1 | 5. Tìm kiếm & so sánh giá (Shopee) | Shopee Affiliate Open API | `productOfferV2` theo từ khóa | FR-10, FR-16, FR-17 | Như J-1.1 | Như J-1.1 | ~ | [1][2][99] |
| J-5.2 | 5. Tìm kiếm (TikTok Shop) | AccessTrade VN API v2 | `tiktokshop_product_feeds` theo `title_keywords` | FR-16, FR-17 | Như J-1.4 | Không lọc được theo ngành, chỉ theo từ khóa | ✔ | [12][79] |
| J-5.3 | 5. Tìm kiếm (Lazada) | AccessTrade VN `/v1/datafeeds` | Không có tham số từ khóa; phải tự lập chỉ mục rồi tìm trên chỉ mục | FR-16 (nhánh "chỉ mục tự lưu") | Như J-1.3 | Như J-1.3 | ✔ | [13][100] |
| J-5.4 | 5. Tìm kiếm (Lazada, không dùng) | JSON tìm kiếm web Lazada `lazada.vn/catalog/?ajax=true` | Trả giá khi gọi một lần | — (không nên dùng) | Không có kênh đăng ký | Gọi nhiều bị captcha x5sec / chuyển hướng 302; điều khoản Sponsored Services Lazada VN cấm cào khi chưa được phép | ✖ | [6][10][11][85] |
| J-5.5 | 5. Tìm kiếm (Tiki) | `tiki.vn/api/v2/products` (không chính thức) | Như J-1.6 | — (không dùng, PRD NFR-12, B6) | Không có | Như J-1.6 | ✖ | [3] |
| J-6.1 | 6. Voucher (AccessTrade) | AccessTrade VN API | `offers_informations` (coupon ở cấp chiến dịch) | FR-46, FR-48, FR-82 | Như J-1.3 | ? | ✔ | [14] |
| J-6.2 | 6. Voucher (Shopee, Lazada, TikTok Shop, Tiki) | Không tìm thấy API Voucher của Sàn TMĐT | — | FR-46 | — | Research không có nguồn nào về API Voucher của Sàn TMĐT; hiện chỉ có nhập tay trong CMS (FR-47) | ? | — |
| J-6.3 | 6. Voucher (ngoài TMĐT) | Chương trình trên Impact (edX), Indoleads (Gitiho) | edX chấp nhận site coupon (hoa hồng 5%); Gitiho không cho dùng mã giảm giá. Feed voucher: ? | FR-46, FR-82 | Như J-14.7, J-14.10 | — | ✔ (điều khoản chương trình) / ? (feed) | [D-32][D-36] |
| J-7.1 | 7. Lịch sử giá & Cảnh báo giá | Không có API lịch sử giá ở nguồn nào; hệ thống tự ghi mốc giá từ các API ở luồng 1, 4, 5 | Tự lưu snapshot giá (FR-41) | FR-41, FR-42, FR-43, FR-44, FR-45 | Như các API nguồn | Agoda cấm bản sao tĩnh nội dung Agoda; lịch sử giá Agoda cần đối chiếu điều khoản API trước khi làm | ✖ (API riêng) | [D-18] |
| J-8.1 | 8. Tín hiệu xu hướng (Shopee) | Shopee Affiliate Open API | `productOfferV2`: lượng bán tích lũy, rating, % giảm, `categoryIds`; sắp theo lượt bán (`sortType=2`) hoặc hoa hồng (`sortType=5`) | FR-77, FR-79 | Như J-1.1 | Tối đa 500 kết quả (wrapper, endpoint Brazil); không có tốc độ bán (phải tự lưu snapshot); không có bảng xếp hạng ngành | ~ | [99][1] |
| J-8.2 | 8. Tín hiệu xu hướng (TikTok Shop) | AccessTrade VN API v2 | `tiktokshop_product_feeds`: `units_sold`, sắp BEST_SELLERS hoặc HIGH_COMMISSION_RATE, `category_chains` | FR-77, FR-79 | Như J-1.4 | `units_sold` có thể bị ẩn; không có rating; không lọc theo ngành | ✔ | [79] |
| J-8.3 | 8. Tín hiệu xu hướng (Lazada) | AccessTrade VN `/v1/datafeeds` | Giá, giá khuyến mại, % giảm, ngành, `update_time` | FR-77 | Như J-1.3 | Không có lượt bán, rating, thương hiệu | ✔ | [100] |
| J-8.4 | 8. Tín hiệu xu hướng (mọi Nhà bán trên AccessTrade) | AccessTrade VN API | `/v1/top_products`: khoảng 50 sản phẩm "bán chạy" theo Nhà bán và khoảng ngày | FR-77 | Như J-1.3 | Không rõ căn cứ xếp hạng (nhiều khả năng là đơn trong mạng AccessTrade) | ✔ | [101] |
| J-8.5 | 8. Media cho Bài đăng | Trường media trong feed/API của Sản phẩm | Có trả URL video không: ? | FR-49, FR-77, FR-78 | Như các API nguồn | Cần xác minh từng kênh (§E) | ? | — |
| J-9.1 | 9. Social Publisher: Facebook Page | Meta Graph API v27.0 (Pages API) | Đăng bài link, bài ảnh; đặt lịch từ 10 phút tới 30 ngày; đọc tương tác. Quyền `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_read_user_engagement`; thêm `publish_video` nếu đăng video | FR-55, FR-56, FR-62 | App trên Meta for Developers. Người cấp token phải có quyền tạo nội dung, quản lý và kiểm duyệt trên Page. Standard Access được cấp tự động cho người có vai trò trong app, không cần App Review; suy ra khi chỉ đăng Page của chính chủ thì có thể không cần App Review hay xác minh doanh nghiệp *(chưa xác minh)*. Phải dùng Fan Page, không dùng trang cá nhân (Lazada khoản 14) | Meta cấm đăng tự động với tần suất rất cao, cấm link gây hiểu lầm; không có con số ngưỡng tần suất | ✔ | [58][59][60][68][16] |
| J-9.2 | 9. Social Publisher: Instagram | Instagram Content Publishing API | Ảnh JPEG, carousel tối đa 20 mục, Reels, Story | FR-55, FR-62 | Tài khoản Instagram Business hoặc Creator; dùng app Meta như J-9.1 | Tài liệu ghi lúc 100, lúc 50 bài/24 giờ; tính 50. Link trong caption không bấm được (nguồn bên thứ ba) | ✔ (API) / ~ (link) | [61][62] |
| J-9.3 | 9. Social Publisher: Instagram | Công cụ affiliate Shopee trên Instagram tại VN (từ 07/2026) | Nhận Hoa hồng qua Reels và bài Feed; có API hay không: ? | FR-53, FR-55 | ? | Một nguồn | ~ | [76] |
| J-9.4 | 9. Social Publisher: TikTok | TikTok Content Posting API (Direct Post) | Đăng video và bài ảnh; cờ "nội dung quảng bá" và `is_aigc` | FR-55 (bản đầu đăng tay, §9.2), FR-52 | App trên TikTok for Developers; xác minh domain chứa ảnh; qua audit để đăng công khai | Chưa audit: chỉ `SELF_ONLY`, tài khoản để riêng tư, tối đa 5 người dùng/24 giờ. Khoảng 15 bài/creator/ngày; 6 request/phút/token. Bắt buộc xem trước, tự chọn chế độ hiển thị và đồng ý từng bài. Cấm app chèn thương hiệu, logo, watermark. Chưa xác nhận mở cho tài khoản VN | ✔ | [63][64][65] |
| J-9.5 | 9. Social Publisher: TikTok | Luồng gửi bản nháp (`video.upload`) | Chưa xác minh có tránh được yêu cầu audit không | FR-55 | Như J-9.4 | Link trong caption không bấm được; link ở bio cần 1.000 follower hoặc tài khoản doanh nghiệp đã đăng ký (nguồn thứ cấp) | ? | [66] |
| J-10.1 | 10. Đăng nhập: OTP SMS | Chọn nhà cung cấp ở bước kiến trúc | Gửi OTP đăng ký, đăng nhập, xác nhận đổi Tài khoản nhận tiền | FR-1, FR-3 | Tài khoản nhà cung cấp và khóa API. Có thể phải đăng ký tên người gửi (brandname) với nhà mạng, tùy nhà cung cấp *(chưa có nguồn, cần xác minh)* | ? | ? | — |
| J-10.2 | 10. Đăng nhập: email | Chọn nhà cung cấp ở bước kiến trúc | Gửi email xác thực | FR-1 | Tài khoản nhà cung cấp, khóa API, xác minh tên miền gửi thư | ? | ? | — |
| J-10.3 | 10. Đăng nhập: Google | Google Sign-In (OAuth) | Đăng nhập bằng Google | FR-1 | Tạo OAuth client và khai báo màn hình đồng ý trên Google Cloud *(mức chung, research không đề cập)* | ? | ? | — |
| J-10.4 | 10. Định danh điện tử (sau này) | eKYC, chọn nhà cung cấp nếu cần | — | (ngoài phạm vi bản đầu, §9.2; R-18) | Chưa cần ở bản đầu. Luật 122/2025 Điều 25 có thể buộc eKYC nếu Thành viên chia sẻ link hoặc mã *(suy luận)* | — | ? | [89][91] |
| J-11.1 | 11. Thông báo: email | Chọn nhà cung cấp ở bước kiến trúc (dùng chung J-10.2) | Thông báo đơn, chi trả, đổi Tài khoản nhận tiền | FR-3, FR-57, FR-58 | Như J-10.2 | ? | ? | — |
| J-11.2 | 11. Thông báo: Web Push | Web Push của trình duyệt | Cảnh báo giá, thông báo đơn | FR-45, FR-57, FR-58 | Cặp khóa ký gửi push của máy chủ *(mức chung)* | iOS chỉ nhận khi PWA đã được thêm ra màn hình chính (PRD §4.3) | ? | — |
| J-11.3 | 11. Thông báo: Zalo | Zalo OA / ZNS | Cảnh báo giá, thông báo đơn và chi trả | FR-45, FR-57, FR-58 | Tài khoản Zalo OA; đăng ký ZNS và duyệt mẫu tin *(mức chung, chưa có nguồn)* | Thông báo chủ động có thể phải dùng tin mẫu trả phí (giả định của PRD §4.3) | ? | — |
| J-11.4 | 11. Thông báo: Telegram | Telegram Bot | Cảnh báo giá, thông báo đơn | FR-45, FR-57 | Tạo bot, lấy token bot *(mức chung)* | ? | ? | — |
| J-12.1 | 12. Chi trả: mã QR | VietQR / NAPAS 247; chọn cách sinh ở bước kiến trúc (tự sinh theo đặc tả hay dùng dịch vụ) | Sinh mã QR chuyển khoản cho từng Yêu cầu chi trả, nội dung chứa mã yêu cầu | FR-30, FR-89 | Lấy đặc tả hoặc tài khoản dịch vụ sinh QR *(mức chung, research không đề cập)* | ? | ? | — (§F) |
| J-12.2 | 12. Chi trả: danh sách ngân hàng | Chưa xác định nguồn | Danh sách ngân hàng cho Thành viên chọn khi khai Tài khoản nhận tiền | FR-2, FR-3 | Chốt nguồn danh sách ở bước kiến trúc (có thể dùng chung danh mục với J-12.1) | ? | ? | — |
| J-12.3 | 12. Chi trả: file lô | Ngân hàng của Chủ hệ thống (thao tác tay, không tích hợp API ở bản đầu) | File chuyển khoản hàng loạt; nhập lại file kết quả | FR-29, FR-30 | Chọn ngân hàng; xin mẫu file nhập hàng loạt và file kết quả của ngân hàng đó | Chưa biết Chủ hệ thống dùng ngân hàng nào (§F) | ? | — |
| J-12.4 | 12. Chi trả tự động (sau này) | API ngân hàng, cổng chi hộ, MoMo | — | (ngoài phạm vi bản đầu, §9.2) | — | Research gợi ý chi qua bên chi hộ để giảm việc tự lưu số tài khoản *(suy luận)* | ? | R6, R16 trong research kỹ thuật |
| J-13.1 | 13. AI soạn bài & kiểm tra rủi ro | Nhà cung cấp LLM, chọn ở bước kiến trúc | AI làm mượt, gợi ý bản nháp, kiểm tra rủi ro | FR-50, FR-51, FR-52 | Tài khoản, khóa API, điều khoản xử lý dữ liệu của nhà cung cấp. Không gửi dữ liệu cá nhân Thành viên. Nếu có dữ liệu cá nhân lưu hoặc xử lý ở nước ngoài thì có thủ tục chuyển dữ liệu xuyên biên giới [95] | Nội dung có AI phải gắn nhãn [74][75] | ? | [74][75][95] |
| J-13.2 | 13. AI ghép Nhóm sản phẩm tương đương | Nhà cung cấp LLM hoặc cross-encoder, chọn ở bước kiến trúc | Xác minh từng cặp ứng viên | FR-10, FR-17, FR-19 | Như J-13.1 | GPT-4o đạt 81,6 F1 zero-shot, 87,1 F1 khi fine-tune (bộ 80% ca khó); chưa có benchmark tiếng Việt | ? (nhà cung cấp) / ✔ (benchmark) | [103][104][105] |
| J-14.1 | 14. Ngoài TMĐT: Agoda | Agoda Affiliate Lite API | Bắt buộc ngày nhận và trả phòng; số khách là tham số; trả `dailyRate`, `crossedOutRate`, `discountPercentage` và landing URL có `cid` | FR-6, FR-8, FR-11, FR-16, FR-41, FR-83 | Tài khoản đối tác Agoda (chương trình trực tiếp), khóa API. Rà điều khoản cashback (đặt *Cấm* nếu cấm rõ, PRD FR-85). Agoda yêu cầu affiliate có đủ giấy phép cần thiết (khoản 6.1(iv)) | Tài liệu năm 2018, chưa rõ còn hiệu lực. Chỉ được so sánh giá qua API, cấm cào, phải xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất | ✔ (cũ) | [D-18][D-19] |
| J-14.2 | 14. Ngoài TMĐT: Agoda | Agoda Availability Search API | Tìm phòng trống (chi tiết: ?) | FR-16, FR-83 | Như J-14.1 | ? | ✔ (trích đoạn) | [D-20] |
| J-14.3 | 14. Ngoài TMĐT: Agoda đối soát | Thỏa thuận affiliate Agoda v.2023 (API báo cáo/postback: ?) | Chỉ trả cho "Materialized Transaction" (khách đã ở xong) | FR-20, FR-22, FR-87 | Như J-14.1 | Trả cuối tháng sau tháng trả phòng; giao dịch Agency thêm 60 ngày; tối thiểu US$200; trả bằng USD; hoa hồng 4/4,5/5% theo bậc | ✔ (điều khoản) / ? (API) | [D-18] |
| J-14.4 | 14. Ngoài TMĐT: Traveloka | Partnerize | Link, banner, widget; trang chính thức không nêu API hay feed | FR-8, FR-82 | Tài khoản Partnerize, được duyệt vào chương trình Traveloka; rà điều khoản cashback (đặt *Cấm* nếu cấm rõ, PRD FR-85) | Chỉ trả đặt chỗ hoàn tất, không bị hủy; trả hằng tháng. Sub-ID, postback: ? | ✔ (trang chương trình) / ? (API) | [D-24] |
| J-14.5 | 14. Ngoài TMĐT: Booking.com | CJ | Link, banner; Demand API chưa được kiểm tra | FR-8, FR-82 | Tài khoản CJ | Không công bố mức hoa hồng | ✔ (trang chương trình) / ? (API) | [D-21][D-22] |
| J-14.6 | 14. Ngoài TMĐT: Trip.com, Klook | Trip.com trực tiếp, Awin; Klook trực tiếp, Involve Asia | ? | FR-8, FR-82 | Tài khoản ở kênh tương ứng | Trip.com "tới 7%"; xác nhận cashback khoảng 120 ngày sau chuyến đi (theo ShopBack). Klook: chỉ có nguồn thứ cấp | ? | [D-26][D-27][D-28][D-30] |
| J-14.7 | 14. Ngoài TMĐT: Impact (Coursera, edX, Udemy, ELSA) | Impact | Coursera có "product merchandiser field" cập nhật hằng ngày qua Impact. API Impact: chưa nghiên cứu | FR-6, FR-8, FR-20, FR-82 | Tài khoản publisher Impact; xin duyệt từng chương trình; hỏi quyền cashback | Coursera 15–45%, cookie 30 ngày; edX 5%/10%, cookie 60 ngày; Udemy 10%, cookie 7 ngày (trích đoạn) | ✔ (điều khoản chương trình) / ? (API) | [D-31][D-32][D-33][D-34] |
| J-14.8 | 14. Ngoài TMĐT: Involve Asia | Involve Asia | Postback `{aff_sub}`–`{aff_sub5}` (J-3.6); "Cashback & Loyalty" là một promotion method, advertiser đánh dấu cho phép theo từng offer | FR-20, FR-85 | Tài khoản publisher; chọn promotion method cashback ở từng offer | Có offer VN mảng TMĐT, thời trang (nguồn 2022); du lịch mang tính khu vực | ✔ | [27][D-5][D-6][D-7] |
| J-14.9 | 14. Ngoài TMĐT: Admitad | Admitad | Cashback là một loại traffic; advertiser đặt từng nguồn "Allowed" hoặc "Needs approval" | FR-85 | Tài khoản publisher; khai loại traffic cashback | Hành động từ nguồn bị cấm bị từ chối | ✔ | [D-9][D-10] |
| J-14.10 | 14. Ngoài TMĐT: Indoleads (ELSA, Gitiho) | Indoleads | Không có feed, không cho deeplink | FR-8, FR-82 | Tài khoản publisher Indoleads | Cookie 30 ngày; tạm giữ 45 ngày (ELSA), 30 ngày (Gitiho) | ✔ (trang của mạng, nguồn 2025) | [D-35][D-36] |
| J-14.11 | 14. Ngoài TMĐT: Unica | Hệ thống affiliate riêng của Unica | `getToken`, `getCourseList` (theo plugin bên thứ ba) | FR-6, FR-16 | Tài khoản affiliate Unica | Không có tài liệu công khai | ~ | [D-37] |
| J-14.12 | 14. Ngoài TMĐT: app | MMP Airbridge (qua chiến dịch app AccessTrade) | Postback sự kiện cài app, sự kiện trong app | FR-20, FR-87 (M9) | Như J-1.3, chiến dịch app | AppsFlyer, Adjust: chỉ một trích đoạn | ~ | [D-39] |

### J.2 Việc cần xin trước, theo thứ tự nên làm

Cột "Chặn luồng tiền" đánh dấu những việc mà nếu chưa xong sẽ làm đứng một trong ba khâu: **sinh link**, **đồng bộ đơn**, **chi trả**.

| # | Việc cần xin hoặc đăng ký | Mở khóa dòng | Chặn luồng tiền | Ghi chú |
|---|---|---|---|---|
| 1 | **Shopee Affiliate:** đăng ký tài khoản, xin quyền Open API. Ngay khi vào được dashboard: đọc toàn văn điều khoản (cashback, "Hành Vi Bị Cấm", quyền dùng media), xem Trần hoa hồng hiện hành, thử giới hạn sub_id, hỏi Shopee bằng văn bản về cashback (không chặn bật hoàn tiền, PRD FR-85) | J-1.1, J-2.1, J-3.1, J-3.2, J-4.1, J-5.1, J-8.1 | **Sinh link, đồng bộ đơn** (Shopee) | Quyền cấp theo tài khoản, có thể bị từ chối hay blacklist [1]. R3; §13 Q1, Q7 |
| 2 | **AccessTrade VN:** tài khoản publisher, khóa API; xin vào chiến dịch Lazada, TikTok Shop; hỏi có chiến dịch Tiki không; hỏi postback cho VN; hỏi cashback theo từng chiến dịch; khai thông tin nhận tiền | J-1.3, J-1.4, J-2.2, J-2.3, J-3.3–J-3.5, J-4.3, J-4.4, J-5.2, J-5.3, J-6.1, J-8.2–J-8.4 | **Sinh link, đồng bộ đơn** (Lazada, TikTok Shop); nhận tiền từ kênh (ngưỡng 200.000đ, ngày 18 và 25) | 3/4 Sàn TMĐT đi qua một API đối soát. Điều khoản chiến dịch chỉ xem được khi đã đăng nhập |
| 3 | **Rà điều khoản cashback** của từng Chương trình (Lazada khoản 50, Shopee, từng chiến dịch AccessTrade); không bắt buộc văn bản cho phép | (FR-85 cho mọi dòng sinh link) | Không chặn: Quyền hoàn tiền mặc định *Cho phép*; chỉ đặt *Cấm* khi điều khoản cấm rõ (FR-85) | Lazada yêu cầu duyệt rõ ràng [16]; anh chấp nhận rủi ro bị thu hồi Hoa hồng (PRD R-1). §13 Q1 không chặn ra mắt |
| 4 | **Kiểm thử attribution** bằng đơn thật trên Safari, Chrome, Zalo, Facebook cho từng Nhà bán, ngay khi có việc 1 và 2 | J-1.2, J-2.5 | **Sinh link** (điều kiện phát hành FR-9, FR-80) | Không phải đăng ký, nhưng chỉ làm được sau việc 1 và 2. Chạy kèm `curl -IL` trên link rút gọn thật |
| 5 | **Nhà cung cấp SMS OTP** (và brandname nếu cần) | J-10.1 | **Chi trả** (gián tiếp: FR-3 đổi Tài khoản nhận tiền cần OTP); chặn đăng ký bằng số điện thoại | Chọn ở bước kiến trúc |
| 6 | **Chuẩn bị chi trả:** chọn ngân hàng của Chủ hệ thống, xin mẫu file lô và file kết quả; chốt cách sinh VietQR và nguồn danh sách ngân hàng | J-12.1, J-12.2, J-12.3 | **Chi trả**; danh sách ngân hàng còn chặn bước đăng ký (FR-2) | §F đang là `[ASSUMPTION]` |
| 7 | **Hồ sơ đi kèm chi tiền thật** (không phải API): đăng ký hộ kinh doanh hoặc công ty (R9); DPIA nộp A05 vì lưu số tài khoản từ lúc đăng ký (R16); ý kiến kế toán hoặc luật sư về thuế và "số dư phải trả" (§13 Q2) | — | **Chi trả** | Research xếp các việc này "trước khi chi tiền thật" / "trước khi ra mắt". Agoda cũng yêu cầu affiliate có đủ giấy phép (khoản 6.1(iv)) [D-18] |
| 8 | **Email và Google:** tài khoản nhà cung cấp email, xác minh tên miền gửi; OAuth client Google | J-10.2, J-10.3, J-11.1 | — | Chặn hai cách đăng ký còn lại của FR-1 |
| 9 | **Meta:** Fan Page (không dùng trang cá nhân), app Meta for Developers, vai trò trên Page và các quyền `pages_*`; tài khoản Instagram Business hoặc Creator; khai báo Fan Page và Instagram với Shopee, Lazada, AccessTrade (FR-62) | J-9.1, J-9.2, J-9.3 | — | Có thể không cần App Review khi chỉ đăng Page chính chủ *(chưa xác minh)* [60] |
| 10 | **Nhà cung cấp LLM:** tài khoản, khóa API, điều khoản xử lý dữ liệu | J-13.1, J-13.2 | — | Chọn ở bước kiến trúc. Cũng dùng cho ghép nhóm (FR-19) |
| 11 | **Kênh thông báo:** Zalo OA và ZNS (duyệt mẫu tin), Telegram bot, khóa Web Push | J-11.2, J-11.3, J-11.4 | — | Thông báo tiền và bảo mật phải tới ít nhất một kênh đã xác thực (FR-57); email ở việc 8 đủ cho yêu cầu này |
| 12 | **Ecomobi** (dự phòng cho TikTok Shop) | J-2.4, J-3.7 | Sinh link, đồng bộ đơn (chỉ khi dùng làm kênh dự phòng) | Cần hỏi API báo cáo đơn |
| 13 | **Kênh affiliate cho Tiki** (AccessTrade? CityAds?) | J-1.6, J-5.5 | **Sinh link, đồng bộ đơn** (Tiki) | Chưa có kênh thì Tiki chưa được cấu hình trên nền tảng (R-6, §13 Q5) |
| 14 | **Ngoài TMĐT, khi mở từng Lĩnh vực** (FR-88): Partnerize (Traveloka); Agoda Partners + khóa API + rà điều khoản cashback; Involve Asia; Impact; Indoleads; CJ; Awin | J-14.1–J-14.12 | **Sinh link, đồng bộ đơn** của Chương trình tương ứng | Điều khoản phần lớn phải đăng nhập mới đọc được; chạy Refresh research sau khi có tài khoản (§13 Q18) |
| 15 | **TikTok for Developers:** đăng ký app, xác minh domain, qua audit | J-9.4, J-9.5 | — | Ngoài phạm vi bản đầu (§9.2); bản đầu tải gói bài về đăng tay |

### J.3 Lỗ hổng: luồng chưa có API chính thức

| # | Lỗ hổng | Luồng và FR bị ảnh hưởng | Hiện trạng bằng chứng | Hướng xử lý đã có |
|---|---|---|---|---|
| G1 | **Flash sale:** không Sàn TMĐT nào có API flash sale chính thức; mục lục AccessTrade cũng không có | 4 (FR-11, FR-12) | Shopee chỉ có endpoint không chính thức và tầng SSR [5][9]; `listType` của Shopee chưa rõ nghĩa | Không dùng endpoint không chính thức (NFR-12); Deal flash sale nhập tay trong CMS, tự ẩn Deal sai (FR-14, FR-15, FR-68) |
| G2 | **Tiki:** không có API affiliate, datafeed hay kênh sinh link đã xác nhận | 1, 2, 3, 5, 8 cho Tiki | Chỉ có `tiki.vn/api/v2/products` không chính thức [3]; AccessTrade không có feed Tiki [100] | Tiki chưa được cấu hình cho tới khi có Chương trình (B6, R-6, §13 Q5) |
| G3 | **Postback AccessTrade cho VN:** chưa có tài liệu | 3 (FR-20) | Chỉ có trang toàn cầu [26]; mục lục VN không có [81] | Polling `/v1/transactions` trong giới hạn 10 request/phút [25] |
| G4 | **Shopee không có webhook;** tài liệu chính thức nằm sau đăng nhập; mọi chi tiết schema đến từ bên thứ ba | 1, 2, 3, 4, 5, 8 cho Shopee | [1][2][99] độ tin cậy trung bình; schema sắp đến hạn kiểm tra lại (2026-12-01) | Polling `conversionReport`/`validatedReport` (R5); kiểm lại schema khi có tài khoản |
| G5 | **Bảng xếp hạng ngành và top tìm kiếm trên Sàn TMĐT:** không có kênh chính thức | 8 (FR-77) | D6c; cào thì không được phép | Tự tính từ snapshot lượng bán và dữ liệu nội bộ (FR-77, R18) |
| G6 | **Lazada không có API affiliate gốc;** datafeed không tìm theo từ khóa, không có lượt bán, rating | 1, 5, 8 cho Lazada | [13][100]; JSON web vi phạm điều khoản [11] | Tự lập chỉ mục (FR-16); xu hướng Lazada dựa vào Deal, giá, dữ liệu nội bộ |
| G7 | **TikTok Shop Affiliate API gốc** chưa xác nhận mở cho VN | 1, 2, 3 cho TikTok Shop | [15] | Đi qua AccessTrade v2, dự phòng Ecomobi |
| G8 | **Voucher của Sàn TMĐT:** không có nguồn nào về API Voucher của Shopee, Lazada, TikTok Shop | 6 (FR-46) | Chỉ có `offers_informations` cấp chiến dịch/coupon của AccessTrade [14] | Nhập tay trong CMS (FR-47) |
| G9 | **Lịch sử giá:** không nguồn nào có API lịch sử giá | 7 (FR-41–FR-45) | Phải tự ghi snapshot; Agoda cấm bản sao tĩnh [D-18] | FR-41 tự ghi; cần đối chiếu điều khoản từng Chương trình trước khi lưu |
| G10 | **Deeplink giữ attribution:** không có API, không có bằng chứng; cách chuyển hướng của link rút gọn chưa được ghi lại | 2 (FR-9), 1 (FR-5) | [45][46][50][53] | Bộ kiểm thử attribution là điều kiện phát hành (FR-9, R4) |
| G11 | **Mã định danh Sản phẩm:** không feed nào trả GTIN hay model | 5 (FR-10, FR-17, FR-19) | [100][102][99] | Ghép bằng LLM có người duyệt, ngưỡng chặt (R19, §B) |
| G12 | **URL video/media của Shop trong feed:** chưa xác minh | 8, 9 (FR-49, FR-78) | Không nguồn nào ghi (§E) | Kiểm tra khi có tài khoản |
| G13 | **TikTok đăng tự động:** Content Posting API chưa xác nhận cho VN, cần audit, bắt buộc người xác nhận từng bài | 9 (FR-55) | [63][64][65] | Bản đầu tải gói bài về đăng tay (§9.2) |
| G14 | **Trần hoa hồng và bảng tỉ lệ theo ngành:** không có API; Shopee chỉ có nguồn thứ cấp | 1 (FR-7, FR-69) | Shopee [18][84]; Lazada blog 2025 [17][82] | Kế toán nhập tay, gắn nhãn "cần kiểm tra lại" sau 30 ngày (FR-69) |
| G15 | **Số tiền kênh thực trả:** không có API đã biết, kể cả với AccessTrade | 3 (FR-23, FR-25) | [29] chỉ có chính sách thanh toán | Kế toán nhập vào (FR-23) |
| G16 | **Ngoài TMĐT:** Traveloka, Booking.com, Trip.com, Klook, Indoleads không có tài liệu API, feed, Sub-ID hay postback đã kiểm chứng; API của Impact, CJ, Partnerize, Awin chưa nghiên cứu; Agoda Lite API là tài liệu năm 2018 | 14 (FR-80–FR-88) | [D-19][D-21][D-24][D-35][D-36] | Bộ kết nối chung: link mẫu, postback có ánh xạ, nhập file (FR-86); Quyền hoàn tiền mặc định *Cho phép*, Admin vận hành đặt *Cấm* khi điều khoản cấm rõ (FR-85) |
| G17 | **Đăng nhập, thông báo, chi trả, LLM:** cả hai research không khảo sát nhà cung cấp nào (SMS OTP, email, Google, Zalo ZNS, Telegram, Web Push, VietQR, danh sách ngân hàng, LLM) | 10, 11, 12, 13 | Không có nguồn | Chọn nhà cung cấp ở bước kiến trúc; xác minh hạn mức và điều khoản lúc đó |

### J.4 Xác thực postback và file đối soát (cho FR-20, FR-86)

*Gợi ý cho kiến trúc. Research chưa đọc được tài liệu xác thực postback của AccessTrade VN; cơ chế của từng mạng cần xác minh khi có tài khoản publisher.*

- Mỗi Bộ kết nối khai báo một trong các cơ chế, theo thứ tự ưu tiên:
  1. chữ ký của mạng affiliate (HMAC hoặc tương đương) trên nội dung postback;
  2. token bí mật riêng cho từng Chương trình, đặt trong URL hoặc header;
  3. danh sách IP cho phép của mạng affiliate.
- Bộ kết nối không khai cơ chế nào ở trên thì không được bật nhận postback; Chương trình đó chỉ đồng bộ bằng kéo báo cáo.
- Postback chỉ tạo hoặc cập nhật Đơn ghi nhận ở trạng thái chờ. Trạng thái Đã duyệt và việc chuyển Bút toán sang khả dụng luôn phải được xác nhận lại bằng báo cáo kéo từ kênh và bằng việc Chủ hệ thống đã nhận tiền (FR-22, FR-25).
- File đối soát tải lên (Bộ kết nối chung) lưu nguyên bản, mã băm của file và người tải; người duyệt file phải khác người tải.
- Postback của Mạng trực tiếp (Nhà bán trực tiếp gửi tới nền tảng) theo §K.2: token bắt buộc, HMAC khuyến nghị, IP allowlist tùy chọn. Mã nhúng JavaScript là ngoại lệ: mã công khai chỉ định danh Nhà bán, không phải xác thực (PRD FR-86, FR-105). Với Mạng trực tiếp, postback tạo, hủy và sửa đơn trước Thời hạn khóa đơn; trạng thái Đã duyệt đến từ việc khóa đơn (PRD FR-108), không từ báo cáo kéo.

## K. Mạng affiliate trực tiếp — gợi ý kỹ thuật (cho PRD §5.19, FR-86, FR-94 đến FR-120)

*Gợi ý cho kiến trúc, theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`. Chỗ ghi "(suy luận)" là suy luận của research hoặc của PRD, chưa có nguồn nói thẳng. PRD chỉ nêu năng lực và hệ quả kiểm thử được. Các chi tiết dưới đây là cơ chế gợi ý; kiến trúc được chọn cách làm khác, miễn giữ đúng các hệ quả đó.*

### K.1 Bộ trường postback (cho FR-103)

Bộ trường dựa trên Awin [M-56], thêm trường trạng thái theo cách Impact sửa action [M-58]. Cột "Bắt buộc": ✔ là luôn bắt buộc; ◐ là bắt buộc có điều kiện, điều kiện ghi ở cột "Ý nghĩa" hoặc ngay trong ô.

| Trường | Ý nghĩa | Bắt buộc | Mẫu tham chiếu |
|---|---|---|---|
| `brand_id` | mã Nhà bán trực tiếp | ✔ | `merchant` (Awin) |
| `campaign_id` | mã Chiến dịch | ✔ | |
| `click_id` | mã lượt click; bắt buộc khi không có `voucher_code` | ◐ | `cks` (Awin) |
| `order_id` | mã đơn, duy nhất theo Nhà bán, tối đa 50 ký tự; khóa khử trùng lặp | ✔ | `ref` |
| `items` | dòng đơn: mã Sản phẩm, số lượng, giá trị, mã dòng | ◐ bắt buộc khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm; thiếu thì cả đơn là một dòng mã "0" (PRD FR-103) | `bd[n]` |
| `amount` | giá trị hàng ròng (Giá trị thuần) | ✔ | `amount` |
| `currency` | ISO 4217; bản đầu chỉ nhận `VND` (PRD FR-103) | ✔ | `cr` |
| `commission_group` | nhóm hoa hồng, ví dụ theo Ngành hàng. Chỉ tham khảo: Ngành hàng lấy từ ánh xạ mã Sản phẩm của nền tảng | tùy chọn | `parts` |
| `voucher_code` | Mã sale hoặc mã giảm giá đã dùng | tùy chọn | `vc` |
| `buyer_phone_hash` | mã băm số điện thoại người mua, dùng khóa bí mật do nền tảng cấp; không gửi số gốc. Dùng để phát hiện Đơn tự mua (PRD FR-116) | tùy chọn | (suy luận) |
| `channel` | kênh last click theo ghi nhận của Nhà bán | tùy chọn, nên có; thiếu thì áp mặc định ở PRD FR-102 | `ch` [M-57] |
| `status` | `pending`, `approved`, `cancelled`, `refunded`, `partially_refunded`. `approved` khóa đơn ngay, trừ đơn từ Mã nhúng (PRD FR-103) | ✔ | Impact [M-58] |
| `event_time` | Thời điểm đặt đơn, hoặc thời điểm đổi trạng thái | ✔ | |
| `sent_at` | thời điểm gửi | ✔ | |
| `test` | cờ thử nghiệm, chỉ dùng cho Kiểm tra tích hợp | tùy chọn | `testmode` |
| `signature` | chữ ký HMAC, khi Nhà bán bật | ◐ | (suy luận) |

Khi xét ưu tiên giữa các phương thức tracking, Awin không tính lời gọi S2S đến muộn hơn 3 phút so với request phía client, và khuyên gửi trong 2 phút đầu [M-56]. Mạng trực tiếp chỉ dùng một phương thức chính cho mỗi Nhà bán, nên không cần luật ưu tiên này, nhưng plugin nên gửi ngay khi đơn được tạo (suy luận).

### K.2 Cơ chế xác thực (cho FR-86, FR-103, NFR-17)

- **Token bí mật theo Nhà bán**, bắt buộc. Chỉ nhận qua header, không nhận trên URL, để token không lộ qua log. Thiếu hoặc sai token, hoặc token không khớp `brand_id` của postback, thì từ chối [M-63][M-64][M-68].
- **HMAC-SHA256**, khuyến nghị, trên toàn bộ phần thân postback đã chuẩn hóa, gồm cả `status`, `channel`, `event_time`, `voucher_code`, `items` và `campaign_id`. Từ chối khi `sent_at` lệch quá 15 phút (PRD NFR-17) (suy luận). Tiền lệ gần nhất: Admitad ký HMAC-SHA1 ở bước revision [M-69]; Haravan và KiotViet ký HMAC-SHA256 cho webhook [M-23][M-46]. Chưa thấy mạng nào ký HMAC trên postback.
- **IP allowlist**, tùy chọn theo Nhà bán, mặc định tắt. Nhà bán có IP động thì dùng token [M-63][M-65].
- **Mã nhúng JavaScript:** Mã nhúng chạy trên trình duyệt người mua, nên mã của nó là công khai. Mã này chỉ định danh Nhà bán, không dùng để xác thực. Điểm nhận đơn của Mã nhúng: mỗi `click_id` tạo tối đa một đơn; giới hạn tần suất theo `click_id` và IP; đơn không tự duyệt và chỉ khóa khi Nhà bán xác nhận (PRD FR-105, quyết định B5 ngày 2026-11-26).
- Phần xác thực chạy đồng bộ trước khi trả phản hồi; phần nghiệp vụ chạy sau (PRD NFR-17).
- **API gửi lô đơn:** khóa API hoặc HTTP Basic Auth, như Impact và Partnerize [M-62][M-67].
- **Webhook của nền tảng web** (plugin nhận): xác minh `X-Haravan-Hmacsha256` của Haravan [M-23], chữ ký băm bằng secret của WooCommerce [M-35], `X-Hub-Signature` của KiotViet [M-46]. Sapo: không thấy chữ ký, nên gọi lại Order API để đối chiếu trước khi gửi postback [M-30][M-31] (suy luận).
- Plugin phản hồi webhook dưới 5 giây và theo dõi trạng thái đăng ký webhook. Haravan gửi lại 19 lần trong 48 giờ rồi xóa đăng ký [M-23].
- Khóa đổi được (xoay khóa); sau khi đổi, khóa cũ còn hiệu lực 24 giờ (PRD FR-98).

### K.3 Điểm nhận click và cách lưu `click_id` (cho FR-102)

- Điểm nhận click chuyển hướng 302, gắn `click_id` vào một tham số có tên riêng. Không dùng tên phổ biến như `gclid` hay `fbclid`, vì Safari đang gỡ các tham số theo dõi phổ biến [M-54] (suy luận).
- Cookie lưu `click_id` do máy chủ của Nhà bán, hoặc plugin chạy phía máy chủ, đặt qua header HTTP, có cờ HttpOnly và Secure [M-56]. Không đặt bằng JavaScript, vì Safari ITP xóa cookie do script đặt sau 7 ngày không tương tác, và chỉ giữ 24 giờ khi URL có click ID [M-53]. Không dùng CNAME trỏ về IP của nền tảng, vì sẽ bị giới hạn 7 ngày [M-53].
- Nhà bán lưu thêm cookie first-party `source` ghi nguồn last click, để gửi `channel` [M-57].
- Hạn cookie đặt bằng cookie window của Chiến dịch. Nền tảng vẫn tự kiểm cookie window phía máy chủ khi nhận đơn, bằng thời điểm click lưu theo `click_id` (PRD FR-102).
- Điểm nhận click đọc phiên đăng nhập của web cho Thành viên, nếu có, để phát hiện Sale tự bấm Link sale của mình (PRD FR-116) (suy luận).

| Nền tảng | Đặt cookie | Ghi `click_id` vào đơn | Dự phòng | Nguồn |
|---|---|---|---|---|
| WooCommerce | plugin PHP đặt cookie qua header | `meta_data` của Order | — | [M-36][M-56] |
| Haravan | ứng dụng OAuth; cách đặt cookie phía máy chủ chưa rõ, ScriptTag chỉ có `display_scope: all` | `note_attributes` | tách từ `landing_site` hoặc `landing_site_ref` (chưa kiểm chứng giữ được qua nhiều phiên) | [M-24][M-25] |
| Sapo | như Haravan; ScriptTag chỉ có `onload` trên storefront | `note_attributes` | tách từ `landing_site` (chưa kiểm chứng) | [M-31][M-32] |
| Shopify | web pixel chạy trong sandbox; chưa rõ đọc được cookie không | `attributes` trong sự kiện `checkout_completed` | `customer_visit` thay cho `landing_site` (độ tin cậy thấp) | [M-38][M-42][M-43] |
| KiotViet | không áp dụng (POS) | chỉ thấy `description`, `saleChannelId` | tải file hoặc xác nhận trong Cổng Nhà bán | [M-46] |
| Nhanh.vn | ? | ? | Postback S2S từ hệ thống của Nhà bán, hoặc tải file | [M-44][M-45] |
| Mã nhúng JavaScript | cookie do script đặt (bị ITP giới hạn) | gửi từ trang cảm ơn | — | [M-53] |

Câu hỏi còn mở về Haravan, Sapo, Shopify nằm ở PRD §13 Q33, Q34. Cho tới khi có kết quả thử nghiệm kỹ thuật (spike), cookie window thực tế của ứng dụng Haravan, Sapo và Shopify trên Safari có thể chỉ còn 24 giờ hoặc 7 ngày [M-53]. Cổng Nhà bán và Cổng Sale hiển thị cookie window thực tế của từng Bộ kết nối (PRD FR-102, FR-104).

### K.4 Nền tảng web × khả năng tích hợp (cho FR-104; theo research Sản phẩm 2)

| Nền tảng | Kho app | Webhook đơn, hoàn tiền | API đơn | Chèn script ở checkout | Thuộc tính đơn tùy chỉnh | Công sức ước tính (suy luận) | Thị phần |
|---|---|---|---|---|---|---|---|
| Haravan | Có partner portal, có dấu hiệu duyệt app; chưa rõ điều kiện và phí [M-27] | Có, ký HMAC-SHA256; topic đơn và hoàn tiền không công khai [M-23] | Có; `financial_status` refunded, mảng `refunds` [M-24] | ? ScriptTag chỉ có `all` [M-25] | `note_attributes`, `landing_site_ref` [M-24] | Trung bình: app OAuth, xác minh HMAC, chờ duyệt app | 10,62% [M-50] hoặc 14,1% [M-51]; khoảng 33,8 nghìn site, 85% ở VN [M-29] |
| Sapo Web | Có Sapo App [M-30]; có ứng dụng riêng [M-33] | `orders/*` và `refunds/create`; không thấy HMAC [M-30] | Có [M-31] | ? ScriptTag `onload` trên storefront [M-32] | `note_attributes`, `landing_site`; không có `landing_site_ref` [M-31] | Trung bình: thêm bước đối chiếu qua API vì không thấy chữ ký | 11,86% [M-50] |
| WooCommerce | Thư mục plugin wordpress.org [M-21] | `order.created`, `order.updated`, `order.deleted`, `order.restored`, có băm secret; không thấy topic hoàn tiền riêng [M-35][M-37] | REST v3 [M-36] | ? (hook PHP chưa kiểm chứng) | `meta_data` [M-36] | Thấp đến trung bình: plugin PHP, máy chủ tự đặt cookie | 58,9% [M-50] hoặc 74,2% [M-51] |
| Shopify | ? | ? | GraphQL Admin; REST là legacy [M-41] | Không có script ở trang Thank you [M-39]; thay bằng web pixel `checkout_completed` [M-38][M-42] | `attributes` trong pixel [M-42] | Cao: web pixel extension, GraphQL, duyệt app | 3,70% [M-50] |
| KiotViet (Retail) | API trả phí [M-48] | `order.update`, ký HMAC; bản F&B không có webhook đơn [M-46][M-47] | Có [M-46] | Không áp dụng (POS) | chỉ thấy `description`, `saleChannelId` [M-46] | Trung bình; khó gắn `click_id`, nên dùng file hoặc Cổng Nhà bán | ? |
| Nhanh.vn | ? | Chỉ cho đơn do hệ thống ngoài đẩy vào [M-44] | Open API v3 [M-45] | ? | ? | Cao, hoặc không khả thi qua webhook | ? |

Hai nguồn thị phần đều chỉ đọc được qua đoạn trích tìm kiếm, độ tin cậy thấp [M-50][M-51].

### K.5 Thứ tự plugin (cho FR-104)

1. **Đợt 1: WooCommerce và Haravan.** WooCommerce có thị phần lớn nhất theo cả hai nguồn, và plugin PHP tự đặt được cookie phía máy chủ. Haravan có webhook ký HMAC và trường `note_attributes`, `landing_site_ref` [M-23][M-24][M-50][M-51].
2. **Đợt 2: Sapo.** Tương tự Haravan nhưng không thấy chữ ký webhook, nên cần thêm bước đối chiếu qua API [M-30][M-31].
3. **Đợt 3: Shopify.** Thị phần nhỏ ở VN, công sức cao: web pixel, GraphQL, duyệt app [M-39][M-41][M-42].
4. **Không làm plugin:** Nhanh.vn, KiotViet. Dùng Postback S2S hoặc tải file [M-44][M-46].

Độ tin cậy của thứ tự này: thấp đến trung bình (research K5). Xem lại theo PRD §13 Q37.

### K.6 Mốc phí quốc tế và biểu phí khởi điểm (cho FR-94)

| Mạng | Cách thu phí nhãn hàng | Hình thức thanh toán | Nguồn |
|---|---|---|---|
| Awin | £99/tháng + 3,5% mỗi giao dịch, hoặc £199 + 2,5%; Mỹ $99 hoặc $199; có ví dụ 20% trên hoa hồng | Trả trước với tài khoản từ ShareASale: mỗi lần nạp sinh một hóa đơn; phí lập hóa đơn tháng | [M-9][M-10][M-11] |
| Impact | Starter $30/tháng + 2,5%; Essentials $500/tháng; triển khai $250/giờ; hợp đồng 12 tháng | Thẻ, ACH; Net 30 cho tài khoản được duyệt | [M-12] |
| Refersion | $39 + 3%, hoặc $199 + 2% | Thuê bao | [M-14] |
| Tapfiliate | $89–179/tháng, không lấy %; tính thêm khi vượt hạn mức | Thuê bao | [M-13] |
| Everflow | Báo giá riêng, cam kết 6 tháng | ? | [M-15] |
| Admitad | ? | Trả trước bằng số dư chương trình; thiếu số dư thì hoa hồng publisher ở "Awaiting advertiser payment" | [M-16] |
| Involve Asia | Phí kích hoạt + thuê bao tháng; năm 2018 có thêm % giao dịch | ? | [M-6][M-7] |
| AccessTrade, MasOffer, Ecomobi (VN) | Không công khai | Không công khai | [M-1][M-4][M-19] |

Cách các mạng ở VN trả tiền cho publisher: AccessTrade trả ngày 18 và 25, ngưỡng 200.000đ, cần CCCD, MST và hợp đồng điện tử [M-1]; MasOffer trả ngày 20–25 [M-4]. Không thấy phí rút tiền ở trang chính thức [M-1][M-4].

**Biểu phí khởi điểm** (suy luận của research, PRD gắn `[ASSUMPTION]`): Phí dịch vụ 3% GMV, nằm giữa mức 2–3,5% của Awin, Impact, Refersion, hoặc 20% Hoa hồng gốc theo ví dụ của Awin; thuê bao 0đ cho gói khởi điểm, gói tăng trưởng có thuê bao để đổi lấy % thấp hơn; phí mở tài khoản 0đ cho tự phục vụ, tích hợp riêng tính theo giờ; Phí phía Sale 0đ; ngưỡng chi trả của Sale 200.000đ [M-9][M-11][M-12][M-14][M-1][M-5].

### K.7 Bộ quy tắc gian lận khởi điểm (cho FR-116; theo research Sản phẩm 5)

| Kiểu gian lận | Tín hiệu | Biện pháp | Trong PRD | Nguồn |
|---|---|---|---|---|
| Coupon poaching (chèn click ngay trước checkout) | CTC (thời gian từ click tới chuyển đổi) dưới 5 giây; mức nền của TMĐT là 10–30 phút | Ngưỡng CTC tối thiểu để gắn cờ | FR-116 | [M-75] |
| Bot, chuyển đổi tự động | CTC dưới 15 giây; có chuyển đổi mà thiếu sự kiện phễu | CTC tối thiểu 15 giây (điểm rủi ro); so phễu theo Sale | FR-116 (CTC) | [M-75][M-76] |
| Click stuffing, cookie stuffing | Trên 30% chuyển đổi đến sau 24 giờ kể từ click | Cảnh báo tỉ lệ đơn trễ | FR-116 | [M-75][M-76] |
| Proxy, IP ẩn danh | Tỉ lệ click gắn cờ proxy cao; có dương tính giả | Gắn cờ 1–2 tuần rồi mới chặn | FR-116 | [M-75] |
| Đơn ảo, tăng đột biến | CVR (tỉ lệ chuyển đổi) vượt chuẩn kênh: mạng xã hội 1–3%, coupon 5–15%, email 10–25% | Cảnh báo CVR theo loại kênh; PRD lấy cận trên làm ngưỡng | FR-116 | [M-75] |
| Tự mua, tỉ lệ hoàn và hủy cao | Hoàn tiền dồn vào vài Sale, nhất là sau khuyến mãi | Rà hằng tuần; Thời hạn khóa đơn dài hơn thời hạn trả hàng | FR-116, FR-108 | [M-75][M-60] |
| Đơn tự mua (Sale mua để lấy hoa hồng, không hủy) | Click từ phiên đăng nhập của chính Sale; mã băm số điện thoại người mua trùng số của Sale; người mua cùng Tài khoản nhận tiền với Sale | Đơn tính như Thành viên mua qua app, không tính Hoa hồng sale (quyết định B3 ngày 2026-11-26) | FR-112, FR-116 | (suy luận) |
| Thông đồng Sale với Nhà bán (Mạng trực tiếp hoặc link sàn) | Đơn do Sale và Nhà bán hoặc Shop phối hợp tạo | Cấm trong Điều khoản Sale; đơn không hợp lệ bị hủy, hoặc Hoa hồng sale bị đảo | FR-100, FR-112 | [M-106] |
| Nhiều tài khoản một người | Nhiều tài khoản trên một thiết bị | Research: một danh tính eKYC một tài khoản. PRD: chống trùng số điện thoại và Tài khoản nhận tiền, vì chưa có eKYC | FR-70, FR-116 | [M-110][M-82] |
| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | Token, IP allowlist, HMAC | FR-103 | [M-63][M-64][M-65][M-69] |
| Đơn giả gửi từ trình duyệt qua Mã nhúng | Sale tự bấm Link sale để lấy `click_id`, rồi gửi đơn bịa tới điểm nhận đơn; mã của Mã nhúng là công khai | Đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận, quá 90 ngày thì tự hủy (quyết định B5 ngày 2026-11-26); một đơn mỗi `click_id`; giới hạn tần suất theo IP; cờ khi Giá trị thuần lệch datafeed | FR-105, FR-108, FR-116 | (suy luận) |
| Nhà bán khai thiếu hoặc khai sai đơn | Tỉ lệ `channel` mạng khác cao; `event_time` sớm hơn postback đầu tiên quá 48 giờ; tỉ lệ đơn trên click thấp; hủy "trả hàng" cao; `commission_group` lệch ánh xạ | Quy tắc phía Nhà bán, Quản lý Nhà bán trực tiếp rà (PRD R-32) | FR-102, FR-103, FR-116 | (suy luận) |
| Extension trình duyệt cướp attribution | Chưa có tín hiệu cụ thể | Bắt khai báo extension; trạng thái "Soft Click" | Điều khoản Sale buộc khai báo (FR-100); chưa có biện pháp kỹ thuật (R-28) | [M-72] |
| Brand bidding, typosquatting, rò mã | Không có nguồn | Cấm trong Điều khoản Sale và giới hạn nguồn traffic của Chiến dịch (suy luận); cảnh báo khi đơn theo một Mã sale tăng đột biến | FR-99, FR-100, FR-116 | ? |

Các trang của Everflow nêu ngưỡng CTC không thống nhất (5 giây và 15 giây); mọi ngưỡng đều do nhà cung cấp tự nêu [M-75][M-76]. PRD đã dùng tín hiệu mã băm số điện thoại người mua trong postback cho quy tắc tự mua (PRD FR-116, §K.1) (suy luận).

### K.8 Thời hạn khóa đơn: mốc tham chiếu (cho FR-108)

- Awin gọi là AVP: quá hạn mà nhãn hàng chưa xử lý thì đơn tự duyệt; Awin khuyên AVP = thời hạn trả hàng + 7 ngày [M-60]. Trần AVP mâu thuẫn: 67 ngày ở gói Access [M-60], 60 ngày ở một bài khác [M-61].
- Impact chỉ cho sửa hoặc đảo action trước ngày khóa (locking date); sau đó bù bằng giao dịch make-good [M-58]. Khóa tối đa 90 ngày, theo số ngày hoặc theo tháng [M-59].
- Chiến dịch lớn ở VN đối soát mất 2–3 tháng [M-1], sát trần 90 ngày (suy luận).

### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (cho FR-109 đến FR-111, FR-117 đến FR-120)

- **Mẫu đã chọn: Admitad** (quyết định B2, ngày 2026-11-26). Nhãn hàng trả tiền cho mạng; hoa hồng publisher chờ nhãn hàng trả [M-16]. Nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (PRD FR-95). Hoa hồng sale ghi vào Phải trả Sale, không qua doanh thu. Research khuyên mẫu Awin, tức ghi doanh thu trên tổng tiền rồi tự chi Sale [M-11], vì mẫu Admitad gần với định nghĩa thu hộ, chi hộ hơn [M-87] (suy luận, chưa có nguồn pháp lý xác nhận). Anh chấp nhận rủi ro này (PRD R-26).
- VietQR: nội dung chuyển khoản chứa Mã nạp, hoặc mã hóa đơn với Hợp đồng đối soát. Khớp qua sao kê đã duyệt của tài khoản nhận tiền nạp (PRD FR-117), cùng cách với §F.
- Bút toán gợi ý ở Sổ cái Chủ hệ thống (kế toán xác nhận cách hạch toán, nhất là phần chia cho Thành viên của đơn không có Sale):
  - nạp tiền đã khớp: Nợ Tiền gửi ngân hàng / Có Tiền trả trước của Nhà bán trực tiếp (còn dùng được). Tiền chưa khớp hoặc chờ hoàn trả: Có Tiền chưa xác định;
  - đơn mới: chuyển từ phần còn dùng được sang phần tạm giữ, gồm cả thuế GTGT tạm tính; phần thiếu ghi Nợ Phải thu Nhà bán trực tiếp (dự tính). Đồng thời ghi Có Phải trả Sale (chờ duyệt) hoặc Phải trả Thành viên (chờ duyệt), đối ứng với Bút toán chờ duyệt của đơn;
  - đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) hoặc Phải thu Nhà bán trực tiếp / Có Phải trả Sale (sang *Chờ nhãn hàng thanh toán* hoặc khả dụng), Có Phải trả Thành viên, Có Doanh thu Phí, Có Doanh thu giữ lại, Có Thuế GTGT đầu ra phải nộp;
  - đơn bị hủy: chuyển từ phần tạm giữ về phần còn dùng được; đảo Phải trả Sale hoặc Phải trả Thành viên (chờ duyệt);
  - Hợp đồng đối soát: Nợ Phải thu Nhà bán trực tiếp / Có Phải trả Sale, Có Phải trả Thành viên, Có Doanh thu Phí, Có Doanh thu giữ lại, Có Thuế GTGT đầu ra phải nộp. Khi Nhà bán thanh toán: Nợ Tiền gửi ngân hàng / Có Phải thu Nhà bán trực tiếp; phần trả thừa: Có Tiền Nhà bán trả thừa;
  - Phí không gắn đơn: Nợ Tiền trả trước (còn dùng được) hoặc Phải thu Nhà bán trực tiếp / Có Doanh thu Phí, Có Thuế GTGT đầu ra phải nộp;
  - hoàn cho Nhà bán (PRD FR-118): Nợ Tiền trả trước, Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa hoặc Tiền chưa xác định / Có Tiền gửi ngân hàng;
  - chi Hoa hồng sale: Nợ Phải trả Sale (đang khóa chi) / Có Tiền gửi ngân hàng.
- Mỗi bút toán có khóa chống ghi trùng (idempotency key) theo cặp (đơn, phiên bản sự kiện), vì một đơn có thể bị sửa giá trị nhiều lần (PRD FR-109).
- Hóa đơn: hóa đơn GTGT chỉ trên Doanh thu của nền tảng, không trên Hoa hồng sale. Mỗi lần nạp có chứng từ nạp tiền, không phải hóa đơn GTGT. Hóa đơn GTGT của Tài khoản trả trước xuất theo bảng kê tháng `[ASSUMPTION]` (PRD FR-111). Thời điểm xuất và thuế suất chờ kế toán (PRD §13 Q31).
- Hoàn Số dư trả trước không cần hóa đơn điều chỉnh. Giao dịch bù trừ hoàn Phí đã xuất hóa đơn thì có hóa đơn điều chỉnh giảm (PRD FR-111).
- Khóa kỳ hằng tháng; điều chỉnh của kỳ cũ ghi vào kỳ hiện tại (PRD NFR-4).
- Với Chương trình sàn khai "kênh trả thẳng cho Sale" (MCN), Shopee tự đối soát và trả cho đơn vị thứ cấp theo bản diễn giải điều khoản [M-110]; nền tảng chỉ cấp Link sale và báo cáo.
