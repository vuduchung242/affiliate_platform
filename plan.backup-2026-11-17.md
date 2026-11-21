# KẾ HOẠCH PHÁT TRIỂN NỀN TẢNG SĂN DEAL, SO SÁNH GIÁ & HOÀN TIỀN AFFILIATE (DEAL & CASHBACK PLATFORM)

> **Mục tiêu dự án:** Xây dựng nền tảng web đa sàn (Shopee, TikTok Shop, Lazada, Tiki) kết hợp 3 giá trị: **So sánh giá tìm nơi rẻ nhất**, **Săn Deal Hot ("Deal Chồng Deal")**, và **Hoàn tiền chiết khấu (Cashback) từ hoa hồng Affiliate**. Nền tảng được tối ưu hóa bằng **Smart Deeplink** (mở trực tiếp app sàn) để đạt tỉ lệ giữ cookie và chốt đơn cao nhất.

---

## I. TỔNG QUAN HỆ THỐNG & ĐỊNH HƯỚNG MÔ HÌNH

### 1. Mô hình vận hành
- **Chủ sở hữu:** Sở hữu tài khoản Affiliate (Shopee Affiliate, TikTok Shop Partner, AccessTrade/Lazada/Tiki). Toàn bộ link sinh ra trên hệ thống đều mang mã tracking của chủ web.
- **Người dùng:** 
  - Tiết kiệm tiền tối đa: Mua được giá rẻ nhất từ các sàn + nhận thêm tiền hoàn (Cashback) vào ví tích lũy trên web.
  - Rút tiền hoàn về tài khoản Ngân hàng (ATM) hoặc ví điện tử (MoMo).
- **Tỉ lệ chia sẻ hoàn tiền (Configurable):** 
  - Khách nhận: 60% – 80% hoa hồng.
  - Chủ hệ thống giữ lại: 20% – 40% làm phí vận hành và lợi nhuận.

### 2. Bộ 4 Sàn TMĐT Hỗ Trợ
- **Shopee** (Chiếm tỉ trọng lớn nhất)
- **TikTok Shop** (Kênh tăng trưởng bùng nổ, tập trung video & live)
- **Lazada**
- **Tiki**

---

## II. BẢN ĐỒ TÍNH NĂNG (FEATURE SPECIFICATIONS)

### 1. Trụ Cột 1: Dán Link Nhận Hoàn Tiền (Quick Cashback Link Converter)
*Dành cho người dùng đã lướt thấy sản phẩm trên sàn và muốn lấy link giảm giá/hoàn tiền.*
- **Input:** URL sản phẩm từ Shopee, TikTok Shop, Lazada, Tiki (hỗ trợ cả link rút gọn: `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`).
- **Xử lý tự động:**
  - Giải mã URL rút gọn (URL Resolver) -> Trích xuất `platform`, `shop_id`, `item_id`.
  - Cào/Truy vấn metadata sản phẩm: Tên sản phẩm, ảnh đại diện, giá niêm yết hiện tại, tên Shop, rating.
  - Tính toán hoa hồng danh mục & tỉ lệ tiền hoàn về ví của khách.
- **Output hiển thị:**
  - Thẻ tóm tắt: Giá gốc -> Số tiền hoàn về ví -> **Giá thực chi sau hoàn tiền**.
  - **Nút Smart Deeplink:** Bấm 1 chạm tự động bật App tương ứng trên điện thoại (gắn kèm `sub_id=USER_ID`).
  - **Upsell Checker:** Thông báo nếu cùng sản phẩm này đang có sàn khác bán rẻ hơn.

### 2. Trụ Cột 2: Săn Deal Hot - Cơ Chế "Deal Chồng Deal" (Flash Sale & Hot Deals Aggregator)
*Trang nam châm kéo người dùng truy cập hàng ngày để mua sắm ngẫu hứng.*
- **Cơ chế thu thập:**
  - Quét liên tục các sản phẩm Flash Sale, Deal sốc, Top Bán Chạy từ Shopee, Lazada, Tiki, TikTok Shop.
- **Công thức "Deal Chồng Deal":**
  - `[Giá Flash Sale của Sàn]` - `[Hoàn Tiền Affiliate]` = **`[Giá Siêu Rẻ Kịch Sàn]`**.
- **Giao diện thẻ Deal:**
  - Huy hiệu sàn + Tag % giảm giá kịch sàn (vd: `-50%`).
  - Đồng hồ đếm ngược kết thúc Flash Sale (`02:45:10`).
  - Thanh tiến trình: `Đã bán 85% - Sắp cháy hàng`.
  - Bộ lọc theo ngành hàng: Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé.

### 3. Trụ Cột 3: Tìm Kiếm & So Sánh Giá Đa Sàn (Cross-Platform Price Comparison)
*Dành cho người dùng có nhu cầu mua một món đồ cụ thể nhưng muốn tìm nơi bán rẻ nhất.*
- **Input:** Từ khóa tìm kiếm (Tên sản phẩm, model, mã hiệu).
- **Xử lý:**
  - Gửi request song song đến bộ máy tìm kiếm của 4 sàn.
  - Thu thập danh sách sản phẩm liên quan kèm giá bán thực tế.
- **Bảng đối sánh:**
  - Sắp xếp giá từ thấp đến cao.
  - Đánh dấu huy hiệu nổi bật: **"RẺ NHẤT TẠI [SHOPEE/LAZADA/TIKI]"**.
  - Hiển thị cả 2 cột giá: Giá bán của sàn và Giá thực trả sau hoàn tiền.
  - Nút dẫn thẳng tới sàn rẻ nhất có gắn link affiliate.

### 4. Hệ Thống Ví & Quản Lý Hoàn Tiền (User Cashback Wallet)
- **Tài khoản người dùng:** Đăng ký / Đăng nhập (SĐT, Email, Google).
- **Cơ chế Tracking SubID:**
  - Mỗi link sinh ra đều gắn `sub_id = user_id`.
  - Khi sàn ghi nhận đơn thành công, hệ thống đối soát dữ liệu qua API/Webhook để map đơn hàng về đúng tài khoản.
- **Quản lý dòng tiền trong ví:**
  - **Số dư chờ duyệt:** Đơn hàng đã mua thành công, đang giao hoặc trong hạn đổi trả (15-30 ngày).
  - **Số dư khả dụng (Có thể rút):** Đơn hàng sàn đã quyết toán hoa hồng cho admin.
  - **Đã rút:** Tổng số tiền đã thanh toán cho người dùng.
- **Yêu cầu rút tiền:** Người dùng nhập Số tài khoản ngân hàng + Tên ngân hàng -> Admin duyệt chuyển khoản.

### 5. Tính Năng Giữ Chân & Tăng Trưởng (Growth & Retention)
- **Lịch Sử Giá & Bóc Phốt Sale Ảo (Price Tracker):**
  - Biểu đồ biến động giá 30 - 90 ngày.
  - Cảnh báo: "Giá đang tốt nhất lịch sử" hoặc "Cảnh báo shop vừa nâng giá ảo để sale".
- **Canh Giá & Báo Giảm Giá (Price Drop Alert):**
  - Người dùng đặt ngưỡng giá mong muốn -> Bot tự động thông báo qua Zalo / Telegram / Web Push khi giá chạm ngưỡng.
- **Cơ chế Giới Thiệu Bạn Bè (Referral Viral Engine):**
  - Tặng thưởng vào ví khi giới thiệu bạn bè đăng ký và phát sinh đơn hàng đầu tiên.
  - Trích thưởng hoa hồng % trọn đời từ tiền hoàn của bạn bè.
- **Kho Voucher & Mã Giảm Giá:**
  - Tự động cào mã Freeship 0đ, voucher sàn theo các khung giờ vàng (0h, 9h, 12h, 21h).

### 6. Viết Review & Đăng Bài Lên Mạng Xã Hội (Social Publisher)
*Kênh thu hút traffic ngoài web. Biên tập viên (hoặc admin) viết bài review sản phẩm, AI hỗ trợ làm mượt, admin duyệt xong mới đăng lên các Page/tài khoản Facebook, Instagram, TikTok. Bài đăng kèm link affiliate của chủ web. **Không có bài nào tự động lên mạng xã hội khi chưa được admin duyệt.***

> Căn cứ: nghiên cứu [research.md](_bmad-output/planning-artifacts/research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md), mục D5 và khuyến nghị R11–R12. TikTok bắt buộc có người xác nhận từng bài. Luật Quảng cáo 75/2025 buộc người đăng chịu trách nhiệm về nội dung. Meta và TikTok hạ hiển thị hoặc khóa tài khoản đăng tự động hàng loạt.

- **Bước 1: Chọn sản phẩm & lấy dữ liệu (qua API affiliate, không cào trang):**
  - Biên tập viên chọn sản phẩm trong CMS (tìm theo từ khóa hoặc dán link). Hệ thống tự điền tên, giá, % giảm, giá sau hoàn tiền, ảnh sản phẩm từ Shopee Affiliate Open API, hoặc từ AccessTrade với TikTok Shop và Lazada.
  - Dùng **ảnh gốc của sản phẩm, không chỉnh sửa, không phủ chữ lên ảnh**. Điều khoản Lazada cấm chỉnh sửa tài liệu quảng bá, và TikTok cấm app chèn thương hiệu, watermark hay chữ quảng bá. Không đăng lại video của shop.
- **Bước 2: Viết nội dung review (người viết, AI hỗ trợ):**
  - Biên tập viên viết bài review: cảm nhận, điểm mạnh và yếu, phù hợp với ai, so sánh giá. Không chép nguyên mô tả của shop.
  - **AI làm mượt:** sửa câu chữ, đổi giọng văn, rút gọn hoặc viết lại theo từng nền tảng (caption Facebook dài, Instagram ngắn kèm hashtag, kịch bản ngắn cho TikTok). AI có thể gợi ý bản nháp đầu tiên, nhưng người viết luôn chỉnh sửa và chịu trách nhiệm.
  - **AI kiểm tra rủi ro** và cảnh báo cho biên tập viên. Mục tiêu là cảnh báo để người viết sửa, không tự động xóa câu:
    - từ "nhất", "rẻ nhất", "tốt nhất" khi không có tài liệu chứng minh;
    - công dụng chữa bệnh;
    - nhắc tên sàn khác trên TikTok.
  - **Ngành hàng đặc biệt:** mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc bị **chặn ở bản đầu** (NĐ 342/2025 có quy định quảng cáo riêng).
  - **Nhãn bắt buộc, hệ thống tự gắn và không cho xóa:**
    - "Quảng cáo · Bài viết có link tiếp thị liên kết" (Luật Quảng cáo 75/2025);
    - "Nội dung có hỗ trợ của AI" khi AI tham gia viết (Luật AI 134/2025, NĐ 142/2026).
- **Bước 3: Gắn link affiliate (tráng qua tài khoản affiliate của chủ web):**
  - Sinh link qua API chính thức, gắn sub_id theo kênh và bài: `sub1 = kênh (fb/ig/tt)`, `sub2 = id bài đăng`, `sub3 = id sản phẩm`.
  - Hai chế độ link, cho phép A/B test:
    - **Link thẳng sang sàn:** 100% hoa hồng về chủ web, không chia cashback.
    - **Link về trang sản phẩm trên web:** hiện "Đăng nhập để được hoàn X đồng" để kéo người dùng về hệ thống ví.
  - Đặt link theo đặc thù từng nền tảng:
    - **Facebook:** đặt link trong bài, đăng trên Fan Page (Lazada không cho dùng trang cá nhân).
    - **Instagram:** link trong caption không bấm được. Đặt link ở bio hoặc Story, hoặc dùng công cụ affiliate Shopee trên Instagram (mở tại VN từ 07/2026).
    - **TikTok:** ưu tiên sản phẩm TikTok Shop gắn giỏ hàng.
  - Không dùng trang trung gian tự động chuyển hướng hoặc pop-up.
- **Bước 4: Duyệt (bắt buộc):**
  - Trạng thái bài: `Nháp → Chờ duyệt → Đã duyệt / Bị trả lại (kèm góp ý) → Đã lên lịch → Đã đăng → Đã gỡ`.
  - Admin xem trước bài **đúng như sẽ hiển thị** trên từng nền tảng (ảnh, caption, link, nhãn), rồi duyệt hoặc trả lại kèm góp ý.
  - Bài đã duyệt mà bị sửa thì phải duyệt lại. Lưu lịch sử: ai viết, ai sửa, ai duyệt, lúc nào (audit log).
- **Bước 5: Đăng & theo dõi:**
  - Chỉ bài đã duyệt mới được đăng ngay hoặc lên lịch.
  - **Facebook Fan Page:** đăng qua Graph API.
  - **Instagram:** đăng qua Content Publishing API, giới hạn khoảng 50 bài/ngày.
  - **TikTok:** chưa đăng qua API. App chưa qua kiểm duyệt chỉ đăng được bài riêng tư, và mỗi bài phải được người dùng xác nhận trong luồng của TikTok. Bản đầu cho tải bài đã duyệt về để đăng tay.
  - Chỉ đăng lên các Page/tài khoản đã khai báo với chương trình affiliate (Shopee yêu cầu kênh đăng khớp với kênh đã khai).
  - Giới hạn số bài mỗi ngày trên mỗi kênh để tránh bị coi là spam.
  - Admin có thể gỡ bài đã đăng ngay từ CMS khi sản phẩm hết hàng, đổi giá hoặc vi phạm.
- **Báo cáo hiệu quả:**
  - Thống kê click, đơn hàng, hoa hồng theo từng bài, kênh, sản phẩm, người viết (đối soát qua sub_id trong báo cáo đơn của sàn).
  - Gợi ý sản phẩm hoặc khung giờ đăng hiệu quả nhất.
- **Giả định còn cần kiểm chứng (xem mục "Câu hỏi còn mở" trong research):**
  - Page affiliate có bị coi là "người có ảnh hưởng" theo Luật Quảng cáo 75/2025 không. Nếu có, người đăng phải đã dùng hoặc hiểu sản phẩm, và đây là một lý do nữa để bài phải do người thật viết.
  - TikTok Content Posting API có mở cho tài khoản VN không, và luồng gửi bản nháp có dùng được không.
  - Danh sách "Hành Vi Bị Cấm" của Shopee affiliate và quyền dùng ảnh sản phẩm.

### 7. Trang Quản Trị Nội Dung & Vận Hành (CMS / Admin)
*Toàn bộ nội dung hiển thị ra ngoài (trên web lẫn mạng xã hội) và mọi dòng tiền đều được quản lý và duyệt tại đây.*
- **Phân quyền (Role-based):**
  - **Super Admin:** toàn quyền, cấu hình hệ thống, quản lý tài khoản quản trị.
  - **Admin vận hành:** duyệt bài, duyệt rút tiền, quản lý deal và sản phẩm.
  - **Biên tập viên (Editor):** viết và sửa bài review, gửi duyệt. Không tự đăng được.
  - **Kế toán / Đối soát:** xem đối soát hoa hồng, xuất báo cáo, duyệt chi.
- **Quản lý nội dung:**
  - Bài review và bài Social Publisher: soạn thảo (editor có nút "AI làm mượt" và "AI kiểm tra rủi ro"), luồng duyệt, lịch đăng, lịch sử phiên bản.
  - Deal hot và sản phẩm nổi bật: chọn, ghim, sắp xếp, đặt thời gian hiển thị. Ẩn ngay khi sản phẩm hết hàng hoặc đổi giá.
  - Banner, trang tĩnh (giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu), câu hỏi thường gặp.
  - Thư viện ảnh sản phẩm, lưu kèm nguồn gốc của từng ảnh: lấy từ API sàn nào, sản phẩm nào.
  - Danh sách từ, cụm từ cấm và ngành hàng bị chặn để AI và hệ thống dùng khi kiểm tra.
- **Quản lý kênh mạng xã hội:**
  - Kết nối Facebook Fan Page, Instagram Business, TikTok (token, trạng thái kết nối, hạn mức còn lại trong ngày).
  - Đánh dấu kênh nào đã khai báo với Shopee, Lazada hoặc AccessTrade. Chưa khai báo thì không cho đăng.
- **Vận hành tài chính** (nối với Ví ở mục 4):
  - Cấu hình tỉ lệ chia hoàn tiền theo sàn và ngành hàng.
  - Xem đối soát đơn theo sub_id.
  - Duyệt yêu cầu rút tiền.
  - Xử lý khiếu nại "đơn không được ghi nhận".
- **Quản lý tích hợp:**
  - Khóa API của Shopee Affiliate, AccessTrade, Ecomobi.
  - Trạng thái đồng bộ đơn hàng, log lỗi.
- **Nhật ký hệ thống (Audit log):** ghi lại mọi thao tác duyệt bài, duyệt tiền, đổi cấu hình, kèm người thực hiện và thời gian.

---

## III. NGĂN XẾP CÔNG NGHỆ & KIẾN TRÚC KỸ THUẬT (TECH STACK & ARCHITECTURE)

### 1. Chi tiết lựa chọn công nghệ:
- **Frontend (Giao diện người dùng): React (Vite)**
  - **Framework:** React 18/19 SPA (Single Page Application) giúp chuyển đổi tab tức thì, không bị tải lại trang.
  - **Build Tool:** Vite (khởi động cực nhanh, tối ưu hóa kích thước gói tải).
  - **Thiết kế UI/UX:** Mobile-First Design (chuẩn kích thước màn hình điện thoại, vuốt chạm mượt mà), hỗ trợ Dark/Light mode.
  - **PWA (Progressive Web App):** Tích hợp `manifest.json` và Service Worker để người dùng có thể bấm **"Thêm vào màn hình chính"** dùng toàn màn hình như App thật.
  - **Khả năng chuyển đổi Mobile App:** Mã nguồn React + Vite sẵn sàng đóng gói trực tiếp thành App Android (.apk) và iOS qua **Capacitor** mà không phải viết lại code.

- **Backend (Hệ thống xử lý & API): Node.js (Express.js)**
  - **Runtime:** Node.js (máy đã có sẵn v24.15.0).
  - **API Framework:** Express.js (RESTful API).
  - **Link Parsing & Scraping:** `axios` (bắt redirect giải mã link rút gọn `shp.ee`, `vt.tiktok.com` trong vài miligiây), `cheerio` (cào HTML nhẹ), regex bóc tách ID sản phẩm/shop.
  - **Smart Deeplink Engine:** Tạo link mở trực tiếp ứng dụng sàn (`shopee://`, `snssdk1180://`, `lazada://`, `tiki://`) kèm gắn `sub_id` định danh tài khoản người dùng.

- **Database (Cơ sở dữ liệu): SQLite (MVP) ➡️ PostgreSQL (Scale)**
  - **Giai đoạn MVP:** Dùng **SQLite** - toàn bộ dữ liệu (người dùng, số dư ví, đơn hàng tracking, danh sách deal hot) lưu gọn trong **1 file duy nhất**, không cần cài đặt server DB phức tạp.
  - **Giai đoạn mở rộng:** Dễ dàng chuyển sang PostgreSQL khi lượng truy cập lớn thông qua ORM (Prisma/Sequelize).

- **CMS / Admin (frontend riêng):** Ứng dụng quản trị tách khỏi app người dùng (ví dụ `/admin` hoặc `/cms`), có phân quyền theo vai trò, trình soạn thảo bài viết, luồng duyệt và audit log.
- **Social Publisher Engine:** Module AI hỗ trợ viết (làm mượt câu chữ, viết lại theo nền tảng, kiểm tra từ rủi ro), máy trạng thái duyệt bài, lịch đăng, và kết nối API đăng bài của Meta (Facebook Fan Page, Instagram). TikTok đăng tay ở bản đầu. Không có đường nào đăng bài mà bỏ qua bước duyệt.

- **Mô hình tổ chức thư mục (Clean Separation):**
  - `/server`: Chứa toàn bộ API Node.js, bộ giải mã link, crawler, database.
  - `/client`: Chứa toàn bộ ứng dụng React (Vite), giao diện người dùng, component PWA.

### 2. Sơ đồ luồng hệ thống:

```
                            ┌─────────────────────────────────────────┐
                            │      CLIENT INTERFACE (REACT + VITE)    │
                            │  • Responsive Mobile-First & PWA        │
                            │  • Fast SPA Tabs, Glassmorphic UI       │
                            │  • Sẵn sàng đóng gói Capacitor (App)    │
                            └────────────────────┬────────────────────┘
                                                 │ RESTful API Calls
                                                 ▼
                            ┌─────────────────────────────────────────┐
                            │        BACKEND SERVER (NODE.JS EXPRESS) │
                            │  • Express RESTful API Gateway          │
                            │  • Auth & User Session (JWT)            │
                            │  • Wallet & Cashback Balance Engine     │
                            └───────┬─────────────────────────┬───────┘
                                    │                         │
            ┌───────────────────────┴──────┐           ┌──────┴───────────────────────┐
            ▼                              ▼           ▼                              ▼
┌───────────────────────┐  ┌───────────────────────┐ ┌───────────────────────┐  ┌───────────────────────┐
│  URL RESOLVER ENGINE  │  │  DEAL & PRICE SCRAPER │ │ AFFILIATE SUBID ENGINE│  │  DATABASE (SQLITE)    │
│ • Unshorten URLs      │  │ • Tiki Public API     │ │ • Shopee Affiliate API│  │ • Users & Wallets     │
│ • Extract Item & Shop │  │ • Shopee Open API     │ │ • AccessTrade API     │  │ • Cached Hot Deals    │
│ • Detect Platform     │  │ • Lazada / TikTok API │ │ • Smart Deeplink Maker│  │ • Order Tracking Log  │
└───────────────────────┘  └───────────────────────┘ └───────────────────────┘  └───────────────────────┘
```

---

## IV. LỘ TRÌNH TRIỂN KHAI THEO GIAI ĐOẠN (ROADMAP)

### Giai Đoạn 1: Core MVP (Nền tảng cốt lõi)
1. **Khởi tạo dự án & Bộ khung ứng dụng:** Thiết lập cấu trúc Monorepo (`/server` Node.js Express + `/client` React Vite).
2. **Module Chuyển đổi link & Tính tiền hoàn (Core #1):**
   - Bộ giải mã link rút gọn (`shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`).
   - Bóc tách thông tin sản phẩm và tính toán hoa hồng.
   - Trình tạo Smart Deeplink mở thẳng App sàn.
3. **Module Săn Deal Hot (Core #2):**
   - Tích hợp API cào Deal Flash Sale và hiển thị bảng "Deal Chồng Deal".
4. **Module So sánh giá đa sàn (Core #3):**
   - Tìm kiếm sản phẩm đồng thời qua các sàn và ghim sàn rẻ nhất.
5. **Giao diện Tài khoản & Ví tích lũy mô phỏng:** Hiển thị số dư chờ duyệt, số dư khả dụng.

### Giai Đoạn 2: Quản lý người dùng, Ví tiền & Admin Dashboard
1. Hệ thống xác thực người dùng (Auth: Đăng ký, Đăng nhập).
2. Trang quản lý Ví cá nhân & Lịch sử đơn hàng ghi nhận theo `sub_id`.
3. Chức năng gửi Yêu cầu rút tiền về Ngân hàng (ATM / MoMo).
4. Trang Quản trị & CMS (mục II.7): phân quyền Super Admin / Admin vận hành / Biên tập viên / Kế toán; cài đặt tỉ lệ hoàn tiền; quản lý API affiliate; duyệt lệnh rút tiền; quản lý deal, banner, trang tĩnh; audit log.
5. Social Publisher bản đầu (mục II.6): biên tập viên viết review, AI làm mượt và kiểm tra rủi ro, admin duyệt rồi đăng lên **Facebook Fan Page**; gắn link affiliate có sub_id theo kênh và bài; báo cáo hoa hồng theo bài. Instagram làm sau Facebook. TikTok đăng tay cho tới khi xác minh được API.

### Giai Đoạn 3: Tự động hóa Đối soát & Tính năng Nâng cao
1. Tích hợp API/Webhook từ Shopee Partner / AccessTrade để tự động đồng bộ trạng thái đơn hàng.
2. Biểu đồ lịch sử giá & Bóc phốt Sale ảo.
3. Bot thông báo Canh giá qua Telegram / Zalo.
4. Hệ thống mã giới thiệu bạn bè (Referral).

---

## V. BƯỚC TIẾP THEO

File kế hoạch này là kim chỉ nam cho toàn bộ dự án. Khi bạn sẵn sàng, chúng ta có thể:
1. Đi sâu chi tiết vào từng module kỹ thuật.
2. Thiết kế chi tiết cấu trúc Database (Users, Orders, Deals, Withdrawals).
3. Bắt tay vào viết code triển khai Giai đoạn 1 (Core MVP).
