# s5: §13 Câu hỏi còn mở, §14 Chỉ mục giả định
from edlib import Doc

d = Doc("prd.md")


def replace_line(prefix, new_line):
    key = "\n" + prefix
    assert d.t.count(key) == 1, prefix
    i = d.t.index(key) + 1
    j = d.t.index("\n", i)
    d.t = d.t[:i] + new_line + d.t[j:]


# ---------- Q3 (A19) ----------
d.rep(
    "Chủ hệ thống nên là hộ kinh doanh hay công ty, và ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43] áp thế nào? *(chặn ra mắt công khai và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-6)*",
    "Chủ hệ thống nên là hộ kinh doanh hay công ty, và ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43] áp thế nào? Với Mạng trực tiếp: hình thức pháp lý quyết định việc xuất hóa đơn điện tử cho Nhà bán (FR-111), tư cách MCN (Q36), và việc có phải đăng ký hay thông báo với Bộ Công Thương theo NĐ 248/2026 không [M-85]. *(chặn ra mắt công khai, chặn chi tiền thật, và chặn Mạng trực tiếp thu tiền thật, §9.3 ĐK-4 và ĐK-6)*",
)

# ---------- Q29 (B4, C2) ----------
d.rep(
    "Cách trả lời: đọc nguyên văn CV 7403, NĐ 252/2026 Điều 43, NĐ 68/2026 Điều 8–11, rồi gửi công văn hỏi Cục Thuế. *(chặn bật mẫu khấu trừ thay, §9.3 ĐK-13)*",
    "Cách trả lời: đọc nguyên văn CV 7403, NĐ 252/2026 Điều 43, NĐ 68/2026 Điều 8–11, rồi gửi công văn hỏi Cục Thuế. Gộp thêm: bộ trường tối thiểu của bảng kê chi Hoa hồng sale theo CV 7403 [M-92]; nền tảng đã thu Số định danh của Sale cho bảng kê này (FR-100). Gộp thêm: nếu cơ quan thuế yêu cầu mạng affiliate khấu trừ thay, nghĩa vụ có áp cho các khoản đã chi không; bật khấu trừ giữa năm thì có truy thu phần đầu năm không; có thêm vào Điều khoản Sale điều khoản cho phép khấu trừ truy thu vào các kỳ sau không. Báo cáo \"đã chi chưa khấu trừ\" (FR-74) cho biết mức phơi nhiễm. *(chặn bật mẫu khấu trừ thay, §9.3 ĐK-13)*",
)

# ---------- Q30 (B1, B2) ----------
replace_line(
    "30. **",
    "30. **Tài khoản trả trước, cùng cách ghi sổ kiểu Admitad, có bị coi là ví điện tử hay thu hộ, chi hộ không** theo NĐ 52/2024 và văn bản hợp nhất 75/VBHN-NHNN [M-86][M-87][M-89]? Gộp thêm: cách ghi sổ này có làm Hợp đồng đối soát cũng bị coi là thu hộ, chi hộ không. Hồ sơ gửi luật sư mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn, hoàn số dư khi chấm dứt (FR-109, FR-118 đến FR-120), và cách ghi sổ ở addendum §K.9. *(không chặn bật: công tắc Tài khoản trả trước bật từ ngày ra mắt, và tắt khi ý kiến bất lợi, §9.3 ĐK-12, R-26)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư ngân hàng. Xem lại càng sớm càng tốt sau ra mắt, vì công tắc đang bật trong lúc chờ; và ngay khi có ý kiến bằng văn bản.",
)

# ---------- Q31 (B2) ----------
replace_line(
    "31. **",
    "31. **Hạch toán và thời điểm xuất hóa đơn GTGT cho Nhà bán trực tiếp.** Đã quyết ngày 2026-11-26: ghi sổ kiểu Admitad, hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale (FR-111). Còn mở: kế toán xác nhận cách hạch toán Hoa hồng sale là khoản phải trả; thời điểm xuất hóa đơn khi Nhà bán nạp tiền trước (theo từng lần nạp hay theo bảng kê tháng); thuế suất GTGT của Phí; Hoa hồng gốc của đơn không có Sale có thuộc Doanh thu của nền tảng không `[ASSUMPTION]`. Cách trả lời: hỏi tư vấn thuế theo NĐ 123/2020, sửa bởi NĐ 70/2025. *(§9.3 ĐK-13)* Người chịu trách nhiệm: Kế toán. Xem lại trước hóa đơn đầu tiên cho Nhà bán trực tiếp.",
)

# ---------- Q32 (C7) ----------
d.rep(
    "Xem lại khi số Sale đáng kể, khi Mạng trực tiếp có doanh thu, khi có yêu cầu của cơ quan quản lý, hoặc khi đọc được toàn văn NĐ 248/2026 Điều 26–43.\n",
    "Xem lại khi số Sale đáng kể, khi Mạng trực tiếp có doanh thu, khi có yêu cầu của cơ quan quản lý, hoặc khi đọc được toàn văn NĐ 248/2026 Điều 26–43. Gộp thêm: chọn sẵn nhà cung cấp eKYC và ước lượng thời gian tích hợp, để bật được công tắc eKYC Sale ngay khi có yêu cầu (FR-100, R-25); cùng người chịu trách nhiệm và điều kiện xem lại.\n",
)

# ---------- Q33, Q34 (A16) ----------
d.rep(
    "Cách trả lời: tạo app thử và cửa hàng thử. Người chịu trách nhiệm:",
    "Cách trả lời: tạo app thử và cửa hàng thử. Kết quả spike quyết định cookie window được hứa cho nền tảng đó (FR-102, FR-104). Spike phải xong trước khi làm ứng dụng Haravan đợt 1; nếu không giữ được `click_id` qua phiên, UJ-9 ghi cookie window thực tế. Người chịu trách nhiệm:",
)
d.rep(
    "chứa `click_id` không** [M-42]? Người chịu trách nhiệm:",
    "chứa `click_id` không** [M-42]? Kết quả spike quyết định cookie window được hứa cho Shopify (FR-102, FR-104). Người chịu trách nhiệm:",
)

# ---------- Q36 (A52) ----------
d.rep(
    "điều khoản Lazada bản 2023 còn hiện hành không [M-106]. MCN chỉ dành",
    "điều khoản Lazada bản 2023 còn hiện hành không [M-106]. Gộp thêm: đọc toàn văn điều khoản Shopee bản 01/12/2025 [M-109]. MCN chỉ dành",
)

# ---------- Q39 (C4) ----------
d.rep(
    "trên cùng một kênh có vi phạm không [M-110]? Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ \"Cho Sale lấy link\" cho Shopee.\n",
    "trên cùng một kênh có vi phạm không [M-110]? Gộp thêm: khi cờ \"Cho Sale lấy link\" của Shopee bật theo tư cách MCN, có chặn Sale đó thấy Sản phẩm của Chương trình sàn khác (Shopee Điều 3.27) không (FR-101). Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ \"Cho Sale lấy link\" cho Shopee.\n",
)

# ---------- Q41 (A39, C8) ----------
replace_line(
    "41. **",
    "41. **Đánh giá tác động xử lý dữ liệu cá nhân cho dữ liệu Sale.** Mạng trực tiếp xử lý Tài khoản nhận tiền và Số định danh của Sale, nên nhiều khả năng phải lập hồ sơ đánh giá tác động [M-104]. Theo quyết định ở addendum §G.2, hồ sơ này không phải Điều kiện ra mắt. Hậu quả nếu cơ quan chức năng kiểm tra trước khi có hồ sơ: có thể bị xử phạt theo NĐ 330 [M-105] (R-33). Gộp thêm: ghi quyết định \"bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt\" vào memlog dạng (override), như quyết định eKYC Sale; việc này làm ở lần cập nhật PRD kế tiếp. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Cổng Sale công khai, và trước khi bật eKYC Sale.",
)

# ---------- Q42 (A26, A56, C3) + Q43..Q46 (C1, C5, C6, C9) ----------
replace_line(
    "42. **",
    "42. **Mặc định của hợp đồng Nhà bán trực tiếp, và các giả định tiền của Trụ cột 5 phải chốt trước khi viết tiêu chí chấp nhận cho epic §5.19.** Gồm ít nhất: thiếu `channel` thì tính đơn cho Mạng trực tiếp (FR-102); Mã sale thắng `click_id` (FR-102); hóa đơn GTGT chỉ trên Doanh thu của nền tảng, theo quyết định ngày 2026-11-26 (FR-111); quy tắc phân bổ thanh toán (FR-111); ngưỡng cảnh báo Số dư trả trước 7 ngày (FR-109); tạm dừng Chiến dịch khi đơn quá hạn duyệt 14 ngày, và mốc khóa cứng 90 ngày (FR-108); hạn gửi yêu cầu Giao dịch bù trừ 30 ngày (FR-108); chỉ điều chỉnh tiền của Sale sau khóa khi Điều khoản Sale cho phép (FR-108); chấm dứt vì vi phạm thì Số dư trả trước được hoàn hay bị giữ, và căn cứ (FR-120) `[ASSUMPTION]`. Gộp thêm: mặc định của Điều khoản Sale, tức sau khi đơn khóa thì Giao dịch bù trừ có thu hồi Hoa hồng sale không, hay chỉ thu hồi khi gian lận đã được xác nhận (FR-108 đã có phần cơ chế). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại khi soạn mẫu hợp đồng Nhà bán trực tiếp và Điều khoản Sale, và trước khi viết tiêu chí chấp nhận cho epic §5.19.\n"
    "43. **Vai trò của Trụ cột 5 trong luận đề sản phẩm.** Trụ cột 5 là nguồn doanh thu thứ hai, hay là cách tăng số Nhà bán cho người mua? Cần một hoặc hai câu ở §1. SM-13 và SM-17 đo hai vế này. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi chốt mục tiêu SM-13 và §13 Q23, Q35.\n"
    "44. **Hình thức hợp đồng với Sale.** Sale bấm đồng ý Điều khoản Sale có đủ là hợp đồng không, hay cần ký hợp đồng điện tử như AccessTrade [M-1]? Với cách ghi sổ kiểu Admitad, hợp đồng này cũng phải nói rõ Hoa hồng sale là khoản nền tảng thu của Nhà bán để chuyển cho Sale (FR-100, FR-111). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại cùng lúc hỏi luật sư cho §13 Q30, và trước lần chi Hoa hồng sale đầu tiên.\n"
    "45. **Trần rủi ro theo Nhà bán trực tiếp.** Có đặt dư nợ tối đa sau khi Chiến dịch tự dừng mà nền tảng vẫn ghi Hoa hồng sale không? FR-99 đã báo cho Sale về đơn có rủi ro. Người chịu trách nhiệm: Kế toán công nợ. Xem lại sau 3 tháng vận hành Mạng trực tiếp, theo SM-C7 và SM-C9.\n"
    "46. **Cho Nhà bán trực tiếp tắt từng kênh của nền tảng** (app hoàn tiền, Social Publisher)? Hiện Nhà bán nhận mọi kênh (§5.19, FR-115). Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi có Nhà bán trực tiếp yêu cầu, hoặc khi SM-12 không đạt vì lý do này.",
)

# ---------- §14: sửa các mục đã đổi ----------
d.rep("- §4.2, FR-96: Chế độ đội nhỏ không áp cho Chính sách thuế.\n",
      "- §4.2, FR-94, FR-96: Chế độ đội nhỏ không áp cho Chính sách thuế và Chính sách phí.\n")
d.rep("- §5.19: Mỗi Nhà bán trực tiếp dùng một hình thức thu tiền tại một thời điểm.\n",
      "- §5.19: Mỗi Nhà bán trực tiếp dùng một hình thức thu tiền tại một thời điểm, trừ thời gian *Đang chuyển* (FR-119).\n")
d.rep("- FR-94: Biểu phí khởi điểm: Phí dịch vụ 3% GMV hoặc 20% Hoa hồng gốc, thuê bao 0đ, Phí phía Sale 0đ.\n",
      "- FR-94: Biểu phí khởi điểm: Phí dịch vụ 20% Hoa hồng gốc (mặc định) hoặc 3% Giá trị thuần (lựa chọn theo Nhà bán), thuê bao 0đ, Phí phía Sale 0đ.\n")
d.rep("- FR-107: Kiểm tra tích hợp chạy lại định kỳ mỗi tháng.\n",
      "- FR-107: Kiểm tra tích hợp chạy lại định kỳ mỗi tháng với các bước tự động được; không đạt thì có hạn khắc phục 14 ngày, quá hạn thì Chương trình tạm dừng.\n")
d.rep("- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất; khi tắt công tắc, số dư còn lại được dùng tiếp hoặc được hoàn.\n",
      "- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất. FR-119: khi tắt công tắc, phần còn dùng được được trừ dần vào hóa đơn đối soát hoặc được hoàn.\n")
d.rep("- FR-110: Hạn thanh toán hóa đơn 15 ngày; thanh toán thiếu phân bổ cho đơn cũ trước; hóa đơn quá hạn 90 ngày vào hàng đợi xử lý nợ.\n",
      "- FR-110: Hạn thanh toán hóa đơn là ngày 10 của tháng lập hóa đơn; hóa đơn quá hạn 90 ngày vào hàng đợi xử lý nợ; mục quá 30 ngày chưa quyết thì Owner nhận cảnh báo.\n")
d.rep("- FR-111, §9.3 ĐK-13: Hóa đơn cho Nhà bán trực tiếp xuất trên tổng tiền.\n",
      "- FR-111, §9.3 ĐK-13: Hóa đơn GTGT của Tài khoản trả trước xuất theo bảng kê tháng, trên Doanh thu của nền tảng; tiền nhận phân bổ theo ngày khóa đơn tăng dần, Hoa hồng gốc trước Phí.\n")
d.rep("- §11: Mục tiêu của SM-12 (20 Nhà bán trực tiếp hoạt động ở tháng thứ 6), SM-14 (≥ 90%), SM-15 (≤ 35 ngày).\n",
      "- §11: Mục tiêu của SM-12 (20 Nhà bán trực tiếp hoạt động ở tháng thứ 6), SM-14 (≥ 90%), SM-15 (≤ 35 ngày, cho Tài khoản trả trước).\n"
      "\n"
      "*Bổ sung ngày 2026-11-26, khi sửa theo review lần hai (`review-consolidated-2026-11-26.md`):*\n"
      "- §2.3: UJ-11 do em soạn từ review, chưa kể lại từ phiên thật.\n"
      "- §3, FR-95, FR-111: Với đơn không có Sale, Hoa hồng gốc thuộc Doanh thu của nền tảng và có trên hóa đơn GTGT.\n"
      "- §4.2: Ngưỡng tự duyệt Giao dịch bù trừ của Kế toán công nợ là 200.000đ mỗi giao dịch và 500.000đ cộng dồn cho một Nhà bán trực tiếp trong 30 ngày.\n"
      "- FR-67: Chủ Nhà bán có 7 ngày để phản đối kết luận \"Sale đúng\".\n"
      "- FR-85, FR-108: Thời hạn gửi yêu cầu Giao dịch bù trừ là 30 ngày sau ngày khóa.\n"
      "- FR-85: Đơn từ link sàn đã phát, đặt sau khi tắt cờ \"Cho Sale lấy link\", vẫn ghi Hoa hồng sale tới hết cookie của kênh.\n"
      "- FR-94: Sự kiện quảng bá tính theo ngày ở vị trí Sản phẩm nổi bật; phiên bản làm tăng Phí bắt đầu sau thời điểm duyệt ít nhất 7 ngày.\n"
      "- FR-95: Mọi con số của FR-95 là số trước thuế GTGT; ví dụ 4 dùng thuế suất 10%.\n"
      "- FR-98: Không tạo được Yêu cầu hoàn tiền cho Nhà bán trực tiếp trong 7 ngày sau khi đổi tài khoản nhận hoàn.\n"
      "- FR-99: Chiến dịch có phạm vi hẹp hơn thắng khi hai Chiến dịch cùng chứa một Sản phẩm; *Nháp* sang *Đang chạy* không cần duyệt trước; cảnh báo khi quy tắc hoa hồng vượt ngưỡng bất thường.\n"
      "- FR-100: Kế toán kiểm mã số thuế của Sale hộ kinh doanh và Sale doanh nghiệp, chưa kiểm xong thì áp Loại người nhận Sale cá nhân; bảng \"sự kiện × Sổ\"; không bù trừ chéo giữa hai Sổ; Link sale của Sale chưa eKYC còn được tính 30 ngày sau khi bật công tắc eKYC Sale.\n"
      "- FR-102: Thời điểm đặt đơn dùng để xét cookie window không sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ.\n"
      "- FR-103: Mạng trực tiếp chỉ nhận VND ở bản đầu.\n"
      "- FR-105: Giới hạn tần suất theo `click_id` và IP; nhắc Nhà bán hằng tuần về đơn Mã nhúng chưa xác nhận.\n"
      "- FR-108: Mốc khóa cứng 90 ngày khi tự duyệt tắt, báo trước 7 ngày; kết luận tranh chấp trong 14 ngày; cảnh báo khi Giao dịch bù trừ vượt 10% Tổng Nhà bán trả trong 30 ngày.\n"
      "- FR-109: Khoản nạp không tách thuế GTGT; phần thiếu quá 15 ngày thành hóa đơn đòi tiền; khoản nạp không được nhận được hoàn trong 5 ngày làm việc.\n"
      "- FR-111: Thứ tự phân bổ tiền nhận.\n"
      "- FR-112: Đồng hồ Thời hạn khóa đơn dừng khi đơn *Bị gắn cờ*.\n"
      "- FR-115: Điều khoản không lôi kéo Sale trong 12 tháng sau hợp đồng.\n"
      "- FR-116: Thiết bị trùng chỉ cộng điểm rủi ro trong quy tắc tự mua; ngưỡng của các quy tắc Mã sale tăng đột biến, Mã nhúng và quy tắc phía Nhà bán.\n"
      "- FR-117: Owner nhận cảnh báo khi mục tiền vào chưa khớp quá 3 ngày làm việc.\n"
      "- FR-120: Nhắc Nhà bán sau 12 tháng không hoạt động; đề xuất chấm dứt sau 30 ngày kể từ lần nhắc.\n"
      "- NFR-4: Quy tắc làm tròn của Mạng trực tiếp.\n")

d.save()
print("s5 ok")
