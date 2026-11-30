from helper import load, save, rep, after, before

t = load("prd.md")

POLICY = """#### FR-94: Chính sách phí

Quản lý chính sách định nghĩa Chính sách phí bằng các quy tắc phí. Chính sách phí là loại Chính sách thứ tư của Dịch vụ chính sách, sau Chính sách hoàn tiền, Thưởng khuyến mại và Chính sách giới thiệu. Nó dùng chung phiên bản, Kỳ hiệu lực, lớp nền và lớp theo kỳ, mô phỏng và phê duyệt (FR-34 đến FR-36). Mỗi quy tắc phí khai bảy trường:
- **bên chịu phí:** Nhà bán trực tiếp, Sale, hoặc cả hai. Với sự kiện chi trả, bên chịu còn có thể là Thành viên, để giữ Phí chuyển khoản của FR-29;
- **sự kiện tính phí:** đơn Đã duyệt, nạp tiền, chi trả, định kỳ (hằng tháng), một lần, quá hạn thanh toán, quảng bá;
- **cách tính:** phần trăm, số tiền cố định, theo bậc, hoặc kết hợp;
- **cơ sở tính:** Hoa hồng gốc, giá trị đơn (GMV, tức Giá trị thuần của đơn), số tiền nạp, số tiền chi;
- **giới hạn:** mức tối thiểu và tối đa mỗi lần tính, mức tối thiểu tháng, miễn hoặc giảm theo đợt;
- **phạm vi**, từ chung tới cụ thể: mặc định → Lĩnh vực → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm → Hạng sale hoặc từng Sale. Quy tắc ở cấp cụ thể hơn thắng;
- **cờ "hoàn được":** Phí đã thu có được hoàn khi khoản nguồn bị hủy hoặc bị đảo hay không.

Chính sách phí còn giữ **ngưỡng chi trả** và **Phí chuyển khoản** của mọi Yêu cầu chi trả (FR-28, FR-29). Trước đây hai giá trị này là cấu hình riêng của app hoàn tiền. Mặc định cũ được giữ: ngưỡng 50.000đ và Phí chuyển khoản 0đ cho Thành viên `[ASSUMPTION]`.

**Loại Phí có sẵn khi ra mắt** (bổ sung sau khi cần):

| Bên chịu | Loại Phí | Sự kiện | Ghi chú |
|---|---|---|---|
| Nhà bán trực tiếp | Phí dịch vụ | đơn Đã duyệt | % Hoa hồng gốc hoặc % GMV; mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở |
| Nhà bán trực tiếp | Phí cố định mỗi đơn | đơn Đã duyệt | |
| Nhà bán trực tiếp | Thuê bao | định kỳ | |
| Nhà bán trực tiếp | Phí mở tài khoản hoặc tích hợp | một lần | Tích hợp riêng có thể tính theo giờ |
| Nhà bán trực tiếp | Phí nạp tiền | nạp tiền | Trừ vào khoản nạp (FR-109) |
| Nhà bán trực tiếp | Phí tối thiểu tháng | định kỳ | Bù phần thiếu khi tổng Phí của tháng thấp hơn mức này |
| Nhà bán trực tiếp | Phí trả chậm | quá hạn thanh toán | Chỉ với Hợp đồng đối soát (FR-110) |
| Nhà bán trực tiếp | Phí hiển thị nổi bật | quảng bá | Ví dụ Sản phẩm nổi bật trong app (FR-93, FR-114) |
| Sale | Phí nền tảng | đơn Đã duyệt | Trừ vào Hoa hồng gốc khi tính Hoa hồng sale |
| Sale | Phí chi trả | chi trả | Ghi bằng Bút toán Phí chuyển khoản (FR-29) |
| Sale | Phí gói nâng cấp | định kỳ | Ghi bằng Bút toán Phí Sale (FR-113) |
| Thành viên | Phí chuyển khoản | chi trả | Giữ từ FR-29; mặc định 0đ |

**Biểu phí khởi điểm** `[ASSUMPTION]`, theo research K8 [M-9][M-11][M-12][M-14]: Phí dịch vụ 3% GMV hoặc 20% Hoa hồng gốc; thuê bao 0đ; Phí phía Sale 0đ; ngưỡng chi trả của Sale 200.000đ [M-1][M-5]. Mốc phí quốc tế ở addendum §K.

**Hệ quả (kiểm thử được):**
- Quy tắc phí thiếu một trong bảy trường thì không lưu được.
- Hai quy tắc cùng cấp phạm vi, cùng bên chịu, cùng sự kiện và cùng khớp một đối tượng thì phiên bản chứa chúng không phê duyệt được (như FR-31).
- Quy tắc theo bậc khai các ngưỡng và kỳ tính bậc. Quy tắc kết hợp khai cách kết hợp như mẫu M8 (FR-87).
- Mức tối thiểu và tối đa áp cho mỗi lần tính. Mức tối thiểu tháng áp ở hóa đơn tháng (FR-111).
- Miễn hoặc giảm theo đợt dùng lớp theo kỳ (FR-34). Hết đợt thì Phí quay về lớp nền.
- Đổi Chính sách phí không áp ngược. Phí trên đơn chốt theo phiên bản có hiệu lực tại Thời điểm đặt đơn (FR-95); Phí của sự kiện khác chốt theo thời điểm của sự kiện đó.
- Chính sách phí phải có quy tắc ngưỡng chi trả cho Thành viên và cho Sale. Phiên bản thiếu một trong hai không phê duyệt được.
- Nhà bán trực tiếp và Sale xem được bản mô tả dễ hiểu của các quy tắc đang áp cho mình, như FR-37.

#### FR-95: Tính Phí trên đơn và hiển thị

Với mỗi Đơn ghi nhận của Mạng trực tiếp, hệ thống tính theo đúng thứ tự:
1. **Hoa hồng gốc**, theo quy tắc hoa hồng của Chiến dịch (FR-99);
2. **Phí phía Nhà bán** của sự kiện đơn Đã duyệt;
3. **Tổng Nhà bán trả** = Hoa hồng gốc + Phí phía Nhà bán;
4. **Phí phía Sale**, khi đơn được quy cho một Sale;
5. **Hoa hồng sale** = Hoa hồng gốc − Phí phía Sale.

Khi đơn không có Sale, không có bước 4 và 5. Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT (FR-112).

**Hệ quả (kiểm thử được):**
- Hoa hồng sale không bao giờ âm. Phí phía Sale tính ra lớn hơn Hoa hồng gốc thì bị cắt bằng Hoa hồng gốc, và việc cắt được ghi lại.
- Mọi Phí trên đơn chốt theo phiên bản Chính sách phí có hiệu lực tại Thời điểm đặt đơn. Phê duyệt phiên bản mới sau đó không đổi số đã tính.
- Hệ thống tạm tính các con số khi đơn được ghi nhận, và chốt khi đơn Đã duyệt. Giá trị đơn đổi trước khi khóa thì tính lại theo cùng phiên bản (FR-108).
- Đơn bị hủy trước khi khóa thì không thu Phí trên đơn. Đơn đã khóa mà bị đảo bằng Giao dịch bù trừ thì Phí chỉ được hoàn khi quy tắc có cờ "hoàn được" (FR-108).
- Cổng Nhà bán hiện Tổng Nhà bán trả của mỗi đơn, tách Hoa hồng gốc và từng Phí. Ví dụ: "Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ".
- Cổng Sale chỉ hiện "Bạn nhận X" cho mỗi Sản phẩm và mỗi đơn, không hiện Phí phía Nhà bán. Số X trên Sản phẩm là ước tính, làm tròn xuống như FR-7.
- Mỗi Đơn ghi nhận lưu phiên bản Chính sách phí, phiên bản quy tắc hoa hồng, và bốn con số: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại.
- Chủ hệ thống giữ lại = Tổng Nhà bán trả − Hoa hồng sale − tiền ghi cho Thành viên (Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại). Trần tiền ghi mỗi đơn của FR-24 tính trên Hoa hồng gốc.
- Ví dụ có lời giải. Đơn 500.000đ, hoa hồng 10%, Phí dịch vụ 20% Hoa hồng gốc, Phí phía Sale 0đ, Tỉ lệ chia 70%:
  1. **Có Sale:** Hoa hồng gốc 50.000đ; Phí phía Nhà bán 10.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 50.000đ; Thành viên được hoàn 0đ; Chủ hệ thống giữ lại 10.000đ.
  2. **Thành viên tự mua qua Link hoàn tiền, không có Sale:** Hoa hồng gốc 50.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 0đ; Hoàn tiền đơn 35.000đ; Chủ hệ thống giữ lại 25.000đ.
  3. **Như ví dụ 1, nhưng Phí dịch vụ là 3% GMV:** Phí phía Nhà bán 15.000đ; Tổng Nhà bán trả 65.000đ; Sale nhận 50.000đ; Chủ hệ thống giữ lại 15.000đ.

#### FR-96: Chính sách thuế

Kế toán định nghĩa Chính sách thuế bằng các quy tắc khấu trừ. Chính sách thuế là một loại Chính sách của Dịch vụ chính sách, dùng chung phiên bản, Kỳ hiệu lực, mô phỏng và phê duyệt (FR-34 đến FR-36). Mỗi quy tắc khai:
- Loại người nhận: Thành viên, Sale cá nhân, Sale hộ kinh doanh, hoặc Sale doanh nghiệp;
- loại thuế: TNCN hoặc GTGT;
- tỉ lệ;
- ngưỡng;
- cơ sở tính: mỗi lần chi, hoặc cộng dồn năm dương lịch;
- Kỳ hiệu lực và căn cứ pháp lý.

Căn cứ hiện có:
- CV 7403/CT-TMĐT xếp thu nhập affiliate của cá nhân không có hợp đồng lao động là thu nhập kinh doanh, TNCN 5% [M-90][M-91].
- Mức 10% cho khoản từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20].
- Nghĩa vụ khấu trừ thay chỉ thấy gắn với nền tảng có cả chức năng đặt hàng và chức năng thanh toán. Chưa có nguồn nào nói mạng affiliate độc lập phải khấu trừ thay [M-94].
- Tiền hoàn cho Thành viên chưa có hướng dẫn (§13 Q2).

**Hệ quả (kiểm thử được):**
- **Mặc định không khấu trừ** cho mọi Loại người nhận. Hệ thống vẫn lưu bảng kê chi trả và chứng từ chuyển khoản của mọi Yêu cầu chi trả (FR-74, FR-89).
- Có hai mẫu dựng sẵn, mặc định không áp cho Loại người nhận nào:
  - **"Khấu trừ thay 5% GTGT + 5% TNCN"**, cho Sale cá nhân và Sale hộ kinh doanh [M-93][M-94];
  - **"10% cho khoản từ 5 triệu đồng/lần (tiền công)"**, cho người nhận có quan hệ tiền công [M-20].
- Bật một mẫu là tạo một phiên bản Chính sách thuế mới: Kế toán soạn, Owner phê duyệt. Mẫu khấu trừ thay ra mắt ở trạng thái tắt cho tới khi có trả lời công văn của cơ quan thuế (§9.3 ĐK-13). Owner chỉ bật trước đó khi kế toán yêu cầu, kèm lý do ghi Nhật ký kiểm toán.
- Sale doanh nghiệp không bị khấu trừ. Yêu cầu chi trả của Sale doanh nghiệp mang nhãn "cần hóa đơn đầu vào" `[ASSUMPTION]`.
- Với cơ sở cộng dồn năm, ngưỡng so với tổng đã chi cho người nhận đó trong năm dương lịch, tính cả Yêu cầu chi trả đang tạo.
- Một Sale có tổng được chi trong năm vượt 1 tỷ đồng thì Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92]. Hệ thống cũng cảnh báo khi Sale đạt 80% mức này. Cảnh báo không chặn chi `[ASSUMPTION]`.
- Mọi khoản chi cho Sale đi bằng chuyển khoản, không có tiền mặt [M-92].
- Chính sách thuế được thực thi lúc chi trả theo FR-89.
- Chế độ đội nhỏ không áp cho Chính sách thuế (§4.2).

"""
t = before(t, "#### FR-34: Phiên bản và Kỳ hiệu lực\n", POLICY)

FR116 = """#### FR-116: Quy tắc gian lận của Mạng trực tiếp

Kiểm soát rủi ro cấu hình thêm các quy tắc cho Mạng trực tiếp, theo research K11 [M-75][M-76]. Bộ quy tắc khởi tạo, với ngưỡng mặc định `[ASSUMPTION]`:
- **CTC tối thiểu:** đơn có thời gian từ lượt click tới đơn dưới 5 giây bị gắn cờ (*Bị gắn cờ*). Dưới 15 giây thì cộng điểm rủi ro cho Sale.
- **Đơn trễ:** cảnh báo khi trên 30% đơn của một Sale trong 30 ngày đến sau hơn 24 giờ kể từ lượt click, là dấu hiệu click stuffing.
- **CVR theo kênh:** cảnh báo khi tỉ lệ chuyển đổi của một Sale vượt mức chuẩn của loại kênh bán hàng đã khai: mạng xã hội 3%, coupon 15%, email 25%.
- **Proxy:** lượt click từ proxy hoặc IP ẩn danh chỉ bị gắn cờ và cộng điểm rủi ro, không bị chặn. Kiểm soát rủi ro xem lại sau 1–2 tuần rồi mới quyết định chặn, vì cờ proxy có dương tính giả.
- **Hoàn tiền theo Sale:** báo cáo hằng tuần tỉ lệ đơn bị hủy hoặc trả hàng theo Sale. Cảnh báo khi tỉ lệ trên 30%, với từ 10 đơn trong 30 ngày.
- **Trùng danh tính:** Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với Sale khác bị gắn cờ chặn chi (FR-70). Quy tắc "một eKYC một tài khoản" của research không dùng, vì chưa có eKYC (R-25).

**Hệ quả (kiểm thử được):**
- Mỗi lần quy tắc kích hoạt tạo một cảnh báo trong hàng đợi của Kiểm soát rủi ro, kèm bằng chứng: lượt click, CTC, nguồn truy cập.
- Đơn *Bị gắn cờ* không sinh Bút toán Hoa hồng sale cho tới khi Kiểm soát rủi ro gỡ cờ (FR-22). Nhà bán trực tiếp thấy đơn đang được rà, không thấy lý do chi tiết.
- Kiểm soát rủi ro khóa được Sale (FR-100). Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72.
- Ngưỡng của mỗi quy tắc chỉnh được theo Chiến dịch hoặc theo loại kênh bán hàng.

"""
t = before(t, "### 5.18 Báo cáo & Nhật ký kiểm toán\n", FR116)

S519 = r'''### 5.19 Mạng affiliate trực tiếp (Trụ cột 5)

**Mô tả:**
- Mạng trực tiếp dành cho Nhà bán có website riêng mà chưa có chương trình affiliate. Nhà bán đăng ký thẳng với nền tảng qua Cổng Nhà bán. Sàn TMĐT vẫn đi qua chương trình affiliate của sàn.
- Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80), có một Chương trình thuộc kênh "Mạng trực tiếp của nền tảng" (FR-85). Trụ cột này dùng lại khung Lĩnh vực động ở §5.16, không có khung song song.
- Sale là Thành viên đăng ký thêm Hồ sơ Sale. Sale lấy Link sale hoặc Mã sale, bán hàng, xem đơn của mình, và nhận Hoa hồng sale theo Kỳ chi trả hiện có (FR-28).
- Sản phẩm của Nhà bán trực tiếp cũng hiện trong app cho Thành viên. Thành viên tự mua qua Link hoàn tiền thì Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT.
- Có bốn cách ghi nhận đơn, mỗi cách là một loại Bộ kết nối (FR-86): Postback S2S làm nền; plugin nền tảng web; Mã nhúng JavaScript cho web nhỏ; xác nhận trong Cổng Nhà bán hoặc tải file làm dự phòng. Kiểm tra tích hợp xác nhận tích hợp chạy đúng trước khi mở.
- Nền tảng thu tiền Nhà bán theo hai hình thức chạy song song: Tài khoản trả trước, và Hợp đồng đối soát tháng có Hạn mức công nợ. Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm `[ASSUMPTION]`.
- **Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp** cho đơn đó.
- Phí và thuế lấy từ Chính sách phí và Chính sách thuế (§5.8).
- PRD nêu năng lực. Bộ trường postback, cách xác thực, cách lưu `click_id` theo từng nền tảng web nằm ở addendum §K.

Phục vụ UJ-9, UJ-10.

**Yêu cầu chức năng:**

#### FR-97: Đăng ký và sàng lọc Nhà bán trực tiếp

Chủ Nhà bán đăng ký trên Cổng Nhà bán và khai: tên doanh nghiệp hoặc hộ kinh doanh, mã số thuế, giấy đăng ký kinh doanh, địa chỉ website riêng, nền tảng web đang dùng, Lĩnh vực và Ngành hàng, giấy chứng nhận của Sản phẩm đặc biệt nếu có, tài khoản ngân hàng đứng tên Nhà bán để nhận hoàn Số dư trả trước, và hình thức thu tiền (Tài khoản trả trước hoặc Hợp đồng đối soát). Quản lý Nhà bán trực tiếp sàng lọc. Khi đạt, hệ thống tạo một Nhà bán (FR-80) và một Chương trình thuộc kênh "Mạng trực tiếp của nền tảng" (FR-85), rồi đưa qua quy trình mở ở FR-88.

**Hệ quả (kiểm thử được):**
- Chỉ nhận Nhà bán có website riêng. Hệ thống xác minh quyền quản lý tên miền, ví dụ bằng tệp xác minh hoặc bản ghi DNS `[ASSUMPTION]`. Địa chỉ trên Sàn TMĐT không đăng ký làm website được.
- Sàng lọc theo Điều 25.1.b Luật 122/2025 [M-82]: từ chối hàng cấm kinh doanh, hàng đa cấp không có giấy chứng nhận, hàng đã bị công khai vi phạm trên Hệ thống quản lý TMĐT, và khi cơ quan có thẩm quyền yêu cầu. Danh sách chặn ở FR-64 và Hồ sơ pháp lý của Lĩnh vực, Ngành hàng (FR-84) cũng áp.
- Mỗi lần sàng lọc lưu người sàng lọc, căn cứ, kết quả và ngày. Hệ thống nhắc sàng lọc lại mỗi 12 tháng `[ASSUMPTION]`, và ngay khi có Yêu cầu gỡ liên quan (FR-65).
- Nhà bán trực tiếp chỉ sang *Đang mở* khi: đã đạt sàng lọc; có hình thức thu tiền đang hiệu lực (Tài khoản trả trước có số dư, hoặc Hợp đồng đối soát đã ký); đã đạt Kiểm tra tích hợp (FR-107); và Owner duyệt (FR-88).
- Hồ sơ đăng ký trùng mã số thuế hoặc tên miền với một Nhà bán đã có thì bị chặn và chuyển cho Quản lý Nhà bán trực tiếp.
- Nhà bán không đạt sàng lọc nhận lý do. Nhà bán đã mở mà sau đó vi phạm thì Chương trình chuyển sang *Tạm dừng* và chịu các hệ quả ở FR-92.

#### FR-98: Cổng Nhà bán

Cổng Nhà bán là ứng dụng web cho người dùng của Nhà bán trực tiếp (§4.4). Cổng có: hồ sơ và giấy tờ; Tài khoản Cổng Nhà bán; tích hợp và Kiểm tra tích hợp; Chiến dịch; Sale tham gia và Mã sale; danh sách đơn; Tài khoản trả trước hoặc Hợp đồng đối soát; hóa đơn; báo cáo.

**Hệ quả (kiểm thử được):**
- Tài khoản Cổng Nhà bán tách khỏi tài khoản Thành viên và Tài khoản quản trị, kể cả khi cùng một người. Đăng nhập Cổng Nhà bán bắt buộc xác thực hai lớp `[ASSUMPTION]`.
- Mỗi Tài khoản Cổng Nhà bán thuộc đúng một Nhà bán trực tiếp, và là Chủ Nhà bán hoặc Kế toán Nhà bán (§4.4). Mỗi Nhà bán trực tiếp luôn có ít nhất một Chủ Nhà bán.
- Người dùng chỉ thấy dữ liệu của Nhà bán trực tiếp của mình (NFR-18).
- Danh sách đơn hiện: mã đơn của Nhà bán, Thời điểm đặt đơn, Giá trị thuần, Trạng thái đơn, ngày khóa, Tổng Nhà bán trả, và tên hiển thị của Sale hoặc ghi "người mua qua app hoàn tiền". Cổng không hiện dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng.
- Cổng hiện Số dư trả trước (tạm giữ và còn dùng được) hoặc dư nợ so với Hạn mức công nợ, và cảnh báo khi Chiến dịch sắp tự dừng (FR-109, FR-110).
- Khóa postback (token, khóa HMAC) chỉ hiện một lần khi tạo. Chủ Nhà bán xoay được khóa; khóa cũ còn hiệu lực 24 giờ để chuyển đổi `[ASSUMPTION]`.
- Mọi thao tác đổi Chiến dịch, tích hợp, trạng thái đơn và tiền được ghi Nhật ký kiểm toán, kèm Tài khoản Cổng Nhà bán đã thực hiện (FR-75).

#### FR-99: Chiến dịch

Chủ Nhà bán tạo Chiến dịch trong Chương trình của mình. Mỗi Chiến dịch khai:
- Sản phẩm hoặc Ngành hàng tham gia, hoặc cả website;
- quy tắc hoa hồng chọn từ Thư viện mẫu hoa hồng (FR-87), ví dụ % Giá trị thuần theo Ngành hàng, hoặc số tiền cố định mỗi đơn;
- cookie window: mặc định 30 ngày, tối đa 90 ngày [M-70][M-74];
- thời hạn trả hàng của Nhà bán, dùng để tính Thời hạn khóa đơn (FR-108), và cờ tự duyệt khi hết hạn, mặc định bật;
- Kỳ hiệu lực;
- Sale được tham gia: mọi Sale, theo Hạng sale, hoặc chỉ Sale được Nhà bán duyệt;
- giới hạn nguồn traffic, ví dụ cấm brand bidding hay cấm trang coupon (mẫu M13).

Chiến dịch có các trạng thái *Nháp*, *Đang chạy*, *Tạm dừng do thanh toán*, *Nhà bán tạm dừng*, *Nền tảng tạm dừng* và *Đã kết thúc*.

**Hệ quả (kiểm thử được):**
- Chiến dịch chỉ *Đang chạy* khi Chương trình *Đang mở* (FR-88) và hình thức thu tiền đủ điều kiện (FR-109, FR-110).
- Hệ thống tự chuyển Chiến dịch sang *Tạm dừng do thanh toán* khi Số dư trả trước còn dùng được bằng 0 (FR-109), khi dư nợ vượt Hạn mức công nợ, hoặc khi có hóa đơn quá hạn (FR-110). Hệ thống tự chuyển lại *Đang chạy* khi điều kiện đã được khắc phục, không cần Owner duyệt.
- Khi Chiến dịch không *Đang chạy*, Link sale vẫn đưa người mua tới trang của Nhà bán, nhưng lượt click mới không được tính Hoa hồng gốc. Đơn từ lượt click trước lúc dừng vẫn được ghi nhận và tính tiền trong cookie window `[ASSUMPTION]`. Sale nhận thông báo.
- Đổi quy tắc hoa hồng áp theo Thời điểm đặt đơn, không áp ngược. Giảm hoa hồng phải báo cho Sale đang tham gia ít nhất 7 ngày trước khi có hiệu lực `[ASSUMPTION]`; tăng hoa hồng có hiệu lực ngay.
- Cookie window lớn hơn 90 ngày không lưu được.
- Quản lý Nhà bán trực tiếp chuyển được Chiến dịch sang *Nền tảng tạm dừng* khi có vi phạm hoặc Yêu cầu gỡ (FR-65, FR-115).
- Hoàn tiền dự kiến của Thành viên và "Bạn nhận X" của Sale tính từ quy tắc hoa hồng của Chiến dịch đang chạy (FR-7, FR-95).

#### FR-100: Hồ sơ Sale và đăng ký làm Sale

Thành viên bấm "Đăng ký làm Sale" và khai Hồ sơ Sale:
- họ tên, số điện thoại và email, lấy từ tài khoản Thành viên;
- loại Sale: cá nhân, hộ kinh doanh hoặc doanh nghiệp. Hộ kinh doanh và doanh nghiệp khai thêm tên và mã số thuế;
- kênh bán hàng: loại kênh (mạng xã hội, website, nhóm chat, email, coupon…) và địa chỉ;
- Tài khoản nhận tiền của Sale: mặc định dùng lại Tài khoản nhận tiền của Thành viên. Sale hộ kinh doanh và Sale doanh nghiệp khai tài khoản đứng tên tổ chức;
- đồng ý Điều khoản Sale, và mục đích xử lý dữ liệu riêng cho Sale.

**Hệ quả (kiểm thử được):**
- Sale dùng chung tài khoản và đăng nhập với Thành viên `[ASSUMPTION]`. Một Thành viên có tối đa một Hồ sơ Sale.
- Hồ sơ Sale được duyệt tự động khi không có dấu hiệu chống gian lận (FR-70, FR-116). Có cờ thì Quản lý Nhà bán trực tiếp duyệt tay `[ASSUMPTION]`. Chiến dịch chọn "chỉ Sale được Nhà bán duyệt" thì Chủ Nhà bán duyệt thêm cho Chiến dịch đó (FR-99).
- Đổi Tài khoản nhận tiền của Sale theo cùng quy tắc của FR-3: OTP, chưa chi tới tài khoản mới khi đổi trong 48 giờ trước thời điểm chốt, thông báo bảo mật.
- Điều khoản Sale có tối thiểu:
  - Sale là người chuyển tải sản phẩm quảng cáo và phải thông báo việc quảng cáo (Điều 15a Luật Quảng cáo) [M-102];
  - Sale cung cấp thông tin để xác thực, từ chối nội dung vi phạm, và gỡ link khi được yêu cầu (Điều 26 Luật 122/2025) [M-83];
  - cấm cookie stuffing, chèn click, đơn ảo, và tự mua để lấy hoa hồng;
  - tuân thủ giới hạn nguồn traffic của từng Chiến dịch;
  - Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp (FR-113).
- **Chưa làm eKYC Sale**, theo quyết định của anh ngày 2026-11-26; anh chấp nhận rủi ro (R-25). Hồ sơ Sale có sẵn trường trạng thái eKYC, và Công tắc "eKYC Sale" (FR-91) mặc định tắt. Khi công tắc bật, Sale chưa xác thực không lấy được Link sale hay Mã sale mới. Việc tích hợp nhà cung cấp eKYC làm khi bật (§9.2).
- Thay cho quy tắc "một eKYC một tài khoản", Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với Sale khác bị gắn cờ chặn chi (FR-70).
- Quản lý Nhà bán trực tiếp gán Hạng sale. Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp khóa được Sale. Sale bị khóa không lấy được link mới, Link sale cũ ngừng được tính Hoa hồng gốc, và việc chi đi theo FR-72.
- Hồ sơ Sale là dữ liệu cá nhân. Tài khoản nhận tiền của Sale là dữ liệu nhạy cảm, theo hướng thận trọng (§7, NFR-5).

#### FR-101: Cổng Sale, Link sale và Mã sale

Trong Cổng Sale, Sale xem danh sách Sản phẩm của các Chiến dịch *Đang chạy* mà mình được tham gia, kèm "Bạn nhận X" (FR-95), lọc theo Lĩnh vực, Ngành hàng và Nhà bán. Sale lấy Link sale cho một Sản phẩm hoặc một trang của Nhà bán trực tiếp, hoặc nhận Mã sale do Nhà bán gán.

**Hệ quả (kiểm thử được):**
- Mỗi Link sale mang Sub_id loại Sale và trỏ tới Điểm nhận click (FR-102). Sub_id không chứa dữ liệu cá nhân.
- Sale xem được: lượt click; Đơn ghi nhận của mình, gồm mã đơn che một phần, Giá trị thuần, Trạng thái đơn, ngày khóa và lý do khi bị hủy; Hoa hồng sale theo trạng thái; ngày dự kiến được chi (FR-113). Sale không thấy dữ liệu cá nhân người mua.
- Sale chỉ thấy Sản phẩm của Chương trình sàn khi cờ "Cho Sale lấy link" của Chương trình đó bật (FR-85). Link sale của Chương trình sàn sinh qua Bộ kết nối của Chương trình, mang Sub_id loại Sale.
- Mỗi Mã sale gắn đúng một Sale và một Chiến dịch. Gỡ Mã sale khỏi Sale thì đơn dùng mã đó sau thời điểm gỡ không quy về Sale đó nữa.
- Sale bị khóa, hoặc chưa eKYC khi Công tắc eKYC Sale đang bật, không lấy được Link sale mới (FR-100).
- Cổng Sale là một khu vực của web cho Thành viên (§8) `[ASSUMPTION]`.

#### FR-102: Điểm nhận click, `click_id` và attribution

Mọi Link sale và mọi Link hoàn tiền tới Nhà bán trực tiếp đi qua Điểm nhận click. Điểm nhận click ghi lượt click, cấp `click_id`, rồi chuyển hướng 302 tới trang đích của Nhà bán trực tiếp, với `click_id` trong một tham số URL có tên riêng của nền tảng.

**Hệ quả (kiểm thử được):**
- Mỗi lượt click có một `click_id` duy nhất. Từ `click_id`, hệ thống truy ra Sub_id (Sale, Thành viên, Bài đăng hoặc khách), Chiến dịch, Sản phẩm và thời điểm click.
- Bộ kết nối của Nhà bán lưu `click_id` bằng cookie first-party trên tên miền của Nhà bán, do máy chủ đặt (HttpOnly, Secure), rồi ghi `click_id` vào thuộc tính của đơn khi đặt hàng. Mỗi Bộ kết nối có cách dự phòng khi không đọc được cookie (addendum §K) [M-53][M-56].
- Cookie window theo Chiến dịch: mặc định 30 ngày, trần 90 ngày. Đơn có Thời điểm đặt đơn quá cookie window kể từ lượt click thì được ghi nhận nhưng không tính Hoa hồng gốc.
- **Giữa các Sale, và giữa Sale với Link hoàn tiền, trong Mạng trực tiếp:** last click. Đơn được quy cho `click_id` mà Nhà bán gửi trong postback, tức lượt click cuối trên trình duyệt người mua [M-72].
- Đơn có Mã sale của một Sale và `click_id` của người khác thì quy về Sale của Mã sale `[ASSUMPTION]`.
- **Khử trùng lặp giữa các mạng:** Nhà bán gửi kênh last click trong trường `channel` [M-57]. `channel` là một mạng khác thì đơn được ghi nhận, nhưng không tính Hoa hồng gốc và Phí trên đơn. Thiếu `channel` thì đơn được tính cho Mạng trực tiếp, trừ khi hợp đồng của Nhà bán khai khác `[ASSUMPTION]`.
- Điểm nhận click không phụ thuộc luồng lõi: vẫn chuyển hướng được khi các phần khác của hệ thống đang lỗi (NFR-16).
- Mã nhúng JavaScript (FR-105) không bảo đảm cookie window 30 ngày trên Safari, vì ITP giới hạn cookie do script đặt [M-53].

#### FR-103: Ghi nhận đơn qua Postback S2S

Postback S2S là cách ghi nhận đơn nền của Mạng trực tiếp. Máy chủ của Nhà bán trực tiếp, hoặc plugin, gửi postback tới điểm nhận postback của nền tảng khi đơn được tạo, và khi trạng thái hoặc giá trị đơn thay đổi. Postback mang tối thiểu: mã Nhà bán, mã Chiến dịch, `click_id` hoặc Mã sale, mã đơn, Giá trị thuần, tiền tệ, `channel`, trạng thái, thời điểm phát sinh, thời điểm gửi, và cờ thử nghiệm. Bộ trường đầy đủ ở addendum §K [M-56][M-58].

**Hệ quả (kiểm thử được):**
- **Xác thực.** Token bí mật theo Nhà bán trực tiếp là bắt buộc. Postback thiếu hoặc sai token bị từ chối và ghi log [M-64][M-68]. Chữ ký HMAC là khuyến nghị: khi Nhà bán bật HMAC, postback sai chữ ký hoặc có thời điểm gửi lệch quá ngưỡng bị từ chối (NFR-17). Danh sách IP cho phép là tùy chọn, mặc định tắt [M-65].
- **Chống trùng.** Khóa là (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21. Gửi lại cùng postback không tạo Đơn ghi nhận mới và không đổi số dư (NFR-4, NFR-17).
- **Cập nhật trạng thái.** Trước Thời hạn khóa đơn, postback chuyển đơn sang Đã hủy (hủy, hoàn tiền toàn phần) hoặc sửa Giá trị thuần (hoàn tiền một phần). Hệ thống tính lại theo FR-95 và FR-108. Sau khi khóa, postback đổi trạng thái hoặc giá trị bị từ chối kèm lý do "đơn đã khóa", và Nhà bán được hướng tới Giao dịch bù trừ.
- Postback có cờ thử nghiệm chỉ dùng cho Kiểm tra tích hợp (FR-107). Postback này không tạo Đơn ghi nhận và không sinh Bút toán.
- Đơn có `click_id` không tồn tại, hết hạn, hoặc thuộc Nhà bán khác thì vào danh sách Đơn chưa quy được (FR-21).
- Có API gửi lô đơn, xác thực bằng khóa API, để Nhà bán gửi lại đơn bị sót `[ASSUMPTION]`.
- Mọi postback được lưu nguyên bản cùng kết quả xử lý. Nhà bán xem được trong Cổng Nhà bán; hệ thống phát lại được khi cần (NFR-17).

#### FR-104: Plugin và ứng dụng nền tảng web

Nền tảng cung cấp plugin hoặc ứng dụng cho nền tảng web của Nhà bán trực tiếp. Mỗi plugin là một Bộ kết nối Mạng trực tiếp (FR-86). Plugin làm ba việc: lưu `click_id` khi người mua tới (FR-102); ghi `click_id` vào thuộc tính đơn; gửi đơn và các thay đổi trạng thái về nền tảng bằng postback (FR-103). Plugin cũng đồng bộ danh sách Sản phẩm khi nền tảng web cho phép (FR-114).

Thứ tự làm, theo research K5 [M-50][M-51]:
1. Đợt 1: WooCommerce và Haravan.
2. Đợt 2: Sapo.
3. Đợt 3: Shopify.

Nhanh.vn và KiotViet không có plugin. Nhà bán trên hai nền tảng này dùng Postback S2S hoặc tải file (FR-103, FR-106) [M-44][M-46].

**Hệ quả (kiểm thử được):**
- Mỗi plugin có bộ kiểm thử hợp đồng (FR-86), và chỉ phát hành khi đạt Kiểm tra tích hợp trên một cửa hàng thử của nền tảng đó (§9.3 ĐK-15).
- Plugin xác minh chữ ký webhook khi nền tảng web có ký. Với nền tảng không ký webhook, plugin đối chiếu lại đơn qua API đơn trước khi gửi postback [M-23][M-30].
- Plugin phản hồi webhook trong thời hạn của nền tảng, để nền tảng không xóa đăng ký webhook [M-23].
- Plugin bị gỡ hoặc mất quyền truy cập thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo. Chương trình chạy bằng cách dự phòng (FR-106) cho tới khi tích hợp lại.
- Chương trình đã từng có đơn, nay có lượt click mà không nhận postback nào trong 7 ngày `[ASSUMPTION]`, thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo "tích hợp có thể đã hỏng".
- Phiên bản plugin mới phải đạt Kiểm tra tích hợp trên cửa hàng thử trước khi phát hành.

#### FR-105: Mã nhúng JavaScript

Web nhỏ không dùng nền tảng có plugin, và không tự làm được postback, thì gắn Mã nhúng JavaScript của nền tảng vào trang đích và trang cảm ơn. Mã nhúng là một Bộ kết nối Mạng trực tiếp (FR-86).

**Hệ quả (kiểm thử được):**
- Mã nhúng đọc `click_id` từ URL, lưu lại, và gửi đơn từ trang cảm ơn kèm mã đơn, Giá trị thuần và `click_id`.
- Đơn từ Mã nhúng mang nhãn nguồn "mã nhúng". Mã nhúng không gửi được thay đổi trạng thái, nên đơn chỉ hủy hoặc sửa được qua Cổng Nhà bán hoặc tải file (FR-106).
- Cổng Nhà bán ghi rõ giới hạn: trên Safari, cookie do script đặt chỉ giữ tối đa 7 ngày, nên Mã nhúng không bảo đảm cookie window của Chiến dịch [M-53].
- Đơn từ Mã nhúng vẫn được chống trùng theo mã đơn (FR-103), và vẫn đi qua quy tắc gian lận (FR-116).
- Mã nhúng có công tắc riêng (FR-91).

#### FR-106: Xác nhận đơn trong Cổng Nhà bán và tải file

Đây là cách ghi nhận dự phòng, dùng được cùng mọi cách khác. Trong Cổng Nhà bán, Chủ Nhà bán hoặc Kế toán Nhà bán:
- xác nhận Đã duyệt sớm, hủy, hoặc sửa Giá trị thuần của đơn trước khi khóa;
- nhập đơn bị sót, kèm `click_id` hoặc Mã sale;
- tải file CSV hoặc Excel theo mẫu, để tạo đơn hoặc cập nhật trạng thái hàng loạt.

**Hệ quả (kiểm thử được):**
- Nhập tay hoặc tải file vẫn chống trùng theo (Nhà bán, mã đơn của Nhà bán, mã dòng) (FR-21). Tải lại cùng file không tạo đơn trùng.
- Hệ thống báo dòng lỗi của file và không áp phần lỗi.
- Đơn nhập tay hoặc từ file phải có `click_id` hoặc Mã sale hợp lệ, và lượt click phải nằm trong cookie window (FR-102). Không có thì đơn không được quy cho Sale hay Thành viên nào.
- Xác nhận Đã duyệt sớm làm đơn bị khóa ngay (FR-108).
- Hủy hoặc giảm giá trị đơn phải chọn lý do: hủy, trả hàng, gian lận, hoặc khác. Sale thấy lý do trên đơn (FR-101).
- Đơn tạo bằng nhập tay hoặc từ file mang nhãn nguồn. Nhãn hiện khi Kế toán xác minh Yêu cầu chi trả của Sale (FR-29).
- Tỉ lệ đơn bị hủy của mỗi Nhà bán trực tiếp được theo dõi. Vượt ngưỡng (mặc định 30% trong 30 ngày, từ 20 đơn `[ASSUMPTION]`) thì Quản lý Nhà bán trực tiếp nhận cảnh báo để rà tranh chấp.
- Sale gửi được Khiếu nại "đơn bị hủy sai" cho đơn bị Nhà bán hủy (FR-66). Quản lý Nhà bán trực tiếp xử lý tranh chấp với Nhà bán.

#### FR-107: Kiểm tra tích hợp

Trong Cổng Nhà bán, Chủ Nhà bán chạy Kiểm tra tích hợp cho cách ghi nhận đang dùng. Công cụ chạy lần lượt:
1. lượt click thử qua Điểm nhận click, kiểm `click_id` tới được trang đích;
2. `click_id` được lưu lại bằng cookie hoặc thuộc tính đơn, theo Bộ kết nối;
3. đơn thử: postback có cờ thử nghiệm tới, xác thực đạt, đủ trường bắt buộc, `click_id` khớp lượt click thử;
4. gửi lại cùng đơn thử không tạo đơn trùng;
5. hủy hoặc hoàn tiền đơn thử, và trạng thái mới tới được nền tảng;
6. trường `channel` có mặt và đúng giá trị.

**Hệ quả (kiểm thử được):**
- Mỗi bước báo đạt hoặc không đạt, kèm lý do và gợi ý sửa. Bước không áp cho một cách ghi nhận thì ghi "không áp dụng", ví dụ bước 5 với Mã nhúng.
- Chương trình của Nhà bán trực tiếp chỉ sang *Đang mở* khi lần Kiểm tra tích hợp gần nhất đạt mọi bước áp dụng (FR-88, FR-97).
- Đơn thử không tạo Đơn ghi nhận, không sinh Bút toán, không tạm giữ Số dư trả trước.
- Kết quả được lưu theo ngày, Bộ kết nối và phiên bản plugin. Kiểm tra tích hợp được chạy lại khi Nhà bán đổi cách ghi nhận, khi plugin có phiên bản mới, và định kỳ mỗi tháng `[ASSUMPTION]`.
- Quản lý Nhà bán trực tiếp xem được kết quả của mọi Nhà bán trực tiếp để hỗ trợ.

#### FR-108: Thời hạn khóa đơn và duyệt đơn

Mỗi Đơn ghi nhận của Mạng trực tiếp có Thời hạn khóa đơn, tính từ Thời điểm đặt đơn. Mặc định bằng thời hạn trả hàng khai trong Chiến dịch cộng 7 ngày, tối đa 90 ngày [M-59][M-60].

**Hệ quả (kiểm thử được):**
- Trước khi khóa, Nhà bán trực tiếp hủy, sửa Giá trị thuần, hoặc xác nhận Đã duyệt sớm (FR-103, FR-106). Mỗi lần sửa, các con số của FR-95 được tính lại, và Bút toán đi theo FR-24.
- Khi hết Thời hạn khóa đơn mà đơn chưa bị hủy:
  - cờ tự duyệt bật (mặc định): đơn tự sang Đã duyệt và bị khóa [M-60];
  - cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn "quá hạn duyệt". Chủ Nhà bán nhận nhắc mỗi ngày, Quản lý Nhà bán trực tiếp nhận cảnh báo. Quá 14 ngày sau hạn `[ASSUMPTION]` mà Nhà bán chưa xử lý thì Chiến dịch chuyển sang *Nền tảng tạm dừng*.
- Thời hạn khóa đơn tính ra lớn hơn 90 ngày thì lấy 90 ngày.
- Thời hạn khóa đơn của một đơn được chốt lúc tạo đơn. Đổi thời hạn trả hàng của Chiến dịch chỉ áp cho đơn mới.
- Đơn Đã duyệt là đơn đã khóa. Sau khi khóa, mọi điều chỉnh đi qua Giao dịch bù trừ [M-58]. Chủ Nhà bán đề xuất kèm lý do và bằng chứng; Quản lý Nhà bán trực tiếp rà rồi chuyển đề xuất; việc duyệt theo ma trận Quyền bổ sung ở §4.2.
- Giao dịch bù trừ được duyệt thì:
  - số Nhà bán phải trả giảm hoặc tăng tương ứng: hoàn vào Số dư trả trước, hoặc ghi vào hóa đơn kế tiếp;
  - Phí trên đơn chỉ được hoàn khi quy tắc có cờ "hoàn được" (FR-95);
  - Hoa hồng sale hoặc Hoàn tiền đơn đã ghi chỉ bị điều chỉnh khi Điều khoản Sale cho phép, bằng Bút toán Điều chỉnh có duyệt (FR-26) `[ASSUMPTION]`.
- Sale thấy ngày khóa của từng đơn trong Cổng Sale (FR-101).

#### FR-109: Tài khoản trả trước

Nhà bán trực tiếp chọn Tài khoản trả trước thì trả trước cho dịch vụ của nền tảng. Đây là phí dịch vụ trả trước cho chính nền tảng, không phải ví [M-11].
- **Nạp tiền:** chuyển khoản hoặc quét VietQR, có Mã nạp trong nội dung. Hệ thống khớp tự động khoản nạp theo Mã nạp khi nhập sao kê của tài khoản nhận tiền nạp.
- **Hóa đơn:** mỗi lần nạp có một hóa đơn (FR-111).
- **Dùng tiền:** khi có đơn, hệ thống tạm giữ Tổng Nhà bán trả tạm tính. Khi đơn Đã duyệt thì trừ. Khi đơn bị hủy thì hoàn phần tạm giữ về phần còn dùng được.
- **Không rút, không chuyển:** Nhà bán không rút được Số dư trả trước, và không chuyển được cho bên khác. Số dư chỉ được hoàn khi chấm dứt hợp đồng.

**Hệ quả (kiểm thử được):**
- Khoản nạp khớp đúng Mã nạp được cộng vào Số dư trả trước, sau khi trừ Phí nạp tiền nếu có (FR-94). Khoản nạp sai hoặc thiếu Mã nạp vào hàng đợi của Kế toán công nợ. Khớp tay cần một tài khoản khác xác nhận (§4.2).
- Nhập lại cùng sao kê không cộng tiền hai lần.
- Tạm giữ, trừ và hoàn đều là bút toán ở Sổ cái Chủ hệ thống, có khóa idempotent theo đơn (NFR-4).
- Đơn Đã duyệt được trừ đủ thì đạt Điều kiện khả dụng (FR-25). Bút toán Hoa hồng sale hoặc Bút toán của Thành viên chuyển khả dụng.
- Phần còn dùng được không đủ để tạm giữ cho một đơn mới thì đơn vẫn được ghi nhận. Phần thiếu ghi vào Phải thu Nhà bán trực tiếp, và Chiến dịch chuyển *Tạm dừng do thanh toán* (FR-99). Hoa hồng sale của đơn đó ở *Chờ nhãn hàng thanh toán* tới khi Nhà bán nạp đủ (FR-113).
- Phần còn dùng được xuống dưới ngưỡng cảnh báo thì Chủ Nhà bán và Kế toán Nhà bán nhận cảnh báo. Ngưỡng mặc định bằng tổng Tổng Nhà bán trả của 7 ngày gần nhất `[ASSUMPTION]`.
- **Hoàn số dư khi chấm dứt hợp đồng.** Kế toán công nợ đề xuất, Owner duyệt. Số hoàn = Số dư trả trước − phần tạm giữ của đơn chưa khóa − Phải thu Nhà bán trực tiếp. Hệ thống chỉ cho đề xuất sau khi đơn cuối cùng đã khóa. Tiền hoàn chuyển tới tài khoản ngân hàng đứng tên Nhà bán đã khai lúc đăng ký (FR-97).
- **Công tắc Tài khoản trả trước** (FR-91) tắt được riêng hình thức này, ví dụ khi ý kiến pháp lý về NĐ 52/2024 bất lợi (§9.3 ĐK-12, R-26). Khi tắt: không nhận khoản nạp mới; Nhà bán trực tiếp đang dùng được chuyển sang Hợp đồng đối soát, với Hạn mức công nợ do Owner duyệt; Số dư trả trước còn lại được dùng tiếp cho đơn tới khi hết, hoặc được hoàn theo quy trình trên `[ASSUMPTION]`.
- Cổng Nhà bán gọi đây là "Tài khoản trả trước" và "nạp tiền", không dùng từ "ví" (NFR-9).

#### FR-110: Hợp đồng đối soát và Hạn mức công nợ

Nhà bán trực tiếp chọn Hợp đồng đối soát thì trả sau theo tháng [M-12]. Mỗi Hợp đồng đối soát có Hạn mức công nợ, hạn thanh toán hóa đơn (mặc định 15 ngày kể từ ngày lập `[ASSUMPTION]`), và cơ sở của Phí dịch vụ (FR-94).

**Hệ quả (kiểm thử được):**
- Đầu mỗi tháng, hệ thống lập hóa đơn đối soát cho các đơn bị khóa trong tháng trước, cộng Phí định kỳ, Phí tối thiểu tháng và Giao dịch bù trừ đã duyệt (FR-111).
- Dư nợ = hóa đơn chưa thanh toán + Tổng Nhà bán trả tạm tính của đơn chưa lập hóa đơn. Dư nợ vượt Hạn mức công nợ thì Chiến dịch tự chuyển *Tạm dừng do thanh toán*; dư nợ về dưới hạn mức thì Chiến dịch tự chạy lại (FR-99).
- Có hóa đơn quá hạn thì Chiến dịch tự dừng, Phí trả chậm áp theo Chính sách phí nếu có, và Chủ Nhà bán cùng Kế toán công nợ nhận nhắc.
- Thanh toán của một hóa đơn được ghi nhận thì mọi đơn trong hóa đơn đó đạt Điều kiện khả dụng (FR-25). Thanh toán thiếu thì phân bổ cho đơn cũ trước `[ASSUMPTION]`. Đơn chưa được phân bổ giữ *Chờ nhãn hàng thanh toán* (FR-113).
- Hạn mức công nợ là thay đổi cấu hình tài chính: Kế toán công nợ đề xuất, Owner duyệt (§4.2).
- Hóa đơn quá hạn 90 ngày `[ASSUMPTION]` vào hàng đợi xử lý nợ. Owner chọn tiếp tục đòi, hoặc ghi Tổn thất. Với Hoa hồng sale đang chờ của các đơn đó, Owner chọn Chủ hệ thống tự chi (ghi Tổn thất) hoặc hủy theo Điều khoản Sale. Sale nhận thông báo (R-27).

#### FR-111: Hóa đơn và ghi nhận thanh toán của Nhà bán trực tiếp

Hệ thống lập hóa đơn cho Nhà bán trực tiếp: một hóa đơn cho mỗi lần nạp Tài khoản trả trước, và một hóa đơn đối soát mỗi tháng cho Hợp đồng đối soát. Hóa đơn điện tử xuất qua nhà cung cấp hóa đơn điện tử (§4.3).

**Hệ quả (kiểm thử được):**
- Hóa đơn lần nạp ghi số tiền nạp, và Phí nạp tiền nếu có. Mỗi tháng, Nhà bán dùng Tài khoản trả trước nhận thêm bảng kê sử dụng: đơn đã trừ, Phí đã thu, Số dư trả trước đầu và cuối tháng [M-11].
- Hóa đơn đối soát liệt kê từng đơn: mã đơn, Thời điểm đặt đơn, Giá trị thuần, Hoa hồng gốc, từng Phí và Tổng Nhà bán trả; cùng Phí không gắn đơn và Giao dịch bù trừ.
- Hóa đơn mặc định xuất trên tổng số tiền Nhà bán trả, gồm Hoa hồng gốc và Phí `[ASSUMPTION]`, cho tới khi có trả lời về cách xuất (§9.3 ĐK-13, §13 Q31).
- Thanh toán hóa đơn đối soát được khớp tự động theo mã hóa đơn trong nội dung chuyển khoản, khi nhập sao kê. Khoản không khớp vào hàng đợi của Kế toán công nợ, như FR-109.
- Hóa đơn đã xuất không sửa được. Điều chỉnh đi qua hóa đơn điều chỉnh, hoặc qua Giao dịch bù trừ ở hóa đơn kế tiếp.
- Cổng Nhà bán tải được mọi hóa đơn và bảng kê.

#### FR-112: Quy đơn và ghi tiền cho đơn của Mạng trực tiếp

Khi một đơn của Mạng trực tiếp được ghi nhận, hệ thống quy đơn theo Sub_id lấy từ `click_id` hoặc Mã sale (FR-102), rồi tính các con số theo FR-95.

**Hệ quả (kiểm thử được):**
- **Sub_id loại Sale:** hệ thống sinh Bút toán Hoa hồng sale ở trạng thái chờ duyệt trong Sổ hoa hồng sale của Sale đó (FR-113). Không có Bút toán nào cho Thành viên.
- **Sub_id loại Thành viên**, tức người mua tự mua qua app hoàn tiền, không có Sale: Hoa hồng gốc là Hoa hồng thực tế của đơn và về Chủ hệ thống. Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT: Bút toán Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại theo FR-24, FR-32, FR-39.
- **Sub_id loại Bài đăng hoặc khách:** Hoa hồng gốc ghi doanh thu cho Chủ hệ thống, như FR-21.
- Mọi trường hợp đều tính Phí phía Nhà bán, và Nhà bán trực tiếp trả Tổng Nhà bán trả.
- Đơn của Mạng trực tiếp dùng chung Trạng thái đơn (FR-22). Đơn sang Đã duyệt khi bị khóa (FR-108). Bút toán khả dụng khi Chủ hệ thống đã nhận tiền của Nhà bán cho đơn đó (FR-25, FR-109, FR-110).
- Đơn bị hủy trước khi khóa thì mọi Bút toán của đơn bị đảo (FR-24), và phần tạm giữ ở Tài khoản trả trước được hoàn (FR-109).
- Đơn có `channel` là mạng khác, hoặc ngoài cookie window, thì vẫn được ghi nhận, nhưng Hoa hồng gốc bằng 0 và không có Bút toán (FR-102).

#### FR-113: Hoa hồng sale và chi trả cho Sale

Mỗi Sale có một Sổ hoa hồng sale. Bút toán Hoa hồng sale có các trạng thái hiển thị:
- *chờ duyệt*: đơn chưa khóa;
- *Chờ nhãn hàng thanh toán*: đơn Đã duyệt, nhưng Chủ hệ thống chưa nhận tiền của Nhà bán trực tiếp cho đơn đó;
- *đã khả dụng*: chờ Kỳ chi trả;
- *đã chi ở Kỳ chi trả [tháng]*;
- *bị hủy*, kèm lý do.

**Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó** [M-16].

**Hệ quả (kiểm thử được):**
- Sổ hoa hồng sale dùng đúng các quy tắc của Sổ hoàn tiền ở §5.7: Bút toán bất biến, Bút toán đảo, Số dư khả dụng có thể âm sau thu hồi, Khóa chi, Kỳ chi trả, Yêu cầu chi trả, Lô chi trả, kiểm tên chủ tài khoản, đối chiếu sao kê (FR-24 đến FR-30, FR-90).
- Yêu cầu chi trả của Sổ hoa hồng sale được tạo ở thời điểm chốt của Kỳ chi trả chung, khi Số dư khả dụng từ ngưỡng chi trả của Sale trở lên (mặc định 200.000đ, FR-94). Yêu cầu chi tới Tài khoản nhận tiền của Hồ sơ Sale.
- Yêu cầu chi trả của Sale áp Chính sách thuế theo loại Sale (FR-89, FR-96), và Phí chi trả phía Sale nếu có (FR-94).
- Bút toán ở *Chờ nhãn hàng thanh toán* không vào Kỳ chi trả nào. Cổng Sale ghi rõ lý do, nhưng không hiện công nợ cụ thể của Nhà bán `[ASSUMPTION]`.
- Khi Nhà bán nạp đủ tiền hoặc thanh toán hóa đơn, các Bút toán liên quan chuyển khả dụng ngay, và đi vào Kỳ chi trả kế tiếp có thời điểm chốt sau đó.
- Sale nhận thông báo khi có đơn mới, khi đơn bị hủy hoặc sửa, khi Hoa hồng sale khả dụng, và theo các mốc của Kỳ chi trả (FR-57, FR-58).
- Phí gói nâng cấp phía Sale, nếu có, được trừ bằng Bút toán Phí Sale vào Số dư khả dụng khi đủ tiền. Không đủ thì gói không được gia hạn, và không tạo số dư âm `[ASSUMPTION]`.
- Ứng trước Hoa hồng sale chưa làm ở bản đầu (§9.2) [M-17].

#### FR-114: Sản phẩm của Nhà bán trực tiếp trong app hoàn tiền

Sản phẩm của Nhà bán trực tiếp hiện cho Thành viên như Sản phẩm của mọi Nhà bán khác, theo Năng lực của Chương trình (FR-81): Cửa hàng hoàn tiền, thẻ tóm tắt khi dán link website của Nhà bán, Deal, so sánh giá, Sản phẩm nổi bật, Social Publisher.

**Hệ quả (kiểm thử được):**
- Danh sách Sản phẩm lấy từ plugin (FR-104), hoặc từ datafeed CSV hay XML của Bộ kết nối chung (FR-86). Không cào website của Nhà bán (NFR-12).
- Link gốc trỏ về website của Nhà bán trực tiếp được nhận diện theo tên miền đã xác minh (FR-5, FR-97).
- Link hoàn tiền tới Nhà bán trực tiếp đi qua Điểm nhận click và mang Sub_id loại Thành viên (FR-102).
- Hoàn tiền dự kiến tính từ quy tắc hoa hồng của Chiến dịch đang chạy và Chính sách hoàn tiền (FR-7). Sản phẩm không thuộc Chiến dịch nào *Đang chạy* thì bị ẩn khỏi Cửa hàng hoàn tiền, Deal và Sản phẩm nổi bật `[ASSUMPTION]`.
- Sản phẩm ở vị trí có Phí hiển thị nổi bật (FR-94) mang nhãn "Được tài trợ" `[ASSUMPTION]`.

#### FR-115: Tuân thủ của Mạng trực tiếp

Mạng trực tiếp làm các nghĩa vụ của bên cung cấp dịch vụ tiếp thị liên kết theo Điều 25 Luật 122/2025, trừ eKYC (R-25), cùng các nghĩa vụ quảng cáo liên quan [M-82][M-83][M-102].

**Hệ quả (kiểm thử được):**
- **Sàng lọc Nhà bán** khi tiếp nhận và định kỳ, theo FR-97.
- **Gỡ link.** Khi tự phát hiện hoặc có Yêu cầu gỡ (FR-65), Quản lý Nhà bán trực tiếp gỡ Link sale, Mã sale, Sản phẩm hoặc Chiến dịch vi phạm. Link bị gỡ ngừng chuyển hướng qua Điểm nhận click. Sale và Nhà bán nhận thông báo kèm lý do. Mỗi lần gỡ lưu thời điểm nhận và thời điểm hoàn tất.
- **Cung cấp thông tin cho cơ quan quản lý TMĐT** khi được yêu cầu. Owner xuất được Hồ sơ Sale, Link sale, lượt click và đơn theo Nhà bán, Sản phẩm hoặc khoảng thời gian. Mục tiêu xử lý trong 24 giờ `[ASSUMPTION]`, theo mốc NĐ 248/2026 đặt cho nền tảng [M-85]. Mỗi lần xuất được ghi Nhật ký kiểm toán.
- **Điều khoản Sale** theo FR-100. Khi Điều khoản Sale đổi, Sale phải đồng ý lại trước khi lấy link mới.
- **Điều khoản Nhà bán trực tiếp** có tối thiểu: cung cấp thông tin Sản phẩm trung thực cho Sale (Điều 15a Luật Quảng cáo) [M-102]; có giấy tờ của Sản phẩm đặc biệt (FR-80); không khai sai trạng thái đơn để né hoa hồng; khai đúng trường `channel`.
- Cổng Sale nhắc Sale gắn nhãn quảng cáo khi đăng Link sale, như Nhãn bắt buộc của Bài đăng (FR-52) `[ASSUMPTION]`.

'''
t = before(t, "## 6. Yêu cầu phi chức năng xuyên suốt\n", S519)

save("prd.md", t)
print("s3 ok")
