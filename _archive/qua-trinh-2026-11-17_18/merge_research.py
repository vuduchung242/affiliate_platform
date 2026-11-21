import re, sys, io, json, subprocess
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
D = sys.argv[1]; KIT = sys.argv[2]
p = D + "/research.md"; t = open(p, encoding='utf-8').read()
R = []
def r(a, b): R.append((a, b))

# 1. frontmatter
r("updated: '2026-11-17'", "updated: '2026-11-18'")
r("claims_verified: 22", "claims_verified: 30")
r("claims_unverified: 13", "claims_unverified: 16\nclaims_disputed: 2")

# 2. executive summary block
r("## Tóm tắt điều hành\n\n", """## Tóm tắt điều hành

> **Cập nhật 2026-11-18 (Refresh + Deepen D6).** Lượt này làm mới 23 claim và nghiên cứu thêm 6 câu hỏi phát sinh từ PRD. **Không claim nào bị lật ngược.** Có 1 claim thay đổi ([12]), 2 claim đang có nguồn mâu thuẫn ([29], [40]); chi tiết ở mục *Báo cáo delta*. Có ba phát hiện làm thay đổi quyết định:
>
> 1. **Dùng lại video và ảnh của shop là rủi ro cao.**
>    - Không tìm thấy chương trình affiliate nào cấp quyền dùng media do shop sở hữu.
>    - Lazada cấm dùng, sao chép hay đăng lại nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) [16].
>    - Meta và TikTok hạ phân phối, cắt kiếm tiền với nội dung đăng lại mà không thêm gì mới [69][86].
>    - Ảnh sản phẩm có thể được bảo hộ bản quyền mà không cần đăng ký [88].
>
>    (→ R13, R14)
> 2. **Luật TMĐT 122/2025, Điều 25.** Bên tạo link hoặc mã giới thiệu ("tổ chức, cá nhân cung cấp dịch vụ tiếp thị liên kết") phải **xác thực định danh điện tử** người tiếp thị liên kết trước khi cấp link [89][33]. Cục trưởng Cục TMĐT nói đây là điều kiện bắt buộc [91]. Nếu Thành viên được chia sẻ link hoặc mã cho người khác, nền tảng có thể bị coi là bên cung cấp dịch vụ, và khi đó phải eKYC Thành viên. Điểm này mới là *suy luận, chưa nguồn nào bàn tới*. (→ R15)
> 3. **Ghép sản phẩm giữa các sàn không có mã định danh.** Không feed chính thức nào trả GTIN, mã vạch hay model [99][100][102]. Ghép bằng LLM chỉ đạt khoảng 82–87 F1 trên các ca khó [103]. Mục tiêu precision cao chỉ đạt được khi đặt ngưỡng tin cậy chặt, có người duyệt, và chấp nhận độ phủ thấp. (→ R19)
>
> Các điểm khác:
> - **Số tài khoản ngân hàng:** danh mục dữ liệu nhạy cảm của NĐ 356/2025 không nêu tên "số tài khoản". Nguồn thứ cấp lại gộp nó vào "thông tin tài khoản" [93][96]. Hai nguồn mâu thuẫn, nên đọc theo hướng thận trọng và coi là nhạy cảm. (→ R16)
> - **Thuế:** NĐ 253/2026 (không phải 252) khấu trừ 10% với khoản chi từ 5 triệu đồng/lần trở lên [44][98]. Chưa có hướng dẫn nào nói tiền hoàn có phải là thu nhập hay không. (→ R17)
> - **Sổ hoàn tiền:** một sổ không cho nạp tiền nằm ngoài định nghĩa tiền điện tử (tiền điện tử là giá trị phát hành từ khoản tiền khách trả trước) [97]. *Điểm này là suy luận.*
> - **Giới thiệu 1 cấp, không thu phí, tính trên đơn của người được giới thiệu:** nhiều khả năng nằm ngoài định nghĩa đa cấp "nhiều cấp, nhiều nhánh" [39]. *Điểm này cũng là suy luận*, và còn rủi ro vì luật không định nghĩa "cấp".
> - **Xu hướng:** tính được với Shopee [99] và TikTok Shop qua AccessTrade v2 [79]; yếu với Lazada [100]; không có dữ liệu cho Tiki. (→ R18)
> - **Đối soát AccessTrade:** vẫn nên tính 2–4 tháng [29].

""")

# 3. D6 + delta before cross-dimension
D6 = """## D6. Đào sâu 2026-11-18: các quyết định mới của PRD

Phần này trả lời 6 câu hỏi phát sinh từ các quyết định PRD ngày 2026-11-18. Bối cảnh dự án chỉ dùng để đặt câu hỏi; mọi kết luận đều dựa trên nguồn đã đọc trong lượt này.

### D6a. Quyền dùng lại video và ảnh của shop

- **Lazada.**
  - Quyền sử dụng chỉ áp dụng cho *tài liệu do Lazada cung cấp*, và với điều kiện không chỉnh sửa (khoản 56).
  - Affiliate cam kết không "use, copy, publish, re-distribute or modify any third party's content … without their prior authorization" (khoản 43(6)).
  - Không được sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59).

  Bản điều khoản ngày 24/04/2023 vẫn đang hiệu lực và chưa có bản mới hơn [16].
- **Các chương trình khác.**
  - Không tìm thấy điều khoản nào của Shopee, TikTok Shop, AccessTrade hay Ecomobi cấp quyền đăng lại media *do shop sở hữu*.
  - Điều khoản Shopee vẫn không đọc được (HTTP 503) [24].
  - TikTok yêu cầu chỉ đăng nội dung do mình tạo ra hoặc có quyền chia sẻ [86].
- **Bản quyền tại VN.** Ảnh chụp là tác phẩm được bảo hộ tự động, không cần đăng ký. Việc ảnh được đăng công khai trên sàn không có nghĩa là ai cũng được dùng lại [88][77]. *Độ tin cậy trung bình: đây là bình luận pháp lý thứ cấp, em chưa đọc toàn văn luật.*

**Kết luận:** dùng lại video và ảnh do shop sở hữu mà chưa được phép là rủi ro **cao** về điều khoản (với Lazada là rõ ràng) và **trung bình** về bản quyền. Có ba cách an toàn:
- chỉ dùng creative do chính chương trình affiliate cung cấp;
- có văn bản đồng ý của shop;
- tự quay, tự chụp.

### D6b. Đăng lại nội dung và đăng lặp trên mạng xã hội

- **Meta (2025-07).**
  - Tài khoản đăng lại nhiều lần nội dung của người khác sẽ tạm mất quyền kiếm tiền, và **mọi bài** của tài khoản đó bị giảm phân phối.
  - Bản sao trùng lặp bị hạ phân phối.
  - Ghép clip hay thêm watermark không được tính là "cải biên có ý nghĩa".
  - Được phép đăng cùng một nội dung lên nhiều Page do mình sở hữu [69].
- **TikTok.**
  - Hướng dẫn cộng đồng (hiệu lực 2026-09-24): nội dung không nguyên bản, dùng lại mà không thêm gì mới sẽ không được lên For You [86].
  - Chính sách xử lý creator của TikTok Shop **tại Mỹ**: cùng một vi phạm "nội dung không nguyên bản" lặp lại 6 lần trong 90 ngày có thể bị đóng băng hoa hồng [87]. *Chưa xác minh được chính sách tương đương ở VN.*
- **Ngưỡng tần suất:** không tìm thấy con số cụ thể nào cho Facebook hay Instagram.

**Kết luận:** thiết kế "thời gian nghỉ đăng lại + chỉ gợi ý lại khi có lý do mới" là phù hợp. Rủi ro lớn nằm ở chỗ kết hợp **đăng lại cùng video của shop**: vừa vướng D6a, vừa bị hạ phân phối theo D6b.

### D6c. Tín hiệu xu hướng theo từng sàn

| Sàn / kênh | Tín hiệu lấy được qua kênh chính thức | Thiếu | Nguồn |
|---|---|---|---|
| Shopee (`productOfferV2`) | Tổng lượt bán tích lũy, rating, % giảm, `categoryIds`; sắp xếp theo lượt bán (`sortType=2`) hoặc hoa hồng (`5`); tối đa 500 kết quả | Tốc độ bán (phải tự lưu snapshot rồi tính chênh lệch); bảng xếp hạng ngành | [99][1] *(trung bình: nguồn wrapper thứ ba, endpoint Brazil)* |
| TikTok Shop (AccessTrade v2) | `units_sold` (bị ẩn nếu creator không cho chia sẻ dữ liệu), sắp xếp BEST_SELLERS hoặc HIGH_COMMISSION_RATE, `category_chains` 3 cấp | Rating; lọc theo ngành (chỉ tìm được theo từ khóa) | [79] |
| Lazada (AccessTrade `/v1/datafeeds`) | Giá, giá khuyến mại, % giảm, ngành, `update_time` | Lượt bán, rating, thương hiệu | [100] |
| Mọi merchant AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm "bán chạy" theo merchant và khoảng ngày | Không rõ căn cứ xếp hạng (nhiều khả năng là đơn trong mạng AccessTrade) | [101] |
| Tiki | Không thấy feed nào trong tài liệu AccessTrade | — | [100] |

Bảng xếp hạng ngay trên sàn (top tìm kiếm, nhãn bán chạy) không có kênh chính thức nào; muốn lấy phải cào, mà cào thì không được phép.

### D6d. Số tài khoản ngân hàng, "số dư phải trả" và thuế

- **Dữ liệu cá nhân.**
  - Luật 91/2025 và NĐ 356/2025 có hiệu lực từ 2026-01-01 [94].
  - Danh mục dữ liệu nhạy cảm (bản đăng trên cổng thông tin chính quyền) nêu: tên đăng nhập và mật khẩu tài khoản ngân hàng; thông tin thẻ; lịch sử giao dịch tài khoản; thông tin tài chính và tín dụng *của khách hàng tại tổ chức tín dụng*. **Danh mục không nêu tên "số tài khoản"** [93].
  - Nguồn thứ cấp (EY, Tạp chí Ngân hàng) lại gộp nó vào "thông tin tài khoản" [40][96]. Hai bên mâu thuẫn, nên claim này ở trạng thái *disputed*.
- **Nếu coi là dữ liệu nhạy cảm,** các nghĩa vụ sau áp dụng:
  - mất quyền lựa chọn 5 năm dành cho doanh nghiệp nhỏ và startup;
  - phải lập hồ sơ đánh giá tác động (DPIA, Mẫu 10) gửi A05;
  - thông báo vi phạm trong 72 giờ;
  - xin đồng ý cho từng mục đích cụ thể, không đánh dấu sẵn [94][95].

  Nếu dữ liệu nằm trên cloud ở nước ngoài thì thêm thủ tục chuyển dữ liệu xuyên biên giới [95].
- **Có phải ví điện tử không.**
  - Tiền điện tử là giá trị phát hành từ khoản tiền khách hàng trả trước. Chưa có văn bản sửa NĐ 52/2024, và Ngân hàng Nhà nước chưa có hướng dẫn nào về cashback hay điểm thưởng [97][37].
  - Sổ không cho nạp, không cho chuyển, không cho thanh toán thì thiếu yếu tố cốt lõi của tiền điện tử. *Đây là suy luận, độ tin cậy thấp.*
- **Thuế.**
  - NĐ **253/2026** (hiệu lực 2026-07-01) khấu trừ 10% với khoản chi cho cá nhân không có hợp đồng lao động (hoặc hợp đồng dưới 3 tháng), khi khoản chi **từ 5 triệu đồng/lần** trở lên [44][98].
  - **Chưa có hướng dẫn nào** nói tiền hoàn cho người tiêu dùng là thu nhập ("tiền chi khác") hay là chiết khấu [98].

### D6e. Thưởng giới thiệu 1 cấp tính theo %

- **Định nghĩa đa cấp trong NĐ 40/2018, Điều 3(1):** mạng lưới "nhiều cấp, nhiều nhánh", người tham gia hưởng lợi từ kết quả của mình *và của người khác*. Luật không định nghĩa thế nào là "cấp".
- **Điều 5(1)(c)** cấm trả tiền cho việc giới thiệu người khác nếu khoản đó **không** đến từ việc người được giới thiệu mua bán hàng hóa [39].
- **Áp vào thiết kế:** thưởng 1 cấp, không thu phí, không bắt mua, tính trên hoa hồng từ đơn thật của người được giới thiệu. Theo các yếu tố cấu thành, thiết kế này nhiều khả năng nằm ngoài định nghĩa đa cấp. *Đây là suy luận, độ tin cậy thấp:* chưa có hướng dẫn chính thức nào, và cơ quan quản lý vẫn có thể lập luận rằng tiền hoàn của người mua cộng với thưởng của người giới thiệu tạo thành hai tầng.
- **Lần gần nhất Bộ Công Thương cảnh báo** là về các app hoàn 80–100% bằng điểm và thu phí nâng cấp [38].
- **Luật 122** buộc cả bên cung cấp dịch vụ và người tiếp thị liên kết từ chối quảng bá đa cấp chưa đăng ký [89][35].

### D6f. Ghép sản phẩm giữa các sàn (product matching)

- **Không có mã định danh.**
  - Không feed chính thức nào trả GTIN, mã vạch hay model.
  - `product_detail` của AccessTrade có trường `brand`, nhưng trong ví dụ của tài liệu trường này để trống [100][102][99].
- **Độ chính xác.**
  - Trên benchmark WDC Products, các mô hình tốt nhất đạt 0,64–0,89 F1 tùy biến thể [104].
  - GPT-4o đạt 81,6 F1 khi không huấn luyện thêm (zero-shot) và 87,1 khi fine-tune, trên bộ có 80% ca khó [103].
- **Tiếng Việt.**
  - Cốc Cốc (2022) xử lý khoảng 2 triệu listing cào từ Tiki, Shopee, Lazada bằng từ điển, regex và MinHash/LSH. Bài viết **không công bố độ chính xác**.
  - Khó khăn chính là tiêu đề do seller tự viết, nhồi từ thừa, mã viết tắt, combo [105].
  - Chưa có benchmark nào cho tiếng Việt.

**Hàm ý:** cách làm thực tế gồm các bước sau:
1. Chặn ứng viên theo ngành và khoảng giá.
2. Dùng LLM hoặc cross-encoder để xác minh từng cặp.
3. Có người duyệt cho những sản phẩm nhiều traffic.
4. Ưu tiên các ngành có thương hiệu và model rõ ràng.

Muốn precision rất cao thì phải đặt ngưỡng chặt và chấp nhận độ phủ thấp. *Độ tin cậy trung bình (tổng hợp).*

### Phát hiện ngoài câu hỏi: Luật 122, Điều 25 về định danh điện tử

- **Định nghĩa.** Điều 3(13): bên cung cấp dịch vụ tiếp thị liên kết là tổ chức, cá nhân "tạo ra đường dẫn truy cập, mã giới thiệu … để liên kết với nền tảng thương mại điện tử". Điều 3(14): người tiếp thị liên kết là người giới thiệu hàng hóa bằng đường dẫn do bên cung cấp dịch vụ tạo ra [33].
- **Nghĩa vụ.**
  - Điều 25(1): bên cung cấp dịch vụ phải xác thực điện tử danh tính người tiếp thị liên kết *trước khi* cho tạo link.
  - Điều 25(2): gỡ link vi phạm, cung cấp thông tin cho cơ quan quản lý khi được yêu cầu [89].
- **Phát biểu của Cục TMĐT.** Cục trưởng Cục TMĐT và Kinh tế số nói định danh là điều kiện bắt buộc với KOL, KOC và affiliate [91].
- **NĐ 248/2026** (ban hành 2026-06-30) áp định danh điện tử cho *người bán và người livestream bán hàng* từ 2027-01-01. Chưa tìm thấy mốc thời gian riêng cho affiliate [92].
- **Áp vào nền tảng** *(suy luận, chưa nguồn nào bàn tới)*:
  - Với AccessTrade và các sàn, nền tảng là *người tiếp thị liên kết*.
  - Nếu Thành viên chỉ mua cho chính mình, họ không "giới thiệu" gì cả.
  - Nếu Thành viên chia sẻ link hoặc mã giới thiệu cho người khác, nền tảng giống một *bên cung cấp dịch vụ* (mạng cấp 2) và có thể phải eKYC Thành viên.
  - Nền tảng nhiều khả năng **không** phải "nền tảng tích hợp" theo Điều 3(6) [33].

## Báo cáo delta (Refresh 2026-11-18)

**Không claim nào bị lật ngược.** Các claim không thuộc danh sách làm mới giữ nguyên trạng thái.

| Ref | Trước | Sau khi làm mới | Kết quả |
|---|---|---|---|
| [1] | Schema Shopee Open API; khoảng 50 kết quả mỗi lần tìm | Schema khớp. Thêm chi tiết: `conversionReport` tối đa 500 dòng mỗi trang, `scrollId` hết hạn sau 30 giây và chỉ dùng được một lần, mã 10030 là lỗi giới hạn tần suất, không có webhook. Con số "~50 kết quả" **không được xác nhận** (mặc định 10, chưa rõ mức tối đa) [1][99] | Xác nhận, có điều chỉnh |
| [10] | Lazada chặn bằng captcha x5sec | Vendor năm 2026 vẫn báo bị chặn bằng chuyển hướng 302 x5sec; một vendor nói ngược lại [85] | Xác nhận (độ tin cậy thấp) |
| [12] | TikTok Shop qua AccessTrade | **AccessTrade có API v2**: tìm theo từ khóa, sắp xếp BEST_SELLERS hoặc hoa hồng, sinh link với sub1–sub4 [79][80] | **Thay đổi** |
| [14] | Không có API flash sale | Mục lục tài liệu AccessTrade không có endpoint flash sale [81]. Đầu mối mới: tham số `listType` của Shopee | Xác nhận |
| [16] | Lazada khoản 50, 13, 14, 48 | Bản 2023-04-24 vẫn hiệu lực. Thêm khoản 43(6) (nội dung bên thứ ba), 43(11) (kênh affiliate cấp 2), 50A (lạm dụng cashback), 59 [16] | Xác nhận, bổ sung |
| [17] | Lazada 3–6%, trần 30–60k | Nguồn chính thức mới nhất vẫn là 2025-03: 60k (đối tác chiến lược) / 30k. Năm 2024 trần là 100k [82][83] | Chưa kiểm chứng được cho 2026 |
| [18] | Shopee trần khoảng 30k/đơn | Thêm một nguồn thứ cấp thứ hai (Ecomobi, ghi "cập nhật 2026") [84] | Chưa kiểm chứng (không có nguồn chính thức) |
| [21] | Đối thủ đang hoạt động | MoMo vẫn chạy: Shopee tới 30%, Lazada tới 35,64%, bài mới nhất 2026-06 [21] | Xác nhận |
| [24] | Điều khoản Shopee | Mọi lần truy cập đều trả về HTTP 503 | Chưa kiểm chứng được |
| [25] | AccessTrade `/v1/transactions`, postback | Có `update_time_start/end` để đồng bộ tăng dần. Postback cho VN vẫn chưa có tài liệu [25][81] | Xác nhận (postback cho VN: chưa) |
| [29] | Đối soát 2–4 tháng | Trang chính sách ghi 2–4 tháng, FAQ ghi 2–3 tháng, cả hai không ghi ngày [29][19] | **Mâu thuẫn** (dùng 2–4 tháng) |
| [32] | Luật 122/2025 | NĐ 248/2026 ban hành 2026-06-30. Điều 25 áp cho bên cung cấp dịch vụ, Điều 26 áp cho người tiếp thị liên kết [90] | Xác nhận, bổ sung |
| [34] | Phân loại web hoàn tiền | Đã có định nghĩa theo luật [33][89], nhưng chưa nguồn nào áp vào web hoàn tiền | Chưa kiểm chứng được |
| [37] | NĐ 52/2024 và ví điện tử | Chưa có văn bản sửa đổi; định nghĩa tiền điện tử gắn với khoản tiền trả trước [97] | Xác nhận |
| [38][39] | Đa cấp | Chưa có nghị định mới; đã đọc lại định nghĩa và Điều 5 [39] | Xác nhận |
| [40] | Số tài khoản ngân hàng là dữ liệu nhạy cảm | Danh mục trong văn bản không nêu tên "số tài khoản" [93]; nguồn thứ cấp gộp vào "thông tin tài khoản" [96] | **Mâu thuẫn** |
| [44] | NĐ 253 hay 252/2026 | **NĐ 253/2026**, khấu trừ 10% khi chi từ 5 triệu/lần, kiểm chứng qua 2 bài của Tạp chí Kinh tế Tài chính [44][98] | Xác nhận |
| [46] | Deeplink giữ attribution | Không có bằng chứng mới | Chưa kiểm chứng được |
| [62][67] | Link Instagram; TikTok nhắc tên sàn khác | Không tìm được nguồn sơ cấp | Chưa kiểm chứng được |
| [69] | Meta và TikTok với nội dung không nguyên bản | Bổ sung chi tiết: mất kiếm tiền, giảm phân phối toàn trang; hướng dẫn cộng đồng TikTok bản 2026-09 [69][86] | Xác nhận, mạnh hơn |
| [71] | Luật Quảng cáo 75/2025 | Điều 15a về "người chuyển tải sản phẩm quảng cáo", NĐ 342/2025 [71] | Xác nhận một phần |

**Cảnh báo cho tài liệu phía sau.** Không claim nào bị lật ngược. Tuy vậy, kết quả đào sâu đi ngược một số quyết định đang có trong PRD (`prds/prd-Affiliate-2026-11-17/prd.md`), addendum và plan.md:
- **FR-78** (dùng lại video và ảnh của shop): mâu thuẫn với D6a.
- **FR-1, FR-8, FR-38, FR-53** (cấp link và mã giới thiệu cho Thành viên): có thể vướng nghĩa vụ eKYC của Điều 25.
- **SM-8** (precision ghép sản phẩm ≥ 95%): chưa có bằng chứng là đạt được.
- **FR-77** với Lazada và Tiki: thiếu tín hiệu xu hướng.

"""
r("## Kết hợp các hướng", D6 + "## Kết hợp các hướng")

# 4. cross-dimension additions before Khuyến nghị
r("\n## Khuyến nghị\n", """
**Bổ sung 2026-11-18:**
- **D6a × D6b × D5.** Hai quyết định "dùng lại video của shop" và "đăng lại sản phẩm" cộng dồn rủi ro. Một bài đăng lại cùng video của shop vừa có thể vi phạm điều khoản và bản quyền, vừa bị Meta và TikTok hạ phân phối toàn trang. Đăng lại chỉ an toàn khi mỗi lần đăng là nội dung mới.
- **D6 (Điều 25) × D6e.** Mã giới thiệu là thứ khiến Thành viên trở thành người "giới thiệu" theo Luật 122. Chính tính năng giới thiệu, chứ không phải bản thân cashback, là thứ có thể kéo nền tảng vào vai bên cung cấp dịch vụ, kèm nghĩa vụ eKYC. Cùng tính năng đó cũng là nơi phát sinh rủi ro đa cấp.
- **D6c × D6f × D1.** Shopee và TikTok Shop có tín hiệu xu hướng nhưng không có mã định danh. Lazada thiếu cả hai. Vì vậy gợi ý xu hướng và so sánh giá sẽ mạnh ở Shopee và TikTok, yếu ở Lazada, và gần như không có ở Tiki.

## Khuyến nghị
""")

# 5. recommendations rows after R7 row
m = re.search(r'^\| R7 \|.*$', t, re.M)
assert m
R7 = m.group(0)
r(R7, R7 + """
| R13 | **Không dùng lại video và ảnh do shop sở hữu khi chưa được phép.** Chỉ dùng creative do chương trình affiliate cung cấp, hoặc có văn bản đồng ý của shop. Ưu tiên nội dung tự quay, tự chụp. | Trước khi bật tính năng | PRD: FR-78, §7 | Cao (Lazada); trung bình (bản quyền) | [16][86][88][69] |
| R14 | **Mỗi lần đăng lại phải là nội dung mới.** Giữ thời gian nghỉ đăng lại. Không đăng lại cùng video hay caption; mỗi lần đăng lại phải có góc review hoặc thông tin mới. | Giai đoạn 2 | PRD: FR-79 | Trung bình | [69][86][87] |
| R15 | **Hỏi luật sư về Điều 25 Luật 122.** Nếu Thành viên được chia sẻ link hoặc mã giới thiệu, nền tảng có thể phải eKYC Thành viên trước khi cấp link. Các phương án: chỉ cấp Link hoàn tiền cho chính người mua; tách mã giới thiệu khỏi link affiliate; hoặc tích hợp định danh điện tử. | Trước khi chi tiền thật | PRD: FR-1, FR-38, FR-53, §7 | Thấp (suy luận từ văn bản luật) | [89][33][91] |
| R16 | **Xử lý số tài khoản ngân hàng như dữ liệu nhạy cảm** (theo hướng thận trọng): lập DPIA nộp A05, xin đồng ý riêng, mã hóa, thông báo vi phạm trong 72 giờ, lưu dữ liệu trong nước. Phương án thay thế: chi qua đối tác chi hộ để không phải tự lưu. | Trước khi ra mắt | PRD: FR-2, NFR-5, §7 | Trung bình (nguồn mâu thuẫn) | [93][94][95][40] |
| R17 | **Chuẩn bị nghĩa vụ khấu trừ thuế.** Hỏi kế toán hoặc cơ quan thuế xem tiền hoàn có phải thu nhập không. Nếu có, khấu trừ 10% với lệnh chi từ 5 triệu đồng/lần và lập báo cáo năm. Không chia nhỏ lệnh chi để né ngưỡng. | Trước khi chi tiền thật | PRD: FR-74, §13 Q2 | Trung bình | [44][98] |
| R18 | **Tính điểm xu hướng cho Shopee và TikTok Shop trước.** Lưu snapshot lượt bán để tính tốc độ. Lazada chỉ dựa vào Deal, giá và dữ liệu nội bộ. Tiki chưa có nguồn dữ liệu. | Khi làm FR-77 | PRD: FR-77; Architecture: dữ liệu | Trung bình | [99][79][100][101] |
| R19 | **Ghép sản phẩm theo kiểu có người duyệt.** Chặn ứng viên theo ngành và khoảng giá, dùng LLM xác minh, có người duyệt cho sản phẩm nhiều traffic. Chỉ làm ở các ngành có thương hiệu và model rõ ràng. Đặt mục tiêu precision bằng ngưỡng tin cậy, chấp nhận độ phủ thấp. | Khi làm FR-19 | PRD: FR-19, SM-8 | Trung bình | [103][104][105] |""")

# 6. open questions
r("- **Ghép sản phẩm giữa các sàn (product matching).** Hướng này chưa được nghiên cứu. Có thể chạy thêm một vòng Deep Recon technical riêng.",
"- **Ghép sản phẩm giữa các sàn (product matching).** *Đã đào sâu ở D6f.* Vẫn chưa có benchmark nào cho tiếng Việt. Muốn biết độ chính xác thật, cần tự gán nhãn một bộ mẫu.")
r("\n## Phụ lục nguồn", """
- **(2026-11-18) Nền tảng hoàn tiền là affiliate hay là bên cung cấp dịch vụ theo Luật 122 / NĐ 248?** Cần đọc toàn văn điều khoản của NĐ 248 về tiếp thị liên kết, nhất là phương thức và thời điểm định danh. Có thể hỏi luật sư hoặc Cục TMĐT.
- **(2026-11-18) Số tài khoản ngân hàng có thuộc dữ liệu nhạy cảm theo NĐ 356/2025 không?** Cần đọc bản gốc trên vbpl.vn hoặc Công báo, hoặc hỏi luật sư.
- **(2026-11-18) Tiền hoàn trả cho người tiêu dùng có phải thu nhập chịu thuế không?** Cần công văn của Tổng cục Thuế hoặc ý kiến kế toán.
- **(2026-11-18) Quyền dùng creative và media trong điều khoản Shopee, TikTok Shop, AccessTrade, Ecomobi.** Cần đăng nhập tài khoản affiliate để đọc.
- **(2026-11-18) `listType` 0–5 của Shopee `productOfferV2` và căn cứ xếp hạng của `/v1/top_products` (AccessTrade).** Cần kiểm tra bằng token thật.
- **(2026-11-18) TikTok Shop VN có chính sách xử lý "nội dung không nguyên bản" tương tự Mỹ không?** Cần đọc Seller Center và các chính sách affiliate của TikTok Shop VN.

## Phụ lục nguồn""")

# 7. appendix rows after [78]
m = re.search(r'^\| \[78\] \|.*$', t, re.M); assert m
A78 = m.group(0)
rows = [
(79,"AccessTrade TikTok Shop product search v2: sắp xếp BEST_SELLERS, units_sold có điều kiện","AccessTrade VN","https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md","unknown","cao"),
(80,"AccessTrade TikTok Shop create link v2 với sub1–sub4","AccessTrade VN","https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/create-link-v2.md","unknown","cao"),
(81,"Mục lục tài liệu AccessTrade VN: không có postback, flash sale, Shopee","AccessTrade VN","https://developers.accesstrade.vn/llms.txt","unknown","cao"),
(82,"Hoa hồng gốc Lazada 60k/30k (chiến dịch 13/03/2025)","Lazada VN blog","https://www.lazada.vn/blog/sale-giua-thang-03-tai-lazada/","2025-03","trung bình (đã cũ)"),
(83,"Chính sách hoa hồng gốc Lazada 2024: trần 100k với đối tác chiến lược","Lazada VN blog","https://www.lazada.vn/blog/cap-nhat-hoa-hong-goc-lazada-affiliates/","2024-07","cao (lịch sử)"),
(84,"Shopee trần 30.000đ/đơn (ghi \"cập nhật 2026\")","Ecomobi","https://ecomobi.com/vi/cach-lam-shopee-affiliate/","2026?","thấp-trung bình"),
(85,"Lazada chặn bằng chuyển hướng 302 x5sec (2026)","Apify (subimpact)","https://apify.com/subimpact/lazada-scraper","2026-10","thấp"),
(86,"Hướng dẫn cộng đồng TikTok: nội dung không nguyên bản không lên For You; chỉ đăng nội dung có quyền","TikTok","https://www.tiktok.com/community-guidelines/en/integrity-authenticity","2026-08","cao"),
(87,"TikTok Shop (Mỹ): xử lý creator, 6 vi phạm trong 90 ngày → đóng băng hoa hồng","PPC Land","https://ppc.land/tiktok-shop-creator-enforcement-bans-frozen-pay-and-a-90-day-violation/","2026-06","trung bình"),
(88,"Ảnh là tác phẩm được bảo hộ; sử dụng hợp lý rất hẹp","LuatVietnam","https://luatvietnam.vn/doanh-nghiep/su-dung-hop-ly-tac-pham-hay-xam-pham-quyen-tac-gia-561-94817-article.html","unknown","trung bình"),
(89,"Luật 122/2025 Điều 25: bên cung cấp dịch vụ phải xác thực định danh điện tử affiliate trước khi cấp link","hethongphapluat","https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-25","2025-12","cao (văn bản luật)"),
(90,"Bộ Công Thương phổ biến Luật 122 và NĐ 248/2026; minh bạch vai trò, link, mã giới thiệu","Tạp chí Công Thương","https://tapchicongthuong.vn/bo-cong-thuong-pho-bien-luat-thuong-mai-dien-tu-va-nghi-dinh-so-248-2026-nd-cp-531199.htm","2026-07","cao"),
(91,"Cục trưởng Cục TMĐT: định danh affiliate là bắt buộc","VOV","https://vov.vn/kinh-te/kol-koc-bi-siet-trach-nhiem-khong-dinh-danh-khong-duoc-ban-hang-post1315827.vov","2026","trung bình"),
(92,"NĐ 248/2026: định danh điện tử người bán và người livestream từ 2027-01-01","Tilleke & Gibbins","https://www.tilleke.com/insights/vietnam-issues-new-requirements-for-e-commerce-platforms/2/","2026-07","cao"),
(93,"NĐ 356/2025: danh mục dữ liệu nhạy cảm (mục tài chính, không nêu tên số tài khoản)","Cổng PBGDPL Cần Thơ","https://pbgdpl.cantho.gov.vn/quy-dinh-ve-danh-muc-du-lieu-ca-nhan-co-ban-va-danh-muc-du-lieu-ca-nhan-nhay-cam","2026-03","cao"),
(94,"Luật 91/2025 và NĐ 356/2025: đồng ý cụ thể, thông báo vi phạm 72 giờ, mất miễn trừ khi xử lý dữ liệu nhạy cảm","Tạp chí Luật sư VN","https://lsvn.vn/mot-so-thay-doi-can-luu-y-trong-xu-ly-du-lieu-ca-nhan-tu-01-01-2026-a167892.html","2026-01","trung bình"),
(95,"NĐ 356/2025: DPIA Mẫu 10 gửi A05, điều kiện DPO, chuyển dữ liệu xuyên biên giới","Luật Việt An","https://luatvietan.vn/diem-moi-cua-nghi-dinh-356-2025-so-voi-nghi-dinh-13-2023-ve-huong-dan-bao-ve-du-lieu-ca-nhan.html","2026-01","trung bình"),
(96,"NĐ 356 xếp \"thông tin tài khoản\" vào nhóm nhạy cảm (tóm tắt)","Tạp chí Ngân hàng","https://tapchinganhang.gov.vn/bao-ve-quyen-loi-khach-hang-trong-ngan-hang-so-goc-nhin-tu-phap-luat-bao-ve-du-lieu-ca-nhan-17259.html","2026","thấp-trung bình"),
(97,"Định nghĩa tiền điện tử theo NĐ 52/2024: phát hành từ khoản tiền trả trước","VietnamFinance","https://vietnamfinance.vn/hoan-thien-khung-phap-ly-tien-dien-tu-loai-tru-cac-phuong-tien-thanh-toan-khong-hop-phap-d111157.html","2024-05","cao (định nghĩa)"),
(98,"Hướng dẫn khấu trừ 10% với khoản chi từ 5 triệu/lần (NĐ 253/2026)","Thuế – Hải quan (Tạp chí Kinh tế Tài chính)","https://thuehaiquan.tapchikinhtetaichinh.vn/huong-dan-khau-tru-10-thue-tncn-voi-khoan-chi-tu-5-trieu-dong-lan-168499.html","2026-10","cao"),
(99,"Shopee productOfferV2: lượt bán, rating, % giảm, sortType, giới hạn 500 kết quả","Apify (viralanalyzer)","https://apify.com/viralanalyzer/shopee-affiliate-products","2026-06","trung bình"),
(100,"AccessTrade /v1/datafeeds (Lazada): giá, % giảm, ngành; không có lượt bán, thương hiệu, GTIN","AccessTrade VN","https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md","unknown","cao"),
(101,"AccessTrade /v1/top_products: khoảng 50 sản phẩm bán chạy, không rõ căn cứ xếp hạng","AccessTrade VN","https://developers.accesstrade.vn/api-publisher-vietnamese/top-cac-san-pham-ban-chay-nhat.md","unknown","cao"),
(102,"AccessTrade product_detail: có trường brand, không có GTIN hay model","AccessTrade VN","https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-chi-tiet-san-pham.md","unknown","cao"),
(103,"Ghép sản phẩm bằng LLM: GPT-4o 81,6 F1 zero-shot, 87,1 khi fine-tune trên WDC Products","Steiner, Peeters, Bizer (arXiv)","https://arxiv.org/html/2409.08185v2","2025-05","cao"),
(104,"Benchmark WDC Products: mô hình tốt nhất đạt 0,64–0,89 F1","Peeters, Der, Bizer (arXiv)","https://arxiv.org/pdf/2301.09521.pdf","2023-01","trung bình-cao"),
(105,"Cốc Cốc: trích xuất thuộc tính trên khoảng 2 triệu listing (MinHash/LSH), không công bố độ chính xác","Cốc Cốc engineering blog","https://careers.coccoc.com/blogs/attribution-extraction-of-e-commerce-product-listing-part-1","2022-11","cao (mô tả phương pháp)"),
]
new = "\n".join(f"| [{n}] | {c} | [{pub}]({u}) | {d} | 2026-11-18 | {cf} |" for n,c,pub,u,d,cf in rows)
r(A78, A78 + "\n" + new)

bad = [(a[:60], t.count(a)) for a,b in R if t.count(a) != 1]
if bad: print("BAD", bad); sys.exit(1)
for a,b in R: t = t.replace(a, b, 1)

# 8. staleness: rebuild claims.json from ledger (last per ref+class)
mem = open(D + "/.memlog.md", encoding='utf-8').read()
last = {}
for line in mem.splitlines():
    mm = re.match(r'- \(claim\) ref=\[(\d+)\] status=(\w+) class=([\w-]+) pub=([\w-]+) — (.*)', line)
    if mm:
        ref, st, cl, pub, txt = mm.groups()
        last[(ref, cl)] = {"claim": f"[{ref}] {txt[:90]}", "class": cl, "pub_date": pub if re.match(r'\d{4}-\d{2}', pub) else "unknown", "status": st}
claims = list(last.values())
json.dump([{k: v for k, v in c.items() if k != 'status'} for c in claims], open(D + "/claims.json", 'w', encoding='utf-8'), ensure_ascii=False)
W = {"api-capability":6,"tracking":6,"settlement":6,"rate-limit":6,"access-requirement":6,"deeplink":6,"anti-bot":3,"tos":12,"program-terms":12,"regulatory":12,"payments":12,"data-protection":12,"advertising":12,"disclosure":12,"ai-labelling":12,"copyright":12,"content-policy":12,"link-policy":6,"commission-rate":6,"tax":6,"competitor":6,"mlm":24,"data-signal":6,"matching-accuracy":24,"matching-method":24}
out = subprocess.run(["uv","run","--no-project","python",KIT,"staleness",D+"/claims.json","--windows",json.dumps(W),"--today","2026-11-18"],capture_output=True,text=True,encoding='utf-8')
S = json.loads(out.stdout)
lst = sorted(S["claims"], key=lambda c: c["recheck"])
rowsS = "\n".join(f"| {c['claim'][:95].replace('|','/')} | {c['class']} | {c['pub_date']} | {c['recheck']} | {'**lỗi thời**' if c['stale'] else ('sắp đến hạn' if c['recheck'] < '2027-01-01' else 'còn mới')} |" for c in lst)
stale_sec = f"""## Bản đồ lỗi thời (staleness)

*Tính lại ngày 2026-11-18 bằng `recon_kit staleness`, từ ledger claim (lấy trạng thái cuối cùng theo từng ref và class).* Ngưỡng theo pack technical: API, tracking, đối soát và tín hiệu dữ liệu 6 tháng; chống bot 3 tháng; điều khoản, pháp lý và chính sách nội dung 12 tháng; hoa hồng và thuế 6 tháng; đa cấp, phương pháp và độ chính xác ghép sản phẩm 24 tháng.

| Claim | Class | Ngày nguồn | Kiểm tra lại | Trạng thái |
|---|---|---|---|---|
{rowsS}

**{S['stale_count']}/{S['claims']} claim đang lỗi thời.** Nguyên nhân chủ yếu là tài liệu chính thức của sàn và mạng affiliate không ghi ngày (được tính là `unknown`) hoặc nằm sau trang đăng nhập. Ngày kiểm tra lại sớm nhất là **{S['earliest_recheck']}**. Phần lớn claim lỗi thời chỉ kiểm tra lại được khi đã có tài khoản affiliate (Shopee, AccessTrade) để đọc tài liệu và dashboard.
"""
i = t.index("## Bản đồ lỗi thời (staleness)")
t = t[:i] + stale_sec
open(p, 'w', encoding='utf-8').write(t)
print("ok", S['stale_count'], S['claims'], S['earliest_recheck'])
