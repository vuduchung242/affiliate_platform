# s1: §2.3 UJ-9/10/11, §3 Thuật ngữ, §4 Tác nhân & vai trò
from edlib import Doc

d = Doc("prd.md")

# ---------- §2.3 UJ-9 (B1, B2, A4, A16, A46, A47) ----------
d.rep(
    "  - **Phụ thuộc:** ứng dụng Haravan của nền tảng đã phát hành (FR-104, §9.3 ĐK-15).\n",
    "  - **Phụ thuộc:** ứng dụng Haravan của nền tảng đã phát hành (FR-104, §9.3 ĐK-15). Công tắc Tài khoản trả trước bật từ ngày ra mắt, và chỉ tắt khi có ý kiến pháp lý bất lợi (FR-91, FR-109, §9.3 ĐK-12). Cookie window chị Mai thấy là cookie window thực tế của ứng dụng Haravan, theo kết quả spike ở §13 Q33 (FR-102, FR-104).\n",
)
d.rep(
    "    - Chị chọn Tài khoản trả trước và quét VietQR nạp 5.000.000đ. Số dư trả trước cập nhật khi khoản nạp được khớp theo Mã nạp, và Cổng Nhà bán có hóa đơn của lần nạp (FR-109, FR-111).\n",
    "    - Chị đã chọn Tài khoản trả trước lúc đăng ký. Sau khi Owner duyệt mở, chị quét VietQR nạp 5.000.000đ. Số dư trả trước cập nhật khi khoản nạp được khớp theo Mã nạp, và Cổng Nhà bán có chứng từ của lần nạp (FR-109, FR-111).\n",
)
d.rep(
    "  - **Kết thúc:** hết 14 ngày không có hủy, đơn tự duyệt, và 60.000đ được trừ khỏi Số dư trả trước.\n",
    "  - **Kết thúc:** hết 14 ngày không có hủy, đơn tự duyệt, và 60.000đ cùng thuế GTGT trên phí dịch vụ được trừ khỏi Số dư trả trước. Cuối tháng, hóa đơn GTGT của chị chỉ ghi phí dịch vụ; 50.000đ hoa hồng là khoản nền tảng thu để chuyển cho Sale (FR-95, FR-111).\n",
)
d.rep(
    "Chị chưa nạp thêm, số dư còn dùng được về 0, và Chiến dịch tự dừng.",
    "Chị chưa nạp thêm, phần còn dùng được không đủ tạm giữ cho một đơn mới, và Chiến dịch tự dừng.",
)

# ---------- UJ-10 (A46, B3, B4) ----------
d.rep(
    "  - **Kết thúc:** đơn tự duyệt và được trừ vào Số dư trả trước của shop, nên Hoa hồng sale của Vy khả dụng ngay. Tới thời điểm chốt của Kỳ chi trả, Sổ hoa hồng sale của Vy có 260.000đ Số dư khả dụng, từ ngưỡng 200.000đ trở lên, nên hệ thống tự tạo Yêu cầu chi trả (FR-28, FR-113).\n",
    "  - **Kết thúc:** đơn tự duyệt và được trừ vào Số dư trả trước của shop, nên Hoa hồng sale của Vy khả dụng ngay. Sau nhiều đơn trong tháng, tới thời điểm chốt của Kỳ chi trả, Sổ hoa hồng sale của Vy có 260.000đ Số dư khả dụng, từ ngưỡng 200.000đ trở lên. Vy đã khai số CCCD khi được nhắc trước Yêu cầu chi trả đầu tiên, nên hệ thống tự tạo Yêu cầu chi trả (FR-28, FR-100, FR-113).\n",
)
d.rep(
    "  - **Ngoại lệ:** nếu shop dùng Hợp đồng đối soát và chưa trả hóa đơn tháng, Hoa hồng sale của Vy hiện *Chờ nhãn hàng thanh toán* và chưa vào Kỳ chi trả nào (FR-110, FR-113).\n",
    "  - **Ngoại lệ:**\n"
    "    - Nếu shop dùng Hợp đồng đối soát và chưa trả hóa đơn tháng, Hoa hồng sale của Vy hiện *Chờ nhãn hàng thanh toán* và chưa vào Kỳ chi trả nào (FR-110, FR-113).\n"
    "    - Vy tự mua một hộp trà qua Link sale của mình. Đơn không tính Hoa hồng sale. Đơn được tính như Vy mua qua app hoàn tiền, và Vy nhận Hoàn tiền đơn theo Chính sách hoàn tiền. Cổng Sale ghi lý do trên đơn (FR-112, FR-116).\n"
    "\n"
    "- **UJ-11. Anh Tú xử lý một đơn bị hủy sai.**\n"
    "  - **Bối cảnh:** anh Tú giữ Vai trò Quản lý Nhà bán trực tiếp. Shop trà của chị Mai hủy một đơn của Vy với lý do \"trả hàng\", nhưng người mua nói với Vy là đã nhận hàng.\n"
    "  - **Diễn biến:**\n"
    "    - Vy gửi Khiếu nại \"đơn bị hủy sai\" từ Cổng Sale. Khiếu nại về đơn của Mạng trực tiếp được chuyển cho Quản lý Nhà bán trực tiếp (FR-66, FR-67, FR-106).\n"
    "    - Anh Tú xem lượt click theo `click_id`, postback lưu nguyên bản của đơn và lịch sử Trạng thái đơn (FR-103).\n"
    "    - Anh Tú yêu cầu shop gửi bằng chứng trả hàng qua Cổng Nhà bán.\n"
    "  - **Cao trào:** shop không gửi được bằng chứng. Anh Tú kết luận \"Sale đúng\" và đề xuất ghi lại đơn. Chị Mai nhận thông báo và có 7 ngày để phản đối kèm bằng chứng (FR-67).\n"
    "  - **Kết thúc:** hết 7 ngày không có phản đối, Owner duyệt. Đơn được ghi lại, Tổng Nhà bán trả được trừ vào Số dư trả trước của shop, và Hoa hồng sale của Vy được ghi lại. Vy thấy kết luận trong luồng Khiếu nại (FR-67, FR-108).\n"
    "  - **Ngoại lệ:** shop gửi được bằng chứng trả hàng. Anh Tú kết luận \"Nhà bán đúng\", Khiếu nại sang *Từ chối*, và Vy thấy lý do (FR-66).\n",
)

# ---------- §3 Thuật ngữ ----------
d.rep(
    "- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền để quy",
    "- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền hoặc Link sale để quy",
)
d.rep(
    "- **Đơn chưa quy được** — dòng đơn kênh affiliate báo về mà hệ thống không quy được cho Thành viên hay Bài đăng nào,",
    "- **Đơn chưa quy được** — dòng đơn kênh affiliate báo về mà hệ thống không quy được cho Thành viên, Sale hay Bài đăng nào,",
)
d.rep(
    "- **Sổ hoàn tiền** — sổ ghi nhận các Bút toán của một Thành viên. Sổ hoàn tiền **không phải ví điện tử**: không nạp tiền, không chuyển giữa Thành viên, không thanh toán.\n",
    "- **Sổ hoàn tiền** — sổ ghi nhận các Bút toán của một Thành viên. Sổ hoàn tiền **không phải ví điện tử**: không nạp tiền, không chuyển giữa Thành viên, không thanh toán.\n"
    "- **Sổ** — tên chung của Sổ hoàn tiền và Sổ hoa hồng sale. Một Thành viên có Hồ sơ Sale có hai Sổ. Mỗi Sổ có Số dư, Yêu cầu chi trả và Kỳ chi trả riêng (FR-28, FR-100).\n",
)
d.rep(
    "- **Sổ cái Chủ hệ thống** — sổ kép của Chủ hệ thống, đối ứng với mọi Bút toán của Thành viên, có các tài khoản Phải thu kênh, Phải trả Thành viên, Phải thu Thành viên, Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4). Mạng trực tiếp thêm các tài khoản Tiền trả trước của Nhà bán trực tiếp, Phải thu Nhà bán trực tiếp, Phải trả Sale và Doanh thu Phí.\n",
    "- **Sổ cái Chủ hệ thống** — sổ kép của Chủ hệ thống, đối ứng với mọi Bút toán của Thành viên, có các tài khoản Phải thu kênh, Phải trả Thành viên, Phải thu Thành viên, Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4). Mạng trực tiếp thêm các tài khoản Tiền trả trước của Nhà bán trực tiếp, Phải thu Nhà bán trực tiếp, Phải trả Sale, Doanh thu Phí, Thuế GTGT đầu ra phải nộp, Tiền chưa xác định, Phải trả Nhà bán trực tiếp và Tiền Nhà bán trả thừa.\n",
)
d.rep(
    "- **Kỳ chi trả** — chu kỳ chi tiền cho Thành viên, cấu hình được;",
    "- **Kỳ chi trả** — chu kỳ chi tiền cho Thành viên và Sale, cấu hình được;",
)
d.rep(
    "Dịch vụ chính sách quản lý năm loại: **Chính sách hoàn tiền**, quy tắc Thưởng khuyến mại (FR-32),",
    "Dịch vụ chính sách quản lý năm loại: **Chính sách hoàn tiền**, **Thưởng khuyến mại** (FR-32),",
)
d.rep(
    "- **Chính sách phí** — loại Chính sách quy định Phí mà nền tảng thu của Nhà bán trực tiếp và của Sale, cùng ngưỡng chi trả và Phí chuyển khoản của mọi Yêu cầu chi trả.",
    "- **Chính sách phí** — loại Chính sách quy định Phí mà nền tảng thu của Nhà bán trực tiếp và của Sale, cùng tham số chi trả và Phí chuyển khoản của mọi Yêu cầu chi trả.",
)
d.rep(
    "Phí chuyển khoản là Phí của sự kiện chi trả (FR-29, FR-94).\n",
    "Phí chuyển khoản là Phí của sự kiện chi trả (FR-29, FR-94).\n"
    "- **Phí không gắn đơn** — Phí phía Nhà bán không tính trên một đơn cụ thể: thuê bao, Phí mở tài khoản hoặc tích hợp, Phí hiển thị nổi bật, Phí tối thiểu tháng, Phí trả chậm, và Phí theo bậc tính theo sản lượng của kỳ (FR-94, FR-109, FR-111).\n"
    "- **Tham số chi trả** — phần của Chính sách phí giữ ngưỡng chi trả cho Thành viên và cho Sale. Tham số chi trả không phải quy tắc phí (FR-28, FR-94).\n",
)
d.rep(
    "- **Loại người nhận** — phân loại người nhận tiền dùng trong Chính sách thuế: Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp (FR-96).\n",
    "- **Loại người nhận** — phân loại người nhận tiền dùng trong Chính sách thuế: Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp (FR-96). Loại người nhận của Sale lấy từ loại Sale trong Hồ sơ Sale; loại hộ kinh doanh và doanh nghiệp chỉ áp sau khi Kế toán kiểm mã số thuế (FR-100).\n",
)
d.rep(
    "- **Mạng trực tiếp** — kênh affiliate do chính nền tảng vận hành, tên đầy đủ là \"Mạng trực tiếp của nền tảng\". Nhà bán trực tiếp trả Hoa hồng gốc và Phí cho Chủ hệ thống. Chủ hệ thống chi Hoa hồng sale cho Sale, hoặc chia tiền hoàn cho Thành viên theo Chính sách hoàn tiền (§5.19).\n",
    "- **Mạng trực tiếp** — kênh affiliate do chính nền tảng vận hành, tên đầy đủ là \"Mạng trực tiếp của nền tảng\". Nhà bán trực tiếp trả Hoa hồng gốc và Phí cho Chủ hệ thống. Chủ hệ thống chi Hoa hồng sale cho Sale, hoặc chia tiền hoàn cho Thành viên theo Chính sách hoàn tiền (§5.19). Mạng trực tiếp khác kênh affiliate trực tiếp: kênh affiliate trực tiếp là chương trình affiliate riêng của một Nhà bán bên ngoài, ví dụ Shopee Affiliate Open API.\n"
    "- **Doanh thu của nền tảng** (trên một đơn của Mạng trực tiếp) — Tổng Nhà bán trả trừ Hoa hồng sale. Với đơn có Sale, đó là Phí phía Nhà bán cộng Phí phía Sale. Với đơn không có Sale, đó là Hoa hồng gốc cộng Phí phía Nhà bán `[ASSUMPTION]`. Nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên phần này; Hoa hồng sale là khoản thu để chuyển cho Sale, ghi vào Phải trả Sale (FR-95, FR-111).\n",
)
d.rep(
    "Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80) và có một Chương trình thuộc Mạng trực tiếp (FR-97). Nhà bán trực tiếp không phải Shop.\n",
    "Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80) và có một Chương trình thuộc Mạng trực tiếp (FR-97). Nhà bán trực tiếp không phải Shop. Nhà bán sau này tham gia mạng khác vẫn là Nhà bán trực tiếp; trùng lặp giữa các mạng xử lý bằng `channel` (FR-102).\n"
    "  - Trạng thái hợp đồng của Nhà bán trực tiếp có thêm *Đang chuyển*, khi đổi hình thức thu tiền (FR-119), và *Đang chấm dứt*, từ ngày chấm dứt tới Ngày quyết toán (FR-120).\n",
)
d.rep(
    "- **Tài khoản Cổng Nhà bán** — tài khoản đăng nhập Cổng Nhà bán, thuộc đúng một Nhà bán trực tiếp, tách khỏi tài khoản Thành viên và Tài khoản quản trị (§4.4, FR-98).\n",
    "- **Tài khoản Cổng Nhà bán** — tài khoản đăng nhập Cổng Nhà bán, thuộc đúng một Nhà bán trực tiếp, tách khỏi tài khoản Thành viên và Tài khoản quản trị (§4.4, FR-98).\n"
    "- **Kế toán, Kế toán công nợ và Kế toán Nhà bán** — ba vai trò khác nhau. Kế toán và Kế toán công nợ là Vai trò CMS của Chủ hệ thống (§4.2). Kế toán Nhà bán là người dùng Cổng Nhà bán của một Nhà bán trực tiếp (§4.4).\n",
)
d.rep(
    "- **Hồ sơ Sale** — thông tin Thành viên khai để làm Sale: họ tên, liên hệ, loại Sale (cá nhân, hộ kinh doanh, doanh nghiệp), kênh bán hàng, Tài khoản nhận tiền của Sale, đồng ý Điều khoản Sale. Hồ sơ Sale có sẵn trường trạng thái eKYC, mặc định không dùng (FR-100).\n",
    "- **Hồ sơ Sale** — thông tin Thành viên khai để làm Sale: họ tên, liên hệ, Tên hiển thị của Sale, loại Sale (cá nhân, hộ kinh doanh, doanh nghiệp), Số định danh của Sale, kênh bán hàng, Tài khoản nhận tiền của Sale, đồng ý Điều khoản Sale. Hồ sơ Sale có các trạng thái *Chờ duyệt*, *Đã duyệt*, *Bị từ chối*, *Tạm khóa*, *Khóa vĩnh viễn* và *Đã đóng*, và có sẵn trường trạng thái eKYC, mặc định không dùng (FR-100).\n"
    "- **Tên hiển thị của Sale** — tên Sale chọn để Nhà bán trực tiếp thấy, không phải họ tên (FR-98, FR-100).\n"
    "- **Số định danh của Sale** — số CCCD hoặc mã số thuế cá nhân do Sale cá nhân tự khai, hoặc mã số thuế của Sale hộ kinh doanh và Sale doanh nghiệp. Đây là khai số, không phải eKYC. Số định danh dùng để lập bảng kê thuế và tính ngưỡng năm theo người. Đây là dữ liệu nhạy cảm (FR-96, FR-100, NFR-5).\n",
)
d.rep(
    "- **Mã sale** — mã giảm giá do Nhà bán trực tiếp tạo trên website của mình và gán cho đúng một Sale trong Cổng Nhà bán. Đơn dùng Mã sale được quy về Sale đó (FR-101, FR-102).\n",
    "- **Mã sale** — mã giảm giá do Nhà bán trực tiếp tạo trên website của mình và gán cho đúng một Sale trong Cổng Nhà bán. Đơn dùng Mã sale được quy về Sale đó (FR-101, FR-102).\n"
    "- **Đơn tự mua** — đơn qua Link sale hoặc Mã sale của một Sale mà người mua là chính Sale đó, nhận diện bằng cùng tài khoản, cùng số điện thoại hoặc cùng Tài khoản nhận tiền. Đơn tự mua không tính Hoa hồng sale; đơn được tính như Thành viên mua qua app hoàn tiền (FR-112, FR-116).\n",
)
d.rep(
    "Trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn; sau khi khóa, chỉ điều chỉnh bằng Giao dịch bù trừ (FR-108).\n",
    "Trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn; sau khi khóa, chỉ điều chỉnh bằng Giao dịch bù trừ (FR-108). Mốc 90 ngày là mốc khóa cứng, kể cả khi cờ tự duyệt tắt; ngoại lệ là đơn *Bị gắn cờ* và đơn từ Mã nhúng (FR-105, FR-108).\n",
)
d.rep(
    "- **Giao dịch bù trừ** — khoản điều chỉnh riêng cho một đơn đã khóa, có người duyệt. Giao dịch bù trừ đổi số Nhà bán trực tiếp phải trả, và khi cần thì sinh Bút toán Điều chỉnh cho Sale hoặc Thành viên (FR-108).\n",
    "- **Giao dịch bù trừ** — khoản điều chỉnh riêng cho một đơn đã khóa, có người duyệt. Giao dịch bù trừ đổi số Nhà bán trực tiếp phải trả, và khi cần thì sinh Bút toán Điều chỉnh cho Sale hoặc Thành viên (FR-108). *Giao dịch bù trừ do nền tảng khởi tạo* là Giao dịch bù trừ do Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp đề xuất, không do Nhà bán yêu cầu, ví dụ khi đơn bị xác nhận gian lận (FR-108, FR-112).\n"
    "- **Đang tranh chấp** — nhãn của một đơn đã khóa khi có đề xuất Giao dịch bù trừ chưa kết luận. Bút toán bị ảnh hưởng chưa chi thì không vào Kỳ chi trả (FR-108).\n",
)
d.rep(
    "- **Tài khoản trả trước** — tiền Nhà bán trực tiếp trả trước cho dịch vụ của chính nền tảng, nạp bằng chuyển khoản hoặc VietQR có Mã nạp. Mỗi lần nạp có hóa đơn. Tiền này không rút được, không chuyển được cho bên khác, chỉ được hoàn khi chấm dứt hợp đồng. Không gọi là \"ví\" (FR-109).\n",
    "- **Tài khoản trả trước** — tiền Nhà bán trực tiếp nạp trước để trả cho các đơn của mình, nạp bằng chuyển khoản hoặc VietQR có Mã nạp. Mỗi lần nạp có chứng từ nạp tiền; hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng (FR-111). Tiền này không rút được, không chuyển được cho bên khác, chỉ được hoàn khi chấm dứt hợp đồng hoặc khi chuyển sang Hợp đồng đối soát (FR-119, FR-120). Không gọi là \"ví\" (FR-109). Công tắc Tài khoản trả trước bật từ ngày ra mắt (FR-91).\n",
)
d.rep(
    "- **Phải thu Nhà bán trực tiếp** — số tiền Nhà bán trực tiếp còn nợ Chủ hệ thống: hóa đơn chưa thanh toán, Phí chưa thu, và phần đơn Đã duyệt mà Số dư trả trước không đủ để trừ (FR-109, FR-110).\n",
    "- **Phải thu Nhà bán trực tiếp** — số tiền Nhà bán trực tiếp còn nợ Chủ hệ thống: hóa đơn chưa thanh toán, Phí chưa thu, và phần thiếu khi Số dư trả trước không đủ tạm giữ cho đơn. Phần thiếu được ghi dự tính lúc tạm giữ, và chốt lúc đơn Đã duyệt (FR-109, FR-110).\n"
    "- **Tiền Nhà bán trả thừa** — phần Nhà bán trực tiếp trả vượt số phải trả. Phần này được trừ vào hóa đơn kế tiếp, hoặc được hoàn theo FR-118 (FR-111).\n"
    "- **Đối chiếu tiền vào** — việc khớp sao kê của tài khoản nhận tiền nạp với khoản nạp và thanh toán đã ghi, có người thứ hai duyệt file sao kê (FR-117).\n"
    "- **Yêu cầu hoàn tiền cho Nhà bán trực tiếp** — yêu cầu chuyển tiền ra cho Nhà bán trực tiếp hoặc người đã chuyển nhầm, đi qua luồng chi có tách quyền và đối chiếu sao kê (FR-118).\n"
    "- **Ngày quyết toán** — ngày hệ thống lập hóa đơn hoặc bảng kê cuối và hoàn số dư cho một Nhà bán trực tiếp đã chấm dứt hợp đồng (FR-120).\n",
)
d.rep(
    "- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền, đơn bị hủy sai, bị gắn cờ sai hoặc chi trả có vấn đề (FR-66).\n",
    "- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền, đơn bị hủy sai, bị gắn cờ sai hoặc chi trả có vấn đề (FR-66). Sale và người dùng Cổng Nhà bán cũng gửi được Khiếu nại, với các loại riêng (FR-66, FR-98).\n",
)

# ---------- §4.1 Sale ----------
d.rep(
    "| Xem dữ liệu cá nhân người mua; lấy link của Chương trình sàn khi cờ \"Cho Sale lấy link\" tắt (FR-85); tự tạo Yêu cầu chi trả |",
    "| Xem dữ liệu cá nhân người mua; lấy link của Chương trình sàn khi cờ \"Cho Sale lấy link\" tắt (FR-85); tự tạo Yêu cầu chi trả; nhận Hoa hồng sale cho đơn tự mua (FR-112) |",
)

# ---------- §4.2 Vai trò (A37, A1, A2, A13) ----------
d.rep(
    "| Xem đối soát Đơn ghi nhận theo Sub_id; xác minh Yêu cầu chi trả; thực hiện chuyển khoản và ghi mã giao dịch; đề xuất Bút toán Điều chỉnh; xuất báo cáo tài chính và thuế |",
    "| Xem đối soát Đơn ghi nhận theo Sub_id; xác minh Yêu cầu chi trả; thực hiện chuyển khoản và ghi mã giao dịch; đề xuất Bút toán Điều chỉnh; soạn Chính sách thuế; xuất báo cáo tài chính và thuế |",
)
d.rep(
    "| Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền và Chính sách giới thiệu |",
    "| Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu và Chính sách phí |",
)
d.rep(
    "hỗ trợ Kiểm tra tích hợp; xử lý tranh chấp đơn giữa Sale và Nhà bán trực tiếp; đề xuất Giao dịch bù trừ; gỡ Link sale |",
    "hỗ trợ Kiểm tra tích hợp; xử lý tranh chấp đơn và Khiếu nại về đơn của Mạng trực tiếp; xử lý Khiếu nại của Nhà bán trực tiếp; đề xuất Giao dịch bù trừ; xác minh đổi tài khoản nhận hoàn của Nhà bán; gỡ Link sale |",
)
d.rep(
    "| Khớp khoản nạp và thanh toán của Nhà bán trực tiếp; lập và gửi hóa đơn; theo dõi Phải thu Nhà bán trực tiếp; đề xuất Hạn mức công nợ và hoàn Số dư trả trước khi chấm dứt hợp đồng |",
    "| Nhập sao kê tài khoản nhận tiền nạp; khớp khoản nạp và thanh toán của Nhà bán trực tiếp; lập và gửi hóa đơn; theo dõi Phải thu Nhà bán trực tiếp; đề xuất Hạn mức công nợ, chuyển hình thức thu tiền và Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-117 đến FR-119) |",
)

# ---------- §4.2 Ma trận bổ sung: viết lại bảng (A1, A2, A8, A10, A11, A13, A14, A15, A25, A26, A27, A37, B4) ----------
old_tbl_start = "**Ma trận Quyền bổ sung cho Mạng trực tiếp** (§5.19)."
old_tbl_end = "| Xem dashboard và báo cáo Mạng trực tiếp (FR-73, FR-74) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |\n"
i = d.t.index(old_tbl_start)
j = d.t.index(old_tbl_end) + len(old_tbl_end)
assert d.t.count(old_tbl_start) == 1 and d.t.count(old_tbl_end) == 1 and i < j
new_tbl = """**Ma trận Quyền bổ sung cho Mạng trực tiếp** (§5.19). Hai Vai trò Quản lý Nhà bán trực tiếp và Kế toán công nợ không có Quyền nào ở ma trận trên `[ASSUMPTION]`; Quyền của họ chỉ nằm ở bảng này. Biên tập viên không có Quyền nào ở bảng này.

| Quyền | Owner | Super Admin | Admin VH | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC | QL Nhà bán TT | KT công nợ |
|---|---|---|---|---|---|---|---|---|---|---|
| Sàng lọc Nhà bán trực tiếp và đề xuất mở (FR-97) | ✔ | | ✔ | | | | | | ✔ | |
| Duyệt mở Nhà bán trực tiếp (FR-88, FR-97) | ✔ | | | | | | | | | |
| Xem Đơn ghi nhận của Mạng trực tiếp (FR-112) | ✔ | | | ✔ | | ◐ theo Sale, khi xử lý Khiếu nại | ✔ | | ✔ | ✔ |
| Rà, tạm dừng Chiến dịch; xử lý tranh chấp đơn và Khiếu nại về đơn của Mạng trực tiếp (FR-67, FR-99, FR-106) | ✔ | | | | | | | | ✔ | |
| Xử lý Khiếu nại của Nhà bán trực tiếp (FR-66, FR-98) | ✔ | | | | | | | | ✔ | ◐ về Phí và hóa đơn |
| Duyệt Hồ sơ Sale có cờ, gán Hạng sale (FR-100) | ✔ | | | | | | | | ◐ đổi Hạng sale có khác Phí cần Owner duyệt (§4.2) | |
| Tạm khóa, mở tạm khóa Sale (FR-100) | ✔ | | | | | | ✔ | | ✔ | |
| Khóa vĩnh viễn Sale (FR-72, FR-100) | ◐ duyệt | | | | | | ◐ đề xuất | | ◐ đề xuất | |
| Xem Số định danh của Sale đầy đủ (FR-100, NFR-5) | ✔ | | | ◐ khi xử lý chi trả và lập bảng kê | | | | | | |
| Bật, tắt cờ "Cho Sale lấy link" của Chương trình (FR-85) | ✔ | | | | | | | | | |
| Đề xuất Giao dịch bù trừ (FR-108) | | | | | | | ◐ do nền tảng khởi tạo | | ✔ | |
| Duyệt Giao dịch bù trừ (FR-108) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | | | ◐ dưới ngưỡng tự duyệt Giao dịch bù trừ (§4.2), không phải người đề xuất; không duyệt Giao dịch bù trừ do nền tảng khởi tạo |
| Nhập sao kê tài khoản nhận tiền nạp (FR-117) | | | | | | | | | | ✔ |
| Duyệt file sao kê tiền vào (FR-117) | ◐ không phải tài khoản đã nhập | | | | | | | | | ◐ không phải tài khoản đã nhập |
| Khớp tay khoản nạp và thanh toán; xác nhận khớp tay (FR-109, FR-111) | ◐ xác nhận | | | | | | | | | ◐ khớp tay; xác nhận khoản do tài khoản khác khớp |
| Đề xuất / duyệt đảo khớp khoản nạp (FR-109) | ◐ duyệt | | | | | | | | | ◐ đề xuất |
| Lập, gửi hóa đơn (FR-111) | ✔ | | | | | | | | | ✔ |
| Đề xuất Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-110, FR-118, FR-119) | | | | | | | | | | ✔ |
| Duyệt Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-110, FR-118, FR-119) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | | | |
| Ghi Đã chuyển Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118) | ◐ không phải tài khoản đã duyệt | | | | | | | | | ◐ không phải tài khoản đã duyệt |
| Xác minh đổi tài khoản nhận hoàn của Nhà bán trực tiếp (FR-98) | | | | | | | | | ✔ | |
| Đề xuất / duyệt chấm dứt hợp đồng Nhà bán trực tiếp (FR-120) | ◐ duyệt | | | | | | | | ◐ đề xuất khi vi phạm | |
| Soạn Chính sách phí (FR-94) | ✔ | | | | ✔ | | | | | |
| Soạn Chính sách thuế (FR-96) | ✔ | | | ✔ | | | | | | |
| Gỡ Link sale, Mã sale, Chiến dịch theo Yêu cầu gỡ (FR-65, FR-115) | ✔ | | ✔ | | | | | | ✔ | |
| Cấu hình quy tắc gian lận của Mạng trực tiếp; đề xuất đổi ngưỡng (FR-116) | ◐ duyệt đổi ngưỡng | | | | | | ✔ | | | |
| Xuất thông tin cho cơ quan quản lý TMĐT (FR-115) | ✔ | | | | | | | | | |
| Bật, tắt công tắc Tài khoản trả trước, Mạng trực tiếp và eKYC Sale (FR-91) | ✔ | | | | | | | | | |
| Xem dashboard và báo cáo Mạng trực tiếp (FR-73, FR-74) | ✔ | ✔ | ✔ | ✔ | ✔ | | ✔ | ◐ đã ẩn dữ liệu cá nhân | ✔ | ✔ |
"""
d.t = d.t[:i] + new_tbl + d.t[j:]

# Nguyên tắc tách quyền
d.rep(
    "Khi đó tách quyền chỉ là tự kiểm, không phải kiểm soát của người thứ hai. Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90).\n",
    "Khi đó tách quyền chỉ là tự kiểm, không phải kiểm soát của người thứ hai. Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90), và đối chiếu tiền vào (FR-117) với Mạng trực tiếp.\n",
)
d.rep(
    "  - Chế độ đội nhỏ không áp dụng cho Chính sách thuế `[ASSUMPTION]`.\n",
    "  - Chế độ đội nhỏ không áp dụng cho Chính sách thuế và Chính sách phí `[ASSUMPTION]`. Một người vẫn vận hành được bằng hai tài khoản, ví dụ Quản lý chính sách và Owner, vì tách quyền tính theo tài khoản.\n",
)
d.rep(
    "ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85), Hạn mức công nợ (FR-110). Quy tắc thuế, ngưỡng chi trả và Phí chuyển khoản nay nằm trong Chính sách thuế và Chính sách phí, nên đi qua phê duyệt Chính sách (FR-36, FR-94, FR-96).\n",
    "ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85), Hạn mức công nợ (FR-110), đổi Hạng sale của một Sale khi hai hạng có Phí khác nhau (FR-100). Quy tắc thuế, ngưỡng chi trả và Phí chuyển khoản nay nằm trong Chính sách thuế và Chính sách phí, nên đi qua phê duyệt Chính sách (FR-36, FR-94, FR-96).\n"
    "  - Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán tự đặt (FR-99) không thuộc danh sách này. Quản lý Nhà bán trực tiếp rà khi quy tắc vượt ngưỡng bất thường.\n",
)
d.rep(
    "- Không Tài khoản quản trị nào thực hiện thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình (FR-59).\n",
    "- Không Tài khoản quản trị nào thực hiện thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình (FR-59). Tài khoản quản trị cũng khai, và bị chặn thao tác tài chính với, Nhà bán trực tiếp và Sale liên quan tới mình: sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền (FR-59).\n",
)
d.rep(
    "- Với Mạng trực tiếp: tài khoản đề xuất Giao dịch bù trừ, Hạn mức công nợ hoặc hoàn Số dư trả trước không duyệt chính đề xuất đó. Khoản nạp hoặc thanh toán khớp tay cần một tài khoản khác xác nhận (FR-108 đến FR-111).\n",
    "- Với Mạng trực tiếp: tài khoản đề xuất Giao dịch bù trừ, Hạn mức công nợ, chuyển hình thức thu tiền hoặc Yêu cầu hoàn tiền cho Nhà bán trực tiếp không duyệt chính đề xuất đó. Khoản nạp hoặc thanh toán khớp tay cần một tài khoản khác xác nhận. File sao kê tiền vào cần một tài khoản khác người nhập duyệt. Yêu cầu hoàn tiền cho Nhà bán trực tiếp theo quy tắc một tài khoản không làm hai bước liên tiếp (FR-108 đến FR-111, FR-117 đến FR-119).\n"
    "- Ngưỡng tự duyệt Giao dịch bù trừ của Kế toán công nợ tính riêng, theo Nhà bán trực tiếp: 200.000đ mỗi Giao dịch bù trừ và 500.000đ cộng dồn cho một Nhà bán trực tiếp trong 30 ngày `[ASSUMPTION]`. Vượt ngưỡng, hoặc Giao dịch bù trừ do nền tảng khởi tạo, thì cần Owner duyệt.\n",
)
d.rep(
    "**Cấu hình đội tối thiểu lúc ra mắt:** một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả. Các Vai trò khác được giao thêm khi đội lớn lên `[ASSUMPTION]`.\n",
    "**Cấu hình đội tối thiểu lúc ra mắt:** một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả. Các Vai trò khác được giao thêm khi đội lớn lên `[ASSUMPTION]`. Với Mạng trực tiếp, cần thêm tài khoản Quản lý Nhà bán trực tiếp và Kế toán công nợ; cùng một người giữ được, mỗi Vai trò một tài khoản. Lớp bảo vệ thật là đối chiếu tiền vào (FR-117) và đối chiếu chi trả (FR-90).\n",
)

# ---------- §4.3 ----------
d.rep(
    "nhận lại tên chủ tài khoản ngân hàng trả về và mã giao dịch do Kế toán nhập (FR-29); nhận sao kê tài khoản chi để đối chiếu (FR-90) |",
    "nhận lại tên chủ tài khoản ngân hàng trả về và mã giao dịch do Kế toán nhập (FR-29); chuyển Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118); nhận sao kê tài khoản chi để đối chiếu (FR-90) |",
)
d.rep(
    "| Nhận chuyển khoản và VietQR có Mã nạp hoặc mã hóa đơn; sao kê được nhập để khớp khoản nạp và thanh toán (FR-109, FR-111) |",
    "| Nhận chuyển khoản và VietQR có Mã nạp hoặc mã hóa đơn; sao kê được nhập, duyệt và đối chiếu hai chiều với khoản nạp và thanh toán (FR-109, FR-111, FR-117) |",
)
d.rep(
    "| **Nhà cung cấp hóa đơn điện tử** | Hóa đơn | Xuất hóa đơn cho mỗi lần nạp và hóa đơn đối soát tháng (FR-111) | `[ASSUMPTION]`; chưa rõ xuất trên tổng tiền hay chỉ trên Phí (§13 Q31) |",
    "| **Nhà cung cấp hóa đơn điện tử** | Hóa đơn | Xuất hóa đơn GTGT trên Doanh thu của nền tảng: theo bảng kê tháng với Tài khoản trả trước, cùng hóa đơn đối soát tháng; hóa đơn điều chỉnh (FR-111) | `[ASSUMPTION]`; chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale, theo quyết định ngày 2026-11-26; thời điểm xuất chờ kế toán xác nhận (§13 Q31) |",
)

# ---------- §4.4 (A11, A13, A14) ----------
d.rep(
    "xác nhận, hủy, sửa đơn trước khi khóa; đề xuất Giao dịch bù trừ; duyệt Sale tham gia Chiến dịch; gán Mã sale; nạp tiền; xem hóa đơn; ký Hợp đồng đối soát | Xem dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng; sửa đơn đã khóa (chỉ đề xuất Giao dịch bù trừ, FR-108); rút hoặc chuyển Số dư trả trước |",
    "xác nhận, hủy, sửa đơn trước khi khóa; báo nghi gian lận cho đơn đã khóa; gửi yêu cầu Giao dịch bù trừ; duyệt Sale tham gia Chiến dịch; gán Mã sale; nạp tiền; xem hóa đơn; ký Hợp đồng đối soát; yêu cầu chuyển hình thức thu tiền hoặc chấm dứt hợp đồng; gửi Khiếu nại (FR-66) | Xem dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng; sửa đơn đã khóa (chỉ gửi yêu cầu Giao dịch bù trừ, FR-108); rút hoặc chuyển Số dư trả trước; đổi tài khoản nhận hoàn mà không qua xác minh (FR-98) |",
)
d.rep(
    "| **Kế toán Nhà bán** | Nạp tiền; xem và tải hóa đơn, Số dư trả trước, công nợ; xác nhận, hủy, sửa đơn trước khi khóa; tải file đơn (FR-106) |",
    "| **Kế toán Nhà bán** | Nạp tiền; xem và tải chứng từ, hóa đơn, Số dư trả trước, công nợ; xác nhận, hủy, sửa đơn trước khi khóa; tải file đơn (FR-106); gửi Khiếu nại về Phí và hóa đơn (FR-66) |",
)

# ---------- §5 chỉ mục FR ----------
d.rep(
    "| §5.19 Mạng affiliate trực tiếp | FR-97 đến FR-115 |",
    "| §5.19 Mạng affiliate trực tiếp | FR-97 đến FR-110, FR-119, FR-111, FR-117, FR-118, FR-120, FR-112 đến FR-115 |",
)

d.save()
print("s1 ok")
