# Rà soát dòng tiền và kiểm soát — Trụ cột 5 (Mạng affiliate trực tiếp)

- **Ngày:** 2026-11-26
- **Tài liệu rà:** `prd.md` (§3, §4.2, §4.4, §5.7, §5.8, §5.19, FR-116, NFR-4, NFR-13), `addendum.md` §K
- **Cách rà:** đi hết 15 tình huống biên, từ đầu tới cuối, và kiểm xem PRD đã định nghĩa kết quả của từng tình huống chưa. Tài liệu này không sửa PRD.

## 1. Kết luận

Luồng chính đã được định nghĩa chặt. Chi Sale chỉ sau khi Nhà bán trả tiền, Phí chốt theo Thời điểm đặt đơn, Bút toán bất biến và có Khóa chi. Phần còn yếu là các luồng **tiền vào** và **tiền ra cho Nhà bán trực tiếp**: khớp nạp sai, hoàn Số dư trả trước, phân bổ thanh toán, và đối chiếu sổ cái cho các tài khoản mới. Các luồng này chưa có lớp kiểm soát tương đương FR-29 và FR-90, trong khi chính PRD coi FR-29 và FR-90 là lớp bảo vệ thật khi một người giữ cả hai tài khoản Kế toán và Owner.

| Mức độ | Số lỗ hổng |
|---|---|
| Nghiêm trọng (critical) | 2 |
| Cao (high) | 11 |
| Trung bình (medium) | 16 |
| Thấp (low) | 4 |
| **Tổng** | **33** |

## 2. Bảng đi qua 15 tình huống

| # | Tình huống | Đánh giá | Lỗ hổng liên quan |
|---|---|---|---|
| 1 | Nhà bán trả trước hết số dư khi còn đơn chờ | Một phần: có ghi Phải thu và tự dừng Chiến dịch. Thiếu thứ tự phân bổ khoản nạp sau, tuổi nợ và Xóa nợ, trần rủi ro sau khi dừng, và Phí không gắn đơn | G-03, G-04, G-05, G-15, G-30 |
| 2 | Khoản nạp khớp nhầm Nhà bán, hoặc nạp trùng | Một phần: có hàng đợi khớp tay và chống nhập lại sao kê. Thiếu cách đảo khi đã khớp nhầm, cách hoàn khoản nạp trùng, khóa idempotent của dòng sao kê, và cách xử lý người nạp là bên thứ ba | G-02, G-06, G-16, G-17 |
| 3 | Đơn đã duyệt và đã chi cho Sale, sau khóa Nhà bán hoàn tiền cho người mua | Một phần: có Giao dịch bù trừ. Chưa rõ ai chịu lỗ, chưa có hạn đề xuất, chưa có công thức điều chỉnh cho Sale | G-07, G-21 |
| 4 | Nhà bán trả sau thanh toán thiếu, hoặc quá hạn 90 ngày | Một phần: có hàng đợi xử lý nợ và tạm giả định "đơn cũ trước". Thiếu quy tắc phân bổ chi tiết, cách khôi phục khi Nhà bán trả muộn, và căn cứ hủy Hoa hồng sale | G-04, G-05, G-10, G-33 |
| 5 | Đổi từ trả trước sang trả sau khi còn đơn đang chạy | Chưa định nghĩa, trừ trường hợp tắt công tắc | G-09 |
| 6 | Chính sách phí đổi phiên bản giữa lúc đặt đơn và lúc duyệt | Đã định nghĩa cho Phí trên đơn (chốt theo Thời điểm đặt đơn). Thiếu Phí theo bậc, thời hạn báo trước khi tăng Phí, và tách quyền | G-18, G-19 |
| 7 | Làm tròn Phí; Hoa hồng sale ròng âm | Một phần: Hoa hồng sale bị cắt về 0. Chưa có quy tắc làm tròn cho Hoa hồng gốc, Phí và hóa đơn | G-20, G-21, G-31 |
| 8 | Một người vừa là Thành viên vừa là Sale | Một phần: có hai Sổ tách nhau. Thiếu phát hiện Sale tự mua, bù trừ giữa hai Sổ, liên kết khi khóa tài khoản, và ngưỡng thuế theo người | G-22, G-23 |
| 9 | Người mua qua cả app hoàn tiền và Link sale, cùng một đơn | Phần lớn đã định nghĩa: last click, Mã sale thắng, chống trùng theo mã đơn, không chi hai lần. Thiếu công bố cho Thành viên và quy tắc khi Nhà bán gán lại đơn | G-24 |
| 10 | Nhà bán tranh chấp đơn sau khi tự duyệt | Một phần: có Giao dịch bù trừ. Không tạm giữ khoản chi cho Sale, không có SLA, phân bổ thanh toán không tính phần đang tranh chấp | G-07, G-08, G-29 |
| 11 | Chính sách thuế đổi giữa kỳ | Phần lớn đã định nghĩa: áp theo phiên bản lúc duyệt Lô chi trả, rồi tính lại. Thiếu truy thu theo cơ sở cộng dồn năm, bản chụp Loại người nhận, và nộp thuế | G-25 |
| 12 | Sale bị khóa hoặc đóng tài khoản khi Hoa hồng sale đang chờ Nhà bán trả | Một phần: chuyển cho FR-72. Thiếu hoàn tiền cho Nhà bán với đơn gian lận, cách xử lý Link sale cũ, và trường hợp Sale tự rời | G-11, G-23, G-26 |
| 13 | Hoàn Số dư trả trước khi chấm dứt hợp đồng | Một phần: có công thức và luồng đề xuất, duyệt. Thiếu luồng chi có kiểm soát, mốc quyết toán, và kiểm soát việc đổi tài khoản nhận hoàn | G-02, G-13, G-14, G-32 |
| 14 | Thời điểm xuất hóa đơn GTGT: lúc nạp hay lúc dùng | Một phần: hóa đơn mỗi lần nạp và bảng kê tháng. Chưa rõ cơ sở trước hay sau VAT, hóa đơn điều chỉnh, và hệ quả nếu Q31 trả lời "chỉ trên Phí" | G-12, G-28 |
| 15 | Owner đối chiếu sổ: Phải thu, tiền trả trước, Phải trả Sale | Thiếu nhiều: chỉ có đẳng thức Số dư trả trước | G-01, G-27 |

## 3. Lỗ hổng chi tiết

### Nghiêm trọng

#### G-01 — Đối chiếu hằng ngày không phủ dòng tiền vào và các tài khoản của Mạng trực tiếp
- **Vị trí:** NFR-4 (tác vụ đối chiếu), NFR-13, FR-90, FR-109, FR-111, §4.2 (nguyên tắc "lớp bảo vệ thật là đối chiếu sao kê")
- **Tình huống (15):** Một người giữ cả tài khoản Kế toán công nợ và tài khoản Owner. Người đó khớp tay một khoản nạp, rồi tự xác nhận. Hoặc một đơn có Bút toán Hoa hồng sale chuyển khả dụng mà Chủ hệ thống chưa thực nhận tiền. Không tác vụ đối chiếu nào phát hiện được.
- **Chưa định nghĩa:**
  - NFR-4 chỉ có đẳng thức Số dư trả trước. Thiếu các đối chiếu sau:
    - Phải thu Nhà bán trực tiếp so với hóa đơn chưa thanh toán, đơn đã khóa chưa lập hóa đơn và phần thiếu của Tài khoản trả trước;
    - Phải trả Sale so với tổng các Sổ hoa hồng sale, theo từng trạng thái;
    - Doanh thu Phí so với hóa đơn.
  - FR-90 chỉ đối chiếu tài khoản **chi**. Sao kê của tài khoản **nhận nạp** và thanh toán hóa đơn chưa được đối chiếu hai chiều: dòng ghi có chưa khớp, khoản đã cộng mà không thấy trên sao kê, và tuổi của hàng đợi khớp tay.
  - Chưa có kiểm tra bất biến "Bút toán Hoa hồng sale khả dụng thì đơn nguồn đã được tài trợ đủ".
  - Chưa có kiểm tra theo từng đơn của đẳng thức FR-95: Tổng Nhà bán trả = Hoa hồng sale + tiền ghi cho Thành viên + Chủ hệ thống giữ lại.
- **Đề xuất yêu cầu:** Thêm vào NFR-4 các đối chiếu hằng ngày sau, mỗi lệch báo trong 1 giờ (NFR-13):
  - (a) Phải thu Nhà bán trực tiếp = Σ hóa đơn mở + Σ Tổng Nhà bán trả của đơn đã khóa chưa lập hóa đơn + Σ phần thiếu trả trước;
  - (b) Phải trả Sale, theo từng trạng thái, = Σ Bút toán của mọi Sổ hoa hồng sale;
  - (c) mọi Bút toán Hoa hồng sale hoặc Hoàn tiền đơn của Mạng trực tiếp ở trạng thái khả dụng đều có đơn nguồn đã được tài trợ đủ;
  - (d) đẳng thức bốn con số của FR-95 đúng với từng đơn;
  - (e) sao kê tài khoản nhận nạp khớp hai chiều với khoản nạp, thanh toán hóa đơn và hàng đợi chưa khớp. Mục chưa khớp quá 3 ngày làm việc thì Owner nhận cảnh báo.
  - Thêm FR "Đối chiếu tiền vào", tương tự FR-90.

#### G-02 — Tiền chi ra cho Nhà bán trực tiếp không đi qua luồng chi có kiểm soát
- **Vị trí:** FR-109 (hoàn số dư), FR-108 (Giao dịch bù trừ hoàn vào Số dư trả trước), FR-110, ma trận Quyền bổ sung ở §4.2, FR-29, FR-90
- **Tình huống (13, 2):** Có ba loại khoản phải hoàn cho Nhà bán: hoàn Số dư trả trước khi chấm dứt hợp đồng, hoàn khoản nạp trùng hoặc nạp nhầm, và hoàn phần dư có của Nhà bán trả sau đã chấm dứt. PRD chỉ ghi "Kế toán công nợ đề xuất, Owner duyệt".
- **Chưa định nghĩa:**
  - Khoản hoàn chưa có trạng thái: Đã xác minh, Đã chuyển, Hoàn tất, Bị hoàn trả.
  - Chưa có bước kiểm tên chủ tài khoản do ngân hàng trả về.
  - Chưa rõ ai ghi Đã chuyển, và chưa có quy tắc "không làm hai bước liên tiếp".
  - Khoản hoàn chưa được đối chiếu sao kê. FR-90 sẽ báo dòng chi này là "dòng chuyển tiền không có Yêu cầu chi trả tương ứng", nhưng không có cách đóng mục.
  - Ở chế độ một người, một người tự đề xuất, tự duyệt và tự chuyển mà không có lớp đối chiếu nào.
- **Đề xuất yêu cầu:** Thêm FR "Yêu cầu hoàn tiền cho Nhà bán trực tiếp" với các nội dung sau:
  - dùng chung máy trạng thái và quy tắc tách quyền của FR-29;
  - kiểm tên chủ tài khoản ngân hàng với tên doanh nghiệp đã sàng lọc (FR-97);
  - nội dung chuyển khoản có mã yêu cầu hoàn, và FR-90 khớp theo mã này;
  - mỗi khoản hoàn sinh bút toán Nợ Tiền trả trước hoặc Phải trả Nhà bán / Có Tiền gửi ngân hàng;
  - Chế độ đội nhỏ không áp dụng.

### Cao

#### G-03 — Phải thu của Nhà bán trả trước không có tuổi nợ, không có thời hạn và không có Xóa nợ
- **Vị trí:** FR-109 (đơn vượt số dư thì ghi Phải thu), FR-110 (hàng đợi xử lý nợ 90 ngày chỉ cho Hợp đồng đối soát), FR-113, R-27
- **Tình huống (1):** Nhà bán trả trước hết tiền, còn đơn đã khóa ghi vào Phải thu, rồi không nạp thêm. Hoa hồng sale nằm ở *Chờ nhãn hàng thanh toán* vô thời hạn.
- **Chưa định nghĩa:** Phần thiếu không có hạn thanh toán và không có hóa đơn đòi tiền. Phần thiếu không vào hàng đợi xử lý nợ. Owner không có lựa chọn "Chủ hệ thống tự chi hoặc hủy" cho Sale như FR-110 đang có.
- **Đề xuất yêu cầu:**
  - Phần thiếu của Tài khoản trả trước được lập thành hóa đơn đòi tiền, có hạn thanh toán (mặc định 15 ngày).
  - Từ đó áp đúng các quy tắc của FR-110: nhắc nợ, Phí trả chậm, và hàng đợi xử lý nợ sau 90 ngày, với cùng các lựa chọn cho Hoa hồng sale.
  - Báo cáo tuổi nợ ở FR-74 gồm cả phần này.

#### G-04 — Sau khi Chiến dịch tự dừng, Nhà bán vẫn tiếp tục phát sinh nợ, không có trần
- **Vị trí:** FR-99 (đơn từ lượt click trước lúc dừng vẫn tính tiền trong cookie window `[ASSUMPTION]`), FR-109, FR-110
- **Tình huống (1, 4):** Cookie window tối đa 90 ngày. Sau khi dừng do hết số dư hoặc vượt Hạn mức công nợ, đơn vẫn đổ về và vẫn ghi Hoa hồng sale. Với Nhà bán trả trước, không có hạn mức nào chặn. Hạn mức công nợ thực chất chỉ chặn lượt click mới, không chặn dư nợ.
- **Chưa định nghĩa:** Mức rủi ro tối đa mà Chủ hệ thống chấp nhận cho mỗi Nhà bán. Chưa có cách hoãn ghi Hoa hồng sale khi dư nợ vượt một mức cứng.
- **Đề xuất yêu cầu:**
  - Thêm "trần rủi ro" cho mỗi Nhà bán trực tiếp, với Nhà bán trả trước mặc định bằng 0đ. Vượt trần thì đơn mới vẫn được ghi nhận, nhưng Sale và Thành viên nhận thông báo "đơn có thể không được chi nếu Nhà bán không thanh toán".
  - Ghi rõ trong Điều khoản Sale và trang Cửa hàng hoàn tiền rằng đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* có rủi ro không được chi (liên kết G-10).

#### G-05 — Thiếu quy tắc phân bổ khoản tiền nhận được cho đơn và Phí
- **Vị trí:** FR-109 ("khi Nhà bán nạp đủ tiền"), FR-110 ("phân bổ cho đơn cũ trước" `[ASSUMPTION]`), FR-113, FR-25
- **Tình huống (1, 4):** Một khoản nạp mới nhỏ hơn tổng phần thiếu. Một khoản thanh toán thiếu cho hóa đơn có cả Phí định kỳ, Phí trả chậm và nhiều đơn. Một lần chuyển trả cho nhiều hóa đơn, hoặc trả thừa.
- **Chưa định nghĩa:**
  - Thứ tự phân bổ: khoản nạp trả Phải thu trước, hay vào phần còn dùng được trước.
  - "Đơn cũ" xếp theo Thời điểm đặt đơn, ngày khóa hay ngày hóa đơn.
  - Trong một đơn, Hoa hồng gốc hay Phí được trả trước.
  - Phí trả chậm và Phí không gắn đơn đứng trước hay sau tiền đơn.
  - Một đơn được coi là "đã nhận tiền" khi trả đủ toàn bộ Tổng Nhà bán trả, hay chỉ cần đủ phần Hoa hồng gốc.
  - Trả thừa thì xử lý thế nào. Một lần chuyển cho nhiều mã hóa đơn thì xử lý thế nào.
- **Đề xuất yêu cầu:** Thêm FR "Phân bổ tiền nhận của Nhà bán trực tiếp" với các quy tắc mặc định sau:
  - (1) Khoản nạp trả Phải thu của đơn đã khóa trước, theo ngày khóa tăng dần, rồi mới vào phần còn dùng được.
  - (2) Trong mỗi đơn, phân bổ phần Hoa hồng gốc trước, rồi tới Phí. Đơn đạt Điều kiện khả dụng khi đã nhận đủ phần Hoa hồng gốc, để Sale không phải chờ Phí của nền tảng.
  - (3) Phí trả chậm và Phí không gắn đơn phân bổ sau cùng.
  - (4) Phần trả thừa vào tài khoản "Tiền Nhà bán trả thừa" và được hoàn theo G-02.
  - (5) Một lần chuyển có nhiều mã hóa đơn thì phân bổ theo thứ tự mã trong nội dung chuyển khoản, phần còn lại vào hàng đợi.
  - Mỗi lần phân bổ lưu vết.

#### G-06 — Khoản nạp khớp nhầm Nhà bán không có cách đảo
- **Vị trí:** FR-109 (khớp tự động theo Mã nạp, khớp tay cần tài khoản thứ hai xác nhận), FR-111
- **Tình huống (2):** Người chuyển gõ nhầm Mã nạp thành mã hợp lệ của Nhà bán B, hoặc Kế toán công nợ khớp tay nhầm. Nhà bán B đã dùng tiền đó: tiền đã tạm giữ, đã trừ, và Hoa hồng sale đã chuyển khả dụng hoặc đã chi. Hóa đơn nạp đã xuất cho B.
- **Chưa định nghĩa:**
  - Thao tác "khớp lại" hoặc "đảo khoản nạp".
  - Hệ quả với các đơn của B đã được tài trợ bằng tiền đó: chúng trở thành Phải thu, và Bút toán khả dụng có bị đưa về *Chờ nhãn hàng thanh toán* không.
  - Hóa đơn điều chỉnh hoặc thay thế cho cả A và B.
  - Ai đề xuất và ai duyệt.
- **Đề xuất yêu cầu:**
  - Thêm thao tác "Đảo khớp khoản nạp": Kế toán công nợ đề xuất, Owner duyệt, sinh bút toán đảo.
  - Bút toán Sale đã khả dụng của B vẫn giữ khả dụng. Phần B thiếu thành Phải thu của B, theo G-03, để không phạt Sale vì lỗi vận hành.
  - Bút toán Sale đã chi không bị thu hồi.
  - Hệ thống lập hóa đơn điều chỉnh cho B và hóa đơn mới cho A.
  - Mỗi lần đảo được ghi Sự cố, có người chịu trách nhiệm, như Sự cố chi trả.

#### G-07 — Tranh chấp hoặc hoàn tiền sau khóa khi Sale đã được chi: chưa rõ ai chịu lỗ, và chưa có hạn đề xuất
- **Vị trí:** FR-108 (Hoa hồng sale chỉ bị điều chỉnh khi Điều khoản Sale cho phép `[ASSUMPTION]`), FR-26, §13 Q42
- **Tình huống (3):** Đơn đã khóa, Sale đã nhận 50.000đ. Hai tháng sau, Nhà bán hoàn tiền cho người mua và đề xuất Giao dịch bù trừ −60.000đ.
- **Chưa định nghĩa:**
  - Điều khoản Sale mặc định có cho thu hồi không.
  - Nếu không thu hồi Sale mà vẫn duyệt hoàn cho Nhà bán, Chủ hệ thống chịu 50.000đ. PRD không ghi khoản này vào Tổn thất và không bắt người duyệt thấy khoản lỗ trước khi duyệt.
  - Không có hạn chót để Nhà bán đề xuất Giao dịch bù trừ sau khóa. Thời hạn thu hồi tối đa ở FR-85 chưa được nối với Mạng trực tiếp.
  - Không có trần tổng Giao dịch bù trừ cho một Nhà bán.
- **Đề xuất yêu cầu:**
  - (1) Chốt mặc định: sau khóa, Giao dịch bù trừ **không** thu hồi Hoa hồng sale, trừ khi lý do là gian lận đã được Kiểm soát rủi ro xác nhận. Phần Nhà bán được hoàn mà không thu hồi được của Sale ghi vào Tổn thất.
  - (2) Màn hình duyệt hiện "Chủ hệ thống chịu X đ".
  - (3) Nhà bán chỉ đề xuất được Giao dịch bù trừ trong N ngày sau ngày khóa (mặc định 30 ngày `[ASSUMPTION]`). Thời hạn khai ở Chương trình, như thời hạn thu hồi tối đa.
  - (4) Nhà bán có tổng Giao dịch bù trừ vượt ngưỡng phần trăm thì Quản lý Nhà bán trực tiếp nhận cảnh báo, như FR-106.

#### G-08 — Đề xuất Giao dịch bù trừ đang chờ không chặn khoản chi cho Sale
- **Vị trí:** FR-108, FR-29 (Cần xác minh lại chỉ kích hoạt khi có thu hồi, cờ gian lận hoặc bị khóa), FR-113, FR-110
- **Tình huống (10):** Nhà bán tranh chấp một đơn đã tự duyệt đúng lúc Hoa hồng sale vừa khả dụng, trước thời điểm chốt. Sale vẫn được chi, rồi bị Điều chỉnh âm, rồi có thể phải Xóa nợ. Với Nhà bán trả sau, khoản thanh toán thiếu có chủ đích, chừa lại phần đang tranh chấp, vẫn được phân bổ "đơn cũ trước", nên lại treo các đơn khác.
- **Chưa định nghĩa:** Trạng thái "đang tranh chấp" cho đơn đã khóa. Việc tạm giữ Bút toán liên quan. SLA xử lý. Quyền của Sale được báo và nộp bằng chứng. Nhà bán cũng không có đường gắn cờ gian lận cho đơn đã khóa: FR-22 chỉ cho kênh hoặc quy tắc FR-116 gắn cờ.
- **Đề xuất yêu cầu:**
  - Khi có đề xuất Giao dịch bù trừ, đơn mang nhãn "đang tranh chấp". Phần Bút toán bị ảnh hưởng chưa chi chuyển về chờ, không vào Kỳ chi trả. Yêu cầu chi trả đang mở chuyển sang Cần xác minh lại.
  - Sale được báo và có 7 ngày để phản hồi kèm bằng chứng. Quản lý Nhà bán trực tiếp kết luận trong 14 ngày `[ASSUMPTION]`.
  - Phân bổ thanh toán (G-05) bỏ qua đơn đang tranh chấp.
  - Nhà bán báo nghi gian lận thì đơn sang *Bị gắn cờ* cho Kiểm soát rủi ro.

#### G-09 — Đổi hình thức thu tiền khi còn đơn đang chạy
- **Vị trí:** §5.19 mô tả ("một hình thức tại một thời điểm" `[ASSUMPTION]`), FR-109 (chỉ có trường hợp tắt công tắc), FR-110
- **Tình huống (5):** Nhà bán trả trước xin chuyển sang Hợp đồng đối soát. Lúc đó có đơn chưa khóa đang tạm giữ, có Phải thu do thiếu số dư, và còn phần còn dùng được.
- **Chưa định nghĩa:**
  - Đơn đang tạm giữ, khi khóa, được trừ vào Số dư trả trước hay được lập hóa đơn.
  - Hóa đơn tháng đầu có loại trừ các đơn đã trừ trả trước không. Nếu không, Nhà bán bị thu hai lần.
  - Phần Phải thu cũ có vào hóa đơn đầu tiên và có tính vào Hạn mức công nợ không.
  - Phần còn dùng được được giữ để dùng tiếp hay được hoàn. Nếu dùng tiếp thì hai hình thức chạy song song, trái với giả định "một hình thức".
  - Chưa có chiều ngược lại, trả sau sang trả trước, khi còn hóa đơn mở.
  - Chưa rõ ai yêu cầu và ai duyệt việc chuyển.
- **Đề xuất yêu cầu:** Thêm FR "Chuyển hình thức thu tiền" với các quy tắc sau:
  - Việc chuyển có ngày hiệu lực, cần Owner duyệt cùng Hạn mức công nợ.
  - Mỗi đơn chốt hình thức thu tiền theo Thời điểm đặt đơn. Đơn đặt trước ngày hiệu lực trừ trả trước; đơn đặt từ ngày hiệu lực được lập hóa đơn.
  - Phải thu cũ chuyển vào hóa đơn đầu tiên và tính vào dư nợ.
  - Phần còn dùng được trừ dần vào hóa đơn đối soát (hiện thành dòng "trừ tiền trả trước"), hoặc được hoàn theo G-02.
  - Chiều trả sau sang trả trước chỉ được làm khi đã hết hóa đơn quá hạn.
  - Đối chiếu G-01(a) bảo đảm không đơn nào bị thu hai lần.

#### G-10 — Hủy Hoa hồng sale khi Nhà bán không trả: Sale gánh rủi ro tín dụng, và không có đường khôi phục
- **Vị trí:** FR-110 (sau 90 ngày, Owner chọn Chủ hệ thống tự chi hoặc hủy theo Điều khoản Sale), FR-100 (Điều khoản Sale tối thiểu), R-27
- **Tình huống (4):** Owner chọn hủy Hoa hồng sale. Ba tháng sau Nhà bán trả nợ. Một trường hợp khác: Owner chọn tự chi và ghi Tổn thất, sau đó Nhà bán trả.
- **Chưa định nghĩa:**
  - Điều khoản Sale chỉ ghi "chỉ chi khi Chủ hệ thống đã nhận tiền". Điều khoản chưa nói Sale mất tiền vĩnh viễn khi Nhà bán vỡ nợ.
  - Không có quy tắc khôi phục Hoa hồng sale, hoặc đảo Tổn thất, khi thu được nợ sau đó.
  - Quyết định áp cho cả Nhà bán hay cho từng Sale.
  - Chưa có hạn chót để Owner phải quyết.
- **Đề xuất yêu cầu:**
  - Điều khoản Sale ghi rõ rủi ro không được chi khi Nhà bán không thanh toán.
  - Hủy dùng Bút toán đảo có mã lý do "Nhà bán không thanh toán".
  - Nhà bán trả muộn sau khi hủy thì hệ thống sinh lại Bút toán Hoa hồng sale khả dụng. Tiền thu được sau khi đã ghi Tổn thất thì ghi giảm Tổn thất.
  - Quyết định áp theo Nhà bán, cho mọi đơn chưa được trả. Hàng đợi quá 30 ngày mà chưa quyết thì Owner nhận cảnh báo.

#### G-11 — Đơn gian lận: tiền của Nhà bán không được hoàn, và chưa rõ Nhà bán có phải trả cho Link sale cũ không
- **Vị trí:** FR-100 ("Link sale cũ ngừng được tính Hoa hồng gốc"), FR-116, FR-72, FR-108
- **Tình huống (12):** Sale bị khóa vĩnh viễn vì đơn ảo. Các đơn đó đã khóa, và Nhà bán đã bị trừ Tổng Nhà bán trả. Owner chọn "hủy" số dư của Sale theo FR-72.
- **Chưa định nghĩa:**
  - Nhà bán có được hoàn Hoa hồng gốc và Phí của các đơn gian lận không. Nếu không, Chủ hệ thống giữ tiền của Nhà bán mà không có căn cứ.
  - Với Link sale của Sale bị khóa, Hoa hồng gốc bằng 0 thì Nhà bán được hưởng đơn miễn phí. Nếu không bằng 0 thì Chủ hệ thống giữ tiền. Chưa có quy tắc.
  - Khi Sale tạm khóa rồi mở lại, đơn phát sinh trong lúc khóa được xử lý thế nào.
- **Đề xuất yêu cầu:**
  - Đơn bị Kiểm soát rủi ro xác nhận gian lận, kể cả đơn đã khóa, tự sinh Giao dịch bù trừ hoàn cho Nhà bán phần Hoa hồng gốc và Phí có cờ "hoàn được".
  - Đơn qua Link sale của Sale đang bị khóa thì được ghi nhận với Hoa hồng gốc bằng 0, và Nhà bán không bị thu.
  - Mở khóa không hồi tố cho đơn phát sinh trong lúc khóa.

#### G-12 — Cơ sở thuế GTGT của Số dư trả trước và Tổng Nhà bán trả chưa định nghĩa
- **Vị trí:** FR-111 (hóa đơn trên tổng tiền `[ASSUMPTION]`), FR-109, FR-95, NFR-4 (danh mục tài khoản), §13 Q31
- **Tình huống (14):** Nhà bán nạp 11.000.000đ.
- **Chưa định nghĩa:**
  - Số dư trả trước được cộng 11.000.000đ hay 10.000.000đ, nếu số nạp đã gồm GTGT 10%.
  - Tổng Nhà bán trả, Hoa hồng gốc và Phí là số trước hay sau thuế GTGT.
  - Hoàn số dư khi chấm dứt hợp đồng, và Giao dịch bù trừ cộng ngược vào Số dư trả trước, cần hóa đơn điều chỉnh giảm. PRD chưa có.
  - Sổ cái thiếu tài khoản Thuế GTGT đầu ra phải nộp.
  - Phí nạp tiền trừ vào khoản nạp được ghi trên hóa đơn thế nào.
- **Đề xuất yêu cầu:**
  - Chốt quy ước: mọi con số của FR-95, Chiến dịch và Số dư trả trước là **trước thuế GTGT**. Khoản nạp được tách GTGT theo thuế suất cấu hình, và chỉ phần trước thuế vào Số dư trả trước.
  - Thêm tài khoản Thuế GTGT đầu ra vào NFR-4.
  - Hoàn số dư và Giao dịch bù trừ hoàn vào Số dư trả trước sinh hóa đơn điều chỉnh giảm.
  - Bảng kê tháng (FR-111) đối chiếu được với tổng hóa đơn nạp.
  - Đánh dấu toàn bộ mục này `[ASSUMPTION]` cho tới khi có kết quả ĐK-13.

#### G-13 — Đổi tài khoản ngân hàng nhận hoàn của Nhà bán không có kiểm soát
- **Vị trí:** FR-97 (khai lúc đăng ký), FR-98, §4.4 (Chủ Nhà bán làm "mọi thao tác"), FR-109
- **Tình huống (13):** Kẻ gian chiếm một Tài khoản Cổng Nhà bán, đổi tài khoản ngân hàng nhận hoàn, rồi yêu cầu chấm dứt hợp đồng.
- **Chưa định nghĩa:** Chưa có luồng đổi tài khoản nhận hoàn. Chưa có OTP, thời gian chờ, thông báo tới mọi Chủ Nhà bán, hay yêu cầu tài khoản phải đứng tên doanh nghiệp có cùng mã số thuế.
- **Đề xuất yêu cầu:**
  - Đổi tài khoản nhận hoàn cần Chủ Nhà bán xác thực lại, và được thông báo tới mọi Chủ Nhà bán và email đăng ký.
  - Tên tài khoản phải khớp tên doanh nghiệp đã sàng lọc.
  - Quản lý Nhà bán trực tiếp xác minh, có chứng từ.
  - Trong 7 ngày sau khi đổi, không được đề xuất hoàn tiền.
  - Mọi lần đổi ghi Nhật ký kiểm toán. Áp đúng tinh thần FR-3.

### Trung bình

#### G-14 — Mốc quyết toán khi chấm dứt hợp đồng không xác định được
- **Vị trí:** FR-109 ("chỉ cho đề xuất sau khi đơn cuối cùng đã khóa"; công thức vẫn trừ phần tạm giữ của đơn chưa khóa)
- **Tình huống (13):** Cookie window 90 ngày cộng Thời hạn khóa đơn tối đa 90 ngày, nên không ai biết đơn nào là "đơn cuối cùng". Sau khi đã hoàn, Nhà bán vẫn có thể đề xuất Giao dịch bù trừ.
- **Chưa định nghĩa:** Ngày chấm dứt và hệ quả của nó với đơn mới. Cửa sổ khiếu nại sau khi quyết toán. Ai được khởi xướng chấm dứt. Chấm dứt vì vi phạm thì hoàn hay giữ số dư. Hai điều kiện "đơn cuối đã khóa" và "trừ phần tạm giữ" mâu thuẫn nhau.
- **Đề xuất yêu cầu:**
  - Từ ngày chấm dứt, mọi Chiến dịch chuyển *Đã kết thúc*. Đơn có lượt click sau ngày chấm dứt không được tính.
  - Quyết toán sau ngày chấm dứt cộng cookie window cộng Thời hạn khóa đơn cộng hạn Giao dịch bù trừ (G-07).
  - Bỏ vế "trừ phần tạm giữ" khỏi công thức, hoặc cho phép hoàn tạm ứng một phần sớm hơn.
  - Định nghĩa luồng chấm dứt do Nhà bán và do nền tảng khởi xướng.

#### G-15 — Phí không gắn đơn của Nhà bán trả trước chưa có nguồn thu
- **Vị trí:** FR-94 (thuê bao, Phí tối thiểu tháng, Phí hiển thị nổi bật, phí mở tài khoản), FR-111 (Phí tối thiểu tháng chỉ áp ở hóa đơn tháng), FR-109
- **Tình huống (1):** Nhà bán trả trước có thuê bao 0đ hoặc phí hiển thị nổi bật.
- **Chưa định nghĩa:** Các Phí này trừ vào Số dư trả trước hay lập hóa đơn riêng. Số dư không đủ thì xử lý thế nào. Có làm Chiến dịch tự dừng không.
- **Đề xuất yêu cầu:** Phí không gắn đơn của Nhà bán trả trước được trừ vào phần còn dùng được ở thời điểm của sự kiện tính phí. Không đủ số dư thì phần thiếu vào Phải thu theo G-03. Phí tối thiểu tháng tính ở bảng kê tháng.

#### G-16 — Khóa idempotent của dòng sao kê tiền vào chưa định nghĩa
- **Vị trí:** FR-109 ("nhập lại cùng sao kê không cộng hai lần"), FR-111, FR-90
- **Tình huống (2):** Kế toán nhập hai bản sao kê có khoảng ngày chồng nhau. Nhà bán thật sự chuyển hai lần cùng số tiền, cùng ngày, cùng Mã nạp.
- **Chưa định nghĩa:** Khóa chống trùng là gì: mã giao dịch ngân hàng, hay bộ (ngày, số tiền, nội dung). Cách phân biệt nạp trùng thật với dòng nhập trùng. Tài khoản nhận nạp có tách khỏi tài khoản chi không.
- **Đề xuất yêu cầu:**
  - Khóa chống trùng là mã giao dịch ngân hàng, duy nhất trên toàn hệ thống. Dòng không có mã giao dịch vào hàng đợi khớp tay.
  - Hai khoản cùng Nhà bán, cùng số tiền, trong 24 giờ được cộng cả hai, nhưng gắn nhãn "có thể nạp trùng" và báo Chủ Nhà bán.
  - Tài khoản nhận nạp tách khỏi tài khoản chi `[ASSUMPTION]`.

#### G-17 — Tiền đến khi nền tảng không được nhận, hoặc người chuyển là bên thứ ba
- **Vị trí:** FR-109, FR-91 (công tắc tắt thì "không nhận khoản nạp mới"), §7 (rủi ro thu hộ theo NĐ 52/2024), R-26
- **Tình huống (2):** Tiền nạp đến khi công tắc Tài khoản trả trước đã tắt, khi Nhà bán đã chấm dứt hợp đồng, hoặc khi Nhà bán đang trả sau. Một trường hợp khác: người chuyển là cá nhân hoặc công ty khác, không phải Nhà bán.
- **Chưa định nghĩa:** Ngân hàng vẫn nhận tiền, vậy khoản đó đi đâu. PRD không có quy tắc kiểm tên người chuyển. Nhận tiền của bên thứ ba thay cho Nhà bán làm tăng rủi ro bị coi là thu hộ.
- **Đề xuất yêu cầu:**
  - Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán, vào hàng đợi "chờ hoàn trả" và không được cộng vào Số dư trả trước.
  - Khoản đó được hoàn về đúng tài khoản nguồn theo G-02 trong N ngày làm việc.
  - Nạp hộ chỉ được nhận khi Owner duyệt kèm văn bản ủy quyền.

#### G-18 — Phí theo bậc phụ thuộc sản lượng của cả kỳ
- **Vị trí:** FR-94 ("quy tắc theo bậc khai các ngưỡng và kỳ tính bậc"), FR-95 (chốt lúc đơn Đã duyệt)
- **Tình huống (6):** Bậc phí theo GMV tháng. Đơn đặt ngày 3 chưa biết bậc. Cuối tháng nhiều đơn bị hủy làm tụt bậc.
- **Chưa định nghĩa:** Bậc xác định lúc tính từng đơn (theo sản lượng lũy kế tới lúc đó) hay tính lại cuối kỳ. Hủy đơn có làm tính lại các đơn khác không. Phần chênh nằm trên hóa đơn nào.
- **Đề xuất yêu cầu:**
  - Phí theo bậc của Nhà bán tính ở hóa đơn hoặc bảng kê tháng, như Phí tối thiểu tháng, với sản lượng của các đơn đã khóa trong kỳ.
  - Phí theo bậc không ảnh hưởng Hoa hồng sale đã ghi.
  - Phí theo bậc phía Sale chỉ được dùng bậc của kỳ trước.

#### G-19 — Tăng Phí không có thời hạn báo trước; tách quyền cho Chính sách phí và Hạng sale còn hở
- **Vị trí:** FR-94, FR-99 (giảm hoa hồng phải báo trước 7 ngày), §4.2 (chế độ đội nhỏ chỉ loại trừ Chính sách thuế), ma trận Quyền bổ sung (QL Nhà bán TT gán Hạng sale)
- **Tình huống (6):** Owner tăng Phí phía Sale. Với Sale, việc này tương đương giảm hoa hồng, nhưng có hiệu lực ngay. Ở chế độ đội nhỏ, Owner tự soạn và tự duyệt. Quản lý Nhà bán trực tiếp đổi Hạng sale của một Sale sang hạng có Phí thấp mà không ai duyệt.
- **Chưa định nghĩa:** Thời hạn báo trước khi tăng Phí cho Sale và cho Nhà bán. Chế độ đội nhỏ có áp cho Chính sách phí không. Đổi Hạng sale có phải là thay đổi cấu hình tài chính không.
- **Đề xuất yêu cầu:**
  - Phiên bản Chính sách phí làm tăng Phí của Sale hoặc của Nhà bán phải có thời điểm bắt đầu cách thời điểm duyệt ít nhất 7 ngày, và hệ thống tự thông báo cho bên chịu phí.
  - Chế độ đội nhỏ không áp cho Chính sách phí.
  - Đổi Hạng sale khi hai hạng có Phí khác nhau là thay đổi cấu hình tài chính (§4.2).

#### G-20 — Chưa có quy tắc làm tròn cho Hoa hồng gốc, Phí và hóa đơn
- **Vị trí:** NFR-4 (chỉ quy định làm tròn cho tiền của Thành viên), FR-95, FR-111
- **Tình huống (7):** Hoa hồng 7,5% của 133.333đ; Phí 3% GMV; hóa đơn 1.000 dòng.
- **Chưa định nghĩa:** Hoa hồng gốc và Phí phía Nhà bán làm tròn lên, xuống hay gần nhất. Làm tròn theo từng đơn hay theo tổng hóa đơn. Nếu làm tròn theo từng đơn, tổng hóa đơn có thể lệch tổng các dòng. Phần dư thuộc bên nào. Hoa hồng sale có làm tròn xuống như tiền của Thành viên không.
- **Đề xuất yêu cầu:**
  - Mọi con số của FR-95 tính tới đồng ở cấp đơn: Hoa hồng gốc làm tròn gần nhất; Phí phía Nhà bán làm tròn xuống; Hoa hồng sale làm tròn xuống.
  - Hóa đơn là tổng các số đã làm tròn của từng đơn, không làm tròn lại.
  - GTGT tính trên tổng hóa đơn theo quy định.
  - Mô phỏng (FR-35) hiện tổng phần dư do làm tròn.

#### G-21 — Chưa có công thức điều chỉnh Hoa hồng sale khi Giao dịch bù trừ giảm một phần
- **Vị trí:** FR-26 (công thức dùng Tỉ lệ chia, không áp được cho Sale), FR-95, FR-108
- **Tình huống (7, 3):** Đơn đã khóa, Hoa hồng gốc giảm từ 50.000đ xuống 20.000đ. Phí phía Sale là 25.000đ cố định, không có cờ "hoàn được".
- **Chưa định nghĩa:** Điều chỉnh của Sale là chênh lệch Hoa hồng gốc, hay chênh lệch Hoa hồng sale tính lại. Phí phía Sale không hoàn được thì Hoa hồng sale tính lại có thể âm. Hệ quả kiểm thử "không bao giờ âm" áp cho số tính lại hay cho số điều chỉnh.
- **Đề xuất yêu cầu:**
  - Điều chỉnh của Sale = Hoa hồng sale tính lại − Hoa hồng sale đã ghi, với Hoa hồng sale tính lại = max(0, Hoa hồng gốc mới − Phí phía Sale tính lại theo cùng phiên bản).
  - Phí không có cờ "hoàn được" vẫn giữ, nhưng Hoa hồng sale tính lại không xuống dưới 0.
  - Thêm ví dụ có lời giải vào FR-95.

#### G-22 — Sale tự mua và trùng tài khoản chéo loại
- **Vị trí:** FR-116 (không có quy tắc tự mua), FR-100 (Điều khoản Sale cấm tự mua), FR-70 (trùng Tài khoản nhận tiền chỉ xét Sale với Sale, Thành viên với Thành viên)
- **Tình huống (8):** Sale bấm Link sale của chính mình khi đang đăng nhập, rồi mua. Sale nhận 100% Hoa hồng gốc thay vì 70% Tỉ lệ chia. Một trường hợp khác: Thành viên X dùng chung Tài khoản nhận tiền với Sale Y.
- **Chưa định nghĩa:** Nền tảng biết lượt click đến từ phiên của chính chủ Link sale, nhưng không có quy tắc phát hiện. Trùng tài khoản giữa Thành viên và Sale khác người cũng không bị bắt.
- **Đề xuất yêu cầu:**
  - Thêm vào FR-116 quy tắc "tự click": lượt click qua Link sale từ phiên đăng nhập của chính Sale đó, hoặc từ thiết bị đã gắn với Sale đó, thì gắn cờ đơn. Kết quả mặc định là đơn được xử lý như Thành viên tự mua qua Link hoàn tiền.
  - FR-70 xét trùng Tài khoản nhận tiền và số điện thoại trên toàn bộ Thành viên và Hồ sơ Sale, trừ trường hợp hai bản ghi cùng một người.

#### G-23 — Một người giữ hai Sổ: chưa có bù trừ, khóa liên thông và ngưỡng thuế theo người
- **Vị trí:** FR-4 (xóa tài khoản chỉ xét "Số dư khả dụng âm"), FR-72, FR-100, FR-96 (cộng dồn năm "theo người nhận"), §13 Q40
- **Tình huống (8, 12):** Sổ hoa hồng sale âm sau thu hồi, trong khi Sổ hoàn tiền dương. Thành viên bị khóa. Người đó xin xóa tài khoản khi Sổ hoa hồng sale còn ở *Chờ nhãn hàng thanh toán*.
- **Chưa định nghĩa:**
  - Có bù trừ chéo giữa hai Sổ không.
  - Khóa Thành viên có khóa Sale không, và ngược lại.
  - FR-4 xét Sổ nào khi chặn xóa.
  - Ngưỡng thuế cộng dồn năm tính theo cá nhân hay theo từng Loại người nhận.
- **Đề xuất yêu cầu:**
  - Không bù trừ chéo giữa hai Sổ `[ASSUMPTION]`, vì là hai loại thu nhập.
  - Khóa Thành viên thì Hồ sơ Sale cũng bị khóa. Khóa Sale không khóa Thành viên.
  - FR-4 xét cả hai Sổ: Sổ nào âm cũng chặn xóa, và lựa chọn "nhận chi cuối" áp cho từng Sổ.
  - Ngưỡng cộng dồn năm tính theo cá nhân trên mọi Sổ, trừ khi Chính sách thuế khai khác.

#### G-24 — Mã sale thắng Link hoàn tiền chưa được công bố; Nhà bán có thể gán lại đơn trước khi khóa
- **Vị trí:** FR-102 (đơn có Mã sale thuộc về Sale của mã `[ASSUMPTION]`), FR-106 (nhập tay và tải file), FR-82, FR-37
- **Tình huống (9):** Thành viên bấm Link hoàn tiền, rồi nhập một Mã sale lấy từ trang coupon. Đơn thuộc về Sale, và Thành viên không được hoàn. Một trường hợp khác: Nhà bán dùng nhập tay hoặc tải file để đổi `click_id` hoặc Mã sale của một đơn đã có, gán đơn cho một Sale khác.
- **Chưa định nghĩa:** Cửa hàng hoàn tiền chưa cảnh báo Thành viên về quy tắc này. Nhà bán đổi quy đơn trước khóa thì bị chặn, ghi xung đột, hay được chấp nhận. FR-67 có cờ xung đột cho Thành viên, nhưng Mạng trực tiếp chưa có.
- **Đề xuất yêu cầu:**
  - Cửa hàng hoàn tiền của Nhà bán trực tiếp ghi: "Dùng mã giảm giá của người khác thì đơn không được hoàn tiền."
  - Sau khi đơn đã được quy, mọi thay đổi `click_id` hoặc Mã sale từ Nhà bán đều bị từ chối. Đơn được gắn cờ xung đột cho Quản lý Nhà bán trực tiếp, và Sale hoặc Thành viên bị ảnh hưởng nhận thông báo.

#### G-25 — Chính sách thuế đổi giữa năm với cơ sở cộng dồn; bản chụp Loại người nhận; nộp thuế
- **Vị trí:** FR-89, FR-96
- **Tình huống (11):**
  - Tháng 7 bật quy tắc khấu trừ theo cơ sở cộng dồn năm. Sale đã nhận 80 triệu đồng từ tháng 1 tới tháng 6 mà chưa bị khấu trừ.
  - Sale đổi loại từ cá nhân sang hộ kinh doanh sau thời điểm chốt.
- **Chưa định nghĩa:**
  - Có truy thu phần tháng 1 tới tháng 6 không.
  - Yêu cầu chi trả dùng Loại người nhận ở thời điểm chốt hay ở thời điểm duyệt.
  - Ai nộp số thuế đã khấu trừ, khi nào. Tài khoản Thuế khấu trừ phải nộp có được đối chiếu với tờ khai không. Người nhận có được cấp chứng từ khấu trừ không.
- **Đề xuất yêu cầu:**
  - Quy tắc cộng dồn năm chỉ khấu trừ trên phần chi từ Kỳ hiệu lực trở đi, không truy thu. Ngưỡng tính trên tổng năm.
  - Yêu cầu chi trả lưu bản chụp Loại người nhận ở thời điểm chốt. Đổi Loại người nhận sau thời điểm chốt thì yêu cầu bị hủy, như đổi Tài khoản nhận tiền.
  - FR-74 có báo cáo nộp thuế theo kỳ và chứng từ khấu trừ cho từng người nhận.
  - NFR-4 đối chiếu Thuế khấu trừ phải nộp với số đã nộp.

#### G-26 — Sale tự rời, hoặc quyết định của FR-72 với Bút toán sẽ khả dụng sau này
- **Vị trí:** FR-100, FR-72, FR-4, FR-113
- **Tình huống (12):** Sale bị khóa vĩnh viễn. Owner chọn "giữ để chi". Bút toán của Sale vẫn ở *Chờ nhãn hàng thanh toán* và chỉ khả dụng sau ba tháng. Một trường hợp khác: Sale tự đóng Hồ sơ Sale nhưng vẫn giữ tài khoản Thành viên.
- **Chưa định nghĩa:**
  - Sale bị khóa không được tạo Yêu cầu chi trả (FR-28). Vậy "giữ để chi" thực hiện bằng cách nào.
  - Quyết định có áp cho Bút toán chưa khả dụng không.
  - Chưa có luồng đóng Hồ sơ Sale, và chưa rõ Yêu cầu chi trả cuối của Sale có miễn ngưỡng 200.000đ như FR-4 không.
- **Đề xuất yêu cầu:**
  - "Giữ để chi" tạo một Yêu cầu chi trả cuối, miễn ngưỡng, cho mỗi lần có Bút toán khả dụng mới, và vẫn đi qua xác minh.
  - Quyết định của FR-72 áp cho cả Bút toán đang chờ và *Chờ nhãn hàng thanh toán*.
  - Thêm luồng "Đóng Hồ sơ Sale", dùng các lựa chọn của FR-4 cho Sổ hoa hồng sale.

#### G-27 — Sổ cái thiếu bút toán đối ứng lúc tạo đơn và thiếu một số tài khoản
- **Vị trí:** NFR-4 (Phải trả Sale có phân hệ "chờ duyệt"), addendum K.9 (chỉ ghi bút toán từ lúc Đã duyệt), FR-112 (Bút toán Hoa hồng sale sinh ngay khi đơn được ghi nhận)
- **Tình huống (15):** Lúc tạo đơn, Sổ hoa hồng sale có Bút toán chờ duyệt, nhưng sổ cái không có bút toán đối ứng.
- **Chưa định nghĩa:**
  - Bút toán đối ứng của Phải trả Sale (chờ duyệt).
  - Thiếu các tài khoản: tiền chưa xác định hoặc chờ hoàn trả, Phải trả Nhà bán (trả thừa, hoàn số dư), Doanh thu chưa thực hiện nếu kế toán yêu cầu, Thuế GTGT đầu ra (G-12).
  - Chưa có khóa kỳ kế toán, nên báo cáo tháng cũ có thể đổi.
- **Đề xuất yêu cầu:**
  - Bổ sung K.9 bút toán lúc tạo đơn: Nợ Phải thu Nhà bán trực tiếp (dự tính), hoặc phần tạm giữ / Có Phải trả Sale (chờ duyệt).
  - Bổ sung các tài khoản nêu trên vào NFR-4.
  - Thêm khóa kỳ hằng tháng: sau khi khóa, điều chỉnh của kỳ cũ ghi vào kỳ hiện tại.

#### G-28 — Kết quả Q31 có thể làm thay đổi bản chất pháp lý của dòng tiền
- **Vị trí:** §9.3 ĐK-12 và ĐK-13, §7, FR-111, §13 Q30 và Q31
- **Tình huống (14):** Tư vấn thuế trả lời "chỉ xuất hóa đơn trên Phí". Khi đó Hoa hồng gốc là tiền nền tảng nhận rồi chi lại cho Sale, rất gần định nghĩa thu hộ, chi hộ.
- **Chưa định nghĩa:** PRD chưa nối kết quả ĐK-13 với ĐK-12 và R-26.
- **Đề xuất yêu cầu:** Ghi ở §9.3: nếu Q31 trả lời "chỉ trên Phí", thì ĐK-12 phải được đánh giá lại cho **cả** Hợp đồng đối soát, không chỉ cho Tài khoản trả trước, trước khi lập hóa đơn đầu tiên.

#### G-29 — Ngưỡng duyệt Giao dịch bù trừ và quy tắc "liên quan" chưa áp cho Nhà bán trực tiếp
- **Vị trí:** §4.2 (ma trận bổ sung: Kế toán công nợ duyệt "dưới ngưỡng tự duyệt Điều chỉnh"; ngưỡng tính "cho một Thành viên"), FR-59 (Thành viên liên quan)
- **Tình huống (10, 3):** Giao dịch bù trừ của một Nhà bán ảnh hưởng nhiều Sale. Ngưỡng 200.000đ/500.000đ tính cho Nhà bán, cho Sale, hay cho từng Bút toán. Một Tài khoản quản trị là người nhà của Chủ Nhà bán, hoặc là chính một Sale.
- **Chưa định nghĩa:** Cách tính ngưỡng cho Giao dịch bù trừ. Khái niệm "Nhà bán trực tiếp liên quan" và "Sale liên quan" với Tài khoản quản trị.
- **Đề xuất yêu cầu:**
  - Ngưỡng tự duyệt Giao dịch bù trừ là ngưỡng riêng, tính theo Nhà bán trực tiếp và cộng dồn 30 ngày.
  - Mở rộng FR-59: Tài khoản quản trị khai và bị chặn thao tác với Nhà bán trực tiếp và Sale liên quan tới mình (sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền).

### Thấp

#### G-30 — Tạm giữ khi giá trị đơn tăng trước khóa; mốc ghi Phải thu; điều kiện dừng
- **Vị trí:** FR-109, §3 (Phải thu Nhà bán trực tiếp gồm "phần đơn Đã duyệt mà Số dư trả trước không đủ"), FR-99 (dừng khi phần còn dùng được "bằng 0")
- **Chưa định nghĩa:**
  - Định nghĩa ở §3 ghi Phải thu lúc đơn Đã duyệt, còn FR-109 ghi Phải thu lúc tạm giữ.
  - Giá trị đơn tăng trước khóa thì phần tạm giữ có được tăng không.
  - Chiến dịch chỉ dừng khi phần còn dùng được bằng đúng 0. Còn 1.000đ thì Chiến dịch chưa dừng, dù không đủ cho đơn nào.
- **Đề xuất yêu cầu:**
  - Thống nhất: phần thiếu ghi Phải thu dự tính lúc tạm giữ, và chốt lúc Đã duyệt.
  - Mỗi lần tính lại thì điều chỉnh phần tạm giữ.
  - Chiến dịch dừng khi phần còn dùng được nhỏ hơn Tổng Nhà bán trả trung bình của một đơn.

#### G-31 — Ngoại tệ trong postback của Mạng trực tiếp
- **Vị trí:** FR-103 (có trường `currency`), FR-24 (Tỉ giá quy đổi cho Chương trình trả bằng ngoại tệ)
- **Chưa định nghĩa:** Nhà bán trực tiếp báo đơn bằng USD thì Hoa hồng gốc, Phí, phần tạm giữ và hóa đơn quy đổi thế nào, theo tỉ giá ngày nào.
- **Đề xuất yêu cầu:** Mạng trực tiếp chỉ nhận VND ở bản đầu `[ASSUMPTION]`. Postback có tiền tệ khác bị từ chối kèm lý do. Hoặc áp FR-24, với tỉ giá chốt lúc khóa đơn.

#### G-32 — Số dư trả trước không ai nhận
- **Vị trí:** FR-109
- **Chưa định nghĩa:** Nhà bán ngừng hoạt động, không chấm dứt hợp đồng, không liên lạc được. Số dư trả trước và nghĩa vụ hoàn kéo dài vô hạn.
- **Đề xuất yêu cầu:** Nhà bán không có đơn và không đăng nhập trong 12 tháng thì được nhắc. Sau đó Owner quyết định chấm dứt hợp đồng và hoàn theo G-02 và G-14. Hệ quả pháp lý cần luật sư xác nhận (§13).

#### G-33 — Nhà bán trả sau có số dư có khi không còn hóa đơn kế tiếp
- **Vị trí:** FR-108 (Giao dịch bù trừ "ghi vào hóa đơn kế tiếp"), FR-110
- **Chưa định nghĩa:** Nhà bán trả sau đã chấm dứt, rồi được duyệt một Giao dịch bù trừ có lợi cho Nhà bán. Không còn hóa đơn kế tiếp để trừ.
- **Đề xuất yêu cầu:** Số dư có của Nhà bán trả sau không còn hóa đơn mở được hoàn theo G-02.

## 4. Phần đã định nghĩa tốt (không cần sửa)

- Chi Hoa hồng sale chỉ sau khi Chủ hệ thống đã nhận tiền, với trạng thái *Chờ nhãn hàng thanh toán* hiển thị cho Sale (FR-25, FR-113).
- Phí chốt theo Thời điểm đặt đơn, tính lại theo cùng phiên bản khi giá trị đơn đổi trước khóa (FR-94, FR-95).
- Hoa hồng sale không âm khi Phí phía Sale lớn hơn Hoa hồng gốc. Phí gói nâng cấp không tạo số dư âm (FR-95, FR-113).
- Quy đơn last click, Mã sale ưu tiên, chống trùng theo (Nhà bán, mã đơn, mã dòng). Mỗi đơn thuộc đúng một Sub_id, nên không chi hai lần (FR-102, FR-103, FR-112).
- Chính sách thuế đổi giữa lúc tạo yêu cầu và lúc duyệt lô thì yêu cầu được tính lại và chuyển sang Cần xác minh lại (FR-89).
- Khóa chi, Bút toán bất biến, Bút toán đảo, idempotent theo cặp (Sổ, Kỳ chi trả), kiểm tên chủ tài khoản lúc chuyển, và đối chiếu sao kê chi (FR-28, FR-29, FR-90).
- Khớp tay khoản nạp và thanh toán cần một tài khoản thứ hai xác nhận. Người đề xuất Giao dịch bù trừ, Hạn mức công nợ và hoàn số dư không tự duyệt (§4.2).

## 5. Thứ tự xử lý đề xuất

1. G-01, G-02: thêm FR "Đối chiếu tiền vào" và FR "Yêu cầu hoàn tiền cho Nhà bán trực tiếp", trước khi bật Mạng trực tiếp thu tiền thật.
2. G-05, G-09, G-03: quy tắc phân bổ tiền, chuyển hình thức thu tiền, và nợ của Nhà bán trả trước. Đây là các quy tắc kiến trúc sổ cái phụ thuộc vào.
3. G-07, G-08, G-10, G-11: chốt mặc định của Điều khoản Sale và hợp đồng Nhà bán trực tiếp (§13 Q42), cùng lúc với luật sư.
4. G-12, G-28: chốt quy ước GTGT với kế toán, cùng ĐK-13.
5. Các mục Trung bình và Thấp: gom vào lần cập nhật PRD kế tiếp.
