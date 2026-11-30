from helper import load, save, rep, after, before

t = load("prd.md")

# Index
t = rep(t, "| §5.8 Dịch vụ chính sách | FR-31 đến FR-37 |",
        "| §5.8 Dịch vụ chính sách | FR-31 đến FR-33, FR-94 đến FR-96, FR-34 đến FR-37 |")
t = rep(t, "| §5.17 Chống gian lận | FR-70 đến FR-72 |",
        "| §5.17 Chống gian lận | FR-70 đến FR-72, FR-116 |")
t = after(t, "| §5.18 Báo cáo & Nhật ký kiểm toán | FR-73 đến FR-75 |\n",
          "| §5.19 Mạng affiliate trực tiếp | FR-97 đến FR-115 |\n")

# §5.6
t = rep(t, "- Đơn được quy về Thành viên hoặc Bài đăng qua Sub_id.\n",
        "- Đơn được quy về Thành viên, Bài đăng hoặc Sale qua Sub_id.\n")

# FR-21
t = after(t,
    "- Đơn có số tiền hoàn bằng 0 (ví dụ Hoa hồng thực tế bằng 0) vẫn hiện cho Thành viên kèm lý do, nhưng không sinh Bút toán.\n",
    "- Với Mạng trực tiếp, Sub_id lấy từ `click_id` hoặc Mã sale trong postback. Đơn có Sub_id loại Sale được quy cho Sale (FR-102, FR-112).\n")

# FR-22
t = rep(t,
    "| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận |",
    "| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận; với Mạng trực tiếp, cả quy tắc gian lận của FR-116 |")
t = rep(t,
    "postback chỉ tạo hoặc cập nhật Chờ duyệt (FR-86) |",
    "postback chỉ tạo hoặc cập nhật Chờ duyệt (FR-86). Với Chương trình thuộc Mạng trực tiếp, đơn sang Đã duyệt khi bị khóa (FR-108) |")
t = after(t,
    "- Thời gian duyệt dự kiến hiển thị cho Thành viên tính từ mốc ngày mà Mẫu vòng đời đơn quy định, ví dụ từ ngày trả phòng chứ không từ ngày đặt.\n",
    "- Với Mạng trực tiếp, postback của Nhà bán trực tiếp tạo đơn, hủy đơn hoặc sửa giá trị đơn trước Thời hạn khóa đơn. Sau khi khóa, mọi thay đổi đi qua Giao dịch bù trừ (FR-103, FR-108).\n")

# FR-25
t = after(t,
    "- Đơn ghi nhận tạo từ file đối soát tải lên mang nhãn nguồn. Nhãn này hiện khi Kế toán xác minh Yêu cầu chi trả (FR-29, FR-86).\n",
    "- Với Mạng trực tiếp, Chủ hệ thống đã nhận tiền cho một đơn khi: đơn đã được trừ đủ khỏi Số dư trả trước lúc Đã duyệt (FR-109), hoặc hóa đơn đối soát chứa đơn đã được ghi nhận là thanh toán (FR-110, FR-111). Hệ thống tự đánh dấu; Kế toán không phải đánh dấu tay trong Kỳ đối soát. Chưa đạt thì Bút toán Hoa hồng sale hiện *Chờ nhãn hàng thanh toán* (FR-113).\n")

# §5.7 desc
t = after(t,
    "- Nền tảng không giữ tiền thật và không có chức năng nạp hay chuyển tiền giữa Thành viên.\n",
    "- Sale được chi Hoa hồng sale theo cùng luồng, từ Sổ hoa hồng sale, tới Tài khoản nhận tiền của Hồ sơ Sale (FR-113).\n")
t = rep(t, "Phục vụ UJ-1, UJ-4, UJ-6.\n", "Phục vụ UJ-1, UJ-4, UJ-6, UJ-10.\n")

# FR-28
t = rep(t,
    "từ ngưỡng tối thiểu cấu hình trở lên (mặc định 50.000đ `[ASSUMPTION]`).",
    "từ ngưỡng tối thiểu trở lên. Ngưỡng là quy tắc của Chính sách phí (FR-94); mặc định 50.000đ cho Thành viên `[ASSUMPTION]` và 200.000đ cho Sale `[ASSUMPTION]`.")
t = rep(t,
    "- Mỗi Thành viên có tối đa một Yêu cầu chi trả cho mỗi Kỳ chi trả, và tối đa một Yêu cầu chi trả đang mở.",
    "- Mỗi Sổ hoàn tiền, và mỗi Sổ hoa hồng sale, có tối đa một Yêu cầu chi trả cho mỗi Kỳ chi trả, và tối đa một Yêu cầu chi trả đang mở.")
t = rep(t, "Tác vụ chốt idempotent theo cặp (Thành viên, Kỳ chi trả)", "Tác vụ chốt idempotent theo cặp (Sổ, Kỳ chi trả)")
t = rep(t,
    "- Ngưỡng tối thiểu và lịch Kỳ chi trả là thay đổi cấu hình tài chính (§4.2). Lịch mới chỉ áp từ kỳ chưa tới thời điểm chốt.\n",
    "- Lịch Kỳ chi trả là thay đổi cấu hình tài chính (§4.2). Ngưỡng tối thiểu là quy tắc của Chính sách phí, đổi qua phê duyệt Chính sách (FR-36, FR-94). Lịch hoặc ngưỡng mới chỉ áp từ kỳ chưa tới thời điểm chốt.\n"
    "- Với Sale, Yêu cầu chi trả của Sổ hoa hồng sale chi tới Tài khoản nhận tiền của Hồ sơ Sale, và áp Chính sách thuế theo loại Sale (FR-89, FR-113).\n")

# FR-29 fee bullet
t = rep(t,
    "- Phí chuyển khoản: nếu Thành viên chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện cho Thành viên trên trang Sổ hoàn tiền trước thời điểm chốt (FR-27); nếu Chủ hệ thống chịu, phí được ghi chi phí ở Sổ cái Chủ hệ thống. Mặc định Chủ hệ thống chịu `[ASSUMPTION]` (§13 Q10).",
    "- Phí chuyển khoản là quy tắc của Chính sách phí với sự kiện chi trả (FR-94). Nếu người nhận chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện trên trang Sổ hoàn tiền hoặc Cổng Sale trước thời điểm chốt (FR-27, FR-101); nếu Chủ hệ thống chịu, phí được ghi chi phí ở Sổ cái Chủ hệ thống. Mặc định Chủ hệ thống chịu, tức Phí chuyển khoản 0đ cho Thành viên và Sale `[ASSUMPTION]` (§13 Q10).")

# FR-89 rewrite
start = t.index("#### FR-89: Khấu trừ thuế TNCN khi chi trả\n")
end = t.index("#### FR-90: Đối chiếu chi trả\n")
assert t.count("#### FR-89:") == 1 and start < end
FR89 = """#### FR-89: Thực thi Chính sách thuế khi chi trả

Khi tạo Yêu cầu chi trả, hệ thống áp Chính sách thuế (FR-96) theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, loại Sale trong Hồ sơ Sale với Sổ hoa hồng sale. FR-89 giữ số cũ. Nội dung này thay cho bản "Khấu trừ thuế TNCN khi chi trả" có mặc định 10% cho khoản từ 5 triệu đồng/lần (quyết định của anh ngày 2026-11-26).

**Hệ quả (kiểm thử được):**
- Với Chính sách thuế mặc định, số khấu trừ bằng 0 và số tiền thực chuyển bằng số tiền yêu cầu. Yêu cầu chi trả vẫn lưu phiên bản Chính sách thuế đã áp, và vẫn vào bảng kê chi trả (FR-74).
- Khi có quy tắc khấu trừ khớp, hệ thống tính số khấu trừ theo từng loại thuế và số tiền thực chuyển ngay lúc tạo yêu cầu. Người nhận thấy cả hai con số từ lúc yêu cầu được tạo (FR-27, FR-58).
- Yêu cầu chi trả lưu số khấu trừ theo từng loại thuế và phiên bản Chính sách thuế đã áp. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Khi có khấu trừ, lúc yêu cầu sang Đã chuyển, hệ thống sinh Bút toán Chi trả (số thực chuyển) và một Bút toán Khấu trừ thuế cho mỗi loại thuế. Tổng các Bút toán bằng số tiền yêu cầu.
- Chính sách thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu, yêu cầu bị gỡ khỏi lô, hệ thống tính lại, yêu cầu chuyển sang Cần xác minh lại, và người nhận được báo số mới. Người nhận không phải xác nhận.
- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28). Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận.
- Thuế đã khấu trừ không hoàn lại khi thu hồi. Thu hồi trừ theo số tiền gộp đã ghi.
- FR-74 xuất được bảng kê chi trả và danh sách khấu trừ theo tháng, theo năm và theo Loại người nhận, phục vụ kê khai và quyết toán.

"""
t = t[:start] + FR89 + t[end:]

# §5.8 desc
t = rep(t,
    "- Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách, không viết cứng trong code, gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu.",
    "- Mọi quy tắc quyết định tiền ghi cho Thành viên và Sale, Phí và thuế nằm trong Dịch vụ chính sách, không viết cứng trong code, gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu, Phí (Chính sách phí) và khấu trừ thuế (Chính sách thuế).")
t = rep(t,
    "- Quản lý chính sách soạn, mô phỏng rồi gửi duyệt. Chủ hệ thống phê duyệt.",
    "- Quản lý chính sách soạn, mô phỏng rồi gửi duyệt; Kế toán soạn Chính sách thuế. Chủ hệ thống phê duyệt.")
t = rep(t, "Phục vụ UJ-4, UJ-7.\n", "Phục vụ UJ-4, UJ-7, UJ-9.\n")

# FR-35
t = after(t,
    "- Kết quả mô phỏng được đính vào yêu cầu duyệt để Chủ hệ thống xem.\n",
    "- Với đơn của Mạng trực tiếp và với mọi phiên bản Chính sách phí, mô phỏng hiện đủ bốn con số cho từng đơn và cho tổng: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại (FR-95).\n"
    "- Với Chính sách thuế, mô phỏng chạy trên Yêu cầu chi trả của một Kỳ chi trả đã qua, và hiện số khấu trừ theo Loại người nhận (FR-96).\n")

# FR-65
t = after(t,
    "- Với Bài đăng được đăng tay (TikTok, Story Instagram), hệ thống tạo nhiệm vụ gỡ tay giao cho Admin vận hành, có theo dõi trạng thái tới khi người gỡ nhập xác nhận.\n",
    "- Yêu cầu gỡ áp được cho Link sale, Mã sale, Chiến dịch và Sản phẩm của Nhà bán trực tiếp. Link sale bị gỡ thì Điểm nhận click ngừng chuyển hướng qua link đó, và Sale nhận thông báo kèm lý do (FR-115).\n")

# FR-70
t = after(t,
    "- Đăng ký mới, hoặc khai Tài khoản nhận tiền, trùng danh sách chặn dạng băm (FR-72) thì bị gắn cờ chặn chi.\n",
    "- Áp cho cả Sale: Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với một Sale khác bị gắn cờ chặn chi. Đây là biện pháp thay cho quy tắc \"một eKYC một tài khoản\" của research, vì chưa có eKYC (FR-100, FR-116, R-25).\n")

# FR-73
t = rep(t,
    "- Khiếu nại đang mở;\n- sức khỏe tích hợp.\n",
    "- Khiếu nại đang mở;\n- sức khỏe tích hợp;\n"
    "- Mạng trực tiếp: lượt click, Đơn ghi nhận, Tổng Nhà bán trả, Phí, Hoa hồng sale theo trạng thái (gồm *Chờ nhãn hàng thanh toán*), Số dư trả trước, Phải thu Nhà bán trực tiếp, số Chiến dịch đang tự dừng, và kết quả Kiểm tra tích hợp theo Nhà bán trực tiếp (FR-107).\n")

# FR-74
t = rep(t,
    "- tổn thất: chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả.\n",
    "- tổn thất: chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả, nợ không thu được của Nhà bán trực tiếp;\n"
    "- báo cáo Mạng trực tiếp theo Nhà bán trực tiếp và theo tháng: Hoa hồng gốc, Phí theo loại, Tổng Nhà bán trả, Hoa hồng sale, tiền ghi cho Thành viên, phần Chủ hệ thống giữ lại;\n"
    "- Số dư trả trước và Phải thu Nhà bán trực tiếp theo tuổi nợ (FR-109, FR-110);\n"
    "- danh sách hóa đơn đã xuất cho Nhà bán trực tiếp (FR-111).\n")
t = rep(t,
    "- Báo cáo khấu trừ thuế theo tháng và theo năm khi FR-89 đang bật: Thành viên, số tiền chi, số đã khấu trừ, ngày chi.",
    "- Bảng kê chi trả và khấu trừ thuế theo tháng, theo năm và theo Loại người nhận (FR-89, FR-96): người nhận, Loại người nhận, số tiền chi, số đã khấu trừ (có thể bằng 0), ngày chi, mã giao dịch. Bảng kê có cả khi Chính sách thuế đang ở mặc định không khấu trừ.")

# FR-75
t = before(t,
    "- bật hoặc tắt Công tắc tính năng và chế độ đội nhỏ; Dừng khẩn cấp hoặc Hủy lịch một phiên bản Chính sách.\n",
    "- Mạng trực tiếp: sàng lọc, mở, khóa Nhà bán trực tiếp; đổi Chiến dịch và quy tắc hoa hồng; xoay khóa postback; chạy Kiểm tra tích hợp; xác nhận, hủy, sửa đơn trong Cổng Nhà bán; Giao dịch bù trừ; khớp tay khoản nạp và thanh toán; đổi Hạn mức công nợ; hoàn Số dư trả trước; duyệt, khóa Hồ sơ Sale; bật, tắt cờ \"Cho Sale lấy link\"; xuất thông tin cho cơ quan quản lý TMĐT;\n")

# §5.16 desc and boundary table
t = after(t,
    "Thứ tự mở Lĩnh vực là quyết định vận hành, không cố định trong PRD.\n",
    "- Mạng trực tiếp (§5.19) dùng chính khung này: mỗi Nhà bán trực tiếp là một Nhà bán, có một Chương trình thuộc Mạng trực tiếp, nối qua Bộ kết nối Mạng trực tiếp.\n")
t = after(t,
    "| Thêm Nhà bán hoặc Mạng affiliate chỉ có API riêng | | ✔ một Bộ kết nối mới; luồng lõi không đổi |\n",
    "| Thêm Nhà bán trực tiếp dùng Postback S2S, plugin đã có, Mã nhúng JavaScript hoặc tải file | ✔ (Bộ kết nối Mạng trực tiếp) | |\n"
    "| Plugin cho một nền tảng web mới | | ✔ một Bộ kết nối Mạng trực tiếp mới; luồng lõi không đổi |\n")

# FR-85
t = rep(t,
    "- Năng lực (FR-81).\n\n**Hệ quả (kiểm thử được):**\n- Chương trình mới tạo có Quyền hoàn tiền *Cho phép*.",
    "- Năng lực (FR-81);\n- cờ **\"Cho Sale lấy link\"**, mặc định tắt (xem hệ quả).\n\n**Hệ quả (kiểm thử được):**\n- Chương trình mới tạo có Quyền hoàn tiền *Cho phép*.")
t = after(t,
    "Quyền hoàn tiền không phải thay đổi cấu hình tài chính; quyền đổi nó ghi ở ma trận §4.2.\n",
    "- Cờ \"Cho Sale lấy link\" mặc định tắt cho mọi Chương trình không thuộc Mạng trực tiếp. Chỉ Owner bật được, và phải đính kèm một trong các căn cứ: tư cách MCN của Shopee, tư cách TAP của TikTok Shop, văn bản chấp thuận Bên Liên Kết Thứ Cấp của Lazada, hoặc ghi chú \"Owner chấp nhận rủi ro\" (§9.3 ĐK-14). Mỗi lần bật, tắt được ghi Nhật ký kiểm toán.\n"
    "- Khi cờ bật, Sale lấy được Link sale cho Sản phẩm của Chương trình đó (FR-101). Owner phải khai quy tắc phí phía Sale cho Chương trình trước khi bật; chưa có quy tắc thì không bật được `[ASSUMPTION]`.\n"
    "- Chương trình khai được \"kênh trả thẳng cho Sale\", ví dụ khi đi qua MCN mà Shopee tự trả cho đơn vị thứ cấp [M-110]. Khi đó nền tảng chỉ cấp Link sale và báo cáo, không ghi Hoa hồng sale `[ASSUMPTION]`.\n"
    "- Link sàn phát lại từ tài khoản của Chủ hệ thống có thể làm kênh thu hồi Hoa hồng hoặc khóa tài khoản, và việc đó ảnh hưởng cả app hoàn tiền [M-106][M-110] (R-29).\n"
    "- Chương trình thuộc Mạng trực tiếp luôn cho Sale lấy link; cờ không áp dụng.\n")

# FR-86
t = rep(t,
    "Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Có ba loại:\n",
    "Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Có ba loại cho kênh affiliate bên ngoài, và một nhóm bốn loại cho Mạng trực tiếp:\n")
t = after(t,
    "đọc datafeed Sản phẩm CSV hoặc XML theo bảng ánh xạ sang lược đồ thuộc tính của Lĩnh vực.\n",
    "- **Bộ kết nối Mạng trực tiếp:** cho Chương trình thuộc Mạng trực tiếp (§5.19). Có bốn loại, mỗi loại là một cách ghi nhận đơn: (1) **Postback S2S**, là nền (FR-103); (2) **plugin nền tảng web**, mỗi nền tảng một Bộ kết nối (FR-104); (3) **Mã nhúng JavaScript** cho web nhỏ (FR-105); (4) **xác nhận trong Cổng Nhà bán hoặc tải file**, làm dự phòng (FR-106). Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu, và luôn có loại (4).\n")
t = rep(t,
    "- Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo: chữ ký, token bí mật, hoặc danh sách IP cho phép (addendum §J). Postback không xác thực bị từ chối và ghi log.",
    "- Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo: chữ ký, token bí mật, hoặc danh sách IP cho phép (addendum §J). Postback không xác thực bị từ chối và ghi log. Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc, chữ ký HMAC là khuyến nghị, danh sách IP cho phép là tùy chọn (FR-103, addendum §K).")
t = after(t,
    "Đơn ghi nhận tạo từ file mang nhãn nguồn, và nhãn này hiện khi xác minh chi trả (FR-29).\n",
    "- Bộ kết nối Mạng trực tiếp phải đạt Kiểm tra tích hợp với từng Nhà bán trực tiếp trước khi Chương trình của Nhà bán đó mở (FR-107). Bộ kiểm thử hợp đồng của plugin chạy lại khi nền tảng web đổi API (R-30).\n")

# FR-88
t = after(t,
    "- Chuyển sang *Đang mở*, kể cả từ *Tạm dừng*, cần Owner duyệt. Mọi lần chuyển trạng thái được ghi vào Nhật ký kiểm toán, kèm bằng chứng của checklist.\n",
    "- Với Nhà bán trực tiếp: mục 1 gồm sàng lọc theo FR-97; mục 9 là Kiểm tra tích hợp đạt cho Bộ kết nối Mạng trực tiếp đang dùng (FR-107).\n")

# FR-91
t = rep(t,
    "Danh sách tối thiểu: Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép Nhóm sản phẩm tương đương, Deal, Lịch sử giá, Kho Voucher, Sản phẩm nổi bật.",
    "Danh sách tối thiểu: Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép Nhóm sản phẩm tương đương, Deal, Lịch sử giá, Kho Voucher, Sản phẩm nổi bật, Mạng trực tiếp, Tài khoản trả trước (FR-109), Mã nhúng JavaScript (FR-105), eKYC Sale (FR-100, mặc định tắt).")
t = after(t,
    "- Công tắc là cơ chế để một phần chưa đạt Điều kiện ra mắt được ra mắt ở trạng thái tắt (§9.3).\n",
    "- Khi công tắc Tài khoản trả trước tắt, hệ thống không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng Tài khoản trả trước được chuyển sang Hợp đồng đối soát theo FR-109.\n"
    "- Bật hoặc tắt công tắc Tài khoản trả trước và eKYC Sale chỉ Owner làm được (§4.2).\n")

save("prd.md", t)
print("s2 ok")
