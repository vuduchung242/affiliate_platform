from edlib import Doc

d = Doc("prd.md")

# ---------- §1 ----------
d.rep(
    "Chủ hệ thống chuyển khoản trực tiếp số tiền đó tới Tài khoản nhận tiền của Thành viên.",
    "Chủ hệ thống chuyển khoản trực tiếp số tiền đó tới Tài khoản nhận tiền của Thành viên, hằng tháng theo Kỳ chi trả.",
)

# ---------- UJ-1 ----------
d.rep(
    "    - Khoản này xuất hiện trong Sổ hoàn tiền.\n",
    "    - Khoản này xuất hiện trong lịch sử hoàn tiền theo từng đơn của Sổ hoàn tiền, kèm trạng thái và ngày dự kiến được chi (FR-27).\n",
)

# ---------- UJ-6 ----------
d.rep(
    "- **UJ-6. Hà xác minh và Phong phê duyệt một Yêu cầu chi trả.**\n"
    "  - **Bối cảnh:** Lan có 215.000đ Số dư khả dụng và bấm \"Yêu cầu chi trả\".\n"
    "  - **Diễn biến:**\n"
    "    - Hà (Kế toán/Đối soát) mở hàng đợi chi trả và đối chiếu các Đơn ghi nhận cấu thành số dư. Không có cờ gian lận, Hà bấm \"Xác minh\".\n"
    "    - Phong (Chủ hệ thống) xem Lô chi trả đã xác minh và phê duyệt.\n",
    "- **UJ-6. Hà xác minh và Phong phê duyệt một Yêu cầu chi trả của Kỳ chi trả tháng 12.**\n"
    "  - **Bối cảnh:** tới hết ngày chốt 15/12, Lan có 215.000đ Số dư khả dụng. Lan không bấm gì: hệ thống tự tạo Yêu cầu chi trả của kỳ cho Lan (FR-28). Lan nhận thông báo \"Ngày 20/12 bạn sẽ nhận 215.000đ về tài khoản •••• 6789\" (FR-58).\n"
    "  - **Diễn biến:**\n"
    "    - Hà (Kế toán/Đối soát) mở hàng đợi chi trả của kỳ và đối chiếu các Đơn ghi nhận cấu thành số dư. Không có cờ gian lận, Hà bấm \"Xác minh\".\n"
    "    - Phong (Chủ hệ thống) xem Lô chi trả của kỳ đã xác minh và phê duyệt.\n",
)
d.rep(
    "    - Hà chuyển khoản, nhập mã giao dịch và đánh dấu \"Đã chuyển\".\n",
    "    - Ngày 20/12, Hà chuyển khoản, nhập mã giao dịch và đánh dấu \"Đã chuyển\".\n",
)
d.rep(
    "    - Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi \"Đã chi 215.000đ\".\n",
    "    - Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi \"Đã chi 215.000đ\", và các đơn cấu thành số tiền này chuyển sang trạng thái \"đã chi ở Kỳ chi trả tháng 12\" (FR-27).\n",
)
d.rep(
    "Yêu cầu chuyển sang *Bị từ chối* với lý do \"Tên chủ tài khoản không khớp\", số tiền quay về Số dư khả dụng, và Lan nhận email cùng thông báo yêu cầu sửa Tài khoản nhận tiền.\n"
    "  - **Ngoại lệ 2:** ngân hàng báo lỗi khi chuyển. Hà đính kèm ảnh lỗi và chuyển yêu cầu sang *Chuyển thất bại*. Phong xác nhận. Số tiền quay về Số dư khả dụng, và Lan được yêu cầu kiểm tra Tài khoản nhận tiền.\n",
    "Yêu cầu chuyển sang *Bị từ chối* với lý do \"Tên chủ tài khoản không khớp\". Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau. Lan nhận email cùng thông báo kèm lý do, yêu cầu sửa Tài khoản nhận tiền (FR-29, FR-58).\n"
    "  - **Ngoại lệ 2:** ngân hàng báo lỗi khi chuyển. Hà đính kèm ảnh lỗi và chuyển yêu cầu sang *Chuyển thất bại*. Phong xác nhận. Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau, và Lan được yêu cầu kiểm tra Tài khoản nhận tiền.\n"
    "  - **Ngoại lệ 3:** ngày 17/12 Lan đổi Tài khoản nhận tiền. Yêu cầu của kỳ tháng 12 chuyển sang *Đã hủy* với lý do \"Tài khoản nhận tiền đã thay đổi\". Số tiền quay về Số dư khả dụng và được chi ở Kỳ chi trả tháng 1 tới tài khoản mới (FR-3).\n",
)

# ---------- §3 ----------
d.rep(
    "  - **Khóa chi** — Bút toán âm sinh khi Thành viên tạo Yêu cầu chi trả, để số tiền yêu cầu ra khỏi Số dư khả dụng (FR-28).",
    "  - **Khóa chi** — Bút toán âm sinh khi hệ thống tạo Yêu cầu chi trả ở thời điểm chốt của Kỳ chi trả, để số tiền yêu cầu ra khỏi Số dư khả dụng (FR-28).",
)
d.rep(
    "- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Chỉ có một mốc: Chủ hệ thống đã nhận tiền cho Kỳ đối soát chứa Đơn ghi nhận nguồn (FR-25).",
    "- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Chỉ có một mốc: Chủ hệ thống đã nhận tiền của kênh affiliate cho chính Đơn ghi nhận nguồn, tức Kế toán đã đánh dấu đơn đó là đã được trả khi đối soát (FR-23, FR-25).",
)
d.rep(
    "- **Kỳ đối soát** — một đợt kênh affiliate thanh toán cho một Chương trình: danh sách Đơn ghi nhận, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết và chênh lệch còn lại (FR-23).",
    "- **Kỳ đối soát** — một đợt kênh affiliate thanh toán cho một Chương trình: danh sách Đơn ghi nhận, đơn nào đã được kênh trả, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết và chênh lệch còn lại. Kế toán đối soát hằng tháng với báo cáo đơn của kênh (FR-23).",
)
d.rep(
    "- **Yêu cầu chi trả** — yêu cầu của Thành viên nhận toàn bộ hoặc một phần Số dư khả dụng về Tài khoản nhận tiền.\n"
    "- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh, gom lại để phê duyệt và chuyển khoản cùng lúc.\n",
    "- **Kỳ chi trả** — chu kỳ chi tiền cho Thành viên, cấu hình được; mặc định hằng tháng, **ngày chốt** là ngày 15 và **ngày chi** là ngày 20. **Thời điểm chốt** là cuối ngày chốt. Kỳ chi ngày 20 gồm các Bút toán đã khả dụng tính tới thời điểm chốt (FR-28).\n"
    "- **Yêu cầu chi trả** — yêu cầu chi toàn bộ Số dư khả dụng của một Thành viên về Tài khoản nhận tiền trong một Kỳ chi trả. Hệ thống tự tạo Yêu cầu chi trả ở thời điểm chốt cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Thành viên không tạo Yêu cầu chi trả (FR-28).\n"
    "- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh của cùng một Kỳ chi trả, gom lại để phê duyệt và chuyển khoản cùng lúc.\n",
)

# ---------- §4.1 ----------
d.rep(
    "| Mọi quyền của Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền và Đơn ghi nhận; tạo Yêu cầu chi trả; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền cho Thành viên khác |",
    "| Mọi quyền của Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền, lịch sử hoàn tiền theo từng đơn và Đơn ghi nhận; nhận chi trả tự động theo Kỳ chi trả; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền cho Thành viên khác; tự tạo Yêu cầu chi trả (hệ thống tự tạo theo Kỳ chi trả, FR-28) |",
)

# ---------- §4.2 ----------
d.rep(
    "Tỉ giá quy đổi, quy tắc thuế, ngưỡng chi trả và Điều chỉnh, thời hạn thu hồi |",
    "Tỉ giá quy đổi, quy tắc thuế, ngưỡng chi trả và Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi |",
)
d.rep(
    "| Ghi nhận tiền kênh đã trả cho Kỳ đối soát (FR-23) |",
    "| Ghi nhận tiền kênh đã trả cho Kỳ đối soát và đánh dấu đơn đã được trả (FR-23) |",
)
d.rep(
    "Tỉ giá quy đổi, quy tắc thuế (FR-89), ngưỡng chi trả (FR-28),",
    "Tỉ giá quy đổi, quy tắc thuế (FR-89), ngưỡng chi trả và lịch Kỳ chi trả (FR-28) `[ASSUMPTION]`,",
)

# ---------- §5.1 / FR-2 / FR-3 / FR-4 ----------
d.rep(
    "- Với cấu hình \"trước Yêu cầu chi trả đầu tiên\", Thành viên chưa khai vẫn dùng được mọi tính năng khác. Khi bấm \"Yêu cầu chi trả\", hệ thống dẫn tới màn hình khai trước (FR-28).",
    "- Với cấu hình \"trước Yêu cầu chi trả đầu tiên\", Thành viên chưa khai vẫn dùng được mọi tính năng khác. Khi Số dư khả dụng lần đầu đạt ngưỡng tối thiểu, Thành viên nhận thông báo nhắc khai Tài khoản nhận tiền, kèm ngày chốt của Kỳ chi trả tới. Tới thời điểm chốt mà chưa khai thì hệ thống không tạo Yêu cầu chi trả, và số dư được cộng dồn sang kỳ sau (FR-28).",
)
d.rep(
    "- Sau khi đổi, hệ thống không tạo được Yêu cầu chi trả tới tài khoản mới trong 48 giờ `[ASSUMPTION]`.\n"
    "- Đổi Tài khoản nhận tiền khi đang có Yêu cầu chi trả chưa *Đã chuyển* thì yêu cầu đó chuyển sang *Bị từ chối* với lý do \"Tài khoản nhận tiền đã thay đổi\". Số tiền trả về Số dư khả dụng. File hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-30).\n",
    "- Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt `[ASSUMPTION]` thì Kỳ chi trả đó chưa chi tới tài khoản mới: hệ thống không tạo Yêu cầu chi trả cho Thành viên ở kỳ đó, và Số dư khả dụng được cộng dồn sang kỳ sau (FR-28). Ví dụ: với ngày chốt 15, tài khoản đổi lúc 10:00 ngày 14 thì kỳ ngày 20 không chi.\n"
    "- Đổi Tài khoản nhận tiền sau thời điểm chốt mà trước khi yêu cầu của kỳ sang *Đã chuyển* thì yêu cầu đó chuyển sang *Đã hủy* với lý do \"Tài khoản nhận tiền đã thay đổi\". Số tiền trả về Số dư khả dụng và đi vào kỳ sau. File hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-29, FR-30).\n",
)
d.rep(
    "  - tạo một Yêu cầu chi trả cuối, không áp ngưỡng tối thiểu của FR-28;\n",
    "  - nhận chi số dư đó: hệ thống tạo Yêu cầu chi trả cuối ở thời điểm chốt của Kỳ chi trả kế tiếp, không áp ngưỡng tối thiểu của FR-28;\n",
)
d.rep(
    "- Số dư chờ duyệt không chặn xóa. Thành viên chọn nhận chi khi các Bút toán đó khả dụng, hoặc từ bỏ.",
    "- Số dư chờ duyệt không chặn xóa. Thành viên chọn nhận chi khi các Bút toán đó khả dụng, ở Kỳ chi trả kế tiếp và không áp ngưỡng tối thiểu, hoặc từ bỏ.",
)

# ---------- FR-23 ----------
d.rep(
    "Mỗi lần kênh affiliate thanh toán cho một Chương trình được ghi thành một Kỳ đối soát, gồm: danh sách Đơn ghi nhận, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí của kênh), và chênh lệch còn lại.\n",
    "Mỗi lần kênh affiliate thanh toán cho một Chương trình được ghi thành một Kỳ đối soát, gồm: danh sách Đơn ghi nhận, đơn nào đã được kênh trả, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí của kênh), và chênh lệch còn lại. Kế toán đối soát hằng tháng với báo cáo đơn của kênh, và đánh dấu từng đơn đã được trả.\n",
)
d.rep(
    "- Ghi nhận đã nhận tiền cho một Kỳ đối soát cần Kế toán nhập và một tài khoản Owner xác nhận. Đây là sự kiện làm Bút toán đạt Điều kiện khả dụng (FR-25).\n"
    "- Nhận đủ thì mọi Bút toán của các Đơn ghi nhận Đã duyệt trong kỳ khả dụng. Nhận một phần thì chỉ đơn được kênh xác nhận đã trả mới khả dụng; đơn còn lại giữ ở chờ duyệt và chuyển sang kỳ sau.\n",
    "- Kế toán phân bổ số thực nhận cho từng Đơn ghi nhận theo báo cáo đơn của kênh, và đánh dấu đơn nào đã được trả. Ghi nhận này cần Kế toán nhập và một tài khoản Owner xác nhận. Đơn được đánh dấu đã trả là sự kiện làm Bút toán của đơn đó đạt Điều kiện khả dụng (FR-25).\n"
    "- Đơn Đã duyệt đã khớp với khoản kênh trả thì khả dụng, kể cả khi kênh trả thiếu cho các đơn khác trong cùng Kỳ đối soát. Đơn chưa xác nhận được là đã trả giữ ở chờ duyệt, chuyển sang Kỳ đối soát sau, và vì vậy chờ Kỳ chi trả sau (FR-28).\n"
    "- Ba ngày trước ngày chốt của Kỳ chi trả, Kế toán nhận nhắc việc về các Kỳ đối soát đã nhận tiền mà chưa phân bổ xong `[ASSUMPTION]`.\n",
)

# ---------- §5.7 mô tả ----------
d.rep(
    "- Khi Số dư khả dụng đạt ngưỡng tối thiểu, Thành viên tạo được Yêu cầu chi trả về Tài khoản nhận tiền.\n",
    "- Chi trả chạy tự động theo Kỳ chi trả hằng tháng (mặc định chốt ngày 15, chi ngày 20). Ở thời điểm chốt, hệ thống tự tạo Yêu cầu chi trả cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Thành viên không bấm rút tiền.\n"
    "- Thành viên xem lịch sử hoàn tiền theo từng đơn: đơn nào chờ duyệt, chờ kênh trả, đã khả dụng, đã chi ở Kỳ chi trả nào, hay bị hủy.\n",
)

# ---------- FR-25 ----------
d.rep(
    "Bút toán có Đơn ghi nhận nguồn chuyển từ chờ duyệt sang khả dụng khi Chủ hệ thống đã nhận tiền cho Kỳ đối soát chứa đơn đó (FR-23). Đây là Điều kiện khả dụng duy nhất, áp cho mọi Chương trình.",
    "Bút toán có Đơn ghi nhận nguồn chuyển từ chờ duyệt sang khả dụng khi Chủ hệ thống đã nhận tiền của kênh cho chính đơn đó, tức Kế toán đã đánh dấu đơn là đã được trả trong một Kỳ đối soát (FR-23). Đây là Điều kiện khả dụng duy nhất, áp cho mọi Chương trình.",
)
d.rep(
    "- Bút toán chỉ khả dụng khi đơn nguồn ở Đã duyệt và nằm trong một Kỳ đối soát đã được ghi nhận nhận tiền. Kỳ đối soát nhận một phần thì áp theo FR-23.",
    "- Bút toán chỉ khả dụng khi đơn nguồn ở Đã duyệt và đã được đánh dấu là đã được trả. Kênh trả thiếu cho một Kỳ đối soát không giữ lại Bút toán của các đơn đã khớp trong kỳ đó (FR-23).\n"
    "- Bút toán khả dụng sau thời điểm chốt được chi ở Kỳ chi trả sau (FR-28).",
)

# ---------- FR-26 ----------
d.rep(
    "- Bút toán âm được trừ vào Số dư khả dụng.\n",
    "- Bút toán âm được trừ vào Số dư khả dụng. Khi thu hồi đến sau khi đơn đã được chi, Bút toán Điều chỉnh âm hoặc Bút toán đảo trừ vào Yêu cầu chi trả của Kỳ chi trả sau (FR-28).\n",
)

# ---------- FR-27 ----------
d.rep(
    "Thành viên xem ba con số tổng (Số dư chờ duyệt, Số dư khả dụng, Đã chi) và danh sách Bút toán, lọc theo loại và trạng thái. Mỗi Bút toán liên kết tới Đơn ghi nhận hoặc Chính sách nguồn.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n",
    "Thành viên xem ba con số tổng (Số dư chờ duyệt, Số dư khả dụng, Đã chi) và danh sách Bút toán, lọc theo loại và trạng thái. Mỗi Bút toán liên kết tới Đơn ghi nhận hoặc Chính sách nguồn.\n"
    "\n"
    "Trang Sổ hoàn tiền có **lịch sử hoàn tiền theo từng đơn**. Mỗi Đơn ghi nhận hiển thị:\n"
    "- trạng thái hoàn tiền, một trong năm trạng thái:\n"
    "  - *chờ duyệt*: Trạng thái đơn là Chờ duyệt hoặc Bị gắn cờ;\n"
    "  - *đã duyệt, chờ kênh trả*: Trạng thái đơn là Đã duyệt, chưa đạt Điều kiện khả dụng;\n"
    "  - *đã khả dụng*: đã đạt Điều kiện khả dụng, chờ Kỳ chi trả;\n"
    "  - *đã chi ở Kỳ chi trả [tháng]*: số tiền đã nằm trong một Yêu cầu chi trả Đã chuyển hoặc Hoàn tất;\n"
    "  - *bị hủy*: Trạng thái đơn là Đã hủy hoặc Bị thu hồi, kèm lý do nếu kênh affiliate cung cấp;\n"
    "- số tiền, tách Hoàn tiền đơn và Thưởng khuyến mại nếu có;\n"
    "- ngày dự kiến được chi.\n"
    "\n"
    "Nhãn hiển thị do UX chọn, ví dụ \"chờ sàn duyệt\" cho Sàn TMĐT.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Thành viên thấy ngày chốt và ngày chi của Kỳ chi trả tới, số tiền dự kiến của kỳ đó, và Số dư khả dụng hiện có đã đạt ngưỡng tối thiểu chưa (FR-28).\n"
    "- Ngày dự kiến được chi là ngày chi của Kỳ chi trả đầu tiên có thời điểm chốt sau ngày dự kiến khả dụng. Với đơn đã khả dụng, đó là ngày chi của kỳ tới. Trang ghi rõ đây là ước tính, và Số dư khả dụng dưới ngưỡng thì được cộng dồn sang kỳ sau.\n"
    "- Thưởng giới thiệu mà Thành viên nhận từ đơn của Người được giới thiệu hiện thành dòng riêng trong lịch sử, cùng trạng thái và ngày dự kiến được chi, nhưng không hiện chi tiết đơn hay giá trị đơn (FR-40) `[ASSUMPTION]`.\n"
    "- Một Bút toán Điều chỉnh âm trừ vào kỳ sau (FR-26) hiện trên dòng của đơn liên quan và trên Yêu cầu chi trả của kỳ bị trừ.\n",
)

# ---------- FR-28 ----------
d.rep(
    "#### FR-28: Tạo Yêu cầu chi trả\n"
    "\n"
    "Thành viên tạo Yêu cầu chi trả cho toàn bộ hoặc một phần Số dư khả dụng, khi số tiền từ ngưỡng tối thiểu cấu hình trở lên (mặc định 50.000đ `[ASSUMPTION]`).\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Mỗi Thành viên có tối đa một Yêu cầu chi trả đang mở.\n"
    "- Kiểm tra \"một yêu cầu đang mở\" và khóa số tiền là một thao tác nguyên tử. Thao tác tạo yêu cầu idempotent theo khóa phía client, nên bấm hai lần không tạo hai yêu cầu.\n"
    "- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo, bằng Bút toán Khóa chi.\n"
    "- Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền tại lúc tạo. File chuyển khoản, mã QR (FR-30) và việc kiểm tên (FR-29) dùng bản sao này.\n"
    "- Hệ thống chặn tạo yêu cầu trong các trường hợp:\n"
    "  - Thành viên chưa khai Tài khoản nhận tiền (FR-2); hệ thống dẫn tới màn hình khai;\n"
    "  - Tài khoản nhận tiền đang trong thời gian chờ ở FR-3;\n"
    "  - Thành viên đang bị gắn cờ gian lận ở mức chặn chi (FR-70);\n"
    "  - Thành viên đang bị khóa.\n"
    "- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại, cùng số tiền thực chuyển, Khấu trừ thuế và Phí chuyển khoản nếu có (FR-29, FR-89).\n"
    "- Ngưỡng tối thiểu là thay đổi cấu hình tài chính (§4.2).\n",
    "#### FR-28: Tự tạo Yêu cầu chi trả theo Kỳ chi trả\n"
    "\n"
    "Ở thời điểm chốt của mỗi Kỳ chi trả, hệ thống tự tạo một Yêu cầu chi trả cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu cấu hình trở lên (mặc định 50.000đ `[ASSUMPTION]`). Số tiền yêu cầu là toàn bộ Số dư khả dụng tại thời điểm chốt. Thành viên không tạo Yêu cầu chi trả và không bấm rút tiền.\n"
    "\n"
    "Kỳ chi trả cấu hình được. Mặc định hằng tháng: ngày chốt là ngày 15, ngày chi là ngày 20.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Thời điểm chốt là 23:59:59 ngày chốt, giờ Asia/Ho_Chi_Minh `[ASSUMPTION]`. Yêu cầu chi trả của kỳ gồm các Bút toán đã khả dụng tính tới thời điểm chốt. Bút toán khả dụng sau thời điểm chốt đi vào kỳ sau.\n"
    "- Số dư khả dụng dưới ngưỡng tối thiểu thì kỳ đó không có Yêu cầu chi trả. Số dư được cộng dồn sang kỳ sau.\n"
    "- Mỗi Thành viên có tối đa một Yêu cầu chi trả cho mỗi Kỳ chi trả, và tối đa một Yêu cầu chi trả đang mở. Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới cho Thành viên đó; số dư được cộng dồn sang kỳ sau `[ASSUMPTION]`.\n"
    "- Tác vụ chốt idempotent theo cặp (Thành viên, Kỳ chi trả): chạy lại không tạo yêu cầu thứ hai. Kiểm tra điều kiện và khóa số tiền là một thao tác nguyên tử.\n"
    "- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo, bằng Bút toán Khóa chi.\n"
    "- Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt. File chuyển khoản, mã QR (FR-30) và việc kiểm tên (FR-29) dùng bản sao này. Thành viên đổi Tài khoản nhận tiền sau thời điểm chốt mà trước khi yêu cầu sang Đã chuyển thì yêu cầu bị hủy; số tiền trả về Số dư khả dụng và đi vào kỳ sau (FR-3, FR-29).\n"
    "- Hệ thống không tạo yêu cầu cho Thành viên trong các trường hợp sau. Số dư được cộng dồn sang kỳ sau, và Thành viên nhận thông báo kèm lý do (FR-58):\n"
    "  - Thành viên chưa khai Tài khoản nhận tiền (FR-2);\n"
    "  - Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt (FR-3);\n"
    "  - Tài khoản nhận tiền đang mang nhãn \"cần kiểm tra\" (FR-29);\n"
    "  - Thành viên đang bị gắn cờ gian lận ở mức chặn chi (FR-70);\n"
    "  - Thành viên đang bị khóa (FR-72);\n"
    "  - Công tắc Yêu cầu chi trả đang tắt (FR-91).\n"
    "- Lô chi trả là lô của Kỳ chi trả: mỗi Lô chi trả thuộc đúng một Kỳ chi trả (FR-29).\n"
    "- Ngày chi là ngày Kế toán chuyển khoản các yêu cầu Đã phê duyệt của kỳ. Ngày chi rơi vào ngày nghỉ thì lùi sang ngày làm việc kế tiếp `[ASSUMPTION]`.\n"
    "- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại, cùng số tiền thực chuyển, Khấu trừ thuế và Phí chuyển khoản nếu có (FR-29, FR-89).\n"
    "- Bút toán âm sinh sau khi đã chi (thu hồi, Điều chỉnh âm) trừ vào Số dư khả dụng, nên trừ vào Yêu cầu chi trả của kỳ sau (FR-26).\n"
    "- Ngưỡng tối thiểu và lịch Kỳ chi trả là thay đổi cấu hình tài chính (§4.2). Lịch mới chỉ áp từ kỳ chưa tới thời điểm chốt.\n",
)

# ---------- FR-29 ----------
d.rep(
    "| — | Mới | Thành viên (FR-28) | Khóa chi | Thành viên |\n"
    "| Mới | Đã hủy | Thành viên hủy trước khi xác minh `[ASSUMPTION]` | Bút toán đảo của Khóa chi | Thành viên |\n",
    "| — | Mới | Hệ thống, ở thời điểm chốt của Kỳ chi trả (FR-28) | Khóa chi | Thành viên, kèm số tiền, Tài khoản nhận tiền dạng che và ngày chi |\n"
    "| Mới, Đã xác minh, Cần xác minh lại, Đã phê duyệt | Đã hủy | Hệ thống, khi Thành viên đổi Tài khoản nhận tiền sau thời điểm chốt (FR-3), lý do \"Tài khoản nhận tiền đã thay đổi\" | Bút toán đảo của Khóa chi | Thành viên |\n",
)
d.rep(
    "| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc; hoặc hệ thống, khi Thành viên đổi Tài khoản nhận tiền (FR-3) | Bút toán đảo của Khóa chi | Thành viên |",
    "| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc | Bút toán đảo của Khóa chi | Thành viên, kèm lý do |",
)
d.rep(
    "| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm \"Tên chủ tài khoản không khớp\"; hoặc hệ thống, với lý do \"Tài khoản nhận tiền đã thay đổi\" (FR-3) | Bút toán đảo của Khóa chi | Thành viên, qua email (nếu có) và kênh thông báo |",
    "| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm \"Tên chủ tài khoản không khớp\" | Bút toán đảo của Khóa chi | Thành viên, kèm lý do, qua email (nếu có) và kênh thông báo |",
)
d.rep(
    "Lô chi trả có các trạng thái *Đang soạn*, *Chờ phê duyệt*, *Đã phê duyệt* và *Bị trả lại*. Kế toán gom các yêu cầu Đã xác minh vào một Lô chi trả rồi gửi phê duyệt `[ASSUMPTION]`.",
    "Lô chi trả có các trạng thái *Đang soạn*, *Chờ phê duyệt*, *Đã phê duyệt* và *Bị trả lại*. Mỗi Lô chi trả thuộc đúng một Kỳ chi trả; một kỳ có một hoặc nhiều lô. Kế toán gom các yêu cầu Đã xác minh của kỳ vào Lô chi trả của kỳ rồi gửi phê duyệt `[ASSUMPTION]`.",
)
d.rep(
    "  - Không khớp thì Kế toán không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do \"Tên chủ tài khoản không khớp\", số tiền trả về Số dư khả dụng, và Thành viên nhận email (nếu đã xác thực email) cùng thông báo yêu cầu sửa Tài khoản nhận tiền.\n",
    "  - Không khớp thì Kế toán không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do \"Tên chủ tài khoản không khớp\", số tiền trả về Số dư khả dụng, và Thành viên nhận email (nếu đã xác thực email) cùng thông báo yêu cầu sửa Tài khoản nhận tiền.\n"
    "  - Tài khoản nhận tiền bị từ chối vì tên không khớp, hoặc có yêu cầu *Chuyển thất bại*, mang nhãn \"cần kiểm tra\". Hệ thống không tạo Yêu cầu chi trả cho Thành viên cho tới khi Thành viên sửa hoặc xác nhận lại Tài khoản nhận tiền (FR-28) `[ASSUMPTION]`.\n",
)
d.rep(
    "- Phí chuyển khoản: nếu Thành viên chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện cho Thành viên trước khi gửi yêu cầu;",
    "- Phí chuyển khoản: nếu Thành viên chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện cho Thành viên trên trang Sổ hoàn tiền trước thời điểm chốt (FR-27);",
)
d.rep(
    "- Yêu cầu Đã phê duyệt quá 3 ngày làm việc mà chưa chuyển thì Owner nhận cảnh báo `[ASSUMPTION]`.\n",
    "- Yêu cầu Bị từ chối, Đã hủy, Chuyển thất bại hoặc Bị hoàn trả trả số tiền về Số dư khả dụng. Số tiền đó đi vào Kỳ chi trả sau (FR-28).\n"
    "- Cuối ngày chi, yêu cầu nào của kỳ chưa *Đã chuyển* làm Owner và Kế toán nhận cảnh báo. Đây là số liệu của SM-4.\n",
)

# ---------- FR-89 ----------
d.rep(
    "- Khi quy tắc bật, với Yêu cầu chi trả từ ngưỡng trở lên, hệ thống tính số tiền khấu trừ và số tiền thực chuyển. Thành viên thấy cả hai con số trước khi gửi yêu cầu.",
    "- Khi quy tắc bật, khấu trừ tính trên mỗi Yêu cầu chi trả của kỳ. Với yêu cầu từ ngưỡng trở lên, hệ thống tính số tiền khấu trừ và số tiền thực chuyển lúc tạo yêu cầu. Thành viên thấy cả hai con số từ lúc yêu cầu được tạo (FR-27, FR-58).",
)
d.rep(
    "- Quy tắc thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số Thành viên đã thấy lúc gửi yêu cầu, yêu cầu bị gỡ khỏi lô, chuyển sang Cần xác minh lại, và Thành viên phải xác nhận số mới trước khi Kế toán xác minh lại.\n"
    "- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Cửa sổ gộp để tính ngưỡng là tham số: ngày, tuần, tháng hoặc lũy kế năm (mặc định ngày `[ASSUMPTION: cách gộp cần kế toán xác nhận, §13 Q2]`). Khi tổng Yêu cầu chi trả của một Thành viên trong cửa sổ từ ngưỡng trở lên, Kế toán và Kiểm soát rủi ro nhận cảnh báo.\n",
    "- Quy tắc thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu, yêu cầu bị gỡ khỏi lô, hệ thống tính lại, yêu cầu chuyển sang Cần xác minh lại, và Thành viên nhận thông báo số mới. Thành viên không phải xác nhận.\n"
    "- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Mỗi Thành viên có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28), nên không có nhiều yêu cầu trong cùng một kỳ để gộp.\n",
)

# ---------- FR-90 ----------
d.rep(
    "Kế toán nhập sao kê của tài khoản ngân hàng chi trả theo kỳ.",
    "Kế toán nhập sao kê của tài khoản ngân hàng chi trả theo Kỳ chi trả.",
)

# ---------- FR-57 / FR-58 ----------
d.rep(
    "- Yêu cầu chi trả đổi trạng thái;\n",
    "- Yêu cầu chi trả được tạo ở thời điểm chốt, hoặc không được tạo kèm lý do;\n"
    "- Yêu cầu chi trả đổi trạng thái;\n",
)
d.rep(
    "Hệ thống gửi thông báo khi Đơn ghi nhận mới xuất hiện, khi Trạng thái đơn đổi, và khi Yêu cầu chi trả đổi trạng thái. Thông báo có số tiền và link tới chi tiết.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn `[ASSUMPTION]`.\n",
    "Hệ thống gửi thông báo khi Đơn ghi nhận mới xuất hiện, khi Trạng thái đơn đổi, và theo các mốc của Kỳ chi trả. Thông báo có số tiền và link tới chi tiết.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn `[ASSUMPTION]`.\n"
    "- **Báo trước ngày chi:** khi Yêu cầu chi trả được tạo ở thời điểm chốt, Thành viên nhận thông báo kèm số tiền thực chuyển, Tài khoản nhận tiền dạng che và ngày chi. Thông báo nhắc Thành viên rằng đổi Tài khoản nhận tiền trước ngày chi sẽ làm yêu cầu kỳ này bị hủy (FR-3).\n"
    "- **Báo khi đã chuyển:** khi yêu cầu sang Đã chuyển, Thành viên nhận thông báo kèm số tiền thực chuyển và mã giao dịch.\n"
    "- **Báo khi bị từ chối:** khi yêu cầu sang Bị từ chối, Chuyển thất bại hoặc Đã hủy, Thành viên nhận thông báo kèm lý do (ví dụ \"Tên chủ tài khoản không khớp\"), việc cần làm, và Kỳ chi trả mà số tiền sẽ đi vào.\n"
    "- Thành viên có Số dư khả dụng đạt ngưỡng mà không được tạo yêu cầu ở thời điểm chốt (FR-28) nhận thông báo kèm lý do.\n",
)

# ---------- FR-63 ----------
d.rep(
    "Thành viên từ chối điều khoản mới thì tài khoản chuyển sang chế độ chỉ xem, và chỉ tạo được Yêu cầu chi trả cuối như FR-4.",
    "Thành viên từ chối điều khoản mới thì tài khoản chuyển sang chế độ chỉ xem. Số dư khả dụng vẫn được chi bằng Yêu cầu chi trả cuối như FR-4.",
)

# ---------- FR-70 / FR-72 ----------
d.rep(
    "  - **Chặn chi:** trùng Tài khoản nhận tiền hoặc số điện thoại. Yêu cầu chi trả bị chặn cho tới khi Kiểm soát rủi ro xem xét.",
    "  - **Chặn chi:** trùng Tài khoản nhận tiền hoặc số điện thoại. Hệ thống không tạo Yêu cầu chi trả cho Thành viên đó cho tới khi Kiểm soát rủi ro xem xét (FR-28).",
)
d.rep(
    "- Thành viên bị khóa không tạo được Link hoàn tiền mới và không tạo được Yêu cầu chi trả. Thành viên vẫn xem được Sổ hoàn tiền và gửi được Khiếu nại.",
    "- Thành viên bị khóa không tạo được Link hoàn tiền mới, và hệ thống không tạo Yêu cầu chi trả cho Thành viên đó (FR-28). Thành viên vẫn xem được Sổ hoàn tiền và gửi được Khiếu nại.",
)

# ---------- FR-74 ----------
d.rep(
    "- báo cáo chi trả theo Thành viên, theo tháng và theo năm (tên chủ tài khoản, số tiền, ngày chi);",
    "- báo cáo chi trả theo Thành viên, theo Kỳ chi trả và theo năm (tên chủ tài khoản, số tiền, ngày chi);",
)

# ---------- FR-91 ----------
d.rep(
    "- Tắt Yêu cầu chi trả không ảnh hưởng tới việc ghi Bút toán. Thành viên thấy thông báo \"tạm ngưng nhận Yêu cầu chi trả\".",
    "- Khi công tắc Yêu cầu chi trả tắt, hệ thống không tạo Yêu cầu chi trả ở thời điểm chốt, và Số dư khả dụng được cộng dồn sang kỳ sau (FR-28). Việc ghi Bút toán không bị ảnh hưởng. Thành viên thấy thông báo \"tạm ngưng chi trả\".",
)

# ---------- NFR ----------
d.rep(
    "  - Đáp ứng WCAG 2.1 mức AA cho các luồng chính: chuyển đổi link, Sổ hoàn tiền, Yêu cầu chi trả.",
    "  - Đáp ứng WCAG 2.1 mức AA cho các luồng chính: chuyển đổi link, Sổ hoàn tiền (gồm lịch sử hoàn tiền theo từng đơn và Yêu cầu chi trả).",
)
d.rep(
    "Dùng \"Yêu cầu chi trả\" thay cho \"rút tiền\" (§7).",
    "Dùng \"chi trả\" và \"Yêu cầu chi trả\" thay cho \"rút tiền\"; Thành viên không có thao tác rút tiền (FR-28, §7).",
)

# ---------- §9.3 ----------
d.rep(
    "| Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; Yêu cầu chi trả tắt (FR-91) |",
    "| Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; công tắc Yêu cầu chi trả tắt, nên không tạo Yêu cầu chi trả ở thời điểm chốt và Số dư khả dụng cộng dồn (FR-28, FR-91) |",
)
d.rep(
    "| Chi tiền thật | Chủ hệ thống | Yêu cầu chi trả tắt (FR-91) |",
    "| Chi tiền thật | Chủ hệ thống | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |",
)
d.rep(
    "| Chi tiền thật | Kế toán | Yêu cầu chi trả tắt (FR-91) |",
    "| Chi tiền thật | Kế toán | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |",
)

# ---------- §10 ----------
d.rep(
    "| R-9 | Dòng tiền: bị thu hồi sau khi đã chi, hoặc kênh affiliate trả thiếu cho một Kỳ đối soát | Trung bình | Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền cho Kỳ đối soát (FR-23, FR-25);",
    "| R-9 | Dòng tiền: bị thu hồi sau khi đã chi, hoặc kênh affiliate trả thiếu cho một Kỳ đối soát | Trung bình | Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền của kênh cho chính đơn đó; Kế toán phân bổ theo từng đơn, đơn chưa xác nhận đã trả chờ Kỳ chi trả sau (FR-23, FR-25, FR-28); thu hồi sau khi đã chi trừ vào kỳ sau (FR-26, FR-28);",
)
d.rep(
    "| FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi (§13 Q2) |",
    "| FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi; mỗi Thành viên có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28, §13 Q2) |",
)
d.rep(
    "Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền và bị từ chối khi tài khoản đổi (FR-3, FR-28);",
    "Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt và bị hủy khi tài khoản đổi trước lúc chuyển; tài khoản đổi trong 48 giờ trước thời điểm chốt thì kỳ đó chưa chi tới tài khoản mới (FR-3, FR-28); thông báo lúc tạo yêu cầu hiện tài khoản nhận dạng che (FR-58);",
)

# ---------- §11 SM-4 ----------
d.rep(
    "- **SM-4: Thời gian xử lý Yêu cầu chi trả.** Đo từ Mới tới Đã chuyển. Mục tiêu p90 ≤ 3 ngày làm việc. Đo FR-29.",
    "- **SM-4: Tỉ lệ chi đúng ngày.** Tỉ lệ Yêu cầu chi trả của một Kỳ chi trả được chuyển (Đã chuyển) đúng ngày chi của kỳ, trên tổng Yêu cầu chi trả của kỳ trừ các yêu cầu Bị từ chối hoặc Đã hủy. Mục tiêu ≥ 95% `[ASSUMPTION]`. Đo FR-28, FR-29.",
)

# ---------- §13 ----------
d.rep(
    "Nếu có, nhiều Yêu cầu chi trả trong cùng ngày có phải gộp lại để tính ngưỡng không?",
    "Nếu có, tính ngưỡng trên mỗi Yêu cầu chi trả của Kỳ chi trả (mỗi Thành viên một yêu cầu mỗi kỳ, FR-89) có đủ không, hay phải gộp theo năm?",
)
d.rep(
    "Gộp thêm: cửa sổ gộp ngưỡng (ngày, tuần, tháng, lũy kế năm; FR-89); cần thông tin định danh",
    "Gộp thêm: cần thông tin định danh",
)
d.rep(
    "10. **Ngưỡng chi trả tối thiểu, phí chuyển khoản** (ai chịu), tần suất chi (theo yêu cầu hay theo lịch cố định). Cách ghi sổ đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Yêu cầu chi trả.",
    "10. **Ngưỡng chi trả tối thiểu và phí chuyển khoản** (ai chịu). Tần suất chi đã chốt: Kỳ chi trả hằng tháng, chốt ngày 15, chi ngày 20, hệ thống tự tạo Yêu cầu chi trả (quyết định ngày 2026-11-18, FR-28). Cách ghi sổ phí đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Sổ hoàn tiền.",
)

d.save()
print("s3 ok")
