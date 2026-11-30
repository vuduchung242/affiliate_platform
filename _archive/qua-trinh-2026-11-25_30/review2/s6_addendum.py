# s6: addendum §G.2, §J.4, §K
from edlib import Doc

d = Doc("addendum.md")

# ---------- §G.2 bảng 2026-11-25/26: ghi chú thay thế ----------
d.rep(
    "| (c). Tài khoản trả trước có công tắc riêng, tắt nếu ý kiến pháp lý về NĐ 52/2024 bất lợi; không gọi là ví; không rút, không chuyển; hóa đơn mỗi lần nạp |",
    "| (c). Tài khoản trả trước có công tắc riêng, tắt nếu ý kiến pháp lý về NĐ 52/2024 bất lợi; không gọi là ví; không rút, không chuyển; hóa đơn mỗi lần nạp. *Trạng thái lúc ra mắt chốt ở B1 bên dưới (bật). Phần \"hóa đơn mỗi lần nạp\" bị thay bởi B2: mỗi lần nạp có chứng từ nạp tiền, hóa đơn GTGT chỉ trên Doanh thu của nền tảng* |",
)
d.rep(
    "(b): Chính sách thuế; mẫu khấu trừ thay và mẫu 10% có sẵn để bật khi cần. FR-89 giữ số, viết lại thành phần thực thi |",
    "(b): Chính sách thuế; mẫu khấu trừ thay và mẫu 10% có sẵn để bật khi cần. FR-89 giữ số cũ, viết lại thành phần thực thi; nội dung mới thay cho bản \"Khấu trừ thuế TNCN khi chi trả\" có mặc định 10% cho khoản từ 5 triệu đồng/lần |",
)
d.rep(
    "| (b): Tài khoản trả trước khi có ý kiến pháp lý; công văn hỏi thuế; cờ link sàn; Kiểm tra tích hợp cho từng plugin | Theo nguyên tắc B5: phần chưa đạt ra mắt ở trạng thái tắt. Hồ sơ đánh giá tác động để ở Q41 | §9.3 ĐK-12 đến ĐK-15 |",
    "| (b): Tài khoản trả trước khi có ý kiến pháp lý; công văn hỏi thuế; cờ link sàn; Kiểm tra tích hợp cho từng plugin. *Phần Tài khoản trả trước bị thay bởi B1 bên dưới: ĐK-12 là điều kiện để giữ công tắc bật* | Theo nguyên tắc B5: phần chưa đạt ra mắt ở trạng thái tắt. Hồ sơ đánh giá tác động để ở Q41; anh chấp nhận rủi ro bị xử phạt (R-33) | §9.3 ĐK-12 đến ĐK-15, R-33 |\n"
    "\n"
    "**Ngày 2026-11-26, sau review lần hai** (nhóm B của `review-consolidated-2026-11-26.md`). Các quyết định này thay cho khuyến nghị của review khi khác nhau.\n"
    "\n"
    "| Mã | Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận | Chỗ sửa trong PRD |\n"
    "|---|---|---|---|---|---|\n"
    "| B1 | Công tắc Tài khoản trả trước lúc ra mắt | (a) tắt cho tới khi có ý kiến luật sư bằng văn bản (khuyến nghị của review và research K2); (b) bật từ ngày đầu, tắt khi có ý kiến bất lợi; (c) bật có giới hạn: chỉ Nhà bán ở *Thử nghiệm nội bộ*, hoặc có trần tiền nạp mỗi Nhà bán | (b). Ý kiến pháp lý không còn là điều kiện bật, mà là điều kiện để giữ công tắc bật. Ý kiến bất lợi thì tắt, và Nhà bán chuyển sang Hợp đồng đối soát theo quy trình đổi hình thức | Anh chấp nhận rủi ro giấy phép NHNN; R-26 nâng lên mức Nghiêm trọng. Nền tảng giữ tiền nạp của Nhà bán khi chưa có ý kiến pháp lý | §2.3 UJ-9, §3, §5.19, §7, §9.3 ĐK-12, R-26, Q30, FR-91, FR-97, FR-109, FR-119 |\n"
    "| B2 | Mẫu ghi sổ và cách xuất hóa đơn của Mạng trực tiếp | (a) kiểu Awin: ghi doanh thu trên tổng tiền, tự chi Sale theo hợp đồng riêng (khuyến nghị của review và research); (b) kiểu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Phí, Hoa hồng sale là khoản thu để chuyển cho Sale; (c) hoãn chọn, chỉ chạy *Thử nghiệm nội bộ* tới khi kế toán và luật sư trả lời | (b). Hoa hồng sale ghi vào Phải trả Sale, không ghi doanh thu, không có trên hóa đơn GTGT. Mỗi lần nạp có chứng từ nạp tiền thay cho hóa đơn | Thuế chỉ tính trên Phí. Research cảnh báo mẫu này gần thu hộ, chi hộ, và rủi ro áp cho cả Hợp đồng đối soát. Cộng với B1, đây là mức rủi ro giấy phép cao nhất; anh chấp nhận. Với đơn không có Sale, Hoa hồng gốc vẫn là doanh thu của nền tảng `[ASSUMPTION]` | §3, §4.3, §5.19, §7, §9.3 ĐK-13, R-26, Q30, Q31, NFR-4, FR-95, FR-109, FR-111, FR-113, §K.9 |\n"
    "| B3 | Sale mua qua Link sale hoặc Mã sale của chính mình | (a) chặn: đơn tính như Thành viên mua qua app; (b) cho phép, có Phí phía Sale riêng hoặc tỉ lệ thấp hơn; (c) cho phép, chỉ theo dõi | (a). Nhận diện bằng cùng tài khoản, cùng số điện thoại, hoặc cùng Tài khoản nhận tiền | Giữ biên lợi nhuận: ở ví dụ của FR-95, Chủ hệ thống giữ 25.000đ thay vì 10.000đ. Người mua vẫn được hoàn tiền nên không thấy bị phạt | §2.3 UJ-10, §3, §4.1, FR-100, FR-101, FR-103, FR-112, FR-116, R-28, §K.1, §K.7 |\n"
    "| B4 | Số CCCD hoặc mã số thuế của Sale cá nhân | (a) bắt buộc khai trước Yêu cầu chi trả đầu tiên, cấu hình đổi được như B13; (b) trường tùy chọn; (c) không thu | (a). Chỉ khai số, không eKYC. Ngưỡng thuế năm tính theo người | Bảng kê thuế đủ trường; một người dùng nhiều tài khoản không né được ngưỡng năm. Thêm dữ liệu nhạy cảm: mã hóa khi lưu, che khi hiển thị | §3, §7, NFR-5, FR-28, FR-70, FR-74, FR-89, FR-96, FR-100, Q29 |\n"
    "| B5 | Đơn từ Mã nhúng JavaScript | (a) không tự duyệt; chỉ khóa khi Nhà bán xác nhận; quá 90 ngày thì tự hủy; (b) giữ tự duyệt, gắn nhãn \"chưa xác thực\"; (c) giữ tự duyệt, chỉ thêm biện pháp kỹ thuật; (d) tắt Mã nhúng | (a). Nhà bán xác nhận trong Cổng Nhà bán: từng đơn, hàng loạt, hoặc bằng file khớp mã đơn | Mã của Mã nhúng không giữ kín được, chỉ Nhà bán biết đơn nào là thật. Nhà bán không bị trừ tiền cho đơn không có thật. Nhà bán lười xác nhận thì Sale mất đơn; nhắc việc và SM-C8 theo dõi | §3, FR-22, FR-86, FR-99, FR-105 đến FR-108, FR-116, R-28, §K.2, §K.7 |\n",
)

# ---------- §J.4 (A6) ----------
d.rep(
    "- Postback của Mạng trực tiếp (Nhà bán trực tiếp gửi tới nền tảng) theo §K.2: token bắt buộc, HMAC khuyến nghị, IP allowlist tùy chọn.",
    "- Postback của Mạng trực tiếp (Nhà bán trực tiếp gửi tới nền tảng) theo §K.2: token bắt buộc, HMAC khuyến nghị, IP allowlist tùy chọn. Mã nhúng JavaScript là ngoại lệ: mã công khai chỉ định danh Nhà bán, không phải xác thực (PRD FR-86, FR-105).",
)

# ---------- §K.1 (A17, A48, A49, A50, B3) ----------
d.rep(
    "| `items` | dòng đơn: mã Sản phẩm, số lượng, giá trị, mã dòng | tùy chọn | `bd[n]` |",
    "| `items` | dòng đơn: mã Sản phẩm, số lượng, giá trị, mã dòng | ◐ bắt buộc khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm; thiếu thì cả đơn là một dòng mã \"0\" (PRD FR-103) | `bd[n]` |",
)
d.rep(
    "| `currency` | ISO 4217 | ✔ | `cr` |",
    "| `currency` | ISO 4217; bản đầu chỉ nhận `VND` (PRD FR-103) | ✔ | `cr` |",
)
d.rep(
    "| `commission_group` | nhóm hoa hồng, ví dụ theo Ngành hàng | tùy chọn | `parts` |",
    "| `commission_group` | nhóm hoa hồng, ví dụ theo Ngành hàng. Chỉ tham khảo: Ngành hàng lấy từ ánh xạ mã Sản phẩm của nền tảng | tùy chọn | `parts` |",
)
d.rep(
    "| `voucher_code` | Mã sale hoặc mã giảm giá đã dùng | tùy chọn | `vc` |",
    "| `voucher_code` | Mã sale hoặc mã giảm giá đã dùng | tùy chọn | `vc` |\n"
    "| `buyer_phone_hash` | mã băm số điện thoại người mua, dùng khóa bí mật do nền tảng cấp; không gửi số gốc. Dùng để phát hiện Đơn tự mua (PRD FR-116) | tùy chọn | (suy luận) |",
)
d.rep(
    "| `channel` | kênh last click theo ghi nhận của Nhà bán | ✔ | `ch` [M-57] |",
    "| `channel` | kênh last click theo ghi nhận của Nhà bán | tùy chọn, nên có; thiếu thì áp mặc định ở PRD FR-102 | `ch` [M-57] |",
)
d.rep(
    "| `status` | `pending`, `approved`, `cancelled`, `refunded`, `partially_refunded` | ✔ | Impact [M-58] |",
    "| `status` | `pending`, `approved`, `cancelled`, `refunded`, `partially_refunded`. `approved` khóa đơn ngay, trừ đơn từ Mã nhúng (PRD FR-103) | ✔ | Impact [M-58] |",
)

# ---------- §K.2 (A43, A6, B5) ----------
d.rep(
    "- **Token bí mật theo Nhà bán**, bắt buộc. Gửi trong header (nên dùng) hoặc URL. Thiếu hoặc sai token thì từ chối [M-63][M-64][M-68].\n",
    "- **Token bí mật theo Nhà bán**, bắt buộc. Chỉ nhận qua header, không nhận trên URL, để token không lộ qua log. Thiếu hoặc sai token, hoặc token không khớp `brand_id` của postback, thì từ chối [M-63][M-64][M-68].\n",
)
d.rep(
    "- **HMAC-SHA256**, khuyến nghị, trên chuỗi `brand_id|order_id|amount|click_id|sent_at`.",
    "- **HMAC-SHA256**, khuyến nghị, trên toàn bộ phần thân postback đã chuẩn hóa, gồm cả `status`, `channel`, `event_time`, `voucher_code`, `items` và `campaign_id`.",
)
d.rep(
    "- **IP allowlist**, tùy chọn theo Nhà bán, mặc định tắt. Nhà bán có IP động thì dùng token [M-63][M-65].\n",
    "- **IP allowlist**, tùy chọn theo Nhà bán, mặc định tắt. Nhà bán có IP động thì dùng token [M-63][M-65].\n"
    "- **Mã nhúng JavaScript:** mã nhúng chạy trên trình duyệt người mua, nên mã của nó là công khai, chỉ định danh Nhà bán, không phải xác thực. Điểm nhận đơn của Mã nhúng: mỗi `click_id` tạo tối đa một đơn; giới hạn tần suất theo `click_id` và IP; đơn không tự duyệt và chỉ khóa khi Nhà bán xác nhận (PRD FR-105, quyết định B5).\n"
    "- Phần xác thực chạy đồng bộ trước khi trả phản hồi; phần nghiệp vụ chạy sau (PRD NFR-17).\n",
)

# ---------- §K.3 (A16, B3) ----------
d.rep(
    "- Hạn cookie đặt bằng cookie window của Chiến dịch. Nền tảng vẫn tự kiểm cookie window phía máy chủ khi nhận đơn, bằng thời điểm click lưu theo `click_id` (PRD FR-102).\n",
    "- Hạn cookie đặt bằng cookie window của Chiến dịch. Nền tảng vẫn tự kiểm cookie window phía máy chủ khi nhận đơn, bằng thời điểm click lưu theo `click_id` (PRD FR-102).\n"
    "- Điểm nhận click đọc phiên đăng nhập của web cho Thành viên, nếu có, để phát hiện Sale tự bấm Link sale của mình (PRD FR-116) (suy luận).\n",
)
d.rep(
    "Câu hỏi còn mở về Haravan, Sapo, Shopify ở PRD §13 Q33, Q34.\n",
    "Câu hỏi còn mở về Haravan, Sapo, Shopify ở PRD §13 Q33, Q34. Cho tới khi spike xong, cookie window thực tế của ứng dụng Haravan, Sapo và Shopify trên Safari có thể chỉ còn 24 giờ hoặc 7 ngày [M-53]. Cổng Nhà bán và Cổng Sale hiện con số thực tế của từng Bộ kết nối (PRD FR-102, FR-104).\n",
)

# ---------- §K.7 (A6, A7, A54, A55, B3, B5) ----------
d.rep(
    "| Tự mua, hoàn hủy cao | Hoàn tiền dồn vào vài Sale, nhất là sau khuyến mãi | Rà hằng tuần; Thời hạn khóa đơn dài hơn thời hạn trả hàng | FR-116, FR-108 | [M-75][M-60] |\n",
    "| Tự mua, hoàn hủy cao | Hoàn tiền dồn vào vài Sale, nhất là sau khuyến mãi | Rà hằng tuần; Thời hạn khóa đơn dài hơn thời hạn trả hàng | FR-116, FR-108 | [M-75][M-60] |\n"
    "| Sale tự mua để lấy hoa hồng, không hủy | Click từ phiên đăng nhập của chính Sale; mã băm số điện thoại người mua trùng số của Sale; người mua cùng Tài khoản nhận tiền với Sale | Đơn tính như Thành viên mua qua app, không tính Hoa hồng sale (quyết định B3) | FR-112, FR-116 | (suy luận) |\n",
)
d.rep(
    "| Thông đồng Sale với nhà bán (link sàn) | Đơn do Sale và Shop phối hợp tạo | Coi là đơn không hợp lệ, thu hồi hoa hồng | Điều khoản Sale (FR-100) | [M-106] |\n",
    "| Thông đồng Sale với Nhà bán (Mạng trực tiếp hoặc link sàn) | Đơn do Sale và Nhà bán hoặc Shop phối hợp tạo | Cấm trong Điều khoản Sale; đơn không hợp lệ bị hủy, hoặc Hoa hồng sale bị đảo | FR-100, FR-112 | [M-106] |\n",
)
d.rep(
    "| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | Token, IP allowlist, HMAC | FR-103 | [M-63][M-64][M-65][M-69] |\n",
    "| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | Token, IP allowlist, HMAC | FR-103 | [M-63][M-64][M-65][M-69] |\n"
    "| Đơn giả gửi từ trình duyệt qua Mã nhúng | Sale tự bấm Link sale để lấy `click_id`, rồi gửi đơn bịa tới điểm nhận đơn; mã của Mã nhúng là công khai | Đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận, quá 90 ngày thì tự hủy (quyết định B5); một đơn mỗi `click_id`; giới hạn tần suất theo IP; cờ khi Giá trị thuần lệch datafeed | FR-105, FR-108, FR-116 | (suy luận) |\n"
    "| Nhà bán khai thiếu hoặc khai sai đơn | Tỉ lệ `channel` mạng khác cao; `event_time` sớm hơn postback đầu tiên quá 48 giờ; tỉ lệ đơn trên click thấp; hủy \"trả hàng\" cao; `commission_group` lệch ánh xạ | Quy tắc phía Nhà bán, Quản lý Nhà bán trực tiếp rà (PRD R-32) | FR-102, FR-103, FR-116 | (suy luận) |\n",
)
d.rep(
    "| Bắt khai báo extension; trạng thái \"Soft Click\" | Chưa có | [M-72] |",
    "| Bắt khai báo extension; trạng thái \"Soft Click\" | Điều khoản Sale buộc khai báo (FR-100); chưa có biện pháp kỹ thuật (R-28) | [M-72] |",
)
d.rep(
    "| Cấm trong Điều khoản Sale và giới hạn nguồn traffic của Chiến dịch (suy luận) | FR-99, FR-100 | ? |",
    "| Cấm trong Điều khoản Sale và giới hạn nguồn traffic của Chiến dịch (suy luận); cảnh báo khi đơn theo một Mã sale tăng đột biến | FR-99, FR-100, FR-116 | ? |",
)
d.rep(
    "Có thể thêm tín hiệu tự mua khi Nhà bán gửi mã băm số điện thoại người mua trong postback (suy luận, chưa có trong PRD).",
    "PRD đã dùng tín hiệu mã băm số điện thoại người mua trong postback cho quy tắc tự mua (PRD FR-116, §K.1) (suy luận).",
)

# ---------- §K.9: viết lại (B2, A20, A31) ----------
s = "### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (PRD FR-109 đến FR-111)\n"
assert d.t.count(s) == 1
i = d.t.index(s)
old = d.t[i:]
assert "Hóa đơn: PRD tạm xuất trên tổng tiền Nhà bán trả (PRD FR-111)." in old
assert old.rstrip("\n").endswith("nền tảng chỉ cấp Link sale và báo cáo.")
d.t = d.t[:i] + """### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (PRD FR-109 đến FR-111, FR-117 đến FR-120)

- **Mẫu đã chọn: Admitad** (quyết định B2, ngày 2026-11-26). Nhãn hàng trả tiền cho mạng; hoa hồng publisher chờ nhãn hàng trả [M-16]. Nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (PRD FR-95). Hoa hồng sale ghi vào Phải trả Sale, không qua doanh thu. Research khuyên mẫu Awin, tức ghi doanh thu trên tổng tiền rồi tự chi Sale [M-11], vì mẫu Admitad gần với định nghĩa thu hộ, chi hộ hơn [M-87] (suy luận, chưa có nguồn pháp lý xác nhận). Anh chấp nhận rủi ro này (PRD R-26).
- VietQR: nội dung chuyển khoản chứa Mã nạp, hoặc mã hóa đơn với Hợp đồng đối soát. Khớp qua sao kê đã duyệt của tài khoản nhận tiền nạp (PRD FR-117), cùng cách với §F.
- Bút toán ở Sổ cái Chủ hệ thống, gợi ý; kế toán xác nhận cách hạch toán, nhất là phần chia cho Thành viên của đơn không có Sale:
  - nạp tiền đã khớp: Nợ Tiền gửi ngân hàng / Có Tiền trả trước của Nhà bán trực tiếp (còn dùng được). Tiền chưa khớp hoặc chờ hoàn trả: Có Tiền chưa xác định;
  - đơn mới: chuyển từ phần còn dùng được sang phần tạm giữ, gồm cả thuế GTGT tạm tính; phần thiếu ghi Nợ Phải thu Nhà bán trực tiếp (dự tính). Đồng thời ghi Có Phải trả Sale (chờ duyệt) hoặc Phải trả Thành viên (chờ duyệt), đối ứng với Bút toán chờ duyệt của đơn;
  - đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) hoặc Phải thu Nhà bán trực tiếp / Có Phải trả Sale (sang *Chờ nhãn hàng thanh toán* hoặc khả dụng), Có Phải trả Thành viên, Có Doanh thu Phí, Có Doanh thu giữ lại, Có Thuế GTGT đầu ra phải nộp;
  - đơn bị hủy: chuyển từ phần tạm giữ về phần còn dùng được; đảo Phải trả Sale hoặc Phải trả Thành viên (chờ duyệt);
  - Hợp đồng đối soát: Nợ Phải thu Nhà bán trực tiếp / Có Phải trả Sale, Có Phải trả Thành viên, Có Doanh thu Phí, Có Doanh thu giữ lại, Có Thuế GTGT đầu ra phải nộp. Khi Nhà bán thanh toán: Nợ Tiền gửi ngân hàng / Có Phải thu Nhà bán trực tiếp; phần trả thừa: Có Tiền Nhà bán trả thừa;
  - Phí không gắn đơn: Nợ Tiền trả trước (còn dùng được) hoặc Phải thu Nhà bán trực tiếp / Có Doanh thu Phí, Có Thuế GTGT đầu ra phải nộp;
  - hoàn cho Nhà bán (PRD FR-118): Nợ Tiền trả trước, Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa hoặc Tiền chưa xác định / Có Tiền gửi ngân hàng;
  - chi Hoa hồng sale: Nợ Phải trả Sale (đang khóa chi) / Có Tiền gửi ngân hàng.
- Mỗi bút toán có khóa idempotent theo cặp (đơn, phiên bản sự kiện), vì một đơn có thể bị sửa giá trị nhiều lần (PRD FR-109).
- Hóa đơn: hóa đơn GTGT chỉ trên Doanh thu của nền tảng, không trên Hoa hồng sale. Mỗi lần nạp có chứng từ nạp tiền, không phải hóa đơn GTGT. Hóa đơn GTGT của Tài khoản trả trước xuất theo bảng kê tháng `[ASSUMPTION]` (PRD FR-111). Thời điểm xuất và thuế suất chờ kế toán (PRD §13 Q31).
- Hoàn Số dư trả trước không cần hóa đơn điều chỉnh. Giao dịch bù trừ hoàn Phí đã xuất hóa đơn thì có hóa đơn điều chỉnh giảm (PRD FR-111).
- Khóa kỳ hằng tháng; điều chỉnh của kỳ cũ ghi vào kỳ hiện tại (PRD NFR-4).
- Với Chương trình sàn khai "kênh trả thẳng cho Sale" (MCN), Shopee tự đối soát và trả cho đơn vị thứ cấp theo bản diễn giải điều khoản [M-110]; nền tảng chỉ cấp Link sale và báo cáo.
"""

d.save()
print("s6 ok")
