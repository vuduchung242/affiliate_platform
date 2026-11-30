from helper import load, save, rep, after, before

t = load("prd.md")

# Frontmatter
t = rep(t, "created: 2026-11-17\nupdated: 2026-11-18\n---\n\n# PRD:", "created: 2026-11-17\nupdated: 2026-11-26\n---\n\n# PRD:")

# §0
t = after(t,
    "khung mở rộng ra mọi Lĩnh vực, ngày 2026-11-18. Tham chiếu tới tài liệu này ghi dạng `[D-n]`.\n",
    "- [research mạng affiliate trực tiếp](../../research/market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25/research.md): thị trường, tích hợp nền tảng web, tracking, pháp lý và thuế của Mạng trực tiếp, ngày 2026-11-25. Tham chiếu tới tài liệu này ghi dạng `[M-n]`.\n")
t = rep(t,
    "Các số tham chiếu nguồn dạng `[n]` trong tài liệu này trỏ tới phụ lục nguồn của research.md.",
    "Quy ước trích nguồn:\n- `[n]` trỏ tới phụ lục nguồn của research.md (research kỹ thuật).\n- `[D-n]` trỏ tới phụ lục nguồn của research domain.\n- `[M-n]` trỏ tới phụ lục nguồn của research mạng affiliate trực tiếp.")

# §1
t = rep(t, "giúp họ chọn đúng nơi mua, qua bốn trụ cột:", "giúp họ chọn đúng nơi mua, qua năm trụ cột:")
t = after(t,
    "rồi đăng lên Fan Page và Instagram sau khi được duyệt, để kéo người mua từ mạng xã hội về.\n",
    "- **Mạng affiliate trực tiếp:** Nhà bán có website riêng mà chưa có chương trình affiliate đăng ký thẳng với nền tảng. Sale lấy link để bán hàng và nhận hoa hồng, còn Sản phẩm của Nhà bán đó hiện trong app để người mua được hoàn tiền (§5.19).\n")
t = rep(t, "Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.",
        "Cả năm trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.")
t = rep(t,
    "Doanh thu đến từ hoa hồng affiliate mà Chủ hệ thống nhận được qua các tài khoản affiliate của mình.",
    "Doanh thu đến từ hoa hồng affiliate mà Chủ hệ thống nhận được qua các tài khoản affiliate của mình, và từ Phí của Mạng trực tiếp (FR-94).")
t = rep(t,
    "Nền tảng **không phải ví điện tử**: Thành viên không nạp tiền, không chuyển tiền cho nhau, không thanh toán qua nền tảng.",
    "Nền tảng **không phải ví điện tử**: Thành viên không nạp tiền, không chuyển tiền cho nhau, không thanh toán qua nền tảng. Tài khoản trả trước của Nhà bán trực tiếp là phí dịch vụ trả trước cho chính nền tảng, không rút và không chuyển được (FR-109).")
t = rep(t,
    "Có Dịch vụ chính sách riêng để thay đổi tỉ lệ hoàn tiền và thưởng giới thiệu theo từng kỳ mà không phải sửa code.",
    "Có Dịch vụ chính sách riêng để thay đổi tỉ lệ hoàn tiền, thưởng giới thiệu, Phí và quy tắc thuế theo từng kỳ mà không phải sửa code.")

# §2.1
t = after(t,
    "  - Tôi muốn được thưởng khi rủ bạn bè dùng nền tảng, theo luật rõ ràng tôi đọc được.\n",
    "- **Nhà bán trực tiếp (shop có website riêng):**\n"
    "  - Tôi muốn có Sale bán hàng cho mình và chỉ trả tiền khi có đơn thật, mà không phải tự xây hệ thống affiliate.\n"
    "  - Tôi muốn biết mỗi đơn tốn bao nhiêu, chọn trả trước hay trả theo tháng, và có hóa đơn.\n"
    "- **Sale:**\n"
    "  - Tôi muốn lấy link Sản phẩm để bán, thấy đơn của mình, và biết chắc mỗi đơn tôi nhận bao nhiêu, ngày nào được chi.\n")

# §2.2
t = rep(t,
    "- Người bán hoặc Shop trên sàn muốn đăng sản phẩm lên nền tảng. Nền tảng không có cổng cho người bán.",
    "- Shop trên Sàn TMĐT muốn đăng sản phẩm lên nền tảng. Cổng Nhà bán chỉ dành cho Nhà bán trực tiếp có website riêng (§5.19).")
t = rep(t,
    "dưới tài khoản của chính họ**. Mọi link đều mang mã tracking của Chủ hệ thống.",
    "dưới tài khoản của chính họ**. Mọi link đều mang mã tracking của Chủ hệ thống. Sale lấy Link sale dưới Mạng trực tiếp của nền tảng (§5.19), không dưới tài khoản riêng.")

# §2.3 UJ-9, UJ-10
UJ = """
- **UJ-9. Chị Mai mở Mạng trực tiếp cho shop trà trên Haravan.**
  - **Bối cảnh:** chị Mai bán trà trên website riêng chạy Haravan, chưa có chương trình affiliate.
  - **Phụ thuộc:** ứng dụng Haravan của nền tảng đã phát hành (FR-104, §9.3 ĐK-15).
  - **Diễn biến:**
    - Chị Mai đăng ký Cổng Nhà bán, khai website, giấy đăng ký kinh doanh và Ngành hàng. Quản lý Nhà bán trực tiếp sàng lọc, rồi Owner duyệt mở (FR-97).
    - Chị cài ứng dụng của nền tảng trên Haravan và chạy Kiểm tra tích hợp: click thử, đơn thử, hủy đơn thử. Mọi bước đều đạt (FR-107).
    - Chị tạo Chiến dịch: hoa hồng 10% Giá trị thuần, cookie window 30 ngày, thời hạn trả hàng 7 ngày nên Thời hạn khóa đơn là 14 ngày, bật tự duyệt (FR-99, FR-108).
    - Chị chọn Tài khoản trả trước và quét VietQR nạp 5.000.000đ. Số dư trả trước cập nhật khi khoản nạp được khớp theo Mã nạp, và Cổng Nhà bán có hóa đơn của lần nạp (FR-109, FR-111).
  - **Cao trào:** một đơn 500.000đ đến qua Link sale. Cổng Nhà bán hiện "Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ". Số tiền này được tạm giữ (FR-95, FR-109).
  - **Kết thúc:** hết 14 ngày không có hủy, đơn tự duyệt, và 60.000đ được trừ khỏi Số dư trả trước.
  - **Ngoại lệ:** Số dư trả trước xuống dưới ngưỡng cảnh báo, chị Mai nhận cảnh báo. Chị chưa nạp thêm, số dư còn dùng được về 0, và Chiến dịch tự dừng. Link sale vẫn đưa người mua tới shop, nhưng click mới không được tính hoa hồng cho tới khi chị nạp tiền (FR-99, FR-109).

- **UJ-10. Vy làm Sale cho shop trà của chị Mai.**
  - **Bối cảnh:** Vy đã là Thành viên, có kênh TikTok review đồ uống.
  - **Diễn biến:**
    - Vy bấm "Đăng ký làm Sale" và khai Hồ sơ Sale: họ tên, kênh bán hàng là kênh TikTok, loại Sale cá nhân, Tài khoản nhận tiền dùng lại tài khoản đã khai. Vy đồng ý Điều khoản Sale (FR-100).
    - Trong Cổng Sale, Vy chọn một hộp trà 500.000đ và thấy "Bạn nhận 50.000đ mỗi đơn". Vy lấy Link sale và gắn vào video (FR-101).
    - Người xem bấm link, đi qua Điểm nhận click tới website của shop, rồi đặt hàng (FR-102).
  - **Cao trào:** Vy thấy đơn mới trong Cổng Sale ở trạng thái chờ duyệt, kèm ngày khóa đơn (FR-101, FR-113).
  - **Kết thúc:** đơn tự duyệt và được trừ vào Số dư trả trước của shop, nên Hoa hồng sale của Vy khả dụng ngay. Tới thời điểm chốt của Kỳ chi trả, Sổ hoa hồng sale của Vy có 260.000đ Số dư khả dụng, từ ngưỡng 200.000đ trở lên, nên hệ thống tự tạo Yêu cầu chi trả (FR-28, FR-113).
  - **Ngoại lệ:** nếu shop dùng Hợp đồng đối soát và chưa trả hóa đơn tháng, Hoa hồng sale của Vy hiện *Chờ nhãn hàng thanh toán* và chưa vào Kỳ chi trả nào (FR-110, FR-113).
"""
t = rep(t,
    "  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán được đảo kèm lý do (FR-24).\n\n## 3. Thuật ngữ",
    "  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán được đảo kèm lý do (FR-24).\n" + UJ + "\n## 3. Thuật ngữ")

# §3 edits
t = rep(t,
    "kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình.",
    "kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình. Chương trình của Nhà bán trực tiếp thuộc Mạng trực tiếp và có thêm Chiến dịch (FR-99).")
t = rep(t,
    "nơi Chủ hệ thống có tài khoản publisher và nhận Hoa hồng. kênh affiliate không mang cấu hình riêng;",
    "nơi Chủ hệ thống có tài khoản publisher và nhận Hoa hồng. Mạng trực tiếp cũng là một kênh affiliate; ở đó chính Chủ hệ thống vận hành mạng (§5.19). kênh affiliate không mang cấu hình riêng;")
t = rep(t,
    "và Bộ kết nối chung (chỉ cấu hình, không cần code).",
    "và Bộ kết nối chung (chỉ cấu hình, không cần code). Mạng trực tiếp có thêm bốn loại Bộ kết nối, mỗi loại là một cách ghi nhận đơn: Postback S2S, plugin nền tảng web, Mã nhúng JavaScript, và xác nhận trong Cổng Nhà bán hoặc tải file (FR-86).")
t = rep(t,
    "Có ba loại Sub_id: Thành viên, Bài đăng, và khách (link của Khách, FR-8).",
    "Có bốn loại Sub_id: Thành viên, Bài đăng, khách (link của Khách, FR-8), và Sale (Link sale, FR-101).")
t = rep(t,
    "được coi là kênh affiliate trực tiếp.\n",
    "được coi là kênh affiliate trực tiếp. Kênh affiliate trực tiếp khác Mạng trực tiếp: Mạng trực tiếp là mạng do chính nền tảng vận hành (§5.19).\n")
t = rep(t,
    "- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.",
    "- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận. Với Nhà bán trực tiếp, Hoa hồng là Hoa hồng gốc, không gồm Phí (FR-95).")
t = rep(t,
    "mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên hoặc Bài đăng qua Sub_id.",
    "mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên, Bài đăng hoặc Sale qua Sub_id. Với Mạng trực tiếp, Sub_id đi qua `click_id` hoặc Mã sale (FR-112).")
t = rep(t,
    "  - **Loại Bút toán ghi có (số dương):** Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương.\n"
    "  - **Loại Bút toán ghi nợ (số âm):** Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản.",
    "  - **Loại Bút toán ghi có (số dương):** Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương; Hoa hồng sale, chỉ ở Sổ hoa hồng sale (FR-113).\n"
    "  - **Loại Bút toán ghi nợ (số âm):** Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản; Phí Sale, chỉ ở Sổ hoa hồng sale, cho Phí phía Sale không trừ thẳng vào Hoa hồng sale của một đơn, ví dụ phí gói nâng cấp (FR-94).")
t = rep(t,
    "Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4).",
    "Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4). Mạng trực tiếp thêm các tài khoản Tiền trả trước của Nhà bán trực tiếp, Phải thu Nhà bán trực tiếp, Phải trả Sale và Doanh thu Phí.")
t = rep(t,
    "- **Tài khoản nhận tiền** — thông tin ngân hàng Thành viên khai báo: tên ngân hàng, số tài khoản, tên chủ tài khoản. Đây là dữ liệu cá nhân nhạy cảm.",
    "- **Tài khoản nhận tiền** — thông tin ngân hàng Thành viên khai báo: tên ngân hàng, số tài khoản, tên chủ tài khoản. Đây là dữ liệu cá nhân nhạy cảm. Sale khai Tài khoản nhận tiền riêng trong Hồ sơ Sale, mặc định dùng lại tài khoản của Thành viên (FR-100).")
t = rep(t,
    "- **Chính sách** — bộ quy tắc có phiên bản, có Kỳ hiệu lực, quyết định tiền ghi cho Thành viên. Có hai loại: **Chính sách hoàn tiền** và **Chính sách giới thiệu**.",
    "- **Chính sách** — bộ quy tắc có phiên bản, có Kỳ hiệu lực, quyết định tiền ghi cho Thành viên và Sale, Phí thu của Nhà bán trực tiếp và Sale, và thuế khấu trừ khi chi trả. Dịch vụ chính sách quản lý năm loại: **Chính sách hoàn tiền**, quy tắc Thưởng khuyến mại (FR-32), **Chính sách giới thiệu**, **Chính sách phí** và **Chính sách thuế**. Cả năm loại dùng chung phiên bản, Kỳ hiệu lực, mô phỏng và phê duyệt (FR-34 đến FR-36).")

GL_POLICY = """- **Chính sách phí** — loại Chính sách quy định Phí mà nền tảng thu của Nhà bán trực tiếp và của Sale, cùng ngưỡng chi trả và Phí chuyển khoản của mọi Yêu cầu chi trả. Mỗi quy tắc phí khai bên chịu phí, sự kiện tính phí, cách tính, cơ sở tính, giới hạn, phạm vi và cờ "hoàn được" (FR-94).
- **Phí** — một khoản tiền tính theo một quy tắc của Chính sách phí. *Phí phía Nhà bán* cộng vào số Nhà bán trực tiếp trả. *Phí phía Sale* trừ vào Hoa hồng gốc khi tính Hoa hồng sale, hoặc ghi bằng Bút toán Phí Sale. Phí chuyển khoản là Phí của sự kiện chi trả (FR-29, FR-94).
- **Chính sách thuế** — loại Chính sách quy định khấu trừ thuế khi chi trả, theo Loại người nhận, loại thuế, tỉ lệ, ngưỡng, cơ sở tính và Kỳ hiệu lực. Mặc định không khấu trừ (FR-96).
- **Loại người nhận** — phân loại người nhận tiền dùng trong Chính sách thuế: Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp (FR-96).
"""
GL_NET = """
**Mạng affiliate trực tiếp**
- **Mạng trực tiếp** — kênh affiliate do chính nền tảng vận hành, tên đầy đủ là "Mạng trực tiếp của nền tảng". Nhà bán trực tiếp trả Hoa hồng gốc và Phí cho Chủ hệ thống. Chủ hệ thống chi Hoa hồng sale cho Sale, hoặc chia tiền hoàn cho Thành viên theo Chính sách hoàn tiền (§5.19).
- **Nhà bán trực tiếp** — Nhà bán có website riêng, chưa có chương trình affiliate, đăng ký thẳng với nền tảng qua Cổng Nhà bán. Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80) và có một Chương trình thuộc Mạng trực tiếp (FR-97). Nhà bán trực tiếp không phải Shop.
- **Cổng Nhà bán** — ứng dụng web cho người dùng của Nhà bán trực tiếp: tích hợp, Chiến dịch, đơn, Tài khoản trả trước hoặc Hợp đồng đối soát, hóa đơn (FR-98).
- **Tài khoản Cổng Nhà bán** — tài khoản đăng nhập Cổng Nhà bán, thuộc đúng một Nhà bán trực tiếp, tách khỏi tài khoản Thành viên và Tài khoản quản trị (§4.4, FR-98).
- **Chiến dịch** — phần đang chạy của Chương trình của một Nhà bán trực tiếp: Sản phẩm hoặc Ngành hàng tham gia, quy tắc hoa hồng, cookie window, thời hạn trả hàng, Kỳ hiệu lực, Sale được tham gia. Một Chương trình có một hoặc nhiều Chiến dịch (FR-99).
- **Sale** — Thành viên có Hồ sơ Sale đã được duyệt, quảng bá Sản phẩm của Nhà bán trực tiếp bằng Link sale hoặc Mã sale để nhận Hoa hồng sale. Sale là trạng thái của Thành viên và dùng chung tài khoản Thành viên, không phải loại tài khoản riêng `[ASSUMPTION]` (FR-100).
- **Hồ sơ Sale** — thông tin Thành viên khai để làm Sale: họ tên, liên hệ, loại Sale (cá nhân, hộ kinh doanh, doanh nghiệp), kênh bán hàng, Tài khoản nhận tiền của Sale, đồng ý Điều khoản Sale. Hồ sơ Sale có sẵn trường trạng thái eKYC, mặc định không dùng (FR-100).
- **Hạng sale** — nhóm Sale do Quản lý Nhà bán trực tiếp gán, dùng làm phạm vi của Chính sách phí và của Chiến dịch (FR-94, FR-99, FR-100).
- **Cổng Sale** — khu vực trong web cho Thành viên dành cho Sale: lấy Link sale và Mã sale, xem lượt click và đơn, xem Sổ hoa hồng sale (FR-101).
- **Link sale** — link hệ thống sinh cho một Sale tới một Sản phẩm hoặc trang của Nhà bán trực tiếp, hoặc tới Sản phẩm của một Chương trình có cờ "Cho Sale lấy link" (FR-85). Link sale mang Sub_id loại Sale (FR-101).
- **Mã sale** — mã giảm giá do Nhà bán trực tiếp tạo trên website của mình và gán cho đúng một Sale trong Cổng Nhà bán. Đơn dùng Mã sale được quy về Sale đó (FR-101, FR-102).
- **Điểm nhận click** — địa chỉ của nền tảng mà mọi Link sale và Link hoàn tiền tới Nhà bán trực tiếp đi qua. Điểm nhận click ghi lượt click, cấp `click_id`, rồi chuyển hướng 302 tới trang của Nhà bán (FR-102).
- **`click_id`** — mã duy nhất của một lượt click qua Điểm nhận click, gắn vào URL trang đích. Từ `click_id`, hệ thống truy ra Sub_id, Chiến dịch, Sản phẩm và thời điểm click. `click_id` không chứa dữ liệu cá nhân (FR-102).
- **Cookie window** — số ngày tối đa từ lượt click tới Thời điểm đặt đơn để đơn được tính Hoa hồng gốc. Khai theo Chiến dịch; mặc định 30 ngày, trần 90 ngày (FR-99, FR-102).
- **Postback** — lời gọi từ máy chủ tới máy chủ, báo một Hành động chuyển đổi hoặc một thay đổi của đơn, kèm mã đơn và `click_id` hoặc Sub_id. Mọi postback phải được xác thực (FR-86, FR-103).
- **Kiểm tra tích hợp** — công cụ trong Cổng Nhà bán chạy lượt click thử, đơn thử và đổi trạng thái thử qua đúng cách ghi nhận đơn đang dùng, rồi báo từng bước đạt hay không (FR-107).
- **Thời hạn khóa đơn** — số ngày từ Thời điểm đặt đơn tới khi một Đơn ghi nhận của Mạng trực tiếp bị khóa. Mặc định bằng thời hạn trả hàng của Chiến dịch cộng 7 ngày, trần 90 ngày. Trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn; sau khi khóa, chỉ điều chỉnh bằng Giao dịch bù trừ (FR-108).
- **Giao dịch bù trừ** — khoản điều chỉnh riêng cho một đơn đã khóa, có người duyệt. Giao dịch bù trừ đổi số Nhà bán trực tiếp phải trả, và khi cần thì sinh Bút toán Điều chỉnh cho Sale hoặc Thành viên (FR-108).
- **Hoa hồng gốc** — số tiền Nhà bán trực tiếp trả cho một Đơn ghi nhận theo quy tắc hoa hồng của Chiến dịch, chưa gồm Phí. Hoa hồng gốc là Hoa hồng thực tế của đơn Mạng trực tiếp (FR-95).
- **Tổng Nhà bán trả** — Hoa hồng gốc cộng Phí phía Nhà bán của một đơn. Đây là "tổng chi phí mỗi đơn" mà Nhà bán trực tiếp thấy (FR-95).
- **Hoa hồng sale** — Hoa hồng gốc trừ Phí phía Sale, tức số Sale nhận ròng cho một đơn. Hoa hồng sale không bao giờ âm và được ghi thành Bút toán Hoa hồng sale (FR-95, FR-113).
- **Sổ hoa hồng sale** — sổ Bút toán của một Sale, tách khỏi Sổ hoàn tiền của cùng Thành viên vì khác loại thu nhập và khác Chính sách thuế `[ASSUMPTION]`. Sổ hoa hồng sale theo đúng quy tắc của Sổ hoàn tiền: Bút toán, Số dư chờ duyệt, Số dư khả dụng, Khóa chi, Yêu cầu chi trả, Kỳ chi trả. Ở §5.7, các quy tắc viết cho Thành viên và Sổ hoàn tiền cũng áp cho Sale và Sổ hoa hồng sale, trừ khi ghi khác (FR-113).
- ***Chờ nhãn hàng thanh toán*** — trạng thái hiển thị của Bút toán Hoa hồng sale khi đơn đã Đã duyệt nhưng Chủ hệ thống chưa nhận tiền của Nhà bán trực tiếp cho đơn đó. Tên trạng thái giữ theo quyết định ngày 2026-11-26; "nhãn hàng" ở đây là Nhà bán trực tiếp (FR-113).
- **Tài khoản trả trước** — tiền Nhà bán trực tiếp trả trước cho dịch vụ của chính nền tảng, nạp bằng chuyển khoản hoặc VietQR có Mã nạp. Mỗi lần nạp có hóa đơn. Tiền này không rút được, không chuyển được cho bên khác, chỉ được hoàn khi chấm dứt hợp đồng. Không gọi là "ví" (FR-109).
- **Số dư trả trước** — số tiền còn lại của Tài khoản trả trước, gồm phần *tạm giữ* cho đơn chưa khóa và phần *còn dùng được* (FR-109).
- **Mã nạp** — mã riêng của mỗi Nhà bán trực tiếp, ghi trong nội dung chuyển khoản để hệ thống tự khớp khoản nạp (FR-109).
- **Hợp đồng đối soát** — hình thức thu tiền trả sau: hằng tháng hệ thống lập hóa đơn cho các đơn đã khóa, Nhà bán trực tiếp thanh toán trong hạn (FR-110).
- **Hạn mức công nợ** — số tiền tối đa mà Nhà bán trực tiếp dùng Hợp đồng đối soát được nợ, gồm hóa đơn chưa thanh toán và đơn chưa lập hóa đơn. Vượt hạn mức thì Chiến dịch tự dừng (FR-110).
- **Phải thu Nhà bán trực tiếp** — số tiền Nhà bán trực tiếp còn nợ Chủ hệ thống: hóa đơn chưa thanh toán, Phí chưa thu, và phần đơn Đã duyệt mà Số dư trả trước không đủ để trừ (FR-109, FR-110).
"""
t = rep(t,
    "- **Trần tiền ghi mỗi đơn** — quy tắc: với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn. Thưởng khuyến mại nằm ngoài trần này (FR-24).\n",
    "- **Trần tiền ghi mỗi đơn** — quy tắc: với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn. Thưởng khuyến mại nằm ngoài trần này (FR-24).\n" + GL_POLICY + GL_NET)

# §4 intro
t = rep(t,
    "Hệ thống có ba nhóm tác nhân:\n- **Người dùng cuối** dùng web và PWA.\n",
    "Hệ thống có bốn nhóm tác nhân:\n- **Người dùng cuối** dùng web và PWA.\n- **Người dùng Cổng Nhà bán** làm việc cho một Nhà bán trực tiếp (§4.4).\n")

# §4.1 Sale row
t = after(t,
    "| Xem đơn chi tiết hoặc dữ liệu cá nhân của Người được giới thiệu |\n",
    "| **Sale** | Thành viên có Hồ sơ Sale đã được duyệt (FR-100). Đây là trạng thái của Thành viên, không phải loại tài khoản riêng `[ASSUMPTION]` | Mọi quyền của Thành viên; lấy Link sale và Mã sale của Chiến dịch đang chạy; xem lượt click, đơn và Hoa hồng sale của mình; nhận chi Hoa hồng sale tự động theo Kỳ chi trả (FR-101, FR-113) | Xem dữ liệu cá nhân người mua; lấy link của Chương trình sàn khi cờ \"Cho Sale lấy link\" tắt (FR-85); tự tạo Yêu cầu chi trả |\n")

# §4.2 roles
t = after(t,
    "| **Người xem báo cáo** | Chỉ xem dashboard và báo cáo, đã ẩn dữ liệu cá nhân | Dành cho cố vấn hoặc nhà đầu tư |\n",
    "| **Quản lý Nhà bán trực tiếp** `[ASSUMPTION: vai trò mới cho §5.19]` | Sàng lọc và đề xuất mở Nhà bán trực tiếp; rà Chiến dịch; duyệt Hồ sơ Sale và gán Hạng sale; hỗ trợ Kiểm tra tích hợp; xử lý tranh chấp đơn giữa Sale và Nhà bán trực tiếp; đề xuất Giao dịch bù trừ; gỡ Link sale | Không thao tác tiền của Tài khoản trả trước hay hóa đơn. Mở Nhà bán vẫn cần Owner duyệt (FR-88) |\n"
    "| **Kế toán công nợ** `[ASSUMPTION: vai trò mới cho §5.19]` | Khớp khoản nạp và thanh toán của Nhà bán trực tiếp; lập và gửi hóa đơn; theo dõi Phải thu Nhà bán trực tiếp; đề xuất Hạn mức công nợ và hoàn Số dư trả trước khi chấm dứt hợp đồng | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ. Tài khoản đề xuất không tự duyệt đề xuất của mình |\n")

t = rep(t,
    "| Soạn Chính sách | ✔ | | | | | ✔ | | | |",
    "| Soạn Chính sách (trừ Chính sách thuế, xem ma trận bổ sung) | ✔ | | | | | ✔ | | | |")
t = rep(t,
    "◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế, ngưỡng chi trả và Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi |",
    "◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, ngưỡng tự duyệt Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi |")

MATRIX2 = """
**Ma trận Quyền bổ sung cho Mạng trực tiếp** (§5.19). Hai Vai trò Quản lý Nhà bán trực tiếp và Kế toán công nợ không có Quyền nào ở ma trận trên `[ASSUMPTION]`; Quyền của họ chỉ nằm ở bảng này.

| Quyền | Owner | Super Admin | Admin VH | Kế toán | QL chính sách | KS rủi ro | QL Nhà bán TT | KT công nợ |
|---|---|---|---|---|---|---|---|---|
| Sàng lọc Nhà bán trực tiếp và đề xuất mở (FR-97) | ✔ | | ✔ | | | | ✔ | |
| Duyệt mở Nhà bán trực tiếp (FR-88, FR-97) | ✔ | | | | | | | |
| Rà, tạm dừng Chiến dịch; xử lý tranh chấp đơn (FR-99, FR-106) | ✔ | | | | | | ✔ | |
| Duyệt Hồ sơ Sale có cờ, gán Hạng sale (FR-100) | ✔ | | | | | | ✔ | |
| Khóa Sale (FR-100) | ✔ | | | | | ✔ | ✔ | |
| Bật, tắt cờ "Cho Sale lấy link" của Chương trình (FR-85) | ✔ | | | | | | | |
| Đề xuất Giao dịch bù trừ (FR-108) | | | | | | | ✔ | |
| Duyệt Giao dịch bù trừ (FR-108) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | ◐ dưới ngưỡng tự duyệt Điều chỉnh (§4.2) |
| Khớp tay khoản nạp và thanh toán; xác nhận khớp tay (FR-109, FR-111) | ◐ xác nhận | | | | | | | ◐ khớp tay; xác nhận khoản do tài khoản khác khớp |
| Lập, gửi hóa đơn (FR-111) | ✔ | | | | | | | ✔ |
| Đề xuất Hạn mức công nợ; đề xuất hoàn Số dư trả trước (FR-109, FR-110) | | | | | | | | ✔ |
| Duyệt Hạn mức công nợ; duyệt hoàn Số dư trả trước (FR-109, FR-110) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | |
| Soạn Chính sách phí (FR-94) | ✔ | | | | ✔ | | | |
| Soạn Chính sách thuế (FR-96) | ✔ | | | ✔ | | | | |
| Gỡ Link sale, Mã sale, Chiến dịch theo Yêu cầu gỡ (FR-65, FR-115) | ✔ | | ✔ | | | | ✔ | |
| Cấu hình quy tắc gian lận của Mạng trực tiếp (FR-116) | | | | | | ✔ | | |
| Xuất thông tin cho cơ quan quản lý TMĐT (FR-115) | ✔ | | | | | | | |
| Bật, tắt công tắc Tài khoản trả trước và eKYC Sale (FR-91) | ✔ | | | | | | | |
| Xem dashboard và báo cáo Mạng trực tiếp (FR-73, FR-74) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
"""
t = rep(t,
    "| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |\n",
    "| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |\n" + MATRIX2)

t = rep(t,
    "  - Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính.",
    "  - Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính.\n"
    "  - Chế độ đội nhỏ không áp dụng cho Chính sách thuế `[ASSUMPTION]`.")
t = rep(t,
    "Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế (FR-89), ngưỡng chi trả và lịch Kỳ chi trả (FR-28) `[ASSUMPTION]`, ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85).",
    "Trần hoa hồng, Tỉ giá quy đổi, lịch Kỳ chi trả (FR-28) `[ASSUMPTION]`, ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85), Hạn mức công nợ (FR-110). Quy tắc thuế, ngưỡng chi trả và Phí chuyển khoản nay nằm trong Chính sách thuế và Chính sách phí, nên đi qua phê duyệt Chính sách (FR-36, FR-94, FR-96).")
t = after(t,
    "- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72).\n",
    "- Với Mạng trực tiếp: tài khoản đề xuất Giao dịch bù trừ, Hạn mức công nợ hoặc hoàn Số dư trả trước không duyệt chính đề xuất đó. Khoản nạp hoặc thanh toán khớp tay cần một tài khoản khác xác nhận (FR-108 đến FR-111).\n")

# §4.3 external systems
EXT = """| **Haravan** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng của nền tảng: nhận webhook đơn, đọc Order API, ghi `click_id` vào `note_attributes` (FR-104) | Webhook ký HMAC-SHA256; danh sách topic đơn chỉ có trong partner portal; có quy trình duyệt app [M-23][M-24][M-27] |
| **Sapo Web** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng của nền tảng: webhook `orders/*` và `refunds/create`, Order API (FR-104) | Không thấy chữ ký HMAC trên webhook, nên đối chiếu lại qua Order API [M-30][M-31] |
| **WooCommerce** | Nền tảng web của Nhà bán trực tiếp | Plugin chạy phía máy chủ: đặt cookie first-party, ghi `click_id` vào `meta_data` của đơn, gửi đơn (FR-104) | Thị phần lớn nhất, nhưng hai nguồn cho số lệch nhau [M-35][M-36][M-50][M-51] |
| **Shopify** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng đợt 3: web pixel `checkout_completed`, GraphQL Admin API (FR-104) | Đã bỏ script ở trang Thank you; REST Admin API là legacy [M-39][M-41][M-42] |
| **Nhanh.vn** | Nền tảng web của Nhà bán trực tiếp | Không có plugin; Nhà bán gửi Postback S2S hoặc tải file (FR-103, FR-106) | Webhook chỉ gửi cho đơn do hệ thống ngoài đẩy vào [M-44] |
| **KiotViet** | Nền tảng bán hàng của Nhà bán trực tiếp | Không có plugin; Nhà bán gửi Postback S2S hoặc tải file (FR-103, FR-106) | API là tính năng trả phí; không thấy trường tùy chỉnh để gắn `click_id` [M-46][M-48] |
| **Hệ thống riêng của Nhà bán trực tiếp** | Nền tảng web tự xây | Postback S2S, hoặc Mã nhúng JavaScript (FR-103, FR-105) | Nhà bán tự lập trình theo đặc tả ở addendum §K |
| **Ngân hàng nhận tiền nạp của Chủ hệ thống** | Thanh toán (nhận) | Nhận chuyển khoản và VietQR có Mã nạp hoặc mã hóa đơn; sao kê được nhập để khớp khoản nạp và thanh toán (FR-109, FR-111) | `[ASSUMPTION: bản đầu nhập sao kê, không tích hợp API ngân hàng]` |
| **Nhà cung cấp hóa đơn điện tử** | Hóa đơn | Xuất hóa đơn cho mỗi lần nạp và hóa đơn đối soát tháng (FR-111) | `[ASSUMPTION]`; chưa rõ xuất trên tổng tiền hay chỉ trên Phí (§13 Q31) |
| **Nhà cung cấp eKYC** | Định danh | Chưa tích hợp. Hồ sơ Sale có chỗ gắn, Công tắc eKYC Sale mặc định tắt (FR-100) | Research cho rằng Điều 25 Luật 122/2025 bắt buộc eKYC Sale [M-82] (R-25) |
| **Shopee MCN, TikTok Shop TAP, Lazada Bên Liên Kết Thứ Cấp** | Tư cách phát link sàn cho Sale | Căn cứ để bật cờ "Cho Sale lấy link" của Chương trình sàn (FR-85) | MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh; theo bản diễn giải, Shopee tự trả cho đơn vị thứ cấp; Lazada cần chấp thuận bằng văn bản [M-106][M-110][M-118] |
"""
t = rep(t,
    "| **Google** | Định danh | Đăng nhập bằng Google | — |\n",
    EXT + "| **Google** | Định danh | Đăng nhập bằng Google | — |\n")

# §4.4
S44 = """### 4.4 Người dùng Cổng Nhà bán

Mỗi Nhà bán trực tiếp có một hoặc nhiều Tài khoản Cổng Nhà bán. Tài khoản này tách khỏi tài khoản Thành viên và Tài khoản quản trị (FR-98).

| Tác nhân | Làm được | Không làm được |
|---|---|---|
| **Chủ Nhà bán** | Mọi thao tác của Nhà bán trực tiếp trong Cổng Nhà bán: tạo và khóa Tài khoản Cổng Nhà bán khác; khai và đổi Chiến dịch; cài tích hợp, chạy Kiểm tra tích hợp, xoay khóa postback; xác nhận, hủy, sửa đơn trước khi khóa; đề xuất Giao dịch bù trừ; duyệt Sale tham gia Chiến dịch; gán Mã sale; nạp tiền; xem hóa đơn; ký Hợp đồng đối soát | Xem dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng; sửa đơn đã khóa (chỉ đề xuất Giao dịch bù trừ, FR-108); rút hoặc chuyển Số dư trả trước |
| **Kế toán Nhà bán** | Nạp tiền; xem và tải hóa đơn, Số dư trả trước, công nợ; xác nhận, hủy, sửa đơn trước khi khóa; tải file đơn (FR-106) | Đổi Chiến dịch, tích hợp, khóa postback; tạo Tài khoản Cổng Nhà bán |

"""
t = rep(t, "\n## 5. Tính năng\n", "\n" + S44 + "## 5. Tính năng\n")

save("prd.md", t)
print("s1 ok")
