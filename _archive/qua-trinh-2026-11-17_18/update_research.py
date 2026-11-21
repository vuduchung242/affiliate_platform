import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
D = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17"
P = D + r"\prd.md"
A = D + r"\addendum.md"
s = open(P, encoding='utf-8').read()

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, (n, old[:90])
    s = s.replace(old, new)

# FR-1 consent per purpose
rep("""- Thành viên phải đồng ý Điều khoản sử dụng và Chính sách xử lý dữ liệu cá nhân trước khi tài khoản được tạo. Hệ thống lưu phiên bản điều khoản và thời điểm đồng ý.
""", """- Thành viên phải đồng ý Điều khoản sử dụng và Chính sách xử lý dữ liệu cá nhân trước khi tài khoản được tạo. Hệ thống lưu phiên bản điều khoản và thời điểm đồng ý.
- Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn [94].
- Đăng ký không yêu cầu định danh điện tử (eKYC). Đây là quyết định của anh ngày 2026-11-18, xem §7 về Luật 122/2025 Điều 25.
""")

# FR-2 member responsibility
rep("""- Tên chủ tài khoản phải khớp với họ tên Thành viên đã khai. Nếu không khớp, hệ thống cảnh báo, và Yêu cầu chi trả đầu tiên tự chuyển sang Kế toán xác minh thủ công `[ASSUMPTION]`.
""", """- Tên chủ tài khoản phải khớp với họ tên Thành viên đã khai. Nếu không khớp, hệ thống cảnh báo, và Yêu cầu chi trả đầu tiên tự chuyển sang Kế toán xác minh thủ công `[ASSUMPTION]`.
- Thành viên tự chịu trách nhiệm về tính đúng của Tài khoản nhận tiền. Màn hình khai báo ghi rõ điều này, và Thành viên phải xác nhận trước khi lưu.
- Chuyển khoản thất bại thì đi theo nhánh *Chuyển thất bại* của FR-29: số tiền trả về Số dư khả dụng. Nếu chuyển khoản đã thành công tới đúng tài khoản Thành viên khai, nền tảng không chi lại, kể cả khi Thành viên khai nhầm.
""")

# FR-19
rep("""- Trước khi phát hành, độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8.

**Ghi chú:** research chưa nghiên cứu cách ghép sản phẩm giữa các sàn (§13 Q4).""",
"""- Chỉ những nhóm có độ tin cậy từ ngưỡng cấu hình trở lên, hoặc đã được Admin vận hành xác nhận, mới được dùng ở so sánh giá (FR-17), nhãn giá thấp nhất (FR-18) và gợi ý Nhà bán khác (FR-10).
- Nhóm ứng viên của Sản phẩm nhiều traffic được đưa vào hàng chờ để Admin vận hành duyệt.
- Admin vận hành bật ghép nhóm theo từng Ngành hàng. Bản đầu ưu tiên các ngành có thương hiệu và model rõ ràng.
- Trước khi phát hành, độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8.

**Ghi chú:** không Nguồn dữ liệu nào trả mã vạch hay model; tiêu đề tiếng Việt do seller tự viết; chưa có benchmark tiếng Việt [100][103][104][105]. Cách làm gợi ý nằm ở addendum §B.""")

# FR-77 signals
rep("""**Ghi chú:** tuyến dữ liệu cho từng tín hiệu theo Nhà bán nằm trong addendum §B.""",
"""- Hệ thống lưu ảnh chụp lượng bán định kỳ để tự tính tốc độ tăng, vì Nguồn dữ liệu chỉ trả lượng bán tích lũy [99].
- Khi một Nhà bán thiếu tín hiệu, Điểm xu hướng tính từ các tín hiệu còn lại. Sản phẩm của Nhà bán đó mang nhãn "tín hiệu hạn chế", và lý do gợi ý không nêu tín hiệu bị thiếu.

**Ghi chú:** tín hiệu có được khác nhau theo Nhà bán [79][99][100][101]:
- Shopee: lượng bán tích lũy, rating, % giảm.
- TikTok Shop: lượng bán (có thể bị ẩn), không có rating.
- Lazada: chỉ có giá, % giảm và ngành; không có lượng bán.
- Tiki: chưa có Nguồn dữ liệu.

Vì vậy bản đầu, Điểm xu hướng đầy đủ chỉ có cho Shopee và TikTok Shop. Lazada dựa vào Deal, giá và dữ liệu nội bộ. Chi tiết ở addendum §E.""")

# FR-78 keep, add flag
rep("""- Admin vận hành tắt được việc dùng lại video của shop cho từng Nhà bán hoặc từng Kênh MXH, nếu điều khoản của Nhà bán hoặc nền tảng MXH không cho phép (§13 Q16).
""", """- Admin vận hành tắt được việc dùng lại video của shop cho từng Nhà bán hoặc từng Kênh MXH, nếu điều khoản của Nhà bán hoặc nền tảng MXH không cho phép (§13 Q16).
- Nhà bán có điều khoản đã biết là cấm dùng nội dung của bên thứ ba khi chưa được phép mang cờ cảnh báo trong CMS. Hiện có Lazada, khoản 43(6) [16]. Biên tập viên và người duyệt thấy cờ này khi đính kèm media của shop.
""")

# FR-79 R14
rep("""- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình, hệ thống cảnh báo Biên tập viên và người duyệt.
""", """- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình, hệ thống cảnh báo Biên tập viên và người duyệt.
- Khi Bài đăng lại dùng lại đúng video hoặc ảnh của Bài đăng trước trên cùng Kênh MXH, hệ thống cũng cảnh báo. Meta hạ phân phối bản sao trùng lặp, và TikTok không đưa nội dung không nguyên bản lên For You [69][86].
""")

# FR-82 K6
rep("""- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực, ví dụ "Hoàn tới 4,2%" hoặc "Hoàn 40.000đ mỗi khóa học".""",
"""- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực, ví dụ "Hoàn tới 4,2%" hoặc "Hoàn 40.000đ mỗi khóa học".
- Các cảnh báo gắn với giới hạn điều khoản của Chương trình (FR-85) hiện trên Cửa hàng hoàn tiền và ngay trước khi đi tới Nhà bán. Ví dụ với khách sạn: đặt và thanh toán bằng tên của chính mình (quy tắc Reselling của Agoda), hoàn tất trên cùng thiết bị, tiền hoàn duyệt sau ngày trả phòng [D-18][D-23].""")

# FR-89 tax, insert after FR-30 block (before ### 5.8)
rep("""### 5.8 Dịch vụ chính sách
""", """#### FR-89: Khấu trừ thuế TNCN khi chi trả

Kế toán cấu hình quy tắc khấu trừ thuế cho Yêu cầu chi trả: bật hoặc tắt, ngưỡng mỗi lần chi (mặc định 5.000.000đ), tỉ lệ (mặc định 10%), Kỳ hiệu lực và căn cứ. Mặc định của NĐ 253/2026 [44][98].

**Hệ quả (kiểm thử được):**
- Quy tắc mặc định **tắt**, cho tới khi kế toán hoặc luật sư xác nhận tiền hoàn là khoản thu nhập phải khấu trừ (§13 Q2). Bật, tắt hay đổi quy tắc đều cần Owner duyệt và được ghi Nhật ký kiểm toán.
- Khi quy tắc bật, với Yêu cầu chi trả từ ngưỡng trở lên, hệ thống tính số tiền khấu trừ và số tiền thực chuyển. Thành viên thấy cả hai con số trước khi gửi yêu cầu.
- Yêu cầu chi trả lưu số khấu trừ và phiên bản quy tắc đã áp dụng. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng từ ngưỡng trở lên, Kế toán và Kiểm soát rủi ro nhận cảnh báo `[ASSUMPTION: cách gộp cần kế toán xác nhận]`.
- FR-74 xuất được danh sách khấu trừ theo tháng và theo năm, phục vụ kê khai và quyết toán.

### 5.8 Dịch vụ chính sách
""")

# FR-74
rep("""- Báo cáo chi trả theo năm đủ để tính nghĩa vụ thuế, nếu luật sư hoặc kế toán xác nhận có nghĩa vụ đó (§13 Q2).""",
"""- Báo cáo chi trả theo năm đủ để tính nghĩa vụ thuế, nếu luật sư hoặc kế toán xác nhận có nghĩa vụ đó (§13 Q2).
- Báo cáo khấu trừ thuế theo tháng và theo năm khi FR-89 đang bật: Thành viên, số tiền chi, số đã khấu trừ, ngày chi.""")

# §7 data protection
rep("""- **Dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025).** Số tài khoản ngân hàng là dữ liệu cá nhân nhạy cảm. Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ [40]. Yêu cầu kéo theo:""",
"""- **Dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025, hiệu lực 2026-01-01).** Số tài khoản ngân hàng có phải dữ liệu nhạy cảm hay không đang có nguồn mâu thuẫn: danh mục trong văn bản không nêu tên "số tài khoản" [93], nhưng nguồn thứ cấp gộp nó vào "thông tin tài khoản" [40][96]. PRD xử lý theo hướng thận trọng, coi đây là dữ liệu nhạy cảm. Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ [40]. Yêu cầu kéo theo:""")
rep("""  - đánh giá tác động xử lý dữ liệu (DPIA) và có người phụ trách bảo vệ dữ liệu `[NOTE FOR PM: cần xác nhận với luật sư]`.""",
"""  - đồng ý tách theo từng mục đích, không đánh dấu sẵn (FR-1) [94];
  - thông báo vi phạm dữ liệu trong 72 giờ [95];
  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`;
  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A).""")

# §7 Luật 122 Điều 25
rep("""  - Việc nền tảng có phải đăng ký và có pháp nhân hay không còn chưa rõ (§13 Q3) [34][35].""",
"""  - Việc nền tảng có phải đăng ký và có pháp nhân hay không còn chưa rõ (§13 Q3) [34][35].
  - **Điều 25 (định danh điện tử).** Bên tạo link hoặc mã giới thiệu cho người tiếp thị liên kết phải xác thực điện tử danh tính người đó trước khi cấp link [89][33]. Cục TMĐT coi đây là điều kiện bắt buộc [91]. Nếu Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu cho người khác (FR-8, FR-38, FR-53), nền tảng có thể bị coi là bên cung cấp dịch vụ và phải eKYC Thành viên. Đây là suy luận, chưa nguồn nào bàn tới. Anh đã quyết định chưa làm eKYC (2026-11-18): Thành viên đăng ký bằng số điện thoại hoặc email như bình thường (FR-1). `[NOTE FOR PM: rủi ro R-18; xem lại trước khi ra mắt công khai, §13 Q21.]`""")

# §7 FR-78 bullet
rep("""  - Video và ảnh của shop được dùng lại nguyên bản và ghi nguồn (FR-78). Plan và research từng khuyên không dùng lại video của shop, vì Lazada cấm chỉnh sửa tài liệu quảng bá [16], TikTok cấm app chèn thương hiệu [64], và ảnh có thể được bảo hộ bản quyền [77]. Anh đã quyết định dùng lại. Hệ thống phải tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH (§13 Q16).""",
"""  - Video và ảnh của shop được dùng lại nguyên bản và ghi nguồn (FR-78). Research làm mới (2026-11-18) xác nhận rủi ro:
    - Lazada cấm dùng nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) và chỉ cho dùng tài liệu do Lazada cung cấp, không được chỉnh sửa (khoản 56) [16].
    - Ảnh chụp được bảo hộ bản quyền tự động [88][77].
    - Meta giảm phân phối toàn trang với tài khoản đăng lại nhiều lần nội dung của người khác; TikTok không đưa nội dung không nguyên bản lên For You [69][86].

    Anh giữ quyết định dùng lại (2026-11-18). Hệ thống phải tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH, và gắn cờ cảnh báo với Nhà bán đã biết là cấm (FR-78, §13 Q16).""")

# §7 tax
rep("""- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. Việc chi tiền hoàn cho Thành viên có phải khấu trừ thuế hay không còn chưa rõ (§13 Q2). Hệ thống phải xuất được dữ liệu phục vụ thuế (FR-74).""",
"""- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. NĐ 253/2026 (hiệu lực 2026-07-01) yêu cầu khấu trừ 10% với khoản chi cho cá nhân từ 5 triệu đồng/lần trở lên [44][98]. Chưa có hướng dẫn nào nói tiền hoàn là thu nhập hay là chiết khấu (§13 Q2). Hệ thống làm sẵn năng lực khấu trừ, mặc định tắt (FR-89), và không chia nhỏ lệnh chi để né ngưỡng. Hệ thống phải xuất được dữ liệu phục vụ thuế (FR-74).""")

# §9.2 out of scope
rep("""- Tiện ích trình duyệt (browser extension) tự chèn hoàn tiền.
""", """- Tiện ích trình duyệt (browser extension) tự chèn hoàn tiền.
- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).
""")

# §10 risks
rep("""| R-13 | Dùng lại video của shop bị Nhà bán, shop hoặc nền tảng MXH coi là vi phạm (bản quyền, điều khoản affiliate, nội dung không nguyên bản bị giảm phân phối) | Trung bình |""",
"""| R-13 | Dùng lại video của shop bị Nhà bán, shop hoặc nền tảng MXH coi là vi phạm (bản quyền, điều khoản affiliate, nội dung không nguyên bản bị giảm phân phối). Research làm mới xác nhận Lazada cấm rõ ràng [16] | Cao |""")
rep("""| R-14 | Gợi ý Sản phẩm xu hướng kém chính xác vì tín hiệu bán hàng của một số Nhà bán không đầy đủ | Trung bình | Hiển thị lý do gợi ý (FR-77); Admin vận hành chỉnh trọng số, ghim hoặc loại Sản phẩm |""",
"""| R-14 | Gợi ý Sản phẩm xu hướng kém chính xác vì tín hiệu bán hàng của một số Nhà bán không đầy đủ (Lazada không có lượng bán, Tiki chưa có nguồn) [100] | Trung bình | Hiển thị lý do gợi ý và nhãn "tín hiệu hạn chế" (FR-77); tự lưu ảnh chụp lượng bán; Admin vận hành chỉnh trọng số, ghim hoặc loại Sản phẩm |""")
rep("""| R-12 | Nguồn research đã cũ (19/39 claim quá hạn) | Trung bình | Chạy lại bước Refresh của research trước 2026-12-01 |""",
"""| R-18 | Nền tảng bị coi là bên cung cấp dịch vụ tiếp thị liên kết theo Luật 122/2025 Điều 25 vì Thành viên chia sẻ link hoặc mã, trong khi chưa eKYC Thành viên | Trung bình | Anh chấp nhận rủi ro ở bản đầu (§7). Hỏi luật sư (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89] |
| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải | Trung bình | FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi (§13 Q2) |
| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18) | Trung bình | Chạy Refresh trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |""")

# SM-8
rep("""- **SM-8: Độ chính xác ghép Nhóm sản phẩm tương đương** trên bộ mẫu kiểm thử ≥ 95% precision. Đo FR-19.""",
"""- **SM-8: Độ chính xác của Nhóm sản phẩm tương đương được hiển thị** (vượt ngưỡng tin cậy hoặc đã có người duyệt) ≥ 95% precision trên bộ mẫu kiểm thử. Độ phủ, tức tỉ lệ Sản phẩm có ít nhất một nhóm được hiển thị, được theo dõi nhưng chưa đặt mục tiêu. Đo FR-19. Research ghi nhận mô hình tốt nhất trên benchmark chỉ đạt 0,64–0,89 F1 trên toàn bộ cặp [104], nên mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp.""")
rep("""- **SM-C5: Số Deal hiển thị.** Nhiều Deal nhưng sai thì phản tác dụng. Đối trọng của SM-5, đi kèm SM-9.""",
"""- **SM-C5: Số Deal hiển thị.** Nhiều Deal nhưng sai thì phản tác dụng. Đối trọng của SM-5, đi kèm SM-9.
- **SM-C6: Độ phủ ghép nhóm.** Hạ ngưỡng tin cậy để tăng độ phủ sẽ làm giảm precision. Đối trọng của SM-8.""")

# §13
rep("""2. **Thuế và tính chất pháp lý của khoản chi hoàn tiền.** Có phải khấu trừ thuế khi chi không (ngưỡng 5 triệu/lần theo NĐ 253/2026 hay NĐ 252/2026)? "Số dư phải trả" có bị coi là ví không? Cần luật sư hoặc kế toán. *(chặn chi tiền thật)*""",
"""2. **Thuế và tính chất pháp lý của khoản chi hoàn tiền.** Tiền hoàn có phải là thu nhập phải khấu trừ 10% khi chi từ 5 triệu/lần theo NĐ 253/2026 không [44][98]? Nếu có, nhiều Yêu cầu chi trả trong cùng ngày có phải gộp lại để tính ngưỡng không? "Số dư phải trả" có bị coi là ví không (research chưa thấy văn bản sửa NĐ 52/2024 [97])? Cần luật sư hoặc kế toán. *(chặn bật FR-89 và chặn chi tiền thật)*""")
rep("""4. **Cách ghép Nhóm sản phẩm tương đương** giữa các Nhà bán. Research chưa nghiên cứu. Đề xuất chạy thêm một đợt nghiên cứu kỹ thuật riêng. *(chặn chất lượng Trụ cột 3)*""",
"""4. **Cách ghép Nhóm sản phẩm tương đương** giữa các Nhà bán. Research làm mới đã gợi ý cách làm (D6f, addendum §B). Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn chất lượng Trụ cột 3)*""")
rep("""16. **Quyền dùng lại video và ảnh của shop.** Điều khoản Shopee, Lazada, TikTok Shop và AccessTrade có cho phép affiliate đăng lại video và ảnh của shop lên Fan Page, Instagram, TikTok không? Có cần xin phép shop không? *(cần trả lời trước khi bật FR-78 trên từng Nhà bán)*""",
"""16. **Quyền dùng lại video và ảnh của shop.** Lazada: đã rõ là cấm khi chưa được phép (khoản 43(6)) [16]. Shopee, TikTok Shop, AccessTrade, Ecomobi: chưa đọc được toàn văn điều khoản; không tìm thấy điều khoản nào cấp quyền này. Có cần xin phép shop không? *(anh đã quyết định vẫn bật FR-78; câu trả lời quyết định có tắt theo từng Nhà bán không)*""")
rep("""17. **Tín hiệu xu hướng theo Nhà bán.** Lazada và Tiki có cung cấp lượng bán hoặc tốc độ bán qua Nguồn dữ liệu không? Nếu không, Điểm xu hướng của hai Nhà bán này chỉ dựa trên dữ liệu nội bộ và Deal.""",
"""17. **Tín hiệu xu hướng theo Nhà bán.** Đã trả lời một phần: Lazada qua AccessTrade không có lượng bán, Tiki chưa có Nguồn dữ liệu [100]. Còn mở: căn cứ xếp hạng của `/v1/top_products` (AccessTrade) [101], và có nguồn chính thức nào cho bảng xếp hạng ngành trên sàn không.""")
rep("""20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Nguồn nào cung cấp được dữ liệu này, và có được phép dùng không?""",
"""20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API và phải giữ nguyên thứ hạng [D-18][D-19]. Các Nhà bán du lịch khác chưa rõ.
21. **Luật 122/2025 Điều 25.** Khi Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu, nền tảng có phải là "bên cung cấp dịch vụ tiếp thị liên kết" và phải eKYC Thành viên không? Cần luật sư. *(không chặn xây dựng; xem lại trước khi ra mắt công khai)*
22. **Tour trọn gói và Điều 40 Luật Du lịch.** Quảng bá tour trọn gói bằng link hoàn tiền có bị coi là "đại lý lữ hành", phải đăng ký kinh doanh và có hợp đồng đại lý không [D-49]? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)*""")

# §14
s = s.rstrip('\n') + """
- FR-89: Cảnh báo khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng vượt ngưỡng khấu trừ.
"""
open(P, 'w', encoding='utf-8').write(s)

# addendum
a = open(A, encoding='utf-8').read()
def arep(old, new):
    global a
    assert a.count(old) == 1, old[:80]
    a = a.replace(old, new)

arep("## C. Cơ chế mở thẳng app Sàn (cho FR-9)", """**Ghép Nhóm sản phẩm tương đương (cho FR-19, SM-8; theo research D6f)**
1. Chặn ứng viên theo Ngành hàng và khoảng giá.
2. Dùng LLM hoặc cross-encoder xác minh từng cặp.
3. Có người duyệt cho Sản phẩm nhiều traffic.
4. Ưu tiên ngành có thương hiệu và model rõ ràng.

Không feed nào trả GTIN hay model; trường `brand` của AccessTrade thường trống. GPT-4o đạt 81,6 F1 zero-shot và 87,1 F1 khi fine-tune trên bộ có 80% ca khó; chưa có benchmark tiếng Việt. Muốn precision ≥95% thì phải đặt ngưỡng chặt và chấp nhận độ phủ thấp.

## C. Cơ chế mở thẳng app Sàn (cho FR-9)""")

arep("## F. Chuyển khoản thủ công (cho FR-30)", """**Tín hiệu xu hướng theo Nhà bán (cho FR-77; theo research D6c)**

| Nhà bán / kênh | Tín hiệu lấy được | Thiếu |
|---|---|---|
| Shopee (`productOfferV2`) | Lượng bán tích lũy, rating, % giảm, `categoryIds`; sắp theo lượt bán hoặc hoa hồng; tối đa 500 kết quả | Tốc độ bán (phải tự lưu ảnh chụp); bảng xếp hạng ngành |
| TikTok Shop (AccessTrade v2) | `units_sold` (bị ẩn nếu creator không cho chia sẻ), sắp BEST_SELLERS hoặc hoa hồng, `category_chains` 3 cấp | Rating; lọc theo ngành |
| Lazada (AccessTrade `/v1/datafeeds`) | Giá, giá khuyến mại, % giảm, ngành, `update_time` | Lượng bán, rating, thương hiệu |
| Mọi merchant AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm bán chạy theo merchant | Không rõ căn cứ xếp hạng |
| Tiki | Không có feed | — |

Bảng xếp hạng ngay trên sàn không có kênh chính thức; muốn lấy phải cào, mà cào thì không được phép.

## F. Chuyển khoản thủ công (cho FR-30)""")

arep("## H. Đối thủ (tham khảo cho UX và định vị)", """**Quyết định ngày 2026-11-18 khi cập nhật PRD từ research làm mới**

| Chủ đề | Phương án đã cân nhắc | Anh chọn | Lý do và rủi ro chấp nhận |
|---|---|---|---|
| FR-78 dùng lại video của shop | (a) chỉ dùng creative của chương trình hoặc media có văn bản đồng ý của shop; (b) giữ dùng lại nguyên bản; (c) bỏ FR-78 | (b) | Rủi ro điều khoản Lazada và hạ phân phối MXH được chấp nhận; giảm thiểu bằng cờ cảnh báo và tắt theo Nhà bán |
| Luật 122 Điều 25 eKYC | (a) tách link khỏi việc chia sẻ + hỏi luật sư; (b) eKYC khi đăng ký; (c) eKYC trước lần chi đầu | Chưa làm eKYC; đăng ký bằng số điện thoại hoặc email | Ưu tiên ra mắt; Thành viên tự chịu nếu khai sai Tài khoản nhận tiền; xem lại ở §13 Q21 |
| Khấu trừ thuế NĐ 253/2026 | (a) có sẵn khấu trừ, chờ kế toán; (b) giới hạn mỗi lần chi dưới 5 triệu; (c) chỉ xuất dữ liệu | (a) | (b) có thể bị coi là chia nhỏ để né thuế |
| SM-8 | (a) precision cao trên nhóm hiển thị, độ phủ thấp; (b) hạ mục tiêu xuống khoảng 85%; (c) giữ ≥95% trên mọi nhóm | (a) | (c) nhiều khả năng không đạt được; (b) so sánh nhầm khoảng 1/7 |

## H. Đối thủ (tham khảo cho UX và định vị)""")
open(A, 'w', encoding='utf-8').write(a)
print('ok')
