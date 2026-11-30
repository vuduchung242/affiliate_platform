# s4: §6 NFR, §7, §9.3, §10, §11
from edlib import Doc

d = Doc("prd.md")


def replace_line(prefix, new_line):
    """Thay nguyên một dòng bắt đầu bằng `prefix` (duy nhất)."""
    key = "\n" + prefix
    assert d.t.count(key) == 1, prefix
    i = d.t.index(key) + 1
    j = d.t.index("\n", i)
    d.t = d.t[:i] + new_line + d.t[j:]


# ---------- NFR-4 (A1, A20, A21, A30, A31, A34, B2) ----------
d.rep(
    "Thuế khấu trừ làm tròn theo quy định thuế. Phần dư do làm tròn thuộc Chủ hệ thống.\n",
    "Thuế khấu trừ làm tròn theo quy định thuế. Phần dư do làm tròn thuộc Chủ hệ thống.\n"
    "  - Với Mạng trực tiếp, mọi con số của FR-95 tính tới đồng ở cấp đơn: Hoa hồng gốc làm tròn gần nhất; Phí phía Nhà bán làm tròn xuống; Hoa hồng sale làm tròn xuống `[ASSUMPTION]`. Hóa đơn là tổng các số đã làm tròn của từng đơn, không làm tròn lại. Thuế GTGT tính trên tổng Doanh thu của nền tảng của hóa đơn, theo quy định.\n",
)
d.rep(
    "Mạng trực tiếp thêm: Tiền trả trước của Nhà bán trực tiếp (tạm giữ, còn dùng được), Phải thu Nhà bán trực tiếp, Phải trả Sale (chờ duyệt, Chờ nhãn hàng thanh toán, khả dụng, đang khóa chi), Doanh thu Phí.\n",
    "Mạng trực tiếp thêm: Tiền trả trước của Nhà bán trực tiếp (tạm giữ, còn dùng được), Phải thu Nhà bán trực tiếp, Phải trả Sale (chờ duyệt, Chờ nhãn hàng thanh toán, khả dụng, đang khóa chi), Doanh thu Phí, Thuế GTGT đầu ra phải nộp, Tiền chưa xác định (chờ khớp hoặc chờ hoàn trả), Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa. Hoa hồng sale ghi Có Phải trả Sale, không qua tài khoản doanh thu (FR-111).\n",
)
d.rep(
    "    - Phải thu kênh khớp các Kỳ đối soát (FR-23).\n"
    "    - Số dư trả trước của mỗi Nhà bán trực tiếp khớp với: khoản nạp đã khớp − Phí nạp tiền − số đã trừ ± Giao dịch bù trừ − số đã hoàn (FR-109).\n",
    "    - Phải thu kênh khớp các Kỳ đối soát (FR-23);\n"
    "    - Số dư trả trước của mỗi Nhà bán trực tiếp khớp với: khoản nạp đã khớp − Phí nạp tiền − số đã trừ ± Giao dịch bù trừ − Phí không gắn đơn đã trừ − số đã hoàn (FR-109). Số đã trừ gồm cả thuế GTGT trên Doanh thu của nền tảng;\n"
    "    - khoản nạp và thanh toán đã ghi khớp dòng ghi có trên sao kê đã duyệt của tài khoản nhận tiền nạp, và tổng ghi có của kỳ khớp số dư đầu kỳ và cuối kỳ trên sao kê (FR-117);\n"
    "    - Phải thu Nhà bán trực tiếp = tổng hóa đơn chưa thanh toán + Tổng Nhà bán trả của đơn đã khóa chưa lập hóa đơn + phần thiếu của Tài khoản trả trước;\n"
    "    - Phải trả Sale, theo từng trạng thái, khớp tổng Bút toán của mọi Sổ hoa hồng sale;\n"
    "    - mọi Bút toán Hoa hồng sale hoặc Hoàn tiền đơn của Mạng trực tiếp ở trạng thái khả dụng đều có đơn nguồn đã được thanh toán đủ;\n"
    "    - với từng đơn của Mạng trực tiếp: Tổng Nhà bán trả = Hoa hồng sale + tiền ghi cho Thành viên + Chủ hệ thống giữ lại (FR-95);\n"
    "    - tổng Doanh thu của nền tảng trên hóa đơn GTGT khớp tổng Doanh thu của nền tảng của các đơn và Phí không gắn đơn trong bảng kê. Hoa hồng sale không có trên hóa đơn GTGT (FR-95, FR-111);\n"
    "    - Thuế GTGT đầu ra phải nộp khớp tổng thuế trên các hóa đơn GTGT đã xuất;\n"
    "    - số dư Thuế khấu trừ phải nộp khớp số đã khấu trừ trừ số đã nộp, theo kỳ nộp (FR-74, FR-89).\n"
    "  - Khóa kỳ kế toán hằng tháng. Sau khi khóa, điều chỉnh của kỳ cũ được ghi vào kỳ hiện tại.\n",
)

# ---------- NFR-5 (B4, B3) ----------
d.rep(
    "  - Tài khoản nhận tiền, số điện thoại, thông tin xác thực tích hợp và khóa postback của Nhà bán trực tiếp được mã hóa khi lưu.\n",
    "  - Tài khoản nhận tiền, số điện thoại, Số định danh của Sale, thông tin xác thực tích hợp và khóa postback của Nhà bán trực tiếp được mã hóa khi lưu. Mã băm số điện thoại người mua dùng khóa bí mật (FR-103).\n",
)

# ---------- NFR-16 (A45) ----------
d.rep(
    "  - Chịu được 500 lượt click mỗi giây lúc đỉnh `[ASSUMPTION]`.\n",
    "  - Chịu được 500 lượt click mỗi giây lúc đỉnh `[ASSUMPTION]`, ước tính cho đỉnh khuyến mãi của 20 Nhà bán trực tiếp ở SM-12.\n",
)
d.rep(
    "ghi lượt click vào hàng đợi để xử lý sau, không mất lượt click nào.\n",
    "ghi lượt click vào hàng đợi để xử lý sau, không mất lượt click nào đã được chuyển hướng. Điểm nhận click giữ bản sao cục bộ danh sách link bị gỡ (FR-115), để vẫn ngừng chuyển hướng các link đó khi luồng lõi lỗi.\n",
)

# ---------- NFR-17 (A43) ----------
d.rep(
    "dưới hạn 5 giây mà Haravan chờ webhook [M-23]. Xử lý nghiệp vụ chạy sau, không chặn phản hồi.\n",
    "dưới hạn 5 giây mà Haravan chờ webhook [M-23]. Phần xác thực chạy đồng bộ trước khi trả phản hồi; phần nghiệp vụ chạy sau, không chặn phản hồi.\n",
)

# ---------- NFR-18 ----------
d.rep(
    "  - Cổng Nhà bán không nhận dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng.",
    "  - Cổng Nhà bán không nhận dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng.",
)

# ---------- §7 Tài khoản trả trước (B1, B2) ----------
s = "- **Tài khoản trả trước của Nhà bán trực tiếp (NĐ 52/2024).**"
e = "- **Dữ liệu cá nhân (Luật 91/2025"
assert d.t.count(s) == 1 and d.t.count(e) == 1
i, j = d.t.index(s), d.t.index(e)
old = d.t[i:j]
assert "chỉ bật khi có ý kiến pháp lý bằng văn bản" in old and "như Awin [M-11]" in old
d.t = d.t[:i] + """- **Tài khoản trả trước của Nhà bán trực tiếp (NĐ 52/2024).** Nhà bán trực tiếp nạp tiền trước để trả cho các đơn của mình (FR-109). Ví điện tử và "hỗ trợ thu hộ, chi hộ" là dịch vụ trung gian thanh toán, phải có giấy phép của NHNN, vốn tối thiểu 50 tỷ đồng [M-86][M-87][M-88]. Chưa có nguồn nào phân định tiền trả trước cho dịch vụ của chính mạng với thu hộ, chi hộ [M-86][M-88]. PRD giữ các phần cấu trúc sau của research K2:
  - gọi là Tài khoản trả trước, không gọi là ví;
  - không rút, không chuyển cho bên khác; chỉ hoàn khi chấm dứt hợp đồng hoặc khi chuyển sang Hợp đồng đối soát (FR-119, FR-120);
  - mỗi lần nạp có chứng từ nạp tiền (FR-111).

  **Ghi sổ theo mẫu Admitad.** Theo quyết định của anh ngày 2026-11-26, nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng. Hoa hồng sale là khoản thu của Nhà bán trực tiếp để chuyển cho Sale, ghi vào Phải trả Sale, không ghi doanh thu (FR-95, FR-111). Research khuyên mẫu Awin, tức ghi doanh thu trên tổng tiền rồi tự chi cho Sale theo hợp đồng riêng, vì mẫu Admitad gần với định nghĩa "thu hộ, chi hộ" [M-87]. Rủi ro này áp cho cả Tài khoản trả trước lẫn Hợp đồng đối soát.

  **Công tắc Tài khoản trả trước bật từ ngày ra mắt**, theo quyết định của anh ngày 2026-11-26. Ý kiến pháp lý bằng văn bản không còn là điều kiện để bật, mà là điều kiện để giữ công tắc bật (§9.3 ĐK-12). Có ý kiến bất lợi thì Owner tắt công tắc, và Nhà bán trực tiếp đang dùng chuyển sang Hợp đồng đối soát theo FR-119.

  Bật trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro giấy phép cao nhất trong các phương án đã cân nhắc (addendum §G.2). **Anh chấp nhận rủi ro này** (R-26).
""" + d.t[j:]

# ---------- §7 Dữ liệu cá nhân (A39, B4) ----------
d.rep(
    "  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`;\n",
    "  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`. Theo quyết định ở addendum §G.2, hồ sơ đánh giá tác động không phải Điều kiện ra mắt; anh chấp nhận rủi ro (R-33, §13 Q41);\n",
)
d.rep(
    "  - dữ liệu của Sale (Hồ sơ Sale, Tài khoản nhận tiền của Sale, kênh bán hàng) có mục đích đồng ý riêng (FR-100). Tài khoản nhận tiền của Sale được coi là dữ liệu nhạy cảm theo hướng thận trọng [M-104].",
    "  - dữ liệu của Sale (Hồ sơ Sale, Tài khoản nhận tiền của Sale, Số định danh của Sale, kênh bán hàng) có mục đích đồng ý riêng (FR-100). Tài khoản nhận tiền và Số định danh của Sale (số CCCD hoặc mã số thuế) được coi là dữ liệu nhạy cảm theo hướng thận trọng [M-104]: mã hóa khi lưu, che khi hiển thị (NFR-5).",
)
d.rep(
    "Khi bật eKYC Sale, ảnh CCCD cũng là dữ liệu nhạy cảm, và hồ sơ đánh giá tác động phải cập nhật (§13 Q41).\n",
    "Khi bật eKYC Sale, ảnh CCCD cũng là dữ liệu nhạy cảm, và hồ sơ đánh giá tác động phải cập nhật (§13 Q41).\n"
    "  - dữ liệu người mua của Nhà bán trực tiếp: plugin chỉ đọc và lưu các trường ở addendum §K.1. Nền tảng không lưu họ tên, số điện thoại, địa chỉ của người mua. Mã băm số điện thoại người mua dùng khóa bí mật, nên không đảo ngược được (FR-103, FR-104). Điều khoản Nhà bán trực tiếp có điều khoản xử lý dữ liệu (FR-115).\n",
)

# ---------- §7 Thuế (B2, B4) ----------
d.rep(
    "Sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn; dưới ngưỡng thì dùng bảng kê và chứng từ thanh toán [M-92].\n",
    "Sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn; dưới ngưỡng thì dùng bảng kê và chứng từ thanh toán [M-92]. Bảng kê cần số định danh của người nhận. Vì vậy nền tảng thu Số định danh của Sale (số CCCD hoặc mã số thuế) trước Yêu cầu chi trả đầu tiên, theo quyết định của anh ngày 2026-11-26. Đây chỉ là khai số, không phải eKYC; ngưỡng năm tính theo người (FR-96, FR-100).\n",
)
d.rep(
    "cảnh báo khi một Sale vượt 1 tỷ đồng/năm (FR-96), và xuất được dữ liệu phục vụ thuế (FR-74). Chưa rõ nền tảng xuất hóa đơn GTGT cho Nhà bán trực tiếp trên tổng tiền hay chỉ trên Phí (§13 Q31).\n",
    "cảnh báo khi một người vượt 1 tỷ đồng/năm, tính theo Số định danh của Sale (FR-96), và xuất được dữ liệu phục vụ thuế (FR-74). Hóa đơn GTGT cho Nhà bán trực tiếp chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale (FR-111, quyết định của anh ngày 2026-11-26). Kế toán còn phải xác nhận cách hạch toán và thời điểm xuất (§13 Q31).\n",
)

# ---------- §9.3 (B1, B2, A19, A25) ----------
d.rep(
    "| ĐK-4 | Tính chất pháp lý và thuế của khoản chi hoàn tiền (§13 Q2), hình thức pháp lý của Chủ hệ thống (§13 Q3) | Chi tiền thật | Chủ hệ thống, với luật sư và kế toán | Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; công tắc Yêu cầu chi trả tắt, nên không tạo Yêu cầu chi trả ở thời điểm chốt và Số dư khả dụng cộng dồn (FR-28, FR-91) |",
    "| ĐK-4 | Tính chất pháp lý và thuế của khoản chi hoàn tiền (§13 Q2), hình thức pháp lý của Chủ hệ thống (§13 Q3) | Chi tiền thật; Mạng trực tiếp thu tiền thật: nhận tiền nạp, ký Hợp đồng đối soát, xuất hóa đơn (FR-109 đến FR-111) | Chủ hệ thống, với luật sư và kế toán | Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; công tắc Yêu cầu chi trả tắt, nên không tạo Yêu cầu chi trả ở thời điểm chốt và Số dư khả dụng cộng dồn (FR-28, FR-91). Nhà bán trực tiếp giữ ở *Thử nghiệm nội bộ*; không nhận khoản nạp, không lập hóa đơn |",
)
d.rep(
    "| Mọi Nhà bán giữ ở Thử nghiệm nội bộ; chỉ Thành viên được chỉ định thấy (FR-88) |",
    "| Mọi Nhà bán giữ ở Thử nghiệm nội bộ; chỉ Thành viên được chỉ định thấy (FR-88). Sale được chỉ định thấy Nhà bán trực tiếp ở *Thử nghiệm nội bộ* trong Cổng Sale |",
)
replace_line(
    "| ĐK-12 |",
    "| ĐK-12 | Ý kiến pháp lý bằng văn bản rằng Tài khoản trả trước, với cách ghi sổ kiểu Admitad (FR-111), không phải ví điện tử hay dịch vụ thu hộ, chi hộ theo NĐ 52/2024 (§13 Q30). Đây là điều kiện để **giữ** công tắc bật, không phải điều kiện để bật | Tài khoản trả trước (FR-109) | Chủ hệ thống, với luật sư ngân hàng | Công tắc Tài khoản trả trước vẫn bật từ ngày ra mắt khi chưa có ý kiến; anh chấp nhận rủi ro (R-26). Có ý kiến bất lợi thì Owner tắt công tắc, và Nhà bán trực tiếp đang dùng chuyển sang Hợp đồng đối soát (FR-91, FR-119). Ý kiến bất lợi cho cả cách ghi sổ thì xem phương án dự phòng ở R-26 |",
)
replace_line(
    "| ĐK-13 |",
    "| ĐK-13 | Trả lời công văn của cơ quan thuế: mạng affiliate có phải khấu trừ thay cho Sale không; và xác nhận của kế toán về cách xuất hóa đơn GTGT chỉ trên Doanh thu của nền tảng, gồm thời điểm xuất với tiền nạp trước (§13 Q29, Q31) | Mẫu khấu trừ thay của Chính sách thuế (FR-96); thời điểm xuất hóa đơn GTGT (FR-111) | Kế toán | Chính sách thuế chạy mặc định không khấu trừ, chỉ lưu bảng kê và chứng từ; mẫu khấu trừ thay ở trạng thái tắt, Owner chỉ bật khi kế toán yêu cầu và ghi lý do. Hóa đơn GTGT xuất trên Doanh thu của nền tảng theo bảng kê tháng `[ASSUMPTION]` (FR-111) |",
)
d.rep(
    "ĐK-2 (văn bản cho phép cashback) đã bỏ theo quyết định của anh ngày 2026-11-18: Quyền hoàn tiền mặc định *Cho phép* (FR-85). Các số ĐK khác giữ nguyên.\n",
    "ĐK-2 (văn bản cho phép cashback) đã bỏ theo quyết định của anh ngày 2026-11-18: Quyền hoàn tiền mặc định *Cho phép* (FR-85). Các số ĐK khác giữ nguyên.\n"
    "\n"
    "ĐK-12 là ngoại lệ của quy tắc \"chưa đạt thì tắt\": theo quyết định của anh ngày 2026-11-26, Tài khoản trả trước ra mắt ở trạng thái bật khi ĐK-12 chưa đạt. ĐK-12 là điều kiện để giữ công tắc bật; ý kiến bất lợi thì công tắc tắt (R-26). ĐK-4 vẫn chặn việc thu tiền thật của Mạng trực tiếp cho tới khi có kết luận về hình thức pháp lý của Chủ hệ thống.\n",
)

# ---------- §10 Rủi ro ----------
replace_line(
    "| R-10 |",
    "| R-10 | Phạm vi lớn ngay từ đầu, kéo dài thời gian ra mắt. Trụ cột 5 (§5.19) thêm 23 FR, Cổng Nhà bán, Cổng Sale, plugin bốn nền tảng web và hai hình thức thu tiền | Cao | Thứ tự phụ thuộc ở §9.1; Điều kiện ra mắt theo phạm vi (§9.3); Công tắc tính năng (FR-91). Các phần của Trụ cột 5 chưa đạt điều kiện ra mắt ở trạng thái tắt (ĐK-13 đến ĐK-15); riêng Tài khoản trả trước bật từ ngày ra mắt (ĐK-12) |",
)
d.rep(
    "Các claim sắp đến hạn: [1], [21], [24], [71], [99] | Trung bình |",
    "Các claim sắp đến hạn: [1], [21], [24], [71], [99]. Research mạng trực tiếp (2026-11-25): 5/15 claim có ngày đã quá hạn kiểm lại, 18 claim không ghi ngày; các claim cũ đang làm căn cứ: [M-106], [M-102], [M-118], [M-50], [M-104] | Trung bình |",
)
d.rep(
    "cảnh báo khi Sale vượt 1 tỷ đồng/năm (§13 Q2, Q29) |",
    "cảnh báo khi một người vượt 1 tỷ đồng/năm, tính theo Số định danh của Sale (FR-96, FR-100); báo cáo \"đã chi chưa khấu trừ\" (FR-74) để biết mức phơi nhiễm (§13 Q2, Q29) |",
)
d.rep(
    "Không phải Điều kiện ra mắt (§9.3). Xem lại ở §13 Q32 |",
    "Không phải Điều kiện ra mắt (§9.3). Thời gian từ khi quyết định bật tới khi bật được phụ thuộc việc tích hợp nhà cung cấp eKYC (§13 Q32). Xem lại ở §13 Q32 |",
)
replace_line(
    "| R-26 |",
    "| R-26 | Tài khoản trả trước, cùng cách ghi sổ kiểu Admitad (Hoa hồng sale là khoản thu để chuyển cho Sale), bị coi là ví điện tử, hoặc dịch vụ hỗ trợ thu hộ, chi hộ phải có giấy phép NHNN theo NĐ 52/2024 [M-86][M-87][M-88]. Chưa có nguồn nào phân định. Research cảnh báo mẫu Admitad gần với thu hộ, chi hộ, nên rủi ro áp cho cả Hợp đồng đối soát. Công tắc Tài khoản trả trước bật từ ngày ra mắt khi chưa có ý kiến pháp lý | Nghiêm trọng | **Anh chấp nhận rủi ro** (quyết định 2026-11-26). Bật trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro giấy phép cao nhất trong các phương án đã cân nhắc (addendum §G.2). Giảm thiểu: không gọi là ví, không rút, không chuyển; chứng từ mỗi lần nạp (FR-109, FR-111); hỏi luật sư với hồ sơ mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn, hoàn số dư khi chấm dứt, và cách ghi sổ ở addendum §K.9 (§9.3 ĐK-12, §13 Q30). Ý kiến bất lợi cho Tài khoản trả trước thì tắt công tắc và chuyển Nhà bán sang Hợp đồng đối soát (FR-119). Ý kiến bất lợi cho cả cách ghi sổ thì phương án tắt công tắc không còn đủ; dự phòng là đổi sang ghi sổ kiểu Awin, hoặc thu qua đơn vị trung gian thanh toán có phép (§9.2) |",
)
d.rep(
    "dashboard Phải thu Nhà bán trực tiếp (FR-73); SM-C7 |",
    "dashboard Phải thu Nhà bán trực tiếp (FR-73); SM-C7; hóa đơn đòi tiền cho phần thiếu của Tài khoản trả trước (FR-109); quy tắc phân bổ tiền nhận (FR-111); tuổi nợ gồm cả phần thiếu của Tài khoản trả trước (FR-74) |",
)
replace_line(
    "| R-28 |",
    "| R-28 | Gian lận của Sale: cookie stuffing, chèn click trước checkout, đơn ảo, tự mua rồi hủy, tự mua mà không hủy làm giảm biên lợi nhuận, đơn giả gửi từ trình duyệt qua Mã nhúng, tiện ích trình duyệt cướp attribution, một người nhiều tài khoản. Chưa có eKYC nên không áp được quy tắc một danh tính một tài khoản. Tiện ích trình duyệt cướp attribution chưa có biện pháp kỹ thuật | Cao | Quy tắc gian lận của Mạng trực tiếp: CTC tối thiểu, đơn trễ, CVR theo kênh, proxy, hoàn tiền theo Sale, tự mua, Mã sale tăng đột biến (FR-116); Đơn tự mua không tính Hoa hồng sale, tính như Thành viên mua qua app (FR-112); đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận, quá 90 ngày thì tự hủy, và bị giới hạn tần suất theo `click_id` và IP (FR-105, FR-108); chống trùng số điện thoại, Tài khoản nhận tiền và Số định danh (FR-70); Thời hạn khóa đơn dài hơn thời hạn trả hàng (FR-108); Nhà bán hủy được đơn trước khi khóa (FR-106); chỉ chi khi đã nhận tiền (FR-113); Điều khoản Sale, gồm khai báo tiện ích trình duyệt (FR-100) |",
)
d.rep(
    "Cổng Sale hiện rõ *Chờ nhãn hàng thanh toán* và ngày dự kiến được chi (FR-113); SM-15 |\n",
    "Cổng Sale hiện rõ *Chờ nhãn hàng thanh toán* và ngày dự kiến được chi (FR-113); SM-15 |\n"
    "| R-32 | Nhà bán trực tiếp khai thiếu hoặc khai sai đơn để giảm tiền phải trả: khai `channel` là mạng khác, đổi `event_time` ra ngoài cookie window, gắn `commission_group` thấp, hủy với lý do trả hàng, không gửi postback | Cao | Quy tắc phía Nhà bán ở FR-116; Thời điểm đặt đơn xét cookie window bị giới hạn theo thời điểm nhận postback (FR-102); Ngành hàng lấy từ ánh xạ mã Sản phẩm, không từ `commission_group` (FR-103); cảnh báo có click mà không có postback (FR-104); theo dõi tỉ lệ hủy (FR-106); Điều khoản Nhà bán trực tiếp (FR-115); Sale khiếu nại đơn bị hủy sai (FR-67, FR-106) |\n"
    "| R-33 | Chưa lập hồ sơ đánh giá tác động xử lý dữ liệu cá nhân trước khi mở Cổng Sale công khai, trong khi nền tảng xử lý Tài khoản nhận tiền và Số định danh của Sale. Nền tảng có thể bị xử phạt theo NĐ 330 [M-105] | Trung bình | Anh chấp nhận rủi ro: hồ sơ đánh giá tác động không phải Điều kiện ra mắt (addendum §G.2). Giảm thiểu: mã hóa và che dữ liệu nhạy cảm (NFR-5); ghi nhật ký mỗi lần xem (FR-75); không lưu dữ liệu cá nhân người mua (FR-104). Xem lại ở §13 Q41 |\n",
)

# ---------- §11 (A18, A38, A42) ----------
d.rep(
    "- **SM-1: Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên.** Mục tiêu",
    "- **SM-1: Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên.** Chỉ đếm Đơn ghi nhận có Sub_id loại Thành viên. Mục tiêu",
)
d.rep(
    "- **SM-2: Doanh thu giữ lại ròng.** Định nghĩa: Hoa hồng đã duyệt − phần chia cho Thành viên − Thưởng giới thiệu và khuyến mại. Mục tiêu: dương và vượt chi phí vận hành từ tháng thứ 6. Đo FR-24, FR-31 đến FR-33.\n",
    "- **SM-2: Doanh thu giữ lại ròng.** Định nghĩa: tổng \"Chủ hệ thống giữ lại\" của mọi Đơn ghi nhận Đã duyệt. Với kênh affiliate: Hoa hồng thực tế − Hoàn tiền đơn − Thưởng giới thiệu − Thưởng khuyến mại. Với Mạng trực tiếp: theo công thức của FR-95, tức trừ cả Hoa hồng sale. SM-13 là phần của Mạng trực tiếp. Mục tiêu: dương và vượt chi phí vận hành từ tháng thứ 6. Đo FR-24, FR-31 đến FR-33, FR-95.\n",
)
d.rep(
    "dán link, Deal, so sánh giá, gợi ý Nhà bán khác, Sản phẩm nổi bật, Bài đăng.",
    "dán link, Deal, so sánh giá, gợi ý Nhà bán khác, Sản phẩm nổi bật, Bài đăng, Sản phẩm của Nhà bán trực tiếp.",
)
d.rep(
    "Trung vị số ngày từ khi đơn bị khóa tới khi Hoa hồng sale của đơn sang Đã chuyển. Mục tiêu ≤ 35 ngày `[ASSUMPTION]`. Đo FR-108, FR-113.\n",
    "Trung vị số ngày từ khi đơn bị khóa tới khi Hoa hồng sale của đơn sang Đã chuyển. Theo dõi riêng cho Tài khoản trả trước và Hợp đồng đối soát. Mục tiêu ≤ 35 ngày cho Tài khoản trả trước `[ASSUMPTION]`; mục tiêu cho Hợp đồng đối soát đặt sau tháng đầu vận hành. Đo FR-108, FR-113.\n",
)
d.rep(
    "Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-100, FR-112.\n",
    "Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-100, FR-112.\n"
    "- **SM-17: Tỉ lệ đơn của Thành viên ở Mạng trực tiếp.** Tỉ lệ Đơn ghi nhận có Sub_id loại Thành viên trên tổng Đơn ghi nhận của Mạng trực tiếp. Chỉ số này cho biết Thành viên có mua ở Nhà bán trực tiếp hay không. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-112, FR-114.\n",
)

d.save()
print("s4 ok")
