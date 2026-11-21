---
title: Review dòng tiền & kiểm soát — PRD Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
reviewed: prd.md (updated 2026-11-18), addendum.md (updated 2026-11-18)
date: 2026-11-18
scope: §3 (Sổ hoàn tiền, Bút toán), §4.2, FR-20–23, FR-24–30, FR-89, FR-31–37, FR-38–40, FR-85, FR-87, FR-70–72, FR-73–75, NFR
---

# Review dòng tiền & kiểm soát

## 1. Kết luận

PRD đã có khung kiểm soát tốt cho luồng tiền chính: Bút toán chỉ thêm, hai bước xác minh và phê duyệt, Chính sách có phiên bản, có Nhật ký kiểm toán. Nhưng các nhánh ngoại lệ, nơi tiền thật bị mất, phần lớn chưa được định nghĩa: thu hồi sau khi đã chi, chi trùng, đổi tài khoản giữa chừng, đơn giả qua postback, tỉ giá, kênh trả thiếu. Thêm nữa, vài quyền cấu hình cho phép một người vượt qua nguyên tắc tách quyền. **Chưa nên chuyển sang kiến trúc và chia story cho §5.6–§5.9 trước khi xử lý các mục Nghiêm trọng và Cao.**

| Mức độ | Số lượng |
|---|---|
| Nghiêm trọng (critical) | 4 |
| Cao (high) | 12 |
| Trung bình (medium) | 14 |
| Thấp (low) | 4 |
| **Tổng** | **34** |

## 2. Đi qua các kịch bản

| # | Kịch bản | PRD đã định nghĩa | Còn thiếu | Mục |
|---|---|---|---|---|
| 1 | Đơn đã duyệt, đã chi, bị thu hồi sau vài tháng | Bút toán Điều chỉnh âm, Số dư được âm, bù dần (FR-26) | Không có hạn thu hồi, cách thu nợ, xóa nợ, thuế đã khấu trừ, Bút toán phái sinh, đóng tài khoản | MF-05, MF-06, MF-11 |
| 2 | Hoa hồng USD, tỉ giá đổi giữa lúc ước tính và lúc duyệt | Lưu tiền tệ gốc và VND (FR-21); ước tính theo "tỉ giá cấu hình" (FR-7) | Nguồn tỉ giá, ngày chốt, ai cấu hình, có tính lại không, thu hồi theo tỉ giá nào | MF-07 |
| 3 | Phiên bản Chính sách đổi giữa chừng một đơn | Theo thời điểm đặt đơn (FR-24, §5.8) | Lấy giờ đặt đơn từ đâu, múi giờ của kênh, phê duyệt hồi tố, Lĩnh vực có nhiều mốc ngày | MF-19 |
| 4 | Thưởng giới thiệu cho đơn bị hủy về sau | Bút toán bị hủy hoặc điều chỉnh (FR-39) | Quy tắc "đơn Đã duyệt đầu tiên" khi đơn đầu bị hủy; thời điểm sinh Bút toán; trần theo tháng | MF-20 |
| 5 | Chi trả tới sai tài khoản | Thành viên khai sai thì tự chịu (FR-2); Chuyển thất bại thì hoàn về số dư (FR-29) | Lỗi thao tác của Kế toán, ngân hàng hoàn tiền sau khi đã ghi Đã chuyển, đổi tài khoản khi yêu cầu đang mở | MF-03, MF-14 |
| 6 | Một lần chuyển bị đánh dấu Đã chuyển hai lần | Không có | Mã giao dịch duy nhất, chống nhập trùng, đối chiếu sao kê, thu hồi tiền chi thừa | MF-02 |
| 7 | Hai Yêu cầu chi trả cùng lúc | Tối đa một yêu cầu đang mở; khóa số tiền (FR-28) | Tính nguyên tử, thu hồi xảy ra trong lúc đang chi, thay đổi Lô chi trả | MF-06, MF-23 |
| 8 | Số dư âm và đóng tài khoản | Chặn xóa khi còn số dư dương hoặc chờ duyệt (FR-4) | Số dư âm có cho xóa không; số dư nhỏ hơn ngưỡng chi thì không rút được mà cũng không xóa được | MF-05, MF-22 |
| 9 | Chia nhỏ yêu cầu để né ngưỡng thuế | Cảnh báo khi tổng các yêu cầu trong ngày vượt ngưỡng (FR-89) | Chỉ xét trong ngày; chỉ cảnh báo; Chi trả ghi số gộp hay ròng; mã số thuế | MF-11 |
| 10 | Chương trình chuyển Cho phép → Cấm khi còn đơn chờ | Cấm thì không ghi Bút toán Hoàn tiền đơn (FR-85) | Bút toán đang chờ, Lượt chuyển đổi đã sinh, đơn đồng bộ về sau | MF-09 |
| 11 | Kế toán đồng thời giữ vai trò phê duyệt | Người xác minh không phê duyệt cùng yêu cầu (§4.2) | Super Admin tự gán Owner; người nhập đơn cũng phê duyệt chi; nhân viên đồng thời là Thành viên | MF-04, MF-10, MF-13 |
| 12 | Đơn chưa quy được, về sau được ghép | Danh sách Đơn chưa quy được; CSKH đề xuất, Kế toán duyệt (FR-21, FR-67) | Bằng chứng bắt buộc, chống nhận đơn của người khác, trùng khi đơn đồng bộ lại có Sub_id | MF-24 |
| 13 | Kênh affiliate trả thiếu so với tổng Hoa hồng đã duyệt | Hiện chênh lệch (FR-23) | Xử lý chênh lệch, phân bổ, khoản bù trừ gộp, ảnh hưởng tới Điều kiện khả dụng | MF-08 |

## 3. Phát hiện chi tiết

### Nghiêm trọng

#### MF-01 — Postback và kênh nhập đơn không được xác thực, nên có thể tạo đơn giả rồi được chi tiền
- **Mức độ:** Nghiêm trọng
- **Vị trí:** FR-20 ("postback được xử lý ngay"), FR-86 (Bộ kết nối chung: "URL nhận postback chung với bảng ánh xạ trường"), FR-25 (mặc định khả dụng khi "kênh affiliate đã duyệt"), NFR-5.
- **Kịch bản:** Kẻ gian biết URL postback chung, gửi postback giả với Sub_id của chính mình, trạng thái "approved", hoa hồng lớn. Hệ thống tạo Đơn ghi nhận và Bút toán, Bút toán đạt Điều kiện khả dụng ngay, rồi Thành viên tạo Yêu cầu chi trả. Khi xác minh, Kế toán chỉ thấy "danh sách Bút toán cấu thành" (FR-29), và tất cả trông hợp lệ.
- **Chưa định nghĩa:**
  - xác thực postback (chữ ký, secret, danh sách IP cho phép);
  - đơn chỉ đến từ postback có cần khớp với báo cáo kéo về (pull) trước khi khả dụng không;
  - giới hạn giá trị bất thường cho mỗi đơn.
- **Đề xuất yêu cầu:**
  - "Mọi postback phải được xác thực theo cơ chế Bộ kết nối khai báo (chữ ký HMAC, token bí mật hoặc IP allowlist). Postback không xác thực bị từ chối và ghi log."
  - "Với Chương trình có API báo cáo, một Đơn ghi nhận chỉ đạt Điều kiện khả dụng khi trạng thái Đã duyệt đã được xác nhận bằng báo cáo kéo từ kênh. Postback chỉ tạo hoặc cập nhật trạng thái Chờ duyệt."
  - "Đơn có Hoa hồng vượt ngưỡng cấu hình (theo Chương trình), hoặc vượt Trần hoa hồng đã khai, tự gắn cờ cho Kiểm soát rủi ro."

#### MF-02 — Chi trùng: đánh dấu Đã chuyển hai lần, hoặc thực tế chuyển hai lần
- **Mức độ:** Nghiêm trọng
- **Vị trí:** FR-29, FR-30 ("nhập hàng loạt từ file kết quả"), NFR-4 (chỉ nói tới idempotent cho "sự kiện đồng bộ").
- **Kịch bản:**
  - (a) Kế toán nhập lại cùng file kết quả, hoặc hai Kế toán cùng đánh dấu một yêu cầu, nên hệ thống sinh hai Bút toán Chi trả.
  - (b) Kế toán chuyển hai lần ngoài ngân hàng, nhưng trong hệ thống chỉ ghi một lần. Không có gì phát hiện ra việc này.
  - (c) Kế toán ghi một mã giao dịch bịa ra.
- **Chưa định nghĩa:**
  - tính duy nhất của mã giao dịch ngân hàng;
  - tính idempotent của thao tác đổi trạng thái chi trả;
  - đối chiếu sao kê tài khoản ngân hàng của Chủ hệ thống với các Bút toán Chi trả;
  - quy trình thu hồi tiền đã chi thừa.
- **Đề xuất yêu cầu:**
  - "Mỗi Yêu cầu chi trả chỉ sinh tối đa một Bút toán Chi trả. Mã giao dịch ngân hàng là duy nhất trong toàn hệ thống. Đánh dấu lại hoặc nhập trùng trả về kết quả cũ, không sinh Bút toán mới."
  - "Kế toán nhập sao kê ngân hàng (file của ngân hàng) theo kỳ. Hệ thống khớp từng dòng ghi nợ với Yêu cầu chi trả qua mã yêu cầu trong nội dung chuyển khoản, rồi báo các trường hợp: chuyển không có yêu cầu, chuyển trùng, lệch số tiền, yêu cầu Đã chuyển mà không thấy trên sao kê. Yêu cầu chỉ sang Hoàn tất khi đã khớp sao kê."
  - "Tiền chi thừa được ghi bằng Bút toán Điều chỉnh âm, có người duyệt, và đi theo quy trình thu nợ ở MF-05."

#### MF-03 — Đổi Tài khoản nhận tiền khi Yêu cầu chi trả đang mở
- **Mức độ:** Nghiêm trọng
- **Vị trí:** FR-3 (chỉ chặn *tạo* yêu cầu mới trong 48 giờ), FR-28, FR-30 (file chuyển khoản lấy "số tài khoản" mà không nói lấy từ đâu).
- **Kịch bản:** Kẻ gian chiếm tài khoản Thành viên khi Thành viên đang có một Yêu cầu chi trả ở trạng thái Đã xác minh hoặc Đã phê duyệt, rồi đổi Tài khoản nhận tiền. Nếu file chuyển khoản lấy tài khoản hiện tại, tiền đi tới tài khoản kẻ gian mà không bị chặn 48 giờ. Ngược lại, nếu file đã xuất trước khi đổi, Kế toán có thể chuyển tới tài khoản cũ trong khi Thành viên đã báo tài khoản đó sai.
- **Chưa định nghĩa:**
  - Yêu cầu chi trả có chốt (snapshot) Tài khoản nhận tiền không;
  - đổi tài khoản thì yêu cầu đang mở xử lý thế nào;
  - tài khoản mới có bị kiểm tra khớp tên như FR-2 không.
- **Đề xuất yêu cầu:**
  - "Yêu cầu chi trả chốt Tài khoản nhận tiền tại lúc tạo. File chuyển khoản và mã QR dùng bản chốt này."
  - "Đổi Tài khoản nhận tiền khi có Yêu cầu chi trả chưa Đã chuyển thì yêu cầu đó tự chuyển sang Bị từ chối với lý do 'Tài khoản nhận tiền đã thay đổi', số tiền trả về Số dư khả dụng, và file hoặc QR đã xuất cho yêu cầu đó bị vô hiệu."
  - "Tài khoản mới cũng được kiểm tra khớp tên như FR-2. Yêu cầu chi trả đầu tiên tới tài khoản mới luôn qua xác minh thủ công."

#### MF-04 — Super Admin tự gán được Vai trò Owner hoặc Kế toán, làm vô hiệu nguyên tắc tách quyền
- **Mức độ:** Nghiêm trọng
- **Vị trí:** §4.2 (ma trận: "Quản lý Tài khoản quản trị & Vai trò" có cả Super Admin), FR-59, FR-61.
- **Kịch bản:** Super Admin tạo một Tài khoản quản trị mới (hoặc dùng chính tài khoản mình) và gán Vai trò Owner. Từ đó người này phê duyệt được Lô chi trả và Chính sách. FR-61 chỉ giới hạn *Quyền* nào thuộc Vai trò Owner, không giới hạn *ai* được gán Vai trò Owner. Giả định "Super Admin không có quyền phê duyệt chi trả" vì vậy không có tác dụng.
- **Chưa định nghĩa:** ai được gán hoặc gỡ Vai trò Owner, Kế toán và các Vai trò có Quyền tài chính; có cần người thứ hai duyệt không.
- **Đề xuất yêu cầu:**
  - "Chỉ Owner hiện tại mới gán hoặc gỡ được Vai trò Owner. Mọi lần gán, gỡ hoặc sửa một Vai trò có Quyền tài chính (xác minh, phê duyệt, ghi nhận chuyển khoản, duyệt Điều chỉnh, xem Tài khoản nhận tiền đầy đủ) cần Owner duyệt, có hiệu lực sau một thời gian chờ cấu hình được, và gửi thông báo tới mọi Owner."
  - "Không Tài khoản quản trị nào tự gán Vai trò cho chính mình."

### Cao

#### MF-05 — Thu hồi sau khi đã chi: số dư âm không có điểm kết thúc
- **Mức độ:** Cao
- **Vị trí:** FR-26, FR-4, FR-72, §3 (các loại Bút toán), §13 Q15.
- **Kịch bản:** Đơn 300.000đ hoàn tiền Đã duyệt, đã chi, đã Hoàn tất. Năm tháng sau, Shopee thu hồi. Số dư khả dụng của Thành viên thành −300.000đ. Thành viên không mua thêm nữa, hoặc yêu cầu xóa tài khoản.
- **Chưa định nghĩa:**
  - kênh được thu hồi trong bao lâu sau khi duyệt; sau hạn đó hệ thống có còn nhận thu hồi không;
  - có quy trình đòi Thành viên hoàn trả không, hay chỉ bù dần;
  - xóa nợ (write-off): ai duyệt, dùng loại Bút toán nào, ghi nhận chi phí ở đâu;
  - Số dư âm có bù vào Thưởng giới thiệu hay Thưởng khuyến mại không, có bù vào Số dư chờ duyệt không;
  - FR-4 chỉ chặn xóa tài khoản khi còn số dư *dương*. Số dư âm có cho xóa không? Xóa xong đăng ký lại bằng số điện thoại đã ẩn danh có được không?
  - thuế đã khấu trừ trên khoản bị thu hồi xử lý ra sao (xem MF-11).
- **Đề xuất yêu cầu:**
  - "Mỗi Chương trình khai 'thời hạn thu hồi tối đa'. Thu hồi đến sau hạn này vẫn được ghi nhận ở phía Chủ hệ thống, nhưng chỉ trừ vào Thành viên khi Owner duyệt."
  - "Thêm loại Bút toán *Xóa nợ*. Số dư âm quá N ngày mà không được bù thì vào hàng đợi xóa nợ, Owner duyệt, và ghi vào báo cáo tổn thất."
  - "Tài khoản có Số dư khả dụng âm không xóa được và không dùng được Mã giới thiệu. Thông tin định danh (số điện thoại, Tài khoản nhận tiền) của tài khoản đã xóa mà còn nợ được giữ dạng băm để chặn đăng ký lại."
  - "Điều khoản sử dụng ghi rõ Thành viên có nghĩa vụ hoàn trả khoản bị thu hồi."

#### MF-06 — Thu hồi hoặc cờ rủi ro xuất hiện khi Yêu cầu chi trả đang được xử lý (xác minh đã cũ)
- **Mức độ:** Cao
- **Vị trí:** FR-28, FR-29, FR-26, FR-70, FR-72.
- **Kịch bản:** Yêu cầu chi trả 500.000đ đã Đã xác minh và Đã phê duyệt. Trước khi Kế toán chuyển khoản, một đơn cấu thành số dư bị thu hồi (Số dư khả dụng thành âm), hoặc Thành viên bị gắn cờ liên kết tài khoản. Lô chi trả vẫn đi tiếp, và tiền được chi cho khoản đã mất.
- **Chưa định nghĩa:**
  - có kiểm tra lại ngay trước khi chuyển không;
  - Owner có rút được một yêu cầu ra khỏi Lô chi trả đã phê duyệt không;
  - FR-28 chặn *tạo* yêu cầu khi bị cờ hoặc khóa, nhưng yêu cầu *đang mở* thì sao.
- **Đề xuất yêu cầu:**
  - "Khi có thu hồi, cờ gian lận, khóa Thành viên hoặc đổi Tài khoản nhận tiền, mọi Yêu cầu chi trả chưa Đã chuyển của Thành viên đó tự chuyển về trạng thái *Cần xác minh lại*. Yêu cầu bị gỡ khỏi Lô chi trả, và file hoặc QR đã xuất bị vô hiệu."
  - "Ngay trước khi cho đánh dấu Đã chuyển, hệ thống kiểm tra lại: Số dư khả dụng sau khi trừ yêu cầu không âm, không có cờ, không bị khóa."

#### MF-07 — Tỉ giá cho Chương trình trả bằng ngoại tệ
- **Mức độ:** Cao
- **Vị trí:** FR-7 ("tỉ giá cấu hình"), FR-21 (tiền tệ gốc và VND), FR-24, FR-26, FR-85 ("tiền tệ mà kênh trả"), addendum §I (du lịch trả USD).
- **Kịch bản:** Đặt phòng qua Agoda, Hoa hồng 20 USD. Khi ước tính, tỉ giá là 25.000; khi đơn được duyệt 4 tháng sau là 26.000; khi kênh trả tiền là 25.500. Sau đó đơn bị thu hồi khi tỉ giá là 27.000.
- **Chưa định nghĩa:**
  - nguồn tỉ giá (ngân hàng nào, mua hay bán, nhập tay hay tự lấy);
  - ngày chốt cho Bút toán (ngày đặt, ngày duyệt hay ngày nhận tiền);
  - Bút toán có được tính lại theo tỉ giá trước Điều kiện khả dụng không (FR-24 chỉ nói "Hoa hồng thực tế thay đổi");
  - thu hồi trừ theo số VND đã ghi hay quy đổi lại;
  - chênh lệch tỉ giá thuộc về ai;
  - Trần hoa hồng tính theo tiền tệ nào;
  - ai có quyền cấu hình tỉ giá (ma trận §4.2 không có dòng này).
- **Đề xuất yêu cầu:**
  - "Mỗi Đơn ghi nhận lưu Hoa hồng theo tiền tệ gốc. Bút toán Hoàn tiền đơn quy đổi theo tỉ giá chốt tại [ngày duyệt / ngày đặt — anh chọn], từ nguồn tỉ giá cấu hình, và lưu tỉ giá, nguồn, thời điểm."
  - "Sau khi chốt, biến động tỉ giá không đổi Bút toán của Thành viên. Chênh lệch tỉ giá giữa ngày chốt và ngày nhận tiền thuộc Chủ hệ thống."
  - "Thu hồi trừ đúng số VND đã ghi cho phần tương ứng."
  - "Thêm Quyền 'Quản lý tỉ giá' vào ma trận. Mọi thay đổi tỉ giá nhập tay được ghi Nhật ký kiểm toán."

#### MF-08 — Kênh affiliate trả ít hơn tổng Hoa hồng đã duyệt
- **Mức độ:** Cao
- **Vị trí:** FR-23 (chỉ hiện chênh lệch), FR-25 (lựa chọn "Chủ hệ thống đã nhận tiền cho kỳ đối soát"), addendum §B (Bị thu hồi qua "khoản bù trừ", cơ chế chưa xác minh).
- **Kịch bản:** AccessTrade báo 1.000 đơn Đã duyệt với tổng 12.000.000đ nhưng chỉ trả 10.500.000đ. Nguyên nhân có thể là bù trừ thu hồi gộp không kèm mã đơn, thuế 5% kênh khấu trừ, phí, ngưỡng tối thiểu dời sang kỳ sau, hoặc kênh tính sai.
- **Chưa định nghĩa:**
  - khái niệm "kỳ đối soát" và cách gán đơn vào kỳ;
  - với lựa chọn 2 của FR-25, kênh trả một phần thì Bút toán nào được khả dụng;
  - khoản bù trừ gộp không có mã đơn thì phân bổ cho Thành viên hay Chủ hệ thống chịu;
  - phân biệt chênh lệch dự kiến (thuế, phí) và chênh lệch bất thường;
  - ai ghi nhận "đã nhận tiền", và có người duyệt không (thao tác này mở khóa Số dư của nhiều Thành viên);
  - kênh trả thừa thì xử lý ra sao.
- **Đề xuất yêu cầu:**
  - "Thêm thực thể Kỳ đối soát cho từng Chương trình: danh sách đơn, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí), chênh lệch còn lại."
  - "Chênh lệch có mã đơn thì xử lý như thu hồi theo đơn (FR-26). Chênh lệch không có mã đơn thì mặc định Chủ hệ thống chịu, ghi vào báo cáo tổn thất. Chỉ phân bổ cho Thành viên khi Owner duyệt và có căn cứ."
  - "Ghi nhận 'đã nhận tiền' cho một Kỳ đối soát cần Kế toán nhập và Owner xác nhận. Khi đã nhận đủ, Bút toán của kỳ mới khả dụng theo lựa chọn 2 của FR-25. Khi nhận một phần, chỉ các đơn được kênh xác nhận đã trả mới khả dụng."
  - "Chênh lệch bất thường vượt ngưỡng phần trăm thì gửi cảnh báo tới Owner và Kế toán."

#### MF-09 — Chương trình chuyển từ Cho phép sang Cấm hoặc Chưa rõ khi còn đơn đang chờ
- **Mức độ:** Cao
- **Vị trí:** FR-85, FR-24, FR-81, §7.
- **Kịch bản:** Chương trình X đang Cho phép. Thành viên đã bấm 2.000 Lượt chuyển đổi, có 500 Bút toán đang chờ duyệt. Kênh báo cấm cashback, Admin chuyển sang Cấm. Đơn của các Lượt chuyển đổi cũ tiếp tục được đồng bộ về trong 7 ngày cookie, và kênh có thể thu hồi toàn bộ hoa hồng của các đơn đó.
- **Chưa định nghĩa:**
  - Bút toán đang chờ có bị hủy không;
  - đơn đến sau thời điểm chuyển, từ Lượt chuyển đổi tạo trước đó, có sinh Bút toán không (FR-85 nói "không ghi Bút toán", FR-24 nói theo thời điểm đặt đơn);
  - Thành viên được thông báo thế nào;
  - chuyển sang Cấm có cần duyệt không (chiều ngược lại cần Owner duyệt);
  - mốc thời điểm có hiệu lực.
- **Đề xuất yêu cầu:**
  - "Quyền hoàn tiền có lịch sử với thời điểm hiệu lực. Đơn được xét theo Quyền hoàn tiền tại thời điểm *đặt đơn*, như Chính sách."
  - "Khi chuyển sang Cấm, Owner chọn một trong hai: (a) giữ Bút toán của đơn đặt trước thời điểm hiệu lực, hoặc (b) hủy chúng nếu điều khoản kênh yêu cầu. Trường hợp (b) tạo Bút toán đảo kèm lý do và thông báo cho Thành viên."
  - "Chuyển sang Cấm có hiệu lực ngay, không cần chờ duyệt, nhưng Owner nhận thông báo và quyết định (a) hay (b) trong N ngày."

#### MF-10 — Cấu hình ảnh hưởng trực tiếp tới tiền mà không có người duyệt thứ hai
- **Mức độ:** Cao
- **Vị trí:** FR-22 và FR-85 (bảng ánh xạ trạng thái do Admin vận hành sửa), FR-25 (Super Admin đổi Điều kiện khả dụng), FR-86 (Kế toán tải file đối soát tạo Đơn ghi nhận), FR-69 và FR-87 (Kế toán sửa tỉ lệ và quy tắc hoa hồng), FR-20 (chạy lại đồng bộ), §4.2.
- **Kịch bản:**
  - Admin vận hành ánh xạ nhầm (hoặc cố ý) trạng thái "pending" của kênh sang Đã duyệt. Hàng nghìn Bút toán khả dụng ngay.
  - Một Kế toán tải file đối soát tự soạn cho Chương trình dùng nhập file, tạo đơn cho tài khoản người thân. Một Kế toán khác xác minh, Owner phê duyệt lô mà không thấy nguồn đơn là file tay.
  - Nguyên tắc tách quyền ở §4.2 chỉ bao phủ cặp xác minh và phê duyệt, không bao phủ cặp *người tạo nguồn tiền* và *người chi*.
- **Chưa định nghĩa:** các thay đổi trên có cần người duyệt thứ hai không; ma trận §4.2 không có dòng cho các Quyền: ánh xạ trạng thái, Điều kiện khả dụng, nhập file đơn, tỉ giá, quy tắc thuế, ghi nhận kênh đã trả, Quyền hoàn tiền, xóa nợ.
- **Đề xuất yêu cầu:**
  - "Các thay đổi sau là *thay đổi cấu hình tài chính*: ánh xạ trạng thái, Điều kiện khả dụng, Mô hình hoa hồng (khi hệ thống tự tính Hoa hồng), tỉ giá, quy tắc thuế, Quyền hoàn tiền. Thay đổi cấu hình tài chính cần một người khác duyệt (Owner), có hiệu lực từ thời điểm duyệt, và không áp dụng ngược cho đơn đã khả dụng."
  - "Mỗi file đối soát tải lên có trạng thái Chờ duyệt. Người duyệt không được là người tải lên. Đơn ghi nhận từ file mang nhãn nguồn, và nhãn này hiện khi xác minh chi trả."
  - "Bổ sung các Quyền trên vào ma trận §4.2."

#### MF-11 — Khấu trừ thuế TNCN: cách ghi sổ, chia nhỏ yêu cầu, định danh thuế
- **Mức độ:** Cao
- **Vị trí:** FR-89, FR-29, FR-74, §3 (các loại Bút toán), §7, §13 Q2.
- **Kịch bản:**
  - (a) Thành viên có 12.000.000đ, tạo yêu cầu 4.900.000đ hôm nay, nhận xong lại tạo yêu cầu 4.900.000đ hôm sau. Tách qua nhiều ngày thì không bị cảnh báo. FR-28 chỉ giới hạn một yêu cầu *đang mở*, nên tách tuần tự là được.
  - (b) Yêu cầu 6.000.000đ, khấu trừ 600.000đ, chuyển 5.400.000đ. Bút toán Chi trả ghi 5.400.000đ hay 6.000.000đ? Nếu ghi 5.400.000đ thì 600.000đ vẫn nằm trong Số dư khả dụng và rút lại được.
  - (c) Quy tắc thuế được bật sau khi yêu cầu được tạo nhưng trước khi chuyển.
  - (d) Đơn bị thu hồi sau khi đã khấu trừ và nộp thuế.
  - (e) Kê khai khấu trừ cần mã số thuế hoặc số định danh của người nhận, nhưng PRD không thu thông tin này (eKYC chưa làm).
- **Chưa định nghĩa:** loại Bút toán cho phần khấu trừ, phiên bản quy tắc dùng ở thời điểm nào, cửa sổ gộp ngưỡng, chứng từ khấu trừ gửi Thành viên, dữ liệu định danh thuế.
- **Đề xuất yêu cầu:**
  - "Khi có khấu trừ, hệ thống sinh hai Bút toán: Chi trả (số thực chuyển) và *Khấu trừ thuế* (số khấu trừ). Tổng hai Bút toán bằng số tiền yêu cầu."
  - "Quy tắc thuế áp dụng theo phiên bản có hiệu lực tại thời điểm *phê duyệt* Lô chi trả. Nếu số khấu trừ khác số Thành viên đã thấy, yêu cầu quay về để Thành viên xác nhận lại."
  - "Cửa sổ gộp ngưỡng cấu hình được (ngày, tuần, tháng hoặc lũy kế năm), theo ý kiến kế toán ở Q2. Khi bật, hệ thống tự khấu trừ theo tổng gộp, không chỉ cảnh báo."
  - "Thuế đã khấu trừ không hoàn lại khi thu hồi. Thu hồi trừ theo số gộp đã ghi cho Thành viên."
  - "Trước khi quy tắc thuế được bật, Thành viên có tổng chi lũy kế năm từ ngưỡng trở lên phải khai số định danh cá nhân hoặc mã số thuế. Hệ thống xuất chứng từ khấu trừ thuế cho Thành viên."

#### MF-12 — Không có trần tổng chi cho mỗi đơn: Tỉ lệ chia, Thưởng giới thiệu và Thưởng khuyến mại cộng lại có thể vượt Hoa hồng
- **Mức độ:** Cao
- **Vị trí:** FR-31 (Tỉ lệ chia 0–100%), FR-32, FR-33(c) ("X% Hoa hồng affiliate", tức tính trên tổng Hoa hồng chứ không phải phần giữ lại), giả định "trích từ phần giữ lại" của FR-33, FR-35.
- **Kịch bản:** Tỉ lệ chia 80%, Chính sách giới thiệu (c) là 25%, cộng thêm Thưởng khuyến mại "tăng Tỉ lệ chia" 10% cho ngành. Mỗi đơn Chủ hệ thống chi 115% Hoa hồng. Mô phỏng (FR-35) có hiện con số này nhưng không chặn phê duyệt.
- **Chưa định nghĩa:**
  - ràng buộc "Thưởng giới thiệu trích từ phần giữ lại" được thực thi thế nào khi phần giữ lại không đủ;
  - thứ tự áp dụng và cộng dồn giữa Thưởng khuyến mại tăng Tỉ lệ chia (FR-32) và Chính sách hoàn tiền (FR-31).
- **Đề xuất yêu cầu:**
  - "Với mỗi Đơn ghi nhận, tổng Bút toán Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại (trừ thưởng cố định có ngân sách riêng) không vượt Hoa hồng thực tế × trần cấu hình (mặc định 100%). Phần vượt bị cắt theo thứ tự ưu tiên cấu hình, và việc cắt được ghi lại."
  - "Phê duyệt một phiên bản Chính sách làm phần giữ lại âm cho bất kỳ tổ hợp nào bị chặn, trừ khi được đánh dấu 'trợ giá' và có ngân sách."

#### MF-13 — Nhân sự CMS đồng thời là Thành viên; các tổ hợp vai trò được phép làm yếu tách quyền
- **Mức độ:** Cao
- **Vị trí:** §4.2 (Kiểm soát rủi ro "có thể giao cho cùng người giữ Vai trò Kế toán"), FR-59 (Tài khoản quản trị tách khỏi tài khoản Thành viên "dù cùng một người"), FR-67, ma trận dòng "Duyệt Bút toán Điều chỉnh".
- **Kịch bản:**
  - Kế toán A có tài khoản Thành viên riêng (hoặc của người thân). A đề xuất Bút toán Điều chỉnh dương "dưới ngưỡng" nhiều lần, Kế toán B duyệt. Không có trần cộng dồn.
  - Một người giữ cả Kế toán và Kiểm soát rủi ro: tự gỡ cờ cho một Thành viên rồi xác minh chi trả cho Thành viên đó.
  - CSKH đề xuất ghi nhận thủ công đơn chưa quy được về tài khoản người quen.
- **Chưa định nghĩa:** liên kết giữa Tài khoản quản trị và tài khoản Thành viên của cùng người; chặn xung đột lợi ích; trần Điều chỉnh dương.
- **Đề xuất yêu cầu:**
  - "Mỗi Tài khoản quản trị khai các tài khoản Thành viên liên quan. Hệ thống còn tự phát hiện liên quan qua FR-70 (cùng Tài khoản nhận tiền, số điện thoại, thiết bị). Tài khoản quản trị không thực hiện được bất kỳ thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình."
  - "Người gỡ cờ gian lận của một Thành viên không được xác minh Yêu cầu chi trả kế tiếp của Thành viên đó."
  - "Điều chỉnh dương có trần theo mỗi Thành viên mỗi tháng. Vượt trần thì cần Owner duyệt."

#### MF-14 — Chuyển sai tài khoản hoặc sai số tiền do lỗi vận hành; ngân hàng hoàn trả sau khi đã ghi Đã chuyển
- **Mức độ:** Cao
- **Vị trí:** FR-2, FR-29, FR-30.
- **Kịch bản:**
  - (a) Kế toán chuyển tay mà gõ nhầm số tài khoản hoặc số tiền (khác với file). Tiền tới người lạ.
  - (b) Chuyển liên ngân hàng bị hoàn trả sau 1–3 ngày, trong khi yêu cầu đã Đã chuyển và Bút toán Chi trả đã sinh. FR-29 chỉ có Chuyển thất bại *trước* Đã chuyển.
- **Chưa định nghĩa:**
  - chuyển trạng thái từ Đã chuyển hoặc Hoàn tất sang thất bại;
  - Bút toán đảo cho Chi trả;
  - tổn thất do lỗi vận hành ghi ở đâu, có chi lại cho Thành viên không;
  - "Hoàn tất" được kích hoạt bởi gì.
- **Đề xuất yêu cầu:**
  - "Thêm chuyển trạng thái Đã chuyển → *Bị hoàn trả*: sinh Bút toán đảo của Bút toán Chi trả, trả số tiền về Số dư khả dụng, thông báo Thành viên. Thao tác này cần một người duyệt khác người ghi Đã chuyển."
  - "Lỗi chuyển do vận hành (sai người nhận, sai số tiền) được ghi thành *Sự cố chi trả*, có người chịu trách nhiệm và số tổn thất. Thành viên vẫn được chi đúng số tiền yêu cầu."
  - "Hoàn tất khi giao dịch đã khớp sao kê (MF-02), hoặc sau N ngày không bị hoàn trả."

#### MF-15 — Chính sách hoàn tiền không có chiều Chương trình và Hành động chuyển đổi
- **Mức độ:** Cao
- **Vị trí:** FR-31 (các chiều: Lĩnh vực, Nhà bán, Ngành hàng, Sản phẩm), FR-7 ("cho (Nhà bán, ngành)"), §7 ("đặt Tỉ lệ chia bằng 0 qua Chính sách" để tắt từng Chương trình), FR-85 ("tắt hoàn tiền một Chương trình không ảnh hưởng Chương trình khác").
- **Kịch bản:** Trip.com trực tiếp (Cho phép, hoa hồng 5%) và Trip.com qua Awin (hoa hồng 3%) là hai Chương trình của cùng một Nhà bán. Không thể đặt hai Tỉ lệ chia khác nhau, và không thể đặt Tỉ lệ chia bằng 0 cho một Chương trình như §7 mô tả. Với Nhà bán trả số tiền cố định theo Hành động chuyển đổi (khóa học, lead), cũng không phân biệt được theo hành động.
- **Chưa định nghĩa:** chiều Chương trình và Hành động chuyển đổi trong quy tắc; vị trí của chúng trong thứ tự ưu tiên.
- **Đề xuất yêu cầu:** "Quy tắc Chính sách hoàn tiền có thêm hai chiều Chương trình và Hành động chuyển đổi. Thứ tự ưu tiên: Sản phẩm > Chương trình + Ngành hàng > Chương trình > Ngành hàng > Nhà bán > Lĩnh vực > mặc định. Hành động chuyển đổi là chiều lọc bổ sung ở mọi cấp."

#### MF-16 — Chỉ có sổ theo Thành viên, thiếu sổ cái của Chủ hệ thống; đối chiếu NFR-4 quá yếu
- **Mức độ:** Cao
- **Vị trí:** §3 (Sổ hoàn tiền), NFR-4 ("tổng Bút toán phải khớp tổng số dư"), FR-23, FR-73, FR-74.
- **Kịch bản:** Cuối tháng, Owner muốn biết: kênh còn nợ bao nhiêu, nghĩa vụ phải trả Thành viên bao nhiêu, đã chi bao nhiêu, thuế phải nộp bao nhiêu, thu hồi chưa bù được bao nhiêu. Phép đối chiếu "tổng Bút toán = tổng số dư" luôn đúng theo cách tính, nên không phát hiện được lỗi nào thực chất.
- **Chưa định nghĩa:** các tài khoản kiểm soát phía Chủ hệ thống, và phép đối chiếu giữa chúng.
- **Đề xuất yêu cầu:**
  - "Mọi Bút toán của Thành viên có bút toán đối ứng trong sổ cái của Chủ hệ thống (ghi sổ kép), với tối thiểu các tài khoản: Phải thu kênh theo Chương trình, Phải trả Thành viên (chờ duyệt, khả dụng, đang chi), Phải thu Thành viên (số dư âm), Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất (xóa nợ, chênh lệch kênh, sự cố chi trả)."
  - "Đối chiếu hằng ngày gồm: tổng nợ bằng tổng có; Phải trả Thành viên khớp tổng Sổ hoàn tiền; tổng Chi trả khớp sao kê ngân hàng (MF-02); Phải thu kênh khớp Kỳ đối soát (MF-08)."

### Trung bình

#### MF-17 — Máy trạng thái Trạng thái đơn chưa đủ: chuyển ngược, sai thứ tự, hủy một phần, điều chỉnh dương
- **Mức độ:** Trung bình
- **Vị trí:** §3 (Trạng thái đơn), FR-22, FR-24, FR-26.
- **Kịch bản:**
  - Kênh đổi Đã hủy → Đã duyệt khi khách khiếu nại thành công.
  - Hai lần đồng bộ trả về trạng thái theo thứ tự ngược nhau.
  - Khách trả 1 trong 3 món, kênh giảm Hoa hồng một phần sau khi đã duyệt.
  - Kênh tăng Hoa hồng (bonus theo bậc) sau khi Bút toán đã khả dụng.
- **Chưa định nghĩa:** bảng chuyển trạng thái hợp lệ; xử lý sự kiện cũ đến sau; thu hồi một phần (FR-26 chỉ nói "phần đã chia của đơn", tức toàn bộ); điều chỉnh dương sau khả dụng.
- **Đề xuất yêu cầu:**
  - "Định nghĩa bảng chuyển trạng thái hợp lệ, gồm Đã hủy → Đã duyệt và Bị thu hồi một phần."
  - "Sự kiện có thời điểm cập nhật cũ hơn trạng thái đang lưu thì bị bỏ qua và ghi log."
  - "Mọi thay đổi Hoa hồng thực tế sau khả dụng sinh Bút toán Điều chỉnh bằng chênh lệch × Tỉ lệ chia đã áp dụng, có thể âm hoặc dương."

#### MF-18 — "Tính lại" và "hủy" Bút toán mâu thuẫn với nguyên tắc chỉ thêm
- **Mức độ:** Trung bình
- **Vị trí:** FR-24 ("số tiền Bút toán được tính lại", "Bút toán bị hủy"), FR-25, FR-39, NFR-4 ("không sửa hay xóa Bút toán cũ"), §3 (Bút toán không có định nghĩa trạng thái).
- **Kịch bản:** Kiến trúc sư đọc FR-24 rồi cho phép UPDATE số tiền. Vết kiểm toán của số dư bị mất.
- **Chưa định nghĩa:** Bút toán có trạng thái riêng không (chờ, khả dụng, hủy); "tính lại" và "hủy" thể hiện bằng gì.
- **Đề xuất yêu cầu:** "Bút toán bất biến. Tính lại, hủy và thu hồi đều thể hiện bằng *Bút toán đảo* tham chiếu Bút toán gốc, rồi thêm Bút toán mới nếu cần. Trạng thái chờ duyệt hay khả dụng là thuộc tính suy ra từ nguồn, hoặc được ghi bằng sự kiện chuyển trạng thái chỉ thêm."

#### MF-19 — Phiên bản Chính sách đổi giữa chừng: mốc thời gian chưa chặt
- **Mức độ:** Trung bình
- **Vị trí:** FR-24, §5.8 ("thời điểm đặt đơn"), FR-8 (Lượt chuyển đổi lưu phiên bản Chính sách lúc bấm), FR-34, NFR-9, Mẫu vòng đời đơn.
- **Kịch bản:**
  - Lan bấm link lúc 23:58 ngày 12/12 (Chính sách 80%) và đặt đơn lúc 00:03 ngày 13/12. Kênh báo giờ đặt theo UTC.
  - Đặt phòng tháng 12, trả phòng tháng 3; Chính sách đổi tháng 1.
  - Owner duyệt ngày 15/12 một phiên bản có Kỳ hiệu lực bắt đầu từ 10/12, tức hồi tố. Đơn đồng bộ trễ sẽ dùng phiên bản mới, còn đơn đã ghi trước đó dùng phiên bản cũ.
  - Trong 12/12 có một phiên bản nền mới được duyệt. Ngày 13/12 hệ thống quay về phiên bản nền nào?
- **Chưa định nghĩa:** nguồn giờ đặt đơn và cách chuẩn hóa múi giờ; mốc nào trong Mẫu vòng đời đơn quyết định Chính sách; quy tắc phê duyệt hồi tố; ngữ nghĩa giữa phiên bản nền và phiên bản theo kỳ; xử lý khi kênh không gửi giờ đặt.
- **Đề xuất yêu cầu:**
  - "Thời điểm áp dụng Chính sách là giờ đặt đơn do kênh báo, quy về Asia/Ho_Chi_Minh theo múi giờ khai cho Chương trình. Thiếu giờ đặt thì dùng thời điểm của Lượt chuyển đổi."
  - "Mẫu vòng đời đơn chỉ định mốc ngày áp dụng Chính sách (mặc định là ngày đặt)."
  - "Không phê duyệt được phiên bản có thời điểm bắt đầu ở quá khứ."
  - "Phiên bản theo kỳ là lớp phủ lên phiên bản nền đang hiệu lực tại từng thời điểm. Khi lớp phủ hết hạn, hệ thống dùng phiên bản nền mới nhất."

#### MF-20 — Thưởng giới thiệu và Thưởng khuyến mại: "đơn Đã duyệt đầu tiên", thời điểm sinh Bút toán, trần và ngân sách
- **Mức độ:** Trung bình
- **Vị trí:** FR-32, FR-33(a)(b), FR-39, §5.9 ("theo Chính sách hiệu lực tại thời điểm phát sinh đơn"), UJ-4 ("khi đơn của bạn bè chuyển sang Đã duyệt").
- **Kịch bản:**
  - Đơn Đã duyệt đầu tiên của Người được giới thiệu sinh thưởng cố định 20.000đ, rồi đơn đó bị thu hồi. Đơn Đã duyệt thứ hai có thành "đầu tiên" và sinh thưởng lần nữa không?
  - Đơn đặt ở ngày 89 của Quan hệ giới thiệu, được duyệt ở ngày 150: Quan hệ còn hạn hay đã hết?
  - Trần thưởng theo tháng tính theo tháng đặt đơn hay tháng duyệt? Đơn bị hủy có trả lại chỗ trong trần không?
  - Ngân sách khuyến mại trừ lúc đơn Chờ duyệt hay lúc Đã duyệt? Một lần đồng bộ mang về 300 đơn cùng lúc làm vượt ngân sách.
  - Người giới thiệu bị khóa hoặc xóa tài khoản thì thưởng xử lý ra sao.
- **Chưa định nghĩa:** các điểm trên, và mâu thuẫn giữa UJ-4 (sinh lúc Đã duyệt) với FR-39 (Bút toán theo Trạng thái đơn nguồn, nghĩa là có thể sinh từ lúc Chờ duyệt).
- **Đề xuất yêu cầu:**
  - "'Đơn Đã duyệt đầu tiên' là đơn sớm nhất theo ngày đặt mà đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi. Mỗi Quan hệ giới thiệu chỉ nhận thưởng cố định tối đa một lần. Nếu đơn đó bị thu hồi, thưởng bị đảo, và đơn kế tiếp đủ điều kiện được xét."
  - "Hạn Quan hệ và trần tháng xét theo ngày đặt đơn."
  - "Bút toán thưởng sinh cùng lúc với Bút toán nguồn, ở trạng thái chờ. Ngân sách được giữ chỗ lúc sinh, trả lại khi hủy, và kiểm tra nguyên tử để không vượt."

#### MF-21 — Khóa hoặc gắn cờ khi có yêu cầu đang mở; Số dư khi khóa vĩnh viễn; Số dư không hoạt động
- **Mức độ:** Trung bình
- **Vị trí:** FR-28, FR-70, FR-72 ("hủy theo điều khoản"), §13 Q15.
- **Kịch bản:** Thành viên bị khóa tạm thời khi có yêu cầu Đã phê duyệt. Đơn từ link cũ của Thành viên bị khóa tiếp tục về. Khóa vĩnh viễn mà điều khoản "hủy số dư" chưa được viết. Thành viên không đăng nhập 3 năm.
- **Chưa định nghĩa:** yêu cầu đang mở khi bị khóa (xem MF-06); đơn mới của Thành viên bị khóa có sinh Bút toán không; nội dung điều khoản hủy số dư; thời hạn của số dư không hoạt động.
- **Đề xuất yêu cầu:**
  - "Khóa Thành viên đưa mọi yêu cầu đang mở về Cần xác minh lại."
  - "Đơn của Thành viên bị khóa vẫn sinh Bút toán nhưng giữ ở trạng thái chờ cho tới khi mở khóa hoặc có quyết định xử lý."
  - "Điều khoản sử dụng phải có điều về hủy số dư khi gian lận, kèm căn cứ, trước khi FR-72 cho phép chọn 'hủy'. Hủy số dư sinh Bút toán Điều chỉnh, Owner duyệt."
  - "Chốt chính sách cho số dư không hoạt động (Q15) trước khi ra mắt."

#### MF-22 — Xóa tài khoản: số dư nhỏ không rút được cũng không xóa được; thời hạn lưu chứng từ
- **Mức độ:** Trung bình
- **Vị trí:** FR-4, FR-28 (ngưỡng 50.000đ), FR-75 (lưu 5 năm), §7 (quyền xóa dữ liệu).
- **Kịch bản:** Thành viên có 30.000đ khả dụng (dưới ngưỡng chi) và muốn xóa tài khoản theo quyền dữ liệu cá nhân. Thành viên bị kẹt mãi. Ngoài ra, chứng từ kế toán thường phải lưu 10 năm, trong khi Nhật ký kiểm toán chỉ được giả định lưu 5 năm.
- **Chưa định nghĩa:** chi lần cuối dưới ngưỡng; Thành viên tự nguyện bỏ số dư; thời gian chờ tối đa khi còn Số dư chờ duyệt; thời hạn lưu Bút toán và chứng từ chi.
- **Đề xuất yêu cầu:**
  - "Khi yêu cầu xóa tài khoản, Thành viên được tạo một Yêu cầu chi trả cuối cùng không áp ngưỡng tối thiểu, hoặc xác nhận từ bỏ số dư (sinh Bút toán Điều chỉnh)."
  - "Số dư chờ duyệt không chặn xóa. Thành viên chọn nhận chi khi đơn được duyệt, hoặc từ bỏ."
  - "Bút toán, Yêu cầu chi trả và chứng từ thuế được lưu theo thời hạn của luật kế toán (cần kế toán xác nhận, dự kiến 10 năm)."

#### MF-23 — Yêu cầu chi trả đồng thời và vòng đời Lô chi trả
- **Mức độ:** Trung bình
- **Vị trí:** FR-28, FR-29, FR-30, §3 (Lô chi trả).
- **Kịch bản:**
  - Thành viên bấm "Yêu cầu chi trả" trên hai thiết bị cùng lúc.
  - Owner muốn duyệt 49 trong 50 yêu cầu của một lô.
  - Lô đã duyệt nhưng 10 ngày chưa ai chuyển, tiền của Thành viên bị khóa.
  - File chuyển khoản đã tải về, sau đó một yêu cầu bị từ chối.
  - Phí chuyển khoản: xem MF-32.
- **Chưa định nghĩa:** tính nguyên tử khi kiểm tra và khóa số dư; phê duyệt từng phần; gỡ yêu cầu khỏi lô; hạn xử lý; vô hiệu file khi trạng thái đổi; hiện tổng tiền khi phê duyệt.
- **Đề xuất yêu cầu:**
  - "Kiểm tra 'tối đa một yêu cầu đang mở' và khóa số tiền là một thao tác nguyên tử. Thao tác tạo yêu cầu idempotent theo khóa từ phía client."
  - "Owner phê duyệt từng yêu cầu hoặc cả lô, và thấy tổng tiền, số yêu cầu, các cờ. Yêu cầu bị gỡ khỏi lô quay về Đã xác minh."
  - "File và QR chỉ chứa yêu cầu ở trạng thái Đã phê duyệt tại lúc xuất, có mã phiên bản. Một yêu cầu đổi trạng thái thì file chứa nó bị đánh dấu hết hiệu lực."
  - "Yêu cầu Đã phê duyệt quá N ngày mà chưa chuyển thì cảnh báo Owner."

#### MF-24 — Đơn chưa quy được, về sau được ghép
- **Mức độ:** Trung bình
- **Vị trí:** FR-21, FR-66, FR-67.
- **Kịch bản:**
  - Thành viên thấy mã đơn của người khác (ảnh chụp trên nhóm Zalo) và khiếu nại "đơn không được ghi nhận" với mã đó. Đơn đang nằm trong danh sách chưa quy được.
  - Một tuần sau khi đơn được ghi thủ công, kênh gửi lại cùng đơn có Sub_id hợp lệ của Thành viên khác.
- **Chưa định nghĩa:** điều kiện bằng chứng để ghép; khóa chống trùng; Chính sách và trạng thái áp dụng cho đơn ghép muộn; xử lý khi đơn đã Đã duyệt hoặc đã bị thu hồi lúc ghép; hạn khiếu nại tối đa.
- **Đề xuất yêu cầu:**
  - "Chỉ ghép được khi có Lượt chuyển đổi của chính Thành viên đó, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước giờ đặt đơn, cùng bằng chứng mua hàng (ảnh chụp đơn có tên hoặc địa chỉ trùng)."
  - "Khóa duy nhất của Đơn ghi nhận là (Chương trình, mã đơn của kênh, mã dòng). Đơn đã ghép thủ công mà sau đó đồng bộ về với Sub_id khác thì gắn cờ xung đột cho Kế toán, không tạo Bút toán thứ hai."
  - "Đơn ghép muộn dùng Chính sách theo ngày đặt và nhận ngay trạng thái hiện tại của đơn."

#### MF-25 — Báo cáo và Nhật ký kiểm toán chưa đủ cho dòng tiền
- **Mức độ:** Trung bình
- **Vị trí:** FR-73 ("tổng nghĩa vụ chi trả = chờ duyệt + khả dụng"), FR-74, FR-75.
- **Kịch bản:** Có 1.000 Thành viên âm tổng 20 triệu và 10.000 Thành viên dương tổng 200 triệu. Dashboard hiện nghĩa vụ 180 triệu, thấp hơn thực tế 20 triệu, và che mất khoản phải thu. Nhật ký kiểm toán không ghi các thao tác: tải file đối soát, ghi nhận kênh đã trả, đổi tỉ giá, đổi ánh xạ trạng thái, chạy lại đồng bộ, Quyền hoàn tiền, xóa nợ.
- **Đề xuất yêu cầu:**
  - "FR-73 hiện riêng: Phải trả Thành viên (gộp các số dư dương, gồm số đang chi) và Phải thu Thành viên (tổng các số dư âm)."
  - "FR-74 thêm: báo cáo luân chuyển nghĩa vụ theo kỳ (đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ), tuổi nợ âm, phải thu kênh theo Kỳ đối soát, giá trị Đơn chưa quy được, tổn thất."
  - "FR-75 bổ sung các thao tác trên. Nhật ký có cơ chế chống sửa (chuỗi băm hoặc lưu trữ ghi một lần)."

#### MF-26 — Quy tắc làm tròn cho số tiền thực tế
- **Mức độ:** Trung bình
- **Vị trí:** FR-7 (chỉ cho ước tính: làm tròn xuống 100đ), FR-24, FR-33(c), FR-89, NFR-4.
- **Kịch bản:** Hoa hồng 12.345đ × 70% = 8.641,5đ. Thưởng giới thiệu 5% × 12.345đ = 617,25đ. Thuế 10% của 5.000.001đ. Quy đổi 1,37 USD.
- **Chưa định nghĩa:** làm tròn ở bước nào, theo chiều nào, và phần dư thuộc về ai.
- **Đề xuất yêu cầu:** "Mọi phép tính tiền cho Thành viên làm tròn xuống tới đồng ở bước cuối của từng Bút toán. Quy đổi ngoại tệ giữ độ chính xác đầy đủ tới bước cuối. Thuế khấu trừ làm tròn theo quy định thuế. Phần dư thuộc Chủ hệ thống."

#### MF-27 — Ngưỡng duyệt Bút toán Điều chỉnh chưa có giá trị và cách tính
- **Mức độ:** Trung bình
- **Vị trí:** §4.2 ("◐ dưới ngưỡng, không phải người đề xuất"), FR-75.
- **Kịch bản:** Một khoản 2.000.000đ được tách thành 5 Điều chỉnh 400.000đ để nằm dưới ngưỡng.
- **Đề xuất yêu cầu:** "Ngưỡng Điều chỉnh cấu hình được, có giá trị mặc định, áp cho cả từng Bút toán và tổng cộng dồn của một Thành viên trong 30 ngày. Điều chỉnh dương và âm có ngưỡng riêng. Đổi ngưỡng cần Owner duyệt."

#### MF-28 — Rủi ro dòng tiền: chi trước khi kênh trả, không có hạn mức phơi nhiễm
- **Mức độ:** Trung bình
- **Vị trí:** FR-25 (mặc định "kênh đã duyệt"), R-9, FR-73.
- **Kịch bản:** AccessTrade duyệt đơn nhưng 2–4 tháng sau mới trả. Theo mặc định, Thành viên rút được ngay. Một đợt khuyến mại lớn làm Owner phải ứng hàng trăm triệu, rồi kênh khóa tài khoản và không trả.
- **Đề xuất yêu cầu:** "Owner cấu hình hạn mức 'tổng đã chi nhưng kênh chưa trả' cho từng Chương trình và cho toàn hệ thống. Vượt hạn mức thì Bút toán mới của Chương trình đó tự chuyển sang Điều kiện khả dụng 'Chủ hệ thống đã nhận tiền', và Owner nhận cảnh báo."

#### MF-29 — Đội nhỏ: luồng chi trả bị kẹt khi chỉ có một Owner
- **Mức độ:** Trung bình
- **Vị trí:** §4.2 ("chế độ đội nhỏ" chỉ áp dụng cho Chính sách), FR-61.
- **Kịch bản:** Lúc ra mắt chỉ có anh Hung là Owner và tự làm kế toán. Khi tự xác minh thì không được phê duyệt lô của chính mình, nên luồng chi trả bị kẹt. Cách lách thường gặp là tạo một Tài khoản quản trị thứ hai cho chính mình.
- **Đề xuất yêu cầu:** "Chế độ đội nhỏ mở rộng sang chi trả. Owner duy nhất được xác minh và phê duyệt cùng một yêu cầu, với kiểm soát bù: mỗi lần ghi Nhật ký kiểm toán, hạn mức tiền mỗi lô, đối chiếu sao kê bắt buộc (MF-02), và báo cáo tự duyệt hằng tuần. Chế độ này tự tắt khi có Tài khoản quản trị thứ hai giữ Quyền tài chính."

#### MF-30 — NFR thiếu yêu cầu cho dữ liệu tài chính
- **Mức độ:** Trung bình
- **Vị trí:** §6 (NFR-3 chỉ nói về web Thành viên, NFR-4).
- **Chưa định nghĩa:**
  - sao lưu, RPO và RTO cho sổ cái và chi trả;
  - kiểm soát đồng thời cho thao tác số dư;
  - idempotent cho mọi thao tác CMS chạm tới tiền (không chỉ sự kiện đồng bộ);
  - thời gian phát hiện lệch đối chiếu.
- **Đề xuất yêu cầu:** "NFR-12 Toàn vẹn tài chính: RPO ≤ 15 phút và RTO ≤ 4 giờ cho dữ liệu sổ cái `[ASSUMPTION]`; mọi thao tác thay đổi số dư là giao dịch nguyên tử với khóa idempotent; lệch đối chiếu được báo trong vòng 1 giờ sau tác vụ đối chiếu."

### Thấp

#### MF-31 — Điều kiện khả dụng khai ở cấp không thống nhất
- **Mức độ:** Thấp
- **Vị trí:** §3 ("cấu hình được cho từng kênh affiliate"), FR-25 ("kênh affiliate tương ứng"; Super Admin đổi), FR-85 (thuộc tính của Chương trình, do Admin vận hành quản lý).
- **Đề xuất yêu cầu:** "Điều kiện khả dụng là thuộc tính của Chương trình, và là một thay đổi cấu hình tài chính (MF-10). Thống nhất §3, FR-25 và ma trận §4.2."

#### MF-32 — Phí chuyển khoản chưa có cách ghi sổ
- **Mức độ:** Thấp
- **Vị trí:** §13 Q10, FR-29, FR-30.
- **Đề xuất yêu cầu:** "Nếu Thành viên chịu phí, phí được trừ bằng một Bút toán riêng và hiện cho Thành viên trước khi gửi yêu cầu. Nếu Chủ hệ thống chịu, phí ghi vào chi phí trong sổ cái (MF-16)."

#### MF-33 — Kênh gỡ cờ gian lận cho đơn; đơn có Bút toán bằng 0
- **Mức độ:** Thấp
- **Vị trí:** FR-21 (đơn bị kênh gắn cờ gian lận không sinh Bút toán), FR-24.
- **Chưa định nghĩa:** kênh gỡ cờ thì có sinh lại Bút toán không; đơn có Tỉ lệ chia 0% hoặc Hoa hồng 0 có sinh Bút toán bằng 0 không (để Thành viên thấy lý do).
- **Đề xuất yêu cầu:** "Kênh gỡ cờ thì đơn quay về luồng bình thường, sau khi Kiểm soát rủi ro xác nhận. Đơn có số tiền hoàn bằng 0 vẫn hiện trong danh sách Đơn ghi nhận của Thành viên, kèm lý do, nhưng không sinh Bút toán."

#### MF-34 — Thuật ngữ §3 thiếu các khái niệm dòng tiền
- **Mức độ:** Thấp
- **Vị trí:** §3, mục "Sổ hoàn tiền và chi trả".
- **Thiếu:** Kỳ đối soát, Tỉ giá quy đổi, Bút toán đảo, Khấu trừ thuế (loại Bút toán), Xóa nợ (loại Bút toán), Số dư âm hay Phải thu Thành viên, trạng thái của Bút toán, Sự cố chi trả, Bị hoàn trả. "Bị thu hồi" cũng chưa phân biệt thu hồi toàn phần và một phần.
- **Đề xuất yêu cầu:** Bổ sung các thuật ngữ trên vào §3 và dùng nhất quán trong §5.6–§5.9.

## 4. Ghi chú về kiểm soát (không phải lỗ hổng của PRD)

- Kế toán chuyển tiền từ tài khoản ngân hàng của Owner, nên mọi kiểm soát "phê duyệt" trong CMS chỉ là kiểm soát *phòng ngừa trên giấy*: ai có quyền truy cập ngân hàng vẫn chuyển được tiền ngoài hệ thống. Kiểm soát thật sự là *phát hiện*: đối chiếu sao kê (MF-02). Nên ưu tiên ngân hàng có phân quyền maker/checker trên internet banking doanh nghiệp, để Kế toán chỉ tạo lệnh còn Owner duyệt lệnh ngay trong ngân hàng. Ghi lại khuyến nghị này ở addendum §F.
- Owner vừa phê duyệt Lô chi trả vừa được ghi nhận Đã chuyển (ma trận §4.2). Điều này chấp nhận được vì Owner là chủ tài khoản ngân hàng, nhưng nên ghi rõ đây là chủ ý.
- Việc ghi Bút toán cho Thành viên và chi tiền thật dựa trên "số dư phải trả" vẫn chờ luật sư (§13 Q2). Các mục MF-05, MF-11 và MF-22 nên được duyệt cùng câu trả lời đó.
