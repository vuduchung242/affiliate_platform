import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md"
s = open(P, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:80])
    s = s.replace(old, new)

# §0 inputs
rep("""- [research.md](../../research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md): nghiên cứu khả thi kỹ thuật và pháp lý, ngày 2026-11-17.
""", """- [research.md](../../research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md): nghiên cứu khả thi kỹ thuật và pháp lý, ngày 2026-11-17, làm mới ngày 2026-11-18.
- [research domain](../../research/domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18/research.md): khung mở rộng ra mọi Lĩnh vực, ngày 2026-11-18. Tham chiếu tới tài liệu này ghi dạng `[D-n]`.
""")

# §1 vision paragraph
rep("""Nền tảng **không gói gọn trong TMĐT**. Mọi khái niệm lõi (Nhà bán, Lĩnh vực, Mô hình hoa hồng, Chính sách) đều được thiết kế tổng quát. Nhờ vậy, việc thêm Nhà bán du lịch (Agoda, Traveloka, Klook…), giáo dục trực tuyến, hay bất kỳ lĩnh vực nào có chương trình affiliate chỉ cần cấu hình và một bộ kết nối, không phải thiết kế lại. Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.""",
"""Nền tảng **không gắn cứng vào lĩnh vực nào**. Lĩnh vực là dữ liệu khai báo trong CMS, không phải code; TMĐT chỉ là Lĩnh vực được khai báo đầu tiên. Khi một ngành bất kỳ có chương trình affiliate, đội vận hành làm bốn việc trong CMS:
1. Khai báo Lĩnh vực bằng một Hồ sơ Lĩnh vực: thuộc tính Sản phẩm, tham số giá, Hành động chuyển đổi, vòng đời đơn, ràng buộc pháp lý.
2. Khai báo Nhà bán.
3. Khai báo Chương trình (Nhà bán đi qua kênh affiliate nào, điều khoản ra sao) và trỏ nó tới một Bộ kết nối.
4. Chạy checklist mở và kiểm thử attribution, rồi bật.

Nếu Nhà bán đi qua một Mạng affiliate đã có Bộ kết nối, hoặc dùng cơ chế chuẩn mà Bộ kết nối chung đọc được (link mẫu, postback, file đối soát, datafeed), toàn bộ việc này không cần phát hành phiên bản mới. Chỉ khi Nhà bán có hệ thống riêng chưa có Bộ kết nối mới phải viết thêm một Bộ kết nối theo giao diện chuẩn, và luồng lõi vẫn không đổi (§5.16, NFR-11). Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.""")

# Glossary
rep("""- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng và tham số tìm kiếm. Ví dụ: TMĐT, Du lịch, Giáo dục. Lĩnh vực được thêm bằng cấu hình trong CMS. Một Lĩnh vực có nhiều Ngành hàng.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một Lĩnh vực. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).""",
"""- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng, tham số giá và vòng đời đơn. Lĩnh vực được **khai báo** trong CMS bằng Hồ sơ Lĩnh vực (FR-84). Không có Lĩnh vực nào viết cứng trong code. Ví dụ: TMĐT, Du lịch, Giáo dục, Phần mềm, và mọi ngành khai báo sau này. Một Lĩnh vực có nhiều Ngành hàng.
- **Hồ sơ Lĩnh vực** — bộ khai báo của một Lĩnh vực: lược đồ thuộc tính Sản phẩm, tham số tìm kiếm và giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị và Chính sách hoàn tiền mặc định (FR-84).
- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc và quyết định Chặn / Cho phép kèm kiểm tra / Cho phép.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một hoặc nhiều Lĩnh vực và có một hoặc nhiều Chương trình. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).
- **Chương trình** — một Nhà bán đi qua một kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình. Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85).
- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép*, *Cấm* hoặc *Chưa rõ*, kèm bằng chứng. Chỉ *Cho phép* mới bật hoàn tiền.
- **Bộ kết nối** — phần tích hợp với hệ thống của một kênh affiliate hoặc Nhà bán, theo giao diện chuẩn (FR-86). Có ba loại: Bộ kết nối Mạng affiliate (dùng chung cho mọi Nhà bán trên mạng đó), Bộ kết nối riêng của Nhà bán, và Bộ kết nối chung (chỉ cấu hình, không cần code).""")

rep("""- **Năng lực Nhà bán** — tập các tính năng mà Nguồn dữ liệu và kênh affiliate của một Nhà bán hỗ trợ: thông tin Sản phẩm, tìm kiếm, Deal, Lịch sử giá, Voucher, mở app, postback… Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).""",
"""- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, postback… Năng lực được xác định ở cấp Chương trình, từ thao tác Bộ kết nối hỗ trợ và điều khoản cho phép. Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).""")

rep("""- **Mạng affiliate** — bên trung gian cung cấp API sản phẩm, sinh link và báo cáo đơn cho một hoặc nhiều Nhà bán. Ví dụ: AccessTrade, Ecomobi, Involve Asia. Shopee Affiliate Open API được coi là kênh affiliate trực tiếp.""",
"""- **Mạng affiliate** — bên trung gian cung cấp API sản phẩm, sinh link và báo cáo đơn cho một hoặc nhiều Nhà bán, thường ở nhiều Lĩnh vực. Ví dụ: AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads. Shopee Affiliate Open API và chương trình riêng của Nhà bán (ví dụ Agoda) được coi là kênh affiliate trực tiếp.""")

rep("""- **Mô hình hoa hồng** — cách một Nhà bán tính Hoa hồng. Có hai dạng: theo % Giá trị thuần, hoặc số tiền cố định cho mỗi Hành động chuyển đổi. Một Nhà bán có thể có mô hình khác nhau theo Ngành hàng.""",
"""- **Mô hình hoa hồng** — cách một Chương trình tính Hoa hồng, gồm một hoặc nhiều quy tắc. Mỗi quy tắc là một mẫu chọn từ Thư viện mẫu hoa hồng kèm tham số. Quy tắc có thể khác nhau theo Ngành hàng, Hành động chuyển đổi hoặc loại khách.
- **Thư viện mẫu hoa hồng** — tập mẫu tính Hoa hồng mà hệ thống hỗ trợ: % cố định, % theo ngành, theo bậc sản lượng, chỉ khách mới, chỉ kỳ thuê bao đầu, số tiền cố định mỗi hành động, tạm giữ rồi duyệt, duyệt sau ngày dùng dịch vụ… (FR-87).""")

rep("""- **Trạng thái đơn** — vòng đời của Đơn ghi nhận: *Chờ duyệt → Đã duyệt / Đã hủy*. Sau Đã duyệt, đơn có thể chuyển sang *Bị thu hồi*.""",
"""- **Trạng thái đơn** — vòng đời của Đơn ghi nhận: *Chờ duyệt → Đã duyệt / Đã hủy*. Sau Đã duyệt, đơn có thể chuyển sang *Bị thu hồi*.
- **Mẫu vòng đời đơn** — phần của Hồ sơ Lĩnh vực cho biết Đơn ghi nhận dùng những mốc ngày nào (ngày đặt, ngày bắt đầu dùng dịch vụ, ngày kết thúc dùng dịch vụ, ngày duyệt, ngày kênh trả tiền) và Thời gian duyệt dự kiến tính từ mốc nào. Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng.""")

# FR-7
rep("""Hoa hồng ước tính phụ thuộc Mô hình hoa hồng: với mô hình %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mô hình cố định, đó là số tiền cố định cho mỗi Hành động chuyển đổi. Trong đó:""",
"""Hoa hồng ước tính được tính từ quy tắc hoa hồng của Chương trình sẽ dùng cho Lượt chuyển đổi (FR-85, FR-87). Ví dụ: với mẫu %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mẫu số tiền cố định, đó là số tiền cho mỗi Hành động chuyển đổi. Trong đó:""")
rep("""- Kết quả làm tròn xuống tới 100đ `[ASSUMPTION]`.
- Hiển thị ở dạng "Hoàn tiền dự kiến", có chú thích:""",
"""- Kết quả làm tròn xuống tới 100đ `[ASSUMPTION]`.
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến (FR-85).
- Với mẫu theo bậc, Hoàn tiền dự kiến dùng bậc thấp nhất để không hứa quá `[ASSUMPTION]`. Với Chương trình trả bằng ngoại tệ, Hoàn tiền dự kiến quy đổi sang VND theo tỉ giá cấu hình.
- Hiển thị ở dạng "Hoàn tiền dự kiến", có chú thích:""")

# FR-8 one line
rep("""- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, kênh (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách.""",
"""- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, Chương trình, kênh (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách.""")

# FR-83
rep("""Mỗi Lĩnh vực định nghĩa hai thứ trong CMS:""", """Mỗi Lĩnh vực định nghĩa hai thứ trong Hồ sơ Lĩnh vực (FR-84):""")
rep("""- Thêm Lĩnh vực mới không cần phát hành phiên bản mới, nếu các Nhà bán của Lĩnh vực đó dùng bộ kết nối có sẵn.
""", """- Thêm Lĩnh vực mới không cần phát hành phiên bản mới, nếu các Nhà bán của Lĩnh vực đó dùng Bộ kết nối có sẵn hoặc Bộ kết nối chung (FR-86).
""")

# FR-21, FR-22
rep("""Hệ thống quy mỗi dòng đơn về đúng Thành viên (hoặc Bài đăng) qua Sub_id, rồi tạo Đơn ghi nhận gồm: mã đơn của Nhà bán, Sản phẩm, Giá trị thuần, Hoa hồng thực tế, Trạng thái đơn, thời điểm đặt, Lượt chuyển đổi gốc.""",
"""Hệ thống quy mỗi dòng đơn về đúng Thành viên (hoặc Bài đăng) qua Sub_id, rồi tạo Đơn ghi nhận gồm: mã đơn của Nhà bán, Chương trình, Sản phẩm, Hành động chuyển đổi, Giá trị thuần, Hoa hồng thực tế (tiền tệ gốc và quy đổi VND), Trạng thái đơn, các mốc ngày theo Mẫu vòng đời đơn của Lĩnh vực, Lượt chuyển đổi gốc.""")
rep("""- Bảng ánh xạ trạng thái của từng kênh affiliate cấu hình được trong CMS.
""", """- Bảng ánh xạ trạng thái của từng Chương trình cấu hình được trong CMS (FR-85).
- Thời gian duyệt dự kiến hiển thị cho Thành viên tính từ mốc ngày mà Mẫu vòng đời đơn quy định, ví dụ từ ngày trả phòng chứ không từ ngày đặt.
- Đơn đã Đã duyệt vẫn nhận được điều chỉnh âm từ kênh affiliate (FR-26).
""")

# FR-64
rep("""Admin vận hành quản lý danh sách từ và cụm từ cấm, cùng danh sách ngành bị chặn. AI kiểm tra rủi ro (FR-51) và việc chọn Sản phẩm cho Bài đăng (FR-49) dùng các danh sách này.""",
"""Admin vận hành quản lý danh sách từ và cụm từ cấm, cùng danh sách Lĩnh vực và Ngành hàng bị chặn. Danh sách chặn là một phần Hồ sơ pháp lý (FR-84), nên áp dụng cho mọi Lĩnh vực khai báo sau này. AI kiểm tra rủi ro (FR-51) và việc chọn Sản phẩm cho Bài đăng (FR-49) dùng các danh sách này.

**Hệ quả (kiểm thử được):**
- Lĩnh vực hoặc Ngành hàng bị chặn không bật được Nhà bán hay Chương trình nào, và Sản phẩm thuộc đó không hiện ở bất kỳ bề mặt nào.
- Danh sách khởi tạo theo research domain K7 [D-40][D-41][D-42][D-43][D-44][D-45][D-48][D-49]: ngân hàng và thẻ, P2P và cho vay, bảo hiểm, crypto, chứng khoán, bất động sản, thuốc, thiết bị và dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ em, rượu từ 15°, thuốc lá điện tử, cờ bạc, tour trọn gói (chờ ý kiến luật sư về Điều 40 Luật Du lịch). Mỹ phẩm và thực phẩm thường: Cho phép kèm kiểm tra giấy tờ công bố.
- Gỡ một mục khỏi danh sách chặn cần Owner duyệt và có ghi chú căn cứ pháp lý.""")

# §5.16 rewrite
old_516_start = "### 5.16 Quản lý Nhà bán, tích hợp & Nguồn dữ liệu\n\n**Yêu cầu chức năng:**\n\n#### FR-80: Quản lý Nhà bán và Lĩnh vực\n"
i = s.index(old_516_start)
j = s.index("#### FR-68: Cấu hình tích hợp")
new_516 = '''### 5.16 Khung Lĩnh vực động: Lĩnh vực, Nhà bán, Chương trình & Bộ kết nối

**Mô tả:**
- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Code không chứa tên Lĩnh vực hay Nhà bán nào. TMĐT và bốn Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.
- Mỗi Chương trình nối với hệ thống bên ngoài qua một Bộ kết nối theo giao diện chuẩn. Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) chỉ làm việc với giao diện chuẩn đó.
- Mở một Lĩnh vực hay Nhà bán mới đi qua một quy trình có checklist và người duyệt (FR-88). Thứ tự mở Lĩnh vực là quyết định vận hành, không cố định trong PRD.

**Ranh giới giữa cấu hình và code:**

| Việc | Cấu hình trong CMS | Cần phát hành phiên bản mới |
|---|---|---|
| Thêm Lĩnh vực, Ngành hàng, thuộc tính, tham số | ✔ | Chỉ khi cần kiểu dữ liệu hoặc loại tham số mới mà hệ thống chưa hỗ trợ |
| Thêm Nhà bán, Chương trình trên Mạng affiliate đã có Bộ kết nối | ✔ | |
| Thêm Nhà bán dùng link mẫu, postback, file đối soát hoặc datafeed chuẩn | ✔ (Bộ kết nối chung) | |
| Thêm Nhà bán hoặc Mạng affiliate chỉ có API riêng | | ✔ một Bộ kết nối mới; luồng lõi không đổi |
| Quy tắc hoa hồng theo mẫu có trong thư viện | ✔ | |
| Mẫu hoa hồng hoàn toàn mới | | ✔ thêm mẫu vào thư viện |

Phục vụ UJ-8 và mọi Lĩnh vực mở sau này.

**Yêu cầu chức năng:**

#### FR-84: Hồ sơ Lĩnh vực

Super Admin và Admin vận hành tạo và sửa Lĩnh vực trong CMS bằng cách điền Hồ sơ Lĩnh vực:
- **Định danh:** tên, mô tả, biểu tượng, thứ tự hiển thị, các Ngành hàng.
- **Lược đồ thuộc tính Sản phẩm:** danh sách thuộc tính và kiểu dữ liệu (văn bản, số, tiền, ngày, khoảng ngày, danh sách chọn, ảnh, video…). Mỗi thuộc tính ghi rõ có dùng để lọc, so sánh, ghép Nhóm sản phẩm tương đương hay hiện trên thẻ Sản phẩm không.
- **Tham số tìm kiếm và giá** (FR-83): tham số nào bắt buộc để có giá, ví dụ ngày, số khách, gói thuê bao; giá trị mặc định.
- **Hành động chuyển đổi** dùng trong Lĩnh vực: đơn hàng, đặt chỗ, đăng ký khóa học, thuê bao, lead, cài app…
- **Mẫu vòng đời đơn:** mốc ngày nào có nghĩa, Thời gian duyệt dự kiến tính từ mốc nào, có cho điều chỉnh sau khi duyệt không.
- **Hồ sơ pháp lý:** mức rủi ro, căn cứ, giấy tờ Nhà bán phải có trước khi quảng cáo, cảnh báo bắt buộc cho Thành viên, nhãn bổ sung cho Bài đăng, có cho dùng Social Publisher không, và quyết định Chặn / Cho phép kèm kiểm tra / Cho phép (FR-64).
- **Mẫu hiển thị:** thuộc tính nào lên thẻ Sản phẩm, Cửa hàng hoàn tiền, trang Deal; câu mô tả điều kiện hoàn tiền mặc định.
- **Chính sách hoàn tiền mặc định** của Lĩnh vực (FR-31).

**Hệ quả (kiểm thử được):**
- Mọi bề mặt người dùng (danh sách Lĩnh vực, ô tìm kiếm, bộ lọc, thẻ Sản phẩm, Cửa hàng hoàn tiền, Deal, Lịch sử giá) dựng từ Hồ sơ Lĩnh vực. Thêm một Lĩnh vực không cần phát hành phiên bản web mới.
- Hồ sơ Lĩnh vực có phiên bản. Bỏ một thuộc tính khỏi lược đồ thì thuộc tính đó bị ẩn, dữ liệu Sản phẩm đã có không bị xóa.
- Kiểu dữ liệu thuộc tính và loại tham số là một tập do hệ thống hỗ trợ. Lĩnh vực cần kiểu mới thì phải phát hành phiên bản mới.
- Lĩnh vực có Hồ sơ pháp lý ở mức Chặn không bật được Nhà bán nào.
- Thay đổi Hồ sơ pháp lý và Mẫu vòng đời đơn được ghi vào Nhật ký kiểm toán.

#### FR-80: Quản lý Nhà bán

Super Admin và Admin vận hành thêm, sửa, bật và tắt Nhà bán trong CMS. Mỗi Nhà bán có:
- tên, logo, các Lĩnh vực và Ngành hàng, bảng ánh xạ danh mục riêng của Nhà bán sang Ngành hàng;
- mẫu link để nhận diện Link gốc (tên miền, link rút gọn);
- điều kiện hoàn tiền hiển thị cho Thành viên, ví dụ "chỉ tính đơn thanh toán online", "duyệt sau ngày trả phòng";
- một hoặc nhiều Chương trình (FR-85), kèm thứ tự ưu tiên giữa các Chương trình.

**Hệ quả (kiểm thử được):**
- Thêm một Nhà bán dùng Bộ kết nối đã có (ví dụ một chiến dịch mới trên AccessTrade) chỉ cần cấu hình, không cần phát hành phiên bản mới.
- Nhà bán chỉ hiện với người dùng khi đã qua quy trình mở (FR-88), có ít nhất một Chương trình đang bật và đã đạt bộ kiểm thử attribution (FR-9).
- Tắt một Nhà bán thì Nhà bán đó bị ẩn khỏi mọi bề mặt hiển thị và ngừng sinh Link hoàn tiền mới. Việc đồng bộ chuyển đổi cho các Lượt chuyển đổi đã có vẫn tiếp tục.

#### FR-85: Chương trình và Quyền hoàn tiền

Mỗi Chương trình gắn một Nhà bán với một kênh affiliate và trỏ tới một Bộ kết nối. Mỗi Chương trình có:
- **Quyền hoàn tiền:** Cho phép, Cấm hoặc Chưa rõ, kèm bằng chứng (đoạn điều khoản, cờ "promotion method" hoặc "traffic type" của mạng, email xác nhận), ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền này đặt theo từng offer, không theo cả mạng [D-6][D-9].
- **Giới hạn điều khoản khác:** brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt phải là người trả tiền… Mỗi giới hạn có thể gắn cảnh báo hiển thị cho Thành viên.
- **Mô hình hoa hồng** (FR-87), Trần hoa hồng, tiền tệ mà kênh trả.
- cookie và quy tắc attribution;
- thời gian duyệt dự kiến, Điều kiện khả dụng (FR-25), ngưỡng và chu kỳ thanh toán của kênh;
- tham số Sub_id; bảng ánh xạ trạng thái của kênh sang Trạng thái đơn và mốc ngày (FR-22);
- Năng lực (FR-81).

**Hệ quả (kiểm thử được):**
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền. Nếu điều khoản cho phép, Nhà bán vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền" `[ASSUMPTION]`.
- Chuyển Quyền hoàn tiền sang *Cho phép* cần đính kèm bằng chứng và cần Owner duyệt. Thay đổi được ghi vào Nhật ký kiểm toán.
- Bằng chứng cũ hơn 180 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.
- Khi một Nhà bán có nhiều Chương trình đang bật, hệ thống chọn Chương trình theo thứ tự ưu tiên của Nhà bán `[ASSUMPTION: phương án khác là chọn Chương trình cho Hoàn tiền dự kiến cao nhất]`. Mỗi Lượt chuyển đổi đi qua đúng một Chương trình và lưu Chương trình đó.
- Tắt hoàn tiền của một Chương trình không ảnh hưởng tới Chương trình khác của cùng Nhà bán.

#### FR-86: Bộ kết nối theo giao diện chuẩn

Mọi trao đổi với hệ thống bên ngoài của kênh affiliate hoặc Nhà bán đi qua Bộ kết nối. Giao diện chuẩn gồm các thao tác:
- nhận diện Link gốc và lấy thông tin Sản phẩm;
- sinh Link hoàn tiền có Sub_id, kể cả link mở app;
- tìm kiếm Sản phẩm và lấy giá theo bộ tham số;
- lấy Deal, Voucher, tín hiệu xu hướng và media;
- lấy tỉ lệ Hoa hồng;
- lấy Đơn ghi nhận: kéo theo lịch, nhận postback, hoặc nhập file;
- kiểm tra sức khỏe và hạn mức.

Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Có ba loại:
- **Bộ kết nối Mạng affiliate:** làm một lần cho mỗi mạng (AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…). Mọi Nhà bán và mọi Lĩnh vực trên mạng đó dùng chung.
- **Bộ kết nối riêng:** cho Nhà bán có API riêng, ví dụ Shopee Affiliate Open API, Agoda.
- **Bộ kết nối chung:** chỉ cấu hình, không cần code. Gồm: link mẫu có chỗ chèn Sub_id; URL nhận postback chung với bảng ánh xạ trường; nhập file đối soát CSV hoặc Excel theo bảng ánh xạ cột; đọc datafeed Sản phẩm CSV hoặc XML theo bảng ánh xạ sang lược đồ thuộc tính của Lĩnh vực.

**Hệ quả (kiểm thử được):**
- Dữ liệu từ mọi Bộ kết nối được chuẩn hóa về thuật ngữ của PRD: Sản phẩm theo lược đồ Lĩnh vực, Trạng thái đơn chung, tiền tệ gốc kèm quy đổi VND.
- Thêm một Bộ kết nối mới không làm thay đổi luồng lõi.
- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng. Bộ kết nối chưa đạt thì không gắn được vào Chương trình đang bật.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.

#### FR-87: Thư viện mẫu hoa hồng

Quản lý chính sách hoặc Kế toán tạo quy tắc hoa hồng cho Chương trình bằng cách chọn mẫu và điền tham số. Thư viện có tối thiểu các mẫu M1–M13 của research domain [D-18][D-31][D-32][D-38][D-39]:
- M1 % cố định; M2 % theo Ngành hàng hoặc Sản phẩm; M3 % theo loại publisher; M4 bậc theo sản lượng;
- M5 chỉ kỳ thuê bao đầu; M6 chỉ khách mới; M7 số tiền cố định mỗi hành động; M8 kết hợp nhiều quy tắc;
- M9 cài app hoặc sự kiện trong app; M10 tạm giữ rồi duyệt; M11 duyệt sau ngày dùng dịch vụ;
- M12 ngưỡng và chu kỳ thanh toán của kênh; M13 giới hạn nguồn traffic.

**Hệ quả (kiểm thử được):**
- Hoàn tiền dự kiến (FR-7) và Bút toán Hoàn tiền đơn (FR-24) dùng cùng một quy tắc.
- Một Chương trình có nhiều quy tắc. Quy tắc cụ thể hơn thắng, theo thứ tự như FR-31.
- Mỗi quy tắc có phiên bản và ngày hiệu lực. Đổi quy tắc không sửa Lượt chuyển đổi đã có.
- Thêm một mẫu mới ngoài thư viện là thay đổi code.

#### FR-81: Năng lực Nhà bán

Năng lực được xác định cho từng Chương trình, là phần giao của ba điều kiện:
1. Bộ kết nối hỗ trợ thao tác tương ứng (FR-86).
2. Điều khoản Chương trình cho phép, ví dụ so sánh giá chỉ khi điều khoản không cấm [D-18].
3. Admin vận hành bật năng lực đó.

Năng lực Nhà bán là hợp của Năng lực các Chương trình đang bật. Danh sách năng lực:
- hoàn tiền (chỉ khi Quyền hoàn tiền là *Cho phép*);
- thông tin Sản phẩm;
- tìm kiếm và so sánh giá;
- Deal;
- Lịch sử giá và Cảnh báo giá;
- Voucher;
- Sản phẩm xu hướng và media cho Bài đăng;
- mở app;
- postback.

Mọi tính năng ở §5.2–§5.5 và §5.10–§5.11 áp dụng cho mọi Lĩnh vực. Một tính năng hiện cho một Nhà bán khi Nhà bán đó có năng lực tương ứng.

**Hệ quả (kiểm thử được):**
- Admin vận hành tắt bớt được từng năng lực.
- Nhà bán thiếu một năng lực thì tính năng đó không hiện cho Nhà bán, thay vì hiện rỗng hoặc báo lỗi. Ví dụ: Nhà bán không có thông tin Sản phẩm thì Link gốc dẫn tới Cửa hàng hoàn tiền (FR-82).
- Mọi Nhà bán đang bật có Quyền hoàn tiền *Cho phép* đều có tối thiểu Cửa hàng hoàn tiền và Link hoàn tiền.
- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).

#### FR-88: Quy trình mở Lĩnh vực, Nhà bán và Chương trình

Lĩnh vực, Nhà bán và Chương trình có vòng đời: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*. Mỗi bản ghi có một checklist sẵn sàng theo research domain (Sản phẩm 3):
1. Pháp lý Lĩnh vực (Hồ sơ pháp lý, giấy tờ Nhà bán).
2. Chương trình và kênh.
3. Quyền hoàn tiền và bằng chứng.
4. Giới hạn điều khoản khác.
5. Mô hình hoa hồng.
6. Vòng đời và thời gian duyệt.
7. Năng lực dữ liệu.
8. Tracking (Sub_id, postback, MMP).
9. Kiểm thử attribution.
10. Nội dung hiển thị và nhãn.
11. Duyệt mở.

**Hệ quả (kiểm thử được):**
- Không chuyển sang *Đang mở* khi chưa đạt mục 1 và mục 9. Mục 3 chưa có kết quả *Cho phép* thì Chương trình chỉ mở được ở dạng không hoàn tiền (FR-85).
- Ở *Thử nghiệm nội bộ*, chỉ Tài khoản quản trị và các Thành viên được chỉ định thấy Lĩnh vực hoặc Nhà bán đó.
- Chuyển sang *Đang mở* cần Owner duyệt. Mọi lần chuyển trạng thái được ghi vào Nhật ký kiểm toán, kèm bằng chứng của checklist.
- CMS có bảng so sánh các Lĩnh vực và Nhà bán ứng viên theo cùng một bộ tiêu chí: rủi ro pháp lý, Quyền hoàn tiền, đã có Bộ kết nối chưa, năng lực dữ liệu, thời gian duyệt và tiền tệ, đối thủ đã có chưa. Bảng này hỗ trợ Owner chọn thứ tự mở. Hệ thống không cố định thứ tự đó.

'''
s = s[:i] + new_516 + s[j:]

# FR-68
rep("""Super Admin quản lý khóa API và thông tin xác thực của Shopee Affiliate Open API, AccessTrade, Ecomobi, Involve Asia, các Nguồn dữ liệu, kênh thông báo và nhà cung cấp LLM. Super Admin bật hoặc tắt từng tích hợp.""",
"""Super Admin quản lý khóa API và thông tin xác thực của mọi Bộ kết nối (ví dụ Shopee Affiliate Open API, AccessTrade, Ecomobi, Involve Asia), các Nguồn dữ liệu, kênh thông báo và nhà cung cấp LLM. Super Admin bật hoặc tắt từng tích hợp.""")

# §4.2 permission row
rep("""| Quản lý Nhà bán, Lĩnh vực, Ngành hàng | ✔ | ✔ | ✔ | | | | | | |""",
"""| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng | ✔ | ✔ | ✔ | | | | | | |""")

# §7
rep("""- **Lĩnh vực có quy định riêng ngoài TMĐT.** Tài chính, bảo hiểm, cho vay, đầu tư mặc định nằm trong danh sách ngành bị chặn cho tới khi được rà soát pháp lý `[ASSUMPTION]`. Danh sách này cấu hình trong CMS (FR-64).""",
"""- **Lĩnh vực có quy định riêng.** Mỗi Lĩnh vực mới phải có Hồ sơ pháp lý trước khi mở (FR-84, FR-88). Danh sách Lĩnh vực và Ngành hàng bị chặn mặc định lấy theo research domain (FR-64). Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung, và Điều 20 yêu cầu giấy tờ của Nhà bán với sản phẩm đặc biệt [D-40][D-41].""")
rep("""  - Hệ thống phải tắt được hoàn tiền cho từng Nhà bán hoặc từng kênh affiliate mà không ảnh hưởng tới các Nhà bán khác. Cách làm: đặt Tỉ lệ chia bằng 0 qua Chính sách, và ẩn Hoàn tiền dự kiến.""",
"""  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình, mặc định *Chưa rõ* (FR-85).
  - Hệ thống phải tắt được hoàn tiền cho từng Chương trình mà không ảnh hưởng tới các Chương trình khác. Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách.""")

# NFR-11
rep("""- **NFR-11 Mở rộng theo Lĩnh vực:**
  - Thêm Nhà bán hoặc Lĩnh vực mới chỉ cần cấu hình. Nếu Nhà bán dùng kênh affiliate chưa tích hợp, cần thêm một bộ kết nối.
  - Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) không phải sửa khi thêm Nhà bán hoặc Lĩnh vực.""",
"""- **NFR-11 Mở rộng theo Lĩnh vực:**
  - Code không chứa tên Lĩnh vực, Nhà bán hay Chương trình nào. Mọi thứ đó là dữ liệu khai báo.
  - Thêm Lĩnh vực, Nhà bán hoặc Chương trình mới chỉ cần cấu hình, khi Nhà bán đi qua Bộ kết nối đã có hoặc Bộ kết nối chung. Trường hợp cần code đúng như bảng ranh giới ở §5.16.
  - Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) không phải sửa khi thêm Lĩnh vực, Nhà bán, Chương trình hoặc Bộ kết nối.""")

# §9.1
rep("""- Nhà bán lúc ra mắt: bốn Sàn TMĐT (Shopee, TikTok Shop, Lazada, Tiki), cộng các Nhà bán ngoài TMĐT được cấu hình (§13 Q19).
- Khung đa Lĩnh vực: Nhà bán, Lĩnh vực, Năng lực Nhà bán, Cửa hàng hoàn tiền, tham số theo Lĩnh vực (FR-80 đến FR-83). Mọi trụ cột áp dụng cho mọi Lĩnh vực, theo Năng lực Nhà bán.""",
"""- Khung Lĩnh vực động: Hồ sơ Lĩnh vực, Nhà bán, Chương trình, Bộ kết nối, Thư viện mẫu hoa hồng, Năng lực Nhà bán, Cửa hàng hoàn tiền, quy trình mở (FR-80 đến FR-88). Mọi trụ cột áp dụng cho mọi Lĩnh vực, theo Năng lực Nhà bán.
- Dữ liệu khởi tạo lúc ra mắt: Lĩnh vực TMĐT với bốn Sàn TMĐT (Shopee, TikTok Shop, Lazada, Tiki). Các Lĩnh vực và Nhà bán khác được mở dần qua quy trình FR-88, không cần phát hành phiên bản mới. Mở cái nào trước là quyết định vận hành (§13 Q19).""")
rep("""2. Khung Nhà bán và Lĩnh vực, tích hợp kênh affiliate, Dịch vụ chính sách.""",
"""2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối đầu tiên, Dịch vụ chính sách.""")

# §10
rep("""| R-15 | Mở rộng sang Lĩnh vực ngoài TMĐT khi research chưa khảo sát: điều khoản cashback, cách tracking, thời gian duyệt (du lịch có thể chỉ duyệt sau khi khách dùng dịch vụ) và dữ liệu giá khác nhau theo từng Nhà bán | Trung bình | Năng lực Nhà bán chỉ bật tính năng khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-80); nghiên cứu bổ sung (§13 Q18) |
| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Thứ tự phụ thuộc ở §9.1: dựng khung Nhà bán trước, rồi cắm bốn Sàn TMĐT vào như các Nhà bán đầu tiên |""",
"""| R-15 | Lĩnh vực mới có điều khoản cashback, tracking, thời gian duyệt và dữ liệu giá khác nhau theo từng Chương trình; nhiều điều khoản phải đăng nhập mới đọc được | Trung bình | Quyền hoàn tiền mặc định *Chưa rõ* (FR-85); checklist và người duyệt trước khi mở (FR-88); Năng lực chỉ bật khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-9) |
| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Thứ tự phụ thuộc ở §9.1: dựng khung trước, rồi cắm bốn Sàn TMĐT vào như dữ liệu khởi tạo đầu tiên; Bộ kết nối chung giảm số Bộ kết nối phải viết (FR-86) |
| R-17 | Lược đồ khai báo không đủ cho một Lĩnh vực mới (kiểu dữ liệu, loại tham số hoặc mẫu hoa hồng chưa có) | Thấp | Ranh giới cấu hình và code ghi rõ ở §5.16; bổ sung kiểu hoặc mẫu là một lần phát hành nhỏ, không đụng luồng lõi |""")

# §13
rep("""18. **Nghiên cứu bổ sung cho Lĩnh vực ngoài TMĐT.** Những Nhà bán và Mạng affiliate nào (Agoda, Traveloka, Klook, Booking, các nền tảng e-learning…) có chương trình affiliate tại VN? Có cho phép cashback không? Mô hình hoa hồng và thời gian duyệt ra sao? Có dữ liệu Sản phẩm và giá qua API không? Đề xuất chạy thêm một đợt `bmad-deep-recon`. *(chặn bật từng Nhà bán ngoài TMĐT)*
19. **Danh sách Lĩnh vực và Nhà bán bật lúc ra mắt.**""",
"""18. **Điều khoản của từng Chương trình ngoài TMĐT.** Research domain (2026-11-18) đã dựng khung và khảo sát ví dụ. Còn thiếu điều khoản cashback, Sub_id và postback của các chương trình phải đăng nhập mới đọc được (Klook, Trip.com, Booking.com qua CJ, các chương trình trên Impact, chiến dịch AccessTrade). Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. *(chặn mở từng Chương trình, không chặn xây khung)*
19. **Lĩnh vực và Nhà bán nào mở sau TMĐT, theo thứ tự nào.** Đây là quyết định vận hành, dùng bảng so sánh ở FR-88. Research domain gợi ý một thứ tự ví dụ (Sản phẩm 4), không ràng buộc PRD.""")

open(P, 'w', encoding='utf-8').write(s)
print("ok")
