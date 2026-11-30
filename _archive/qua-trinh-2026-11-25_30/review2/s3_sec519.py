# s3: §5.19 Mạng affiliate trực tiếp
from edlib import Doc

d = Doc("prd.md")


def replace_block(start, end, new):
    """Thay khối từ dòng tiêu đề `start` tới ngay trước `end`."""
    assert d.t.count(start) == 1, start
    assert d.t.count(end) == 1, end
    i = d.t.index(start)
    j = d.t.index(end)
    assert i < j
    d.t = d.t[:i] + new + d.t[j:]


# ---------- Mô tả §5.19 (A12, A40, B1, B2) ----------
d.rep(
    "- Sản phẩm của Nhà bán trực tiếp cũng hiện trong app cho Thành viên. Thành viên tự mua qua Link hoàn tiền thì Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT.\n",
    "- Sản phẩm của Nhà bán trực tiếp cũng hiện trong app cho Thành viên. Thành viên tự mua qua Link hoàn tiền thì Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT.\n"
    "- Tham gia Mạng trực tiếp là chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher. Giới hạn nguồn traffic của Chiến dịch (FR-99) chỉ áp cho Sale (FR-115).\n",
)
d.rep(
    "Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm `[ASSUMPTION]`.\n- **Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp** cho đơn đó.\n",
    "Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm, trừ thời gian *Đang chuyển* (FR-119) `[ASSUMPTION]`. Công tắc Tài khoản trả trước bật từ ngày ra mắt (FR-91, FR-109).\n"
    "- **Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp** cho đơn đó.\n"
    "- Nền tảng ghi sổ theo mẫu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng; Hoa hồng sale là khoản thu để chuyển cho Sale (FR-95, FR-111). Anh chấp nhận rủi ro giấy phép đi kèm (§7, R-26).\n",
)
d.rep("Phục vụ UJ-9, UJ-10.\n", "Phục vụ UJ-9, UJ-10, UJ-11.\n")

# ---------- FR-97 (A47, B1, A12, A26) ----------
d.rep(
    "có hình thức thu tiền đang hiệu lực (Tài khoản trả trước có số dư, hoặc Hợp đồng đối soát đã ký);",
    "có hình thức thu tiền đang hiệu lực (Tài khoản trả trước đã được chọn, hoặc Hợp đồng đối soát đã ký);",
)
d.rep(
    "- Nhà bán không đạt sàng lọc nhận lý do. Nhà bán đã mở mà sau đó vi phạm thì Chương trình chuyển sang *Tạm dừng* và chịu các hệ quả ở FR-92.\n",
    "- Nhà bán không đạt sàng lọc nhận lý do. Nhà bán đã mở mà sau đó vi phạm thì Chương trình chuyển sang *Tạm dừng* và chịu các hệ quả ở FR-92.\n"
    "- Nhà bán chỉ nạp được tiền sau khi Owner duyệt mở. Chiến dịch chỉ *Đang chạy* khi Số dư trả trước đủ tạm giữ cho đơn (FR-99, FR-109).\n"
    "- Lựa chọn Tài khoản trả trước chỉ hiện khi công tắc Tài khoản trả trước đang bật (FR-91). Công tắc này bật từ ngày ra mắt.\n"
    "- Đổi hình thức thu tiền theo FR-119. Chấm dứt hợp đồng theo FR-120.\n",
)

# ---------- FR-98 (A11, A13, A44) ----------
d.rep(
    "Chiến dịch; Sale tham gia và Mã sale; danh sách đơn; Tài khoản trả trước hoặc Hợp đồng đối soát; hóa đơn; báo cáo.\n",
    "Chiến dịch; Sale tham gia và Mã sale; danh sách đơn; Tài khoản trả trước hoặc Hợp đồng đối soát; chứng từ và hóa đơn; báo cáo; Khiếu nại (FR-66).\n",
)
d.rep(
    "và tên hiển thị của Sale hoặc ghi \"người mua qua app hoàn tiền\". Cổng không hiện dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng.\n",
    "và Tên hiển thị của Sale hoặc ghi \"người mua qua app hoàn tiền\". Cổng không hiện dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng.\n",
)
d.rep(
    "- Mọi thao tác đổi Chiến dịch, tích hợp, trạng thái đơn và tiền được ghi Nhật ký kiểm toán, kèm Tài khoản Cổng Nhà bán đã thực hiện (FR-75).\n",
    "- Mọi thao tác đổi Chiến dịch, tích hợp, trạng thái đơn và tiền được ghi Nhật ký kiểm toán, kèm Tài khoản Cổng Nhà bán đã thực hiện (FR-75).\n"
    "- **Đổi tài khoản ngân hàng nhận hoàn.** Chủ Nhà bán phải xác thực lại. Hệ thống thông báo tới mọi Chủ Nhà bán và email đăng ký. Tên tài khoản phải khớp tên doanh nghiệp hoặc hộ kinh doanh đã sàng lọc (FR-97). Quản lý Nhà bán trực tiếp xác minh, có chứng từ. Trong 7 ngày sau khi đổi `[ASSUMPTION]`, không tạo được Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118). Mọi lần đổi được ghi Nhật ký kiểm toán.\n"
    "- Chủ Nhà bán và Kế toán Nhà bán gửi được Khiếu nại về Phí, hóa đơn, cờ gian lận và việc tạm dừng Chiến dịch, theo luồng của FR-66 và FR-67.\n",
)

# ---------- FR-99 (A4, A9, A35, A51, A58, B5) ----------
d.rep(
    "- thời hạn trả hàng của Nhà bán, dùng để tính Thời hạn khóa đơn (FR-108), và cờ tự duyệt khi hết hạn, mặc định bật;\n",
    "- thời hạn trả hàng của Nhà bán, dùng để tính Thời hạn khóa đơn (FR-108), và cờ tự duyệt khi hết hạn, mặc định bật. Nhà bán khai thời hạn trả hàng tính từ ngày đặt đơn, tức đã cộng thời gian giao dự kiến; Cổng Nhà bán ghi rõ hướng dẫn này. Cờ tự duyệt không áp cho đơn từ Mã nhúng (FR-105);\n",
)
d.rep(
    "Chiến dịch có các trạng thái *Nháp*, *Đang chạy*, *Tạm dừng do thanh toán*, *Nhà bán tạm dừng*, *Nền tảng tạm dừng* và *Đã kết thúc*.\n",
    "Chiến dịch có các trạng thái *Nháp*, *Đang chạy*, *Tạm dừng do thanh toán*, *Nhà bán tạm dừng*, *Nền tảng tạm dừng* và *Đã kết thúc*. Các chuyển trạng thái hợp lệ:\n"
    "\n"
    "| Từ | Đến | Ai thực hiện |\n"
    "|---|---|---|\n"
    "| *Nháp* | *Đang chạy* | Chủ Nhà bán, khi Chương trình *Đang mở* và hình thức thu tiền đủ điều kiện. Không cần Quản lý Nhà bán trực tiếp duyệt trước `[ASSUMPTION]` |\n"
    "| *Đang chạy* | *Tạm dừng do thanh toán* | Hệ thống (FR-109, FR-110) |\n"
    "| *Tạm dừng do thanh toán* | *Đang chạy* | Hệ thống, khi điều kiện đã được khắc phục |\n"
    "| *Đang chạy* | *Nhà bán tạm dừng* | Chủ Nhà bán |\n"
    "| *Nhà bán tạm dừng* | *Đang chạy* | Chủ Nhà bán |\n"
    "| mọi trạng thái trừ *Đã kết thúc* | *Nền tảng tạm dừng* | Quản lý Nhà bán trực tiếp, kèm lý do |\n"
    "| *Nền tảng tạm dừng* | trạng thái trước đó | Quản lý Nhà bán trực tiếp, khi vi phạm đã được khắc phục |\n"
    "| mọi trạng thái | *Đã kết thúc* | Hệ thống, khi hết Kỳ hiệu lực hoặc khi chấm dứt hợp đồng (FR-120); hoặc Chủ Nhà bán |\n",
)
d.rep(
    "- Hệ thống tự chuyển Chiến dịch sang *Tạm dừng do thanh toán* khi Số dư trả trước còn dùng được bằng 0 (FR-109), khi dư nợ vượt Hạn mức công nợ, hoặc khi có hóa đơn quá hạn (FR-110). Hệ thống tự chuyển lại *Đang chạy* khi điều kiện đã được khắc phục, không cần Owner duyệt.\n",
    "- Hệ thống tự chuyển Chiến dịch sang *Tạm dừng do thanh toán* khi phần còn dùng được của Số dư trả trước không đủ tạm giữ cho một đơn mới (FR-109), khi dư nợ vượt Hạn mức công nợ, hoặc khi có hóa đơn quá hạn (FR-110). Hệ thống tự chuyển lại *Đang chạy* khi điều kiện đã được khắc phục, không cần Owner duyệt. Với Tài khoản trả trước, điều kiện là Phải thu Nhà bán trực tiếp bằng 0 và phần còn dùng được lớn hơn 0.\n",
)
d.rep(
    "Đơn từ lượt click trước lúc dừng vẫn được ghi nhận và tính tiền trong cookie window `[ASSUMPTION]`. Sale nhận thông báo.\n",
    "Đơn từ lượt click trước lúc dừng vẫn được ghi nhận và tính tiền trong cookie window `[ASSUMPTION]`. Sale nhận thông báo rằng đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* có thể không được chi nếu Nhà bán không thanh toán (FR-110). Cổng Sale hiện nhãn này trên từng đơn đó.\n",
)
d.rep(
    "- Hoàn tiền dự kiến của Thành viên và \"Bạn nhận X\" của Sale tính từ quy tắc hoa hồng của Chiến dịch đang chạy (FR-7, FR-95).\n",
    "- Hoàn tiền dự kiến của Thành viên và \"Bạn nhận X\" của Sale tính từ quy tắc hoa hồng của Chiến dịch đang chạy (FR-7, FR-95).\n"
    "- Hai Chiến dịch đang chạy cùng chứa một Sản phẩm thì Chiến dịch có phạm vi hẹp hơn thắng (Sản phẩm, rồi Ngành hàng, rồi cả website), rồi tới Chiến dịch tạo sau `[ASSUMPTION]`.\n"
    "- Đơn lấy Chiến dịch theo `click_id`. `campaign_id` trong postback khác Chiến dịch của `click_id` thì hệ thống ghi cảnh báo cho Quản lý Nhà bán trực tiếp, và vẫn dùng Chiến dịch của `click_id`.\n"
    "- Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán tự đặt, không phải thay đổi cấu hình tài chính (§4.2). Quản lý Nhà bán trực tiếp nhận cảnh báo khi quy tắc vượt ngưỡng bất thường của Ngành hàng `[ASSUMPTION]`.\n",
)

# ---------- FR-100 (B3, B4, A9, A15, A27, A41, A44, A53, A54, A55): viết lại ----------
replace_block(
    "#### FR-100: Hồ sơ Sale và đăng ký làm Sale\n",
    "#### FR-101: Cổng Sale, Link sale và Mã sale\n",
    """#### FR-100: Hồ sơ Sale và đăng ký làm Sale

Thành viên bấm "Đăng ký làm Sale" và khai Hồ sơ Sale:
- họ tên, số điện thoại và email, lấy từ tài khoản Thành viên;
- Tên hiển thị của Sale: tên Sale chọn để Nhà bán trực tiếp thấy, không phải họ tên;
- loại Sale: cá nhân, hộ kinh doanh hoặc doanh nghiệp. Hộ kinh doanh và doanh nghiệp khai thêm tên và mã số thuế;
- Số định danh của Sale: với Sale cá nhân là số CCCD hoặc mã số thuế cá nhân, kèm địa chỉ; với Sale hộ kinh doanh và Sale doanh nghiệp là mã số thuế đã khai. Đây là số tự khai, không phải eKYC;
- kênh bán hàng: loại kênh (mạng xã hội, website, nhóm chat, email, coupon…) và địa chỉ;
- Tài khoản nhận tiền của Sale: mặc định dùng lại Tài khoản nhận tiền của Thành viên. Sale hộ kinh doanh và Sale doanh nghiệp khai tài khoản đứng tên tổ chức;
- đồng ý Điều khoản Sale, và mục đích xử lý dữ liệu riêng cho Sale.

Hồ sơ Sale có các trạng thái *Chờ duyệt*, *Đã duyệt*, *Bị từ chối*, *Tạm khóa*, *Khóa vĩnh viễn* và *Đã đóng*.

**Hệ quả (kiểm thử được):**
- Sale dùng chung tài khoản và đăng nhập với Thành viên `[ASSUMPTION]`. Một Thành viên có tối đa một Hồ sơ Sale.
- Hồ sơ Sale được duyệt tự động khi không có dấu hiệu chống gian lận (FR-70, FR-116). Có cờ thì Quản lý Nhà bán trực tiếp duyệt tay `[ASSUMPTION]`. Chiến dịch chọn "chỉ Sale được Nhà bán duyệt" thì Chủ Nhà bán duyệt thêm cho Chiến dịch đó (FR-99).
- Hồ sơ *Bị từ chối* thì Sale nhận lý do, sửa và nộp lại được.
- **Số định danh của Sale.** Thời điểm bắt buộc khai là một cấu hình có hai giá trị, như FR-2: "trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale" (mặc định) và "lúc đăng ký làm Sale". Đổi cấu hình không cần phát hành phiên bản mới, cần Owner thực hiện, và được ghi Nhật ký kiểm toán.
  - Khi Số dư khả dụng của Sổ hoa hồng sale lần đầu đạt ngưỡng chi trả, Sale nhận thông báo nhắc khai. Tới thời điểm chốt mà chưa khai thì hệ thống không tạo Yêu cầu chi trả cho Sổ hoa hồng sale, và số dư được cộng dồn sang kỳ sau (FR-28).
  - Số định danh của Sale là dữ liệu nhạy cảm: mã hóa khi lưu, che khi hiển thị (NFR-5). Chỉ Owner, và Kế toán khi xử lý chi trả hoặc lập bảng kê, xem được bản đầy đủ. Mỗi lần xem được ghi Nhật ký kiểm toán (§4.2).
  - Số định danh trùng giữa hai Hồ sơ Sale thì hồ sơ khai sau bị gắn cờ chặn chi (FR-70).
  - Đổi Số định danh cần xác thực lại bằng OTP, như FR-3, và được ghi Nhật ký kiểm toán.
  - Ngưỡng thuế năm và cảnh báo 1 tỷ đồng tính theo Số định danh, trên mọi Sổ của cùng người (FR-96).
- Sale hộ kinh doanh và Sale doanh nghiệp được Kế toán kiểm mã số thuế bằng tra cứu công khai trước khi áp Loại người nhận tương ứng `[ASSUMPTION]`. Chưa kiểm xong thì Yêu cầu chi trả áp Loại người nhận Sale cá nhân `[ASSUMPTION]`.
- Kế toán đặt thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống" cho Sale khi có. Sale không tự khai thuộc tính này. Thuộc tính này chọn mẫu thuế 10% cho khoản từ 5 triệu đồng/lần (FR-96).
- Tài khoản nhận tiền của Sale mặc định là tham chiếu tới Tài khoản nhận tiền của Thành viên: đổi một bên thì đổi cả hai, và quy tắc 48 giờ của FR-3 áp cho cả hai Sổ. Sale khai tài khoản riêng thì hai tài khoản độc lập.
- Đổi Tài khoản nhận tiền của Sale theo cùng quy tắc của FR-3: OTP, chưa chi tới tài khoản mới khi đổi trong 48 giờ trước thời điểm chốt, thông báo bảo mật.
- Điều khoản Sale có tối thiểu:
  - Sale là người chuyển tải sản phẩm quảng cáo và phải thông báo việc quảng cáo (Điều 15a Luật Quảng cáo) [M-102];
  - Sale cung cấp thông tin để xác thực, từ chối nội dung vi phạm, và gỡ link khi được yêu cầu (Điều 26 Luật 122/2025) [M-83];
  - cấm cookie stuffing, chèn click, đơn ảo; cấm thông đồng với Nhà bán để tạo đơn;
  - cấm đăng Mã sale lên trang coupon, cấm typosquatting và brand bidding, khi Chiến dịch cấm;
  - tuân thủ giới hạn nguồn traffic của từng Chiến dịch;
  - phải khai báo nếu dùng tiện ích trình duyệt để phát link;
  - đơn Sale tự mua qua Link sale hoặc Mã sale của chính mình không tính Hoa hồng sale; đơn đó được tính như Thành viên mua qua app hoàn tiền (FR-112);
  - Hoa hồng sale là khoản nền tảng thu của Nhà bán trực tiếp để chuyển cho Sale, và chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó (FR-113). Nhà bán không thanh toán thì Hoa hồng sale có thể không được chi (FR-110).
- **Chưa làm eKYC Sale**, theo quyết định của anh ngày 2026-11-26; anh chấp nhận rủi ro (R-25). Hồ sơ Sale có sẵn trường trạng thái eKYC, và Công tắc "eKYC Sale" (FR-91) mặc định tắt. Khi công tắc bật, Sale chưa xác thực không lấy được Link sale hay Mã sale mới. Link sale và Mã sale đã cấp cho Sale chưa xác thực tiếp tục được tính Hoa hồng gốc thêm 30 ngày `[ASSUMPTION]`, rồi ngừng cho tới khi Sale xác thực; Sale nhận thông báo. Việc tích hợp nhà cung cấp eKYC làm khi bật (§9.2).
- Thay cho quy tắc "một eKYC một tài khoản", Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với một Sale khác, hoặc với một Thành viên khác người, bị gắn cờ chặn chi (FR-70).
- Quản lý Nhà bán trực tiếp gán Hạng sale. Đổi Hạng sale của một Sale khi hai hạng có Phí khác nhau là thay đổi cấu hình tài chính, cần Owner duyệt (§4.2).
- Quản lý Nhà bán trực tiếp và Kiểm soát rủi ro tạm khóa và mở tạm khóa được Hồ sơ Sale. Khóa vĩnh viễn do một trong hai Vai trò này đề xuất, Owner duyệt (FR-72). Sale bị khóa không lấy được link mới, và Link sale cũ ngừng được tính Hoa hồng gốc (FR-112). Việc chi đi theo FR-72.
- Sổ bị chặn theo từng sự kiện `[ASSUMPTION]`:

  | Sự kiện | Sổ hoàn tiền | Sổ hoa hồng sale |
  |---|---|---|
  | Khóa Thành viên (FR-72) | Chặn | Chặn |
  | Tạm khóa hoặc khóa vĩnh viễn Hồ sơ Sale | Không chặn | Chặn |
  | Cờ chặn chi do trùng giữa hai Hồ sơ Sale (FR-70) | Không chặn | Chặn |
  | Cờ chặn chi do trùng giữa hai Thành viên, hoặc giữa Sale và Thành viên khác người (FR-70) | Chặn | Chặn |
  | Tài khoản nhận tiền mang nhãn "cần kiểm tra" (FR-29) | Chặn nếu Sổ dùng tài khoản đó | Chặn nếu Sổ dùng tài khoản đó |

- Không bù trừ chéo giữa hai Sổ `[ASSUMPTION]`. Số dư âm của Sổ này không trừ vào Sổ kia.
- Sale tự đóng Hồ sơ Sale thì dùng các lựa chọn của FR-4 cho Sổ hoa hồng sale. Hồ sơ sang *Đã đóng*; tài khoản Thành viên vẫn dùng được.
- Hồ sơ Sale là dữ liệu cá nhân. Tài khoản nhận tiền và Số định danh của Sale là dữ liệu nhạy cảm, theo hướng thận trọng (§7, NFR-5).

""",
)

# ---------- FR-101 (A3, A9, B3) ----------
d.rep(
    "ngày dự kiến được chi (FR-113). Sale không thấy dữ liệu cá nhân người mua.\n",
    "ngày dự kiến được chi (FR-113). Sale không thấy dữ liệu cá nhân người mua.\n"
    "- Đơn tự mua hiện trong Cổng Sale với lý do \"đơn tự mua, tính như mua qua app hoàn tiền\" (FR-112). Đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* mang nhãn rủi ro của FR-99.\n",
)
d.rep(
    "Link sale của Chương trình sàn sinh qua Bộ kết nối của Chương trình, mang Sub_id loại Sale.\n",
    "Link sale của Chương trình sàn sinh qua Bộ kết nối của Chương trình, mang Sub_id loại Sale. Sản phẩm của Chương trình sàn trong Cổng Sale lấy từ tìm kiếm hoặc datafeed của Bộ kết nối đó (FR-86), không qua Chiến dịch. Link sale sàn không đi qua Điểm nhận click.\n",
)

# ---------- FR-102 (A7, A16, A29) ----------
d.rep(
    "- Bộ kết nối của Nhà bán lưu `click_id` bằng cookie first-party trên tên miền của Nhà bán, do máy chủ đặt (HttpOnly, Secure), rồi ghi `click_id` vào thuộc tính của đơn khi đặt hàng. Mỗi Bộ kết nối có cách dự phòng khi không đọc được cookie (addendum §K) [M-53][M-56].\n",
    "- Bộ kết nối giữ `click_id` trong cookie window của Chiến dịch, rồi ghi `click_id` vào thuộc tính của đơn khi đặt hàng. Mỗi Bộ kết nối có cách dự phòng khi không đọc được cookie (addendum §K) [M-53][M-56].\n"
    "  - Với Postback S2S từ hệ thống tự xây và plugin WooCommerce, cookie là cookie first-party trên tên miền của Nhà bán, do máy chủ đặt (HttpOnly, Secure).\n"
    "  - Với ứng dụng Haravan, Sapo và Shopify, cách giữ `click_id` qua nhiều phiên chưa được kiểm chứng (§13 Q33, Q34). Trên Safari, cookie window thực tế có thể chỉ còn 24 giờ hoặc 7 ngày [M-53], cho tới khi spike xác nhận cách khác.\n",
)
d.rep(
    "Đơn có Thời điểm đặt đơn quá cookie window kể từ lượt click thì được ghi nhận nhưng không tính Hoa hồng gốc.\n",
    "Đơn có Thời điểm đặt đơn quá cookie window kể từ lượt click thì được ghi nhận nhưng không tính Hoa hồng gốc.\n"
    "- Thời điểm đặt đơn dùng để xét cookie window là giá trị muộn hơn giữa `event_time` và thời điểm click, và không sớm hơn thời điểm nhận postback đầu tiên của đơn quá 48 giờ `[ASSUMPTION]`. `event_time` muộn hơn thời điểm nhận postback thì lấy thời điểm nhận.\n"
    "- Đơn chỉ có Mã sale, không có `click_id`, được miễn điều kiện cookie window và các quy tắc dựa trên click. FR-116 có quy tắc \"Mã sale tăng đột biến\" cho mã bị rò.\n",
)

# ---------- FR-103 (A17, A29, A43, A48, A49, A50, B3) ----------
d.rep(
    "Postback mang tối thiểu: mã Nhà bán, mã Chiến dịch, `click_id` hoặc Mã sale, mã đơn, Giá trị thuần, tiền tệ, `channel`, trạng thái, thời điểm phát sinh, thời điểm gửi, và cờ thử nghiệm. Bộ trường đầy đủ ở addendum §K [M-56][M-58].\n",
    "Postback mang tối thiểu: mã Nhà bán, mã Chiến dịch, `click_id` hoặc Mã sale, mã đơn, Giá trị thuần, tiền tệ, trạng thái, thời điểm phát sinh, thời điểm gửi, và cờ thử nghiệm. `channel` nên có; thiếu thì áp mặc định ở FR-102. Postback mang được mã băm số điện thoại người mua, tùy chọn, để phát hiện Đơn tự mua (FR-116). Bộ trường đầy đủ ở addendum §K [M-56][M-58].\n",
)
d.rep(
    "- **Xác thực.** Token bí mật theo Nhà bán trực tiếp là bắt buộc. Postback thiếu hoặc sai token bị từ chối và ghi log [M-64][M-68].",
    "- **Xác thực.** Token bí mật theo Nhà bán trực tiếp là bắt buộc, và chỉ nhận qua header. Postback thiếu hoặc sai token bị từ chối và ghi log [M-64][M-68]. Token không khớp `brand_id` của postback thì postback bị từ chối.",
)
d.rep(
    "- **Chống trùng.** Khóa là (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21. Gửi lại cùng postback không tạo Đơn ghi nhận mới và không đổi số dư (NFR-4, NFR-17).\n",
    "- **Chống trùng.** Khóa là (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21. Gửi lại cùng postback không tạo Đơn ghi nhận mới và không đổi số dư (NFR-4, NFR-17). Postback không có dòng đơn được coi là một dòng với mã dòng \"0\". Postback sau của cùng mã đơn có dòng đơn thì thay dòng \"0\", không tạo Đơn ghi nhận mới.\n"
    "- **Dòng đơn.** Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm thì dòng đơn (`items`) là bắt buộc; thiếu thì postback bị từ chối kèm lý do. Ngành hàng của mỗi dòng lấy từ ánh xạ mã Sản phẩm của nền tảng (FR-114), không lấy từ `commission_group`. `commission_group` lệch với ánh xạ thì Quản lý Nhà bán trực tiếp nhận cảnh báo (FR-116).\n"
    "- **Tiền tệ.** Ở bản đầu, Mạng trực tiếp chỉ nhận VND `[ASSUMPTION]`. Postback có `currency` khác bị từ chối kèm lý do.\n",
)
d.rep(
    "Sau khi khóa, postback đổi trạng thái hoặc giá trị bị từ chối kèm lý do \"đơn đã khóa\", và Nhà bán được hướng tới Giao dịch bù trừ.\n",
    "Sau khi khóa, postback đổi trạng thái hoặc giá trị bị từ chối kèm lý do \"đơn đã khóa\", và Nhà bán được hướng tới Giao dịch bù trừ. Postback có trạng thái `approved` tương đương xác nhận Đã duyệt sớm (FR-106) và khóa đơn ngay (FR-108). Quy tắc này áp cho Postback S2S và plugin, không áp cho Mã nhúng (FR-105).\n"
    "- Sau khi đơn đã được quy, postback, nhập tay hoặc file đổi `click_id` hoặc Mã sale của đơn đó bị từ chối. Đơn được gắn cờ xung đột cho Quản lý Nhà bán trực tiếp, và Sale hoặc Thành viên bị ảnh hưởng nhận thông báo.\n",
)

# ---------- FR-104 (A16, A39) ----------
d.rep(
    "- Phiên bản plugin mới phải đạt Kiểm tra tích hợp trên cửa hàng thử trước khi phát hành.\n",
    "- Phiên bản plugin mới phải đạt Kiểm tra tích hợp trên cửa hàng thử trước khi phát hành.\n"
    "- Cổng Nhà bán và Cổng Sale hiện cookie window thực tế của từng Bộ kết nối, như FR-105 làm với Mã nhúng (FR-102).\n"
    "- Plugin chỉ đọc và lưu các trường ở addendum §K.1. Nền tảng không lưu họ tên, số điện thoại, địa chỉ của người mua. Mã băm số điện thoại người mua dùng khóa bí mật, nên không đảo ngược được (FR-103, §7).\n",
)

# ---------- FR-105 (A6, A16, B5) ----------
d.rep(
    "- Cổng Nhà bán ghi rõ giới hạn: trên Safari, cookie do script đặt chỉ giữ tối đa 7 ngày, nên Mã nhúng không bảo đảm cookie window của Chiến dịch [M-53].\n",
    "- Cổng Nhà bán ghi rõ giới hạn: trên Safari, cookie do script đặt có thể chỉ giữ 24 giờ khi trang đích nhận URL có click ID, và tối đa 7 ngày trong trường hợp khác [M-53]. Vì vậy Mã nhúng không bảo đảm cookie window của Chiến dịch.\n"
    "- **Đơn từ Mã nhúng không tự duyệt**, kể cả khi cờ tự duyệt của Chiến dịch bật, theo quyết định của anh ngày 2026-11-26. Mã nhúng chạy trên trình duyệt người mua, nên ai cũng gửi được một đơn bịa tới điểm nhận đơn. Đơn chỉ sang Đã duyệt và bị khóa khi Chủ Nhà bán hoặc Kế toán Nhà bán xác nhận trong Cổng Nhà bán: từng đơn, hàng loạt, hoặc bằng file khớp mã đơn (FR-106).\n"
    "- Tới mốc 90 ngày kể từ Thời điểm đặt đơn mà Nhà bán chưa xác nhận thì đơn sang Đã hủy với lý do \"Nhà bán chưa xác nhận\". Sale thấy lý do. Chủ Nhà bán nhận nhắc hằng tuần về đơn chưa xác nhận `[ASSUMPTION]`, và nhắc 7 ngày trước mốc 90 ngày.\n"
    "- Đơn từ Mã nhúng chưa xác nhận vẫn được tạm giữ ở Tài khoản trả trước như đơn khác (FR-109).\n"
    "- Mỗi `click_id` tạo tối đa một Đơn ghi nhận từ Mã nhúng. Điểm nhận đơn của Mã nhúng giới hạn tần suất theo `click_id` và theo IP `[ASSUMPTION]`. Đơn có Giá trị thuần lệch bất thường so với giá Sản phẩm trong datafeed (FR-114) bị gắn cờ, theo ngưỡng của FR-116.\n",
)

# ---------- FR-106 (A13, A29, B5) ----------
d.rep(
    "- Đơn nhập tay hoặc từ file phải có `click_id` hoặc Mã sale hợp lệ, và lượt click phải nằm trong cookie window (FR-102). Không có thì đơn không được quy cho Sale hay Thành viên nào.\n",
    "- Đơn nhập tay hoặc từ file phải có `click_id` hoặc Mã sale hợp lệ, và lượt click phải nằm trong cookie window, trừ đơn chỉ có Mã sale (FR-102). Không có thì đơn không được quy cho Sale hay Thành viên nào.\n"
    "- Cổng Nhà bán có thao tác xác nhận hàng loạt cho đơn từ Mã nhúng (FR-105).\n",
)
d.rep(
    "- Sale gửi được Khiếu nại \"đơn bị hủy sai\" cho đơn bị Nhà bán hủy (FR-66). Quản lý Nhà bán trực tiếp xử lý tranh chấp với Nhà bán.\n",
    "- Sale gửi được Khiếu nại \"đơn bị hủy sai\" cho đơn bị Nhà bán hủy (FR-66). Quản lý Nhà bán trực tiếp xử lý tranh chấp với Nhà bán (FR-67).\n"
    "- Chủ Nhà bán báo nghi gian lận cho một đơn đã khóa thì đơn sang *Bị gắn cờ* cho Kiểm soát rủi ro (FR-22, FR-112).\n",
)

# ---------- FR-107 (A16, A17, A35, A36, A49, B5) ----------
d.rep(
    "6. trường `channel` có mặt và đúng giá trị.\n",
    "6. trường `channel` đúng giá trị khi có;\n"
    "7. dòng đơn có mặt và mã Sản phẩm khớp danh sách Sản phẩm, khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm (FR-103);\n"
    "8. tùy chọn: `click_id` còn giữ được ở một phiên sau, cách lượt click thử ít nhất 24 giờ (FR-102).\n",
)
d.rep(
    "Bước không áp cho một cách ghi nhận thì ghi \"không áp dụng\", ví dụ bước 5 với Mã nhúng.\n",
    "Bước không áp cho một cách ghi nhận thì ghi \"không áp dụng\", ví dụ bước 5 với Mã nhúng. Với Mã nhúng, công cụ nhắc Chủ Nhà bán rằng đơn thật phải được xác nhận trong Cổng Nhà bán mới khóa (FR-105).\n"
    "- Kiểm tra tích hợp chạy được với Chiến dịch *Nháp*.\n",
)
d.rep(
    "Kiểm tra tích hợp được chạy lại khi Nhà bán đổi cách ghi nhận, khi plugin có phiên bản mới, và định kỳ mỗi tháng `[ASSUMPTION]`.\n",
    "Kiểm tra tích hợp được chạy lại khi Nhà bán đổi cách ghi nhận, khi plugin có phiên bản mới, và định kỳ mỗi tháng với các bước tự động được (bước 1, 2), cùng chỉ số tỉ lệ đơn có `click_id` hợp lệ (FR-73) `[ASSUMPTION]`.\n"
    "- Lần kiểm tra định kỳ không đạt thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo, kèm hạn khắc phục 14 ngày `[ASSUMPTION]`. Quá hạn thì Chương trình sang *Tạm dừng* (FR-92).\n",
)

# ---------- FR-108 (A2, A5, A8, A13, A14, B5) ----------
d.rep(
    "  - cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn \"quá hạn duyệt\". Chủ Nhà bán nhận nhắc mỗi ngày, Quản lý Nhà bán trực tiếp nhận cảnh báo. Quá 14 ngày sau hạn `[ASSUMPTION]` mà Nhà bán chưa xử lý thì Chiến dịch chuyển sang *Nền tảng tạm dừng*.\n",
    "  - cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn \"quá hạn duyệt\". Chủ Nhà bán nhận nhắc mỗi ngày, Quản lý Nhà bán trực tiếp nhận cảnh báo. Quá 14 ngày sau hạn `[ASSUMPTION]` mà Nhà bán chưa xử lý thì Chiến dịch chuyển sang *Nền tảng tạm dừng*. Dù cờ tự duyệt tắt, đơn còn Chờ duyệt ở mốc 90 ngày kể từ Thời điểm đặt đơn thì tự sang Đã duyệt và bị khóa. Chủ Nhà bán nhận thông báo 7 ngày trước mốc này `[ASSUMPTION]`;\n"
    "  - ngoại lệ của cả hai nhánh trên: đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán, và tự hủy ở mốc 90 ngày nếu chưa xác nhận (FR-105). Đơn *Bị gắn cờ* không tự khóa; đồng hồ Thời hạn khóa đơn dừng khi đơn bị gắn cờ (FR-112).\n",
)
d.rep(
    "Sau khi khóa, mọi điều chỉnh đi qua Giao dịch bù trừ [M-58]. Chủ Nhà bán đề xuất kèm lý do và bằng chứng; Quản lý Nhà bán trực tiếp rà rồi chuyển đề xuất; việc duyệt theo ma trận Quyền bổ sung ở §4.2.\n",
    "Sau khi khóa, mọi điều chỉnh đi qua Giao dịch bù trừ [M-58]. Chủ Nhà bán gửi yêu cầu kèm lý do và bằng chứng. Quản lý Nhà bán trực tiếp rà và là người đề xuất trong hệ thống; tài khoản đề xuất không duyệt. Việc duyệt theo ma trận Quyền bổ sung ở §4.2.\n"
    "- Nhà bán chỉ gửi được yêu cầu Giao dịch bù trừ trong 30 ngày sau ngày khóa `[ASSUMPTION]`. Thời hạn này khai ở Chương trình, như thời hạn thu hồi tối đa (FR-85).\n"
    "- **Giao dịch bù trừ do nền tảng khởi tạo.** Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp đề xuất, Owner duyệt. Chủ Nhà bán nhận thông báo kèm lý do. Dùng khi đơn bị xác nhận gian lận (FR-112), hoặc khi Khiếu nại kết luận \"Sale đúng\" (FR-67).\n"
    "- Khi có đề xuất Giao dịch bù trừ, đơn mang nhãn \"đang tranh chấp\". Phần Bút toán bị ảnh hưởng chưa chi chuyển về chờ và không vào Kỳ chi trả. Yêu cầu chi trả đang mở của Sale chuyển sang Cần xác minh lại (FR-29). Sale được báo, và có 7 ngày để phản hồi kèm bằng chứng. Quản lý Nhà bán trực tiếp kết luận trong 14 ngày `[ASSUMPTION]`. Phân bổ thanh toán (FR-111) bỏ qua đơn đang tranh chấp.\n"
    "- Màn hình duyệt hiện \"Chủ hệ thống chịu X đ\" khi số hoàn cho Nhà bán lớn hơn số thu hồi được của Sale và Thành viên. Phần này ghi vào Tổn thất.\n"
    "- Nhà bán có tổng Giao dịch bù trừ trong 30 ngày vượt 10% Tổng Nhà bán trả của 30 ngày đó `[ASSUMPTION]` thì Quản lý Nhà bán trực tiếp nhận cảnh báo.\n",
)
d.rep(
    "  - số Nhà bán phải trả giảm hoặc tăng tương ứng: hoàn vào Số dư trả trước, hoặc ghi vào hóa đơn kế tiếp;\n",
    "  - số Nhà bán phải trả giảm hoặc tăng tương ứng: hoàn vào Số dư trả trước, hoặc ghi vào hóa đơn kế tiếp. Nhà bán trả sau đã chấm dứt, không còn hóa đơn kế tiếp, thì số dư có được hoàn theo FR-118;\n"
    "  - Giao dịch bù trừ toàn phần đưa đơn sang *Bị thu hồi*; Giao dịch bù trừ một phần giữ đơn ở Đã duyệt (FR-22);\n",
)

# ---------- FR-109: viết lại (B1, B2, A2, A4, A10, A20, A21, A26, A31, A32, A33, A12) ----------
replace_block(
    "#### FR-109: Tài khoản trả trước\n",
    "#### FR-110: Hợp đồng đối soát và Hạn mức công nợ\n",
    """#### FR-109: Tài khoản trả trước

Nhà bán trực tiếp chọn Tài khoản trả trước thì nạp tiền trước để trả cho các đơn của mình. Số dư trả trước trả hai khoản của mỗi đơn: Doanh thu của nền tảng, và Hoa hồng sale mà nền tảng thu để chuyển cho Sale (FR-95, FR-111). Đây không phải ví (NFR-9).
- **Nạp tiền:** chuyển khoản hoặc quét VietQR, có Mã nạp trong nội dung. Hệ thống khớp tự động khoản nạp theo Mã nạp, khi file sao kê của tài khoản nhận tiền nạp đã được duyệt (FR-117). Nhà bán chỉ nạp được sau khi Owner duyệt mở (FR-97).
- **Chứng từ:** mỗi lần nạp có một chứng từ nạp tiền. Hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng (FR-111).
- **Dùng tiền:** khi có đơn, hệ thống tạm giữ Tổng Nhà bán trả tạm tính, cộng thuế GTGT trên Doanh thu của nền tảng (FR-95). Khi đơn Đã duyệt thì trừ. Khi đơn bị hủy thì hoàn phần tạm giữ về phần còn dùng được.
- **Không rút, không chuyển:** Nhà bán không rút được Số dư trả trước, và không chuyển được cho bên khác. Số dư chỉ được hoàn khi chấm dứt hợp đồng (FR-120), hoặc khi chuyển sang Hợp đồng đối soát (FR-119).

**Hệ quả (kiểm thử được):**
- Khoản nạp khớp đúng Mã nạp được cộng vào Số dư trả trước, sau khi trừ Phí nạp tiền nếu có (FR-94). Khoản nạp không tách thuế GTGT; thuế GTGT của Phí được trừ khỏi Số dư trả trước cùng lúc với Phí `[ASSUMPTION]`. Khoản nạp sai hoặc thiếu Mã nạp vào hàng đợi của Kế toán công nợ. Khớp tay cần một tài khoản khác xác nhận (§4.2).
- Khóa chống trùng của dòng sao kê là mã giao dịch ngân hàng, duy nhất trên toàn hệ thống. Nhập lại cùng sao kê, hoặc hai sao kê có khoảng ngày chồng nhau, không cộng tiền hai lần. Dòng không có mã giao dịch vào hàng đợi khớp tay. Hai khoản cùng Nhà bán, cùng số tiền, trong 24 giờ được cộng cả hai, nhưng mang nhãn "có thể nạp trùng", và Chủ Nhà bán được báo.
- Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán trực tiếp, vào hàng đợi "chờ hoàn trả" và không cộng vào Số dư trả trước. Không được phép nhận khi: công tắc Tài khoản trả trước đang tắt; Nhà bán *Đang chấm dứt* hoặc đã chấm dứt; Nhà bán đang dùng Hợp đồng đối soát. Khoản này được hoàn về tài khoản nguồn theo FR-118 trong 5 ngày làm việc `[ASSUMPTION]`. Nạp hộ chỉ được nhận khi Owner duyệt, kèm văn bản ủy quyền.
- Tạm giữ, trừ và hoàn đều là bút toán ở Sổ cái Chủ hệ thống, có khóa idempotent theo cặp (đơn, phiên bản sự kiện) (NFR-4).
- Đơn Đã duyệt được trừ đủ thì đạt Điều kiện khả dụng (FR-25). Bút toán Hoa hồng sale hoặc Bút toán của Thành viên chuyển khả dụng.
- Giá trị đơn đổi trước khóa thì phần tạm giữ được tính lại. Phần tăng thêm mà số dư không đủ ghi vào Phải thu Nhà bán trực tiếp.
- Phần còn dùng được không đủ để tạm giữ cho một đơn mới thì đơn vẫn được ghi nhận. Phần thiếu được ghi dự tính vào Phải thu Nhà bán trực tiếp lúc tạm giữ, và chốt lúc đơn Đã duyệt. Chiến dịch chuyển *Tạm dừng do thanh toán* (FR-99). Hoa hồng sale của đơn đó ở *Chờ nhãn hàng thanh toán* tới khi Nhà bán nạp đủ (FR-113).
- Khoản nạp mới trả Phải thu Nhà bán trực tiếp trước, theo ngày khóa đơn tăng dần, rồi mới cộng vào phần còn dùng được.
- Phần thiếu của đơn đã khóa, quá 15 ngày `[ASSUMPTION]` mà chưa được nạp bù, được lập thành hóa đơn đòi tiền (FR-111). Từ đó áp các quy tắc của FR-110: nhắc nợ, Phí trả chậm nếu có, và hàng đợi xử lý nợ sau 90 ngày, với cùng các lựa chọn cho Hoa hồng sale.
- Phí không gắn đơn được trừ vào phần còn dùng được ở thời điểm của sự kiện tính phí. Không đủ thì phần thiếu vào Phải thu Nhà bán trực tiếp. Phí tối thiểu tháng và Phí theo bậc tính ở bảng kê tháng (FR-94, FR-111).
- Phần còn dùng được xuống dưới ngưỡng cảnh báo thì Chủ Nhà bán và Kế toán Nhà bán nhận cảnh báo. Ngưỡng mặc định bằng tổng Tổng Nhà bán trả của 7 ngày gần nhất `[ASSUMPTION]`.
- **Đảo khớp khoản nạp.** Khoản nạp đã khớp nhầm Nhà bán thì Kế toán công nợ đề xuất đảo, Owner duyệt, và hệ thống sinh bút toán đảo. Bút toán Hoa hồng sale của Nhà bán bị khớp nhầm đã khả dụng hoặc đã chi được giữ. Phần Nhà bán đó thiếu thành Phải thu Nhà bán trực tiếp, để không phạt Sale vì lỗi vận hành. Hệ thống lập chứng từ điều chỉnh cho Nhà bán bị khớp nhầm, và chứng từ mới cho Nhà bán đúng (FR-111). Mỗi lần đảo được ghi Sự cố, có người chịu trách nhiệm, như Sự cố chi trả (FR-29).
- **Hoàn số dư khi chấm dứt hợp đồng.** Hệ thống chỉ cho đề xuất ở Ngày quyết toán (FR-120). Số hoàn = Số dư trả trước − Phải thu Nhà bán trực tiếp. Tiền hoàn đi qua Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118), tới tài khoản ngân hàng đứng tên Nhà bán (FR-97, FR-98).
- **Công tắc Tài khoản trả trước** (FR-91) **bật từ ngày ra mắt**, theo quyết định của anh ngày 2026-11-26; anh chấp nhận rủi ro giấy phép (R-26). Ý kiến pháp lý bằng văn bản là điều kiện để giữ công tắc bật (§9.3 ĐK-12). Có ý kiến bất lợi về NĐ 52/2024 thì Owner tắt công tắc. Khi tắt: không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng được chuyển sang Hợp đồng đối soát theo FR-119.
- Cổng Nhà bán gọi đây là "Tài khoản trả trước" và "nạp tiền", không dùng từ "ví" (NFR-9).

""",
)

# ---------- FR-110 (A2, A4, A9, A23, A38) ----------
d.rep(
    "Mỗi Hợp đồng đối soát có Hạn mức công nợ, hạn thanh toán hóa đơn (mặc định 15 ngày kể từ ngày lập `[ASSUMPTION]`), và cơ sở của Phí dịch vụ (FR-94).\n",
    "Mỗi Hợp đồng đối soát có Hạn mức công nợ, hạn thanh toán hóa đơn (mặc định ngày 10 của tháng lập hóa đơn `[ASSUMPTION]`, trước ngày chốt của Kỳ chi trả, FR-28), và tham chiếu tới quy tắc Phí ở phạm vi Nhà bán trực tiếp của Chính sách phí (FR-94). Chính sách phí là nguồn duy nhất của mức Phí.\n",
)
d.rep(
    "Thanh toán thiếu thì phân bổ cho đơn cũ trước `[ASSUMPTION]`.",
    "Thanh toán thiếu thì phân bổ theo quy tắc phân bổ ở FR-111.",
)
d.rep(
    "- Hóa đơn quá hạn 90 ngày `[ASSUMPTION]` vào hàng đợi xử lý nợ. Owner chọn tiếp tục đòi, hoặc ghi Tổn thất. Với Hoa hồng sale đang chờ của các đơn đó, Owner chọn Chủ hệ thống tự chi (ghi Tổn thất) hoặc hủy theo Điều khoản Sale. Sale nhận thông báo (R-27).\n",
    "- Hóa đơn quá hạn 90 ngày `[ASSUMPTION]` vào hàng đợi xử lý nợ. Owner chọn tiếp tục đòi, hoặc ghi Tổn thất. Với Hoa hồng sale đang chờ của các đơn đó, Owner chọn Chủ hệ thống tự chi (ghi Tổn thất) hoặc hủy theo Điều khoản Sale. Sale nhận thông báo (R-27).\n"
    "  - Quyết định áp theo Nhà bán, cho mọi đơn chưa được trả của Nhà bán đó.\n"
    "  - Hủy Hoa hồng sale dùng Bút toán đảo có mã lý do \"Nhà bán không thanh toán\".\n"
    "  - Nhà bán trả sau khi đã hủy thì hệ thống sinh lại Bút toán Hoa hồng sale khả dụng cho các đơn được phân bổ (FR-111). Tiền thu được sau khi đã ghi Tổn thất thì ghi giảm Tổn thất.\n"
    "  - Mục trong hàng đợi quá 30 ngày mà Owner chưa quyết thì Owner nhận cảnh báo `[ASSUMPTION]`.\n"
    "- Hợp đồng đối soát đã chấm dứt mà còn số dư có, không còn hóa đơn kế tiếp, thì số dư có được hoàn theo FR-118.\n"
    "- Đổi sang Tài khoản trả trước, hoặc từ Tài khoản trả trước sang, theo FR-119.\n"
    "\n"
    "#### FR-119: Chuyển hình thức thu tiền\n"
    "\n"
    "Nhà bán trực tiếp đổi giữa Tài khoản trả trước và Hợp đồng đối soát qua một lần chuyển có ngày hiệu lực. Chủ Nhà bán yêu cầu, hoặc hệ thống khởi tạo khi Owner tắt công tắc Tài khoản trả trước (FR-91). Kế toán công nợ đề xuất cùng Hạn mức công nợ, Owner duyệt (FR-110).\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Mỗi đơn chốt hình thức thu tiền theo Thời điểm đặt đơn. Đơn đặt trước ngày hiệu lực được trừ trả trước; đơn đặt từ ngày hiệu lực được lập hóa đơn.\n"
    "- Chiều trả trước sang trả sau:\n"
    "  - Phải thu Nhà bán trực tiếp cũ chuyển vào hóa đơn đối soát đầu tiên, và tính vào dư nợ;\n"
    "  - phần còn dùng được được trừ dần vào các hóa đơn đối soát, hiện thành dòng \"trừ tiền trả trước\", hoặc được hoàn theo FR-118 nếu Nhà bán chọn;\n"
    "  - trong thời gian này Nhà bán ở trạng thái *Đang chuyển*. *Đang chuyển* kết thúc khi đơn cuối cùng trừ trả trước đã khóa, và phần còn dùng được đã về 0;\n"
    "  - Hợp đồng đối soát chưa ký thì Chiến dịch ở *Tạm dừng do thanh toán* cho tới khi ký (FR-99).\n"
    "- Chiều trả sau sang trả trước chỉ làm được khi không còn hóa đơn quá hạn, và công tắc Tài khoản trả trước đang bật. Hóa đơn đối soát cuối lập cho các đơn đặt trước ngày hiệu lực.\n"
    "- Khi Owner tắt công tắc Tài khoản trả trước, hệ thống tạo yêu cầu chuyển cho mọi Nhà bán trực tiếp đang dùng Tài khoản trả trước, với ngày hiệu lực là ngày tắt. Chủ Nhà bán nhận thông báo, kèm Hợp đồng đối soát cần ký.\n"
    "- Mỗi lần chuyển được ghi Nhật ký kiểm toán (FR-75).\n",
)

# ---------- FR-111: viết lại (B2, A4, A20, A21, A2) ----------
replace_block(
    "#### FR-111: Hóa đơn và ghi nhận thanh toán của Nhà bán trực tiếp\n",
    "#### FR-112: Quy đơn và ghi tiền cho đơn của Mạng trực tiếp\n",
    """#### FR-111: Hóa đơn và ghi nhận thanh toán của Nhà bán trực tiếp

Hệ thống lập chứng từ và hóa đơn cho Nhà bán trực tiếp. Theo quyết định của anh ngày 2026-11-26, nền tảng ghi sổ theo mẫu Admitad: nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (FR-95). Hoa hồng sale là khoản thu để chuyển cho Sale. Khoản này ghi vào Phải trả Sale, không ghi doanh thu, và không có trên hóa đơn GTGT. Hóa đơn điện tử xuất qua nhà cung cấp hóa đơn điện tử (§4.3). Research cảnh báo mẫu này gần với "thu hộ, chi hộ"; anh chấp nhận rủi ro (§7, R-26).

**Hệ quả (kiểm thử được):**
- Mỗi lần nạp Tài khoản trả trước có một chứng từ nạp tiền, ghi số tiền nạp. Phí nạp tiền, nếu có, được xuất hóa đơn GTGT ngay lúc nạp.
- Mỗi tháng, Nhà bán dùng Tài khoản trả trước nhận bảng kê sử dụng: đơn đã trừ, tách Doanh thu của nền tảng và Hoa hồng sale chuyển cho Sale; Phí đã thu; Phí không gắn đơn; Số dư trả trước đầu và cuối tháng [M-11]. Hóa đơn GTGT của tháng xuất trên tổng Doanh thu của nền tảng trong bảng kê `[ASSUMPTION]`, cho tới khi có kết quả §9.3 ĐK-13. Bảng kê tháng đối chiếu được với tổng các chứng từ nạp.
- Hóa đơn đối soát liệt kê từng đơn: mã đơn, Thời điểm đặt đơn, Giá trị thuần, Hoa hồng gốc, từng Phí, Hoa hồng sale chuyển cho Sale, và Tổng Nhà bán trả; cùng Phí không gắn đơn và Giao dịch bù trừ. Hóa đơn GTGT đi kèm chỉ ghi Doanh thu của nền tảng và thuế GTGT trên phần đó.
- Không hóa đơn GTGT nào xuất trên Hoa hồng sale.
- Thanh toán hóa đơn đối soát được khớp tự động theo mã hóa đơn trong nội dung chuyển khoản, khi file sao kê đã được duyệt (FR-117). Khoản không khớp vào hàng đợi của Kế toán công nợ, như FR-109.
- **Phân bổ tiền nhận** `[ASSUMPTION]`:
  - thanh toán hóa đơn phân bổ theo ngày khóa đơn tăng dần;
  - trong mỗi đơn, phân bổ cho Hoa hồng gốc trước, rồi tới Phí và thuế GTGT. Đơn đạt Điều kiện khả dụng khi đã nhận đủ Hoa hồng gốc (FR-25);
  - Phí trả chậm và Phí không gắn đơn được phân bổ sau cùng;
  - đơn đang tranh chấp (FR-108) bị bỏ qua khi phân bổ;
  - phần trả thừa ghi vào tài khoản Tiền Nhà bán trả thừa, được trừ vào hóa đơn kế tiếp hoặc được hoàn theo FR-118;
  - một lần chuyển có nhiều mã hóa đơn thì phân bổ theo thứ tự mã trong nội dung chuyển khoản; phần còn lại vào hàng đợi của Kế toán công nợ;
  - mỗi lần phân bổ được lưu vết.
- Phần thiếu của Tài khoản trả trước quá hạn được lập thành hóa đơn đòi tiền, và từ đó theo quy tắc của hóa đơn đối soát (FR-109, FR-110).
- Hóa đơn đã xuất không sửa được. Điều chỉnh đi qua hóa đơn điều chỉnh, hoặc qua Giao dịch bù trừ ở hóa đơn kế tiếp.
- Giao dịch bù trừ hoàn Phí đã xuất hóa đơn sinh hóa đơn điều chỉnh giảm trên phần Doanh thu của nền tảng bị hoàn. Hoàn Số dư trả trước không cần hóa đơn điều chỉnh, vì khoản nạp không xuất hóa đơn GTGT (FR-118).
- Cổng Nhà bán tải được mọi chứng từ, hóa đơn và bảng kê.

#### FR-117: Đối chiếu tiền vào

Kế toán công nợ nhập sao kê của tài khoản nhận tiền nạp theo ngày hoặc theo kỳ. Hệ thống khớp từng dòng ghi có với khoản nạp (theo Mã nạp, FR-109) hoặc với thanh toán hóa đơn (theo mã hóa đơn, FR-111). Với kênh affiliate, "đã nhận tiền" cần Kế toán nhập và Owner xác nhận (FR-23). Với Mạng trực tiếp, việc khớp tự động thay cho bước đó, nên file sao kê cần người thứ hai duyệt.

**Hệ quả (kiểm thử được):**
- Mỗi file sao kê tiền vào ở trạng thái Chờ duyệt. Một Tài khoản quản trị khác người nhập duyệt file trước khi hệ thống khớp, như file đối soát ở FR-86. File chưa duyệt không cộng tiền vào Số dư trả trước, và không làm đơn nào đạt Điều kiện khả dụng (FR-25).
- Hệ thống báo các trường hợp:
  - dòng ghi có chưa khớp được khoản nạp hay hóa đơn nào;
  - khoản nạp hoặc thanh toán đã ghi mà không thấy trên sao kê;
  - tổng ghi có của kỳ lệch với số dư đầu kỳ và cuối kỳ trên sao kê;
  - hai file sao kê có khoảng ngày chồng nhau mà số liệu khác nhau.
- Mỗi trường hợp lệch tạo một mục trong hàng đợi của Kế toán công nợ và gửi cảnh báo tới Owner. Mục chưa khớp quá 3 ngày làm việc `[ASSUMPTION]` thì Owner nhận cảnh báo lần nữa. Mục chỉ đóng khi có kết luận: khớp tay có xác nhận, chuyển sang "chờ hoàn trả" (FR-109), ghi Sự cố, hoặc ghi chú giải thích, như FR-90.
- Khóa chống trùng của dòng sao kê là mã giao dịch ngân hàng (FR-109). Nhập lại cùng sao kê không tạo khớp trùng.
- Tiền chưa khớp được ghi vào tài khoản Tiền chưa xác định của Sổ cái Chủ hệ thống, không cộng vào Số dư trả trước (NFR-4).
- Đây là lớp kiểm soát chính của tiền vào khi một người giữ cả tài khoản Kế toán công nợ và tài khoản Owner (§4.2).

#### FR-118: Yêu cầu hoàn tiền cho Nhà bán trực tiếp

Mọi khoản tiền chuyển ra cho Nhà bán trực tiếp, hoặc cho người đã chuyển tiền nhầm, đi qua Yêu cầu hoàn tiền cho Nhà bán trực tiếp. Lý do của yêu cầu là một trong các loại:
- hoàn Số dư trả trước ở Ngày quyết toán (FR-109, FR-120);
- hoàn Số dư trả trước còn lại khi chuyển sang Hợp đồng đối soát, nếu Nhà bán chọn hoàn (FR-119);
- hoàn khoản nạp trùng, nạp nhầm, không được phép nhận, hoặc do bên thứ ba chuyển (FR-109);
- hoàn Tiền Nhà bán trả thừa (FR-111);
- hoàn số dư có của Hợp đồng đối soát đã chấm dứt, khi không còn hóa đơn kế tiếp (FR-108, FR-110).

**Hệ quả (kiểm thử được):**
- Yêu cầu dùng máy trạng thái và quy tắc tách quyền của FR-29: Kế toán công nợ đề xuất → Owner duyệt → Kế toán công nợ ghi Đã chuyển → *Hoàn tất* khi khớp sao kê (FR-90). Một tài khoản không làm hai bước liên tiếp. Yêu cầu có cả các nhánh *Bị từ chối*, *Chuyển thất bại* và *Bị hoàn trả* như FR-29.
- Chế độ đội nhỏ không áp dụng.
- Lúc chuyển, Kế toán công nợ nhập tên chủ tài khoản do ngân hàng trả về. Tên phải khớp tên doanh nghiệp hoặc hộ kinh doanh đã sàng lọc (FR-97). Với khoản hoàn về tài khoản nguồn, tên phải khớp tên người chuyển trên sao kê. Không khớp thì không chuyển.
- Tài khoản nhận hoàn đổi trong 7 ngày trước đó thì không tạo được yêu cầu (FR-98).
- Nội dung chuyển khoản có mã yêu cầu hoàn; FR-90 khớp theo mã này.
- Mỗi khoản hoàn sinh bút toán Nợ Tiền trả trước, Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa hoặc Tiền chưa xác định / Có Tiền gửi ngân hàng (NFR-4, addendum §K.9).
- Hoàn Số dư trả trước không cần hóa đơn điều chỉnh. Hoàn Phí đã xuất hóa đơn thì có hóa đơn điều chỉnh giảm (FR-111).
- Mọi bước được ghi Nhật ký kiểm toán (FR-75).

#### FR-120: Chấm dứt hợp đồng Nhà bán trực tiếp

Chủ Nhà bán yêu cầu chấm dứt, hoặc Quản lý Nhà bán trực tiếp đề xuất chấm dứt khi Nhà bán vi phạm. Owner duyệt. Từ ngày chấm dứt, Nhà bán ở *Đang chấm dứt*, mọi Chiến dịch sang *Đã kết thúc*, và lượt click sau ngày chấm dứt không được tính.

**Hệ quả (kiểm thử được):**
- **Ngày quyết toán** = ngày chấm dứt + cookie window dài nhất của các Chiến dịch + Thời hạn khóa đơn dài nhất + thời hạn gửi yêu cầu Giao dịch bù trừ (FR-85, FR-108).
- Trước Ngày quyết toán, đơn từ lượt click trước ngày chấm dứt vẫn được ghi nhận, tính tiền và khóa như thường. Hệ thống không nhận khoản nạp mới (FR-109).
- Tới Ngày quyết toán, hệ thống lập hóa đơn cuối hoặc bảng kê cuối, rồi tạo Yêu cầu hoàn tiền cho Nhà bán trực tiếp cho số dư còn lại (FR-118). Nhà bán còn nợ thì phần nợ đi theo hàng đợi xử lý nợ của FR-110.
- Sau Ngày quyết toán, Link sale và Mã sale của Nhà bán ngừng chuyển hướng (FR-92), và Chương trình sang *Đã đóng* (FR-88).
- Chấm dứt vì vi phạm thì Số dư trả trước được hoàn hay bị giữ còn chờ căn cứ trong hợp đồng (§13 Q42). Tới khi có căn cứ, hệ thống chỉ cho Owner chọn "hoàn".
- Nhà bán không có đơn và không đăng nhập Cổng Nhà bán trong 12 tháng `[ASSUMPTION]` thì Chủ Nhà bán được nhắc. 30 ngày sau lần nhắc `[ASSUMPTION]`, Owner nhận đề xuất chấm dứt.
- Mỗi bước được ghi Nhật ký kiểm toán (FR-75).

""",
)

# ---------- FR-112 (A8, A24, B3) ----------
d.rep(
    "- **Sub_id loại Sale:** hệ thống sinh Bút toán Hoa hồng sale ở trạng thái chờ duyệt trong Sổ hoa hồng sale của Sale đó (FR-113). Không có Bút toán nào cho Thành viên.\n",
    "- **Sub_id loại Sale:** hệ thống sinh Bút toán Hoa hồng sale ở trạng thái chờ duyệt trong Sổ hoa hồng sale của Sale đó (FR-113). Không có Bút toán nào cho Thành viên. Ngoại lệ là Đơn tự mua, ở dưới.\n",
)
d.rep(
    "- **Sub_id loại Bài đăng hoặc khách:** Hoa hồng gốc ghi doanh thu cho Chủ hệ thống, như FR-21.\n- Mọi trường hợp đều tính Phí phía Nhà bán, và Nhà bán trực tiếp trả Tổng Nhà bán trả.\n",
    "- **Sub_id loại Bài đăng hoặc khách:** Hoa hồng gốc ghi doanh thu cho Chủ hệ thống, như FR-21.\n"
    "- **Đơn tự mua:** đơn qua Link sale hoặc Mã sale mà người mua là chính Sale đó, theo quyết định của anh ngày 2026-11-26. Hệ thống nhận diện bằng cùng tài khoản, cùng số điện thoại hoặc cùng Tài khoản nhận tiền (FR-116). Đơn không tính Hoa hồng sale. Đơn được quy như Sub_id loại Thành viên của tài khoản người mua, và chia theo Chính sách hoàn tiền như nhánh Sub_id loại Thành viên. Nhà bán vẫn trả Tổng Nhà bán trả. Sale thấy lý do trên đơn (FR-101).\n"
    "  - Đơn được nhận diện là tự mua sau khi đã có Bút toán Hoa hồng sale chờ duyệt thì Bút toán đó bị đảo, và Bút toán của Thành viên được sinh theo Chính sách hoàn tiền tại Thời điểm đặt đơn.\n"
    "  - Đơn đã khóa thì việc quy lại cần Kiểm soát rủi ro duyệt. Hoa hồng sale đã chi được thu hồi bằng Bút toán Điều chỉnh âm có duyệt (FR-26).\n"
    "- Mọi đơn được tính Hoa hồng gốc đều tính Phí phía Nhà bán, và Nhà bán trực tiếp trả Tổng Nhà bán trả. Đơn chưa quy được của Mạng trực tiếp không tính Hoa hồng gốc và Phí.\n",
)
d.rep(
    "- Đơn có `channel` là mạng khác, hoặc ngoài cookie window, thì vẫn được ghi nhận, nhưng Hoa hồng gốc bằng 0 và không có Bút toán (FR-102).\n",
    "- Đơn có `channel` là mạng khác, hoặc ngoài cookie window, thì vẫn được ghi nhận, nhưng Hoa hồng gốc bằng 0, Phí trên đơn bằng 0, và không có Bút toán (FR-102).\n"
    "- Đơn sang *Bị gắn cờ* khi đã có Bút toán chờ duyệt thì Bút toán giữ ở chờ duyệt, và không chuyển khả dụng cho tới khi gỡ cờ. Phần tạm giữ ở Tài khoản trả trước giữ nguyên.\n"
    "- Đồng hồ Thời hạn khóa đơn dừng khi đơn *Bị gắn cờ*, và chạy tiếp khi gỡ cờ `[ASSUMPTION]`. Đơn *Bị gắn cờ* quá 14 ngày thì Owner nhận cảnh báo.\n"
    "- Đơn bị Kiểm soát rủi ro xác nhận gian lận, kể cả đơn đã khóa, sang Đã hủy. Hệ thống tạo Giao dịch bù trừ do nền tảng khởi tạo, hoàn cho Nhà bán Hoa hồng gốc và các Phí có cờ \"hoàn được\" (FR-108). Hoa hồng sale của đơn đó bị đảo.\n"
    "- Đơn qua Link sale hoặc Mã sale của Sale đang bị khóa được ghi nhận với Hoa hồng gốc bằng 0 và Phí trên đơn bằng 0; Nhà bán không bị thu. Mở khóa Sale không áp ngược cho đơn phát sinh trong lúc khóa.\n",
)

# ---------- FR-113 (A3, A28, B2, B4) ----------
d.rep(
    "**Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó** [M-16].\n",
    "**Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó** [M-16]. Theo mẫu ghi sổ kiểu Admitad, Hoa hồng sale là khoản nền tảng thu của Nhà bán trực tiếp để chuyển cho Sale, ghi ở Phải trả Sale (FR-111).\n",
)
d.rep(
    "Yêu cầu chi tới Tài khoản nhận tiền của Hồ sơ Sale.\n",
    "Yêu cầu chi tới Tài khoản nhận tiền của Hồ sơ Sale. Sale chưa khai Số định danh của Sale khi tới thời điểm bắt buộc thì không có Yêu cầu chi trả (FR-100).\n",
)
d.rep(
    "- Ứng trước Hoa hồng sale chưa làm ở bản đầu (§9.2) [M-17].\n",
    "- **Điều chỉnh một phần.** Với Sổ hoa hồng sale, Bút toán Điều chỉnh = Hoa hồng sale tính lại − Hoa hồng sale đã ghi. Hoa hồng sale tính lại = max(0; Hoa hồng gốc mới − Phí phía Sale tính lại theo cùng phiên bản Chính sách phí). Phí không có cờ \"hoàn được\" vẫn giữ, nhưng Hoa hồng sale tính lại không xuống dưới 0 (FR-26, FR-95 ví dụ 6).\n"
    "- **Đơn của Chương trình sàn có Sub_id loại Sale** (khi cờ \"Cho Sale lấy link\" bật, FR-85):\n"
    "  - Hoa hồng sale = Hoa hồng thực tế do kênh báo − Phí phía Sale của Chương trình (FR-94), cắt về 0 nếu âm (FR-95 ví dụ 5);\n"
    "  - Bút toán Hoa hồng sale sinh ở chờ duyệt khi kênh báo đơn, và khả dụng theo FR-25: Kế toán đã đánh dấu đơn là đã được trả trong Kỳ đối soát (FR-23). Cổng Sale hiện trạng thái \"chờ sàn trả\";\n"
    "  - thu hồi và điều chỉnh theo FR-26, với công thức điều chỉnh của Sổ hoa hồng sale ở trên;\n"
    "  - phần còn lại của Hoa hồng thực tế sau Hoa hồng sale ghi Doanh thu giữ lại;\n"
    "  - Chương trình khai \"kênh trả thẳng cho Sale\" (FR-85) thì không áp mục này.\n"
    "- Ứng trước Hoa hồng sale chưa làm ở bản đầu (§9.2) [M-17].\n",
)

# ---------- FR-114 (A29) ----------
d.rep(
    "- Sản phẩm ở vị trí có Phí hiển thị nổi bật (FR-94) mang nhãn \"Được tài trợ\" `[ASSUMPTION]`.\n",
    "- Sản phẩm ở vị trí có Phí hiển thị nổi bật (FR-94) mang nhãn \"Được tài trợ\" `[ASSUMPTION]`.\n"
    "- Cửa hàng hoàn tiền của Nhà bán trực tiếp ghi: \"Dùng mã giảm giá của người khác thì đơn có thể không được hoàn tiền\" (FR-82, FR-102).\n",
)

# ---------- FR-115 (A39, A40, A41, A54) ----------
d.rep(
    "Mục tiêu xử lý trong 24 giờ `[ASSUMPTION]`, theo mốc NĐ 248/2026 đặt cho nền tảng [M-85]. Mỗi lần xuất được ghi Nhật ký kiểm toán.\n",
    "Mục tiêu xử lý trong 24 giờ `[ASSUMPTION]`, theo mốc NĐ 248/2026 đặt cho nền tảng [M-85]. Mỗi lần xuất được ghi Nhật ký kiểm toán. Khi chưa có eKYC, Hồ sơ Sale xuất ra ghi rõ \"do Sale tự khai, chưa xác thực\".\n",
)
d.rep(
    "có giấy tờ của Sản phẩm đặc biệt (FR-80); không khai sai trạng thái đơn để né hoa hồng; khai đúng trường `channel`.\n",
    "có giấy tờ của Sản phẩm đặc biệt (FR-80); không khai sai trạng thái đơn để né hoa hồng; khai đúng trường `channel`; chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher (§5.19); không lôi kéo Sale làm việc trực tiếp ngoài nền tảng trong thời hạn hợp đồng và 12 tháng sau đó `[ASSUMPTION]`; điều khoản xử lý dữ liệu cá nhân của người mua (§7, FR-104).\n",
)

d.save()
print("s3 ok")
