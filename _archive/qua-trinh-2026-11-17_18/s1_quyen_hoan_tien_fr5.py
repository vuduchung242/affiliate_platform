from edlib import Doc

d = Doc("prd.md")

# §3 Quyền hoàn tiền
d.rep(
    "- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép*, *Cấm* hoặc *Chưa rõ*, kèm bằng chứng. Chỉ *Cho phép* mới bật hoàn tiền.",
    "- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép* hoặc *Cấm*, kèm bằng chứng nếu có. Chương trình mới tạo mặc định *Cho phép*: đăng ký được làm affiliate của Chương trình là bật được hoàn tiền, không cần văn bản cho phép cashback. Admin vận hành đặt *Cấm* khi điều khoản của Chương trình cấm rõ. Chỉ *Cho phép* mới bật hoàn tiền (FR-85).",
)

# §4.2 ma trận: Quản lý Chương trình loại trừ Quyền hoàn tiền; thêm dòng Quyền hoàn tiền
d.rep(
    "| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng (FR-80, FR-84, FR-85; trừ các trường là thay đổi cấu hình tài chính) | ✔ | ✔ | ✔ | | | | | | |\n",
    "| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng (FR-80, FR-84, FR-85; trừ Quyền hoàn tiền và các trường là thay đổi cấu hình tài chính) | ✔ | ✔ | ✔ | | | | | | |\n"
    "| Đặt Quyền hoàn tiền của Chương trình sang *Cấm* hoặc trở lại *Cho phép* (FR-85) | ✔ | | ✔ | | | | | | |\n",
)
d.rep(
    "| Đề xuất thay đổi cấu hình tài chính (§4.2) | | | ◐ ánh xạ trạng thái, Quyền hoàn tiền | |",
    "| Đề xuất thay đổi cấu hình tài chính (§4.2) | | | ◐ ánh xạ trạng thái | |",
)
d.rep(
    "Tỉ giá quy đổi, quy tắc thuế (FR-89), Quyền hoàn tiền (FR-85), ngưỡng chi trả (FR-28),",
    "Tỉ giá quy đổi, quy tắc thuế (FR-89), ngưỡng chi trả (FR-28),",
)

# FR-5
d.rep(
    "- Việc bỏ tham số tracking của bên thứ ba có sẵn trong Link gốc là cấu hình theo Chương trình, mặc định tắt cho tới khi có văn bản xác nhận của kênh affiliate (§13 Q1). Khi cấu hình tắt mà Link gốc có tham số tracking của bên thứ ba, hệ thống không sinh Link hoàn tiền từ link đó và hướng người dùng lấy link sản phẩm không có tham số `[ASSUMPTION]`.",
    "- Link gốc có sẵn tham số tracking của bên thứ ba (ví dụ link affiliate của một KOC): hệ thống bỏ các tham số đó rồi sinh Link hoàn tiền như với link thường. Việc bỏ tham số là cấu hình theo Chương trình, mặc định bật (quyết định của anh ngày 2026-11-18). Admin vận hành tắt được cho từng Chương trình (FR-85).\n"
    "- Khi cấu hình tắt mà Link gốc có tham số tracking của bên thứ ba, hệ thống không sinh Link hoàn tiền từ link đó và hướng người dùng lấy link sản phẩm không có tham số `[ASSUMPTION]`. Rủi ro kênh coi việc bỏ tham số là chiếm link ghi ở §13 Q1 và R-1.",
)

# FR-7
d.rep(
    "- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến (FR-85).",
    "- Chương trình có Quyền hoàn tiền *Cấm* thì không hiện Hoàn tiền dự kiến (FR-85).",
)

# FR-85 thuộc tính
d.rep(
    "- **Quyền hoàn tiền:** Cho phép, Cấm hoặc Chưa rõ, kèm bằng chứng (đoạn điều khoản, cờ \"promotion method\" hoặc \"traffic type\" của mạng, email xác nhận), ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền này đặt theo từng offer, không theo cả mạng [D-6][D-9]. Quyền hoàn tiền có lịch sử với thời điểm hiệu lực.",
    "- **Quyền hoàn tiền:** *Cho phép* (mặc định khi Chương trình được tạo) hoặc *Cấm*. Bằng chứng là tùy chọn: đoạn điều khoản, cờ \"promotion method\" hoặc \"traffic type\" của mạng, email xác nhận, kèm ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền làm cashback đặt theo từng offer, không theo cả mạng [D-6][D-9]; Admin vận hành đặt *Cấm* khi điều khoản của Chương trình hoặc offer cấm rõ. Quyền hoàn tiền có lịch sử với thời điểm hiệu lực.",
)
d.rep(
    "- cấu hình bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5), mặc định tắt;",
    "- cấu hình bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5), mặc định bật;",
)

# FR-85 hệ quả
d.rep(
    "- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền.\n"
    "- Chương trình chưa có Quyền hoàn tiền *Cho phép* chỉ mở được ở dạng không hoàn tiền khi đạt hai điều kiện: có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, nội dung, so sánh giá) được kênh cho phép, và Quyền hoàn tiền không phải *Cấm*. Khi đó Nhà bán hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn \"chưa có hoàn tiền\" `[ASSUMPTION]`.\n",
    "- Chương trình mới tạo có Quyền hoàn tiền *Cho phép*. Đăng ký được làm affiliate của Chương trình là đủ để bật hoàn tiền: không cần văn bản cho phép cashback, không cần bằng chứng và không cần Owner duyệt (quyết định của anh ngày 2026-11-18). Rủi ro bị thu hồi Hoa hồng ghi ở R-1.\n"
    "- Chương trình có Quyền hoàn tiền *Cấm* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền.\n"
    "- Chương trình có Quyền hoàn tiền *Cấm* chỉ mở được ở dạng không hoàn tiền khi có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, nội dung, so sánh giá) được kênh cho phép. Khi đó Nhà bán hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn \"chưa có hoàn tiền\" `[ASSUMPTION]`.\n",
)
d.rep(
    "- Chuyển Quyền hoàn tiền sang *Cho phép* cần đính kèm bằng chứng và cần Owner duyệt. Thay đổi được ghi vào Nhật ký kiểm toán.\n",
    "- Admin vận hành hoặc Owner đổi Quyền hoàn tiền sang *Cấm* hoặc trở lại *Cho phép*. Bằng chứng là tùy chọn. Trở lại *Cho phép* không cần Owner duyệt. Mọi lần đổi, theo chiều nào, đều được ghi vào Nhật ký kiểm toán.\n",
)
d.rep(
    "- Bằng chứng cũ hơn 180 ngày được gắn nhãn \"cần kiểm tra lại\" `[ASSUMPTION]`.",
    "- Bằng chứng đã đính kèm mà cũ hơn 180 ngày được gắn nhãn \"cần kiểm tra lại\" `[ASSUMPTION]`.",
)
d.rep(
    "- Các trường Quyền hoàn tiền, Trần hoa hồng, nguồn tỉ giá, thời hạn thu hồi và bảng ánh xạ trạng thái là thay đổi cấu hình tài chính (§4.2).",
    "- Các trường Trần hoa hồng, nguồn tỉ giá, thời hạn thu hồi và bảng ánh xạ trạng thái là thay đổi cấu hình tài chính (§4.2). Quyền hoàn tiền không phải thay đổi cấu hình tài chính; quyền đổi nó ghi ở ma trận §4.2.",
)

# FR-88 checklist
d.rep(
    "3. Quyền hoàn tiền và văn bản cho phép cashback. *Chương trình.*",
    "3. Quyền hoàn tiền: mặc định *Cho phép*; rà điều khoản và đặt *Cấm* nếu điều khoản cấm rõ (FR-85). *Chương trình.*",
)
d.rep(
    "- Chương trình chưa có quyền truy cập API (mục 2) thì không mở. Chương trình chưa có văn bản cho phép cashback (mục 3) thì hoàn tiền của Chương trình tắt; Chương trình chỉ mở được ở dạng không hoàn tiền khi đạt điều kiện ở FR-85 (§9.3).",
    "- Chương trình chưa có quyền truy cập API (mục 2) thì không mở (§9.3 ĐK-1). Mục 3 không đòi văn bản cho phép cashback: đăng ký được làm affiliate của Chương trình là đạt. Chương trình có Quyền hoàn tiền *Cấm* thì hoàn tiền tắt, và Chương trình chỉ mở được ở dạng không hoàn tiền khi đạt điều kiện ở FR-85.",
)

# FR-75
d.rep(
    "- đổi Tỉ giá quy đổi, bảng ánh xạ trạng thái, quy tắc hoa hồng, Quyền hoàn tiền và các thay đổi cấu hình tài chính khác;",
    "- đổi Quyền hoàn tiền;\n- đổi Tỉ giá quy đổi, bảng ánh xạ trạng thái, quy tắc hoa hồng và các thay đổi cấu hình tài chính khác;",
)

# §7
d.rep(
    "  - Lazada yêu cầu cashback phải được duyệt rõ ràng [16]. Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].",
    "  - Lazada yêu cầu cashback phải được duyệt rõ ràng (khoản 50) [16]. Anh chấp nhận rủi ro này: hoàn tiền bật ngay khi được làm affiliate của Chương trình, không chờ văn bản cho phép (R-1). Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].",
)
d.rep(
    "  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình, mặc định *Chưa rõ* (FR-85).",
    "  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình. Theo quyết định của anh (2026-11-18), Quyền hoàn tiền mặc định *Cho phép*, và Admin vận hành đặt *Cấm* khi điều khoản cấm rõ (FR-85).",
)

# §9.1
d.rep(
    "- **Điều kiện tiên quyết theo Chương trình:** quyền truy cập API của tài khoản publisher và văn bản cho phép cashback là điều kiện để mở từng Chương trình (FR-88, §9.3). Khung Lĩnh vực động, luồng lõi và Bộ kết nối chung được xây song song, không chờ các điều kiện này.",
    "- **Điều kiện tiên quyết theo Chương trình:** quyền truy cập API của tài khoản publisher là điều kiện để mở từng Chương trình (FR-88, §9.3 ĐK-1). Hoàn tiền không cần văn bản cho phép cashback; Quyền hoàn tiền mặc định *Cho phép* (FR-85). Khung Lĩnh vực động, luồng lõi và Bộ kết nối chung được xây song song, không chờ điều kiện này.",
)

# §9.3 bỏ ĐK-2
d.rep(
    "| ĐK-2 | Văn bản cho phép cashback của Chương trình (§13 Q1; với Lazada là văn bản duyệt theo Điều 50) | Hoàn tiền của từng Chương trình | Chủ hệ thống | Hoàn tiền của Chương trình tắt. Chương trình chỉ mở ở dạng không hoàn tiền nếu đạt điều kiện ở FR-85 |\n",
    "",
)
d.rep(
    "Không thuộc bảng này:\n",
    "ĐK-2 (văn bản cho phép cashback) đã bỏ theo quyết định của anh ngày 2026-11-18: Quyền hoàn tiền mặc định *Cho phép* (FR-85). Các số ĐK khác giữ nguyên.\n\n"
    "Không thuộc bảng này:\n",
)

# R-1
d.rep(
    "| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, hoặc thu hồi Hoa hồng | Cao | Văn bản cho phép cashback là điều kiện mở hoàn tiền của từng Chương trình (§9.3 ĐK-2, §13 Q1); tắt hoàn tiền theo từng Chương trình qua Quyền hoàn tiền hoặc Chính sách (FR-31, FR-85, §7); xử lý thu hồi (FR-26); Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền (FR-25). Rủi ro không được cấp quyền API Shopee tách thành R-21 |",
    "| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, hoặc thu hồi Hoa hồng. Hoàn tiền bật ngay khi được làm affiliate của Chương trình, không chờ văn bản cho phép (FR-85). Điều khoản Lazada khoản 50 yêu cầu cashback phải được duyệt rõ ràng [16], nên Hoa hồng của Chương trình Lazada có thể bị thu hồi. Bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5) cũng có thể bị kênh coi là chiếm link | Cao | Anh chấp nhận rủi ro này (quyết định 2026-11-18). Giảm thiểu: Admin vận hành đặt Quyền hoàn tiền *Cấm* khi điều khoản cấm rõ, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách (FR-31, FR-85, §7); tắt bỏ tham số tracking theo Chương trình (FR-5); hỏi kênh về cashback mà không chặn mở (§13 Q1); xử lý thu hồi (FR-26); Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền (FR-25). Rủi ro không được cấp quyền API Shopee tách thành R-21 |",
)

# R-15
d.rep(
    "| Quyền hoàn tiền mặc định *Chưa rõ* (FR-85); checklist và người duyệt trước khi mở (FR-88);",
    "| Admin vận hành rà điều khoản và đặt Quyền hoàn tiền *Cấm* khi điều khoản cấm rõ (FR-85); checklist và người duyệt trước khi mở (FR-88);",
)

# §13 Q1
d.rep(
    "*(điều kiện mở từng Chương trình, §9.3 ĐK-1 và ĐK-2; không chặn xây khung và luồng lõi)* Người chịu trách nhiệm: Chủ hệ thống, hỏi Shopee và từng Mạng affiliate. Xem lại khi có tài khoản publisher, và trước khi bật bỏ tham số tracking ở FR-5.",
    "*(quyền API là điều kiện mở từng Chương trình, §9.3 ĐK-1; câu trả lời về cashback không chặn mở, vì Quyền hoàn tiền mặc định *Cho phép* (FR-85); không chặn xây khung và luồng lõi)* Người chịu trách nhiệm: Chủ hệ thống, hỏi Shopee và từng Mạng affiliate. Xem lại khi có tài khoản publisher. Kênh cấm cashback rõ thì Admin vận hành đặt *Cấm*; kênh coi việc bỏ tham số tracking là chiếm link thì Admin vận hành tắt việc bỏ tham số ở Chương trình đó (FR-5).",
)

d.save()
print("s1 ok")
