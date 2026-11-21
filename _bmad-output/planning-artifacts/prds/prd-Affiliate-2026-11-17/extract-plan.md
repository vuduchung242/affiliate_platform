# Trích xuất có cấu trúc từ `plan.md` (đầu vào cho PRD)

- Nguồn: `e:\Setup_HungVD\Tool\Affiliate\plan.md` (256 dòng, đọc toàn bộ).
- Tài liệu tham chiếu được plan nhắc tới: `_bmad-output/planning-artifacts/research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md` (mục D5, khuyến nghị R11–R12, mục "Câu hỏi còn mở"). File này KHÔNG được đọc trong bản trích xuất này.
- Quy ước: **[E]** = nêu rõ trong plan (explicit); **[I]** = suy ra/ngầm định (implied), không được plan viết ra.
- Số dòng `(Lxx)` để truy vết về plan.md.

---

## 1. Vision / Mục tiêu / Mô hình kinh doanh

### 1.1 Tên & tầm nhìn
- Tên: "Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate (Deal & Cashback Platform)" (L1).
- Nền tảng **web đa sàn**: Shopee, TikTok Shop, Lazada, Tiki (L3).
- Kết hợp **3 giá trị**: (1) So sánh giá tìm nơi rẻ nhất; (2) Săn Deal Hot ("Deal Chồng Deal"); (3) Hoàn tiền chiết khấu (Cashback) từ hoa hồng Affiliate (L3).
- Tối ưu bằng **Smart Deeplink** (mở trực tiếp app sàn) để "đạt tỉ lệ giữ cookie và chốt đơn cao nhất" (L3).
- Vai trò sàn: Shopee "chiếm tỉ trọng lớn nhất"; TikTok Shop "kênh tăng trưởng bùng nổ, tập trung video & live"; Lazada; Tiki (L18–22).

### 1.2 Mô hình vận hành (L9–16)
- **Chủ sở hữu** sở hữu tài khoản affiliate: **Shopee Affiliate**, **TikTok Shop Partner**, **AccessTrade/Lazada/Tiki** [E]. Toàn bộ link sinh ra đều mang **mã tracking của chủ web** [E].
- **Người dùng** nhận giá trị:
  - Mua được giá rẻ nhất từ các sàn + nhận thêm tiền hoàn (Cashback) vào **ví tích lũy trên web** [E].
  - Rút tiền hoàn về **tài khoản Ngân hàng (ATM)** hoặc **ví điện tử MoMo** [E].
- **Tỉ lệ chia sẻ hoàn tiền (Configurable)** [E]:
  - Khách nhận: **60% – 80%** hoa hồng.
  - Chủ hệ thống giữ lại: **20% – 40%** (phí vận hành + lợi nhuận).
  - CMS cho cấu hình tỉ lệ **theo sàn và theo ngành hàng** (L153).
- Nguồn doanh thu khác:
  - Social Publisher chế độ **"Link thẳng sang sàn": 100% hoa hồng về chủ web, không chia cashback** (L109) [E].
  - Referral: trích **% hoa hồng trọn đời** từ tiền hoàn của bạn bè cho người giới thiệu (L83) — đây là chi phí, không phải doanh thu [E]; nguồn trích (từ phần của chủ hay phần của bạn bè) không rõ [gap].
- Phương thức chi trả: chuyển khoản ngân hàng (admin duyệt chuyển khoản thủ công) (L73); MoMo (L13, L238) [E].

---

## 2. Tính năng / Trụ cột (chi tiết đầy đủ)

### 2.1 Trụ cột 1 — Dán Link Nhận Hoàn Tiền (Quick Cashback Link Converter) (L28–38)
- Đối tượng: người dùng đã lướt thấy sản phẩm trên sàn, muốn lấy link giảm giá/hoàn tiền.
- **Input:**
  - URL sản phẩm từ Shopee, TikTok Shop, Lazada, Tiki.
  - Hỗ trợ link rút gọn: `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`.
- **Xử lý tự động:**
  - Giải mã URL rút gọn (**URL Resolver**) → trích xuất `platform`, `shop_id`, `item_id`.
  - Cào/Truy vấn metadata sản phẩm: **tên sản phẩm, ảnh đại diện, giá niêm yết hiện tại, tên Shop, rating**.
  - Tính toán **hoa hồng danh mục** & **tỉ lệ tiền hoàn về ví** của khách.
- **Output hiển thị:**
  - Thẻ tóm tắt: **Giá gốc → Số tiền hoàn về ví → Giá thực chi sau hoàn tiền**.
  - **Nút Smart Deeplink:** 1 chạm tự bật App tương ứng trên điện thoại, gắn kèm `sub_id=USER_ID`.
  - **Upsell Checker:** thông báo nếu cùng sản phẩm đang có sàn khác bán rẻ hơn.
- Công thức ngầm: `Giá thực chi = Giá niêm yết − (Hoa hồng danh mục × Tỉ lệ chia cho khách)` [I].

### 2.2 Trụ cột 2 — Săn Deal Hot, cơ chế "Deal Chồng Deal" (Flash Sale & Hot Deals Aggregator) (L40–50)
- Mục đích: "Trang nam châm" kéo người dùng truy cập hàng ngày, mua sắm ngẫu hứng.
- **Thu thập:** quét liên tục sản phẩm **Flash Sale, Deal sốc, Top Bán Chạy** từ Shopee, Lazada, Tiki, TikTok Shop.
- **Công thức:** `[Giá Flash Sale của Sàn] − [Hoàn Tiền Affiliate] = [Giá Siêu Rẻ Kịch Sàn]`.
- **Thẻ Deal (UI):**
  - Huy hiệu sàn + Tag % giảm giá kịch sàn (vd `-50%`).
  - Đồng hồ đếm ngược kết thúc Flash Sale (vd `02:45:10`).
  - Thanh tiến trình: `Đã bán 85% - Sắp cháy hàng`.
- **Bộ lọc ngành hàng:** Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé.
- Quản trị deal (từ CMS, L145): chọn, ghim, sắp xếp, đặt thời gian hiển thị; **ẩn ngay khi sản phẩm hết hàng hoặc đổi giá**.
- Ngưỡng "Sắp cháy hàng" (85% chỉ là ví dụ) không định nghĩa [gap].

### 2.3 Trụ cột 3 — Tìm kiếm & So sánh giá đa sàn (Cross-Platform Price Comparison) (L52–62)
- Đối tượng: người muốn mua món cụ thể, tìm nơi rẻ nhất.
- **Input:** từ khóa (tên sản phẩm, model, mã hiệu).
- **Xử lý:** gửi request **song song** đến bộ máy tìm kiếm của 4 sàn; thu thập danh sách sản phẩm liên quan kèm **giá bán thực tế**.
- **Bảng đối sánh:**
  - Sắp xếp giá **thấp → cao**.
  - Huy hiệu nổi bật: **"RẺ NHẤT TẠI [SHOPEE/LAZADA/TIKI]"**.
  - **2 cột giá:** Giá bán của sàn và Giá thực trả sau hoàn tiền.
  - Nút dẫn thẳng tới sàn rẻ nhất có gắn link affiliate.
- Roadmap: "Tìm kiếm sản phẩm đồng thời qua các sàn và **ghim sàn rẻ nhất**" (L232).
- Cách khớp "cùng sản phẩm" giữa các sàn không được mô tả [gap].

### 2.4 Hệ thống Ví & Quản lý Hoàn tiền (User Cashback Wallet) (L64–73) — chi tiết ở mục 4
- Đăng ký/Đăng nhập: **SĐT, Email, Google**.
- Tracking SubID: mọi link gắn `sub_id = user_id`; đối soát qua **API/Webhook** để map đơn về tài khoản.
- 3 loại số dư: Chờ duyệt / Khả dụng / Đã rút.
- Rút tiền: nhập **Số tài khoản ngân hàng + Tên ngân hàng** → Admin duyệt chuyển khoản.
- Lịch sử đơn hàng ghi nhận theo `sub_id` (L237).

### 2.5 Growth & Retention (L75–85)
- **Price Tracker — Lịch sử giá & Bóc phốt Sale ảo:**
  - Biểu đồ biến động giá **30 – 90 ngày**.
  - Cảnh báo: **"Giá đang tốt nhất lịch sử"** hoặc **"Cảnh báo shop vừa nâng giá ảo để sale"**.
  - Thuật toán phát hiện nâng giá ảo không định nghĩa [gap].
- **Price Drop Alert — Canh giá:**
  - Người dùng đặt **ngưỡng giá mong muốn** → Bot tự thông báo qua **Zalo / Telegram / Web Push** khi giá chạm ngưỡng.
  - Roadmap GĐ3 chỉ nêu Telegram / Zalo (L245); Web Push không xuất hiện trong roadmap [gap].
- **Referral Viral Engine:**
  - Tặng thưởng vào ví khi giới thiệu bạn bè **đăng ký và phát sinh đơn hàng đầu tiên**.
  - Trích thưởng **hoa hồng % trọn đời** từ tiền hoàn của bạn bè.
  - Không có giá trị thưởng, % cụ thể, điều kiện chống gian lận [gap].
- **Kho Voucher & Mã giảm giá:**
  - Tự động cào **mã Freeship 0đ, voucher sàn** theo khung giờ vàng **0h, 9h, 12h, 21h**.
  - Không có trong roadmap [gap].

### 2.6 Social Publisher — Viết review & đăng lên MXH (L87–134)
- Mục đích: kênh thu traffic ngoài web. Biên tập viên (hoặc admin) viết review, AI hỗ trợ làm mượt, admin duyệt xong mới đăng lên Page/tài khoản **Facebook, Instagram, TikTok**. Bài kèm link affiliate của chủ web.
- **Nguyên tắc tuyệt đối: Không có bài nào tự động lên MXH khi chưa được admin duyệt** (L88, L185).
- Căn cứ (L90): TikTok bắt buộc có người xác nhận từng bài; Luật Quảng cáo 75/2025 buộc người đăng chịu trách nhiệm nội dung; Meta & TikTok hạ hiển thị/khóa tài khoản đăng tự động hàng loạt.

**Bước 1 — Chọn sản phẩm & lấy dữ liệu (qua API affiliate, KHÔNG cào trang)**
- Biên tập viên chọn sản phẩm trong CMS: tìm theo từ khóa hoặc dán link.
- Hệ thống tự điền: **tên, giá, % giảm, giá sau hoàn tiền, ảnh sản phẩm** từ **Shopee Affiliate Open API**, hoặc từ **AccessTrade** với **TikTok Shop và Lazada**.
- Dùng **ảnh gốc, không chỉnh sửa, không phủ chữ**. Lazada cấm chỉnh sửa tài liệu quảng bá; TikTok cấm app chèn thương hiệu/watermark/chữ quảng bá. **Không đăng lại video của shop.**
- Tiki không được nêu nguồn dữ liệu cho Social Publisher [gap].

**Bước 2 — Viết nội dung (người viết, AI hỗ trợ)**
- Nội dung review: cảm nhận, điểm mạnh và yếu, phù hợp với ai, so sánh giá. **Không chép nguyên mô tả của shop.**
- **AI làm mượt:** sửa câu chữ, đổi giọng văn, rút gọn hoặc viết lại theo nền tảng:
  - Facebook: caption dài.
  - Instagram: ngắn kèm hashtag.
  - TikTok: kịch bản ngắn.
  - AI có thể gợi ý **bản nháp đầu**, nhưng người viết luôn chỉnh sửa và chịu trách nhiệm.
- **AI kiểm tra rủi ro** — cảnh báo để người viết sửa, **không tự động xóa câu**:
  - Từ "nhất", "rẻ nhất", "tốt nhất" khi không có tài liệu chứng minh.
  - Công dụng chữa bệnh.
  - Nhắc tên sàn khác trên TikTok.
- **Ngành hàng đặc biệt bị chặn ở bản đầu:** mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc (NĐ 342/2025 có quy định quảng cáo riêng).
- **Nhãn bắt buộc — hệ thống tự gắn, không cho xóa:**
  - "Quảng cáo · Bài viết có link tiếp thị liên kết" (Luật Quảng cáo 75/2025).
  - "Nội dung có hỗ trợ của AI" khi AI tham gia viết (Luật AI 134/2025, NĐ 142/2026).

**Bước 3 — Gắn link affiliate (qua tài khoản affiliate của chủ web)**
- Sinh link qua **API chính thức**, gắn sub_id theo kênh & bài:
  - `sub1 = kênh (fb/ig/tt)`, `sub2 = id bài đăng`, `sub3 = id sản phẩm`.
- **Hai chế độ link (cho phép A/B test):**
  - **Link thẳng sang sàn:** 100% hoa hồng về chủ web, không chia cashback.
  - **Link về trang sản phẩm trên web:** hiển thị "Đăng nhập để được hoàn X đồng" để kéo người dùng về hệ thống ví.
- Đặt link theo nền tảng:
  - **Facebook:** link trong bài, đăng trên **Fan Page** (Lazada không cho dùng trang cá nhân).
  - **Instagram:** link trong caption không bấm được → đặt ở **bio hoặc Story**, hoặc dùng **công cụ affiliate Shopee trên Instagram (mở tại VN từ 07/2026)**.
  - **TikTok:** ưu tiên sản phẩm **TikTok Shop gắn giỏ hàng**.
- **Không dùng trang trung gian tự động chuyển hướng hoặc pop-up.**

**Bước 4 — Duyệt (bắt buộc)**
- Máy trạng thái bài: `Nháp → Chờ duyệt → Đã duyệt / Bị trả lại (kèm góp ý) → Đã lên lịch → Đã đăng → Đã gỡ`.
- Admin xem trước bài **đúng như sẽ hiển thị** trên từng nền tảng (ảnh, caption, link, nhãn), rồi duyệt hoặc trả lại kèm góp ý.
- Bài đã duyệt mà bị sửa → **phải duyệt lại**.
- Audit log: ai viết, ai sửa, ai duyệt, lúc nào.

**Bước 5 — Đăng & theo dõi**
- Chỉ bài đã duyệt mới được đăng ngay hoặc lên lịch.
- **Facebook Fan Page:** đăng qua **Graph API**.
- **Instagram:** **Content Publishing API**, giới hạn **khoảng 50 bài/ngày**.
- **TikTok:** chưa đăng qua API (app chưa kiểm duyệt chỉ đăng bài riêng tư; mỗi bài phải được người dùng xác nhận trong luồng TikTok). **Bản đầu: cho tải bài đã duyệt về để đăng tay.**
- Chỉ đăng lên Page/tài khoản **đã khai báo với chương trình affiliate** (Shopee yêu cầu kênh đăng khớp kênh đã khai).
- **Giới hạn số bài/ngày trên mỗi kênh** để tránh spam (con số cụ thể ngoài IG ~50 không nêu) [gap].
- Admin có thể **gỡ bài đã đăng từ CMS** khi sản phẩm hết hàng, đổi giá hoặc vi phạm.

**Báo cáo hiệu quả**
- Thống kê **click, đơn hàng, hoa hồng** theo **bài, kênh, sản phẩm, người viết** (đối soát qua sub_id trong báo cáo đơn của sàn).
- Gợi ý sản phẩm hoặc **khung giờ đăng hiệu quả nhất**.

**Giả định cần kiểm chứng (L131–134)**
- Page affiliate có bị coi là "người có ảnh hưởng" theo Luật QC 75/2025 không (nếu có: người đăng phải đã dùng/hiểu sản phẩm).
- TikTok Content Posting API có mở cho tài khoản VN không; luồng gửi bản nháp có dùng được không.
- Danh sách "Hành Vi Bị Cấm" của Shopee affiliate và quyền dùng ảnh sản phẩm.

### 2.7 CMS / Admin — xem mục 5.

---

## 3. ACTORS & ROLES

### 3.1 Vai trò con người

| Vai trò | E/I | Quyền / trách nhiệm theo plan |
|---|---|---|
| **Chủ sở hữu / Chủ web (Owner)** | [E] (L10) | Sở hữu tài khoản Shopee Affiliate, TikTok Shop Partner, AccessTrade/Lazada/Tiki; mọi link mang tracking của chủ; giữ 20–40% hoa hồng. Quan hệ với Super Admin không nêu (có thể là cùng người) [I]. |
| **Người dùng cuối đã đăng ký (End user / Khách)** | [E] | Đăng ký/đăng nhập (SĐT, Email, Google); dán link nhận hoàn tiền; xem deal; so sánh giá; nhận cashback vào ví; xem 3 loại số dư & lịch sử đơn; gửi yêu cầu rút tiền (STK + tên ngân hàng; MoMo); đặt ngưỡng canh giá; giới thiệu bạn bè; khiếu nại "đơn không được ghi nhận" [I — CMS xử lý khiếu nại nên user phải có kênh gửi]. |
| **Khách vãng lai (Guest, chưa đăng nhập)** | [I] | Plan không định nghĩa. Ngầm định: xem deal, so sánh giá, có thể xem thẻ hoàn tiền; thông điệp "Đăng nhập để được hoàn X đồng" (L110) cho thấy guest truy cập được trang sản phẩm nhưng không nhận hoàn tiền. Guest bấm link thì sub_id là gì — không nêu [gap]. |
| **Người được giới thiệu / Người giới thiệu (Referee / Referrer)** | [E] (L81–83) | Biến thể của end user: referrer nhận thưởng khi bạn đăng ký + đơn đầu; nhận % trọn đời từ tiền hoàn của bạn. |
| **Super Admin** | [E] (L139) | Toàn quyền; cấu hình hệ thống; quản lý tài khoản quản trị. |
| **Admin vận hành** | [E] (L140) | Duyệt bài; duyệt rút tiền; quản lý deal và sản phẩm. Trong Social Publisher: xem trước, duyệt/trả lại kèm góp ý, lên lịch/đăng, gỡ bài [E, L116–127 nói "Admin"]. |
| **Biên tập viên (Editor)** | [E] (L141) | Viết và sửa bài review; gửi duyệt; dùng nút "AI làm mượt", "AI kiểm tra rủi ro"; chọn sản phẩm trong CMS. **Không tự đăng được.** Báo cáo hiệu quả theo "người viết". |
| **Kế toán / Đối soát** | [E] (L142) | Xem đối soát hoa hồng; xuất báo cáo; **duyệt chi**. (Chồng lấn với Admin vận hành "duyệt rút tiền" — xem mục 9.) |
| **CTV / Cộng tác viên** | **KHÔNG có** | Plan không nhắc tới CTV. Editor có thể là người ngoài (cộng tác viên viết bài) nhưng không nêu [gap]. |
| **Moderator / Kiểm duyệt viên** | **KHÔNG có** riêng | Chức năng duyệt nội dung giao cho Admin vận hành. |
| **CSKH / Hỗ trợ khiếu nại** | **KHÔNG có** riêng | "Xử lý khiếu nại đơn không được ghi nhận" nằm trong Vận hành tài chính (L156), không gán vai trò cụ thể [gap]. |
| **Người theo dõi MXH (Social audience)** | [I] | Người xem bài trên FB/IG/TikTok, bấm link affiliate (thẳng sàn hoặc về web). |
| **Người đăng tay TikTok** | [I] | Bản đầu tải bài đã duyệt về để "đăng tay" — ai đăng (Editor hay Admin) không nêu. |

### 3.2 Hệ thống bên ngoài

| Hệ thống | E/I | Nền tảng trao đổi gì |
|---|---|---|
| **Shopee** (sàn) | [E] | Giải mã `shp.ee`; metadata sản phẩm (tên, ảnh, giá, shop, rating); search; Flash Sale/Top bán chạy; voucher/Freeship; deeplink `shopee://`. |
| **Shopee Affiliate (Open API) / "Shopee Partner"** | [E] | Sinh link affiliate có sub_id; dữ liệu sản phẩm cho Social Publisher; báo cáo đơn/hoa hồng; API/Webhook đồng bộ trạng thái đơn (GĐ3). Khóa API quản lý trong CMS. Yêu cầu kênh đăng khớp kênh đã khai. |
| **TikTok Shop** (sàn) | [E] | Giải mã `vt.tiktok.com`; metadata; deal; deeplink `snssdk1180://`; giỏ hàng gắn trong video. |
| **TikTok Shop Partner** (affiliate) | [E] (L10) | Tài khoản affiliate của chủ; vai trò API cụ thể không nêu (Social Publisher dùng AccessTrade cho TikTok Shop). |
| **Lazada** (sàn) | [E] | `s.lazada.vn`; metadata; deal; search; deeplink `lazada://`; điều khoản cấm chỉnh sửa tài liệu QC, cấm trang cá nhân. |
| **Tiki** (sàn) | [E] | `ti.ki`; **Tiki Public API** (sơ đồ L213); search; deal; deeplink `tiki://`. |
| **AccessTrade** (mạng affiliate) | [E] | Affiliate cho Lazada/Tiki (L10) và TikTok Shop + Lazada (L93); sinh link; dữ liệu sản phẩm; báo cáo đơn; API/Webhook đồng bộ đơn (GĐ3); khóa API trong CMS; khai báo kênh. |
| **Ecomobi** (mạng affiliate) | [E] chỉ 1 lần (L158) | Chỉ xuất hiện trong "Khóa API của ... Ecomobi". Mục đích/sàn nào không nêu [gap]. |
| **Involve Asia** | **KHÔNG có** | Không nhắc tới. |
| **Ngân hàng (chuyển khoản ATM)** | [E] | Admin chuyển khoản thủ công sau duyệt; không có tích hợp API ngân hàng/Napas/VietQR [I: thủ công]. |
| **MoMo** | [E] | Kênh rút tiền (L13, L238); form rút tiền L73 chỉ nêu STK + tên ngân hàng → trường MoMo chưa định nghĩa [gap]. |
| **Google (OAuth)** | [E] | Đăng nhập Google. |
| **Nhà cung cấp OTP/SMS** | [I] | Đăng nhập bằng SĐT ngầm định cần OTP; không nêu. |
| **Email provider** | [I] | Đăng ký email; không nêu email notification. Kênh thông báo email **không có** trong plan. |
| **Zalo** (Bot/OA) | [E] | Thông báo canh giá. Loại tích hợp (Zalo OA/ZNS) không nêu. |
| **Telegram** (Bot) | [E] | Thông báo canh giá. |
| **Web Push** (Service Worker/PWA) | [E] | Thông báo canh giá. |
| **Facebook (Meta Graph API)** | [E] | Kết nối Fan Page (token, trạng thái, hạn mức ngày); đăng bài, gỡ bài; Lazada cấm trang cá nhân. |
| **Instagram (Content Publishing API)** | [E] | Kết nối IG Business; đăng ~50 bài/ngày; link bio/Story; công cụ affiliate Shopee trên IG (VN từ 07/2026). |
| **TikTok (Content Posting API)** | [E] | Chưa dùng; kết nối kênh TikTok trong CMS; bản đầu đăng tay. |
| **LLM / AI provider** | [I] | "AI làm mượt", "AI kiểm tra rủi ro", gợi ý bản nháp — nhà cung cấp/mô hình không nêu. |
| **Proxy / chống chặn cào** | **KHÔNG có** | Không nhắc tới, dù plan có cào (cheerio) và quét liên tục [gap]. |
| **Browser extension** | **KHÔNG có** | Không nhắc tới. |
| **App store (Android/iOS qua Capacitor)** | [E] tiềm năng | Khả năng đóng gói, không nằm trong roadmap. |
| **Cơ quan quản lý / khung pháp lý** | [E] | Luật QC 75/2025, NĐ 342/2025, Luật AI 134/2025, NĐ 142/2026 (không phải hệ thống kỹ thuật). |

---

## 4. Vòng đời Ví / Cashback

### 4.1 Trạng thái số dư [E] (L69–72)
- **Số dư chờ duyệt:** đơn đã mua thành công, đang giao hoặc trong hạn đổi trả (**15–30 ngày**).
- **Số dư khả dụng (Có thể rút):** đơn mà sàn **đã quyết toán hoa hồng cho admin**.
- **Đã rút:** tổng tiền đã thanh toán cho người dùng.

### 4.2 Luồng ghi nhận [E]
1. Link sinh ra gắn `sub_id = user_id` (L67, L37).
2. Sàn ghi nhận đơn thành công → hệ thống đối soát qua **API/Webhook** → map đơn về tài khoản (L68).
3. GĐ3: tự động đồng bộ trạng thái đơn qua API/Webhook Shopee Partner / AccessTrade (L243). → **GĐ2 đối soát thế nào (thủ công/import?) không nêu** [gap].
4. GĐ1: ví chỉ **"mô phỏng"** (L233).

### 4.3 Trạng thái KHÔNG có trong plan [gap]
- Không có trạng thái **Bị hủy / Bị từ chối (rejected)** cho đơn bị hoàn/hủy, không mô tả trừ ngược số dư chờ duyệt.
- Không có trạng thái của **yêu cầu rút tiền** (chờ duyệt / đã duyệt / đã chuyển / từ chối).
- Không phân biệt 15 hay 30 ngày theo sàn/ngành hàng; không nêu thời gian sàn quyết toán (thường dài hơn hạn đổi trả).

### 4.4 Rút tiền [E]
- Người dùng nhập **Số tài khoản + Tên ngân hàng** → **Admin duyệt chuyển khoản** (L73).
- Kênh: Ngân hàng (ATM) / MoMo (L238).
- CMS: Admin vận hành "duyệt rút tiền"; Kế toán "duyệt chi" (L140, L142, L155).
- **Không có:** số tiền rút tối thiểu, tần suất/hạn mức rút, phí rút, thời gian xử lý (SLA), xác minh chủ tài khoản (tên chủ TK khớp tên user), KYC [gap].

### 4.5 Chống gian lận [gap — hoàn toàn không có trong plan]
- Không có quy tắc chống: tự giới thiệu (self-referral), đa tài khoản, tự mua-hoàn, cookie stuffing, đơn ảo, lạm dụng referral trọn đời.
- Chỉ có các biện pháp kiểm soát gián tiếp: admin duyệt rút tiền thủ công; audit log mọi thao tác duyệt tiền/đổi cấu hình (L160).

### 4.6 Khác
- Xử lý khiếu nại "đơn không được ghi nhận" trong CMS (L156) — quy trình, bằng chứng yêu cầu, SLA không nêu.
- Thưởng referral cộng vào ví (L82) — vào số dư nào (chờ duyệt hay khả dụng) không nêu.

---

## 5. Năng lực Admin / CMS (L136–160, L184, L239)
*"Toàn bộ nội dung hiển thị ra ngoài (trên web lẫn MXH) và mọi dòng tiền đều được quản lý và duyệt tại đây."*

- **Phân quyền role-based:** Super Admin / Admin vận hành / Biên tập viên / Kế toán–Đối soát (chi tiết mục 3.1).
- **Quản lý nội dung:**
  - Bài review & bài Social Publisher: soạn thảo (nút "AI làm mượt", "AI kiểm tra rủi ro"), luồng duyệt, lịch đăng, **lịch sử phiên bản**.
  - Deal hot & sản phẩm nổi bật: chọn, ghim, sắp xếp, đặt thời gian hiển thị; ẩn ngay khi hết hàng/đổi giá (tự động hay thủ công không rõ).
  - Banner; trang tĩnh: giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu; FAQ.
  - Thư viện ảnh sản phẩm, lưu **nguồn gốc từng ảnh** (API sàn nào, sản phẩm nào).
  - Danh sách **từ/cụm từ cấm** và **ngành hàng bị chặn** cho AI và hệ thống kiểm tra.
- **Quản lý kênh MXH:**
  - Kết nối Facebook Fan Page, Instagram Business, TikTok: token, trạng thái kết nối, **hạn mức còn lại trong ngày**.
  - Đánh dấu kênh đã khai báo với Shopee, Lazada hoặc AccessTrade; **chưa khai báo thì không cho đăng**.
- **Vận hành tài chính:**
  - Cấu hình tỉ lệ chia hoàn tiền theo **sàn và ngành hàng**.
  - Xem đối soát đơn theo sub_id.
  - Duyệt yêu cầu rút tiền.
  - Xử lý khiếu nại "đơn không được ghi nhận".
  - (Kế toán) xuất báo cáo, duyệt chi.
- **Quản lý tích hợp:** khóa API Shopee Affiliate, AccessTrade, Ecomobi; trạng thái đồng bộ đơn; log lỗi.
- **Audit log:** mọi thao tác duyệt bài, duyệt tiền, đổi cấu hình — kèm người thực hiện & thời gian.
- **Báo cáo Social:** click/đơn/hoa hồng theo bài, kênh, sản phẩm, người viết; gợi ý sản phẩm/khung giờ.
- **Không có trong CMS** [gap]: quản lý người dùng cuối (khóa tài khoản, xem ví từng user, điều chỉnh số dư thủ công), quản lý referral, quản lý voucher, cấu hình kênh thông báo, dashboard KPI tổng.

---

## 6. Tech stack / Kiến trúc / Chi tiết triển khai (→ Addendum)

- **Frontend:** React 18/19 SPA; Vite; Mobile-First; Dark/Light mode; "Glassmorphic UI" (sơ đồ); PWA (`manifest.json` + Service Worker, "Thêm vào màn hình chính"); đóng gói Android (.apk)/iOS qua **Capacitor** không viết lại code.
- **Backend:** Node.js (máy có sẵn **v24.15.0**); Express.js RESTful; Auth & session **JWT**; Wallet & Cashback Balance Engine.
- **Link parsing/scraping:** `axios` (bắt redirect giải mã `shp.ee`, `vt.tiktok.com` "trong vài miligiây"); `cheerio` (cào HTML nhẹ); regex bóc tách ID sản phẩm/shop.
- **Smart Deeplink Engine:** scheme `shopee://`, `snssdk1180://` (TikTok), `lazada://`, `tiki://` + `sub_id`.
- **Database:** SQLite (MVP, 1 file: users, số dư ví, đơn tracking, deal hot cache) → PostgreSQL (scale) qua ORM **Prisma/Sequelize** (chưa chọn).
- **CMS/Admin:** frontend riêng tách khỏi app user (vd `/admin` hoặc `/cms`), phân quyền, trình soạn thảo, luồng duyệt, audit log.
- **Social Publisher Engine:** module AI (làm mượt, viết lại theo nền tảng, kiểm tra từ rủi ro), máy trạng thái duyệt, lịch đăng, Meta API (FB Page, IG); TikTok đăng tay; không có đường đăng bỏ qua duyệt.
- **Cấu trúc thư mục / Monorepo:** `/server` (API, bộ giải mã link, crawler, DB); `/client` (React Vite, UI, PWA). CMS nằm ở đâu trong monorepo không nêu.
- **Sơ đồ module (L193–217):** Client → REST → Backend (API Gateway, JWT, Wallet Engine) → 4 khối:
  - URL Resolver Engine (unshorten, extract item & shop, detect platform).
  - Deal & Price Scraper (Tiki Public API, Shopee Open API, Lazada/TikTok API).
  - Affiliate SubID Engine (Shopee Affiliate API, AccessTrade API, Smart Deeplink Maker).
  - Database SQLite (Users & Wallets, Cached Hot Deals, Order Tracking Log).
- Không nêu: hosting/deploy, job scheduler/queue cho quét liên tục & đăng lịch, cache, rate limiting, giám sát, backup SQLite, bảo mật khóa API (mã hóa), lưu trữ ảnh.

---

## 7. Roadmap / Giai đoạn (L221–246)

**Giai đoạn 1 — Core MVP**
1. Khởi tạo Monorepo (`/server` Express + `/client` React Vite).
2. Module chuyển đổi link & tính tiền hoàn (Core #1): giải mã link rút gọn 4 sàn; bóc tách thông tin & tính hoa hồng; Smart Deeplink.
3. Module Săn Deal Hot (Core #2): tích hợp API cào Flash Sale, bảng "Deal Chồng Deal".
4. Module So sánh giá đa sàn (Core #3): tìm đồng thời, ghim sàn rẻ nhất.
5. Giao diện Tài khoản & **Ví tích lũy mô phỏng** (số dư chờ duyệt, khả dụng).

**Giai đoạn 2 — Quản lý người dùng, Ví tiền & Admin Dashboard**
1. Auth (đăng ký, đăng nhập).
2. Trang Ví cá nhân & Lịch sử đơn theo `sub_id`.
3. Yêu cầu rút tiền về Ngân hàng (ATM / MoMo).
4. CMS (II.7): 4 vai trò; cài tỉ lệ hoàn; quản lý API affiliate; duyệt rút tiền; quản lý deal, banner, trang tĩnh; audit log.
5. Social Publisher bản đầu (II.6): editor viết, AI làm mượt & kiểm tra rủi ro, admin duyệt → đăng **Facebook Fan Page**; link sub_id theo kênh/bài; báo cáo hoa hồng theo bài. **Instagram sau Facebook. TikTok đăng tay** tới khi xác minh API.

**Giai đoạn 3 — Tự động hóa Đối soát & Nâng cao**
1. API/Webhook Shopee Partner / AccessTrade tự động đồng bộ trạng thái đơn.
2. Biểu đồ lịch sử giá & Bóc phốt Sale ảo.
3. Bot canh giá Telegram / Zalo.
4. Referral.

**Không xếp giai đoạn:** Kho Voucher (cào theo khung giờ vàng); Web Push alert; Upsell Checker (thuộc trụ cột 1 nhưng không nêu riêng); app Capacitor; chuyển PostgreSQL; Instagram publishing (chỉ "sau Facebook").

**Bước tiếp theo (L250–255):** đi sâu từng module; thiết kế DB (Users, Orders, Deals, Withdrawals); code GĐ1.

---

## 8. Metrics, KPI, Rủi ro, Pháp lý

### 8.1 Metrics / KPI
- Không có KPI kinh doanh/mục tiêu số nào (DAU, GMV, conversion, số user, doanh thu) [gap].
- Chỉ số được đo [E]: click, đơn hàng, hoa hồng theo bài/kênh/sản phẩm/người viết (Social Publisher); A/B test 2 chế độ link; "tỉ lệ giữ cookie và chốt đơn" (mục tiêu định tính của Smart Deeplink); hạn mức đăng còn lại trong ngày.
- Mục tiêu định tính: trang Deal là "nam châm" truy cập hàng ngày.

### 8.2 Rủi ro [E]
- Meta & TikTok hạ hiển thị/khóa tài khoản đăng tự động hàng loạt → giới hạn bài/ngày, bắt buộc duyệt người.
- Vi phạm điều khoản affiliate: Lazada cấm chỉnh tài liệu QC & trang cá nhân; TikTok cấm chèn thương hiệu/watermark/chữ; Shopee yêu cầu kênh khớp kênh khai báo; danh sách "Hành Vi Bị Cấm" Shopee chưa xác minh; quyền dùng ảnh sản phẩm.
- TikTok Content Posting API có thể không mở cho VN.
- Sản phẩm hết hàng/đổi giá → ẩn deal, gỡ bài.
- Rủi ro [I] không được plan nêu: bị sàn chặn cào; API affiliate thay đổi/thu hồi; mất tracking do cookie; trễ/thiếu quyết toán hoa hồng làm lệch số dư; gian lận ví; dòng tiền chi trả trước khi sàn quyết toán.

### 8.3 Pháp lý [E]
- **Luật Quảng cáo 75/2025:** người đăng chịu trách nhiệm nội dung; nhãn "Quảng cáo · Bài viết có link tiếp thị liên kết"; câu hỏi mở về "người có ảnh hưởng".
- **NĐ 342/2025:** quảng cáo ngành đặc biệt → chặn mỹ phẩm, TPCN, thiết bị y tế, thuốc ở bản đầu.
- **Luật AI 134/2025, NĐ 142/2026:** nhãn "Nội dung có hỗ trợ của AI".
- Từ ngữ tuyệt đối ("nhất", "rẻ nhất", "tốt nhất") cần tài liệu chứng minh; cấm tuyên bố công dụng chữa bệnh.
- Trang tĩnh pháp lý: điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu.
- [I] không nêu: Nghị định 13/2023 bảo vệ dữ liệu cá nhân (dù có chính sách bảo mật); nghĩa vụ thuế/hóa đơn với khoản chi cashback; quy định ví điện tử/trung gian thanh toán (giữ tiền người dùng).

---

## 9. Mơ hồ, mâu thuẫn, khoảng trống

### 9.1 Mâu thuẫn
1. **Huy hiệu "RẺ NHẤT TẠI [SÀN]" (L60)** vs AI kiểm tra rủi ro cảnh báo "rẻ nhất" khi không có chứng minh (L99, Luật QC 75/2025). Áp dụng cho Social nhưng web cũng là quảng cáo — cần quyết định ngôn từ/bằng chứng cho UI so sánh giá.
2. **Cào trang vs "qua API, không cào trang":** Trụ cột 1 "cào/truy vấn metadata", cheerio cào HTML, "API cào Deal Flash Sale" (L33, L177, L230) vs Social Publisher "qua API affiliate, không cào trang" (L92). Chính sách thu thập dữ liệu không nhất quán.
3. **Nguồn dữ liệu TikTok Shop:** sơ đồ ghi "Lazada / TikTok API" (L215) và tài khoản "TikTok Shop Partner" (L10), nhưng Social Publisher lấy TikTok Shop qua AccessTrade (L93).
4. **Duyệt rút tiền:** Admin vận hành "duyệt rút tiền" (L140) vs Kế toán "duyệt chi" (L142) — một bước hay hai bước (maker-checker)?
5. **Ví GĐ1 "mô phỏng"** nhưng GĐ1 đã có Smart Deeplink gắn `sub_id=USER_ID` — khi chưa có Auth (GĐ2) thì USER_ID lấy từ đâu?
6. **Đối soát:** mục II.4 nói đối soát qua API/Webhook; roadmap đặt tự động đồng bộ ở GĐ3 → GĐ2 có rút tiền thật nhưng chưa có đồng bộ đơn tự động.
7. **Quản lý deal trong CMS (GĐ2)** nhưng module Deal ở GĐ1 — GĐ1 deal hoàn toàn tự động?
8. **Rút tiền MoMo** (L13, L238) nhưng form rút tiền chỉ có STK + tên ngân hàng (L73).
9. **Price Drop Alert kênh:** Zalo/Telegram/Web Push (L80) vs roadmap chỉ Telegram/Zalo (L245).
10. **Tài khoản affiliate Tiki:** "AccessTrade/Lazada/Tiki" (L10) mập mờ — Tiki qua AccessTrade hay chương trình riêng? Tiki không có trong Social Publisher; Ecomobi xuất hiện mà không rõ dùng cho sàn nào.

### 9.2 Khoảng trống quan trọng
- **Chống gian lận** ví/referral: hoàn toàn không có.
- **Quy tắc rút tiền:** min amount, phí, SLA, hạn mức, KYC, trạng thái lệnh rút, xác minh chủ TK.
- **Trạng thái đơn bị hủy/hoàn** và trừ ngược số dư; xử lý khi sàn không quyết toán.
- **Guest flow:** sub_id khi chưa đăng nhập; có cho convert link không.
- **Matching sản phẩm giữa các sàn** (So sánh giá, Upsell Checker).
- **Thuật toán "Sale ảo" / "tốt nhất lịch sử"**; nguồn & tần suất lấy giá lịch sử (cần bắt đầu thu thập sớm để có 30–90 ngày).
- **Tần suất "quét liên tục"**, ngưỡng "Sắp cháy hàng", cơ chế phát hiện hết hàng/đổi giá.
- **Referral:** giá trị thưởng, % trọn đời, nguồn trích (phần chủ hay phần bạn).
- **Kho Voucher** không có trong roadmap; phạm vi pháp lý của việc cào voucher.
- **CTV, Moderator, CSKH, quản lý user cuối** không định nghĩa; Owner vs Super Admin.
- **Kênh khiếu nại** phía user & quy trình xử lý.
- **Email / SMS OTP / LLM provider / proxy / browser extension / hosting** không nêu.
- **KPI kinh doanh** và tiêu chí thành công MVP không có.
- **Giới hạn bài/ngày** cho Facebook & TikTok không có con số.
- **Scheme TikTok `snssdk1180://`** cần xác minh cho app TikTok VN; Smart Deeplink trên iOS/desktop fallback không mô tả.
- **Pháp lý ví/giữ tiền, thuế, bảo vệ dữ liệu cá nhân (NĐ 13/2023)** không đề cập.
- Ngôn ngữ/thị trường: ngầm định tiếng Việt, VND [I].
