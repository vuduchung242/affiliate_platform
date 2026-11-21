import re,sys,io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
p=sys.argv[1]; t=open(p,encoding='utf-8').read()
t=re.sub(r'\bSàn\b','Nhà bán',t)
R=[]
def r(a,b): R.append((a,b))
# Glossary
r("- **Nhà bán** — một trong bốn sàn TMĐT được hỗ trợ: Shopee, TikTok Shop, Lazada, Tiki.",
"""- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng và tham số tìm kiếm. Ví dụ: TMĐT, Du lịch, Giáo dục. Lĩnh vực được thêm bằng cấu hình trong CMS. Một Lĩnh vực có nhiều Ngành hàng.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một Lĩnh vực. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).
- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều shop bán trên đó. Lúc ra mắt có bốn Sàn TMĐT: Shopee, TikTok Shop, Lazada, Tiki.
- **Năng lực Nhà bán** — tập các tính năng mà Nguồn dữ liệu và kênh affiliate của một Nhà bán hỗ trợ: thông tin Sản phẩm, tìm kiếm, Deal, Lịch sử giá, Voucher, mở app, postback… Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).
- **Cửa hàng hoàn tiền** — trang riêng của mỗi Nhà bán, ghi mức hoàn tiền, điều kiện và thời gian duyệt, kèm nút đi tới Nhà bán qua Link hoàn tiền (FR-82).""")
r("- **Sản phẩm** — một mặt hàng cụ thể trên một Nhà bán, định danh bằng (Nhà bán, shop_id, item_id).",
"- **Sản phẩm** — một mặt hàng hoặc dịch vụ cụ thể mà Nhà bán bán: món hàng TMĐT, phòng khách sạn, tour, vé, khóa học… Sản phẩm được định danh bằng Nhà bán và mã của Nhà bán, kèm mã shop nếu Nhà bán là Sàn TMĐT.")
r("- **Ngành hàng** — nhóm phân loại Sản phẩm dùng chung cho cả bốn Nhà bán (ví dụ Công nghệ, Thời trang, Gia dụng), do CMS quản lý. Ngành hàng có ánh xạ tới danh mục riêng của từng Nhà bán.",
"- **Ngành hàng** — nhóm phân loại Sản phẩm trong một Lĩnh vực, do CMS quản lý. Ví dụ: Công nghệ, Thời trang, Gia dụng (TMĐT); Khách sạn, Vé máy bay, Tour (Du lịch); Ngoại ngữ, Lập trình (Giáo dục). Ngành hàng có ánh xạ tới danh mục riêng của từng Nhà bán.")
r("dạng đầy đủ hoặc rút gọn (`shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`).",
"dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`). Link gốc cũng có thể là trang chủ hoặc một trang bất kỳ của Nhà bán.")
r("- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.",
"""- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.
- **Hành động chuyển đổi** — hành động được Nhà bán trả Hoa hồng: đơn hàng, đặt chỗ hoàn tất, đăng ký khóa học, mở tài khoản…
- **Mô hình hoa hồng** — cách một Nhà bán tính Hoa hồng. Có hai dạng: theo % Giá trị thuần, hoặc số tiền cố định cho mỗi Hành động chuyển đổi. Một Nhà bán có thể có mô hình khác nhau theo Ngành hàng.""")
r("- **Đơn ghi nhận** — một dòng đơn hàng (đơn + Sản phẩm) mà Nhà bán hoặc Mạng affiliate báo về",
"- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về")
r("- **Sản phẩm xu hướng** — Sản phẩm có Điểm xu hướng cao trong một Ngành hàng, được gợi ý cho Biên tập viên.",
"""- **Sản phẩm xu hướng** — Sản phẩm có Điểm xu hướng cao trong một Ngành hàng, được gợi ý cho Biên tập viên.
- **Thời gian nghỉ đăng lại** — số ngày sau một Bài đăng mà cùng Sản phẩm không được tự gợi ý lại cho cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79).""")
# Vision & non-users
r("rồi đăng lên Fan Page và Instagram sau khi được duyệt.",
"""rồi đăng lên Fan Page và Instagram sau khi được duyệt.

Nền tảng **không gói gọn trong TMĐT**. Mọi khái niệm lõi (Nhà bán, Lĩnh vực, Mô hình hoa hồng, Chính sách) đều được thiết kế tổng quát. Nhờ vậy, việc thêm Nhà bán du lịch (Agoda, Traveloka, Klook…), giáo dục trực tuyến, hay bất kỳ lĩnh vực nào có chương trình affiliate chỉ cần cấu hình và một bộ kết nối, không phải thiết kế lại. Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.""")
r("- Người mua ngoài Việt Nam, hoặc mua trên sàn ngoài bốn sàn đã hỗ trợ.",
"- Người mua ngoài Việt Nam, hoặc mua ở Nhà bán chưa được cấu hình trên nền tảng.")
# UJ-8
r("    - Đơn đặt trong ngày 12/12 giữ Tỉ lệ chia 80% dù được duyệt nhiều tuần sau.",
"""    - Đơn đặt trong ngày 12/12 giữ Tỉ lệ chia 80% dù được duyệt nhiều tuần sau.

- **UJ-8. Bảo đặt khách sạn Đà Lạt và một khóa tiếng Anh qua nền tảng.**
  - **Bối cảnh:** Bảo đã là Thành viên, chuẩn bị đi Đà Lạt 2 đêm cuối tuần.
  - **Diễn biến:**
    - Bảo chọn Lĩnh vực Du lịch, nhập điểm đến, ngày nhận và trả phòng, số khách.
    - Bảng so sánh hiện cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.
    - Bảo bấm mua ở Nhà bán có Giá sau hoàn thấp hơn và đặt phòng.
    - Tối đó Bảo mở Cửa hàng hoàn tiền của một nền tảng e-learning, thấy "Hoàn 40.000đ mỗi khóa học", bấm đi tới và đăng ký khóa tiếng Anh.
  - **Kết thúc:** Sổ hoàn tiền có hai Bút toán chờ duyệt: một cho đặt phòng (ghi rõ chỉ duyệt sau ngày trả phòng), một cho khóa học.
  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán bị hủy kèm lý do.""")
# Roles
r("| **Admin vận hành** | Duyệt Bài đăng; quản lý Deal,", "| **Admin vận hành** | Duyệt Bài đăng; quản lý Nhà bán, Lĩnh vực, Ngành hàng; quản lý Deal,")
r("| Quản lý tích hợp, khóa API, Nguồn dữ liệu | | ✔ | | | | | | | |",
"| Quản lý Nhà bán, Lĩnh vực, Ngành hàng | ✔ | ✔ | ✔ | | | | | | |\n| Quản lý tích hợp, khóa API, Nguồn dữ liệu | | ✔ | | | | | | | |")
r("| **App và web của 4 Nhà bán** |", "| **App và web của các Nhà bán** |")
r("Không Nhà bán nào có API flash sale chính thức.", "Không Sàn TMĐT nào có API flash sale chính thức.")
r("| **Nguồn Deal bổ sung** | Nguồn dữ liệu |",
"| **Nhà bán ngoài TMĐT** (du lịch, giáo dục…) và chương trình affiliate riêng của họ | Nhà bán / kênh affiliate | Link affiliate, dữ liệu Sản phẩm và giá (nếu có), báo cáo chuyển đổi, Voucher | Research chưa khảo sát. Điều khoản cashback, thời gian duyệt và dữ liệu khác nhau theo từng Nhà bán (§13 Q18) |\n| **Nguồn Deal bổ sung** | Nguồn dữ liệu |")
# 5.2
r("- Người dùng dán Link gốc của một trong bốn Nhà bán.", "- Người dùng dán Link gốc của bất kỳ Nhà bán nào đang bật.")
r("rồi lấy tên, ảnh, giá, shop và rating từ Nguồn dữ liệu.",
"rồi lấy tên, ảnh, giá, shop và rating từ Nguồn dữ liệu.\n- Nếu link không trỏ tới một Sản phẩm cụ thể, hoặc Nhà bán không cung cấp thông tin Sản phẩm, hệ thống hiện Cửa hàng hoàn tiền của Nhà bán đó.")
r("Khách hoặc Thành viên dán Link gốc dạng đầy đủ hoặc rút gọn của bốn Nhà bán. Hệ thống trả về Nhà bán, shop_id và item_id.",
"Khách hoặc Thành viên dán Link gốc của bất kỳ Nhà bán nào đang bật. Hệ thống nhận diện Nhà bán theo mẫu link cấu hình cho từng Nhà bán (FR-80), và trả về mã Sản phẩm nếu link trỏ tới một Sản phẩm cụ thể.")
r("- Với link không thuộc bốn Nhà bán, link không phải trang Sản phẩm, hoặc link hết hạn, hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link.",
"- Link của Nhà bán đang bật nhưng không phải trang Sản phẩm thì dẫn tới Cửa hàng hoàn tiền của Nhà bán đó (FR-82).\n- Link của Nhà bán chưa cấu hình, hoặc link hết hạn, thì hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link. Tên miền chưa cấu hình được ghi lại để Admin vận hành xem xét bổ sung Nhà bán.")
r("Hệ thống tính Hoàn tiền dự kiến theo công thức: `min(giá hiện tại × tỉ lệ Hoa hồng áp dụng, Trần hoa hồng) × Tỉ lệ chia`. Trong đó:",
"Hệ thống tính Hoàn tiền dự kiến theo công thức: `min(Hoa hồng ước tính, Trần hoa hồng) × Tỉ lệ chia`. Hoa hồng ước tính phụ thuộc Mô hình hoa hồng: với mô hình %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mô hình cố định, đó là số tiền cố định cho mỗi Hành động chuyển đổi. Trong đó:")
r("  - Tiền hoàn tính trên Giá trị thuần sau voucher, không gồm phí ship.",
"  - Tiền hoàn tính theo điều kiện của Nhà bán (với Sàn TMĐT: trên Giá trị thuần sau voucher, không gồm phí ship).")
r("  - Thời gian chờ thường là 1–4 tháng.",
"  - Thời gian chờ dự kiến theo cấu hình của Nhà bán (với Sàn TMĐT thường là 1–4 tháng).")
r("- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).",
"""- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).

#### FR-82: Cửa hàng hoàn tiền

Mỗi Nhà bán đang bật có một Cửa hàng hoàn tiền. Trang này ghi:
- mức hoàn theo Ngành hàng (tỉ lệ hoặc số tiền cố định);
- Hành động chuyển đổi được tính;
- điều kiện hoàn tiền;
- thời gian duyệt dự kiến;
- Voucher đang có.

Nút "Đi tới [Nhà bán]" dẫn tới Link hoàn tiền trỏ về trang chủ hoặc trang người dùng chọn của Nhà bán.

**Hệ quả (kiểm thử được):**
- Người dùng duyệt danh sách Cửa hàng hoàn tiền theo Lĩnh vực và Ngành hàng, và tìm được theo tên Nhà bán.
- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực, ví dụ "Hoàn tới 4,2%" hoặc "Hoàn 40.000đ mỗi khóa học".
- Khách bấm nút đi tới thì áp dụng cùng quy tắc như FR-8.""")
# 5.3
r("từ các Nguồn dữ liệu đã cấu hình cho bốn Nhà bán.",
"từ các Nguồn dữ liệu của mọi Nhà bán có Năng lực Deal. Ngoài TMĐT, Deal có thể là phòng giờ chót, vé khuyến mại, khóa học giảm giá.")
r("Người dùng lọc Deal theo ngành hàng (Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé, cùng các ngành khác cấu hình trong CMS), theo Nhà bán, theo khoảng giá.",
"Người dùng lọc Deal theo Lĩnh vực, theo Ngành hàng (ví dụ Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé với TMĐT; Khách sạn, Tour với Du lịch; cùng các ngành khác cấu hình trong CMS), theo Nhà bán, theo khoảng giá.")
# 5.4
r("- Hệ thống tìm song song trên bốn Nhà bán qua các Nguồn dữ liệu, rồi gộp kết quả vào một bảng sắp theo Giá sau hoàn.",
"- Người dùng chọn Lĩnh vực (mặc định TMĐT). Mỗi Lĩnh vực có tham số tìm kiếm riêng (FR-83), ví dụ Du lịch cần điểm đến, ngày và số khách.\n- Hệ thống tìm song song trên mọi Nhà bán của Lĩnh vực đó có Năng lực tìm kiếm, rồi gộp kết quả vào một bảng sắp theo Giá sau hoàn.")
r("Người dùng nhập từ khóa. Hệ thống trả danh sách Sản phẩm liên quan từ bốn Nhà bán, mỗi Sản phẩm có:",
"Người dùng chọn Lĩnh vực, nhập từ khóa và các tham số tìm kiếm của Lĩnh vực đó. Hệ thống trả danh sách Sản phẩm liên quan từ các Nhà bán của Lĩnh vực, mỗi Sản phẩm có:")
r("**Ghi chú:** research chưa nghiên cứu cách ghép sản phẩm giữa các sàn (§13 Q4).",
"""**Ghi chú:** research chưa nghiên cứu cách ghép sản phẩm giữa các sàn (§13 Q4).

#### FR-83: Tham số và thuộc tính theo Lĩnh vực

Mỗi Lĩnh vực định nghĩa hai thứ trong CMS:
- **Tham số tìm kiếm.** Ví dụ: Du lịch có điểm đến, ngày nhận và trả phòng, số khách; Giáo dục có chủ đề, trình độ, hình thức học.
- **Thuộc tính dùng để so sánh và ghép Nhóm sản phẩm tương đương.** Ví dụ: Du lịch có khách sạn, hạng phòng, chính sách hủy; TMĐT có thương hiệu, model, dung lượng.

**Hệ quả (kiểm thử được):**
- Ô tìm kiếm và bộ lọc đổi theo Lĩnh vực đang chọn.
- Với Lĩnh vực có giá phụ thuộc tham số, Giá sau hoàn, Lịch sử giá và Cảnh báo giá đều gắn với bộ tham số người dùng đã nhập.
- Thêm Lĩnh vực mới không cần phát hành phiên bản mới, nếu các Nhà bán của Lĩnh vực đó dùng bộ kết nối có sẵn.""")
# 5.5 repost
r("  - đã có Bài đăng đang hoạt động trong số ngày cấu hình (mặc định 14 ngày) trên cùng Kênh MXH;",
"  - đang trong Thời gian nghỉ đăng lại trên cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79);")
r("  - shop có video dùng được hay không.",
"  - shop có video dùng được hay không;\n  - lịch sử đăng của Sản phẩm: kênh, ngày, số đơn của bài trước.")
r("- Video vượt giới hạn định dạng hoặc dung lượng của Kênh MXH đích thì bị cảnh báo ngay lúc soạn.",
"""- Video vượt giới hạn định dạng hoặc dung lượng của Kênh MXH đích thì bị cảnh báo ngay lúc soạn.

#### FR-79: Đăng lại Sản phẩm

Sản phẩm đã có Bài đăng vẫn có thể được đăng lại. Hệ thống áp dụng Thời gian nghỉ đăng lại cho từng cặp (Sản phẩm, Kênh MXH). Mặc định là 14 ngày; Admin vận hành chỉnh được theo Kênh MXH hoặc Ngành hàng `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Bài đăng trên một Kênh MXH không làm Sản phẩm bị loại khỏi gợi ý cho Kênh MXH khác.
- Trong Thời gian nghỉ đăng lại, Sản phẩm vẫn quay lại danh sách Sản phẩm xu hướng khi có một trong các lý do gợi ý lại sau:
  - Sản phẩm vào một Deal mới;
  - giá giảm thêm từ ngưỡng cấu hình trở lên (mặc định 10%);
  - lượng bán tăng đột biến theo ngưỡng cấu hình;
  - Bài đăng trước của Sản phẩm thuộc nhóm Hoa hồng cao nhất của Ngành hàng.
- Lý do gợi ý lại được ghi rõ, ví dụ "Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%".
- Biên tập viên vẫn tạo được Bài đăng cho Sản phẩm đang trong Thời gian nghỉ đăng lại. Hệ thống cảnh báo "Sản phẩm này đã đăng trên kênh này X ngày trước" nhưng không chặn. Bài vẫn qua luồng duyệt (FR-54) và vẫn bị giới hạn số bài mỗi ngày (FR-55).
- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình, hệ thống cảnh báo Biên tập viên và người duyệt.
- Báo cáo hiệu quả (FR-56) tách riêng số liệu của lần đăng đầu và các lần đăng lại.""")
# 5.8 policy
r("Quản lý chính sách định nghĩa Tỉ lệ chia theo các chiều Nhà bán, ngành hàng và (tùy chọn) Sản phẩm cụ thể",
"Quản lý chính sách định nghĩa Tỉ lệ chia theo các chiều Lĩnh vực, Nhà bán, Ngành hàng và (tùy chọn) Sản phẩm cụ thể")
r("Sản phẩm > ngành hàng > Nhà bán > mặc định", "Sản phẩm > Ngành hàng > Nhà bán > Lĩnh vực > mặc định")
# 5.10
r("- Mỗi mốc giá lưu Nguồn dữ liệu đã cung cấp nó.",
"- Mỗi mốc giá lưu Nguồn dữ liệu đã cung cấp nó.\n- Với Lĩnh vực có giá phụ thuộc tham số (ví dụ giá phòng theo ngày ở), Lịch sử giá được ghi theo từng bộ tham số (FR-83).")
r("- Thành viên phải liên kết kênh trước khi chọn kênh đó (FR-57).",
"- Thành viên phải liên kết kênh trước khi chọn kênh đó (FR-57).\n- Với Lĩnh vực có giá phụ thuộc tham số, Cảnh báo giá lưu kèm bộ tham số đó.")
# 5.11
r("Hệ thống tổng hợp Voucher và mã freeship của bốn Nhà bán từ Nguồn dữ liệu và từ nhập tay trong CMS.",
"Hệ thống tổng hợp Voucher và mã giảm giá của mọi Nhà bán có Năng lực Voucher, từ Nguồn dữ liệu và từ nhập tay trong CMS.")
# 5.16
r("### 5.16 Quản lý tích hợp & Nguồn dữ liệu\n\n**Yêu cầu chức năng:**\n",
"""### 5.16 Quản lý Nhà bán, tích hợp & Nguồn dữ liệu

**Yêu cầu chức năng:**

#### FR-80: Quản lý Nhà bán và Lĩnh vực

Super Admin và Admin vận hành thêm, sửa, bật và tắt Lĩnh vực, Ngành hàng và Nhà bán trong CMS. Mỗi Nhà bán có:
- tên, logo, Lĩnh vực, các Ngành hàng;
- kênh affiliate dùng để sinh link và lấy báo cáo chuyển đổi;
- mẫu link để nhận diện Link gốc (tên miền, link rút gọn);
- Mô hình hoa hồng và tỉ lệ theo Ngành hàng, Trần hoa hồng (nếu có);
- các Hành động chuyển đổi được trả Hoa hồng;
- thời gian duyệt dự kiến và Điều kiện khả dụng;
- điều kiện hoàn tiền hiển thị cho Thành viên, ví dụ "chỉ tính đơn thanh toán online", "duyệt sau ngày trả phòng";
- bảng ánh xạ Trạng thái đơn (FR-22).

**Hệ quả (kiểm thử được):**
- Thêm một Nhà bán dùng kênh affiliate đã tích hợp (ví dụ một chiến dịch mới trên AccessTrade) chỉ cần cấu hình, không cần phát hành phiên bản mới.
- Nhà bán chỉ hiện với người dùng khi đã được Admin vận hành bật và đã đạt bộ kiểm thử attribution (FR-9).
- Tắt một Nhà bán thì Nhà bán đó bị ẩn khỏi mọi bề mặt hiển thị và ngừng sinh Link hoàn tiền mới. Việc đồng bộ chuyển đổi cho các Lượt chuyển đổi đã có vẫn tiếp tục.

#### FR-81: Năng lực Nhà bán

Mỗi Nhà bán có bảng Năng lực Nhà bán, ghi rõ Nhà bán đó hỗ trợ những tính năng nào:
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
- Bảng năng lực được xác định từ Nguồn dữ liệu và kênh affiliate của Nhà bán. Admin vận hành tắt bớt được từng năng lực.
- Nhà bán thiếu một năng lực thì tính năng đó không hiện cho Nhà bán, thay vì hiện rỗng hoặc báo lỗi. Ví dụ: Nhà bán không có thông tin Sản phẩm thì Link gốc dẫn tới Cửa hàng hoàn tiền (FR-82).
- Mọi Nhà bán đang bật đều có tối thiểu Cửa hàng hoàn tiền và Link hoàn tiền.
- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).
""")
# NFR
r("  - Hệ thống không bao giờ vượt hạn mức gọi API hay hạn mức đăng bài của hệ thống bên ngoài. Khi chạm hạn mức, việc gọi được xếp hàng chờ, không bị bỏ.",
"""  - Hệ thống không bao giờ vượt hạn mức gọi API hay hạn mức đăng bài của hệ thống bên ngoài. Khi chạm hạn mức, việc gọi được xếp hàng chờ, không bị bỏ.
- **NFR-11 Mở rộng theo Lĩnh vực:**
  - Thêm Nhà bán hoặc Lĩnh vực mới chỉ cần cấu hình. Nếu Nhà bán dùng kênh affiliate chưa tích hợp, cần thêm một bộ kết nối.
  - Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) không phải sửa khi thêm Nhà bán hoặc Lĩnh vực.
  - Hệ thống chạy ổn với ít nhất 200 Nhà bán đang bật `[ASSUMPTION]`.""")
# Compliance
r("- **AI (Luật 134/2025, NĐ 142/2026).** Nội dung có AI tham gia phải gắn nhãn (FR-52) [74][75].",
"- **AI (Luật 134/2025, NĐ 142/2026).** Nội dung có AI tham gia phải gắn nhãn (FR-52) [74][75].\n- **Lĩnh vực có quy định riêng ngoài TMĐT.** Tài chính, bảo hiểm, cho vay, đầu tư mặc định nằm trong danh sách ngành bị chặn cho tới khi được rà soát pháp lý `[ASSUMPTION]`. Danh sách này cấu hình trong CMS (FR-64).")
# Scope
r("- Cả bốn Nhà bán: Shopee, TikTok Shop, Lazada, Tiki.",
"- Nhà bán lúc ra mắt: bốn Sàn TMĐT (Shopee, TikTok Shop, Lazada, Tiki), cộng các Nhà bán ngoài TMĐT được cấu hình (§13 Q19).\n- Khung đa Lĩnh vực: Nhà bán, Lĩnh vực, Năng lực Nhà bán, Cửa hàng hoàn tiền, tham số theo Lĩnh vực (FR-80 đến FR-83). Mọi trụ cột áp dụng cho mọi Lĩnh vực, theo Năng lực Nhà bán.")
r("2. Tích hợp kênh affiliate và Dịch vụ chính sách.", "2. Khung Nhà bán và Lĩnh vực, tích hợp kênh affiliate, Dịch vụ chính sách.")
# Risks
r("| R-12 | Nguồn research đã cũ",
"| R-15 | Mở rộng sang Lĩnh vực ngoài TMĐT khi research chưa khảo sát: điều khoản cashback, cách tracking, thời gian duyệt (du lịch có thể chỉ duyệt sau khi khách dùng dịch vụ) và dữ liệu giá khác nhau theo từng Nhà bán | Trung bình | Năng lực Nhà bán chỉ bật tính năng khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-80); nghiên cứu bổ sung (§13 Q18) |\n| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Thứ tự phụ thuộc ở §9.1: dựng khung Nhà bán trước, rồi cắm bốn Sàn TMĐT vào như các Nhà bán đầu tiên |\n| R-12 | Nguồn research đã cũ")
# Open questions & assumptions
r("\n\n## 14. Chỉ mục giả định",
"""
18. **Nghiên cứu bổ sung cho Lĩnh vực ngoài TMĐT.** Những Nhà bán và Mạng affiliate nào (Agoda, Traveloka, Klook, Booking, các nền tảng e-learning…) có chương trình affiliate tại VN? Có cho phép cashback không? Mô hình hoa hồng và thời gian duyệt ra sao? Có dữ liệu Sản phẩm và giá qua API không? Đề xuất chạy thêm một đợt `bmad-deep-recon`. *(chặn bật từng Nhà bán ngoài TMĐT)*
19. **Danh sách Lĩnh vực và Nhà bán bật lúc ra mắt.**
20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Nguồn nào cung cấp được dữ liệu này, và có được phép dùng không?

## 14. Chỉ mục giả định""")
r("- FR-77: Danh sách Sản phẩm xu hướng làm mới ít nhất mỗi 6 giờ; không gợi ý lại Sản phẩm đã có Bài đăng trên cùng kênh trong 14 ngày.",
"- FR-77: Danh sách Sản phẩm xu hướng làm mới ít nhất mỗi 6 giờ.\n- FR-79: Thời gian nghỉ đăng lại mặc định 14 ngày; ngưỡng giảm giá để gợi ý lại là 10%.\n- UJ-8: Hoàn tiền đặt phòng được duyệt sau ngày trả phòng (ví dụ minh họa).\n- §7: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn.\n- NFR-11: Ít nhất 200 Nhà bán đang bật.")
r("- tên Nhà bán khác trong bài TikTok;", "- tên Sàn TMĐT khác trong bài TikTok;")
bad=[(a[:70],t.count(a)) for a,b in R if t.count(a)!=1]
if bad:
    print("NOT FOUND/AMBIGUOUS:"); [print(x) for x in bad]; sys.exit(1)
for a,b in R: t=t.replace(a,b)
open(p,'w',encoding='utf-8').write(t)
ids=sorted(int(x) for x in re.findall(r'^#### FR-(\d+)',t,re.M)); print(len(ids), ids==list(range(1,len(ids)+1)))
print("leftover:",re.findall(r'.{25}(?:bốn|4) Nhà bán.{25}',t))
