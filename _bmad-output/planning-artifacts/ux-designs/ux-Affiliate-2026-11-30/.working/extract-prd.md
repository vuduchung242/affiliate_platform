# Trích xuất UX từ PRD — Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate

Nguồn: `prds/prd-Affiliate-2026-11-17/prd.md` (status: final, updated 2026-11-26) — có thẩm quyền; `addendum.md` (chỉ phần ảnh hưởng UX); `plan.md` (cảm giác/phong cách). Trích xuất ngày 2026-11-30. Không thêm nội dung mới; mọi ID FR/UJ/NFR/§ giữ nguyên để trích dẫn.

- Tên sản phẩm: *"Tên làm việc — cần xác nhận."* (PRD dòng 9). Chưa có tên thương hiệu, màu, logo nào trong PRD/plan.
- PRD §8: "Khung điều hướng chính của web cho Thành viên (đầu vào cho `bmad-ux`): các tab **Dán link, Deal, So sánh, Voucher và Sổ hoàn tiền**; trang chủ có banner (FR-63) và Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`."
- Hành trình UJ do PM soạn từ plan theo Fast path: `[ASSUMPTION: cần anh kể lại một phiên thật để xác nhận]` (§2.3).

---

## 1. Thuật ngữ (§3) — dùng đúng từ, không dùng từ đồng nghĩa

**Nhà bán và link**
- **Lĩnh vực** — nhóm lớn của Nhà bán (TMĐT, Du lịch, Giáo dục, Phần mềm…), khai báo trong CMS bằng Hồ sơ Lĩnh vực; có nhiều Ngành hàng.
- **Hồ sơ Lĩnh vực** — lược đồ thuộc tính, tham số tìm kiếm/giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị, Chính sách hoàn tiền mặc định (FR-84).
- **Hồ sơ pháp lý** — mức rủi ro, căn cứ, giấy tờ, cảnh báo bắt buộc, nhãn quảng cáo; quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép*.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate (Shopee, Agoda, e-learning…).
- **Chương trình** — một Nhà bán đi qua một kênh affiliate cụ thể; mang điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt, Năng lực.
- **kênh affiliate** — Mạng affiliate hoặc chương trình affiliate trực tiếp của Nhà bán; Mạng trực tiếp cũng là một kênh affiliate.
- **Quyền hoàn tiền** — *Cho phép* (mặc định) hoặc *Cấm*.
- **Bộ kết nối** — tích hợp theo giao diện chuẩn; Mạng trực tiếp có 4 loại: Postback S2S, plugin nền tảng web, Mã nhúng JavaScript, xác nhận trong Cổng Nhà bán/tải file.
- **Sàn TMĐT** — Shopee, TikTok Shop, Lazada lúc ra mắt; Tiki là ứng viên.
- **Shop** — người bán trên một Sàn TMĐT.
- **Năng lực Nhà bán** — tập tính năng Chương trình hỗ trợ (hoàn tiền, thông tin SP, giá thời gian thực, tìm kiếm, so sánh, Deal, Lịch sử giá, Voucher, mở app, deeplink, postback); quyết định tính năng nào hiện.
- **Cửa hàng hoàn tiền** — trang riêng mỗi Nhà bán: mức hoàn, điều kiện, thời gian duyệt, nút đi tới Nhà bán (FR-82).
- **Sản phẩm** — mặt hàng/dịch vụ cụ thể (hàng TMĐT, phòng, tour, vé, khóa học…).
- **Ngành hàng** — nhóm phân loại SP trong Lĩnh vực (Công nghệ, Thời trang, Gia dụng; Khách sạn, Tour; Ngoại ngữ…).
- **Link gốc** — URL người dùng dán vào (đầy đủ hoặc rút gọn `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`); có thể là trang chủ Nhà bán.
- **Link hoàn tiền** — link affiliate hệ thống sinh, gắn Sub_id, mở được app Nhà bán.
- **Sub_id** — mã ẩn danh quy đơn; 4 loại: Thành viên, Bài đăng, Khách, Sale.
- **Lượt chuyển đổi** — một lần sinh Link hoàn tiền (không phải đơn hàng).
- **Mạng affiliate** — trung gian (AccessTrade, Ecomobi, Involve Asia…).
- **Nguồn dữ liệu** — nguồn lấy thông tin SP/giá/Deal/Voucher; có trạng thái sức khỏe, loại, điều khoản.

**Hoa hồng và hoàn tiền**
- **Hoa hồng**; **Hoa hồng thực tế** (kênh báo); **Hoa hồng ước tính** (trước khi có đơn).
- **Hành động chuyển đổi** — đơn hàng, đặt chỗ, đăng ký khóa học, mở tài khoản…
- **Mô hình hoa hồng**; **Thư viện mẫu hoa hồng** (M1–M13); **Trần hoa hồng**; **Giá trị thuần** (cơ sở tính; TMĐT: sau voucher, không gồm ship).
- **Tỉ lệ chia** — % Hoa hồng ghi cho Thành viên.
- **Hoàn tiền dự kiến** — ước tính, *chưa phải cam kết*.
- **Giá sau hoàn** — Giá bán (hoặc Giá deal) − Hoàn tiền dự kiến. "Nhãn hiển thị do UX chọn, nhưng không dùng từ tuyệt đối như 'kịch sàn' hay 'nhất' (§7)."
- **Đơn ghi nhận**; **Đơn chưa quy được**; **Thời điểm đặt đơn** (mốc chọn phiên bản Chính sách).
- **Trạng thái đơn** — *Chờ duyệt*, *Bị gắn cờ*, *Đã duyệt*, *Đã hủy*, *Bị thu hồi* (FR-22).
- **Thu hồi toàn phần** / **điều chỉnh một phần**.
- **Thời gian duyệt dự kiến**; **Mẫu vòng đời đơn** (TMĐT tính từ ngày đặt; khách sạn từ ngày trả phòng).

**Sổ hoàn tiền và chi trả**
- **Sổ hoàn tiền** — *không phải ví điện tử*: không nạp, không chuyển, không thanh toán.
- **Sổ** — tên chung của Sổ hoàn tiền và Sổ hoa hồng sale (Thành viên có Hồ sơ Sale có hai Sổ).
- **Bút toán** — dòng bất biến. Ghi có: Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương, Hoa hồng sale, *Xóa nợ*. Ghi nợ: Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản, Phí Sale. **Bút toán đảo**. Trạng thái ghi có: *chờ duyệt* / *khả dụng*.
- **Số dư chờ duyệt**; **Số dư khả dụng** (có thể âm); **Phải thu Thành viên**; **Đã chi**.
- **Điều kiện khả dụng** — duy nhất: Chủ hệ thống đã nhận tiền của kênh cho chính đơn đó.
- **Kỳ đối soát**; **Tỉ giá quy đổi**; **Sổ cái Chủ hệ thống**.
- **Tài khoản nhận tiền** — ngân hàng, số TK, tên chủ TK; dữ liệu nhạy cảm.
- **Kỳ chi trả** — mặc định hằng tháng, **ngày chốt** 15, **ngày chi** 20; **Thời điểm chốt** = cuối ngày chốt.
- **Yêu cầu chi trả** — hệ thống tự tạo; Thành viên không tạo.
- **Lô chi trả**; **Hoàn tất**; **Bị hoàn trả**; **Sự cố chi trả**.

**Chính sách và giới thiệu**
- **Chính sách** (5 loại: Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu, Chính sách phí, Chính sách thuế); **Kỳ hiệu lực** `[bắt đầu, kết thúc)`; **Lớp nền** / **lớp theo kỳ**; **Dịch vụ chính sách**.
- **Người giới thiệu**; **Người được giới thiệu**; **Quan hệ giới thiệu** (một cấp, có thời hạn); **Mã giới thiệu** và **link giới thiệu** (không phải Link hoàn tiền); **Thưởng giới thiệu**; **Thưởng khuyến mại** (số tiền cố định/đơn, ngoài Tỉ lệ chia); **Trần tiền ghi mỗi đơn**.
- **Chính sách phí**; **Phí** (*Phí phía Nhà bán*, *Phí phía Sale*, Phí chuyển khoản); **Phí không gắn đơn**; **Tham số chi trả**; **Chính sách thuế**; **Loại người nhận** (Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp).

**Mạng affiliate trực tiếp**
- **Mạng trực tiếp** ("Mạng trực tiếp của nền tảng"); **Doanh thu của nền tảng**; **Nhà bán trực tiếp** (website riêng; trạng thái hợp đồng thêm *Đang chuyển*, *Đang chấm dứt*).
- **Cổng Nhà bán**; **Tài khoản Cổng Nhà bán**; **Kế toán / Kế toán công nợ / Kế toán Nhà bán** (ba vai trò khác nhau).
- **Chiến dịch**; **Sale**; **Hồ sơ Sale**; **Tên hiển thị của Sale**; **Số định danh của Sale** (CCCD/MST tự khai, không phải eKYC); **Hạng sale**; **Cổng Sale**; **Link sale**; **Mã sale**; **Đơn tự mua**.
- **Điểm nhận click**; **`click_id`**; **Cookie window** (mặc định 30, trần 90 ngày); **Postback**; **Kiểm tra tích hợp**; **Thời hạn khóa đơn**; **Giao dịch bù trừ** (kể cả *do nền tảng khởi tạo*); **Đang tranh chấp**.
- **Hoa hồng gốc**; **Tổng Nhà bán trả** ("tổng chi phí mỗi đơn"); **Hoa hồng sale**; **Sổ hoa hồng sale**; ***Chờ nhãn hàng thanh toán*** (tên giữ theo quyết định 2026-11-26).
- **Tài khoản trả trước** (không gọi là "ví"); **Số dư trả trước** (*tạm giữ* + *còn dùng được*); **Mã nạp**; **Hợp đồng đối soát**; **Hạn mức công nợ**; **Phải thu Nhà bán trực tiếp**; **Tiền Nhà bán trả thừa**; **Đối chiếu tiền vào**; **Yêu cầu hoàn tiền cho Nhà bán trực tiếp**; **Ngày quyết toán**.

**Deal và giá**
- **Deal**; **Deal chồng Deal** (Giá sau hoàn = Giá deal − Hoàn tiền dự kiến); **Giá bán**; **Giá gốc**; **Giá deal** (% giảm so với Giá gốc, không gộp tiền hoàn); **Sản phẩm nổi bật**; **Nhóm sản phẩm tương đương** (có độ tin cậy); **Lịch sử giá**; **Cảnh báo giá**; **Voucher**.

**Nội dung và vận hành**
- **Bài đăng**; **Ngành phụ trách**; **Điểm xu hướng**; **Sản phẩm xu hướng**; **Thời gian nghỉ đăng lại**; **Kênh MXH**; **Nhãn bắt buộc**; **Trang link Instagram**.
- **kênh thông báo** (Zalo, Telegram, Web Push, email, SMS); **kênh truy cập** (web hoặc PWA).
- **Khiếu nại**; **Cờ gian lận**; **Yêu cầu gỡ**; **Vai trò**; **Quyền**; **Tài khoản quản trị** (tách khỏi tài khoản Thành viên); **Chủ hệ thống** (*Owner*); **Quyền tài chính**; **Thay đổi cấu hình tài chính**; **Thành viên liên quan**; **Công tắc tính năng**; **Điều kiện ra mắt**; **Nhật ký kiểm toán**.

Đối chiếu tên plan → PRD (addendum §G.3): Smart Deeplink → Link hoàn tiền mở thẳng app; "Giá thực chi", "Giá Siêu Rẻ Kịch Sàn" → Giá sau hoàn; "Wallet, ví" → Sổ hoàn tiền; "Rút tiền" → không có thao tác rút tiền, hệ thống tự tạo Yêu cầu chi trả.

---

## 2. Personas / vai trò

### 2.1 Người dùng cuối (§4.1) — web/PWA
| Tác nhân | Làm được | Không làm được |
|---|---|---|
| **Khách** (chưa đăng nhập) | Dán Link gốc, xem Hoàn tiền dự kiến; xem Deal, So sánh giá, Lịch sử giá, Voucher; đọc trang tĩnh | Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền. `[ASSUMPTION]` link Khách mang Sub_id loại khách → Khách không được hoàn |
| **Thành viên** | Mọi quyền Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền, lịch sử theo từng đơn, Đơn ghi nhận; nhận chi trả tự động; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền; tự tạo Yêu cầu chi trả |
| **Người giới thiệu** (trạng thái của Thành viên) | Xem danh sách Người được giới thiệu (ẩn danh một phần), Thưởng giới thiệu, Chính sách giới thiệu | Xem đơn chi tiết/dữ liệu cá nhân của Người được giới thiệu |
| **Sale** (Thành viên có Hồ sơ Sale đã duyệt; `[ASSUMPTION]` không phải loại tài khoản riêng) | Mọi quyền Thành viên; lấy Link sale, Mã sale; xem click, đơn, Hoa hồng sale; nhận chi tự động | Xem dữ liệu người mua; lấy link Chương trình sàn khi cờ "Cho Sale lấy link" tắt; tự tạo Yêu cầu chi trả; nhận Hoa hồng sale cho đơn tự mua |
| **Khán giả MXH** | Bấm link trong Bài đăng (thẳng sang Nhà bán hoặc về trang Sản phẩm trên web) | — (không tài khoản) |

Persona tên trong UJ: **Lan** (nhân viên văn phòng, UJ-1, UJ-6), **Minh** (sinh viên, 5 phút trưa, UJ-2), **Tuấn** (cẩn trọng, UJ-3), **Hoa** (Thành viên lâu năm, UJ-4), **Bảo** (UJ-8), **Vy** (Sale, kênh TikTok review đồ uống, UJ-10/11). JTBD §2.1: Người mua có sẵn SP; Người săn deal; Người cẩn trọng; Người giới thiệu; Nhà bán trực tiếp; Sale; Đội vận hành.

Không phải người dùng (§2.2): Shop trên Sàn muốn đăng SP; người dùng như ví/thanh toán; Affiliate/KOL muốn link dưới tài khoản riêng; người mua ngoài VN.

### 2.2 Vai trò CMS (§4.2) — mỗi Tài khoản quản trị giữ 1+ Vai trò; 2FA bắt buộc
| Vai trò | Trách nhiệm/quyền chính | Ghi chú |
|---|---|---|
| **Chủ hệ thống (Owner)** | Phê duyệt Lô chi trả, Chính sách, thay đổi cấu hình tài chính, mở Nhà bán (Đang mở), khóa vĩnh viễn; xem toàn bộ tài chính; bật công tắc Tài khoản trả trước/Mạng trực tiếp/eKYC Sale; cấu hình thời điểm khai Tài khoản nhận tiền | Luôn ≥1; không tự xóa; chỉ Owner gán/gỡ Owner; Dừng khẩn cấp/Hủy lịch Chính sách |
| **Super Admin** | Cấu hình hệ thống, Tài khoản quản trị & Vai trò (trừ Owner/Quyền tài chính), tích hợp, khóa API, Nguồn dữ liệu, Kênh MXH, Công tắc tính năng | `[ASSUMPTION]` không có quyền phê duyệt chi trả |
| **Admin vận hành** | Duyệt/đăng/gỡ Bài đăng; Nhà bán, Lĩnh vực, Ngành hàng; Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh; Yêu cầu gỡ; Nhóm sản phẩm tương đương; phân công Ngành phụ trách; khóa/mở Thành viên khi có cờ; đặt Quyền hoàn tiền | Không duyệt bài mình đã sửa |
| **Biên tập viên** | Xem Sản phẩm xu hướng Ngành phụ trách; soạn/sửa Bài đăng; đề xuất Deal, Sản phẩm nổi bật, Voucher; soạn nháp trang tĩnh | Không tự đăng/tự duyệt; có thể là cộng tác viên ngoài (§13 Q14) |
| **Kế toán / Đối soát** | Đối soát, xác minh Yêu cầu chi trả, chuyển khoản & ghi mã GD, đề xuất Điều chỉnh, soạn Chính sách thuế, xuất báo cáo, tải file đối soát, nhập sao kê | Không phê duyệt lô chứa yêu cầu mình đã xác minh |
| **Quản lý chính sách** `[ASSUMPTION: vai trò mới]` | Soạn, mô phỏng, gửi duyệt Chính sách hoàn tiền, Thưởng khuyến mại, giới thiệu, phí | Hiệu lực sau khi Owner duyệt |
| **CSKH** `[ASSUMPTION]` | Tra cứu Thành viên (Tài khoản nhận tiền bị che), xử lý Khiếu nại, đề xuất ghi đơn thủ công | Không sửa Sổ hoàn tiền |
| **Kiểm soát rủi ro** `[ASSUMPTION]` | Cảnh báo gian lận, gắn/gỡ cờ, tạm khóa, đề xuất khóa vĩnh viễn, cấu hình quy tắc | Có thể cùng người với Kế toán |
| **Người xem báo cáo** | Chỉ xem dashboard, đã ẩn dữ liệu cá nhân | Cố vấn/nhà đầu tư |
| **Quản lý Nhà bán trực tiếp** `[ASSUMPTION]` | Sàng lọc & đề xuất mở Nhà bán trực tiếp; rà/tạm dừng Chiến dịch; duyệt Hồ sơ Sale có cờ, gán Hạng sale; hỗ trợ Kiểm tra tích hợp; tranh chấp & Khiếu nại đơn Mạng trực tiếp; đề xuất Giao dịch bù trừ; xác minh đổi TK nhận hoàn; gỡ Link sale | Không thao tác tiền Tài khoản trả trước/hóa đơn |
| **Kế toán công nợ** `[ASSUMPTION]` | Nhập sao kê tiền nạp; khớp nạp/thanh toán; lập/gửi hóa đơn; theo dõi Phải thu; đề xuất Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp | Không tự duyệt đề xuất của mình |

Vai trò tùy chỉnh (FR-61): Super Admin tạo từ danh mục Quyền, trừ Vai trò có Quyền tài chính; hệ thống chặn Vai trò vi phạm tách quyền.

Nguyên tắc tách quyền ảnh hưởng UI (§4.2): tách theo **Tài khoản quản trị**, không theo người; một tài khoản không làm hai bước liên tiếp của cùng Yêu cầu chi trả (xác minh → phê duyệt → ghi Đã chuyển → xác nhận thất bại/hoàn trả); người soạn Bài đăng không duyệt; người đề xuất Điều chỉnh không duyệt; "chế độ đội nhỏ" chỉ cho Chính sách (không cho phí/thuế); không thao tác tài chính trên Thành viên liên quan; ngưỡng tự duyệt Điều chỉnh 200.000đ/bút toán, 500.000đ/30 ngày `[ASSUMPTION]`. Cấu hình đội tối thiểu: một người giữ hai Tài khoản quản trị (Kế toán + Owner). FR-60: "Menu chỉ hiện các chức năng mà tài khoản có Quyền." Ma trận Quyền đầy đủ ở §4.2 (hai bảng).

### 2.3 Người dùng Cổng Nhà bán (§4.4) — tài khoản riêng, 2FA `[ASSUMPTION]`
| Tác nhân | Làm được | Không làm được |
|---|---|---|
| **Chủ Nhà bán** | Tạo/khóa Tài khoản Cổng Nhà bán; khai/đổi Chiến dịch; cài tích hợp, Kiểm tra tích hợp, xoay khóa postback; xác nhận/hủy/sửa đơn trước khóa; báo nghi gian lận đơn đã khóa; yêu cầu Giao dịch bù trừ; duyệt Sale tham gia; gán Mã sale; nạp tiền; xem hóa đơn; ký Hợp đồng đối soát; yêu cầu chuyển hình thức/chấm dứt; gửi Khiếu nại | Xem dữ liệu Sale ngoài Tên hiển thị và kênh bán hàng; sửa đơn đã khóa; rút/chuyển Số dư trả trước; đổi TK nhận hoàn không qua xác minh |
| **Kế toán Nhà bán** | Nạp tiền; xem/tải chứng từ, hóa đơn, Số dư trả trước, công nợ; xác nhận/hủy/sửa đơn trước khóa; tải file đơn; Khiếu nại về Phí, hóa đơn | Đổi Chiến dịch, tích hợp, khóa postback; tạo tài khoản |

---

## 3. Hành trình người dùng (§2.3)

### UJ-1. Lan dán link Shopee và biết ngay được hoàn bao nhiêu — *Member web/PWA*
- Bối cảnh: nhân viên văn phòng xem nồi chiên không dầu 1.290.000đ trên app Shopee. Đã đăng nhập; **PWA đã thêm ra màn hình chính**.
1. Bấm "Chia sẻ → Sao chép liên kết" trên Shopee → `shp.ee/...`.
2. Mở nền tảng, dán vào ô chuyển đổi.
3. Thẻ tóm tắt: giá 1.290.000đ, **Hoàn tiền dự kiến 18.000đ**, Giá sau hoàn 1.272.000đ, kèm dòng "Lazada đang có sản phẩm tương đương, Giá sau hoàn 1.245.000đ".
- **Cao trào:** bấm gợi ý Lazada → thẻ tóm tắt SP Lazada (FR-10) → bấm nút mua → app Lazada mở thẳng tới SP → đặt hàng.
- Kết thúc: vài giờ sau thông báo "Đơn đã được ghi nhận, Hoàn tiền dự kiến 16.000đ, trạng thái Chờ duyệt, thường mất 1–4 tháng"; khoản xuất hiện trong lịch sử hoàn tiền theo từng đơn của Sổ hoàn tiền, kèm trạng thái và ngày dự kiến được chi (FR-27).
- Ngoại lệ: chưa đăng nhập → vẫn hiện Hoàn tiền dự kiến, nút mua thành **"Đăng nhập để nhận 18.000đ hoàn tiền"**.
- FR: FR-5–FR-10, FR-27, FR-58; phục vụ §5.1, §5.2, §5.6.

### UJ-2. Minh lướt Deal chồng Deal lúc 12h trưa — *Member web/PWA*
- Sinh viên, 5 phút nghỉ trưa mỗi ngày.
1. Mở trang Deal, lọc Ngành hàng "Công nghệ".
2. Mỗi thẻ Deal: huy hiệu Nhà bán, đồng hồ đếm ngược 01:12:40, thanh "Đã bán 85% – Sắp cháy hàng" (nếu có dữ liệu, FR-12).
3. Mỗi thẻ ba con số: Giá deal kèm mức giảm so với Giá gốc (vd -40%), Hoàn tiền dự kiến, Giá sau hoàn.
4. Thẻ TikTok Shop có thể không có đồng hồ và thanh đã bán (chưa nguồn nào cung cấp flash sale TikTok Shop).
- **Cao trào:** bấm một tai nghe → app TikTok Shop mở đúng SP → đặt hàng.
- Ngoại lệ: deal hết giờ/hết hàng khi đang xem → thẻ chuyển xám, ghi "Đã kết thúc lúc 12:04", không cho bấm mua.
- FR: FR-11–FR-14, FR-8, FR-9.

### UJ-3. Tuấn so sánh giá một mẫu điện thoại và đặt cảnh báo giá — *Member web/PWA + Telegram*
1. Gõ "Galaxy A56 8/256". Bảng kết quả từ Shopee, TikTok Shop, Lazada sắp theo Giá sau hoàn; mỗi dòng có Giá bán và Giá sau hoàn.
2. Trong Nhóm sản phẩm tương đương, dòng thấp nhất mang nhãn **"Giá thấp nhất trong các kết quả tìm thấy lúc 14:32"** (FR-18).
3. Mở biểu đồ Lịch sử giá 90 ngày, thấy giá hiện tại cao hơn đáy cũ 400.000đ (FR-42).
4. Đặt Cảnh báo giá ở 7.500.000đ, nhận qua Telegram.
- Kết thúc (cao trào): 9 ngày sau bot Telegram nhắn giá đã chạm ngưỡng, kèm link mua có hoàn tiền.
- FR: FR-16–FR-19, FR-41–FR-45, FR-57.

### UJ-4. Hoa giới thiệu bạn bè theo chính sách tháng 12 — *Member web/PWA + Zalo*
1. Mở trang "Giới thiệu bạn bè", đọc Chính sách giới thiệu đang hiệu lực: "Từ 01/12 đến 31/12: nhận 5% hoa hồng affiliate từ mọi đơn của bạn bè trong 90 ngày kể từ khi bạn bè đăng ký".
2. Gửi Mã giới thiệu qua Zalo.
3. Hai người bạn đăng ký và mua hàng.
- **Cao trào:** Sổ hoàn tiền có thêm dòng "Thưởng giới thiệu" ở chờ duyệt, ghi rõ đơn nguồn và phiên bản Chính sách giới thiệu theo Thời điểm đặt đơn; khả dụng cùng lúc với Bút toán Hoàn tiền đơn của bạn (FR-39).
- FR: FR-33, FR-37, FR-38–FR-40, FR-27.

### UJ-5. Ngọc viết bài review, Khoa duyệt và đăng lên Fan Page — *CMS*
- Ngọc: Biên tập viên, Ngành hàng Gia dụng. Khoa: Admin vận hành.
1. Ngọc đăng nhập CMS; trang đầu hiện ngay 20 Sản phẩm xu hướng Gia dụng.
2. Chọn máy hút bụi Shopee có lý do "lượng bán +240% trong 7 ngày · Hoa hồng ước tính 25.000đ/đơn · có video của Shop", bấm "Tạo bài".
3. Hệ thống tự điền tên, giá, Giá sau hoàn, ảnh gốc, video Shop.
4. Viết review, dùng "AI làm mượt" ra caption Facebook.
5. "AI kiểm tra rủi ro" cảnh báo "rẻ nhất thị trường" chưa có tài liệu → sửa, gửi duyệt.
6. Khoa xem trước đúng như hiển thị trên Facebook kèm Nhãn bắt buộc → duyệt, lên lịch 20:00.
- Kết thúc: đăng đúng giờ; báo cáo click, đơn, hoa hồng của riêng bài.
- FR: FR-76, FR-77, FR-49, FR-78, FR-50–FR-56.

### UJ-6. Hà xác minh và Phong phê duyệt Yêu cầu chi trả Kỳ tháng 12 — *CMS (+ thông báo Member)*
- Bối cảnh: hết ngày chốt 15/12, Lan có 215.000đ Số dư khả dụng; **Lan không bấm gì**, hệ thống tự tạo Yêu cầu chi trả (FR-28). Lan nhận "Ngày 20/12 bạn sẽ nhận 215.000đ về tài khoản •••• 6789" (FR-58).
1. Hà (Kế toán) mở hàng đợi chi trả, đối chiếu Đơn ghi nhận cấu thành; không cờ → "Xác minh".
2. Phong (Owner) xem Lô chi trả đã xác minh, phê duyệt.
3. Hà nhập người nhận vào app ngân hàng; ngân hàng trả "NGUYEN THI LAN"; Hà nhập vào CMS, hệ thống báo khớp (FR-29).
4. Ngày 20/12, Hà chuyển khoản, nhập mã giao dịch, đánh dấu "Đã chuyển". (Hà và Phong có thể là cùng một người giữ hai Tài khoản quản trị.)
- Kết thúc: Lan nhận thông báo kèm mã GD; Sổ hoàn tiền ghi "Đã chi 215.000đ", các đơn chuyển "đã chi ở Kỳ chi trả tháng 12" (FR-27); nhập sao kê khớp → *Hoàn tất* (FR-90).
- Ngoại lệ 1: tên "NGUYEN VAN NAM" không khớp → *Bị từ chối* "Tên chủ tài khoản không khớp"; tiền về Số dư khả dụng, kỳ sau; Lan nhận email + thông báo yêu cầu sửa Tài khoản nhận tiền.
- Ngoại lệ 2: ngân hàng lỗi → Hà đính ảnh lỗi, *Chuyển thất bại*, Phong xác nhận; tiền về kỳ sau; Lan được yêu cầu kiểm tra Tài khoản nhận tiền.
- Ngoại lệ 3: 17/12 Lan đổi Tài khoản nhận tiền → yêu cầu *Đã hủy* "Tài khoản nhận tiền đã thay đổi"; chi ở kỳ tháng 1 tới tài khoản mới (FR-3).
- FR: FR-3, FR-27–FR-30, FR-58, FR-90.

### UJ-7. Quân lập Chính sách hoàn tiền cho đợt 12.12 — *CMS*
1. Quân (Quản lý chính sách) tạo phiên bản mới lớp theo kỳ: Tỉ lệ chia 80% Thời trang trên Shopee, Kỳ hiệu lực 00:00 12/12 → trước 00:00 13/12.
2. Chạy mô phỏng trên 3 đơn mẫu, xem tác động phần giữ lại, gửi duyệt.
3. Phong phê duyệt.
- Kết thúc: đúng 00:00 12/12, Hoàn tiền dự kiến trên mọi thẻ thời trang Shopee đổi; 00:00 13/12 tự quay về; đơn đặt 12/12 giữ 80% dù duyệt nhiều tuần sau.
- FR: FR-31, FR-34–FR-36, FR-7.

### UJ-8. Bảo đặt khách sạn Đà Lạt và một khóa tiếng Anh — *Member web/PWA (Lĩnh vực ngoài TMĐT)*
- Phụ thuộc: Lĩnh vực Du lịch/Giáo dục mở qua FR-88; §13 Q18, Q20; lúc ra mắt chỉ chứng minh bằng dữ liệu thử (§9.1).
1. Chọn Lĩnh vực Du lịch; nhập điểm đến, ngày nhận/trả phòng, số khách.
2. Bảng so sánh: cùng khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.
3. Bấm mua từ bảng → **cảnh báo của Chương trình hiện ngay trước khi đi tới Nhà bán**, vd "đặt và thanh toán bằng tên của chính bạn" (FR-8).
4. Bấm mua ở Nhà bán có Giá sau hoàn thấp hơn, đặt phòng.
5. Tối: mở Cửa hàng hoàn tiền e-learning, thấy "Hoàn 40.000đ mỗi khóa học", bấm đi tới, đăng ký khóa.
- Kết thúc: Sổ hoàn tiền có 2 Bút toán chờ duyệt (đặt phòng ghi rõ chỉ duyệt sau ngày trả phòng; khóa học).
- Ngoại lệ: hủy phòng → Đơn ghi nhận Đã hủy, Bút toán đảo kèm lý do (FR-24).
- FR: FR-83, FR-16, FR-17, FR-8, FR-82, FR-84, FR-85, FR-24.

### UJ-9. Chị Mai mở Mạng trực tiếp cho shop trà trên Haravan — *Cổng Nhà bán*
- Phụ thuộc: ứng dụng Haravan đã phát hành (FR-104, ĐK-15); công tắc Tài khoản trả trước bật; cookie window thấy là cookie window thực tế của app Haravan (§13 Q33).
1. Đăng ký Cổng Nhà bán: khai website, giấy ĐKKD, Ngành hàng. Quản lý Nhà bán trực tiếp sàng lọc, Owner duyệt mở (FR-97).
2. Cài ứng dụng trên Haravan, chạy Kiểm tra tích hợp: click thử, đơn thử, hủy đơn thử — mọi bước đạt (FR-107).
3. Tạo Chiến dịch: hoa hồng 10% Giá trị thuần, cookie window 30 ngày, thời hạn trả hàng 7 ngày → Thời hạn khóa đơn 14 ngày, bật tự duyệt (FR-99, FR-108).
4. Đã chọn Tài khoản trả trước lúc đăng ký; sau duyệt mở, quét **VietQR** nạp 5.000.000đ; Số dư trả trước cập nhật khi khớp Mã nạp; có chứng từ nạp (FR-109, FR-111).
- **Cao trào:** đơn 500.000đ qua Link sale; Cổng hiện **"Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ"**, số tiền được tạm giữ (FR-95, FR-109).
- Kết thúc: hết 14 ngày không hủy → tự duyệt; 60.000đ + thuế GTGT trên phí trừ khỏi Số dư trả trước; hóa đơn GTGT cuối tháng chỉ ghi phí dịch vụ.
- Ngoại lệ: Số dư trả trước dưới ngưỡng cảnh báo → cảnh báo; không nạp → không đủ tạm giữ → Chiến dịch tự dừng; Link sale vẫn đưa tới shop nhưng click mới không tính hoa hồng tới khi nạp.
- FR: FR-97–FR-99, FR-104, FR-107–FR-109, FR-95, FR-111.

### UJ-10. Vy làm Sale cho shop trà của chị Mai — *Member web/PWA → Cổng Sale*
1. Bấm "Đăng ký làm Sale", khai Hồ sơ Sale: họ tên, kênh TikTok, loại Sale cá nhân, Tài khoản nhận tiền dùng lại; đồng ý Điều khoản Sale (FR-100).
2. Trong Cổng Sale chọn hộp trà 500.000đ, thấy **"Bạn nhận 50.000đ mỗi đơn"**; lấy Link sale, gắn vào video (FR-101).
3. Người xem bấm link → Điểm nhận click → website shop → đặt hàng (FR-102).
- **Cao trào:** Vy thấy đơn mới trong Cổng Sale ở chờ duyệt, kèm ngày khóa đơn (FR-101, FR-113).
- Kết thúc: đơn tự duyệt, trừ Số dư trả trước → Hoa hồng sale khả dụng ngay; tới thời điểm chốt Sổ hoa hồng sale có 260.000đ (≥ ngưỡng 200.000đ); Vy đã khai CCCD khi được nhắc trước Yêu cầu chi trả đầu tiên → hệ thống tự tạo Yêu cầu chi trả.
- Ngoại lệ: shop dùng Hợp đồng đối soát chưa trả hóa đơn → Hoa hồng sale hiện *Chờ nhãn hàng thanh toán*, chưa vào Kỳ chi trả; Vy tự mua qua Link sale của mình → không tính Hoa hồng sale, tính như mua qua app hoàn tiền, Cổng Sale ghi lý do (FR-112, FR-116).
- FR: FR-100–FR-102, FR-112, FR-113, FR-28.

### UJ-11. Anh Tú xử lý một đơn bị hủy sai — *CMS (+ Cổng Sale, Cổng Nhà bán)*
- Anh Tú: Quản lý Nhà bán trực tiếp. Shop hủy đơn của Vy với lý do "trả hàng", người mua nói đã nhận.
1. Vy gửi Khiếu nại "đơn bị hủy sai" từ Cổng Sale; chuyển cho Quản lý Nhà bán trực tiếp (FR-66, FR-67, FR-106).
2. Anh Tú xem lượt click theo `click_id`, postback nguyên bản, lịch sử Trạng thái đơn (FR-103).
3. Yêu cầu shop gửi bằng chứng trả hàng qua Cổng Nhà bán.
- **Cao trào:** shop không có bằng chứng → kết luận "Sale đúng", đề xuất ghi lại đơn; chị Mai nhận thông báo, có 7 ngày phản đối kèm bằng chứng.
- Kết thúc: hết 7 ngày, Owner duyệt; đơn ghi lại, Tổng Nhà bán trả trừ vào Số dư trả trước, Hoa hồng sale ghi lại; Vy thấy kết luận trong luồng Khiếu nại.
- Ngoại lệ: shop có bằng chứng → "Nhà bán đúng", Khiếu nại *Từ chối*, Vy thấy lý do.
- FR: FR-66, FR-67, FR-103, FR-106, FR-108.

(Không có UJ nào khác ngoài UJ-1..UJ-11.)

---

## 4. Bề mặt & màn hình suy ra

### (a) Web/PWA cho Thành viên (mobile-first, PWA, sáng/tối; §8, NFR-8)
Điều hướng tab `[ASSUMPTION]`: Dán link · Deal · So sánh · Voucher · Sổ hoàn tiền; trang chủ có banner + Sản phẩm nổi bật.
- **Đăng ký/đăng nhập** (FR-1): SĐT+OTP, email (xác thực), Google; đồng ý Điều khoản & Chính sách dữ liệu (lưu phiên bản); đồng ý **tách theo mục đích, không đánh dấu sẵn** (dịch vụ hoàn tiền & chi trả, thông báo, tin khuyến mại, chống gian lận); xác nhận ≥18 tuổi `[ASSUMPTION]`; nhập Mã giới thiệu tay (FR-38); email/Google chưa có SĐT phải bổ sung + xác thực SĐT trước khi khai Tài khoản nhận tiền `[ASSUMPTION]`.
- **Khai Tài khoản nhận tiền** (FR-2): chọn ngân hàng từ danh sách, số TK, tên chủ TK (chuẩn hóa IN HOA không dấu); cảnh báo **"Khai sai thì bạn sẽ không nhận được tiền."**; xác nhận đã kiểm tra; ghi rõ Thành viên tự chịu trách nhiệm; sau lưu hiển thị che `•••• 6789`. Mặc định là bước cuối đăng ký; cấu hình "trước Yêu cầu chi trả đầu tiên" → nhắc khi số dư lần đầu đạt ngưỡng.
- **Đổi Tài khoản nhận tiền** (FR-3): OTP SMS; cảnh báo quy tắc 48 giờ trước thời điểm chốt; hủy yêu cầu kỳ hiện tại nếu đổi sau chốt.
- **Hồ sơ & quyền dữ liệu** (FR-4): sửa hồ sơ, tải dữ liệu, yêu cầu xóa tài khoản (chặn khi số dư âm / có yêu cầu đang mở, giải thích lý do; lựa chọn nhận chi cuối hoặc từ bỏ với xác nhận hai lần; trạng thái chờ xóa; riêng từng Sổ nếu là Sale). Đồng ý lại điều khoản mới (FR-63) — từ chối → chế độ chỉ xem.
- **Dán link / Thẻ tóm tắt** (FR-5–FR-8): ô dán; thẻ: tên, ảnh gốc, giá hiện tại (+Giá gốc), Shop, rating, thời điểm lấy dữ liệu; Giá bán → Hoàn tiền dự kiến → Giá sau hoàn; dòng Thưởng khuyến mại riêng (FR-32); chú thích (xem §5); nút mua → Link hoàn tiền / mở app; mời đăng nhập với Khách; gợi ý Nhà bán khác (FR-10).
- **Cửa hàng hoàn tiền** (FR-82): danh sách theo Lĩnh vực/Ngành hàng, tìm theo tên Nhà bán; trang chi tiết: mức hoàn theo Ngành hàng (khoảng "Hoàn từ 1,5% tới 4,2%" / "Hoàn 40.000đ mỗi khóa học"), Hành động chuyển đổi, điều kiện, Thời gian duyệt dự kiến, Voucher, Ngành hàng không được hoàn, cảnh báo Chương trình; nút "Đi tới [Nhà bán]".
- **Deal** (FR-11–FR-14): danh sách thẻ Deal chồng Deal; lọc Lĩnh vực, Ngành hàng, Nhà bán, khoảng giá; sắp xếp % giảm / sắp kết thúc / mới nhất; bộ lọc trên URL (chia sẻ được); rỗng → gợi ý bỏ bớt lọc; thẻ hết giờ chuyển trạng thái tại chỗ.
- **Trang chủ**: banner có khung giờ (FR-63), Sản phẩm nổi bật (FR-93) — hiện Giá bán, Hoàn tiền dự kiến, Giá sau hoàn; Sản phẩm có Phí hiển thị nổi bật mang nhãn **"Được tài trợ"** `[ASSUMPTION]` (FR-114).
- **So sánh / Tìm kiếm** (FR-16–FR-19, FR-83): chọn Lĩnh vực (mặc định TMĐT); ô tìm + tham số theo Lĩnh vực (Du lịch: điểm đến, ngày, số khách; Giáo dục: chủ đề, trình độ, hình thức); kết quả về tới đâu hiện tới đó; dòng "Chưa lấy được kết quả từ [Nhà bán]"; bảng sắp Giá sau hoàn tăng dần, hai cột Giá bán/Giá sau hoàn, nút mua mỗi dòng; đổi sắp xếp (Giá bán, rating, lượng bán); bật/tắt chế độ nhóm; nhãn giá thấp nhất có phạm vi + thời điểm + nút mua nổi bật; chỉ mục tự lưu ghi thời điểm cập nhật.
- **Chi tiết Sản phẩm / Lịch sử giá** (FR-41–FR-43): biểu đồ 30/90 ngày, thấp/cao/trung bình; "Hệ thống bắt đầu theo dõi từ [ngày]"; Nhận định giá dựa số liệu. Trang Sản phẩm cũng là đích của Bài đăng chế độ (b) với lời mời "Đăng nhập để được hoàn X đồng" (FR-53).
- **Cảnh báo giá** (FR-44, FR-45): đặt ngưỡng theo Giá bán hoặc Giá sau hoàn, chọn kênh (phải liên kết trước); tối đa 20 cảnh báo, hết hạn 90 ngày, gia hạn `[ASSUMPTION]`; danh sách cảnh báo; tạm dừng/hết hạn khi Chương trình đổi trạng thái (FR-92).
- **Voucher** (FR-48): lọc Nhà bán, Ngành hàng; **sao chép mã một chạm**; hiện điều kiện + thời gian còn lại.
- **Sổ hoàn tiền** (FR-27, FR-28): 3 con số (Số dư chờ duyệt, Số dư khả dụng, Đã chi + phần tách đã chuyển/Khấu trừ thuế/Phí chuyển khoản); danh sách Bút toán lọc loại/trạng thái, liên kết Đơn ghi nhận hoặc bản mô tả Chính sách (FR-37); **lịch sử hoàn tiền theo từng đơn** với 5 trạng thái + số tiền + ngày dự kiến được chi; Kỳ chi trả tới (ngày chốt, ngày chi, số tiền dự kiến, đã đạt ngưỡng chưa); danh sách Lượt chuyển đổi ("chưa thấy đơn" + thời gian đồng bộ dự kiến); Yêu cầu chi trả (TK che, số thực chuyển, khấu trừ, phí); dòng Thưởng giới thiệu riêng (không chi tiết đơn bạn); Điều chỉnh âm hiện trên dòng đơn liên quan. Thông báo "tạm ngưng chi trả" khi công tắc tắt (FR-91).
- **Giới thiệu bạn bè** (FR-38–FR-40): Mã + link, sao chép, chia sẻ Zalo/Facebook/Messenger; danh sách Người được giới thiệu ẩn danh ("Ng***n, đăng ký 03/12"), trạng thái Quan hệ (còn/hết hạn), tổng thưởng theo trạng thái, Chính sách giới thiệu đang áp; giải thích khi Mã bị chặn do số dư âm (FR-4).
- **Chính sách công khai** (FR-37): mô tả dễ hiểu Chính sách hoàn tiền + giới thiệu đang hiệu lực, kỳ đã lên lịch nếu công khai.
- **Thông báo / tùy chọn** (FR-57): liên kết Zalo, Telegram, Web Push, email; chọn loại theo kênh; tin khuyến mại mặc định tắt.
- **Khiếu nại** (FR-66): chọn loại ("đơn không được ghi nhận", "số tiền sai", "đơn bị hủy sai", "bị gắn cờ sai", "chi trả chưa nhận"), đính mã đơn, ảnh, chọn Lượt chuyển đổi từ lịch sử; luồng trao đổi; trạng thái.
- **Trang tĩnh** (FR-63): giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu, FAQ, **trang thông tin chủ thể vận hành** (tên, hình thức pháp lý, địa chỉ, liên hệ, đầu mối bảo vệ dữ liệu).
- **Trang link Instagram** (FR-53): trang web gom link các Bài đăng Instagram đang chạy, đặt ở bio.
- **Đăng ký làm Sale / Hồ sơ Sale** (FR-100): form (xem §5); trạng thái hồ sơ; bị từ chối → lý do, sửa, nộp lại; đóng Hồ sơ Sale.
- **Cổng Sale** (khu vực trong web Thành viên, FR-101) — xem (d).

### (b) CMS đa vai trò (web riêng, ưu tiên máy tính; §8)
- **Đăng nhập + 2FA**; menu theo Quyền (FR-60); chuyển giữa nhiều Tài khoản quản trị là đăng nhập riêng.
- **Quản trị tài khoản & Vai trò** (FR-59, FR-61): tạo/khóa/mở Tài khoản quản trị, gán Vai trò, khai Thành viên/Nhà bán trực tiếp/Sale liên quan, Vai trò tùy chỉnh; thời gian chờ 24h `[ASSUMPTION]` cho Vai trò có Quyền tài chính.
- **Trang đầu Biên tập viên — Sản phẩm xu hướng** (FR-77): ảnh, tên, Nhà bán, Giá bán/Giá sau hoàn, Hoa hồng ước tính, **lý do gợi ý**, có video Shop, lịch sử đăng, nhãn "tín hiệu hạn chế"; lọc Nhà bán, Kênh MXH đích, giá, tỉ lệ Hoa hồng; sắp xếp; thời điểm cập nhật; "Tạo bài"; ghim/loại thủ công (Admin VH); trọng số theo Ngành hàng.
- **Phân công Ngành phụ trách** (FR-76).
- **Trình soạn Bài đăng** (FR-49, FR-50, FR-78, FR-79): chọn SP (xu hướng / từ khóa / dán Link gốc); tự điền; thư viện media có nguồn gốc; tích dùng media Shop; dòng ghi nguồn; cảnh báo định dạng video; cờ cảnh báo điều khoản (Lazada 43(6)); "AI làm mượt", gợi ý nháp; mẫu review; lịch sử phiên bản đánh dấu đoạn AI; cảnh báo trùng caption/media/Thời gian nghỉ đăng lại; xác nhận trách nhiệm khi gửi duyệt; cờ "Biên tập viên đã dùng Sản phẩm".
- **AI kiểm tra rủi ro** (FR-51): danh sách cảnh báo; sửa từng cái hoặc ghi lý do giữ; đính kèm tài liệu chứng minh.
- **Hàng đợi duyệt + Xem trước** (FR-54): xem trước đúng theo từng Kênh MXH (ảnh, caption, link, Nhãn bắt buộc); duyệt / trả lại kèm góp ý; thao tác nhận việc (NFR-15).
- **Lịch đăng / Đăng ngay / Gỡ** (FR-55): giới hạn bài/ngày; gói tải về TikTok + checklist (nhãn "nội dung quảng bá", nhãn AI) + nhập URL bài; A/B chế độ link (FR-53).
- **Báo cáo Bài đăng** (FR-56): click, đơn, hoa hồng theo bài/kênh/SP/Biên tập viên; xếp hạng khung giờ; tách lần đầu/đăng lại; mức đo.
- **Kênh MXH** (FR-62): trạng thái kết nối, hạn token, hạn mức còn lại; đánh dấu Chương trình đã khai báo.
- **Deal, Sản phẩm nổi bật, Voucher** (FR-15, FR-93, FR-47): thêm tay, ghim, sắp xếp, khung giờ, ẩn/hiện; đề xuất của Biên tập viên chờ duyệt.
- **Banner, trang tĩnh, FAQ** (FR-63) có phiên bản; **Danh mục cấm & Ngành hàng bị chặn** (FR-64); **Yêu cầu gỡ** + nhiệm vụ gỡ tay (FR-65).
- **Nhóm sản phẩm tương đương** (FR-19): hàng chờ duyệt, xác nhận/tách/gộp, bật theo Ngành hàng, lấy mẫu kiểm tuần.
- **Khung Lĩnh vực động** (FR-84, FR-80, FR-85, FR-86, FR-87, FR-81, FR-88, FR-92): form Hồ sơ Lĩnh vực (lược đồ, tham số, vòng đời, Hồ sơ pháp lý, mẫu hiển thị); Nhà bán (logo + cờ dùng logo, mẫu link, điều kiện hiển thị, giấy tờ, thứ tự Chương trình); Chương trình (Quyền hoàn tiền + lịch sử, giới hạn điều khoản + cảnh báo hiển thị, mô hình hoa hồng, cookie, Mẫu vòng đời ghi đè, ánh xạ trạng thái, cờ "Cho Sale lấy link"); Bộ kết nối; Thư viện mẫu M1–M13; Năng lực; vòng đời *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng* với checklist 11 mục + bằng chứng; bảng so sánh ứng viên T1–T6; chỉ định Thành viên thấy bản Thử nghiệm nội bộ.
- **Công tắc tính năng** (FR-91); **Cấu hình tích hợp** + bảng sức khỏe (FR-68); **Tham số hoa hồng** + nhãn "cần kiểm tra lại" (FR-69).
- **Dịch vụ chính sách** (FR-31–FR-37, FR-94, FR-96): soạn phiên bản (lớp nền/theo kỳ, bộ chọn quy tắc), cảnh báo Tỉ lệ chia ngoài dải 60–80%, mô phỏng (đơn mẫu/kỳ cũ, 4 con số với Mạng trực tiếp), gửi duyệt, phê duyệt/trả lại, Dừng khẩn cấp, Hủy lịch, ngân sách Thưởng khuyến mại, quy tắc phí 7 trường, mẫu thuế dựng sẵn; trạng thái *Nháp → Chờ duyệt → Đã phê duyệt (Đã lên lịch / Đang hiệu lực / Hết hiệu lực) / Bị trả lại*.
- **Đồng bộ đơn & đối soát** (FR-20–FR-23): chạy lại đồng bộ; bảng đối soát lọc nhiều chiều, tổng, xuất CSV/Excel; Kỳ đối soát nhập số thực nhận, phân bổ, đánh dấu đã trả (Kế toán nhập, Owner xác nhận); danh sách Đơn chưa quy được; tải/duyệt file đối soát.
- **Chi trả** (FR-28–FR-30, FR-89, FR-90): hàng đợi xác minh (Bút toán cấu thành, cờ, nhãn "tài khoản mới", nhãn nguồn file); Lô chi trả (*Đang soạn, Chờ phê duyệt, Đã phê duyệt, Bị trả lại*) với tổng tiền/số yêu cầu/cờ; nhập tên ngân hàng trả về + kiểm khớp; nhập mã GD; file chuyển khoản + mã QR có phiên bản; nhập hàng loạt kết quả; Chuyển thất bại có bằng chứng + xác nhận người thứ hai; nhập sao kê + hàng đợi lệch.
- **Điều chỉnh / Xóa nợ** (FR-26); **Khiếu nại** (FR-67) với SLA 3 ngày làm việc `[ASSUMPTION]`, đề xuất ghi đơn thủ công; **Chống gian lận** (FR-70–FR-72, FR-116): hàng đợi cảnh báo kèm bằng chứng, gắn/gỡ cờ, tạm khóa, đề xuất khóa vĩnh viễn + quyết định số dư.
- **Dashboard vận hành** (FR-73) cập nhật ≥ mỗi giờ; **Báo cáo tài chính & thuế** (FR-74); **Nhật ký kiểm toán** (FR-75).
- **Mạng trực tiếp trong CMS**: sàng lọc Nhà bán trực tiếp (FR-97), rà/tạm dừng Chiến dịch (FR-99), duyệt Hồ sơ Sale có cờ + Hạng sale (FR-100), Giao dịch bù trừ với màn duyệt hiện "Chủ hệ thống chịu X đ" (FR-108), sao kê tiền vào & khớp tay (FR-117), hóa đơn (FR-111), Hạn mức công nợ (FR-110), chuyển hình thức (FR-119), Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118), chấm dứt (FR-120), hàng đợi xử lý nợ, xuất thông tin cho cơ quan quản lý (FR-115).

### (c) Cổng Nhà bán (web riêng, ưu tiên máy tính `[ASSUMPTION]`; FR-98)
- **Đăng ký** (FR-97): tên DN/hộ KD, MST, giấy ĐKKD, website riêng (xác minh tên miền bằng tệp/DNS `[ASSUMPTION]`), nền tảng web, Lĩnh vực/Ngành hàng, giấy chứng nhận SP đặc biệt, TK ngân hàng nhận hoàn, hình thức thu tiền (lựa chọn Tài khoản trả trước chỉ hiện khi công tắc bật); nhận lý do khi không đạt sàng lọc.
- **Đăng nhập + 2FA** `[ASSUMPTION]`; **Hồ sơ & giấy tờ**; **Tài khoản Cổng Nhà bán** (Chủ Nhà bán / Kế toán Nhà bán).
- **Tích hợp & Kiểm tra tích hợp** (FR-104–FR-107): chọn cách ghi nhận; khóa postback hiện **một lần** khi tạo, xoay khóa (khóa cũ còn 24h); hiện cookie window thực tế từng Bộ kết nối; giới hạn Safari của Mã nhúng; công cụ Kiểm tra 8 bước, mỗi bước đạt/không đạt + lý do + gợi ý sửa / "không áp dụng"; xem postback nguyên bản; cảnh báo "tích hợp có thể đã hỏng".
- **Chiến dịch** (FR-99): form (phạm vi SP/Ngành hàng/cả website, quy tắc hoa hồng từ thư viện, cookie window ≤90, thời hạn trả hàng + hướng dẫn "tính từ ngày đặt đơn, đã cộng thời gian giao", cờ tự duyệt, Kỳ hiệu lực, Sale được tham gia, giới hạn nguồn traffic); trạng thái *Nháp, Đang chạy, Tạm dừng do thanh toán, Nhà bán tạm dừng, Nền tảng tạm dừng, Đã kết thúc*; cảnh báo sắp tự dừng.
- **Sale tham gia & Mã sale**: duyệt Sale (khi Chiến dịch "chỉ Sale được Nhà bán duyệt"), gán Mã sale; chỉ thấy Tên hiển thị của Sale + kênh bán hàng.
- **Danh sách đơn** (FR-98, FR-106): mã đơn, Thời điểm đặt đơn, Giá trị thuần, Trạng thái đơn, ngày khóa, Tổng Nhà bán trả (tách Hoa hồng gốc, từng Phí, thuế GTGT dòng riêng), Tên hiển thị Sale hoặc "người mua qua app hoàn tiền"; xác nhận Đã duyệt sớm / hủy / sửa (chọn lý do: hủy, trả hàng, gian lận, khác); xác nhận hàng loạt đơn Mã nhúng; nhập đơn bị sót; tải file CSV/Excel + báo dòng lỗi; nhãn "quá hạn duyệt"; đơn *Bị gắn cờ* "đang được rà" (không lý do chi tiết); báo nghi gian lận; yêu cầu Giao dịch bù trừ (≤30 ngày sau khóa); nhãn "đang tranh chấp".
- **Tài khoản trả trước** (FR-109): Số dư trả trước (tạm giữ / còn dùng được); nạp bằng chuyển khoản hoặc **VietQR** có Mã nạp; chứng từ nạp; nhãn "có thể nạp trùng"; cảnh báo dưới ngưỡng. *Không dùng từ "ví"*.
- **Hợp đồng đối soát** (FR-110): dư nợ vs Hạn mức công nợ; hóa đơn tháng; hạn thanh toán; nhắc nợ.
- **Chứng từ, hóa đơn, bảng kê** (FR-111): tải mọi chứng từ; bảng kê tháng; hóa đơn đối soát từng đơn.
- **Báo cáo**; **Khiếu nại** (Phí, hóa đơn, cờ gian lận, tạm dừng Chiến dịch); **Đổi TK nhận hoàn** (xác thực lại, tên khớp DN, chờ xác minh, khóa hoàn 7 ngày); **Chuyển hình thức thu tiền** (FR-119); **Chấm dứt hợp đồng** (FR-120); xem mô tả dễ hiểu Chính sách phí đang áp (FR-94).

### (d) Cổng Sale (khu vực trong web Thành viên `[ASSUMPTION]`; FR-101)
- Danh sách SP của Chiến dịch *Đang chạy* được tham gia, kèm **"Bạn nhận X"** (ước tính, làm tròn xuống; không hiện Phí phía Nhà bán); lọc Lĩnh vực, Ngành hàng, Nhà bán; SP Chương trình sàn chỉ khi cờ "Cho Sale lấy link" bật.
- Lấy Link sale (SP hoặc trang Nhà bán); xem Mã sale được gán; nhắc gắn nhãn quảng cáo khi đăng Link sale `[ASSUMPTION]` (FR-115).
- Lượt click; Đơn ghi nhận (mã đơn che một phần, Giá trị thuần, Trạng thái đơn, ngày khóa, lý do hủy); nhãn "đơn tự mua, tính như mua qua app hoàn tiền"; nhãn rủi ro đơn phát sinh lúc Chiến dịch *Tạm dừng do thanh toán*; "chờ sàn trả" cho đơn Chương trình sàn.
- **Sổ hoa hồng sale**: trạng thái (xem §5), ngày dự kiến được chi, lý do *Chờ nhãn hàng thanh toán* (không hiện công nợ cụ thể của Nhà bán `[ASSUMPTION]`); Phí chuyển khoản trước thời điểm chốt.
- Cookie window thực tế từng Bộ kết nối (FR-104). Khiếu nại về đơn của mình (gồm "đơn bị hủy sai"). Đồng ý lại Điều khoản Sale khi đổi (FR-115). Mô tả Chính sách phí áp cho mình (FR-94).

---

## 5. Trạng thái & ngữ nghĩa dòng tiền người dùng thấy

**Trạng thái hoàn tiền theo đơn (Sổ hoàn tiền, FR-27)** — "Nhãn hiển thị do UX chọn, ví dụ 'chờ sàn duyệt' cho Sàn TMĐT":
1. *chờ duyệt* (Trạng thái đơn Chờ duyệt hoặc Bị gắn cờ)
2. *đã duyệt, chờ kênh trả*
3. *đã khả dụng* (chờ Kỳ chi trả)
4. *đã chi ở Kỳ chi trả [tháng]*
5. *bị hủy* (Đã hủy hoặc Bị thu hồi, kèm lý do nếu có)
- Lượt chuyển đổi chưa có đơn: "chưa thấy đơn" + thời gian đồng bộ dự kiến. Đơn Nhà bán trực tiếp bị quy cho Sale vì Mã sale: "đơn dùng mã giảm giá của người khác, không được hoàn tiền". Đơn tiền hoàn 0 vẫn hiện kèm lý do (FR-21).

**Hoa hồng sale (FR-113):** *chờ duyệt* · ***Chờ nhãn hàng thanh toán*** · *đã khả dụng* · *đã chi ở Kỳ chi trả [tháng]* · *bị hủy* (kèm lý do); "chờ sàn trả" cho Chương trình sàn.

**Trạng thái đơn chung (FR-22):** Chờ duyệt, Bị gắn cờ, Đã duyệt, Đã hủy, Bị thu hồi (có chiều ngược: Đã hủy → mở lại).

**Yêu cầu chi trả (FR-29):** *Mới, Đã xác minh, Đã phê duyệt, Đã chuyển, Hoàn tất, Bị từ chối, Chuyển thất bại, Cần xác minh lại, Bị hoàn trả, Đã hủy*; Thành viên được thông báo ở mỗi bước (Mới: số tiền + TK che + ngày chi; Đã chuyển: mã GD; Bị từ chối: lý do qua email + kênh; Chuyển thất bại: yêu cầu kiểm tra TK).

**Khác:** Bài đăng *Nháp, Chờ duyệt, Bị trả lại, Đã duyệt, Đã lên lịch, Đang đăng, Đăng lỗi, Đã đăng, Đã gỡ* (FR-54). Khiếu nại *Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối* (FR-66). Hồ sơ Sale *Chờ duyệt, Đã duyệt, Bị từ chối, Tạm khóa, Khóa vĩnh viễn, Đã đóng* (FR-100). Chiến dịch (FR-99) như mục 4(c). Lô chi trả, phiên bản Chính sách như mục 4(b).

**Mốc thời gian & quy tắc tiền:**
- Hoàn tiền dự kiến = `min(Hoa hồng ước tính, Trần hoa hồng) × Tỉ lệ chia`, làm tròn xuống 100đ `[ASSUMPTION]` (FR-7); M4/M6 dùng mức thấp nhất. Mọi số tiền hiển thị bằng đồng, không số lẻ (FR-27); định dạng VND (NFR-9).
- Chú thích bắt buộc trên Hoàn tiền dự kiến (FR-7): tính theo Chính sách tại thời điểm đặt đơn (có thể khác nếu Chính sách đổi); theo điều kiện Nhà bán (Sàn: Giá trị thuần sau voucher, không gồm ship); giới hạn Trần hoa hồng; **đơn hủy/trả hàng thì mất tiền hoàn**; thời gian chờ (Sàn thường **1–4 tháng**). Mức hoàn hết hạn trong <2 giờ → ghi giờ kết thúc `[ASSUMPTION]`; Trần chạm → "Đã đạt mức hoàn tối đa mỗi đơn"; loại trừ → "Không có hoàn tiền cho loại hàng này"; Quyền *Cấm* → không hiện; không có hoàn → nhãn "chưa có hoàn tiền".
- Kỳ chi trả: chốt **ngày 15** (23:59:59 Asia/Ho_Chi_Minh `[ASSUMPTION]`), chi **ngày 20** (ngày nghỉ lùi sang ngày làm việc kế `[ASSUMPTION]`). **Ngưỡng tối thiểu 50.000đ Thành viên, 200.000đ Sale** `[ASSUMPTION]`; dưới ngưỡng cộng dồn kỳ sau. Số tiền yêu cầu = toàn bộ Số dư khả dụng. **Không có nút rút tiền.**
- Ngày dự kiến được chi = ngày chi của Kỳ đầu tiên có thời điểm chốt sau ngày dự kiến khả dụng; ghi rõ là ước tính (FR-27).
- Không tạo Yêu cầu chi trả (kèm thông báo lý do, FR-28): chưa khai Tài khoản nhận tiền; đổi TK trong 48 giờ trước chốt `[ASSUMPTION]`; TK mang nhãn "cần kiểm tra"; cờ chặn chi; bị khóa; công tắc Yêu cầu chi trả tắt ("tạm ngưng chi trả"); Sale chưa khai Số định danh; Hồ sơ Sale bị khóa. Tối đa một yêu cầu/Sổ/Kỳ.
- Phí chuyển khoản mặc định 0đ (Chủ hệ thống chịu) `[ASSUMPTION]`. Chính sách thuế mặc định **không khấu trừ**; khi có khấu trừ người nhận thấy số khấu trừ + số thực chuyển ngay từ lúc tạo yêu cầu (FR-89).
- Số dư khả dụng có thể âm sau thu hồi; bù dần; âm >180 ngày → Xóa nợ `[ASSUMPTION]` (FR-26). Thành viên nhận thông báo kèm đơn liên quan.
- Giới thiệu: một cấp; link nhớ trên thiết bị 7 ngày `[ASSUMPTION]`; mã chỉ gắn lúc đăng ký; không thưởng khi trùng TK nhận tiền/SĐT/thiết bị hoặc hết hạn (FR-38, FR-39).
- Khiếu nại "đơn không được ghi nhận" chỉ sau **3 ngày** từ ngày đặt (giải thích độ trễ đồng bộ) `[ASSUMPTION]`; không quá **120 ngày** `[ASSUMPTION]`.
- Cảnh báo giá: gửi trong 30 phút `[ASSUMPTION]`; không lặp quá 1 lần/24h.
- Mạng trực tiếp: Cookie window 30/90; Thời hạn khóa đơn = thời hạn trả hàng + 7 ngày, trần 90; đơn Mã nhúng không tự duyệt, tự hủy ở 90 ngày "Nhà bán chưa xác nhận"; giảm hoa hồng báo Sale trước 7 ngày `[ASSUMPTION]`; tăng phí báo trước 7 ngày `[ASSUMPTION]`; Sale có 7 ngày phản hồi tranh chấp.

**Lỗi/biên người dùng phải thấy:**
- "Nhà bán này chưa có hoàn tiền" (+ link thường nếu cho phép); link Nhà bán chưa cấu hình/hết hạn → lỗi rõ + gợi ý cách lấy đúng link; link có tham số tracking bên thứ ba khi cấu hình tắt → hướng lấy link không tham số `[ASSUMPTION]`; không deeplink → thẻ ghi rõ dẫn về trang chủ (FR-5).
- "Chưa lấy được giá" (không hiện Giá sau hoàn) (FR-6); "Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]" (FR-8); "đang bận" khi hết hạn mức API (NFR-1, NFR-10); "Chưa lấy được kết quả từ [Nhà bán]" (FR-16).
- Deal: "Đã kết thúc lúc HH:MM" + tắt nút mua không cần tải lại; giá đổi → hiện giá mới trước khi chuyển; "giá lúc HH:MM, có thể đã đổi" (FR-12, FR-14). Mọi giá kèm thời điểm cập nhật (NFR-2).
- Cảnh báo của Chương trình hiện **ngay trước khi đi tới Nhà bán** trên mọi bề mặt: thẻ tóm tắt, thẻ Deal, bảng so sánh, Cửa hàng hoàn tiền, Sản phẩm nổi bật, thông báo Cảnh báo giá (FR-8, FR-82). Vd du lịch: đặt và thanh toán bằng tên chính mình; không đặt qua đại lý; hoàn tất trên cùng thiết bị; duyệt sau ngày trả phòng.
- Cửa hàng hoàn tiền Nhà bán trực tiếp: "Dùng mã giảm giá của người khác thì đơn có thể không được hoàn tiền" (FR-114).
- Thành viên bị khóa: không tạo Link hoàn tiền mới, vẫn xem Sổ và gửi Khiếu nại (FR-72). Chương trình Tạm dừng/Đóng/Cấm → thông báo hệ quả với tiền (FR-92).

**Từ ngữ có quy định (pháp lý/quảng cáo):**
- Không gọi Sổ hoàn tiền là ví; không dùng "ví", "nạp", "số dư ví"; dùng "chi trả", "Yêu cầu chi trả" thay "rút tiền" (NFR-9, §7). Cổng Nhà bán dùng "nạp tiền", "Số dư trả trước", không "ví".
- Không dùng "kịch sàn", "nhất", "rẻ nhất" (thẻ, trang Deal, gợi ý, nút mua) (FR-10, FR-12, FR-18, §7). Thay huy hiệu "RẺ NHẤT TẠI…" bằng câu có phạm vi + thời điểm `[ASSUMPTION]`.
- Nhận định giá không gán động cơ, không "bóc phốt", "sale ảo", "lừa đảo" `[ASSUMPTION]` (FR-43; §13 Q12).
- Nhãn bắt buộc Bài đăng: "Quảng cáo · Bài viết có link tiếp thị liên kết" và "Nội dung có hỗ trợ của AI" — không xóa được (FR-52). Dòng ghi nguồn "Video: shop X trên [Nhà bán]" (FR-78).
- Đồng ý tách theo mục đích, không đánh dấu sẵn; lưu phiên bản; đồng ý lại khi điều khoản đổi (FR-1, FR-63). Điều khoản tối thiểu: hoàn trả khoản thu hồi sau chi; hệ quả khi Chương trình đổi trạng thái; trách nhiệm TK nhận tiền.
- Không eKYC Thành viên/Sale ở bản đầu; Số định danh của Sale là **khai số, không phải eKYC**; xuất cho cơ quan ghi "do Sale tự khai, chưa xác thực" (FR-100, FR-115). Công tắc eKYC Sale tắt; nếu bật, Sale chưa xác thực không lấy link mới.
- Dữ liệu nhạy cảm (Tài khoản nhận tiền, Số định danh, SĐT) che mặc định; Cổng Nhà bán không thấy dữ liệu Sale ngoài Tên hiển thị + kênh; Cổng Sale không thấy dữ liệu người mua (NFR-5, NFR-18). Người giới thiệu chỉ thấy tên ẩn danh một phần.
- Hồ sơ Sale (FR-100): họ tên/SĐT/email từ tài khoản; Tên hiển thị của Sale; loại Sale (+tên, MST với hộ KD/DN); Số định danh (CCCD/MST + địa chỉ); kênh bán hàng (loại + địa chỉ); TK nhận tiền (mặc định dùng lại); đồng ý Điều khoản Sale + mục đích dữ liệu riêng. Số định danh mặc định khai "trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale"; đổi cần OTP. Cảnh báo khi tổng chi năm đạt 80% và vượt 1 tỷ đồng (phải dùng hóa đơn) (FR-96).
- Điều khoản Sale nội dung tối thiểu (FR-100): thông báo việc quảng cáo; cấm cookie stuffing, đơn ảo; cấm Mã sale lên trang coupon khi Chiến dịch cấm; đơn tự mua không tính Hoa hồng sale; Hoa hồng sale chỉ chi khi Nhà bán đã thanh toán.

---

## 6. Thông báo — kênh và sự kiện

**Kênh** (FR-57, §4.3): Zalo (OA/ZNS — tin chủ động có thể trả phí `[ASSUMPTION]`), Telegram Bot, Web Push (**iOS chỉ nhận khi PWA đã thêm ra màn hình chính**), email, SMS (bắt buộc cho OTP và thông báo bảo mật). Thành viên liên kết kênh và chọn loại theo kênh; phải liên kết trước khi chọn cho Cảnh báo giá.

**Loại cho Thành viên:** Đơn ghi nhận mới (≤15 phút sau đồng bộ `[ASSUMPTION]`); Trạng thái đơn đổi; Bút toán khả dụng; Yêu cầu chi trả được tạo/không được tạo kèm lý do; Yêu cầu chi trả đổi trạng thái; Cảnh báo giá; Thưởng giới thiệu; tin khuyến mại (**mặc định tắt**).
- Không tắt được: thông báo bảo mật (đổi TK nhận tiền, đổi SĐT) luôn qua SMS + kênh đã xác thực; thông báo chi trả luôn tới ≥1 kênh, và email khi Bị từ chối.
- Báo trước ngày chi (số thực chuyển, TK che, ngày chi + nhắc đổi TK sẽ hủy yêu cầu); báo đã chuyển (mã GD); báo bị từ chối/thất bại/hủy (lý do, việc cần làm, kỳ tiền sẽ vào) (FR-58).
- Khác: nhắc khai TK nhận tiền khi số dư lần đầu đạt ngưỡng (FR-2); thu hồi/điều chỉnh (FR-26); Chương trình Tạm dừng/Đóng/Cấm (FR-92); Bút toán bị hủy khi Owner chọn hủy (FR-85); Cảnh báo giá tạm dừng/hết hạn.

**Sale:** đơn mới, đơn bị hủy/sửa, Hoa hồng sale khả dụng, mốc Kỳ chi trả (FR-113); nhắc khai Số định danh; Link sale bị gỡ kèm lý do (FR-65); Chiến dịch tạm dừng do thanh toán (rủi ro không được chi); giảm hoa hồng trước 7 ngày; tranh chấp/Giao dịch bù trừ (7 ngày phản hồi); xung đột `click_id`; eKYC; tăng phí.

**Nhà bán trực tiếp (Chủ Nhà bán, Kế toán Nhà bán):** Số dư trả trước dưới ngưỡng; Chiến dịch sắp tự dừng; "có thể nạp trùng"; hóa đơn/nhắc nợ; nhắc đơn chưa xác nhận hằng tuần + 7 ngày trước mốc 90; "quá hạn duyệt" hằng ngày; plugin bị gỡ / "tích hợp có thể đã hỏng"; Kiểm tra tích hợp định kỳ không đạt (hạn 14 ngày); Khiếu nại kết luận "Sale đúng" (7 ngày phản đối); Giao dịch bù trừ do nền tảng; đổi TK nhận hoàn (tới mọi Chủ Nhà bán + email); không hoạt động 12 tháng; yêu cầu chuyển hình thức khi công tắc tắt.

**CMS (nội bộ):** cảnh báo sức khỏe nguồn/tích hợp, trạng thái lạ, Deal ghim bị tự ẩn, đề xuất gỡ bài, token sắp hết hạn (7 ngày), nhắc đối soát 3 ngày trước chốt, chênh lệch >2%, chưa chuyển cuối ngày chi, chưa khớp sao kê >7 ngày, SLA Khiếu nại, cờ quá hạn, ngân sách Thưởng khuyến mại hết, Vai trò tài chính thay đổi (tới mọi Owner).

---

## 7. Ràng buộc phi chức năng ảnh hưởng UX

- **Hiệu năng (NFR-1):** dán link → thẻ tóm tắt đủ p95 ≤ **3 giây** `[ASSUMPTION]` (link rút gọn cần headless có thể ngoại lệ, §13 Q27); tìm kiếm: kết quả đầu p95 ≤ **2 giây**, toàn bộ ≤ **6 giây** hoặc báo quá thời gian từng Nhà bán; trang Deal tải lần đầu ≤ **2,5 giây** trên 4G (10 Mbps, 50 ms); **chuyển tab chính < 300 ms, không tải lại trang**; hết hạn mức → thất bại nhanh, hiện "đang bận".
- **Độ tươi (NFR-2):** giá deal kiểm lại ~15 phút; đơn đồng bộ ≥ mỗi 2 giờ; **mọi giá hiển thị kèm thời điểm cập nhật**. Voucher làm mới 0h, 9h, 12h, 21h (+15 phút trước) (FR-46).
- **Sẵn sàng:** web Thành viên 99,5% (NFR-3); Điểm nhận click 99,9%, redirect p95 ≤150 ms (NFR-16).
- **Thiết bị (NFR-8, §8):** mobile-first, cài PWA ("Thêm vào màn hình chính"), dùng được trên máy tính, **chế độ sáng và tối**; CMS và Cổng Nhà bán ưu tiên máy tính; không có app gốc iOS/Android bản đầu.
- **Khả năng tiếp cận:** **WCAG 2.1 AA** cho luồng chính: chuyển đổi link, Sổ hoàn tiền (gồm lịch sử theo từng đơn và Yêu cầu chi trả). Addendum §A: hiệu ứng kính mờ phải kiểm tra tương phản đạt AA.
- **Ngôn ngữ/thời gian (NFR-9):** giao diện tiếng Việt; VND; múi giờ Asia/Ho_Chi_Minh. Không i18n khác (người mua ngoài VN không phải người dùng, §2.2).
- **Offline:** PRD không đặt yêu cầu offline (chỉ có PWA + Service Worker trong addendum §A).
- **Bảo mật (NFR-5, FR-1, FR-3, FR-59, FR-98):** OTP SMS cho SĐT, đổi TK nhận tiền, đổi Số định danh; 2FA bắt buộc cho Tài khoản quản trị (riêng từng tài khoản) và Cổng Nhà bán `[ASSUMPTION]`; dữ liệu nhạy cảm che mặc định, xem đầy đủ được ghi nhật ký; khóa postback chỉ hiện một lần; HTTPS.
- **Làm việc đồng thời CMS (NFR-15):** "nhận việc" trên hàng đợi chi trả, Khiếu nại, Bài đăng — người khác thấy, không nhận trùng; xung đột khi lưu sau → báo, không ghi đè.
- **Tách biệt dữ liệu (NFR-18):** Cổng Nhà bán chỉ thấy dữ liệu Nhà bán của mình; Sale chỉ thấy của mình.
- **Mở app / deeplink (FR-9, addendum §C):** link mở thẳng trang SP trong app nếu đã cài (Universal Link/App Link qua link rút gọn affiliate), chưa cài → web; không dùng trang trung gian hiển thị nội dung, chuyển hướng bằng script hay pop-up (chỉ 302 phía máy chủ). Bộ kiểm thử phải đạt trên Safari iOS, Chrome Android, **PWA standalone iOS/Android**, và trình duyệt trong app **Zalo, Facebook, Telegram, Instagram, TikTok**. Custom scheme (`shopee://`) không có bằng chứng giữ attribution.
- **Hành vi theo sàn ảnh hưởng UI (addendum §B, FR-77):** Shopee: tìm theo từ khóa qua API, cookie 7 ngày, không có flash sale chính thức; Lazada (qua AccessTrade): **không tìm theo từ khóa** (chỉ mục tự lưu + thời điểm cập nhật), không lượng bán, logo mặc định không được dùng (FR-80 `[ASSUMPTION]`); TikTok Shop: không dữ liệu flash sale (thẻ có thể thiếu đồng hồ/thanh đã bán), lượng bán có thể ẩn, không rating. Đối soát Sàn 2–4 tháng (→ "1–4 tháng" trong UJ-1). Tiki không hiện ở bề mặt nào khi chưa có Chương trình.
- **Cookie Safari (FR-102, FR-105, addendum §K.3):** app Haravan/Sapo/Shopify và Mã nhúng có thể chỉ giữ 24 giờ/7 ngày trên Safari → Cổng Nhà bán và Cổng Sale **hiển thị cookie window thực tế** từng Bộ kết nối.
- **Tính năng tắt thì ẩn, không hiện rỗng/báo lỗi** (FR-81, FR-91); Điều kiện ra mắt chưa đạt → phần đó ra mắt ở trạng thái tắt (§9.3), vd ghép nhóm tắt → So sánh chạy chế độ không nhóm, không gợi ý Nhà bán khác, không nhãn giá thấp nhất (ĐK-7); Social Publisher chỉ nội bộ (ĐK-8); Deal chỉ nhập tay (ĐK-9); Yêu cầu chi trả tắt (ĐK-10/11); ĐK-6 chưa đạt → mọi Nhà bán ở *Thử nghiệm nội bộ*, chỉ Thành viên được chỉ định thấy.
- **Xác thực:** điện thoại+OTP, email, Google (FR-1); Sale dùng chung đăng nhập Thành viên `[ASSUMPTION]`; Tài khoản quản trị và Tài khoản Cổng Nhà bán tách riêng dù cùng người.

---

## 8. Cảm giác sản phẩm từ plan.md (trích nguyên văn)

- plan.md dòng 233–234: "**Frontend (Giao diện người dùng): React (Vite)** — **Framework:** React 18/19 SPA (Single Page Application) giúp **chuyển đổi tab tức thì, không bị tải lại trang**."
- plan.md dòng 236: "**Thiết kế UI/UX:** Mobile-First Design (chuẩn kích thước màn hình điện thoại, **vuốt chạm mượt mà**), hỗ trợ **Dark/Light mode**."
- plan.md dòng 237: "**PWA (Progressive Web App):** Tích hợp `manifest.json` và Service Worker để người dùng có thể bấm **"Thêm vào màn hình chính"** dùng **toàn màn hình như App thật**."
- plan.md dòng 238: "Mã nguồn React + Vite sẵn sàng đóng gói trực tiếp thành App Android (.apk) và iOS qua **Capacitor**…"
- plan.md dòng 262–264 (sơ đồ): "• Responsive Mobile-First & PWA • **Fast SPA Tabs, Glassmorphic UI** • Sẵn sàng đóng gói Capacitor (App)".
- addendum §A tóm lại "Định hướng cảm giác và phong cách *(từ plan; đầu vào cho `bmad-ux`, chưa phải quyết định thiết kế)*": "Chuyển tab tức thì, không tải lại trang (PRD NFR-1: dưới 300 ms). Vuốt và chạm mượt như app gốc. Dùng toàn màn hình như app thật khi cài dạng PWA (chế độ standalone). Phong cách Glassmorphic UI. Lưu ý: hiệu ứng kính mờ phải được kiểm tra để độ tương phản đạt WCAG 2.1 AA (PRD NFR-8)."
- Thẻ Deal (plan dòng 76–80): "Huy hiệu sàn + Tag % giảm giá kịch sàn (vd: `-50%`). Đồng hồ đếm ngược kết thúc Flash Sale (`02:45:10`). Thanh tiến trình: `Đã bán 85% - Sắp cháy hàng`. Bộ lọc theo ngành hàng: Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé." *(PRD đã bỏ chữ "kịch sàn".)*
- Trụ cột 1 (plan dòng 65–68): "Thẻ tóm tắt: Giá gốc -> Số tiền hoàn ghi vào Sổ hoàn tiền -> **Giá thực chi sau hoàn tiền**." "**Nút Smart Deeplink:** Bấm 1 chạm tự động bật App tương ứng trên điện thoại." "**Upsell Checker:** Thông báo nếu cùng sản phẩm này đang có sàn khác bán rẻ hơn."
- Trụ cột 2 (plan dòng 72): "*Trang nam châm kéo người dùng truy cập hàng ngày để mua sắm ngẫu hứng.*"
- Trụ cột 3 (plan dòng 92–94): "Đánh dấu huy hiệu nổi bật: **"RẺ NHẤT TẠI [SHOPEE/LAZADA/TIKI]"**. Hiển thị cả 2 cột giá… Nút dẫn thẳng tới sàn rẻ nhất có gắn link affiliate." *(PRD FR-18 thay bằng câu có phạm vi + thời điểm.)*
- Price Tracker (plan dòng 115–117): "Lịch Sử Giá & Bóc Phốt Sale Ảo… Cảnh báo: "Giá đang tốt nhất lịch sử" hoặc "Cảnh báo shop vừa nâng giá ảo để sale"." *(PRD FR-43 bỏ cách gọi này.)*
- Voucher (plan dòng 128–129): "Tự động cào mã Freeship 0đ, voucher sàn theo các khung giờ vàng (0h, 9h, 12h, 21h)."
- Không có màu, font, tên thương hiệu hay logo nào trong plan/PRD.
- Đối thủ tham khảo cho UX (addendum §H): MoMo "Hoàn Tiền Mua Sắm" (quảng cáo hoàn tới 30% Shopee, 35,64% Lazada), hoantienapp (đối soát 30–75 ngày), tikke (mất tiền hoàn nếu đơn hủy/trả).

---

## 9. Câu hỏi mở / giả định / ghi chú chạm UX

**Không có tag `[NOTE FOR UX]` trong PRD hay addendum.** Các mục liên quan UX:

**§13 Câu hỏi còn mở (18 mục chạm UX):**
- **Q6** Cơ chế mở app Nhà bán giữ attribution — cần kiểm thử đơn thật (FR-9).
- **Q8** Nguồn Deal flash sale chấp nhận được — hiện nhập tay trong CMS (ảnh hưởng mật độ trang Deal).
- **Q9** Tài khoản nhận tiền bắt buộc khi đăng ký có làm giảm tỉ lệ hoàn tất đăng ký / ảnh hưởng tính tự nguyện của đồng ý? (đã xử lý bằng cấu hình FR-2).
- **Q10** Ngưỡng chi trả tối thiểu và ai chịu phí chuyển khoản.
- **Q11** Page affiliate có là "người có ảnh hưởng" — chặn Social Publisher đăng công khai (ĐK-8).
- **Q12** Rủi ro pháp lý khi đưa Nhận định giá gắn với Shop (FR-43) — xem lại trước khi bật công khai.
- **Q13** TikTok Content Posting API cho VN (hiện tải về đăng tay).
- **Q14** Biên tập viên cộng tác viên ngoài có thù lao theo hiệu quả không.
- **Q15** Xử lý Số dư khi khóa vĩnh viễn/không hoạt động lâu; có hết hạn Số dư không.
- **Q16** Quyền dùng lại media của Shop.
- **Q20** Nguồn giá theo ngày cho so sánh Du lịch; ràng buộc xếp hạng Agoda.
- **Q21** Luật 122/2025 Điều 25 khi Thành viên chia sẻ Link hoàn tiền/Mã giới thiệu (eKYC, công tắc Giới thiệu).
- **Q27** Link rút gọn chuyển hướng thế nào; `vt.tiktok.com` cần headless → ngoại lệ NFR-1 (3 giây).
- **Q33** Khả năng Haravan/Sapo giữ `click_id` — quyết định cookie window hiển thị.
- **Q34** Shopify web pixel đọc cookie — quyết định cookie window hứa cho Shopify.
- **Q38** Cookie window thực tế theo ngành — chỉnh mặc định 30 ngày.
- **Q40** Sale dùng chung tài khoản Thành viên, Sổ hoa hồng sale tách khỏi Sổ hoàn tiền `[ASSUMPTION]` — một người có thể có hai Yêu cầu chi trả.
- **Q46** Cho Nhà bán trực tiếp tắt từng kênh (app hoàn tiền, Social Publisher)?

**Giả định/ghi chú quan trọng cho UX (vị trí):**
- §2.3: toàn bộ UJ là `[ASSUMPTION: cần anh kể lại một phiên thật để xác nhận]`.
- §8: khung tab Dán link · Deal · So sánh · Voucher · Sổ hoàn tiền + trang chủ banner/Sản phẩm nổi bật `[ASSUMPTION]`.
- §8: Cổng Nhà bán ưu tiên máy tính `[ASSUMPTION]`; FR-101: Cổng Sale là khu vực của web Thành viên `[ASSUMPTION]`; FR-100: Sale dùng chung tài khoản `[ASSUMPTION]`.
- §4.1: Khách không được hoàn tiền (Sub_id loại khách) `[ASSUMPTION]`; FR-8: Khách bỏ qua đăng nhập vẫn đi tới Nhà bán.
- FR-1: xác nhận ≥18 tuổi; bổ sung SĐT trước khai TK nhận tiền `[ASSUMPTION]`.
- FR-3: quy tắc 48 giờ `[ASSUMPTION]`. FR-28: ngưỡng 50.000đ/200.000đ, giờ chốt 23:59:59, lùi ngày nghỉ `[ASSUMPTION]`.
- FR-7: làm tròn 100đ; ghi giờ kết thúc khi <2 giờ; mức thấp nhất M4/M6 `[ASSUMPTION]`.
- FR-12: ngưỡng "Sắp cháy hàng" 80% `[ASSUMPTION]`; FR-14: lệch giá 5% `[ASSUMPTION]`.
- FR-18: thay huy hiệu "RẺ NHẤT TẠI…" bằng câu có phạm vi + thời điểm `[ASSUMPTION]`; FR-43: bỏ "Bóc phốt sale ảo" `[ASSUMPTION]`.
- FR-27: Thưởng giới thiệu không hiện chi tiết đơn bạn `[ASSUMPTION]`.
- FR-44: 20 cảnh báo, 90 ngày `[ASSUMPTION]`; FR-45: 30 phút `[ASSUMPTION]`; FR-58: 15 phút `[ASSUMPTION]`.
- FR-66: chờ 3 ngày, tối đa 120 ngày `[ASSUMPTION]`; FR-67: SLA 3 ngày làm việc `[ASSUMPTION]`.
- FR-114: nhãn "Được tài trợ" `[ASSUMPTION]`; FR-113: Cổng Sale không hiện công nợ Nhà bán `[ASSUMPTION]`; FR-115: nhắc Sale gắn nhãn quảng cáo `[ASSUMPTION]`.
- FR-98: 2FA Cổng Nhà bán, khóa cũ 24 giờ, khóa hoàn 7 ngày sau đổi TK `[ASSUMPTION]`.
- UJ-8: "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.
- NFR-1: mọi ngưỡng hiệu năng `[ASSUMPTION]`.
- §7 `[NOTE FOR PM: research vẫn khuyên hỏi luật sư về việc giữ "số dư phải trả" cho người dùng…; xem §13 Q2.]` (ảnh hưởng cách gọi tên số dư).
- §9.1 `[NOTE FOR PM: research khuyên chỉ làm Trụ cột 1 trước… Anh đã chọn làm tất cả… Phần nào chưa đạt điều kiện thì ra mắt ở trạng thái tắt theo §9.3]`.
- Tên sản phẩm: "Tên làm việc — cần xác nhận."

---

## 10. Ngoài phạm vi (§9.2) liên quan UX

- **App gốc iOS và Android** (chỉ web + PWA; Capacitor để sau).
- **Không có thao tác rút tiền / nạp tiền / chuyển tiền / thanh toán** cho Thành viên (không phải ví).
- Tích hợp API ngân hàng / cổng chi hộ (chuyển khoản thủ công).
- Đăng bài TikTok qua API (tải về đăng tay).
- **Chi trả qua MoMo hoặc ví điện tử khác** `[ASSUMPTION]`.
- **Tiện ích trình duyệt (browser extension)** tự chèn hoàn tiền.
- **eKYC Thành viên**; **eKYC Sale** (chỗ gắn có sẵn, công tắc tắt).
- Đồng ý của người giám hộ — chỉ nhận người ≥18 tuổi.
- Ứng trước Hoa hồng sale.
- Plugin Nhanh.vn, KiotViet (dùng Postback S2S / tải file).
- Thu tiền Nhà bán trực tiếp qua trung gian thanh toán có giấy phép.
- Giới thiệu bạn bè không có công tắc riêng ở bản đầu (FR-91).
- Lĩnh vực ngoài TMĐT lúc ra mắt chỉ chứng minh bằng dữ liệu thử, không mở thật (§9.1, UJ-8).
- Không giới thiệu đa cấp: chỉ một cấp, không thu phí, không điểm/token (FR-33, §7).
