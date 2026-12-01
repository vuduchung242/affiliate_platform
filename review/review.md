# Báo cáo Verify Thiết kế Giao diện (UI/UX Audit) so với PRD — Dự án MuaLàVui (Affiliate)

- **PRD tham chiếu:** [prd.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md) (`v1.0`, ngày `17/11/2026`, gồm §0–§14, `UJ-1`..`UJ-11`, `FR-1`..`FR-120`, `NFR-1`..`NFR-18`)
- **Tài liệu UX tham chiếu:**
  - [mualavui-thanh-vien.html](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html) (`40.947` dòng, `49` màn hình `A01`–`X02`, hỗ trợ cả Mobile `390×844` và Desktop `1280px`)
  - Lưu ý: [EXPERIENCE.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/EXPERIENCE.md) và [DESIGN.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/DESIGN.md) trong thư mục UX hiện mới chỉ là file nháp đầu mục (`9` dòng frontmatter), chưa có nội dung đặc tả chi tiết ngoài file HTML mockup.

---

## 1. Kết luận tổng thể

1. **Đối với phạm vi Web/PWA Thành viên + Cổng Sale (`mualavui-thanh-vien.html`):**
   - Thiết kế đạt mức độ hoàn thiện **rất cao (~85–90%)** về mặt luồng người dùng chính, cấu trúc thông tin đa lĩnh vực, responsive Mobile/Desktop (`49/49` màn hình), hệ thống theme (`5` theme: Sáng, Tối, 2/9, 20/11, Tết), và đặc biệt là **tuân thủ rất chặt ngôn từ pháp lý (§7, NFR-9)**.
   - Tuy nhiên, vẫn tồn tại **4 sai lệch logic / thiếu dữ liệu cốt lõi (P0)** cần sửa trước khi chuyển dev và **nhiều trạng thái biên (edge cases) ở mức P1/P2** đang thiếu trong các màn `C01`, `C02`, `S01`, `D01`, `L02–L06`, `T04`, `T07`, `T09`, `B01–B06`.
2. **Đối với toàn bộ bài toán nền tảng trong PRD (§8):**
   - File `mualavui-thanh-vien.html` **chỉ giải quyết 1 trong 3 ứng dụng web** của hệ thống (cộng thêm `X01` là trang link từ Instagram thuộc §5.5).
   - **Chưa có thiết kế UI** cho **CMS Nội bộ đa vai trò** (Admin, CSKH, Kế toán, Biên tập viên, Vận hành) và **Cổng Nhà bán** (Merchant Portal: Chiến dịch CPA/CPC/Voucher/Deal, Tra soát đối soát & Giao dịch bù trừ, Nạp quỹ trả trước / Thanh toán trả sau, Webhook & API).
   - Vì vậy, nếu hỏi *"đã đáp ứng đủ **toàn bộ** bài toán đề ra trong PRD chưa?"* → **Chưa đủ cho toàn hệ thống** (thiếu 2 phân hệ web riêng biệt theo §8), còn riêng cho **App Thành viên & Cổng Sale** thì đã **phủ vững xương sống**, cần chỉnh các lỗi P0/P1 nêu dưới đây để khớp 100% logic nghiệp vụ của PRD.

---

## 2. Phạm vi đối chiếu theo PRD §8

Theo mục **§8 (Nền tảng & Navigation)** trong [prd.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md), hệ thống gồm 3 ứng dụng web và 4 plugin sàn:

| Thành phần hệ thống (PRD §8) | Trạng thái trong `mualavui-thanh-vien.html` | Ghi chú |
|---|---|---|
| **1. Web / PWA Thành viên + Cổng Sale** | **Đã thiết kế (`49` màn `A01`–`X02`)** | Bao gồm Mua sắm, Dán link, So sánh, Deal, Voucher, Lịch sử/Sổ hoàn tiền, Tài khoản/Cài đặt, Chế độ Sale (`B01`–`B07`), Bảo mật/Bị khóa (`X02`). |
| **2. Trang link bio / mạng xã hội (`§5.5 FR-53`)** | **Đã thiết kế (`X01`)** | Có cả Mobile & Desktop, hiển thị Deal nổi bật, link hoàn tiền nhanh, minh bạch mô hình hoàn tiền. |
| **3. CMS Nội bộ (5 vai trò: Admin, CSKH, Kế toán, Biên tập, Vận hành)** | **Ngoài phạm vi file mockup này** | Cần một bộ mockup/spec riêng cho CMS (`FR-37..FR-58`, `FR-64..FR-74`, `FR-83..FR-96`, `FR-112..FR-117`). |
| **4. Cổng Nhà bán (Merchant Portal)** | **Ngoài phạm vi file mockup này** | Cần bộ mockup riêng cho `§5.19` (`FR-97..FR-99`, `FR-103..FR-111`, `FR-118..FR-120`). |
| **5. Plugin 4 sàn TMĐT (WooCommerce, Haravan, Sapo, Shopify)** | **Ngoài phạm vi UI App** | Tích hợp kỹ thuật phía Nhà bán trực tiếp; App Thành viên chỉ tiêu thụ link/đơn qua Cổng Nhà bán. |

---

## 3. Điểm làm rất tốt (Đạt chuẩn PRD)

### 3.1. Tuân thủ Pháp lý, Thuế & Ngôn từ (`§7`, `NFR-9`, `FR-12`, `FR-18`, `FR-43`)
- Kiểm tra toàn bộ `40.947` dòng của [mualavui-thanh-vien.html](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html) với các từ khóa cấm (`ví`, `rút tiền`, `nạp tiền`, `kịch sàn`, `rẻ nhất`, `bóc phốt`, `sale ảo`, `lừa đảo`, `số dư ví`): **chỉ xuất hiện 1 lần duy nhất cụm `"là ví dụ"` tại [dòng 16763](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L16763)**, **0 vi phạm**.
- **Không có nút "Rút tiền":** `L01`, `L04`, `B05` thể hiện đúng cơ chế chi trả tự động vào ngày 20 hằng tháng khi đạt ngưỡng (50.000đ ở sổ hoàn tiền, 100.000đ ở sổ hoa hồng Sale).
- **Đồng ý dữ liệu tách bạch (`A03`, `FR-3`, `§7`):** Chia 4 mục đích rõ ràng, không đánh dấu sẵn, có xác nhận độ tuổi ≥ 18 trước khi kích hoạt nút tiếp tục.
- **Ẩn danh thông tin nhạy cảm (`A04`, `T02`, `B06`, `G01`):** Số tài khoản ngân hàng che thành `•••• 6789`, CCCD che thành `••••••••1234`, tên bạn giới thiệu trên `G01` che thành `Mi***h` và không lộ chi tiết đơn của người được giới thiệu (`FR-52`).
- **Minh bạch tài trợ & ước tính (`H01`, `A02`, `A05`, `B06`, `C01`):** Gắn nhãn `"Được tài trợ"` cho vị trí/sản phẩm tài trợ (`FR-90`), nhãn `"Tự khai, chưa xác thực"` cho thông tin CCCD/MST ở `B06` (`FR-100`), và chú thích `"Ước tính, làm tròn xuống"` cho phần hoàn tiền/hoa hồng dự kiến.

### 3.2. Kiến trúc Đa lĩnh vực & Điều chỉnh UX hợp lý (`§5.16`, `FR-83`, `UJ-8`, `§8`)
- **Đa lĩnh vực (`S02`, `R01`, `D02`):** Đáp ứng tốt framework mở rộng ngoài TMĐT (Du lịch, Giáo dục, Phần mềm, Vé sự kiện…), cho phép tìm kiếm theo tham số đặc thù từng lĩnh vực và dùng chip ngang + sheet/dropdown `"Tất cả lĩnh vực"`.
- **Cảnh báo đặc thù trước khi chuyển trang (`C04b`):** Hiển thị đúng ngữ cảnh du lịch/khách sạn (`duyệt sau ngày trả phòng`, `đặt và trả tiền bằng tên bạn`), tránh hủy đơn do hiểu nhầm.
- **Navigation (`§8`, [prd.md#L3023](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L3023)):** PRD gợi ý 5 tab `Dán link, Deal, So sánh, Voucher, Sổ hoàn tiền`. Mockup tổ chức thành 5 tab dưới đáy: `Trang chủ (có thanh Dán link ở đầu) | Deal (có lối chuyển sang Voucher) | So sánh | Sổ hoàn tiền | Tài khoản`. Cách gom này giữ đủ lối vào top-level trên màn `390px` mà vẫn dành chỗ cho `Tài khoản / Cài đặt / Chế độ Sale`, là điều chỉnh UX hợp lý.
- **Tách bạch hai chế độ (`B01`–`B07` vs Mua sắm):** Khi chuyển sang `Bán hàng (Sale)` (`mode-sale`), màu nhấn chuyển sang xanh dương và thanh tiêu đề nhắc `"Bán hàng · Về Mua sắm"`, giảm rủi ro nhầm lẫn giữa tự mua hoàn tiền và đi bán hàng lấy hoa hồng (`§4`, `FR-100`).

---

## 4. Ma trận đối chiếu chi tiết từng phân hệ PRD (`A01`–`X02`)

| Phân hệ PRD | Màn hình trong Mockup | Mức độ đáp ứng | Ghi chú ngắn gọn |
|---|---|---|---|
| **§5.1 Onboarding, Đăng nhập, Dữ liệu, Xóa TK (`FR-1`..`FR-4`)** | `A01`–`A05`, `T01`, `T07`, `T09` | **Đạt ~80%** | Tốt phần đăng ký/eKYC/consent `A03`. Thiếu luồng chọn `Số dư chờ duyệt` và xóa 2 sổ khi có `Hồ sơ Sale` (`T07`), thiếu thông tin chi trả cuối khi từ chối `T09`. |
| **§5.2 Dán link, Cảnh báo nguồn, Hoàn tiền & Thưởng KM (`FR-5`..`FR-15`, `FR-32`)** | `H01`, `C01`–`C04`, `R01`, `R02` | **Đạt ~75%** | **Lỗi P0 ở `C01c`** (cộng sai/chưa cộng `Thưởng khuyến mại` vào `Giá sau hoàn`), thiếu `Shop` trên mobile `C01a` và thiếu `Giá gốc` (`FR-6`). `C02` thiếu nhiều trạng thái lỗi/chặn (`FR-5`, `FR-7`, `FR-8`, `FR-12`, `FR-85`). |
| **§5.3 So sánh giá đa sàn & Đa lĩnh vực (`FR-16`..`FR-21`, `FR-83`)** | `S01`, `S02` | **Đạt ~70%** | **Thiếu P0 ở `S01`**: thiếu `rating`, `lượng bán`, thiếu `Hoàn tiền dự kiến` trên card Mobile, chưa có UI đổi kiểu sắp xếp (`FR-17`) và empty state tìm kiếm. Phần bật/tắt thông báo giảm giá (`FR-20`, `.tgl` mặc định ON trừ `S01c`) đã thể hiện. |
| **§5.4 Deal, Voucher, Lượt chuyển đổi & Sổ hoàn tiền (`FR-22`..`FR-34`)** | `D01`–`D04`, `L01`–`L06` | **Đạt ~75%** | **Lỗi P0 ở `L02b`** (xếp `"Dùng mã của người khác"` vào `Lịch sử đơn - Bị hủy` thay vì `Lượt chuyển đổi` theo `FR-27`). Thiếu trạng thái `Bị hoàn trả` (`L04`), thiếu lọc theo loại Bút toán (`L02`), thiếu trạng thái bank `"cần kiểm tra"` / cờ gian lận (`L06`), thiếu disclaimer giá deal không realtime (`D01`). |
| **§5.5 Giới thiệu bạn bè & Trang link MXH (`FR-51`..`FR-53`)** | `G01`, `X01` | **Đạt ~95%** | `G01` che tên bạn đúng chuẩn, minh bạch mốc thưởng. `X01` trình bày tốt cho luồng link bio Instagram. |
| **§5.6–§5.9 Kênh thông báo, Tài khoản, Pháp lý, Chủ đề (`FR-59`..`FR-63`, `FR-75`..`FR-80`)** | `T01`–`T09`, `G02`, `X02` | **Đạt ~80%** | Ma trận thông báo `T04` thiếu cột `Telegram` (`FR-59`) và gộp một số sự kiện; `T07a` trỏ `"Mục đích dữ liệu"` về `#A03` (màn onboarding) thay vì màn quản lý sau đăng ký. 5 theme (`T05`) thiết kế đầy đủ trong CSS. |
| **§5.19 Cổng Sale (B2B2C) — Phía Thành viên (`FR-100`..`FR-102`, `FR-112`..`FR-116`)** | `B01`–`B07` | **Đạt ~70%** | **Lỗi P0 ở `B02`/`B03`**: hiển thị 1 `Mã sale VY50` ở header như dùng chung toàn bộ sàn, trái với `FR-101` (`Mã sale` gắn riêng từng `Chiến dịch`, có thể khác nhau và Shopee không có mã). `B01`/`B06` thiếu form `Hộ KD / Doanh nghiệp` (`MST`, ngân hàng đứng tên tổ chức, trạng thái duyệt `MST` của Kế toán), thiếu trạng thái `Tạm khóa / Khóa vĩnh viễn / Đã đóng` (`B01`), thiếu trạng thái `đang tranh chấp`, `Bị thu hồi`, `Cần hóa đơn đầu vào` và màn chi tiết Yêu cầu chi trả Sale (`B04`–`B05`). |

---

## 5. Các Sai lệch / Lỗi logic cần sửa ngay (Ưu tiên P0)

| Mã | Màn hình & Vị trí | Yêu cầu PRD | Thực tế trong Mockup | Hướng sửa đề xuất |
|---|---|---|---|---|
| **P0-1** | `C01c` (Mobile & Desktop) — [dòng 11775–11792](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L11775-L11792), [dòng 11857–11859](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L11857-L11859) | `FR-32` ([prd.md#L1475](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L1475)): *"`Hoàn tiền dự kiến` có cộng `Thưởng khuyến mại` đang áp dụng, và hiện phần này thành một dòng riêng."* | Hiện `Giá bán` = `1.290.000đ`, `Hoàn tiền dự kiến` = `-18.000đ`, `Giá sau hoàn` = `1.272.000đ`, rồi đặt dòng `+10.000đ Thưởng khuyến mại` **bên dưới** `Giá sau hoàn` mà không cộng vào phép tính (cũng thiếu trên Desktop `C01`). | Đưa dòng `Thưởng khuyến mại (+10.000đ)` lên trên dòng `Giá sau hoàn` (hoặc gộp rõ trong cụm hoàn tiền dự kiến) và cập nhật `Giá sau hoàn` thành **`1.262.000đ`** trên cả Mobile và Desktop. |
| **P0-2** | `L02b` — [dòng 22234–22338](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L22234-L22338) | `FR-27` ([prd.md#L1310](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L1310)): Nhãn `"đơn dùng mã giảm giá của người khác, không được hoàn tiền"` nằm ở **`Lượt chuyển đổi`** (`L05 Chưa thấy đơn`), không phải một đơn đã ghi nhận trong `Lịch sử đơn`. | `L02b` đang hiển thị dòng `"Trà sen 200g \| Trà Mộc An \| Dùng mã của người khác \| 0đ \| Bị hủy"` ngay trong `Lịch sử đơn`. | Chuyển mục/trạng thái `"Dùng mã của người khác, không được hoàn tiền"` sang màn `L05` (`Lượt chuyển đổi`), giữ `L02b` chỉ cho các lý do hủy đơn hợp lệ (hủy trên sàn, trả hàng/hoàn tiền…). |
| **P0-3** | `B02a` / `B03` — [dòng 33809–33812](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L33809-L33812) | `FR-101` ([prd.md#L2496-L2503](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L2496-L2503)): *"Mỗi `Mã sale` gắn đúng một Sale và một `Chiến dịch`"* (mỗi chiến dịch/nhà bán có mã khác nhau, riêng sàn như Shopee không có `Mã sale`). | `B02` ghim một thẻ `Mã sale VY50` ở đầu danh sách sản phẩm giống như mã dùng chung toàn Cổng Sale. | Bỏ thẻ `Mã sale` toàn cục ở đầu `B02`; chỉ hiển thị `Mã sale` gắn theo từng `Chiến dịch / Sản phẩm` trong `B03` (ẩn hẳn phần `Mã sale` với sản phẩm thuộc sàn không hỗ trợ mã như Shopee), đồng thời bổ sung tab/ô **dán URL trang bất kỳ của Nhà bán trực tiếp** để lấy `Link sale`. |
| **P0-4** | `S01` (Mobile & Desktop) — [dòng 16279–16320](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L16279-L16320), [dòng 16507–16578](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L16507-L16578), [dòng 16687](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L16687) | `FR-16` ([prd.md#L872](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L872)) & `FR-17` ([prd.md#L884](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L884)): Mỗi sản phẩm so sánh phải có đủ `tên, ảnh, Nhà bán, Shop, Giá bán, Hoàn tiền dự kiến, Giá sau hoàn, rating, lượng bán`; người dùng đổi được sắp xếp theo `Giá bán`, `rating` hoặc `lượng bán`. | Mobile `S01` chỉ có `Giá bán` và `Giá sau hoàn`, **thiếu `Hoàn tiền dự kiến`** (trong khi Desktop `S01` có cột này ở dòng 16687); cả Mobile và Desktop **đều thiếu `rating`, `lượng bán`** và UI đổi tiêu chí sắp xếp. | Bổ sung `rating` + `lượng bán` (khi có dữ liệu) trên cả Mobile & Desktop `S01`, thêm dòng `Hoàn tiền dự kiến` vào card Mobile `S01`, và bổ sung dropdown/sheet chọn sắp xếp (`Giá sau hoàn / Giá bán / Rating / Lượng bán`). |

---

## 6. Trạng thái & Trường hợp biên còn thiếu (Ưu tiên P1 / P2)

### 6.1. Luồng Mua sắm, Dán link & Deal (`C01`, `C02`, `D01`) — P1
1. **`C01a` (Mobile) & `C01` (Mobile/Desktop) — [dòng 11540–11548](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L11540-L11548) vs [dòng 11923–11938](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L11923-L11938):**
   - Mobile `C01a` thiếu tên `Shop` (`Gia Dụng An Phát` có trên Desktop dòng 11928 nhưng mất trên Mobile).
   - Cả Mobile & Desktop đều chỉ hiện badge `-19%` mà chưa hiện `Giá gốc` gạch ngang khi sản phẩm đang giảm giá (`FR-6`, [prd.md#L694](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L694)).
2. **`C02` thiếu 6 trạng thái xử lý link (`FR-5`, `FR-7`, `FR-8`, `FR-12`, `FR-81`, `FR-85`):**
   - Link không hợp lệ / hết hạn + nút mở hướng dẫn sao chép link trên app sàn (`FR-5`).
   - Link có tham số tracking bên thứ 3 bị từ chối khi cấu hình tự gỡ đang tắt (`FR-5`).
   - Trường hợp không hỗ trợ deeplink thẳng tới trang sản phẩm → thông báo đưa về trang chủ Nhà bán (`FR-5`, `FR-81`).
   - Ngành hàng/sản phẩm thuộc danh mục loại trừ → thẻ `"Không có hoàn tiền cho loại hàng này"` (`FR-7`).
   - Nhà bán có `Quyền hoàn tiền = Cấm` → thẻ `"chưa có hoàn tiền"`, chỉ cung cấp nút mở trang gốc không hoàn tiền (`FR-12`, `FR-85`).
   - Lỗi API mạng tiếp thị khi tạo link → `"Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]"` (`FR-8`).
3. **`D01` (`FR-12`, `FR-14`):**
   - Thiếu dòng nhắc giá Deal không realtime (`"giá lúc HH:MM, có thể đã đổi"`) trên card Deal.
   - Thiếu biến thể card Deal của Nhà bán chưa có hoàn tiền (`"chưa có hoàn tiền"`).
   - Thiếu panel Desktop cho sheet `D01c` (`Giá vừa đổi`).

### 6.2. Sổ hoàn tiền, Lịch sử đơn & Chi trả (`L01`–`L06`) — P1
1. **`L01` & `L02` & `L03` (`FR-27`, [prd.md#L1288-L1308](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L1288-L1308)):**
   - `L02` mới có filter 5 trạng thái đơn, chưa có filter theo **loại Bút toán** (`Hoàn tiền đơn / Thưởng giới thiệu / Thưởng khuyến mại / Điều chỉnh`).
   - `L03` (chi tiết đơn) chưa tách dòng riêng giữa `Hoàn tiền đơn` và `Thưởng khuyến mại`.
   - Mục tổng `Đã chi` trên `L01` chưa tóm tắt phân rã tổng `số đã chuyển / Khấu trừ thuế / Phí chuyển khoản` (hiện mới xem lẻ theo từng kỳ trong `L04`).
2. **`L04` (`FR-29`, [prd.md#L1344-L1358](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L1344-L1358)):**
   - Đã phủ `8` trạng thái (`Mới`, `Đã xác minh`, `Đã phê duyệt`, `Đã chuyển`, `Hoàn tất`, `Bị từ chối`, `Chuyển thất bại`, `Đã hủy`), nhưng **còn thiếu `Bị hoàn trả`** và **`Cần xác minh lại`**.
3. **`L06` (`FR-28`, `FR-29`, `FR-70`):**
   - Đã phủ: tắt công tắc chi trả (`a`), số dư âm (`b`), chưa có STK (`c`), vừa đổi STK trong 48h (`d`), cộng với tài khoản khóa ở `X02a`.
   - **Còn thiếu** 2 trạng thái chặn chi quan trọng: (1) Tài khoản nhận tiền mang nhãn **`cần kiểm tra`**, (2) Tài khoản bị gắn **cờ gian lận ở mức chặn chi** (khác với khóa đăng nhập hoàn toàn ở `X02a`).

### 6.3. Tài khoản, Thông báo, Xóa TK & Điều khoản mới (`T04`, `T07`, `T09`) — P1/P2
1. **`T04` — [dòng 29188–29194](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L29188-L29194), [dòng 29532–29538](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L29532-L29538) (`FR-59`):**
   - Header ma trận thông báo mới chỉ có 3 cột `Zalo | Web | Email`, **thiếu cột `Telegram`** dù phía trên vẫn có thẻ liên kết kênh `Telegram` (chưa có trạng thái `Telegram` đã liên kết).
   - Một số sự kiện tách rời trong `FR-59` (ví dụ `Đơn ghi nhận mới` vs `Trạng thái đơn đổi`, `Yêu cầu chi trả được tạo` vs `đổi trạng thái`) đang bị gộp làm một hàng.
2. **`T07` — [dòng 30984–31129](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L30984-L31129) (`FR-4`, [prd.md#L656-L662](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L656-L662)):**
   - Luồng Xóa tài khoản (`T07c–e`) mới chỉ xử lý `Số dư khả dụng (215.000đ)` của **1 sổ**, **thiếu bước chọn xử lý `Số dư chờ duyệt`** (nhận ở kỳ kế tiếp không cần ngưỡng tối thiểu hoặc từ bỏ) và **thiếu kịch bản tài khoản có `Hồ sơ Sale`** (kiểm tra số dư âm + chọn phương án cho cả **2 sổ độc lập**: `Sổ hoàn tiền` & `Sổ hoa hồng sale`).
   - Liên kết `"Mục đích dữ liệu (3/4 bật)"` ở `T07a` đang trỏ quay về `#A03` (màn onboarding) — nên tách thành màn cài đặt hậu đăng ký riêng để giữ rõ ngữ cảnh quản lý/rút lại đồng ý.
3. **`T09` — [dòng 32278–32330](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html#L32278-L32330) (`FR-63`, [prd.md#L1865](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md#L1865)):**
   - `T09b/c` nêu đúng hệ quả *chỉ xem, vẫn xem Sổ hoàn tiền và gửi Khiếu nại*, nhưng chưa ghi nhận/hướng dẫn **việc chi trả phần `Số dư khả dụng` hiện có bằng `Yêu cầu chi trả` cuối** như `FR-63` quy định.

### 6.4. Cổng Sale (`B01`, `B04`, `B05`, `B06`) — P1
1. **`B01` (`FR-4`, `FR-100`, `FR-115`):**
   - Chọn `Loại Sale: Hộ KD / Doanh nghiệp` chưa có biến thể form nhập `tên tổ chức`, `MST`, và ràng buộc `tài khoản ngân hàng đứng tên tổ chức` (chỉ có nút chọn trên form cá nhân).
   - Thiếu các trạng thái hồ sơ Sale: `Tạm khóa`, `Khóa vĩnh viễn`, `Đã đóng` (và luồng **tự đóng Hồ sơ Sale** vẫn giữ tài khoản Thành viên mua sắm), khe nhập/bước **eKYC cho Sale** khi cờ cấu hình bật (`FR-100`), và prompt đồng ý lại khi **`Điều khoản Sale` cập nhật phiên bản mới** (`FR-115`).
2. **`B04`, `B05`, `B06` (`FR-26`, `FR-96`, `FR-100`, `FR-108`, `FR-113`):**
   - `B04` thiếu nhãn/trạng thái **`Đang tranh chấp`** (đơn Sale bị khóa có `Giao dịch bù trừ`), trạng thái **`Bị thu hồi`** (`FR-26`/`FR-113`).
   - `B05` thiếu nhãn **`Cần hóa đơn đầu vào`** cho kỳ chi của `Sale doanh nghiệp` (`FR-96`), thiếu **màn chi tiết Yêu cầu chi trả Sale** tương đương `L04` (hiển thị phân rã khấu trừ thuế theo `Chính sách thuế` từng `Loại Sale`, trạng thái `Chờ nhãn hàng thanh toán`, `Cần xác minh lại`, `Bị hoàn trả`).
   - `B06` mới hiển thị `CCCD/MST · Tự khai, chưa xác thực`, chưa có trạng thái Kế toán kiểm tra `MST` (`Chờ kiểm MST — tạm áp mức thuế Sale cá nhân` vs `Đã xác minh MST`).

---

## 7. Đề xuất kế hoạch hành động tiếp theo

1. **Bước 1 (P0 — Sửa ngay trong [mualavui-thanh-vien.html](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/mockups/mualavui-thanh-vien.html)):**
   - Sửa phép tính & thứ tự hiển thị `Thưởng khuyến mại` tại `C01c` (`1.262.000đ`) trên cả Mobile và Desktop.
   - Đưa `"Dùng mã của người khác"` từ `L02b` về `L05` (`Lượt chuyển đổi`).
   - Gỡ `Mã sale VY50` toàn cục ở `B02`, gắn theo từng Chiến dịch ở `B03` và thêm luồng dán URL bất kỳ của Nhà bán trực tiếp.
   - Bổ sung `rating`, `lượng bán`, nút đổi sắp xếp ở `S01` và `Hoàn tiền dự kiến` trên card Mobile `S01`.
2. **Bước 2 (P1 — Hoàn thiện trạng thái biên & Đồng bộ tài liệu UX):**
   - Bổ sung các biến thể thiếu ở `C01a` (`Shop`, `Giá gốc`), `C02` (6 trạng thái lỗi/loại trừ/cấm), `D01` (disclaimer giá không realtime + card chưa có hoàn tiền), `L02/L03/L04/L06` (filter loại bút toán, `Bị hoàn trả`, `Cần xác minh lại`, bank `"cần kiểm tra"`, cờ gian lận chặn chi), `T04` (cột `Telegram`), `T07` (xử lý `Số dư chờ duyệt` + 2 sổ cho Sale), `T09` (chi trả cuối), `B01/B04/B05/B06` (form DN/MST, đóng/khóa hồ sơ Sale, `Đang tranh chấp`, `Cần hóa đơn đầu vào`, chi tiết chi trả Sale).
   - Cập nhật đầy đủ [EXPERIENCE.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/EXPERIENCE.md) và [DESIGN.md](file:///e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/ux-designs/ux-Affiliate-2026-11-30/DESIGN.md) thay cho file stub 9 dòng hiện tại.
3. **Bước 3 (Mở rộng phạm vi PRD §8):**
   - Thiết kế tiếp 2 bộ mockup còn thiếu của bài toán nền tảng: **CMS Nội bộ (5 vai trò)** và **Cổng Nhà bán (Merchant Portal)** để hoàn tất toàn bộ đặc tả giao diện cho PRD.
