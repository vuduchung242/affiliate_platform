from helper import load, save, rep, after, before

t = load("addendum.md")

t = rep(t, "created: 2026-11-17\nupdated: 2026-11-18\n---", "created: 2026-11-17\nupdated: 2026-11-26\n---")
t = rep(t,
    "`[D-n]` tới phụ lục nguồn của research domain (đường dẫn ở quy ước của §J).",
    "`[D-n]` tới phụ lục nguồn của research domain (đường dẫn ở quy ước của §J), `[M-n]` tới phụ lục nguồn của research mạng affiliate trực tiếp (`market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`).")

G = """**Ngày 2026-11-25 và 2026-11-26: Mạng affiliate trực tiếp, Chính sách phí, Chính sách thuế** (theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`, khuyến nghị K1–K13)

| Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận | Chỗ sửa trong PRD |
|---|---|---|---|---|
| Phạm vi | (a) mạng cho Nhà bán có website riêng; (b) cả Shop trên Sàn TMĐT; (c) không làm, dựa vào AccessTrade | (a). Sàn TMĐT vẫn đi qua chương trình affiliate của sàn | Nhà bán có website mà chưa có chương trình affiliate là khoảng trống; sàn đã có kênh riêng | §1, §2, §3, §4, §5.19, §9.1 |
| Ghi nhận đơn | (a) chỉ Postback S2S; (b) chỉ plugin; (c) bốn cách: S2S làm nền, plugin, Mã nhúng JS, xác nhận hoặc tải file làm dự phòng | (c), kèm Kiểm tra tích hợp. Mỗi cách là một loại Bộ kết nối; dùng lại khung FR-80 đến FR-88 | S2S tin cậy nhất [M-55][M-56]; plugin hạ rào cản tích hợp; Mã nhúng không giữ được cookie 30 ngày trên Safari [M-53] | FR-86, FR-102 đến FR-107 |
| Thứ tự plugin | (a) WooCommerce trước; (b) Haravan trước; (c) theo K5: WooCommerce và Haravan, rồi Sapo, rồi Shopify | (c). Nhanh.vn và KiotViet không có plugin, dùng S2S hoặc tải file | Hai nguồn thị phần lệch nhau [M-50][M-51]; Nhanh.vn và KiotViet khó gắn `click_id` [M-44][M-46] | FR-104, Q37 |
| Tracking | (a) cookie do JavaScript đặt; (b) cookie first-party do máy chủ đặt; (c) chỉ đọc `landing_site` | (b), ghi `click_id` vào thuộc tính đơn, dự phòng bằng (c). Cookie 30 ngày, trần 90; last click giữa các Sale; `channel` để khử trùng lặp giữa các mạng | Theo K6, K7 và Sản phẩm 4 [M-53][M-56][M-57] | FR-99, FR-102, FR-103 |
| Xác thực postback | Token; HMAC; IP allowlist; Basic Auth | Token bắt buộc; HMAC khuyến nghị; IP allowlist tùy chọn | HMAC trên postback mới thấy ở bước revision của Admitad [M-69] | FR-86, FR-103, NFR-17 |
| Thời hạn khóa đơn | (a) cố định 30 ngày; (b) thời hạn trả hàng + 7 ngày | (b), trần 90 ngày, tự duyệt khi hết hạn (Nhà bán bật hoặc tắt); sau khóa dùng Giao dịch bù trừ | Theo K10 [M-58][M-59][M-60] | FR-108 |
| Thu tiền Nhà bán | (a) chỉ trả trước; (b) chỉ đối soát tháng; (c) cả hai song song; (d) thu qua đơn vị trung gian thanh toán có phép | (c). Tài khoản trả trước có công tắc riêng, tắt nếu ý kiến pháp lý về NĐ 52/2024 bất lợi; không gọi là ví; không rút, không chuyển; hóa đơn mỗi lần nạp | Rủi ro bị coi là thu hộ, chi hộ [M-86][M-87] được giảm theo K2; (d) để dự phòng | FR-91, FR-109 đến FR-111, §7, ĐK-12, R-26 |
| Chi Hoa hồng sale | (a) chi khi đơn được duyệt; (b) chi khi đã nhận tiền của Nhà bán | (b), có trạng thái *Chờ nhãn hàng thanh toán* (K9) | Chủ hệ thống không ứng tiền thay Nhà bán [M-16] | FR-25, FR-113 |
| Cách lấy phí | (a) cộng phí trên hoa hồng; (b) cắt từ hoa hồng; (c) phí cố định; (d) dịch vụ tính phí cấu hình động | (d): Chính sách phí là loại chính sách thứ tư trong Dịch vụ chính sách. Quy tắc gồm bên chịu, sự kiện, cách tính, cơ sở, giới hạn, phạm vi, cờ "hoàn được". Phí chuyển khoản và ngưỡng chi trả của app hoàn tiền chuyển vào khung chung, giữ mặc định cũ | Gồm được cả (a), (b), (c). Biểu khởi điểm 3% GMV hoặc 20% hoa hồng là suy luận từ mốc quốc tế [M-9][M-11][M-12][M-14] | FR-28, FR-29, FR-35, FR-94, FR-95 |
| Thuế | (a) giữ FR-89 mặc định 10% từ 5 triệu đồng/lần; (b) bộ máy thuế có tham số, mặc định không khấu trừ (K1); (c) luôn khấu trừ thay 5% + 5% | (b): Chính sách thuế; mẫu khấu trừ thay và mẫu 10% có sẵn để bật khi cần. FR-89 giữ số, viết lại thành phần thực thi | CV 7403 xếp thu nhập affiliate là thu nhập kinh doanh [M-90][M-91]; 10% chỉ cho tiền công [M-20]; khấu trừ thay chưa có nguồn [M-94] | FR-89, FR-96, §7, ĐK-5, ĐK-13, R-19 |
| eKYC Sale | (a) eKYC bắt buộc trước khi cấp link (K3); (b) chưa làm, giữ sẵn chỗ gắn | (b). Anh chấp nhận rủi ro; không phải Điều kiện ra mắt | Nguồn lực của hệ thống mới; research cho rằng Điều 25 bắt buộc từ 01/07/2026 [M-82] | FR-91, FR-100, §7, §9.2, R-25, Q32 |
| Tài khoản của Sale | (a) tài khoản Sale riêng; (b) dùng chung tài khoản Thành viên, đăng ký Hồ sơ Sale | (b) `[ASSUMPTION]` | Ít ma sát. Sổ hoa hồng sale tách khỏi Sổ hoàn tiền để áp thuế theo loại thu nhập (Q40) | §3, §4.1, FR-100, FR-113 |
| Link sàn cho Sale | (a) không cho; (b) chỉ qua MCN, TAP hoặc chấp thuận của Lazada (K4); (c) cờ theo Chương trình, mặc định tắt, Owner bật khi có tư cách hoặc tự chấp nhận rủi ro | (c) | Link phát lại từ tài khoản của Chủ hệ thống có thể bị thu hồi hoa hồng hoặc khóa tài khoản, ảnh hưởng cả app hoàn tiền [M-106][M-110] | FR-85, FR-101, ĐK-14, R-29 |
| Gian lận | (a) K11 nguyên bản, có "một eKYC một tài khoản"; (b) K11 bỏ phần eKYC | (b): thay bằng chống trùng số điện thoại và Tài khoản nhận tiền | Chưa có eKYC | FR-70, FR-116 |
| Tuân thủ | — | Theo K12: sàng lọc Nhà bán theo Điều 25.1.b, quy trình gỡ link, đầu mối trả lời cơ quan TMĐT, Điều khoản Sale theo Điều 26 và Điều 15a Luật Quảng cáo | [M-82][M-83][M-102] | FR-97, FR-100, FR-115, §7 |
| Điều kiện ra mắt | (a) đủ năm mục của K13; (b) bỏ eKYC và hồ sơ đánh giá tác động khỏi danh sách | (b): Tài khoản trả trước khi có ý kiến pháp lý; công văn hỏi thuế; cờ link sàn; Kiểm tra tích hợp cho từng plugin | Theo nguyên tắc B5: phần chưa đạt ra mắt ở trạng thái tắt. Hồ sơ đánh giá tác động để ở Q41 | §9.3 ĐK-12 đến ĐK-15 |

"""
t = before(t, "### G.3 Đối chiếu tên tính năng trong plan với thuật ngữ PRD\n", G)

t = after(t,
    "- File đối soát tải lên (Bộ kết nối chung) lưu nguyên bản, mã băm của file và người tải; người duyệt file phải khác người tải.\n",
    "- Postback của Mạng trực tiếp (Nhà bán trực tiếp gửi tới nền tảng) theo §K.2: token bắt buộc, HMAC khuyến nghị, IP allowlist tùy chọn. Với Mạng trực tiếp, postback tạo, hủy và sửa đơn trước Thời hạn khóa đơn; trạng thái Đã duyệt đến từ việc khóa đơn (PRD FR-108), không từ báo cáo kéo.\n")

K = r"""
## K. Mạng affiliate trực tiếp — gợi ý kỹ thuật (cho PRD §5.19, FR-86, FR-94 đến FR-116)

*Gợi ý cho kiến trúc, theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`. Đoạn ghi (suy luận) là suy luận của research hoặc của PRD, chưa có nguồn nói thẳng. PRD chỉ nêu năng lực và hệ quả kiểm thử được; các chi tiết dưới đây là cơ chế, kiến trúc được chọn cách làm khác nếu giữ đúng hệ quả.*

### K.1 Bộ trường postback (PRD FR-103)

Dựa trên Awin [M-56], cộng trường trạng thái theo mẫu sửa action của Impact [M-58].

| Trường | Ý nghĩa | Bắt buộc | Mẫu tham chiếu |
|---|---|---|---|
| `brand_id` | mã Nhà bán trực tiếp | ✔ | `merchant` (Awin) |
| `campaign_id` | mã Chiến dịch | ✔ | |
| `click_id` | mã lượt click; bắt buộc khi không có `voucher_code` | ◐ | `cks` (Awin) |
| `order_id` | mã đơn, duy nhất theo Nhà bán, tối đa 50 ký tự; khóa khử trùng lặp | ✔ | `ref` |
| `items` | dòng đơn: mã Sản phẩm, số lượng, giá trị, mã dòng | tùy chọn | `bd[n]` |
| `amount` | giá trị hàng ròng (Giá trị thuần) | ✔ | `amount` |
| `currency` | ISO 4217 | ✔ | `cr` |
| `commission_group` | nhóm hoa hồng, ví dụ theo Ngành hàng | tùy chọn | `parts` |
| `voucher_code` | Mã sale hoặc mã giảm giá đã dùng | tùy chọn | `vc` |
| `channel` | kênh last click theo ghi nhận của Nhà bán | ✔ | `ch` [M-57] |
| `status` | `pending`, `approved`, `cancelled`, `refunded`, `partially_refunded` | ✔ | Impact [M-58] |
| `event_time` | Thời điểm đặt đơn, hoặc thời điểm đổi trạng thái | ✔ | |
| `sent_at` | thời điểm gửi | ✔ | |
| `test` | cờ thử nghiệm, chỉ dùng cho Kiểm tra tích hợp | tùy chọn | `testmode` |
| `signature` | chữ ký HMAC, khi Nhà bán bật | ◐ | (suy luận) |

Awin không tính S2S đến muộn hơn 3 phút so với request phía client khi ưu tiên phương thức tracking, và khuyên gửi trong 2 phút đầu [M-56]. Mạng trực tiếp chỉ dùng một phương thức chính cho mỗi Nhà bán, nên không cần luật ưu tiên này, nhưng plugin nên gửi ngay khi đơn tạo (suy luận).

### K.2 Cơ chế xác thực (PRD FR-86, FR-103, NFR-17)

- **Token bí mật theo Nhà bán**, bắt buộc. Gửi trong header (nên dùng) hoặc URL. Thiếu hoặc sai token thì từ chối [M-63][M-64][M-68].
- **HMAC-SHA256**, khuyến nghị, trên chuỗi `brand_id|order_id|amount|click_id|sent_at`. Từ chối khi `sent_at` lệch quá 15 phút (PRD NFR-17) (suy luận). Tiền lệ gần nhất: Admitad ký HMAC-SHA1 ở bước revision [M-69]; Haravan và KiotViet ký HMAC-SHA256 cho webhook [M-23][M-46]. Chưa thấy mạng nào ký HMAC trên postback.
- **IP allowlist**, tùy chọn theo Nhà bán, mặc định tắt. Nhà bán có IP động thì dùng token [M-63][M-65].
- **API gửi lô đơn:** khóa API hoặc HTTP Basic Auth, như Impact và Partnerize [M-62][M-67].
- **Webhook của nền tảng web** (plugin nhận): xác minh `X-Haravan-Hmacsha256` của Haravan [M-23], chữ ký băm bằng secret của WooCommerce [M-35], `X-Hub-Signature` của KiotViet [M-46]. Sapo: không thấy chữ ký, nên gọi lại Order API để đối chiếu trước khi gửi postback [M-30][M-31] (suy luận).
- Phản hồi webhook dưới 5 giây và theo dõi trạng thái đăng ký. Haravan gửi lại 19 lần trong 48 giờ rồi xóa đăng ký [M-23].
- Khóa xoay được; khóa cũ còn hiệu lực 24 giờ (PRD FR-98).

### K.3 Điểm nhận click và cách lưu `click_id` (PRD FR-102)

- Điểm nhận click chuyển hướng 302, gắn `click_id` vào một tham số có tên riêng. Không dùng tên phổ biến như `gclid` hay `fbclid`, vì Safari đang gỡ các tham số theo dõi phổ biến [M-54] (suy luận).
- Cookie lưu `click_id` do máy chủ của Nhà bán, hoặc plugin chạy phía máy chủ, đặt qua header HTTP, có cờ HttpOnly và Secure [M-56]. Không đặt bằng JavaScript, vì Safari ITP xóa cookie do script đặt sau 7 ngày không tương tác, và chỉ giữ 24 giờ khi URL có click ID [M-53]. Không dùng CNAME trỏ về IP của nền tảng, vì sẽ bị giới hạn 7 ngày [M-53].
- Nhà bán lưu thêm cookie first-party `source` ghi nguồn last click, để gửi `channel` [M-57].
- Hạn cookie đặt bằng cookie window của Chiến dịch. Nền tảng vẫn tự kiểm cookie window phía máy chủ khi nhận đơn, bằng thời điểm click lưu theo `click_id` (PRD FR-102).

| Nền tảng | Đặt cookie | Ghi `click_id` vào đơn | Dự phòng | Nguồn |
|---|---|---|---|---|
| WooCommerce | plugin PHP đặt cookie qua header | `meta_data` của Order | — | [M-36][M-56] |
| Haravan | ứng dụng OAuth; cách đặt cookie phía máy chủ chưa rõ, ScriptTag chỉ có `display_scope: all` | `note_attributes` | tách từ `landing_site` hoặc `landing_site_ref` (chưa kiểm chứng giữ được qua nhiều phiên) | [M-24][M-25] |
| Sapo | như Haravan; ScriptTag chỉ có `onload` trên storefront | `note_attributes` | tách từ `landing_site` (chưa kiểm chứng) | [M-31][M-32] |
| Shopify | web pixel chạy trong sandbox; chưa rõ đọc được cookie không | `attributes` trong sự kiện `checkout_completed` | `customer_visit` thay cho `landing_site` (độ tin cậy thấp) | [M-38][M-42][M-43] |
| KiotViet | không áp dụng (POS) | chỉ thấy `description`, `saleChannelId` | tải file hoặc xác nhận trong Cổng Nhà bán | [M-46] |
| Nhanh.vn | ? | ? | Postback S2S từ hệ thống của Nhà bán, hoặc tải file | [M-44][M-45] |
| Mã nhúng JavaScript | cookie do script đặt (bị ITP giới hạn) | gửi từ trang cảm ơn | — | [M-53] |

Câu hỏi còn mở về Haravan, Sapo, Shopify ở PRD §13 Q33, Q34.

### K.4 Nền tảng web × khả năng tích hợp (theo research Sản phẩm 2)

| Nền tảng | Kho app | Webhook đơn, hoàn tiền | API đơn | Chèn script ở checkout | Thuộc tính đơn tùy chỉnh | Công sức ước tính (suy luận) | Thị phần |
|---|---|---|---|---|---|---|---|
| Haravan | Có partner portal, có dấu hiệu duyệt app; chưa rõ điều kiện và phí [M-27] | Có, ký HMAC-SHA256; topic đơn và hoàn tiền không công khai [M-23] | Có; `financial_status` refunded, mảng `refunds` [M-24] | ? ScriptTag chỉ có `all` [M-25] | `note_attributes`, `landing_site_ref` [M-24] | Trung bình: app OAuth, xác minh HMAC, chờ duyệt app | 10,62% [M-50] hoặc 14,1% [M-51]; khoảng 33,8 nghìn site, 85% ở VN [M-29] |
| Sapo Web | Có Sapo App [M-30]; có ứng dụng riêng [M-33] | `orders/*` và `refunds/create`; không thấy HMAC [M-30] | Có [M-31] | ? ScriptTag `onload` trên storefront [M-32] | `note_attributes`, `landing_site`; không có `landing_site_ref` [M-31] | Trung bình: thêm bước đối chiếu qua API vì không thấy chữ ký | 11,86% [M-50] |
| WooCommerce | Thư mục plugin wordpress.org [M-21] | `order.created`, `order.updated`, `order.deleted`, `order.restored`, có băm secret; không thấy topic hoàn tiền riêng [M-35][M-37] | REST v3 [M-36] | ? (hook PHP chưa kiểm chứng) | `meta_data` [M-36] | Thấp đến trung bình: plugin PHP, máy chủ tự đặt cookie | 58,9% [M-50] hoặc 74,2% [M-51] |
| Shopify | ? | ? | GraphQL Admin; REST là legacy [M-41] | Không có script ở trang Thank you [M-39]; thay bằng web pixel `checkout_completed` [M-38][M-42] | `attributes` trong pixel [M-42] | Cao: web pixel extension, GraphQL, duyệt app | 3,70% [M-50] |
| KiotViet (Retail) | API trả phí [M-48] | `order.update`, ký HMAC; bản F&B không có webhook đơn [M-46][M-47] | Có [M-46] | Không áp dụng (POS) | chỉ thấy `description`, `saleChannelId` [M-46] | Trung bình; khó gắn `click_id`, nên dùng file hoặc Cổng Nhà bán | ? |
| Nhanh.vn | ? | Chỉ cho đơn do hệ thống ngoài đẩy vào [M-44] | Open API v3 [M-45] | ? | ? | Cao, hoặc không khả thi qua webhook | ? |

Hai nguồn thị phần đều chỉ đọc được qua đoạn trích tìm kiếm, độ tin cậy thấp [M-50][M-51].

### K.5 Thứ tự plugin (PRD FR-104)

1. **Đợt 1: WooCommerce và Haravan.** WooCommerce có thị phần lớn nhất theo cả hai nguồn, và plugin PHP tự đặt được cookie phía máy chủ. Haravan có webhook ký HMAC và trường `note_attributes`, `landing_site_ref` [M-23][M-24][M-50][M-51].
2. **Đợt 2: Sapo.** Tương tự Haravan nhưng không thấy chữ ký webhook, nên cần thêm bước đối chiếu qua API [M-30][M-31].
3. **Đợt 3: Shopify.** Thị phần nhỏ ở VN, công sức cao: web pixel, GraphQL, duyệt app [M-39][M-41][M-42].
4. **Không làm plugin:** Nhanh.vn, KiotViet. Dùng Postback S2S hoặc tải file [M-44][M-46].

Độ tin cậy của thứ tự này: thấp đến trung bình (research K5). Xem lại theo PRD §13 Q37.

### K.6 Mốc phí quốc tế và biểu phí khởi điểm (PRD FR-94)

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

Chính sách trả publisher ở VN: AccessTrade trả ngày 18 và 25, ngưỡng 200.000đ, cần CCCD, MST và hợp đồng điện tử [M-1]; MasOffer trả ngày 20–25 [M-4]. Không thấy phí rút tiền ở trang chính thức [M-1][M-4].

**Biểu phí khởi điểm** (suy luận của research, PRD gắn `[ASSUMPTION]`): Phí dịch vụ 3% GMV, nằm giữa mức 2–3,5% của Awin, Impact, Refersion, hoặc 20% Hoa hồng gốc theo ví dụ của Awin; thuê bao 0đ cho gói khởi điểm, gói tăng trưởng có thuê bao để đổi lấy % thấp hơn; phí mở tài khoản 0đ cho tự phục vụ, tích hợp riêng tính theo giờ; Phí phía Sale 0đ; ngưỡng chi trả của Sale 200.000đ [M-9][M-11][M-12][M-14][M-1][M-5].

### K.7 Bộ quy tắc gian lận khởi điểm (PRD FR-116, theo research Sản phẩm 5)

| Kiểu gian lận | Tín hiệu | Biện pháp | Trong PRD | Nguồn |
|---|---|---|---|---|
| Coupon poaching (chèn click ngay trước checkout) | CTC dưới 5 giây; mức nền của TMĐT là 10–30 phút | Ngưỡng CTC tối thiểu để gắn cờ | FR-116 | [M-75] |
| Bot, chuyển đổi tự động | CTC dưới 15 giây; có chuyển đổi mà thiếu sự kiện phễu | CTC tối thiểu 15 giây (điểm rủi ro); so phễu theo Sale | FR-116 (CTC) | [M-75][M-76] |
| Click stuffing, cookie stuffing | Trên 30% chuyển đổi đến sau 24 giờ kể từ click | Cảnh báo tỉ lệ đơn trễ | FR-116 | [M-75][M-76] |
| Proxy, IP ẩn danh | Tỉ lệ click gắn cờ proxy cao; có dương tính giả | Gắn cờ 1–2 tuần rồi mới chặn | FR-116 | [M-75] |
| Đơn ảo, tăng đột biến | CVR vượt chuẩn kênh: mạng xã hội 1–3%, coupon 5–15%, email 10–25% | Cảnh báo CVR theo loại kênh; PRD lấy cận trên làm ngưỡng | FR-116 | [M-75] |
| Tự mua, hoàn hủy cao | Hoàn tiền dồn vào vài Sale, nhất là sau khuyến mãi | Rà hằng tuần; Thời hạn khóa đơn dài hơn thời hạn trả hàng | FR-116, FR-108 | [M-75][M-60] |
| Thông đồng Sale với nhà bán (link sàn) | Đơn do Sale và Shop phối hợp tạo | Coi là đơn không hợp lệ, thu hồi hoa hồng | Điều khoản Sale (FR-100) | [M-106] |
| Nhiều tài khoản một người | Nhiều tài khoản trên một thiết bị | Research: một danh tính eKYC một tài khoản. PRD: chống trùng số điện thoại và Tài khoản nhận tiền, vì chưa có eKYC | FR-70, FR-116 | [M-110][M-82] |
| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | Token, IP allowlist, HMAC | FR-103 | [M-63][M-64][M-65][M-69] |
| Extension trình duyệt cướp attribution | Chưa có tín hiệu cụ thể | Bắt khai báo extension; trạng thái "Soft Click" | Chưa có | [M-72] |
| Brand bidding, typosquatting, rò mã | Không có nguồn | Cấm trong Điều khoản Sale và giới hạn nguồn traffic của Chiến dịch (suy luận) | FR-99, FR-100 | ? |

Ngưỡng CTC giữa các trang của Everflow không thống nhất (5 giây và 15 giây); mọi ngưỡng đều do nhà cung cấp tự nêu [M-75][M-76]. Có thể thêm tín hiệu tự mua khi Nhà bán gửi mã băm số điện thoại người mua trong postback (suy luận, chưa có trong PRD).

### K.8 Thời hạn khóa đơn: mốc tham chiếu (PRD FR-108)

- Awin gọi là AVP: quá hạn mà nhãn hàng chưa xử lý thì đơn tự duyệt; Awin khuyên AVP = thời hạn trả hàng + 7 ngày [M-60]. Trần AVP mâu thuẫn: 67 ngày ở gói Access [M-60], 60 ngày ở một bài khác [M-61].
- Impact chỉ cho sửa hoặc đảo action trước locking date; sau đó bù bằng make-good [M-58]. Khóa tối đa 90 ngày, theo số ngày hoặc theo tháng [M-59].
- Chiến dịch lớn ở VN đối soát mất 2–3 tháng [M-1], sát trần 90 ngày (suy luận).

### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (PRD FR-109 đến FR-111)

- Mẫu Awin: mỗi lần nạp sinh một hóa đơn trả trước, phí lập hóa đơn hằng tháng [M-11]. Mẫu Admitad: hoa hồng publisher chờ nhãn hàng trả [M-16]. Research khuyên đi theo mẫu Awin, vì mẫu Admitad gần với định nghĩa thu hộ, chi hộ hơn [M-87] (suy luận, chưa có nguồn pháp lý xác nhận).
- VietQR: nội dung chuyển khoản chứa Mã nạp, hoặc mã hóa đơn với Hợp đồng đối soát. Khớp qua sao kê của tài khoản nhận tiền nạp, cùng cách với §F.
- Bút toán ở Sổ cái Chủ hệ thống, gợi ý; kế toán xác nhận cách hạch toán:
  - nạp tiền: Nợ Tiền gửi ngân hàng / Có Tiền trả trước của Nhà bán trực tiếp (còn dùng được);
  - đơn mới: chuyển từ phần còn dùng được sang phần tạm giữ;
  - đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) / Có Phải trả Sale hoặc Phải trả Thành viên, Có Doanh thu Phí, Có Doanh thu giữ lại;
  - đơn bị hủy: chuyển từ phần tạm giữ về phần còn dùng được;
  - Hợp đồng đối soát: Nợ Phải thu Nhà bán trực tiếp / Có Phải trả Sale, Có Doanh thu Phí; khi Nhà bán thanh toán: Nợ Tiền gửi ngân hàng / Có Phải thu Nhà bán trực tiếp.
- Hóa đơn: PRD tạm xuất trên tổng tiền Nhà bán trả (PRD FR-111). Cách xuất là câu hỏi mở (PRD §13 Q31).
- Với Chương trình sàn khai "kênh trả thẳng cho Sale" (MCN), Shopee tự đối soát và trả cho đơn vị thứ cấp theo bản diễn giải điều khoản [M-110]; nền tảng chỉ cấp Link sale và báo cáo.
"""
assert t.endswith("\n")
t = t + K

save("addendum.md", t)
print("s5 ok")
