---
title: Review phản biện — PRD Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
reviewed: prd.md (updated 2026-11-18), addendum.md (updated 2026-11-18)
date: 2026-11-18
reviewer: adversarial
---

# Review phản biện PRD

## Kết luận

PRD rộng và có cấu trúc tốt. Nhưng **lõi tiền chưa đủ chặt để xây cho đúng**. Mô hình Sổ hoàn tiền tự mâu thuẫn với NFR-4. Dịch vụ chính sách chưa định nghĩa phiên bản là gì và gắn vào thời điểm nào. Luồng chi trả có lỗ để tiền thật đi sai người. Ma trận Quyền cho phép Super Admin tự cấp cho mình quyền phê duyệt chi tiền. Kiến trúc sư và người viết epic sẽ phải tự đoán đúng những chỗ quyết định tiền đi về đâu. Chưa nên chuyển sang `bmad-architecture` khi các mục Critical và phần lớn mục High chưa được sửa.

Những lựa chọn có chủ đích của chủ dự án (không MVP, không ví, dùng lại video của shop, chưa eKYC) **không bị coi là lỗi**. Review chỉ nêu những hệ quả của các lựa chọn đó mà PRD chưa xử lý.

| Mức | Số lượng |
|---|---|
| Critical | 5 |
| High | 20 |
| Medium | 27 |
| Low | 10 |
| **Tổng** | **62** |

Thang mức:
- **Critical:** xây theo PRD hiện tại sẽ sai tiền, mất tiền hoặc phá nguyên tắc tách quyền.
- **High:** kiến trúc sư hoặc người viết epic buộc phải đoán một quyết định mang tính cấu trúc, hoặc có mâu thuẫn trực tiếp giữa các phần.
- **Medium:** có lỗ ở một trạng thái, một chuyển trạng thái hoặc một yêu cầu không kiểm thử được, nhưng ảnh hưởng nằm gọn trong một khu vực.
- **Low:** lỗi nhất quán hoặc lỗi biên tập.

---

## CRITICAL

### C-1. Mô hình Sổ hoàn tiền tự mâu thuẫn: "chỉ thêm" nhưng lại "tính lại" và "hủy" Bút toán

- **Vị trí:** FR-24, NFR-4, §3 (Số dư chờ duyệt, Số dư khả dụng, Bút toán), FR-27.
- **Trích dẫn:**
  - FR-24: "Khi Hoa hồng thực tế thay đổi trước Điều kiện khả dụng, số tiền Bút toán được tính lại. Hệ thống lưu cả giá trị cũ." và "Đơn ghi nhận chuyển sang Đã hủy thì Bút toán tương ứng bị hủy."
  - NFR-4: "Mọi thay đổi Sổ hoàn tiền là Bút toán thêm vào; không sửa hay xóa Bút toán cũ." và "Mỗi ngày có tác vụ đối chiếu: tổng Bút toán phải khớp tổng số dư."
  - §3: "Số dư khả dụng — tổng các Bút toán đã đạt Điều kiện khả dụng, trừ đi các khoản đã chi hoặc đang chờ chi."
- **Vấn đề:**
  - "Tính lại số tiền" và "bị hủy" là sửa trạng thái hoặc số tiền của một Bút toán đã có. Điều đó trái với NFR-4.
  - Bút toán không có định nghĩa trạng thái (chờ duyệt, khả dụng, đã hủy?). Không có quy ước dấu: Bút toán Chi trả là số âm hay dương? Nếu là số âm thì định nghĩa Số dư khả dụng ("trừ đi các khoản đã chi") trừ hai lần.
  - Phần tiền "đang chờ chi" (FR-28 khóa lại) không phải Bút toán, nên công thức số dư dựa vào một thứ nằm ngoài sổ.
  - Con số "Đã chi" (FR-27, §5.7) không có trong §3.
  - Tác vụ đối chiếu ở NFR-4 là phép so một con số với chính nó, nếu số dư được tính từ Bút toán. Như viết hiện tại, nó không kiểm thử được điều gì.
  - Kiến trúc sư phải tự chọn giữa hai mô hình: (a) Bút toán có trạng thái và được sửa tại chỗ, hoặc (b) sổ kép chỉ thêm, có bút toán đảo. Hai mô hình này cho schema, idempotency và báo cáo khác hẳn nhau.
- **Đề xuất:**
  - Chọn mô hình chỉ thêm. Mọi thay đổi (tính lại, hủy, thu hồi, khóa tiền cho chi trả, chi trả, chuyển thất bại) là một Bút toán mới, có loại riêng và tham chiếu Bút toán gốc.
  - Thêm vào §3 trạng thái của số tiền (chờ duyệt, khả dụng, đang khóa chi, đã chi), quy ước dấu, và định nghĩa "Đã chi".
  - Viết lại NFR-4 thành một đối chiếu thật: tổng Bút toán theo từng Thành viên so với số dư lưu sẵn (nếu có), và tổng phần đã chia của Đơn ghi nhận so với tổng Bút toán Hoàn tiền đơn.

### C-2. Dịch vụ chính sách không định nghĩa "phiên bản" là gì, và không biểu diễn được quy tắc kết hợp nhiều chiều

- **Vị trí:** FR-31, FR-34, UJ-7, §7 (Điều khoản chương trình affiliate), R-1, FR-7.
- **Trích dẫn:**
  - FR-31: "quy tắc cụ thể hơn thắng theo thứ tự: Sản phẩm > Ngành hàng > Nhà bán > Lĩnh vực > mặc định."
  - UJ-7: "Tỉ lệ chia 80% cho ngành Thời trang trên Shopee".
  - FR-34: "với mỗi tổ hợp quy tắc, chỉ có một phiên bản đang hiệu lực" và "Khi một phiên bản theo kỳ hết hiệu lực, phiên bản nền trước đó tự áp dụng lại."
  - §7: "Hệ thống phải tắt được hoàn tiền cho từng Chương trình … Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách."
- **Vấn đề:**
  - UJ-7 cần quy tắc trên tổ hợp (Nhà bán × Ngành hàng). FR-31 chỉ xếp hạng từng chiều riêng lẻ. Khi một quy tắc "Thời trang" (mọi Nhà bán) và một quy tắc "Shopee" cùng khớp thì không biết bên nào thắng. Khi một quy tắc "Thời trang × Shopee" đứng cạnh một quy tắc "Sản phẩm X" cũng không biết.
  - "Chương trình" không phải một chiều của Chính sách, nên cách "đặt Tỉ lệ chia bằng 0" theo Chương trình ở §7 không làm được. R-1 lại nói tắt "theo từng Nhà bán". Hai chỗ đã khác nhau.
  - "Phiên bản" là phiên bản của cả Chính sách hay của từng quy tắc? "Phiên bản nền" và "phiên bản theo kỳ" chưa có trong §3. "Tổ hợp quy tắc" và "thứ tự ưu tiên rõ ràng" cũng chưa được định nghĩa. Một phiên bản theo kỳ chỉ đè lên quy tắc nó khai báo, hay thay cả bộ?
  - Đây là thuật toán quyết định số tiền ghi cho mọi Thành viên. Nếu để kiến trúc sư đoán, kết quả có thể sai ngay từ schema.
- **Đề xuất:**
  - Định nghĩa trong §3 và FR-31: Chính sách gồm các quy tắc. Mỗi quy tắc có một bộ chọn trên các chiều (Lĩnh vực, Nhà bán, **Chương trình**, Ngành hàng, Sản phẩm, Hành động chuyển đổi). Độ cụ thể của quy tắc là số chiều được chỉ định, kèm thứ tự phân xử khi hòa.
  - Định nghĩa lớp "nền" và lớp "theo kỳ": lớp theo kỳ chỉ đè lên các quy tắc có cùng bộ chọn, và lớp theo kỳ luôn thắng lớp nền.
  - Thêm Chương trình làm chiều chính sách, hoặc sửa §7 và R-1 để chỉ dùng Quyền hoàn tiền.
  - Cho ví dụ có lời giải cho ít nhất ba ca xung đột.

### C-3. Chính sách gắn vào thời điểm nào: lúc bấm link, lúc đặt đơn, hay lúc đơn phát sinh? PRD nói cả ba

- **Vị trí:** FR-7, FR-8, FR-24, §5.8, §5.9, FR-39, UJ-7, Mẫu vòng đời đơn (§3).
- **Trích dẫn:**
  - FR-8: Lượt chuyển đổi lưu "Hoàn tiền dự kiến, phiên bản Chính sách."
  - FR-7: "Thay đổi tỉ lệ Hoa hồng hoặc Chính sách thì áp dụng cho các lần tính sau, không sửa các Lượt chuyển đổi đã có."
  - FR-24: "Tỉ lệ chia lấy từ phiên bản Chính sách hoàn tiền có hiệu lực tại thời điểm đặt đơn."
  - §5.9: "Chính sách giới thiệu đang hiệu lực tại thời điểm phát sinh đơn".
- **Vấn đề:**
  - Thành viên bấm link lúc 23:58 ngày 12/12 với Tỉ lệ chia 80% (thấy Hoàn tiền dự kiến tính theo 80%) và đặt đơn lúc 00:03 ngày 13/12. Theo FR-24 đơn đó nhận tỉ lệ nền. Thành viên thấy một con số và nhận một con số khác. Đây là nguồn Khiếu nại chắc chắn sẽ xảy ra.
  - Lưu "phiên bản Chính sách" vào Lượt chuyển đổi nhưng không dùng nó cho tiền thì ý nghĩa của việc lưu là gì?
  - "Thời điểm đặt đơn" không xác định với Lĩnh vực có nhiều mốc ngày (đặt chỗ, bắt đầu dịch vụ, kết thúc dịch vụ). Một số kênh chỉ báo thời điểm chuyển đổi hoặc thời điểm duyệt.
  - "Phát sinh đơn" ở §5.9 là một mốc thứ ba, chưa định nghĩa.
- **Đề xuất:**
  - Chốt một quy tắc. Khuyến nghị: dùng thời điểm đặt đơn do kênh báo về, và dùng thời điểm của Lượt chuyển đổi nếu kênh không báo. Đồng thời cho phép một ân hạn, hoặc nói rõ trên thẻ rằng mức hoàn phụ thuộc thời điểm đặt đơn.
  - Định nghĩa "thời điểm đặt đơn" trong §3 và gắn nó vào Mẫu vòng đời đơn.
  - Dùng cùng một mốc cho Chính sách giới thiệu và Thưởng khuyến mại.

### C-4. Tiền thật có thể đi sai người: Tài khoản nhận tiền không được chốt vào Yêu cầu chi trả, và việc khớp tên không có giá trị khi chưa eKYC

- **Vị trí:** FR-2, FR-3, FR-28, FR-29, FR-30, §9.2 (eKYC ngoài phạm vi).
- **Trích dẫn:**
  - FR-3: "Sau khi đổi, hệ thống không tạo được Yêu cầu chi trả tới tài khoản mới trong 48 giờ".
  - FR-2: "Tên chủ tài khoản phải khớp với họ tên Thành viên đã khai." và "Nếu chuyển khoản đã thành công tới đúng tài khoản Thành viên khai, nền tảng không chi lại".
- **Vấn đề:**
  - FR-3 chỉ chặn việc **tạo** yêu cầu mới. PRD không nói điều gì xảy ra với yêu cầu đang ở trạng thái Mới, Đã xác minh hoặc Đã phê duyệt khi Tài khoản nhận tiền bị đổi. File chuyển khoản ở FR-30 có thể được sinh sau khi kẻ chiếm tài khoản đổi số tài khoản, nên tiền đi vào tài khoản của kẻ đó, và FR-2 nói nền tảng "không chi lại".
  - Đây là hệ quả của quyết định chưa eKYC. "Họ tên Thành viên đã khai" do chính người dùng tự nhập, nên kẻ chiếm tài khoản chỉ cần sửa họ tên cho khớp. Không có bước tra tên chủ tài khoản qua ngân hàng (NAPAS) và không có API ngân hàng (§4.3). Lớp phòng thủ duy nhất là OTP, và OTP thua được bằng SIM swap.
  - PRD không xác định chuyện sửa họ tên có phải là thao tác nhạy cảm hay không.
- **Đề xuất:**
  - Yêu cầu chi trả **chốt bản sao** Tài khoản nhận tiền tại lúc tạo.
  - Đổi Tài khoản nhận tiền thì tự hủy, hoặc tạm giữ, mọi yêu cầu đang mở chưa ở trạng thái Đã chuyển, và bắt Kế toán xác minh lại.
  - Coi việc đổi họ tên là thao tác nhạy cảm, giống đổi Tài khoản nhận tiền.
  - Cân nhắc dùng tra cứu tên chủ tài khoản (name inquiry qua NAPAS hoặc qua ứng dụng ngân hàng lúc Kế toán chuyển). Nếu chưa làm thì ghi rõ thành rủi ro mới trong §10. R-8 hiện chỉ nói tới rò rỉ dữ liệu, chưa nói tới việc chuyển tiền cho kẻ chiếm tài khoản.

### C-5. Super Admin tự cấp được Vai trò Chủ hệ thống, nên nguyên tắc tách quyền chi tiền sụp đổ

- **Vị trí:** §4.2 (ma trận, ghi chú Super Admin, chế độ đội nhỏ), FR-59, FR-61.
- **Trích dẫn:**
  - Ma trận: "Quản lý Tài khoản quản trị & Vai trò | ✔ | ✔" (Owner và Super Admin).
  - FR-59: "Super Admin tạo, khóa và mở Tài khoản quản trị, và gán một hoặc nhiều Vai trò."
  - FR-61: "Hai Quyền 'Phê duyệt Lô chi trả' và 'Phê duyệt Chính sách' chỉ gán được cho Vai trò Chủ hệ thống".
  - §4.2: "Super Admin không có quyền phê duyệt chi trả, để tách quyền cấu hình khỏi quyền chi tiền".
- **Vấn đề:**
  - Super Admin gán được Vai trò, kể cả Vai trò Chủ hệ thống, cho chính mình hoặc cho một tài khoản giả. Từ đó Super Admin phê duyệt được Lô chi trả. Giả định ở §4.2 không có hiệu lực.
  - "Chế độ đội nhỏ" cho phép tự duyệt Chính sách, nhưng PRD không nói ai bật nó. Nếu Super Admin bật được thì đó là đường vòng thứ hai.
  - FR-59 tách Tài khoản quản trị khỏi tài khoản Thành viên "dù cùng một người". Vì vậy hệ thống không biết một Kế toán đang xác minh Yêu cầu chi trả của **chính mình** hoặc của người nhà. Các nguyên tắc tách quyền ở §4.2 chỉ xét người đề xuất và người duyệt, không xét người hưởng lợi.
- **Đề xuất:**
  - Chỉ Owner mới gán hoặc gỡ được Vai trò Chủ hệ thống. Mỗi lần gán cần một Owner khác xác nhận, hoặc có thời gian chờ và thông báo tới mọi Owner.
  - Chỉ Owner bật hoặc tắt được chế độ đội nhỏ, và việc đó được ghi Nhật ký kiểm toán.
  - Bắt mỗi Tài khoản quản trị khai báo tài khoản Thành viên của mình (nếu có). Cấm một người xác minh, phê duyệt hoặc duyệt Bút toán Điều chỉnh liên quan tới Thành viên đã khai báo đó. Đối chiếu Tài khoản nhận tiền của nhân sự với Tài khoản nhận tiền của Thành viên.

---

## HIGH

### H-1. Máy trạng thái Yêu cầu chi trả và Lô chi trả chưa đầy đủ

- **Vị trí:** FR-29, FR-30, §3 (Lô chi trả), UJ-6.
- **Trích dẫn:**
  - FR-29: "Mới → Đã xác minh (Kế toán) → Đã phê duyệt (Chủ hệ thống, theo Lô chi trả) → Đã chuyển (Kế toán nhập mã giao dịch) → Hoàn tất".
  - FR-29: "Khi chuyển sang Đã chuyển, hệ thống sinh Bút toán Chi trả."
- **Vấn đề:**
  - Không có điều kiện nào chuyển một yêu cầu từ Đã chuyển sang Hoàn tất.
  - *Chuyển thất bại* rẽ ra từ trạng thái nào? Ngân hàng có thể trả tiền về nhiều ngày sau khi yêu cầu đã ở Đã chuyển, lúc Bút toán Chi trả đã được sinh. Khi đó cần một Bút toán đảo, mà PRD không có.
  - Thành viên có hủy được yêu cầu của mình không?
  - Lô chi trả không có vòng đời: ai tạo lô? Owner có trả lại một yêu cầu riêng lẻ trong lô được không? Lô bị từ chối thì các yêu cầu bên trong quay về trạng thái nào? Có hai lô chứa cùng một yêu cầu được không?
  - Yêu cầu bị *Bị từ chối* ở trạng thái nào (Mới hay Đã xác minh), và ai có quyền từ chối?
- **Đề xuất:** Vẽ bảng chuyển trạng thái đầy đủ cho cả Yêu cầu chi trả và Lô chi trả. Mỗi dòng ghi trạng thái nguồn, trạng thái đích, ai thực hiện, Bút toán được sinh và thông báo được gửi. Thêm Bút toán "Đảo chi trả" cho trường hợp ngân hàng trả tiền về.

### H-2. Vòng đời Trạng thái đơn thiếu các chuyển trạng thái mà kênh affiliate có thật

- **Vị trí:** §3 (Trạng thái đơn), FR-22, FR-26, FR-21, addendum §B.
- **Trích dẫn:**
  - §3: "*Chờ duyệt → Đã duyệt / Đã hủy*. Sau Đã duyệt, đơn có thể chuyển sang *Bị thu hồi*."
  - FR-22: "Đơn đã Đã duyệt vẫn nhận được điều chỉnh âm".
  - Addendum §B: "Đã hủy | CANCELLED, hoặc `fraudStatus` bị gắn cờ".
- **Vấn đề:**
  - Chưa xử lý các chuyển trạng thái: Đã hủy → Chờ duyệt hoặc Đã duyệt (kênh mở lại đơn); Đã duyệt → Chờ duyệt; hoàn trả một phần (vẫn Đã duyệt, Hoa hồng giảm); Bị thu hồi một phần.
  - "Điều chỉnh âm" là một trạng thái hay một sự kiện?
  - Addendum ánh xạ `fraudStatus` sang Đã hủy, còn FR-21 nói đơn bị gắn cờ "được chuyển sang Kiểm soát rủi ro". Kênh gỡ cờ gian lận thì sao?
  - FR-22 nói đơn có trạng thái lạ "giữ nguyên trạng thái cũ", nhưng một đơn mới chưa có trạng thái cũ.
- **Đề xuất:** Định nghĩa đầy đủ đồ thị chuyển trạng thái, kể cả các cạnh đi ngược. Tách "sự kiện thay đổi Hoa hồng" khỏi "trạng thái". Mỗi cạnh ghi rõ Bút toán được sinh. Chốt cách ánh xạ `fraudStatus` (một trạng thái Bị gắn cờ riêng, chờ Kiểm soát rủi ro xử lý).

### H-3. Có hai nguồn sự thật cho Hoa hồng: FR-69 và FR-85/FR-87

- **Vị trí:** FR-7, FR-69, FR-85, FR-87, §3 (Trần hoa hồng), FR-24.
- **Trích dẫn:**
  - FR-69: "Hệ thống lưu tỉ lệ Hoa hồng theo Nhà bán, ngành và Sản phẩm, cùng Trần hoa hồng của từng Nhà bán."
  - FR-85: Chương trình có "Mô hình hoa hồng (FR-87), Trần hoa hồng".
  - FR-7: "tỉ lệ riêng của Sản phẩm, rồi tỉ lệ ngành, rồi tỉ lệ mặc định của Nhà bán."
  - FR-87: "Hoàn tiền dự kiến (FR-7) và Bút toán Hoàn tiền đơn (FR-24) dùng cùng một quy tắc."
  - FR-24: "số tiền = Hoa hồng thực tế × Tỉ lệ chia".
- **Vấn đề:**
  - Trần hoa hồng nằm ở cấp Nhà bán (§3, FR-69) hay cấp Chương trình (FR-85)?
  - Tỉ lệ đặt theo Nhà bán (FR-69) hay theo quy tắc của Chương trình (FR-87)? Hai cách cho kết quả khác nhau khi một Nhà bán có hai Chương trình.
  - FR-87 nói Bút toán "dùng cùng một quy tắc", còn FR-24 dùng Hoa hồng **thực tế** do kênh báo về. Vậy quy tắc hoa hồng có tham gia vào việc tính tiền ghi sổ không?
  - Chỉnh quy tắc hoa hồng (FR-87, do Quản lý chính sách hoặc Kế toán) và chỉnh tỉ lệ (FR-69, do Kế toán) đều không qua phê duyệt, dù chúng làm đổi con số hứa với Thành viên.
- **Đề xuất:**
  - Gộp FR-69 vào FR-87. Một quy tắc hoa hồng thuộc về Chương trình, Trần hoa hồng cũng ở cấp Chương trình, và dữ liệu tự động từ API chỉ là tham số của quy tắc.
  - Ghi rõ: quy tắc hoa hồng chỉ dùng cho Hoàn tiền dự kiến; Bút toán dùng Hoa hồng thực tế; chênh lệch giữa hai con số được báo cáo riêng.
  - Thêm bước duyệt khi sửa quy tắc hoa hồng, và thêm dòng tương ứng vào ma trận Quyền.

### H-4. Có những cấu hình quyết định tiền nằm ngoài luồng duyệt của Dịch vụ chính sách

- **Vị trí:** FR-84, FR-25, §5.8, FR-36.
- **Trích dẫn:**
  - FR-84: "Super Admin và Admin vận hành tạo và sửa Lĩnh vực … **Chính sách hoàn tiền mặc định** của Lĩnh vực (FR-31)."
  - FR-25: "Super Admin đổi được lựa chọn."
  - §5.8: "Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách".
- **Vấn đề:**
  - Admin vận hành đặt được Tỉ lệ chia mặc định cho một Lĩnh vực mà Owner không duyệt (trái FR-36).
  - Super Admin, vai trò được thiết kế để không chạm tới tiền, lại đổi được Điều kiện khả dụng. Việc đó quyết định lúc nào tiền rút được, tức là quyết định rủi ro dòng tiền ở R-9.
- **Đề xuất:** Hồ sơ Lĩnh vực chỉ **tham chiếu** tới một phiên bản Chính sách đã được duyệt. Việc đổi Điều kiện khả dụng phải qua Owner duyệt. Rà lại toàn bộ cấu hình có ảnh hưởng tới tiền (tỉ giá, Trần hoa hồng, ngưỡng chi trả, quy tắc thuế) và gắn cho mỗi cấu hình một bước duyệt.

### H-5. Ma trận Quyền thiếu dòng cho các FR mới, mà FR-60 lại lấy ma trận làm đặc tả

- **Vị trí:** §4.2 (ma trận), FR-60, FR-19, FR-20, FR-25, FR-64, FR-69, FR-72, FR-85, FR-86, FR-87, FR-88, FR-89.
- **Trích dẫn:**
  - FR-60: "Mọi chức năng CMS kiểm tra Quyền ở phía máy chủ theo ma trận ở §4.2."
  - Bảng vai trò: Kiểm soát rủi ro "đề xuất khóa Thành viên". Ma trận: "Gắn cờ / khóa Thành viên" có ✔ ở cột KS rủi ro. FR-72: "Kiểm soát rủi ro … tạm khóa hoặc khóa vĩnh viễn".
- **Vấn đề:**
  - Không có dòng cho các quyền sau:
    - quy tắc hoa hồng (FR-87) và tỉ lệ (FR-69);
    - duyệt Quyền hoàn tiền (FR-85);
    - checklist và duyệt mở (FR-88), cùng việc chỉ định Thành viên được thấy bản Thử nghiệm nội bộ;
    - quản lý danh sách chặn và duyệt gỡ một mục khỏi danh sách (FR-64);
    - xác nhận, tách hoặc gộp Nhóm sản phẩm tương đương (FR-19);
    - đổi Điều kiện khả dụng (FR-25);
    - cấu hình thuế (FR-89);
    - tải file đối soát (FR-86);
    - chạy lại đồng bộ (FR-20);
    - "ngưỡng" duyệt Bút toán Điều chỉnh của Kế toán, vốn chưa được định nghĩa ở đâu.
  - KS rủi ro "đề xuất khóa" hay "khóa" được? Bảng vai trò, ma trận và FR-72 nói khác nhau.
  - Một FR không có dòng trong ma trận thì không có Quyền nào để kiểm tra.
- **Đề xuất:** Lập lại ma trận như một danh mục Quyền đầy đủ, mỗi Quyền tham chiếu FR. Thêm ngưỡng duyệt Bút toán Điều chỉnh như một tham số có người sở hữu. Chốt một cách hiểu cho việc khóa Thành viên.

### H-6. Tiki tự mâu thuẫn: vừa phải hiện, vừa không thể hiện

- **Vị trí:** R-6, UJ-3, §9.1 (dữ liệu khởi tạo), FR-80, FR-8, FR-81.
- **Trích dẫn:**
  - R-6: "Tiki vẫn có trong so sánh giá và Deal. Hoàn tiền Tiki bằng 0 cho tới khi có kênh".
  - FR-80: "Nhà bán chỉ hiện với người dùng khi đã qua quy trình mở (FR-88), có ít nhất một Chương trình đang bật và đã đạt bộ kiểm thử attribution (FR-9)."
  - FR-8: "hệ thống không tạo link thiếu tracking."
- **Vấn đề:**
  - Tiki chưa có kênh affiliate, nên không có Chương trình và không đạt được bộ kiểm thử attribution. Theo FR-80, Tiki không được hiện.
  - UJ-3 hứa "Bảng kết quả từ bốn sàn". Nếu Tiki hiện thì nút mua của Tiki dẫn tới đâu, khi FR-8 cấm link thiếu tracking?
  - Nguồn dữ liệu của Tiki là API không chính thức (§4.3), nên cũng va vào H-20.
- **Đề xuất:** Định nghĩa một kiểu Nhà bán "chỉ để tham khảo giá", không có Chương trình, có nút "Xem trên [Nhà bán]" không gắn tracking và ghi rõ là không hoàn tiền. Sửa FR-80 và FR-8 cho kiểu này. Nếu không muốn làm vậy thì bỏ Tiki khỏi UJ-3 và §9.1.

### H-7. Mỹ phẩm vừa bị chặn vừa được cho phép, và phạm vi của danh sách chặn không rõ

- **Vị trí:** FR-49, FR-64, FR-84 (Hồ sơ pháp lý), addendum §G (R10).
- **Trích dẫn:**
  - FR-49: "Sản phẩm thuộc ngành bị chặn (mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc…) không chọn được cho Bài đăng."
  - FR-64: "Lĩnh vực hoặc Ngành hàng bị chặn … Sản phẩm thuộc đó không hiện ở bất kỳ bề mặt nào." và "Mỹ phẩm và thực phẩm thường: Cho phép kèm kiểm tra giấy tờ công bố."
- **Vấn đề:**
  - FR-49 chặn mỹ phẩm, FR-64 cho phép mỹ phẩm. Addendum §G lại khuyên ưu tiên mỹ phẩm.
  - Có hai nghĩa "bị chặn": chặn ở mọi bề mặt (FR-64) và chỉ chặn ở Social Publisher (FR-49, cờ "có cho dùng Social Publisher không" trong FR-84). Hai nghĩa đang dùng chung một từ.
  - "Cho phép kèm kiểm tra giấy tờ" nghĩa là ai kiểm tra, kiểm tra ở cấp Nhà bán, shop hay Sản phẩm, và kiểm tra trước khi hiện ở đâu? Hệ thống không có thực thể shop (M-15), nên không có chỗ lưu giấy tờ.
- **Đề xuất:** Tách hai danh sách: "Chặn toàn nền tảng" và "Chặn Social Publisher". Sửa FR-49 để tham chiếu Hồ sơ pháp lý thay vì liệt kê cứng. Đặc tả "Cho phép kèm kiểm tra": ai kiểm tra, kiểm tra ở cấp nào, lưu bằng chứng ở đâu, kiểm tra chặn bề mặt nào.

### H-8. Chính sách giới thiệu: thời hạn và phiên bản mơ hồ, quy tắc (c) có thể làm lỗ

- **Vị trí:** FR-33, FR-39, §5.9, UJ-4, FR-32.
- **Trích dẫn:**
  - FR-33(c): "Thưởng bằng X% Hoa hồng affiliate mà Chủ hệ thống nhận được từ mọi đơn Đã duyệt".
  - FR-33: "Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu".
  - UJ-4: "Từ 01/12 đến 31/12: nhận 5% … trong 90 ngày kể từ khi bạn bè đăng ký".
- **Vấn đề:**
  - Một người bạn đăng ký ngày 31/12 và mua ngày 15/01, khi chính sách tháng 12 đã hết hiệu lực. Hoa có được thưởng không? Thời hạn Quan hệ giới thiệu lấy theo phiên bản lúc đăng ký hay lúc phát sinh đơn?
  - Quy tắc (c) tính trên Hoa hồng **gộp**. Khi Tỉ lệ chia hoặc khuyến mại (FR-32) đẩy phần giữ lại xuống dưới X%, hai câu "trích từ phần giữ lại" và "không làm giảm tiền hoàn" không thể cùng đúng. Không có quy tắc nào giới hạn thưởng bằng phần giữ lại.
  - FR-39 nói Bút toán Thưởng giới thiệu "theo Trạng thái của đơn nguồn", tức là sinh ra từ lúc Chờ duyệt. UJ-4 và FR-33(a)(b) nói thưởng phát sinh khi đơn Đã duyệt.
  - "Đơn Đã duyệt đầu tiên" bị thu hồi thì đơn thứ hai có thành đơn đầu tiên không?
- **Đề xuất:**
  - Quan hệ giới thiệu chốt các tham số (thời hạn, trần) của phiên bản Chính sách giới thiệu có hiệu lực lúc đăng ký. Mức thưởng lấy theo C-3.
  - Thêm ràng buộc: tổng Thưởng giới thiệu và khuyến mại của một đơn không vượt quá phần Chủ hệ thống giữ lại, và mô phỏng ở FR-35 phải cảnh báo khi vượt.
  - Chốt một thời điểm sinh Bút toán (lúc Chờ duyệt hay lúc Đã duyệt) và định nghĩa "đầu tiên".

### H-9. Hệ quả của việc chưa eKYC chưa được xử lý: chia sẻ link, trại tài khoản giới thiệu, đăng ký lại sau khi bị khóa

- **Vị trí:** FR-8, FR-38, FR-70, FR-72, §2.2, §7 (Điều 25), R-18.
- **Trích dẫn:**
  - §2.2: "Affiliate/KOL bên ngoài muốn tạo link affiliate dưới tài khoản của chính họ" không phải người dùng.
  - R-18, cột giảm thiểu: "chỉ cấp Link hoàn tiền cho chính người mua".
  - FR-70: "Hai Thành viên dùng chung một số tài khoản ngân hàng thì cả hai bị gắn cờ".
- **Vấn đề:**
  - Link hoàn tiền là short link affiliate thô. Thành viên sao chép và đăng lên group được, và mọi đơn từ link đó quy về Sub_id của Thành viên. Thành viên trở thành affiliate trên thực tế. Đây đúng là tình huống Điều 25, và đúng là nhóm §2.2 loại trừ.
  - Không có FR nào phát hiện việc này (một Sub_id có đơn từ nhiều thiết bị hoặc nhiều địa chỉ giao hàng). Phương án giảm thiểu ở R-18 không có cơ chế nào để thực thi.
  - Không eKYC thì SIM rác và tài khoản ngân hàng thuê cho phép lập trại tài khoản để ăn thưởng (a) ở FR-33. FR-70 chỉ bắt được trùng khớp tuyệt đối.
  - Thành viên bị khóa vĩnh viễn (FR-72) đăng ký lại bằng số điện thoại mới, mà không có FR nào bắt việc đó.
- **Đề xuất:**
  - Thêm FR "Link hoàn tiền dùng cho chính Thành viên": phát hiện một Lượt chuyển đổi có nhiều đơn từ nhiều nguồn, có quy tắc ở FR-71, và có điều khoản sử dụng cấm chia sẻ.
  - Thêm quy tắc so khớp mờ (tên chủ tài khoản, thiết bị, địa chỉ IP) và danh sách chặn theo Tài khoản nhận tiền cho tài khoản đã bị khóa.
  - Nâng R-18 lên mức Cao, hoặc ghi rõ lý do giữ ở mức Trung bình, vì chính §7 dẫn rằng Cục TMĐT coi eKYC là điều kiện bắt buộc.

### H-10. Thuế: FR-89 không chạy được khi thiếu định danh người nhận, và Sổ hoàn tiền không có chỗ ghi khoản khấu trừ

- **Vị trí:** FR-89, FR-74, FR-29, §3 (Bút toán), FR-4, §13 Q10.
- **Trích dẫn:**
  - FR-89: "hệ thống tính số tiền khấu trừ và số tiền thực chuyển."
  - FR-74: "báo cáo chi trả theo Thành viên … (họ tên, số tiền, ngày chi)".
  - §3: "Có các loại: Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh, Chi trả."
  - FR-4: "Khi xóa, dữ liệu cá nhân được ẩn danh."
- **Vấn đề:**
  - Khấu trừ TNCN và cấp chứng từ khấu trừ cần mã số thuế hoặc số CCCD của người nhận. PRD không thu thập thông tin này, và chưa eKYC. "Họ tên" tự khai thì không dùng được cho kê khai.
  - Không có loại Bút toán cho khoản khấu trừ thuế hay phí chuyển khoản (Q10). Bút toán Chi trả ghi số gộp hay số thực chuyển?
  - FR-4 ẩn danh dữ liệu khi xóa tài khoản, làm mất họ tên mà FR-74 cần giữ cho quyết toán và cho thời hạn lưu chứng từ kế toán.
  - Bật quy tắc thuế trong khoảng giữa lúc xác minh và lúc chuyển thì số tiền trên mã QR đổi.
- **Đề xuất:**
  - Thêm FR "thu thập thông tin thuế", chỉ bắt buộc khi FR-89 bật và khi Yêu cầu chi trả từ ngưỡng trở lên.
  - Thêm các loại Bút toán "Khấu trừ thuế" và "Phí chuyển khoản".
  - Chốt quy tắc thuế vào Yêu cầu chi trả tại thời điểm xác minh.
  - Tách thời hạn lưu dữ liệu thuế ra khỏi luồng ẩn danh của FR-4.

### H-11. Điều kiện khả dụng "Chủ hệ thống đã nhận tiền" thiếu thực thể phụ thuộc, và cấp cấu hình không thống nhất

- **Vị trí:** FR-25, FR-23, FR-85, §3 (Điều kiện khả dụng).
- **Trích dẫn:**
  - FR-25: "'Chủ hệ thống đã nhận tiền cho kỳ đối soát chứa đơn đó'".
  - §3: "cấu hình được cho từng kênh affiliate".
  - FR-85: Điều kiện khả dụng là thuộc tính của Chương trình.
- **Vấn đề:**
  - Không có thực thể nào ghi "khoản kênh affiliate đã trả cho kỳ nào, gồm những đơn nào". FR-23 chỉ đối chiếu **tổng**. Lựa chọn thứ hai của FR-25 vì vậy không cài được.
  - "Kênh affiliate" (§3, FR-25) và "Chương trình" (FR-85) là hai cấp khác nhau. AccessTrade có nhiều Chương trình.
- **Đề xuất:** Thêm thực thể "Kỳ thanh toán của kênh" (số tiền, ngày nhận, danh sách Đơn ghi nhận hoặc khoảng thời gian). Ghi nhận việc nhận tiền phải qua Kế toán và có Nhật ký kiểm toán. Chốt cấp cấu hình là Chương trình.

### H-12. Đổi Quyền hoàn tiền, Tạm dừng hoặc Đóng một Chương trình: tiền đang chờ, Bài đăng và Cảnh báo giá xử lý thế nào?

- **Vị trí:** FR-85, FR-88, FR-80, R-1.
- **Trích dẫn:**
  - FR-85: "Chương trình có Quyền hoàn tiền khác *Cho phép* thì … không ghi Bút toán Hoàn tiền đơn".
  - FR-80: "Việc đồng bộ chuyển đổi cho các Lượt chuyển đổi đã có vẫn tiếp tục."
- **Vấn đề:**
  - R-1 là rủi ro mức Cao: một mạng affiliate cấm cashback. Khi Quyền hoàn tiền chuyển từ *Cho phép* sang *Cấm*, các Bút toán đang chờ duyệt bị hủy, được giữ, hay vẫn được trả? Đơn của những lượt bấm trước thời điểm đổi có được ghi Bút toán không?
  - Bài đăng đã đăng có link của một Chương trình đã Đóng, Cảnh báo giá trên Nhà bán bị Tạm dừng, Deal đang ghim: PRD không nói gì về các trường hợp này.
- **Đề xuất:** Thêm một FR "Hệ quả khi đổi trạng thái Chương trình hoặc Nhà bán", là một bảng có các cột: Bút toán đang chờ, Lượt chuyển đổi mới, Bài đăng đã đăng (đề xuất gỡ), Cảnh báo giá (tạm dừng và báo Thành viên), Deal, Cửa hàng hoàn tiền. Khuyến nghị giữ nghĩa vụ với các Lượt chuyển đổi tạo trước thời điểm đổi.

### H-13. Cùng một đơn có thể được ghi hai lần qua hai Chương trình

- **Vị trí:** FR-20, FR-21, FR-85, NFR-4.
- **Trích dẫn:**
  - FR-20: "Đồng bộ lại cùng một khoảng thời gian không tạo Đơn ghi nhận trùng."
  - FR-85: "Mỗi Lượt chuyển đổi đi qua đúng một Chương trình".
- **Vấn đề:**
  - Thành viên bấm link của Chương trình A (Lazada trực tiếp), rồi bấm link của Chương trình B (Lazada qua AccessTrade). Cả hai kênh đều có thể báo về cùng một mã đơn.
  - Việc chống trùng hiện chỉ nằm trong phạm vi một lần đồng bộ lại. Khóa idempotency của Đơn ghi nhận chưa được định nghĩa: có phải (Chương trình, mã đơn, dòng)? Có phải (Nhà bán, mã đơn, dòng)?
- **Đề xuất:** Định nghĩa khóa duy nhất của Đơn ghi nhận ở cấp Nhà bán. Thêm quy tắc xử lý khi hai Chương trình cùng báo một đơn (giữ đơn có Lượt chuyển đổi muộn hơn, đưa đơn còn lại vào hàng đợi của Kế toán).

### H-14. Bộ kiểm thử attribution bỏ sót kênh chính và chỉ chạy một lần

- **Vị trí:** FR-9, UJ-1, UJ-3, FR-53, FR-80.
- **Trích dẫn:**
  - FR-9: "đơn thử thật trên Safari iOS, Chrome Android, trình duyệt trong Zalo và trình duyệt trong Facebook".
  - UJ-1: "PWA đã thêm ra màn hình chính".
- **Vấn đề:**
  - Ma trận kiểm thử thiếu PWA ở chế độ standalone trên iOS và Android. Đây là kênh chính của UJ-1, và cũng là nơi Universal Link thường không mở được app.
  - Ma trận cũng thiếu trình duyệt trong Telegram (UJ-3 mở link cảnh báo từ Telegram), trong Instagram và trong TikTok (cả hai là Kênh MXH).
  - Kiểm thử chỉ chạy một lần trước khi phát hành. Không có yêu cầu giám sát liên tục, trong khi app của Nhà bán cập nhật hằng tuần.
  - "Đơn thử thật" do nhân sự tự đặt có thể vi phạm điều khoản cấm tự mua hoặc mua hộ (AccessTrade [19]), và có thể bị gắn cờ gian lận.
- **Đề xuất:**
  - Mở rộng ma trận kiểm thử với PWA standalone, Telegram, Instagram và TikTok.
  - Thêm FR giám sát attribution liên tục, dùng chỉ số SM-3 đã được định nghĩa lại theo từng Nhà bán, và tự cảnh báo khi chỉ số tụt.
  - Hỏi mạng affiliate về cách đặt đơn thử hợp lệ (§13).

### H-15. Giới hạn tần suất của AccessTrade mâu thuẫn trực tiếp với NFR-1, NFR-2 và NFR-10

- **Vị trí:** §4.3 (AccessTrade), addendum §B, NFR-1, NFR-2, NFR-10, FR-8, FR-14, FR-16.
- **Trích dẫn:**
  - §4.3: "10 request/phút".
  - NFR-10: "Khi chạm hạn mức, việc gọi được xếp hàng chờ, không bị bỏ."
  - NFR-1: "Chuyển đổi link … p95 ≤ 3 giây".
  - NFR-2: "Giá Deal đang hiển thị được kiểm tra lại ít nhất mỗi 15 phút."
- **Vấn đề:**
  - 10 request mỗi phút là hạn mức chung cho việc sinh link Lazada và TikTok Shop, tìm kiếm TikTok Shop, đồng bộ đơn, kiểm tra lại giá Deal (FR-14) và Điểm xu hướng. Với 100.000 Thành viên (NFR-7), con số này không đủ.
  - Xếp hàng chờ một yêu cầu tìm kiếm hay sinh link của người dùng trong nhiều phút thì trái với NFR-1.
  - PRD không nói link AccessTrade sinh qua API hay dựng từ mẫu (template deeplink). Kiến trúc sư phải đoán, và đó là quyết định quyết định khả thi.
- **Đề xuất:**
  - Phân loại lời gọi theo mức ưu tiên: lời gọi của người dùng, lời gọi nền và lời gọi đồng bộ, mỗi loại có hạn mức riêng.
  - Sửa NFR-10: chỉ lời gọi nền mới xếp hàng; lời gọi của người dùng thất bại nhanh và hiện thông báo.
  - Xác minh cơ chế sinh link của AccessTrade (dựng theo mẫu được thì không tốn lời gọi API) và ghi kết quả vào addendum.
  - Đặt NFR-2 theo Năng lực của từng Nguồn dữ liệu thay vì một con số chung.

### H-16. Bắt buộc khai Tài khoản nhận tiền khi đăng ký có thể trái nguyên tắc đồng ý và tối thiểu hóa dữ liệu

- **Vị trí:** FR-1, FR-2, §7 (Dữ liệu cá nhân), §13 Q9.
- **Trích dẫn:**
  - FR-1: "Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn".
  - FR-2: "Chưa khai đủ ba trường thì không hoàn tất được đăng ký."
  - §7: "Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ".
- **Vấn đề:**
  - Không ví là quyết định của chủ dự án. Còn bắt buộc khai ngay khi đăng ký là một quyết định riêng (Q9). Nếu dữ liệu nhạy cảm là điều kiện để dùng **mọi** tính năng, kể cả Cảnh báo giá, thì sự "đồng ý tách theo mục đích" không còn tự nguyện.
  - Việc này cũng mở rộng tập dữ liệu nhạy cảm sang cả những người không bao giờ được hoàn tiền.
  - Q9 mới nhìn việc này dưới góc tỉ lệ chuyển đổi, chưa nhìn dưới góc pháp lý.
- **Đề xuất:** Đưa vào Q9 khía cạnh pháp lý, gắn cờ `[NOTE FOR PM]` và hỏi luật sư cùng lúc với Q2. Chuẩn bị sẵn phương án "khai trước Yêu cầu chi trả đầu tiên" để đổi được bằng cấu hình.

### H-17. Nhãn "Giá thấp nhất" áp lên cả những kết quả không cùng mặt hàng

- **Vị trí:** FR-18, FR-17, FR-19, UJ-3, §7 (Quảng cáo).
- **Trích dẫn:**
  - FR-18: "Dòng có Giá sau hoàn thấp nhất mang nhãn nổi bật … 'Giá thấp nhất trong các kết quả tìm thấy lúc 14:32'".
  - FR-19: chỉ nhóm vượt ngưỡng mới "được dùng ở … nhãn giá thấp nhất (FR-18)".
- **Vấn đề:**
  - Tìm "Galaxy A56 8/256" sẽ trả về cả ốp lưng 50.000đ. Đọc đúng chữ của FR-18 thì ốp lưng nhận nhãn. FR-19 giới hạn việc dùng nhóm, nhưng FR-18 không giới hạn nhãn vào một nhóm.
  - Đây đúng là loại nhận định gây hiểu lầm mà §7 cấm.
- **Đề xuất:** Viết lại FR-18: nhãn chỉ gắn **trong một Nhóm sản phẩm tương đương** đủ điều kiện ở FR-19, và kết quả không thuộc nhóm nào thì không có nhãn. Thêm ca kiểm thử với phụ kiện.

### H-18. "Các Bộ kết nối đầu tiên" và tập kiểu dữ liệu, loại tham số ban đầu chưa được liệt kê

- **Vị trí:** §9.1 (thứ tự phụ thuộc, mục 2), FR-84, FR-86, FR-83, §4.3.
- **Trích dẫn:**
  - §9.1: "các Bộ kết nối đầu tiên".
  - FR-84: "Kiểu dữ liệu thuộc tính và loại tham số là một tập do hệ thống hỗ trợ."
- **Vấn đề:**
  - Không biết bản đầu cần những Bộ kết nối nào: Shopee, AccessTrade, Ecomobi, Involve Asia ("dự phòng")? Bộ kết nối Impact hay Agoda có cần cho UJ-8 không?
  - Tập kiểu dữ liệu ("…") và tập loại tham số chưa được liệt kê, mà chúng chính là ranh giới cấu hình và code ở §5.16.
  - Người chia epic không ước lượng được phạm vi. Kiến trúc sư không biết UI dựng từ khai báo phải hỗ trợ những thành phần nào (bộ chọn khoảng ngày, bộ đếm số khách…).
- **Đề xuất:** Thêm một bảng "Bộ kết nối trong bản phát hành đầu" có cột thao tác hỗ trợ. Liệt kê đóng tập kiểu dữ liệu và tập loại tham số. Ghi rõ UJ-8 có cần chạy được với dữ liệu thật lúc ra mắt hay chỉ cần chứng minh khung (§13 Q20).

### H-19. Không có nút dừng khẩn cấp cho một Chính sách sai đang chạy

- **Vị trí:** FR-34, FR-36, FR-31.
- **Trích dẫn:**
  - FR-34: "Phiên bản đã phê duyệt không sửa được. Muốn thay đổi thì tạo phiên bản mới."
  - FR-31: "Hệ thống cảnh báo, nhưng không chặn, khi Tỉ lệ chia nằm ngoài dải tham chiếu".
- **Vấn đề:**
  - Nếu một phiên bản cấu hình Tỉ lệ chia 100% (hoặc 1000% do nhập nhầm đơn vị, trong khi FR-31 chỉ chặn ngoài khoảng 0–100%) được duyệt và chạy, cách sửa duy nhất là soạn phiên bản mới, mô phỏng và chờ Owner duyệt.
  - Trong thời gian đó mọi đơn đều bị khóa vào tỉ lệ sai (C-3).
  - Không có trạng thái để hủy một phiên bản Đã lên lịch trước khi nó bắt đầu.
- **Đề xuất:** Thêm thao tác "Dừng khẩn cấp" (Owner, hoặc hai người cùng xác nhận). Thao tác này kết thúc Kỳ hiệu lực ngay và quay về phiên bản nền. Thêm thao tác "Hủy lịch" cho phiên bản chưa có hiệu lực. Ghi rõ đơn phát sinh trong khoảng sai được xử lý ra sao.

### H-20. "Điều kiện an toàn" về dữ liệu Shopee được tuyên bố nhưng không có trong yêu cầu

- **Vị trí:** addendum §G, FR-49, FR-11, addendum §B (Flash sale), §4.3 (Kênh dữ liệu Tiki, Nguồn Deal bổ sung).
- **Trích dẫn:**
  - Addendum §G: "dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49, addendum §B)".
  - FR-49: "từ kênh affiliate chính thức **hoặc Nguồn dữ liệu**".
  - Addendum §B: "Endpoint không chính thức `api/v4/flash_sale/flash_sale_get_items`".
- **Vấn đề:**
  - Không FR nào cấm dùng Nguồn dữ liệu không chính thức. Chính FR-49 cho phép lấy "hoặc Nguồn dữ liệu". Addendum còn liệt kê endpoint flash sale không chính thức của Shopee như một tuyến dữ liệu.
  - Nguồn dữ liệu (§3) không có thuộc tính pháp lý hay điều khoản. Admin vận hành bật được một nguồn cào dữ liệu trái điều khoản mà không cần ai duyệt.
- **Đề xuất:** Thêm FR "Duyệt Nguồn dữ liệu": mỗi nguồn có trạng thái tuân thủ điều khoản kèm bằng chứng, cần Owner duyệt, và có danh sách cấm (cào Shopee). Sửa câu ở addendum §G cho khớp với yêu cầu thật.

---

## MEDIUM

### M-1. Máy trạng thái Bài đăng còn lỗ
- **Vị trí:** FR-54, FR-55.
- **Trích dẫn:** "*Nháp → Chờ duyệt → Đã duyệt / Bị trả lại (kèm góp ý) → Đã lên lịch → Đã đăng → Đã gỡ*"; "Khi đăng thất bại, hệ thống … giữ bài ở trạng thái Đã lên lịch kèm cờ lỗi."; "Bài đã duyệt mà bị sửa thì tự quay về Chờ duyệt."
- **Vấn đề:**
  - "Đăng ngay" có bỏ qua trạng thái Đã lên lịch không?
  - Đăng thất bại có được thử lại tự động không?
  - Bị trả lại thì quay về Nháp hay không?
  - Bài TikTok đăng tay chuyển sang Đã đăng bằng cách nào (nhập URL bài)?
  - Bài bị Meta tự gỡ thì ở trạng thái nào?
  - Admin vận hành sửa một bài Đã duyệt rồi tự duyệt lại bản sửa của chính mình: nguyên tắc tách quyền chỉ xét "người soạn", không xét "người sửa bản cuối".
- **Đề xuất:** Vẽ bảng chuyển trạng thái đầy đủ. Định nghĩa "người soạn" là mọi người đã sửa nội dung kể từ lần duyệt trước.

### M-2. Số click và attribution của Bài đăng không đo được như PRD viết
- **Vị trí:** FR-53, FR-56, FR-9, §3 (Lượt chuyển đổi).
- **Trích dẫn:** FR-56: "thống kê click"; FR-53: "Admin vận hành bật được chế độ A/B giữa (a) và (b)"; FR-9: "Không dùng trang trung gian tự chuyển hướng".
- **Vấn đề:**
  - Link ở chế độ (a) đi thẳng sang Nhà bán, nên nền tảng không thấy click nếu không có chuyển hướng phía máy chủ.
  - Ở chế độ (b), Thành viên đăng nhập rồi bấm mua, nên đơn mang Sub_id của Thành viên chứ không mang Sub_id của Bài đăng. FR-56 vì vậy đếm thiếu cho nhánh (b), và phép so A/B bị lệch ngay từ cách đo.
- **Đề xuất:** Cho phép chuyển hướng 302 phía máy chủ (không phải trang trung gian) để đếm click. Lưu "Bài đăng nguồn" vào Lượt chuyển đổi để quy đơn nhánh (b) về cả Thành viên lẫn Bài đăng.

### M-3. Kênh thông báo và OTP không khớp với cách đăng ký
- **Vị trí:** FR-1, FR-3, FR-57, §4.3.
- **Trích dẫn:** FR-57: "Thông báo về tiền và bảo mật … luôn được gửi tới ít nhất một kênh đã xác thực"; danh sách kênh: "Zalo, Telegram, Web Push, email".
- **Vấn đề:**
  - SMS không có trong danh sách kênh. Thành viên đăng ký bằng số điện thoại có thể không có kênh "đã xác thực" nào trong danh sách.
  - Thành viên đăng ký bằng email không bắt buộc có số điện thoại (FR-1 chỉ bắt người đăng nhập Google), vậy OTP ở FR-3 gửi qua đâu?
- **Đề xuất:** Thêm SMS làm kênh cho thông báo bảo mật. Bắt buộc mọi Thành viên có số điện thoại đã xác thực trước khi khai Tài khoản nhận tiền, hoặc định nghĩa OTP qua email.

### M-4. Công thức "tổng nghĩa vụ chi trả" bỏ sót phần tiền đang khóa cho chi trả
- **Vị trí:** FR-73, §3 (Số dư khả dụng), FR-28.
- **Trích dẫn:** FR-73: "tổng nghĩa vụ chi trả (Số dư chờ duyệt + Số dư khả dụng của mọi Thành viên)"; §3: Số dư khả dụng "trừ đi các khoản đã chi hoặc đang chờ chi".
- **Vấn đề:** Tiền của các Yêu cầu chi trả đang mở bị trừ khỏi Số dư khả dụng, nên không nằm trong "nghĩa vụ". Dashboard báo thấp hơn số Chủ hệ thống thật sự nợ. Số dư âm cũng làm tổng bị kéo xuống.
- **Đề xuất:** Nghĩa vụ = chờ duyệt + khả dụng (chỉ phần dương) + đang khóa chi. Hiện riêng tổng số dư âm thành một khoản phải thu.

### M-5. Số dư âm: chưa nói gì về xóa tài khoản, khóa tài khoản, hay thu hồi sau khi đã chi
- **Vị trí:** FR-26, FR-4, FR-72, FR-32, FR-39, §13 Q15.
- **Trích dẫn:** FR-26: "Số dư khả dụng được phép âm. Phần âm được bù dần"; FR-4: "Không xóa được tài khoản khi còn Số dư khả dụng".
- **Vấn đề:**
  - Thành viên có số dư âm xóa được tài khoản để thoát nợ không? "Còn Số dư" có tính số âm không?
  - Thu hồi sau khi tiền đã chi thì Chủ hệ thống có đòi lại không?
  - Thưởng khuyến mại gắn với một đơn bị thu hồi xử lý thế nào? FR-32 chỉ nói Bút toán "theo Trạng thái", không nói tới Bị thu hồi.
- **Đề xuất:** Bổ sung các ca này vào FR-26, FR-4 và FR-32. Đặt một ngưỡng âm để tự khóa Yêu cầu chi trả và gắn cờ.

### M-6. Tỉ giá và làm tròn cho tiền thật chưa được định nghĩa
- **Vị trí:** FR-7, FR-21, FR-24, NFR-4, addendum §I (Du lịch trả USD).
- **Trích dẫn:** FR-7: "quy đổi sang VND theo tỉ giá cấu hình"; FR-21: "Hoa hồng thực tế (tiền tệ gốc và quy đổi VND)"; FR-7: "làm tròn xuống tới 100đ".
- **Vấn đề:**
  - Bút toán dùng tỉ giá tại thời điểm nào: đặt đơn, duyệt hay nhận tiền? Hoa hồng USD (Agoda) được trả sau nhiều tháng, nên chênh lệch tỉ giá do ai chịu?
  - Tỉ giá cấu hình không có phiên bản, nên câu "cùng đầu vào cho cùng kết quả" ở FR-7 không kiểm thử được.
  - Phép nhân Hoa hồng × Tỉ lệ chia ở FR-24 làm tròn thế nào? Chỉ Hoàn tiền dự kiến mới có quy tắc làm tròn.
- **Đề xuất:** Đưa tỉ giá vào dữ liệu có phiên bản, do Kế toán quản lý. Chốt mốc tỉ giá cho Bút toán. Chốt quy tắc làm tròn cho Bút toán (làm tròn xuống tới đồng) và nói phần dư làm tròn thuộc về ai.

### M-7. Trần hoa hồng tính theo đơn hay theo dòng đơn?
- **Vị trí:** §3 (Trần hoa hồng, Đơn ghi nhận), FR-7.
- **Trích dẫn:** §3: "mức Hoa hồng tối đa mỗi đơn"; Đơn ghi nhận là "một Hành động chuyển đổi (dòng đơn hàng…)".
- **Vấn đề:** Đơn ghi nhận ở cấp dòng, trần ở cấp đơn. Khi một đơn có nhiều dòng thì phân bổ trần ra sao? Thẻ tóm tắt sẽ hứa sai với giỏ nhiều món.
- **Đề xuất:** Ghi rõ cấp áp dụng trần theo từng Chương trình (dòng hay đơn) và quy tắc phân bổ.

### M-8. Đơn của Khách làm ngập danh sách "Đơn chưa quy được"
- **Vị trí:** FR-8, FR-21, §4.1.
- **Trích dẫn:** FR-8: "link đi tới Nhà bán với mã của Chủ hệ thống và không có Sub_id Thành viên"; FR-21: "Đơn có Sub_id không hợp lệ hoặc không có Sub_id được đưa vào danh sách 'Đơn chưa quy được'".
- **Vấn đề:** Mọi đơn của Khách và mọi đơn ngoài nền tảng sẽ vào hàng đợi của Kế toán. Sub_id của Khách cũng chưa được định nghĩa.
- **Đề xuất:** Định nghĩa Sub_id cho Khách (loại "khách" kèm mã Lượt chuyển đổi), ghi doanh thu thẳng cho Chủ hệ thống, và không đưa các đơn này vào hàng đợi.

### M-9. Ghi nhận đơn thủ công là một lỗ gian lận
- **Vị trí:** FR-67, §4.2 (ma trận).
- **Trích dẫn:** FR-67: "Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate."
- **Vấn đề:**
  - Đơn chưa quy được là đơn của người khác hoặc của Khách. Ảnh chụp màn hình làm giả được. Một Thành viên nhận vơ đơn mồ côi thì được ghi tiền.
  - Ma trận cho Kế toán vừa đề xuất vừa duyệt Bút toán Điều chỉnh (khi dưới ngưỡng, không phải người đề xuất), nên hai Kế toán thông đồng được.
- **Đề xuất:** Bắt buộc khớp nhiều trường (mã đơn, thời điểm gần Lượt chuyển đổi của chính Thành viên, giá trị đơn). Chỉ ghi thủ công cho đơn có Lượt chuyển đổi của chính Thành viên trong cửa sổ cookie.

### M-10. Không biết tần suất cập nhật giá cho Cảnh báo giá, và tập Sản phẩm theo dõi không có giới hạn
- **Vị trí:** FR-41, FR-45, UJ-3.
- **Trích dẫn:** FR-41: "ghi mốc giá định kỳ"; §5.10: "Sản phẩm từng được xem"; FR-45: "trong vòng 30 phút kể từ khi hệ thống ghi nhận được giá".
- **Vấn đề:**
  - Mốc 30 phút tính từ lúc hệ thống ghi nhận được giá, nên lời hứa ở UJ-3 thực ra phụ thuộc vào chu kỳ lấy giá, mà chu kỳ này chưa được định nghĩa.
  - "Từng được xem" làm tập Sản phẩm phải theo dõi tăng không giới hạn, va vào H-15.
- **Đề xuất:** Định nghĩa chu kỳ lấy giá theo từng loại Sản phẩm (có Cảnh báo giá, Deal, chỉ được xem) và theo Năng lực của Nguồn dữ liệu. Đặt thời hạn ngừng theo dõi.

### M-11. Không kiểm tra lại được giá với Nhà bán chỉ có datafeed
- **Vị trí:** FR-14, NFR-2, SM-9, addendum §B (Lazada).
- **Trích dẫn:** FR-14: "Trước khi sinh Link hoàn tiền từ thẻ Deal, hệ thống kiểm tra lại giá Sản phẩm."
- **Vấn đề:** Lazada qua AccessTrade chỉ có datafeed và không có giá thời gian thực, nên yêu cầu này không thực hiện được. SM-9 cũng không đo được.
- **Đề xuất:** Thêm năng lực "lấy giá thời gian thực" vào Năng lực Nhà bán. Nhà bán không có năng lực này thì hiện "giá lúc HH:MM, có thể đã đổi".

### M-12. % giảm trên thẻ Deal được tính trên một con số ước tính
- **Vị trí:** FR-12, UJ-2, §7 (Quảng cáo).
- **Trích dẫn:** FR-12: "tag % giảm, tính trên Giá sau hoàn so với giá gốc".
- **Vấn đề:** Mức giảm quảng cáo gộp cả tiền hoàn, vốn chỉ là ước tính (§3) và có thể mất. Như vậy là thổi phồng mức giảm, và có rủi ro bị coi là quảng cáo gây nhầm lẫn.
- **Đề xuất:** Tag % giảm tính trên giá deal so với giá gốc. Tiền hoàn hiện như một dòng cộng thêm riêng.

### M-13. Thư viện mẫu hoa hồng lẫn khái niệm và thiếu phụ thuộc
- **Vị trí:** FR-87, §4.3.
- **Trích dẫn:** "M3 % theo loại publisher … M8 kết hợp nhiều quy tắc; M9 cài app hoặc sự kiện trong app … M12 ngưỡng và chu kỳ thanh toán của kênh; M13 giới hạn nguồn traffic."
- **Vấn đề:**
  - M12 và M13 không phải mẫu tính hoa hồng mà là thuộc tính của Chương trình.
  - M3 vô nghĩa, vì publisher luôn là Chủ hệ thống.
  - M8 không có ngữ nghĩa kết hợp (cộng, lấy giá trị lớn nhất, hay khớp quy tắc đầu tiên).
  - M9 cần một MMP, mà §4.3 không có.
  - M4 (bậc sản lượng) và M6 (khách mới) không biết được tại thời điểm ước tính.
- **Đề xuất:** Tách M12 và M13 ra khỏi thư viện. Định nghĩa ngữ nghĩa của M8. Hoặc thêm MMP vào §4.3, hoặc hoãn M9. Định nghĩa cách hiển thị ước tính cho M4 và M6.

### M-14. Có hai vòng đời chồng lên nhau cho Nhà bán và Chương trình
- **Vị trí:** FR-80, FR-88, FR-84.
- **Trích dẫn:** FR-80: "thêm, sửa, bật và tắt Nhà bán"; FR-88: "*Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*".
- **Vấn đề:**
  - "Bật/tắt" và vòng đời ở FR-88 là hai mô hình khác nhau cho cùng một thực thể.
  - Đi từ Tạm dừng về Đang mở có cần duyệt lại không?
  - Checklist 11 mục bị áp đồng loạt lên cả Lĩnh vực, trong khi Lĩnh vực không có kiểm thử attribution.
  - Hồ sơ Lĩnh vực có phiên bản, nhưng đổi Mẫu vòng đời đơn thì áp cho đơn đang chờ hay chỉ cho đơn mới?
- **Đề xuất:** Bỏ "bật/tắt" và chỉ dùng vòng đời ở FR-88. Tách checklist cho từng loại bản ghi. Đơn đang chờ giữ phiên bản Hồ sơ Lĩnh vực có hiệu lực lúc tạo đơn.

### M-15. Có thuật ngữ được dùng mà §3 không định nghĩa, hoặc dùng không nhất quán
- **Vị trí:** §0 ("Mọi thuật ngữ nghiệp vụ được định nghĩa một lần ở §3"), §3, toàn văn.
- **Vấn đề:**
  - **Chủ hệ thống:** vừa là chủ thể pháp lý và kinh doanh, vừa là Vai trò CMS (Owner). Từ này không có trong §3.
  - **Shop:** dùng trong định danh Sản phẩm, trong FR-78, trong yêu cầu gỡ của shop và trong Q16 (xin phép shop). Không có định nghĩa và không có thực thể.
  - **Kênh affiliate:** dùng thay cho Chương trình hoặc Mạng affiliate một cách tùy tiện (FR-8, FR-20, FR-25).
  - Các từ khác chưa có định nghĩa: Hoa hồng ước tính, Thời gian duyệt dự kiến, Mã giới thiệu và link giới thiệu, Đã chi, cờ gian lận, Đơn chưa quy được, phiên bản nền, Giá flash sale, Giá deal, giá gốc, Giá bán.
  - Còn sót "đa sàn" ở §5.4 và FR-16 sau khi đã đổi sang Nhà bán. "ngành" và "Ngành hàng" được dùng lẫn nhau.
- **Đề xuất:** Bổ sung các mục còn thiếu vào §3. Thêm thực thể Shop với các thuộc tính tối thiểu (mã, Nhà bán, trạng thái gỡ, giấy tờ). Rà toàn văn để mỗi khái niệm chỉ dùng một từ.

### M-16. "Lượt chuyển đổi" và "Hành động chuyển đổi" dễ gây nhầm
- **Vị trí:** §3.
- **Trích dẫn:** "Lượt chuyển đổi — một lần hệ thống sinh Link hoàn tiền"; "Hành động chuyển đổi — hành động được Nhà bán trả Hoa hồng".
- **Vấn đề:** Trong ngành affiliate, "conversion" là đơn hàng. Ở đây "Lượt chuyển đổi" lại là lượt bấm hoặc lượt sinh link. Lập trình viên và các tài liệu sau sẽ nhầm. FR-56 lại dùng thêm từ "click".
- **Đề xuất:** Đổi tên thành "Lượt nhận link" hoặc "Lượt đi tới Nhà bán", và giữ chữ "chuyển đổi" cho đơn hàng.

### M-17. NFR-11 tự mâu thuẫn và không kiểm thử được như đang viết
- **Vị trí:** NFR-11, FR-62, FR-51, FR-53, FR-86.
- **Trích dẫn:** NFR-11: "Code không chứa tên Lĩnh vực, Nhà bán hay Chương trình nào."; FR-62: "đã khai báo với Shopee, Lazada hoặc AccessTrade"; FR-51: "tên Sàn TMĐT khác trong bài TikTok".
- **Vấn đề:**
  - Bộ kết nối riêng của Shopee bắt buộc phải mang tên Shopee trong code.
  - FR-62 và FR-51 viết cứng tên Nhà bán và khái niệm TMĐT vào yêu cầu.
  - Việc khai báo Kênh MXH với chương trình affiliate (FR-55, FR-62) nên đặt ở cấp Chương trình.
- **Đề xuất:** Viết lại NFR-11: "luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình; tên chỉ xuất hiện trong Bộ kết nối và dữ liệu khởi tạo". Sửa FR-62 để việc khai báo Kênh MXH đặt theo Chương trình. Sửa FR-51 để dùng danh sách cấm trong Hồ sơ pháp lý.

### M-18. Bảng rủi ro có giảm thiểu không có FR đi kèm, và thiếu rủi ro
- **Vị trí:** §10 (R-10 và các rủi ro chưa có).
- **Trích dẫn:** R-10: "tắt được từng tính năng theo cấu hình `[ASSUMPTION]`".
- **Vấn đề:**
  - Không có FR nào định nghĩa cờ bật/tắt tính năng, dù đó là giảm thiểu chính cho rủi ro "phạm vi lớn" khi chủ dự án chọn không làm MVP.
  - Bảng còn thiếu các rủi ro sau:
    - chiếm tài khoản để đổi nơi nhận tiền (C-4);
    - gian lận nội bộ (C-5);
    - giới hạn tần suất của kênh (H-15);
    - chênh lệch giữa Hoàn tiền dự kiến và tiền thật gây Khiếu nại (UJ-1: 18.000đ thành 16.000đ);
    - Thành viên chia sẻ link (H-9).
- **Đề xuất:** Thêm FR "Cờ tính năng" (theo trụ cột, theo Lĩnh vực, theo Nhà bán; có Nhật ký kiểm toán). Thêm các rủi ro còn thiếu vào bảng.

### M-19. Các yêu cầu ở §7 không có FR hoặc NFR đi kèm
- **Vị trí:** §7 (Dữ liệu cá nhân; Luật TMĐT), FR-70, FR-1.
- **Trích dẫn:** "thông báo vi phạm dữ liệu trong 72 giờ"; "Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh"; "nếu dữ liệu lưu trên cloud ở nước ngoài…".
- **Vấn đề:**
  - Không có năng lực nào để phát hiện và xử lý sự cố vi phạm dữ liệu.
  - FR-63 không có trang thông tin chủ thể vận hành.
  - Email, Telegram và Web Push là dịch vụ ở nước ngoài và nhận dữ liệu gắn với Thành viên (số tiền, đơn hàng), nhưng §7 chỉ nhắc tới cloud.
  - FR-70 dùng "dấu vết thiết bị", việc này cần một mục đích đồng ý riêng ở FR-1.
- **Đề xuất:** Thêm NFR về xử lý sự cố dữ liệu (phát hiện, quy trình, mốc 72 giờ). Thêm trang thông tin chủ thể vào FR-63. Thêm mục đích "chống gian lận" vào FR-1. Liệt kê các bên xử lý dữ liệu ở nước ngoài.

### M-20. Đồng ý lại điều khoản và quyền xóa bị chặn trong thời gian dài
- **Vị trí:** FR-63, FR-4.
- **Trích dẫn:** FR-63: "Thành viên được yêu cầu đồng ý lại ở lần đăng nhập kế tiếp"; FR-4: "Không xóa được tài khoản khi còn … Số dư chờ duyệt".
- **Vấn đề:**
  - Thành viên từ chối điều khoản mới thì tài khoản và số dư xử lý ra sao?
  - Phiên PWA kéo dài, nên "lần đăng nhập kế tiếp" có thể là nhiều tháng sau.
  - Số dư chờ duyệt với du lịch có thể kéo dài hơn 120 ngày, nên quyền xóa bị chặn suốt thời gian đó. Thành viên không có lựa chọn từ bỏ số dư để xóa ngay.
- **Đề xuất:** Hỏi đồng ý lại ở lần mở app kế tiếp, không đợi đăng nhập. Định nghĩa nhánh từ chối điều khoản. Cho Thành viên chọn "từ bỏ số dư và xóa ngay", có xác nhận hai lần.

### M-21. Ngân sách khuyến mại tiêu vào lúc nào?
- **Vị trí:** FR-32, FR-7.
- **Trích dẫn:** "Khi tổng ngân sách hết, quy tắc tự dừng."
- **Vấn đề:**
  - Ngân sách bị trừ khi Bút toán ở trạng thái chờ hay khi đã duyệt? Bút toán chờ bị hủy có trả lại ngân sách không? Khi nhiều đơn đến cùng lúc mà ngân sách sắp hết thì xử lý thế nào?
  - Hoàn tiền dự kiến trên thẻ có cộng khuyến mại không?
  - FR-32 có ví dụ "tăng Tỉ lệ chia cho một ngành trong một khung giờ", trùng với phiên bản theo kỳ ở FR-31 và FR-34.
- **Đề xuất:** Chốt ngữ nghĩa trừ ngân sách (giữ chỗ khi Bút toán chờ, giải phóng khi hủy). Phân định rõ phần nào thuộc FR-31 và phần nào thuộc FR-32.

### M-22. FR-51 và FR-52 có điều kiện không kiểm thử được
- **Vị trí:** FR-51, FR-52, FR-50.
- **Trích dẫn:** FR-51: "các từ 'nhất', 'rẻ nhất', 'tốt nhất' khi chưa có tài liệu chứng minh"; FR-52: "khi có AI tham gia viết".
- **Vấn đề:**
  - Không có trường nào để đính kèm "tài liệu chứng minh", nên hệ thống không biết khi nào đã có.
  - Bản thân bước "AI kiểm tra rủi ro" có tính là "AI tham gia viết" không?
- **Đề xuất:** Thêm trường đính kèm bằng chứng cho từng tuyên bố. Định nghĩa "AI tham gia viết" là có ít nhất một đoạn do AI đề xuất được chấp nhận vào bài (đúng như dữ liệu FR-50 đã lưu).

### M-23. Media của shop: chuyển mã, tỉ lệ khung hình, đăng tay và link trong bio
- **Vị trí:** FR-78, FR-53, FR-55, FR-65, addendum §E.
- **Trích dẫn:** FR-78: "không cắt ghép"; addendum §E: "Hệ thống có thể cần chuyển mã … nhưng không được sửa nội dung"; FR-53: "Instagram: link ở bio hoặc Story".
- **Vấn đề:**
  - Reels cần khung 9:16. Video ngang của shop thì phải cắt (trái FR-78) hoặc thêm viền đen (có tính là sửa không?).
  - Bài TikTok đăng tay thì không gỡ được từ CMS khi có Yêu cầu gỡ (FR-65).
  - Instagram chỉ có một link trong bio, nên nhiều bài sẽ dùng chung Sub_id nào?
- **Đề xuất:** Liệt kê các phép biến đổi được phép (chuyển mã, đổi độ phân giải, thêm viền). Thêm nhiệm vụ gỡ tay có theo dõi cho bài TikTok. Định nghĩa một trang đích link-in-bio liệt kê các Bài đăng, mỗi mục mang Sub_id riêng.

### M-24. Tự bỏ tham số tracking của bên thứ ba là một giả định nguy hiểm
- **Vị trí:** FR-5.
- **Trích dẫn:** "Hệ thống tự bỏ các tham số tracking của bên thứ ba có sẵn trong Link gốc."
- **Vấn đề:** Thay link affiliate của publisher khác bằng link của mình có thể bị mạng affiliate coi là chiếm link (link hijacking), và chương trình nào cũng có thể cấm. Đây là thêm một điểm phơi bày cho R-1.
- **Đề xuất:** Đưa câu hỏi này vào §13 Q1. Cho việc bỏ tham số thành cấu hình theo Chương trình, mặc định tắt cho tới khi có văn bản xác nhận.

### M-25. Một loạt chỉ số và yêu cầu không đo được
- **Vị trí:** SM-3, NFR-4, NFR-7, FR-77, FR-19 và SM-8, FR-56, FR-79, NFR-1.
- **Trích dẫn:**
  - SM-3: "số đơn có Sub_id Thành viên chia cho số đơn mà Thành viên tự báo (qua Khiếu nại cộng đơn ghi nhận)".
  - NFR-7: "mà không phải thiết kế lại".
  - FR-19: "Sản phẩm nhiều traffic".
  - FR-79: "nhóm Hoa hồng cao nhất".
- **Vấn đề:**
  - Mẫu số của SM-3 phụ thuộc vào việc Thành viên có chịu khiếu nại hay không, nên chỉ số này không phản ánh attribution.
  - NFR-7 không có tải mục tiêu (số yêu cầu mỗi giây, số người dùng đồng thời).
  - FR-77 không có công thức Điểm xu hướng hay cách chuẩn hóa giữa các nguồn, nên không viết được ca kiểm thử.
  - Bộ mẫu kiểm thử của SM-8 là điều kiện phát hành, nhưng không ai được giao làm (Q4), và không có giám sát độ chính xác khi đã chạy thật.
  - FR-56 "gợi ý khung giờ hiệu quả" không có tiêu chí chấp nhận.
  - Các ngưỡng "nhiều traffic", "nhóm Hoa hồng cao nhất" và "mạng 4G" (NFR-1) chưa được định nghĩa.
- **Đề xuất:**
  - Định nghĩa lại SM-3 bằng đơn thử định kỳ (một mẫu số có kiểm soát).
  - Đặt tải mục tiêu cho NFR-7.
  - Đặc tả khung công thức cho FR-77 (tín hiệu chuẩn hóa theo phân vị trong Ngành hàng, có trọng số).
  - Giao người sở hữu, cỡ mẫu và cách lấy mẫu cho bộ kiểm thử SM-8, và thêm việc lấy mẫu kiểm tra hằng tuần khi đã chạy thật.
  - Định nghĩa các ngưỡng còn thiếu.

### M-26. Ngõ cụt khi Nhà bán không có hoàn tiền và không có thông tin Sản phẩm
- **Vị trí:** FR-5, FR-81, FR-85, FR-82.
- **Trích dẫn:** FR-81: "Nhà bán không có thông tin Sản phẩm thì Link gốc dẫn tới Cửa hàng hoàn tiền"; FR-85: Chương trình không có *Cho phép* thì "không có Cửa hàng hoàn tiền".
- **Vấn đề:** Một Nhà bán vừa không có thông tin Sản phẩm vừa không được hoàn tiền: dán link của Nhà bán đó thì đi tới đâu?
- **Đề xuất:** Định nghĩa thông điệp và hành vi cho trường hợp này (ví dụ "Nhà bán này chưa có hoàn tiền", kèm link thường nếu Chương trình cho phép).

### M-27. Kẻ xấu dùng FR-70 để khóa chi trả của người khác
- **Vị trí:** FR-70, FR-2.
- **Trích dẫn:** FR-70: "Hai Thành viên dùng chung một số tài khoản ngân hàng thì cả hai bị gắn cờ, và Yêu cầu chi trả của họ bị chặn".
- **Vấn đề:** Không cần xác minh quyền sở hữu tài khoản ngân hàng, kẻ xấu chỉ cần khai số tài khoản của nạn nhân là chặn được chi trả của nạn nhân.
- **Đề xuất:** Chỉ gắn cờ tài khoản mới hơn. Người khai trước được giữ quyền chi trả, trong khi Kiểm soát rủi ro xem xét.

---

## LOW

### L-1. Chỉ mục giả định §14 đã cũ
- **Vị trí:** §14.
- **Trích dẫn:** "§2.3: Các hành trình UJ-1 đến UJ-7"; "§7: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn".
- **Vấn đề:** §14 bỏ sót UJ-8. Giả định ghi cho §7 không có tag `[ASSUMPTION]` nào ở §7 (nội dung thật nằm ở FR-64).
- **Đề xuất:** Đồng bộ lại §14 với các tag trong thân bài.

### L-2. Một số UJ không khớp với FR
- **Vị trí:** UJ-1, FR-10; UJ-3, FR-42.
- **Trích dẫn:** UJ-1: "Lan bấm nút mua. App Lazada mở thẳng"; FR-10: "Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia".
- **Vấn đề:**
  - Theo FR-10, Lan phải thấy thẻ tóm tắt của Lazada trước khi app mở.
  - UJ-3 có biểu đồ 90 ngày ngay khi ra mắt, trong khi FR-42 nói hệ thống chỉ bắt đầu theo dõi từ khi có người xem.
- **Đề xuất:** Sửa UJ cho khớp với FR, hoặc thêm vào kế hoạch ra mắt một bước nạp sẵn Lịch sử giá.

### L-3. Kỳ hiệu lực trong UJ-7 không khớp với định nghĩa ở §3
- **Vị trí:** UJ-7, §3 (Kỳ hiệu lực).
- **Trích dẫn:** UJ-7: "từ 00:00 12/12 đến 23:59 12/12"; §3: "`[bắt đầu, kết thúc)`".
- **Vấn đề:** Một đơn đặt lúc 23:59:30 rơi vào vùng mơ hồ.
- **Đề xuất:** Viết UJ-7 theo khoảng nửa mở: "đến trước 00:00 13/12".

### L-4. Cảnh báo giá với Lĩnh vực có giá theo tham số
- **Vị trí:** FR-44, FR-41.
- **Trích dẫn:** FR-44: "Cảnh báo giá lưu kèm bộ tham số đó."
- **Vấn đề:** Cảnh báo có ngày nhận phòng đã qua mà vẫn chạy cho tới hết 90 ngày. Lịch sử giá theo từng bộ tham số tăng rất nhanh.
- **Đề xuất:** Cảnh báo tự hết hạn khi tham số ngày đã qua. Giới hạn số bộ tham số được theo dõi cho mỗi Sản phẩm.

### L-5. Điều kiện "Thành viên mới" ở FR-33 là thừa
- **Vị trí:** FR-33, FR-38.
- **Trích dẫn:** FR-33: "điều kiện Người được giới thiệu phải là Thành viên mới"; FR-38: "Mã giới thiệu chỉ gắn được ở bước đăng ký".
- **Vấn đề:** Người được giới thiệu nào cũng là Thành viên mới. Có thể ý định thật là "khách mới của Nhà bán"?
- **Đề xuất:** Làm rõ ý định, hoặc bỏ điều kiện này.

### L-6. Addendum §A còn sót khái niệm ví và MVP
- **Vị trí:** Addendum §A.
- **Trích dẫn:** "Wallet & Cashback Balance Engine"; "SQLite cho MVP".
- **Vấn đề:** Hai khái niệm này trái với quyết định không ví và không MVP, và dễ dẫn kiến trúc sư đi sai.
- **Đề xuất:** Đánh dấu rõ "đã bị thay thế bởi quyết định ngày 2026-11-17".

### L-7. "Hoàn tới" mâu thuẫn với nguyên tắc ước tính thận trọng
- **Vị trí:** FR-82, FR-7.
- **Trích dẫn:** FR-82: "Hoàn tới 4,2%"; FR-7: "dùng bậc thấp nhất để không hứa quá".
- **Vấn đề:** Cửa hàng hoàn tiền quảng cáo mức cao nhất, trong khi thẻ Sản phẩm lại dùng mức thấp nhất.
- **Đề xuất:** Chọn một nguyên tắc dùng chung cho cả hai, hoặc hiện cả khoảng ("từ … tới …").

### L-8. Khiếu nại không có trạng thái và thiếu loại
- **Vị trí:** FR-66, FR-67.
- **Trích dẫn:** FR-66: "Thành viên theo dõi được trạng thái Khiếu nại".
- **Vấn đề:** Các trạng thái của Khiếu nại chưa được định nghĩa. Không có loại "đơn bị hủy sai".
- **Đề xuất:** Định nghĩa máy trạng thái của Khiếu nại và bổ sung loại còn thiếu.

### L-9. Gộp Deal trùng mà không có quy tắc chọn nguồn
- **Vị trí:** FR-11.
- **Trích dẫn:** "Một Sản phẩm xuất hiện ở nhiều nguồn chỉ hiện thành một thẻ Deal."
- **Vấn đề:** Khi các nguồn cho giá và giờ kết thúc khác nhau, chưa biết lấy theo nguồn nào.
- **Đề xuất:** Đặt thứ tự ưu tiên giữa các Nguồn dữ liệu, hoặc lấy dữ liệu mới nhất.

### L-10. JTBD "không giẫm chân nhau" không có FR nào thực hiện
- **Vị trí:** §2.1, FR-76, FR-29.
- **Trích dẫn:** "nhiều người cùng vận hành … mà không giẫm chân nhau".
- **Vấn đề:** Không có yêu cầu về khóa bản ghi hay nhận việc khi nhiều người cùng xử lý một Yêu cầu chi trả, Khiếu nại hay Bài đăng.
- **Đề xuất:** Thêm một NFR hoặc FR "nhận việc và khóa lạc quan" cho các hàng đợi CMS.

---

## Thứ tự sửa khuyến nghị

1. Sửa lõi tiền: C-1, C-2, C-3, H-1, H-2, H-3, H-4, H-19.
2. Sửa tách quyền và an toàn chi trả: C-4, C-5, H-5.
3. Sửa các mâu thuẫn đang chặn người chia epic: H-6, H-7, H-12, H-13, H-18.
4. Sửa các ràng buộc vật lý bên ngoài: H-14, H-15, H-20.
5. Xử lý pháp lý và các hệ quả của lựa chọn có chủ đích: H-9, H-10, H-16, H-17, M-19.
6. Xử lý phần Medium và Low còn lại.
