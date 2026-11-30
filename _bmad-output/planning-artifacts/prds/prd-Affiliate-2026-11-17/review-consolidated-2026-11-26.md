---
title: 'Gộp review ngày 2026-11-26 — Trụ cột 5, Chính sách phí, Chính sách thuế'
target: 'prd.md, addendum.md (bản 2026-11-26)'
inputs:
  - reconcile-research-market.md
  - review-rubric-2026-11-26.md
  - review-adversarial-2026-11-26.md
  - review-money-flow-2026-11-26.md
created: '2026-11-26'
---

# Gộp review ngày 2026-11-26

Tài liệu này gộp bốn bản review của cùng một PRD. Mỗi finding đã được đối chiếu lại với `prd.md`, `addendum.md` và `.memlog.md`. Tài liệu không sửa PRD.

## 1. Tóm tắt

### 1.1 Ký hiệu nguồn

| Tiền tố | Bản review | Mã gốc |
|---|---|---|
| MK- | `reconcile-research-market.md` | G-01 … G-16 |
| RB- | `review-rubric-2026-11-26.md` | Bản này không đánh mã. Mã RB- do bản gộp đặt theo thứ tự xuất hiện, xem bảng dưới |
| AD- | `review-adversarial-2026-11-26.md` | C-1, C-2, H-1 … H-13, M-1 … M-19, L-1 … L-8 |
| MF- | `review-money-flow-2026-11-26.md` | G-01 … G-33 |

Mã MK-G-xx và MF-G-xx là hai bộ số khác nhau. Ví dụ MK-G-01 là mẫu ghi sổ Admitad, còn MF-G-01 là đối chiếu tiền vào.

**Mã RB- của review-rubric:**

| Mã | Finding gốc (mức gốc) |
|---|---|
| RB-1 | Đánh đổi giữa cách xuất hóa đơn, rủi ro thu hộ chi hộ và chi phí thuế (high) |
| RB-2 | Hệ quả hồi tố của mặc định không khấu trừ (medium) |
| RB-3 | SM-2 và bảng "phần giữ lại" tính sai với đơn có Sale (high) |
| RB-4 | Trụ cột 5 chưa có luận đề riêng (medium) |
| RB-5 | Link sale cho Chương trình sàn chưa có công thức tiền (high) |
| RB-6 | Tài khoản trả trước thiếu tiền: thứ tự trừ nợ, lối thoát (high) |
| RB-7 | Phí không gắn đơn với Tài khoản trả trước (medium) |
| RB-8 | Mâu thuẫn Phí trên đơn có `channel` khác (medium) |
| RB-9 | Tự duyệt tắt thì đơn không bao giờ khóa (medium) |
| RB-10 | Hệ quả khi Chương trình tạm dừng hoặc tắt công tắc Mạng trực tiếp (medium) |
| RB-11 | Phạm vi cờ chặn chi và khóa giữa Thành viên và Sale (medium) |
| RB-12 | Tranh chấp giữa Sale và Nhà bán trực tiếp (medium) |
| RB-13 | Gian lận của Sale phát hiện sau khóa; tự mua (medium) |
| RB-14 | Hồ sơ Sale cá nhân không có số định danh (high) |
| RB-15 | Hình thức pháp lý không chặn thu tiền và xuất hóa đơn (high) |
| RB-16 | Nhà bán không chọn được kênh traffic của nền tảng (medium) |
| RB-17 | Mật độ giả định về tiền của Trụ cột 5 (low) |
| RB-18 | §4.2 chưa cập nhật mô tả Vai trò và đội tối thiểu (low) |
| RB-19 | Báo cáo luân chuyển và đối chiếu Phải trả Sale, Phải thu (low) |
| RB-20 | UJ-9 thiếu ĐK-12; chưa có UJ vận hành (low) |
| RB-M1 | "GMV, tức Giá trị thuần" (ghi chú cơ học) |
| RB-M2 | FR-28 dùng "cho Thành viên đó" cho cả Sổ hoa hồng sale (ghi chú cơ học) |
| RB-M3 | Tiêu đề và ghi chú lịch sử của FR-89 (ghi chú cơ học) |

### 1.2 Số lượng

Đầu vào có 114 finding: MK 16, RB 23 (20 finding và 3 ghi chú cơ học), AD 42, MF 33. Sau khi gộp còn 72 mục. Một số finding gốc được tách cho nhiều mục, ví dụ phần cần quyết vào nhóm B và phần sửa được vào nhóm A.

| Nhóm | Nghiêm trọng | Cao | Trung bình | Thấp | Tổng |
|---|---|---|---|---|---|
| B: cần anh quyết | 2 | 3 | 0 | 0 | 5 |
| A: tự sửa được | 2 | 18 | 22 | 16 | 58 |
| C: câu hỏi mở | — | — | — | — | 9 |
| **Tổng** | | | | | **72** |

Không loại hẳn finding nào. Có 11 finding bị loại một phần hoặc hạ mức (mục 5).

### 1.3 Thứ tự nên xử lý

1. Quyết B1, B2, B5 trước, vì A1, A4, A5, A6, A20 và A46 phụ thuộc vào các quyết định này.
2. Sửa A1 và A2 (Nghiêm trọng) trước khi Mạng trực tiếp thu hoặc chi tiền thật.
3. Sửa A3 đến A20 trước khi viết story cho luồng tiền của §5.19.
4. Gom các mục Trung bình và Thấp vào cùng lần cập nhật PRD.

---

## 2. Nhóm B: cần anh quyết

### B1. Công tắc Tài khoản trả trước bật hay tắt lúc ra mắt — Nghiêm trọng

- **Nguồn:** MK-G-06 (TB), AD-C-2 (NT), RB-20 (một phần, thấp).
- **Vấn đề:** PRD đang nói hai cách khác nhau.
  - §7, §9.3 ĐK-12, R-26 và Q30 ghi: công tắc **chỉ bật khi có ý kiến luật sư bằng văn bản**.
  - FR-109, addendum §G.2 và memlog mục 74 ghi: công tắc **tắt được nếu ý kiến bất lợi**. Đọc theo câu này thì lúc ra mắt công tắc đang bật.
  - FR-91 không ghi mặc định, trong khi công tắc eKYC Sale có ghi "mặc định tắt". FR-97 cho Nhà bán chọn Tài khoản trả trước ngay lúc đăng ký. UJ-9 cho chị Mai nạp 5.000.000đ nhưng không ghi phụ thuộc ĐK-12.
- **Vì sao cần anh quyết:** quyết định ngày 2026-11-26 (memlog mục 74) là có cả hai hình thức thu tiền và Tài khoản trả trước có công tắc riêng. Quyết định đó chưa nói công tắc bật hay tắt lúc ra mắt. Hai cách đọc cho hai trạng thái khác nhau ngày đầu.
- **Giải thích:** "thu hộ, chi hộ" là nhận tiền của người này để trả cho người khác. Việc này cần giấy phép của Ngân hàng Nhà nước, vốn tối thiểu 50 tỷ đồng (R-26). Nếu Tài khoản trả trước bị coi là dịch vụ đó mà nền tảng đã nhận tiền nạp, nền tảng đã vi phạm ngay từ ngày đầu.

| Phương án | Hệ quả |
|---|---|
| **(a) Tắt cho tới khi có ý kiến luật sư bằng văn bản** | Khớp §7, ĐK-12, R-26 và khuyến nghị của research (K2). Nhà bán trực tiếp ngày đầu chỉ dùng Hợp đồng đối soát; luồng này đã có đủ trong PRD. Tài khoản trả trước vẫn được xây, chỉ chưa bật |
| (b) Bật từ ngày đầu, tắt khi có ý kiến bất lợi | Khớp câu chữ của memlog mục 74 và FR-109. Nền tảng giữ tiền nạp của Nhà bán khi chưa có ý kiến pháp lý. Phải sửa §7, ĐK-12, R-26, và ghi rõ anh chấp nhận rủi ro R-26 ở mức Cao |
| (c) Bật có giới hạn: chỉ cho Nhà bán ở *Thử nghiệm nội bộ*, hoặc có trần tiền nạp mỗi Nhà bán | Thử được luồng thật với số tiền nhỏ. Vẫn là giữ tiền của bên thứ ba khi chưa có ý kiến. Thêm một cấu hình phải giải thích |

- **Khuyến nghị: (a).** Rủi ro của (b) là rủi ro pháp lý anh không tự bù được bằng cấu hình. Còn (a) không làm mất tính năng nào, vì Hợp đồng đối soát đã thu được tiền của Nhà bán.
- **Nếu chọn (a), cần sửa:**
  - FR-91: thêm "(FR-109, mặc định tắt)" sau "Tài khoản trả trước".
  - FR-109, gạch "Công tắc Tài khoản trả trước": thay "tắt được riêng hình thức này, ví dụ khi ý kiến pháp lý về NĐ 52/2024 bất lợi" bằng "mặc định tắt; Owner chỉ bật khi có ý kiến pháp lý bằng văn bản (§9.3 ĐK-12), và tắt lại khi ý kiến bất lợi".
  - FR-97: thêm "Lựa chọn Tài khoản trả trước chỉ hiện khi công tắc Tài khoản trả trước đang bật".
  - UJ-9, dòng "Phụ thuộc": thêm "công tắc Tài khoản trả trước đã bật (§9.3 ĐK-12)". Hoặc đổi diễn biến của chị Mai sang Hợp đồng đối soát.
  - Addendum §G.2, dòng "Thu tiền Nhà bán": sửa giống FR-109.
  - Ghi quyết định vào memlog.

### B2. Mẫu ghi sổ và cách xuất hóa đơn của Mạng trực tiếp — Cao

- **Nguồn:** MK-G-01 (Cao), AD-H-1 (Cao), RB-1 (high), AD-H-11 (Cao, phóng đại một phần, xem mục 5), MF-G-28 (TB).
- **Vấn đề:**
  - Addendum §K.9 gợi ý bút toán "đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) / Có Phải trả Sale…, Có Doanh thu Phí". Phần hoa hồng đi thẳng từ tiền của Nhà bán sang tiền phải trả Sale và không bao giờ là doanh thu của nền tảng. Đó là mẫu Admitad, mẫu mà research khuyên **không** theo.
  - FR-111 lại mặc định xuất hóa đơn trên tổng tiền, tức kiểu Awin. Sổ và hóa đơn đang theo hai mẫu khác nhau.
  - FR-113 và §G.2 dẫn [M-16] (Admitad) làm căn cứ. §7 thì mô tả đúng mẫu Awin.
  - Q31 (hóa đơn), Q35 (giá phí) và Q30 (thu hộ, chi hộ) đang là ba câu hỏi riêng, trong khi câu trả lời của câu này quyết định câu kia.
- **Giải thích bằng ví dụ FR-95:** đơn 500.000đ, shop trả tổng 60.000đ, Sale nhận 50.000đ, nền tảng giữ 10.000đ.
  - **Kiểu Awin:** nền tảng bán cho shop một dịch vụ giá 60.000đ. Cả 60.000đ là doanh thu của nền tảng. Nền tảng tự trả Sale 50.000đ, như trả lương cho người mình thuê.
  - **Kiểu Admitad:** nền tảng chỉ bán phần phí 10.000đ. 50.000đ còn lại là tiền shop gửi nền tảng để trả hộ cho Sale.
- **Vì sao cần anh quyết:** đây là lựa chọn giữa rủi ro pháp lý và chi phí thuế. Lựa chọn này chạm tới R-26, ĐK-12, ĐK-13 và quyết định thu tiền ngày 2026-11-26.

| Phương án | Hóa đơn | Thuế (ước tính, chờ kế toán) | Rủi ro thu hộ, chi hộ |
|---|---|---|---|
| **(a) Kiểu Awin: nền tảng ghi doanh thu toàn bộ rồi tự trả Sale** | Trên tổng tiền 60.000đ; khớp FR-111 hiện tại | Thuế tính trên doanh thu 60.000đ. Nếu Chủ hệ thống là hộ kinh doanh nộp theo tỉ lệ trên doanh thu, thuế có thể ăn phần lớn 10.000đ giữ lại. Nếu là công ty, 50.000đ trả Sale chỉ được trừ chi phí khi có chứng từ hợp lệ, tức bảng kê có thông tin định danh của Sale (xem B4) | Thấp hơn, đúng khuyến nghị K2. Điều kiện "shop đã trả" thành điều khoản của hợp đồng với Sale, không phải dòng tiền chuyển hộ |
| (b) Kiểu Admitad: chuyển thẳng phần hoa hồng | Chỉ trên Phí 10.000đ | Thuế chỉ tính trên 10.000đ | Cao. 50.000đ là tiền nhận để trả người khác, gần định nghĩa thu hộ, chi hộ. Rủi ro này áp cho **cả** trả trước lẫn Hợp đồng đối soát, nên phương án dự phòng "tắt Tài khoản trả trước, chuyển sang đối soát" của R-26 không còn đủ |
| (c) Hoãn chọn: Mạng trực tiếp chỉ chạy *Thử nghiệm nội bộ*, không thu tiền thật, cho tới khi kế toán và luật sư trả lời chung Q30, Q31, Q35 | Chưa xuất | Chưa phát sinh | Chưa phát sinh. Trụ cột 5 vẫn được xây đủ (không tách MVP), chỉ chậm thu tiền thật |

- **Khuyến nghị: (a).** Rủi ro giấy phép NHNN không tự bù được. Còn chi phí thuế thì tính trước được và bù bằng biểu phí. Kèm hai việc: tính lại biểu phí khởi điểm sau thuế trước khi chốt, và thu số định danh của Sale (B4) để khoản chi cho Sale có chứng từ.
- **Phương án bị loại:** AD-H-1 gợi ý "chi Hoa hồng sale khi đơn khóa, không chờ Nhà bán trả". Phương án này mở lại quyết định ngày 2026-11-25 (memlog mục 66: chỉ chi khi Chủ hệ thống đã nhận tiền), nên không đưa vào.
- **Nếu chọn (a), cần sửa:**
  - Addendum §K.9, dòng "đơn Đã duyệt": thay bằng "Nợ Tiền trả trước (tạm giữ) hoặc Phải thu Nhà bán trực tiếp / Có Doanh thu dịch vụ (Tổng Nhà bán trả); đồng thời Nợ Chi phí hoa hồng Sale / Có Phải trả Sale". Sửa dòng Hợp đồng đối soát tương tự.
  - FR-109, gạch "Dùng tiền": thêm "Phần tạm giữ là số dư dành cho dịch vụ đã phát sinh của nền tảng, không phải tiền giữ hộ cho Sale. Hoa hồng sale là khoản nền tảng tự chi theo Điều khoản Sale".
  - FR-113: đổi trích dẫn thành "[M-11] và Điều khoản Sale (FR-100)"; giữ [M-16] chỉ làm tiền lệ cho tên trạng thái *Chờ nhãn hàng thanh toán*.
  - FR-95: thêm ví dụ 4 có lời giải, tính thuế ước tính trên doanh thu 60.000đ cho hai trường hợp hộ kinh doanh và công ty, ghi "ước tính, chờ kế toán xác nhận".
  - §9.3 ĐK-13, cột "Hệ quả khi chưa đạt": thêm "Biểu phí khởi điểm (FR-94) chỉ chốt sau khi đã tính thuế theo cách xuất hóa đơn này".
  - §13: gộp Q31 và Q35 thành một câu "Mô hình doanh thu và thuế của Mạng trực tiếp". Q30 thêm: "Hồ sơ gửi luật sư mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn, hoàn số dư khi chấm dứt, và cách ghi sổ ở addendum §K.9".
  - R-26, cột giảm thiểu: thêm "Nếu ý kiến bất lợi cho cả cách chi theo đơn, phương án dự phòng là thu qua đơn vị trung gian thanh toán có phép (§9.2)".

### B3. Sale mua qua Link sale của chính mình: cho phép hay chặn — Cao

- **Nguồn:** AD-H-2 (Cao), MF-G-22 (TB), RB-13 (phần "tự mua", TB).
- **Vấn đề:** Sale và Thành viên dùng chung tài khoản. Hồ sơ Sale được duyệt tự động, Phí phía Sale mặc định 0đ. FR-100 cấm "tự mua để lấy hoa hồng", nhưng FR-116 không có quy tắc nào phát hiện việc này khi đơn không bị hủy. R-28 chỉ nói "tự mua rồi hủy".
- **Giải thích bằng ví dụ FR-95:** Vy mua hộp trà 500.000đ cho chính mình.
  - Mua qua app hoàn tiền: Vy được hoàn 35.000đ, nền tảng giữ 25.000đ.
  - Mua qua Link sale của chính Vy: Vy nhận 50.000đ, nền tảng giữ 10.000đ.
  - Mọi Thành viên đều có lý do đăng ký làm Sale rồi tự mua qua link của mình.
- **Vì sao cần anh quyết:** có mạng affiliate cho publisher tự mua, có mạng cấm. Đây là lựa chọn kinh doanh, không phải lỗi câu chữ.

| Phương án | Hệ quả |
|---|---|
| **(a) Chặn: đơn tự mua không tính Hoa hồng sale, mà tính như Thành viên tự mua qua app** | Khớp điều cấm đang có ở FR-100. Giữ biên 25.000đ. Dễ giải thích: "mua cho mình thì dùng app hoàn tiền". Cần quy tắc phát hiện: lượt click qua Link sale từ phiên đăng nhập hoặc thiết bị của chính Sale đó |
| (b) Cho phép có điều kiện: đơn tự mua có Phí phía Sale riêng hoặc tỉ lệ thấp hơn | Sale thấy có lợi khi làm Sale. Phải bỏ điều cấm ở FR-100, thêm một loại quy tắc phí, và vẫn cần quy tắc phát hiện để biết đơn nào là tự mua |
| (c) Cho phép, chỉ theo dõi | Ít việc nhất. Biên giảm từ 25.000đ xuống 10.000đ trên mọi đơn tự mua. Điều cấm ở FR-100 thành chữ không có tác dụng |

- **Khuyến nghị: (a).** Điều khoản Sale đã cấm sẵn. Phương án này bảo vệ biên, và người mua vẫn được hoàn tiền nên không thấy bị phạt.
- **Nếu chọn (a), cần sửa:**
  - FR-116: thêm quy tắc "**Tự click:** lượt click qua Link sale từ phiên đăng nhập của chính Sale đó, hoặc từ thiết bị đã gắn với Sale đó, thì đơn không tính Hoa hồng sale. Đơn được quy như Sub_id loại Thành viên của chính người đó và chia theo Chính sách hoàn tiền (FR-112). Sale thấy lý do trên đơn".
  - Addendum §K.1: thêm trường tùy chọn `buyer_phone_hash` (mã băm số điện thoại người mua). FR-116 thêm: "trùng mã băm số điện thoại người mua với số điện thoại của Sale thì gắn cờ đơn".
  - R-28: thêm "tự mua mà không hủy, làm giảm biên lợi nhuận".

### B4. Thu số CCCD và mã số thuế của Sale cá nhân để lập bảng kê thuế — Cao

- **Nguồn:** RB-14 (high), AD-H-10 (Cao), MK-G-05 (TB), MF-G-23 (phần ngưỡng thuế theo người, TB).
- **Vấn đề:**
  - FR-100 chỉ thu họ tên, số điện thoại, email của Sale cá nhân. Chỉ Sale hộ kinh doanh và doanh nghiệp khai mã số thuế.
  - Chính sách thuế mặc định không khấu trừ dựa vào "bảng kê và chứng từ chuyển khoản" (FR-96, §7). Bảng kê ở FR-74 không có số định danh.
  - Ngưỡng cộng dồn năm và cảnh báo 1 tỷ đồng (FR-96) tính "theo người nhận". Không có số định danh thì một người dùng nhiều tài khoản sẽ né được cả hai.
  - Loại người nhận do Sale tự khai. Sale cá nhân tự khai là doanh nghiệp thì không bị khấu trừ.
  - Q2 chỉ hỏi thông tin định danh cho Thành viên.
- **Giải thích:** khi trả tiền cho cá nhân không có hóa đơn, kế toán thường lập "bảng kê" ghi người nhận. Bảng kê thường cần họ tên, địa chỉ, số CCCD hoặc mã số thuế. Việc này chỉ là **khai số**. Nó khác eKYC, là chụp CCCD và nhận diện khuôn mặt để xác thực. Quyết định chưa làm eKYC không bị mở lại.
- **Vì sao cần anh quyết:** thêm một bước khai thông tin cho Sale, và nền tảng giữ thêm dữ liệu nhạy cảm.

| Phương án | Hệ quả |
|---|---|
| **(a) Bắt buộc khai số CCCD hoặc mã số thuế cá nhân trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale; là cấu hình đổi được, như B13** | Bảng kê đủ trường. Ngưỡng năm tính theo người. Sale chỉ khai khi sắp nhận tiền lần đầu, nên đăng ký vẫn nhẹ. Thêm dữ liệu nhạy cảm (NFR-5, §7) |
| (b) Trường tùy chọn, mặc định không bắt buộc; bật bắt buộc khi kế toán yêu cầu | Đăng ký và chi trả nhẹ nhất. Bảng kê có thể thiếu trường ngay từ kỳ chi đầu, và khó thu bổ sung sau |
| (c) Không thu | Không thêm dữ liệu nhạy cảm. Khoản chi cho Sale có thể không đủ chứng từ để trừ chi phí (xem B2), và ngưỡng năm bị né được |

- **Khuyến nghị: (a).** Chỉ hỏi ở lần chi đầu nên ít ảnh hưởng tới đăng ký. AccessTrade cũng yêu cầu CCCD và mã số thuế [M-1]. Nếu anh chọn B2(a), đây là chứng từ để khoản chi cho Sale được trừ chi phí.
- **Nếu chọn (a), cần sửa:**
  - FR-100: thêm vào danh sách khai "Sale cá nhân: số CCCD hoặc mã số thuế cá nhân, và địa chỉ. Bắt buộc trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale (cấu hình được, như FR-2). Đây là số tự khai, không phải eKYC". Thêm hệ quả: "Chưa khai thì hệ thống không tạo Yêu cầu chi trả cho Sổ hoa hồng sale; số dư cộng dồn; Sale nhận thông báo". Thêm "Số định danh là dữ liệu nhạy cảm (NFR-5)".
  - FR-28, danh sách không tạo yêu cầu: thêm "Sale chưa khai số định danh (FR-100)".
  - FR-74, bảng kê: thêm cột "số CCCD hoặc mã số thuế của người nhận".
  - FR-96: "Ngưỡng cộng dồn năm và cảnh báo 1 tỷ đồng tính theo số định danh, trên mọi Sổ của cùng người". FR-70: số định danh trùng giữa hai Hồ sơ Sale thì gắn cờ chặn chi.
  - FR-100: "Sale hộ kinh doanh và Sale doanh nghiệp được Kế toán kiểm mã số thuế bằng tra cứu công khai trước khi áp Loại người nhận" `[ASSUMPTION]`.
  - Q29: thêm "bộ trường tối thiểu của bảng kê chi Hoa hồng sale theo CV 7403 [M-92]".

### B5. Mã nhúng JavaScript: chống đơn giả — Nghiêm trọng

- **Nguồn:** AD-C-1 (NT). Phần sửa không phụ thuộc lựa chọn ở đây nằm ở A6.
- **Vấn đề:**
  - FR-86 bắt buộc token bí mật cho Bộ kết nối Mạng trực tiếp. Mã nhúng chạy trên trình duyệt người mua, nên ai mở mã nguồn trang cũng thấy token.
  - Một Sale gian có thể tự bấm Link sale của mình để lấy `click_id`, rồi gửi thẳng một đơn bịa tới điểm nhận đơn. Chống trùng theo mã đơn không chặn được, vì kẻ gian tự đặt mã đơn mới.
  - Tự duyệt mặc định bật (FR-99). Nhà bán không tự rà thì sau Thời hạn khóa đơn, đơn giả tự khóa, tiền bị trừ khỏi Số dư trả trước, và Sale được chi tiền thật.
- **Giải thích:** "chìa khóa" của Mã nhúng không giữ kín được. Chỉ shop biết đơn nào là thật.
- **Vì sao cần anh quyết:** các phương án khác nhau ở chỗ ai phải bỏ công (shop hay nền tảng), và Sale chờ tiền lâu hơn bao nhiêu.

| Phương án | Hệ quả |
|---|---|
| **(a) Đơn từ Mã nhúng không tự duyệt. Đơn chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán hoặc tải file khớp mã đơn (FR-106). Tới trần 90 ngày mà chưa xác nhận thì đơn tự hủy** | Chặn được đơn giả tận gốc. Shop phải xác nhận đơn, bằng thao tác hàng loạt hoặc file. Shop lười thì Sale mất đơn; nhắc việc và chỉ số SM-C8 theo dõi việc này |
| (b) Giữ tự duyệt, nhưng đơn từ Mã nhúng mang nhãn "chưa xác thực" và không sinh Bút toán khả dụng cho tới khi Nhà bán xác nhận | Giống (a) về tiền, nhưng hai trạng thái chồng lên nhau ("đã khóa" mà "chưa xác thực"), khó giải thích cho Sale và shop |
| (c) Giữ tự duyệt, chỉ thêm biện pháp kỹ thuật ở A6 | Ít việc cho shop. Vẫn làm giả được đơn với giá trị nhỏ, dưới ngưỡng phát hiện. Shop bị trừ tiền đơn giả nếu không rà |
| (d) Công tắc Mã nhúng (FR-91) mặc định tắt cho tới khi có cách xác thực tốt hơn | An toàn nhất. Web nhỏ không có plugin và không tự làm postback thì chỉ còn cách tải file |

- **Khuyến nghị: (a).** Mã nhúng dành cho web nhỏ, ít đơn, nên việc xác nhận hàng loạt không nặng. Shop không bị trừ tiền cho đơn không có thật, và quy tắc vẫn đơn giản.
- **Nếu chọn (a), cần sửa:**
  - FR-105: thêm hệ quả "Đơn từ Mã nhúng không tự duyệt, kể cả khi cờ tự duyệt của Chiến dịch bật. Đơn chỉ sang Đã duyệt khi Chủ Nhà bán hoặc Kế toán Nhà bán xác nhận, hoặc khi file tải lên khớp mã đơn (FR-106). Tới mốc 90 ngày kể từ Thời điểm đặt đơn mà chưa xác nhận thì đơn sang Đã hủy với lý do 'Nhà bán chưa xác nhận'; Sale thấy lý do".
  - FR-106: thêm "Cổng Nhà bán có thao tác xác nhận hàng loạt cho đơn từ Mã nhúng".
  - FR-108: ghi ngoại lệ này ở gạch "Khi hết Thời hạn khóa đơn" (xem A5).
  - FR-107: bước "tự duyệt" không áp dụng cho Mã nhúng.

---

## 3. Nhóm A: tự sửa được

Mỗi mục ghi nguồn, mức, vấn đề đã kiểm lại trên PRD, và cách sửa. Câu trong ngoặc kép là câu đề xuất thêm hoặc thay.

### 3.1 Nghiêm trọng

#### A1. Đối chiếu hằng ngày không phủ tiền vào và các tài khoản của Mạng trực tiếp

- **Nguồn:** MF-G-01 (NT), AD-H-8 (Cao), RB-19 (thấp).
- **Vấn đề:**
  - NFR-4 chỉ có đẳng thức Số dư trả trước. Đẳng thức này so với "khoản nạp đã khớp", tức so với chính dữ liệu đã nhập, không so với số dư thật trên ngân hàng.
  - FR-90 chỉ đối chiếu sao kê của tài khoản **chi**. Sao kê của tài khoản nhận tiền nạp và tiền thanh toán hóa đơn không được đối chiếu hai chiều.
  - Với kênh affiliate, "đã nhận tiền" cần Kế toán nhập và Owner xác nhận (FR-23). Với Mạng trực tiếp, việc này được thay bằng tự khớp từ file sao kê (FR-25, FR-109). Ma trận Quyền không có dòng "nhập sao kê tài khoản nhận tiền nạp", và file sao kê không cần người thứ hai duyệt.
  - Một người giữ cả tài khoản Kế toán công nợ và tài khoản Owner nhập một sao kê đã bị sửa là tạo được khoản nạp giả. Hoa hồng sale khi đó thành khả dụng. PRD tự coi đối chiếu sao kê là lớp bảo vệ thật (§4.2), nhưng lớp đó chưa có cho tiền vào.
- **Sửa:**
  - Thêm FR mới ở §5.19, tên "Đối chiếu tiền vào", theo khuôn FR-90:
    - "Kế toán công nợ nhập sao kê của tài khoản nhận tiền nạp. Mỗi file sao kê ở trạng thái Chờ duyệt; một Tài khoản quản trị khác duyệt trước khi hệ thống khớp (như FR-86)."
    - "Hệ thống báo: dòng ghi có chưa khớp; khoản nạp hoặc thanh toán đã ghi mà không thấy trên sao kê; tổng ghi có của kỳ lệch với số dư đầu và cuối kỳ trên sao kê."
    - "Mục chưa khớp quá 3 ngày làm việc `[ASSUMPTION]` thì Owner nhận cảnh báo. Mục chỉ đóng khi có kết luận, như FR-90."
  - NFR-4, danh sách đối chiếu hằng ngày, thêm:
    - "Phải thu Nhà bán trực tiếp = tổng hóa đơn chưa thanh toán + Tổng Nhà bán trả của đơn đã khóa chưa lập hóa đơn + phần thiếu của Tài khoản trả trước."
    - "Phải trả Sale, theo từng trạng thái, khớp tổng Bút toán của mọi Sổ hoa hồng sale."
    - "Mọi Bút toán Hoa hồng sale hoặc Hoàn tiền đơn của Mạng trực tiếp ở trạng thái khả dụng đều có đơn nguồn đã được thanh toán đủ."
    - "Với từng đơn của Mạng trực tiếp: Tổng Nhà bán trả = Hoa hồng sale + tiền ghi cho Thành viên + Chủ hệ thống giữ lại (FR-95)."
    - "Doanh thu Phí khớp tổng Phí trên hóa đơn và bảng kê."
  - §4.2, ma trận Quyền bổ sung: thêm dòng "Nhập sao kê tài khoản nhận tiền nạp" (KT công nợ ✔) và "Duyệt file sao kê tiền vào" (Owner ◐, KT công nợ ◐ không phải người nhập).
  - FR-74: thêm "báo cáo luân chuyển Phải trả Sale theo kỳ" và "báo cáo luân chuyển Phải thu Nhà bán trực tiếp theo kỳ".
  - §4.2, câu "Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90)": thêm "và đối chiếu tiền vào (FR mới) với Mạng trực tiếp".

#### A2. Tiền hoàn cho Nhà bán trực tiếp không đi qua luồng chi có kiểm soát

- **Nguồn:** MF-G-02 (NT), MF-G-33 (thấp).
- **Vấn đề:** có ba loại tiền phải chuyển ra cho Nhà bán: hoàn Số dư trả trước khi chấm dứt hợp đồng (FR-109), hoàn khoản nạp trùng hoặc nhầm, và hoàn số dư có của Nhà bán trả sau đã chấm dứt (FR-108 "ghi vào hóa đơn kế tiếp" khi không còn hóa đơn kế tiếp). PRD chỉ ghi "Kế toán công nợ đề xuất, Owner duyệt". Không có trạng thái chuyển, không kiểm tên chủ tài khoản, không có mã để FR-90 khớp. FR-90 sẽ báo dòng chi này là "dòng chuyển tiền không có Yêu cầu chi trả tương ứng" mà không có cách đóng mục.
- **Sửa:** thêm FR mới ở §5.19, tên "Yêu cầu hoàn tiền cho Nhà bán trực tiếp":
  - "Yêu cầu hoàn tiền cho Nhà bán trực tiếp có lý do: hoàn Số dư trả trước khi chấm dứt hợp đồng (FR-109), hoàn khoản nạp trùng hoặc nhầm (FR-109), hoàn tiền trả thừa, hoàn số dư có của Hợp đồng đối soát đã chấm dứt (FR-110)."
  - "Yêu cầu dùng máy trạng thái và quy tắc tách quyền của FR-29: Kế toán công nợ đề xuất → Owner duyệt → Kế toán công nợ ghi Đã chuyển → Hoàn tất khi khớp sao kê (FR-90). Một tài khoản không làm hai bước liên tiếp."
  - "Lúc chuyển, Kế toán công nợ nhập tên chủ tài khoản do ngân hàng trả về. Tên phải khớp tên doanh nghiệp hoặc hộ kinh doanh đã sàng lọc (FR-97); không khớp thì không chuyển."
  - "Nội dung chuyển khoản có mã yêu cầu hoàn; FR-90 khớp theo mã này."
  - "Mỗi khoản hoàn sinh bút toán Nợ Tiền trả trước hoặc Phải trả Nhà bán trực tiếp / Có Tiền gửi ngân hàng."
  - "Chế độ đội nhỏ không áp dụng."
  - FR-109, gạch "Hoàn số dư khi chấm dứt hợp đồng": thay "Kế toán công nợ đề xuất, Owner duyệt" bằng "đi qua Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR mới)".
  - FR-108: thêm "Nhà bán trả sau đã chấm dứt, không còn hóa đơn kế tiếp, thì số dư có được hoàn theo FR mới".

### 3.2 Cao

#### A3. Link sale của Chương trình sàn chưa có công thức tiền

- **Nguồn:** RB-5 (high), AD-H-4 (Cao).
- **Vấn đề:** cờ "Cho Sale lấy link" mặc định tắt (quyết định đã chốt), nhưng Owner bật được, nên luồng này thuộc phạm vi xây. FR-95 và FR-112 chỉ định nghĩa Hoa hồng sale cho đơn của Mạng trực tiếp. FR-85 bắt "Owner phải khai quy tắc phí phía Sale cho Chương trình", nhưng phạm vi của FR-94 không có cấp Chương trình. Đơn Shopee có Sub_id loại Sale không có chỗ đi trong FR-21, FR-112. Chương trình sàn không có Chiến dịch, nên FR-101 không có nguồn Sản phẩm sàn. PRD không nói khi tắt cờ thì Link sale đã phát và Hoa hồng sale đang chờ ra sao.
- **Sửa:**
  - FR-113: thêm mục "**Đơn của Chương trình sàn có Sub_id loại Sale**":
    - "Hoa hồng sale = Hoa hồng thực tế do kênh báo − Phí phía Sale của Chương trình (FR-94), cắt về 0 nếu âm (FR-95)."
    - "Bút toán Hoa hồng sale sinh ở chờ duyệt khi kênh báo đơn, và khả dụng theo FR-25: Kế toán đã đánh dấu đơn là đã được trả trong Kỳ đối soát (FR-23). Cổng Sale hiện trạng thái 'chờ sàn trả'."
    - "Thu hồi và điều chỉnh theo FR-26, với công thức của Sổ hoa hồng sale (A28)."
    - "Phần còn lại của Hoa hồng thực tế sau Hoa hồng sale ghi Doanh thu giữ lại."
    - "Chương trình khai 'kênh trả thẳng cho Sale' (FR-85) thì không áp mục này."
  - FR-21: thêm "Với Chương trình sàn có cờ 'Cho Sale lấy link' bật, đơn có Sub_id loại Sale được quy cho Sale (FR-113)".
  - FR-94, trường phạm vi: sửa thành "mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm → Hạng sale hoặc từng Sale".
  - FR-101: thêm "Sản phẩm của Chương trình sàn trong Cổng Sale lấy từ tìm kiếm hoặc datafeed của Bộ kết nối của Chương trình đó (FR-86), không qua Chiến dịch. Link sale sàn không đi qua Điểm nhận click".
  - FR-85, sau câu "Khi cờ bật…": thêm "Khi cờ tắt, Sale không lấy được link mới của Chương trình đó. Đơn có Thời điểm đặt đơn trước lúc tắt giữ Hoa hồng sale. Đơn từ link đã phát, đặt sau lúc tắt, vẫn ghi Hoa hồng sale tới hết cookie của kênh, vì link sàn đã phát không thu hồi được `[ASSUMPTION]`".
  - FR-95: thêm ví dụ 5 có lời giải: "đơn Shopee 500.000đ, Hoa hồng thực tế 30.000đ (đã chạm Trần hoa hồng), Phí phía Sale 10% Hoa hồng thực tế: Sale nhận 27.000đ, Chủ hệ thống giữ 3.000đ".

#### A4. Tài khoản trả trước thiếu tiền: mốc ghi Phải thu, thứ tự phân bổ, nợ quá hạn

- **Nguồn:** RB-6 (high), MF-G-03 (Cao), MF-G-05 (Cao), AD-M-2 (TB), MF-G-30 (thấp).
- **Vấn đề:**
  - §3 ghi Phải thu lúc đơn Đã duyệt; FR-109 ghi lúc tạm giữ.
  - FR-99 dừng Chiến dịch khi phần còn dùng được "bằng 0"; FR-109 dừng khi phần còn dùng được không đủ tạm giữ cho đơn mới.
  - PRD không nói khoản nạp mới trả Phải thu trước hay cộng vào phần còn dùng được trước. FR-110 có "đơn cũ trước" nhưng không nói "cũ" theo ngày nào, và không áp cho Tài khoản trả trước.
  - Phải thu của Tài khoản trả trước không có hạn thanh toán, không có hóa đơn đòi tiền, không vào hàng đợi xử lý nợ 90 ngày. Hoa hồng sale có thể nằm ở *Chờ nhãn hàng thanh toán* vô thời hạn.
- **Sửa:**
  - §3 "Phải thu Nhà bán trực tiếp": thay "phần đơn Đã duyệt mà Số dư trả trước không đủ để trừ" bằng "phần thiếu khi Số dư trả trước không đủ tạm giữ cho đơn; ghi dự tính lúc tạm giữ, chốt lúc đơn Đã duyệt".
  - FR-99, gạch tự chuyển *Tạm dừng do thanh toán*: thay "khi Số dư trả trước còn dùng được bằng 0" bằng "khi phần còn dùng được không đủ tạm giữ cho một đơn mới (FR-109)". Thêm: "Chiến dịch tự chạy lại khi Phải thu Nhà bán trực tiếp bằng 0 và phần còn dùng được lớn hơn 0".
  - FR-109, thêm hệ quả:
    - "Khoản nạp mới trả Phải thu Nhà bán trực tiếp trước, theo ngày khóa đơn tăng dần, rồi mới cộng vào phần còn dùng được."
    - "Giá trị đơn đổi trước khóa thì phần tạm giữ được tính lại; phần tăng thêm mà số dư không đủ ghi vào Phải thu."
    - "Phần thiếu của đơn đã khóa, quá 15 ngày `[ASSUMPTION]` mà chưa được nạp bù, được lập thành hóa đơn đòi tiền. Từ đó áp các quy tắc của FR-110: nhắc nợ, Phí trả chậm nếu có, và hàng đợi xử lý nợ sau 90 ngày, với cùng các lựa chọn cho Hoa hồng sale."
  - FR-111: thêm mục "**Phân bổ tiền nhận**" `[ASSUMPTION]`:
    - "Thanh toán hóa đơn phân bổ theo ngày khóa đơn tăng dần."
    - "Trong mỗi đơn, phân bổ cho Hoa hồng gốc trước, rồi tới Phí. Đơn đạt Điều kiện khả dụng khi đã nhận đủ Hoa hồng gốc."
    - "Phí trả chậm và Phí không gắn đơn được phân bổ sau cùng."
    - "Phần trả thừa ghi vào tài khoản 'Tiền Nhà bán trả thừa', được trừ vào hóa đơn kế tiếp hoặc hoàn theo A2."
    - "Một lần chuyển có nhiều mã hóa đơn thì phân bổ theo thứ tự mã trong nội dung chuyển khoản; phần còn lại vào hàng đợi của Kế toán công nợ."
    - "Mỗi lần phân bổ lưu vết."
  - FR-110, câu "Thanh toán thiếu thì phân bổ cho đơn cũ trước": thêm "theo quy tắc phân bổ ở FR-111".
  - R-27: thêm FR-109 (hóa đơn đòi tiền) và FR-111 (phân bổ) vào cột giảm thiểu. FR-74 "tuổi nợ" gồm cả phần thiếu của Tài khoản trả trước.

#### A5. Tắt tự duyệt thì đơn không bao giờ khóa

- **Nguồn:** AD-H-3 (Cao), RB-9 (TB).
- **Vấn đề:** FR-108 với cờ tự duyệt tắt chỉ giữ đơn ở Chờ duyệt, nhắc việc, rồi tạm dừng Chiến dịch sau 14 ngày. Đơn cũ không bao giờ khóa. Theo §3, trước khi khóa Nhà bán hủy được đơn bất cứ lúc nào, nên trần 90 ngày mà R-31 dùng làm giảm thiểu mất tác dụng. Hoàn số dư (FR-109) "chỉ cho đề xuất sau khi đơn cuối cùng đã khóa" cũng bị chặn vô thời hạn. Chủ Nhà bán tự tắt được cờ này.
- **Sửa:**
  - FR-108, gạch "cờ tự duyệt tắt": thêm câu "Dù cờ tự duyệt tắt, đơn còn Chờ duyệt ở mốc 90 ngày kể từ Thời điểm đặt đơn thì tự sang Đã duyệt và bị khóa. Chủ Nhà bán nhận thông báo 7 ngày trước mốc này `[ASSUMPTION]`. Ngoại lệ: đơn *Bị gắn cờ* (A8) và đơn từ Mã nhúng (theo quyết định B5)".
  - §3 "Thời hạn khóa đơn": thêm "Mốc 90 ngày là mốc khóa cứng, kể cả khi cờ tự duyệt tắt (FR-108)".
  - R-31: giữ nguyên câu "Thời hạn khóa đơn có trần 90 ngày"; câu này đúng sau khi sửa.

#### A6. Mã nhúng: các biện pháp không phụ thuộc lựa chọn ở B5

- **Nguồn:** AD-C-1 (phần còn lại sau khi tách B5). Mức Cao vì phần nghiêm trọng đã chuyển sang B5.
- **Vấn đề:** FR-86 ghi "token bí mật là bắt buộc" cho mọi Bộ kết nối Mạng trực tiếp. Với Mã nhúng, yêu cầu này không đạt được. R-28 và addendum §K.7 chỉ nói "postback giả mạo" từ máy chủ.
- **Sửa:**
  - FR-86, câu "Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc…": thêm "Ngoại lệ: Mã nhúng JavaScript (FR-105) dùng mã công khai, chỉ để định danh Nhà bán, không coi là xác thực".
  - FR-105: thêm hệ quả "Mỗi `click_id` tạo tối đa một Đơn ghi nhận từ Mã nhúng. Điểm nhận đơn của Mã nhúng giới hạn tần suất theo `click_id` và theo IP `[ASSUMPTION]`. Đơn từ Mã nhúng có Giá trị thuần lệch quá ngưỡng so với giá Sản phẩm trong datafeed (FR-114) thì bị gắn cờ".
  - R-28: thêm "đơn giả gửi từ trình duyệt qua Mã nhúng". Addendum §K.7: thêm dòng cùng nội dung, biện pháp theo B5 và FR-105.

#### A7. Thiếu rủi ro và quy tắc cho gian lận phía Nhà bán

- **Nguồn:** AD-H-6 (Cao).
- **Vấn đề:** mọi dữ kiện quyết định tiền đều do Nhà bán tự khai: `channel`, `event_time`, `commission_group`, `amount`, việc có gửi postback hay không, lý do hủy. FR-116 và R-28 chỉ nói tới gian lận của Sale. Phía Nhà bán chỉ có cảnh báo tỉ lệ hủy (FR-106) và cảnh báo có click mà không có postback (FR-104).
- **Sửa:**
  - §10: thêm R-32 "Nhà bán trực tiếp khai thiếu hoặc khai sai đơn để giảm tiền phải trả: khai `channel` là mạng khác, lùi `event_time` ra ngoài cookie window, hủy với lý do trả hàng, không gửi postback. Mức Cao. Giảm thiểu: quy tắc phía Nhà bán ở FR-116; Điều khoản Nhà bán trực tiếp (FR-115); Sale khiếu nại đơn bị hủy sai (FR-106)".
  - FR-116: thêm nhóm "**Quy tắc phía Nhà bán**", người rà là Quản lý Nhà bán trực tiếp, ngưỡng `[ASSUMPTION]`:
    - "tỉ lệ đơn có `channel` là mạng khác của một Nhà bán vượt ngưỡng;"
    - "`event_time` sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ;"
    - "tỉ lệ đơn trên click thấp bất thường so với Nhà bán cùng Ngành hàng;"
    - "tỉ lệ hủy với lý do 'trả hàng' cao hơn mức chung của Ngành hàng."
  - FR-102 hoặc FR-103: thêm "Thời điểm đặt đơn dùng để xét cookie window là giá trị muộn hơn giữa `event_time` và thời điểm click, và không sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ `[ASSUMPTION]`".

#### A8. Đơn Bị gắn cờ và đơn gian lận ở Mạng trực tiếp: vòng đời và tiền của Nhà bán

- **Nguồn:** AD-H-12 (Cao), MF-G-11 (Cao), RB-13 (phần tiền Nhà bán, TB), AD-M-8 (phần tiền Nhà bán, TB).
- **Vấn đề:**
  - FR-22 chỉ cho gỡ cờ "sau khi kênh gỡ cờ". Với Mạng trực tiếp, nền tảng chính là kênh, nên điều kiện này không bao giờ thỏa.
  - Đơn bị gắn cờ sau khi đã có Bút toán chờ duyệt (FR-112 sinh Bút toán ngay khi ghi nhận) thì Bút toán ra sao: chưa nói.
  - Đơn Bị gắn cờ tới Thời hạn khóa đơn có tự khóa không: chưa nói.
  - Đơn đã khóa, Nhà bán đã trả, sau đó bị xác nhận gian lận: Nhà bán có được hoàn không? FR-108 chỉ cho Nhà bán khởi tạo Giao dịch bù trừ. Nếu không hoàn, nền tảng giữ tiền của Nhà bán mà không có căn cứ.
  - Đơn qua Link sale của Sale đang bị khóa: FR-100 ghi "ngừng được tính Hoa hồng gốc", nhưng không nói Nhà bán có bị thu Phí không.
- **Sửa:**
  - FR-22, dòng "Bị gắn cờ → trạng thái theo kênh": thêm "Với Mạng trực tiếp, Kiểm soát rủi ro gỡ cờ, không cần kênh; đơn quay về trạng thái trước khi bị gắn cờ".
  - FR-112: thêm hệ quả:
    - "Đơn sang *Bị gắn cờ* khi đã có Bút toán chờ duyệt thì Bút toán giữ ở chờ duyệt và không chuyển khả dụng cho tới khi gỡ cờ. Phần tạm giữ ở Tài khoản trả trước giữ nguyên."
    - "Đồng hồ Thời hạn khóa đơn dừng khi đơn *Bị gắn cờ*, và chạy tiếp khi gỡ cờ `[ASSUMPTION]`. Đơn *Bị gắn cờ* quá 14 ngày thì Owner nhận cảnh báo."
    - "Đơn bị Kiểm soát rủi ro xác nhận gian lận, kể cả đơn đã khóa, sang Đã hủy. Hệ thống tạo Giao dịch bù trừ do nền tảng khởi tạo, hoàn cho Nhà bán Hoa hồng gốc và các Phí có cờ 'hoàn được'. Hoa hồng sale của đơn đó bị đảo."
    - "Đơn qua Link sale hoặc Mã sale của Sale đang bị khóa được ghi nhận với Hoa hồng gốc bằng 0 và Phí trên đơn bằng 0; Nhà bán không bị thu. Mở khóa Sale không áp ngược cho đơn phát sinh trong lúc khóa."
  - FR-108: thêm "Giao dịch bù trừ do nền tảng khởi tạo: Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp đề xuất, Owner duyệt; Chủ Nhà bán nhận thông báo kèm lý do".
  - FR-116, câu "Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72": thêm "Tiền Nhà bán đã trả cho đơn bị xác nhận gian lận được hoàn theo FR-112".

#### A9. Sale gánh rủi ro khi Nhà bán không trả: chưa ghi trong Điều khoản Sale và chưa có đường khôi phục

- **Nguồn:** MF-G-10 (Cao), MF-G-04 (Cao, phần còn lại ở C6).
- **Vấn đề:**
  - Điều khoản Sale (FR-100) chỉ ghi "chỉ chi khi Chủ hệ thống đã nhận tiền". Điều khoản chưa nói Sale có thể không bao giờ được chi khi Nhà bán vỡ nợ.
  - FR-110 cho Owner chọn "hủy theo Điều khoản Sale", nhưng không có quy tắc khôi phục khi Nhà bán trả muộn sau đó, không có đảo Tổn thất, không có hạn chót để Owner quyết.
  - Sau khi Chiến dịch tự dừng, đơn vẫn đổ về trong cookie window tới 90 ngày (FR-99) và vẫn ghi Hoa hồng sale. Sale không được báo rằng các đơn này có rủi ro.
- **Sửa:**
  - FR-100, gạch Điều khoản Sale cuối: thay bằng "Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó (FR-113). Nhà bán không thanh toán thì Hoa hồng sale có thể không được chi (FR-110)".
  - FR-110, gạch hàng đợi xử lý nợ: thêm
    - "Quyết định áp theo Nhà bán, cho mọi đơn chưa được trả của Nhà bán đó."
    - "Hủy Hoa hồng sale dùng Bút toán đảo có mã lý do 'Nhà bán không thanh toán'."
    - "Nhà bán trả sau khi đã hủy thì hệ thống sinh lại Bút toán Hoa hồng sale khả dụng cho các đơn được phân bổ (FR-111). Tiền thu được sau khi đã ghi Tổn thất thì ghi giảm Tổn thất."
    - "Mục trong hàng đợi quá 30 ngày mà Owner chưa quyết thì Owner nhận cảnh báo `[ASSUMPTION]`."
  - FR-99, gạch "Khi Chiến dịch không Đang chạy…": thay "Sale nhận thông báo" bằng "Sale nhận thông báo rằng đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* có thể không được chi nếu Nhà bán không thanh toán (FR-110). Cổng Sale hiện nhãn này trên từng đơn đó".

#### A10. Khoản nạp khớp nhầm Nhà bán không có cách đảo

- **Nguồn:** MF-G-06 (Cao).
- **Vấn đề:** FR-109 có khớp tự động và khớp tay, nhưng không có thao tác đảo khi đã khớp nhầm. Nếu Nhà bán B đã dùng tiền của Nhà bán A (đã tạm giữ, đã trừ, Hoa hồng sale đã khả dụng hoặc đã chi), PRD không nói hệ quả. Hóa đơn nạp đã xuất cho B.
- **Sửa:** FR-109, thêm hệ quả "**Đảo khớp khoản nạp.** Kế toán công nợ đề xuất, Owner duyệt; hệ thống sinh bút toán đảo. Bút toán Hoa hồng sale của B đã khả dụng hoặc đã chi được giữ; phần B thiếu thành Phải thu của B (A4), để không phạt Sale vì lỗi vận hành. Hệ thống lập hóa đơn điều chỉnh cho B và hóa đơn mới cho A (FR-111). Mỗi lần đảo được ghi Sự cố, có người chịu trách nhiệm, như Sự cố chi trả (FR-29)". §4.2 ma trận bổ sung: thêm dòng "Đề xuất / duyệt đảo khớp khoản nạp".

#### A11. Đổi tài khoản ngân hàng nhận hoàn của Nhà bán không có kiểm soát

- **Nguồn:** MF-G-13 (Cao).
- **Vấn đề:** FR-97 khai tài khoản nhận hoàn lúc đăng ký. Chủ Nhà bán làm được "mọi thao tác" (§4.4). Kẻ chiếm Tài khoản Cổng Nhà bán có thể đổi tài khoản nhận hoàn rồi yêu cầu chấm dứt hợp đồng. Thành viên có quy tắc FR-3; Nhà bán thì không.
- **Sửa:** FR-98, thêm hệ quả "Đổi tài khoản ngân hàng nhận hoàn cần Chủ Nhà bán xác thực lại; hệ thống thông báo tới mọi Chủ Nhà bán và email đăng ký. Tên tài khoản phải khớp tên doanh nghiệp đã sàng lọc (FR-97). Quản lý Nhà bán trực tiếp xác minh, có chứng từ. Trong 7 ngày sau khi đổi `[ASSUMPTION]`, không tạo được Yêu cầu hoàn tiền cho Nhà bán trực tiếp (A2). Mọi lần đổi ghi Nhật ký kiểm toán". §4.4, cột "Không làm được" của Chủ Nhà bán: thêm "đổi tài khoản nhận hoàn mà không qua xác minh (FR-98)".

#### A12. Đổi hình thức thu tiền khi còn đơn đang chạy

- **Nguồn:** MF-G-09 (Cao), AD-M-1 (TB).
- **Vấn đề:** §5.19 ghi mỗi Nhà bán dùng một hình thức tại một thời điểm `[ASSUMPTION]`. FR-109 chỉ có trường hợp tắt công tắc, và khi đó cho dùng tiếp Số dư trả trước cùng lúc với Hợp đồng đối soát, trái giả định trên. FR-97 coi Hợp đồng đối soát là "đã ký", nhưng FR-109 tự chuyển Nhà bán sang một hợp đồng họ chưa ký. Chưa có luồng Nhà bán tự đổi, và chưa rõ đơn đang tạm giữ được trừ trả trước hay vào hóa đơn.
- **Sửa:** thêm FR mới ở §5.19, tên "Chuyển hình thức thu tiền":
  - "Việc chuyển có ngày hiệu lực. Chủ Nhà bán yêu cầu hoặc hệ thống khởi tạo khi tắt công tắc Tài khoản trả trước; Owner duyệt cùng Hạn mức công nợ (FR-110)."
  - "Mỗi đơn chốt hình thức thu tiền theo Thời điểm đặt đơn. Đơn đặt trước ngày hiệu lực được trừ trả trước; đơn đặt từ ngày hiệu lực được lập hóa đơn."
  - "Phải thu cũ chuyển vào hóa đơn đối soát đầu tiên và tính vào dư nợ."
  - "Phần còn dùng được được trừ dần vào hóa đơn đối soát, hiện thành dòng 'trừ tiền trả trước', hoặc được hoàn theo A2. Trong thời gian này Nhà bán ở trạng thái *Đang chuyển*."
  - "Hợp đồng đối soát chưa ký thì Chiến dịch ở *Tạm dừng do thanh toán* cho tới khi ký."
  - "Chiều trả sau sang trả trước chỉ làm được khi không còn hóa đơn quá hạn."
  - FR-109, gạch "Công tắc Tài khoản trả trước": thay đoạn "Nhà bán trực tiếp đang dùng được chuyển sang Hợp đồng đối soát…" bằng "Nhà bán trực tiếp đang dùng được chuyển theo FR 'Chuyển hình thức thu tiền'".
  - §5.19 Mô tả, câu "Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm": thêm "trừ thời gian *Đang chuyển*".

#### A13. Tranh chấp đơn và Khiếu nại ở Mạng trực tiếp

- **Nguồn:** RB-12 (TB), MF-G-08 (Cao), AD-L-8 (thấp), AD-M-9 (phần nền tảng khởi tạo).
- **Vấn đề:**
  - FR-106 cho Sale gửi Khiếu nại "đơn bị hủy sai" và giao Quản lý Nhà bán trực tiếp xử lý. Nhưng FR-67 vẫn giao Khiếu nại cho CSKH và Kế toán, và chỉ cho ghi nhận thủ công "đơn có trong báo cáo của kênh". Với Mạng trực tiếp, kênh chính là Nhà bán, bên bị khiếu nại.
  - Đề xuất Giao dịch bù trừ đang chờ không chặn khoản chi cho Sale. Sale có thể được chi rồi bị Điều chỉnh âm.
  - Nhà bán không có kênh khiếu nại về Phí, hóa đơn, cờ gian lận hay việc tạm dừng Chiến dịch. Nhà bán cũng không gắn cờ nghi gian lận được cho đơn đã khóa.
- **Sửa:**
  - FR-67: thêm nhánh "Khiếu nại về đơn của Mạng trực tiếp chuyển cho Quản lý Nhà bán trực tiếp. Bằng chứng: lượt click theo `click_id`, mã đơn, ảnh xác nhận đơn, postback lưu nguyên bản (FR-103). Ghi nhận thủ công với Mạng trực tiếp không cần đơn có trong báo cáo của Nhà bán, nhưng cần lượt click hợp lệ (FR-106). Kết luận 'Sale đúng' thì Quản lý Nhà bán trực tiếp đề xuất ghi đơn hoặc Giao dịch bù trừ do nền tảng khởi tạo (A8, A14); Chủ Nhà bán nhận thông báo và có 7 ngày để phản đối kèm bằng chứng".
  - FR-108: thêm "Khi có đề xuất Giao dịch bù trừ, đơn mang nhãn 'đang tranh chấp'. Phần Bút toán bị ảnh hưởng chưa chi chuyển về chờ và không vào Kỳ chi trả; Yêu cầu chi trả đang mở của Sale chuyển sang Cần xác minh lại (FR-29). Sale được báo và có 7 ngày để phản hồi kèm bằng chứng. Quản lý Nhà bán trực tiếp kết luận trong 14 ngày `[ASSUMPTION]`. Phân bổ thanh toán (FR-111) bỏ qua đơn đang tranh chấp".
  - FR-106: thêm "Chủ Nhà bán báo nghi gian lận cho đơn đã khóa thì đơn sang *Bị gắn cờ* cho Kiểm soát rủi ro (FR-22)".
  - FR-98: thêm "Khiếu nại" vào danh sách chức năng của Cổng Nhà bán, dùng luồng của FR-66 với các loại riêng: Phí, hóa đơn, cờ gian lận, tạm dừng Chiến dịch. FR-66 thêm "Chủ Nhà bán và Kế toán Nhà bán gửi được Khiếu nại từ Cổng Nhà bán".

#### A14. Giao dịch bù trừ: người đề xuất, ngưỡng, hạn chót, khoản lỗ của Chủ hệ thống

- **Nguồn:** MF-G-07 (Cao, phần cơ chế; phần mặc định ở C3), AD-M-9 (TB), MF-G-29 (TB).
- **Vấn đề:**
  - FR-108 và §4.4 ghi Chủ Nhà bán đề xuất; ma trận bổ sung chỉ cho Quản lý Nhà bán trực tiếp đề xuất. Nguyên tắc "người đề xuất không tự duyệt" vì vậy không rõ áp cho ai.
  - Ngưỡng tự duyệt Điều chỉnh (200.000đ mỗi Bút toán, 500.000đ mỗi Thành viên trong 30 ngày) tính theo Thành viên, không dùng được cho số tiền Nhà bán.
  - Không có hạn chót để Nhà bán đề xuất sau khóa; không có trần tổng.
  - Nếu Hoa hồng sale không bị thu hồi mà Nhà bán vẫn được hoàn, Chủ hệ thống chịu khoản chênh, nhưng người duyệt không thấy khoản này và PRD không ghi vào Tổn thất.
  - Chưa có khái niệm Nhà bán trực tiếp hoặc Sale "liên quan" tới Tài khoản quản trị (FR-59).
  - Sau khi bù trừ, Trạng thái đơn đổi ra sao chưa rõ.
- **Sửa:**
  - FR-108: thay "Chủ Nhà bán đề xuất kèm lý do và bằng chứng; Quản lý Nhà bán trực tiếp rà rồi chuyển đề xuất" bằng "Chủ Nhà bán gửi yêu cầu kèm lý do và bằng chứng. Quản lý Nhà bán trực tiếp rà và là người đề xuất trong hệ thống; tài khoản đề xuất không duyệt".
  - FR-108: thêm
    - "Nhà bán chỉ gửi được yêu cầu Giao dịch bù trừ trong 30 ngày sau ngày khóa `[ASSUMPTION]`; thời hạn khai ở Chương trình, như thời hạn thu hồi tối đa (FR-85)."
    - "Màn hình duyệt hiện 'Chủ hệ thống chịu X đ' khi số hoàn cho Nhà bán lớn hơn số thu hồi được của Sale và Thành viên. Phần này ghi vào Tổn thất."
    - "Nhà bán có tổng Giao dịch bù trừ trong 30 ngày vượt 10% Tổng Nhà bán trả `[ASSUMPTION]` thì Quản lý Nhà bán trực tiếp nhận cảnh báo."
    - "Giao dịch bù trừ toàn phần đưa đơn sang Bị thu hồi; một phần giữ Đã duyệt (FR-22)."
  - §4.2: thêm "Ngưỡng tự duyệt Giao dịch bù trừ của Kế toán công nợ tính riêng, theo Nhà bán trực tiếp, cộng dồn 30 ngày `[ASSUMPTION]`". Sửa ô ma trận "◐ dưới ngưỡng tự duyệt Điều chỉnh (§4.2)" thành "◐ dưới ngưỡng tự duyệt Giao dịch bù trừ (§4.2)".
  - FR-59 và §4.2 nguyên tắc "Thành viên liên quan": thêm "Tài khoản quản trị khai và bị chặn thao tác tài chính với Nhà bán trực tiếp và Sale liên quan tới mình: sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền".

#### A15. Gom ngưỡng chi trả và Phí vào Chính sách phí làm lỏng tách quyền

- **Nguồn:** AD-H-9 (Cao), MF-G-19 (TB).
- **Vấn đề:**
  - Trước đây ngưỡng chi trả là thay đổi cấu hình tài chính, không chịu chế độ đội nhỏ. Nay nó nằm trong Chính sách phí. §4.2 chỉ loại Chính sách thuế khỏi chế độ đội nhỏ, nên một Owner duy nhất tự soạn và tự duyệt được ngưỡng chi trả, Phí chuyển khoản và Phí của Nhà bán. Đây là tác dụng phụ của việc gom cấu hình, không phải quyết định có chủ ý.
  - Giảm hoa hồng phải báo Sale trước 7 ngày (FR-99), nhưng tăng Phí phía Sale, có tác dụng như giảm hoa hồng, thì có hiệu lực ngay.
  - Quản lý Nhà bán trực tiếp đổi Hạng sale sang hạng có Phí thấp hơn mà không ai duyệt.
- **Sửa:**
  - §4.2: thay "Chế độ đội nhỏ không áp dụng cho Chính sách thuế `[ASSUMPTION]`" bằng "Chế độ đội nhỏ không áp dụng cho Chính sách thuế và Chính sách phí `[ASSUMPTION]`". FR-94: thêm hệ quả cùng nội dung. (Một người vẫn vận hành được bằng hai tài khoản, ví dụ Quản lý chính sách và Owner, vì tách quyền tính theo tài khoản.)
  - FR-94: thêm "Phiên bản làm tăng Phí của Sale hoặc của Nhà bán trực tiếp phải có thời điểm bắt đầu cách thời điểm duyệt ít nhất 7 ngày `[ASSUMPTION]`; hệ thống tự thông báo cho bên chịu phí".
  - §4.2 danh sách "Thay đổi cấu hình tài chính": thêm "đổi Hạng sale của một Sale khi hai hạng có Phí khác nhau (FR-100)". Ma trận bổ sung, dòng "Duyệt Hồ sơ Sale có cờ, gán Hạng sale": ghi "◐ đổi Hạng sale có khác Phí cần Owner duyệt".

#### A16. Giới hạn Safari ITP áp cho cả ứng dụng Haravan, Sapo, Shopify; FR-105 ghi sai thời hạn

- **Nguồn:** MK-G-02 (Cao), AD-H-7 (Cao), MK-G-03 (TB).
- **Vấn đề:**
  - FR-102 viết như quy tắc chung: cookie do máy chủ đặt (HttpOnly, Secure). Addendum §K.3 lại ghi Haravan "cách đặt cookie phía máy chủ chưa rõ", Shopify "chưa rõ đọc được cookie không". Chỉ WooCommerce chắc chắn đặt được cookie qua header. Cảnh báo Safari chỉ có cho Mã nhúng.
  - UJ-9, luồng chính, chạy trên Haravan và ghi "Mọi bước đều đạt".
  - Kiểm tra tích hợp (FR-107) chạy click và đơn trong cùng một phiên, nên không phát hiện được việc mất `click_id` khi người mua quay lại sau vài ngày.
  - FR-105 ghi cookie do script đặt "tối đa 7 ngày" [M-53]. Nguồn ghi 24 giờ khi trang đích nhận URL có click ID, đúng trường hợp của FR-102. Câu PRD đưa cho Nhà bán nói hạn dài gấp 7 lần nguồn.
- **Sửa:**
  - FR-102, gạch "Bộ kết nối của Nhà bán lưu `click_id`…": thay bằng "Bộ kết nối giữ `click_id` trong cookie window của Chiến dịch. Với Postback S2S từ hệ thống tự xây và plugin WooCommerce, cookie first-party do máy chủ đặt (HttpOnly, Secure). Với ứng dụng Haravan, Sapo và Shopify, cách giữ `click_id` qua nhiều phiên chưa được kiểm chứng (§13 Q33, Q34); trên Safari, cookie window thực tế có thể chỉ còn 24 giờ hoặc 7 ngày [M-53] cho tới khi spike xác nhận cách khác".
  - FR-105: thay "trên Safari, cookie do script đặt chỉ giữ tối đa 7 ngày" bằng "trên Safari, cookie do script đặt có thể chỉ giữ 24 giờ khi trang đích nhận URL có click ID, và tối đa 7 ngày trong trường hợp khác [M-53]".
  - FR-104: thêm hệ quả "Cổng Nhà bán và Cổng Sale hiện cookie window thực tế của từng Bộ kết nối, như FR-105 làm với Mã nhúng".
  - FR-107: thêm bước 7, tùy chọn: "`click_id` còn giữ được ở một phiên sau, cách lượt click thử ít nhất 24 giờ". FR-73: thêm chỉ số "tỉ lệ đơn có `click_id` hợp lệ theo Nhà bán trực tiếp và theo Bộ kết nối".
  - §13 Q33, Q34: thêm "Kết quả spike quyết định cookie window được hứa cho nền tảng đó. Spike Q33 phải xong trước khi làm ứng dụng Haravan đợt 1; nếu không giữ được `click_id` qua phiên, UJ-9 ghi cookie window thực tế".

#### A17. Dòng đơn `items` là tùy chọn, nhưng hoa hồng theo Ngành hàng và khóa chống trùng cần nó

- **Nguồn:** AD-H-5 (Cao), MK-G-11 (thấp).
- **Vấn đề:**
  - FR-99 cho quy tắc hoa hồng theo Ngành hàng hoặc Sản phẩm; FR-94 có phạm vi Ngành hàng và Sản phẩm. Không có `items` thì không tính được các quy tắc này.
  - Khóa chống trùng là (Nhà bán, mã đơn, mã dòng) (FR-103), trong khi `items` và mã dòng là tùy chọn (§K.1). Một đơn gửi lần đầu không có `items`, rồi gửi lại có `items`, có thể tạo hai Đơn ghi nhận và thu tiền Nhà bán hai lần.
  - `commission_group` do Nhà bán tự khai, nên Nhà bán gắn nhóm thấp là trả ít hơn.
- **Sửa:**
  - FR-103, gạch "Chống trùng": thêm "Postback không có dòng đơn được coi là một dòng với mã dòng '0'. Postback sau của cùng mã đơn có dòng đơn thì thay dòng '0', không tạo Đơn ghi nhận mới".
  - FR-103: thêm "Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm thì `items` là bắt buộc; thiếu thì postback bị từ chối kèm lý do. Ngành hàng của mỗi dòng lấy từ ánh xạ mã Sản phẩm của nền tảng (FR-114), không lấy từ `commission_group`. `commission_group` lệch với ánh xạ thì Quản lý Nhà bán trực tiếp nhận cảnh báo".
  - Addendum §K.1, dòng `items`: "bắt buộc khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm". Dòng `commission_group`: "chỉ tham khảo".
  - FR-107: thêm bước "dòng đơn có mặt và mã Sản phẩm khớp danh sách Sản phẩm, khi Chiến dịch cần".

#### A18. SM-2 và bảng "phần Chủ hệ thống giữ lại" tính sai với đơn có Sale

- **Nguồn:** RB-3 (high; phần về FR-73 phóng đại, xem mục 5).
- **Vấn đề:** SM-2 = Hoa hồng đã duyệt − phần chia cho Thành viên − thưởng. §3 nay định nghĩa Hoa hồng của Nhà bán trực tiếp là Hoa hồng gốc. Với đơn có Sale, SM-2 không trừ Hoa hồng sale: ví dụ 1 của FR-95 sẽ đếm 50.000đ, trong khi số đúng là 10.000đ. FR-23 có cùng cấu trúc. FR-74 đã đúng; FR-73 có dòng Mạng trực tiếp riêng, nhưng dòng tổng "phần Chủ hệ thống giữ lại" chưa nói công thức. SM-1 không nói có đếm đơn của Sale không.
- **Sửa:**
  - §11 SM-2: thay định nghĩa bằng "Tổng 'Chủ hệ thống giữ lại' của mọi Đơn ghi nhận Đã duyệt. Với kênh affiliate: Hoa hồng thực tế − Hoàn tiền đơn − Thưởng giới thiệu − Thưởng khuyến mại. Với Mạng trực tiếp: theo công thức của FR-95. SM-13 là phần Mạng trực tiếp".
  - SM-1: thêm "Chỉ đếm Đơn ghi nhận có Sub_id loại Thành viên".
  - FR-23: thêm "Với Mạng trực tiếp, bảng có thêm cột Hoa hồng sale và Phí; phần Chủ hệ thống giữ lại tính theo FR-95".
  - FR-73, dòng "tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại": thêm "(với Mạng trực tiếp, trừ cả Hoa hồng sale, theo FR-95)".

#### A19. Hình thức pháp lý của Chủ hệ thống chưa chặn việc Mạng trực tiếp thu tiền và xuất hóa đơn

- **Nguồn:** RB-15 (high), MK-G-15 (thấp).
- **Vấn đề:** ĐK-4 gắn Q3 (hộ kinh doanh hay công ty), nhưng hệ quả khi chưa đạt chỉ là tắt Yêu cầu chi trả. ĐK-6 chỉ chặn theo phân loại ở Luật 122/2025. Theo PRD hiện tại, Mạng trực tiếp ký Hợp đồng đối soát, nhận tiền nạp và xuất hóa đơn điện tử dưới tên Chủ hệ thống được ngay khi ĐK-6 đạt mà Q3 chưa có kết luận. Kết quả: nền tảng thu tiền của Nhà bán nhưng không chi được cho Sale. Q36 đã nối MCN với Q3, nhưng chưa nối việc thu tiền.
- **Sửa:**
  - §9.3 ĐK-4, cột "Phạm vi bị chặn": thêm "Mạng trực tiếp thu tiền thật: nhận tiền nạp, ký Hợp đồng đối soát, xuất hóa đơn (FR-109 đến FR-111)". Cột "Hệ quả khi chưa đạt": thêm "Nhà bán trực tiếp giữ ở *Thử nghiệm nội bộ*; không nhận khoản nạp, không lập hóa đơn".
  - §13 Q3: thêm "Với Mạng trực tiếp: hình thức pháp lý quyết định việc xuất hóa đơn điện tử cho Nhà bán (FR-111), tư cách MCN (Q36), và việc có phải đăng ký hay thông báo với Bộ Công Thương theo NĐ 248/2026 không [M-85]".

#### A20. Cơ sở thuế GTGT của các con số và hóa đơn điều chỉnh

- **Nguồn:** MF-G-12 (Cao), MK-G-01 (phần hóa đơn điều chỉnh), AD-L-4 (phần hóa đơn điều chỉnh).
- **Vấn đề:** PRD không nói Tổng Nhà bán trả, Hoa hồng gốc, Phí và Số dư trả trước là số trước hay sau thuế GTGT. Nhà bán nạp 11.000.000đ thì Số dư trả trước cộng 11.000.000đ hay 10.000.000đ chưa rõ. Hoàn Số dư trả trước và Giao dịch bù trừ cộng ngược vào Số dư trả trước cần hóa đơn điều chỉnh giảm, nhưng FR-111 chưa có. Sổ cái thiếu tài khoản Thuế GTGT đầu ra. Mục này áp cho cả hai phương án của B2.
- **Sửa:**
  - FR-95: thêm hệ quả "Mọi con số của FR-95, quy tắc hoa hồng của Chiến dịch và Số dư trả trước là số trước thuế GTGT `[ASSUMPTION]`, cho tới khi có kết quả §9.3 ĐK-13".
  - FR-109: thêm "Khoản nạp được tách thuế GTGT theo thuế suất cấu hình; chỉ phần trước thuế cộng vào Số dư trả trước `[ASSUMPTION]`".
  - FR-111: thêm "Hoàn Số dư trả trước khi chấm dứt hợp đồng, và Giao dịch bù trừ cộng ngược vào Số dư trả trước, sinh hóa đơn điều chỉnh giảm. Bảng kê tháng đối chiếu được với tổng các hóa đơn nạp".
  - NFR-4, danh mục tài khoản của Mạng trực tiếp: thêm "Thuế GTGT đầu ra phải nộp".

### 3.3 Trung bình

#### A21. Phí không gắn đơn và Phí theo bậc chưa có cách thu

- **Nguồn:** RB-7 (TB), AD-M-4 (TB), MF-G-15 (TB), MF-G-18 (TB).
- **Vấn đề:** FR-94 ghi Phí tối thiểu tháng "áp ở hóa đơn tháng", nhưng Nhà bán trả trước không có hóa đơn tháng, chỉ có hóa đơn mỗi lần nạp và bảng kê. Thuê bao, Phí mở tài khoản, Phí hiển thị nổi bật chưa rõ trừ vào đâu. Phí theo bậc tính theo sản lượng tháng thì chỉ biết vào cuối tháng, trong khi Phí trên đơn chốt khi đơn Đã duyệt. Công thức NFR-4 không có dòng cho các Phí này.
- **Sửa:**
  - FR-109: thêm "Với Nhà bán trả trước, Phí không gắn đơn được trừ vào phần còn dùng được ở thời điểm của sự kiện tính phí; không đủ thì phần thiếu vào Phải thu (A4). Phí tối thiểu tháng tính ở bảng kê tháng".
  - FR-94: thêm "Phí theo bậc tính theo sản lượng của kỳ được tính ở hóa đơn đối soát hoặc bảng kê tháng, trên các đơn đã khóa trong kỳ, thành một dòng Phí không gắn đơn. Phí theo bậc không sửa Phí đã chốt trên từng đơn và không ảnh hưởng Hoa hồng sale đã ghi. Phí theo bậc phía Sale dùng bậc của kỳ trước". Sửa "Mức tối thiểu tháng áp ở hóa đơn tháng (FR-111)" thành "…ở hóa đơn đối soát hoặc bảng kê tháng (FR-111)".
  - FR-111: thêm "Phí không gắn đơn của Nhà bán trả trước được xuất hóa đơn ở bảng kê tháng `[ASSUMPTION]`, cho tới khi có kết quả ĐK-13".
  - NFR-4, đẳng thức Số dư trả trước: thêm "− Phí không gắn đơn đã trừ".

#### A22. Mô hình bảy trường của quy tắc phí không khớp với chính Chính sách phí

- **Nguồn:** AD-M-3 (TB).
- **Vấn đề:** FR-94 ghi "Quy tắc phí thiếu một trong bảy trường thì không lưu được" và "Chính sách phí phải có quy tắc ngưỡng chi trả". Ngưỡng chi trả không phải Phí, không có cách tính, cơ sở hay cờ "hoàn được". Bên chịu "cả hai" không nói chia theo tỉ lệ nào. Chuỗi phạm vi trộn phía Nhà bán và phía Sale, nên Phí của Nhà bán có thể đổi theo Sale mang đơn về. Sự kiện "quảng bá" chưa có định nghĩa.
- **Sửa:**
  - FR-94: thay "Chính sách phí còn giữ ngưỡng chi trả…" bằng "Chính sách phí còn giữ **tham số chi trả**: ngưỡng chi trả theo Loại người nhận. Tham số chi trả không phải quy tắc phí và không theo bảy trường trên". Sửa hệ quả "Quy tắc phí thiếu một trong bảy trường…" thành "…; trường không áp dụng cho sự kiện thì ghi 'không áp dụng'".
  - Trường bên chịu: bỏ "hoặc cả hai". Nếu cần thu cả hai bên, khai hai quy tắc.
  - Trường phạm vi: "Phí phía Nhà bán dùng chuỗi mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp hoặc Hợp đồng → Ngành hàng → Sản phẩm. Phí phía Sale dùng chuỗi mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp → Hạng sale → từng Sale". Thêm "Cùng cấp mà hai quy tắc cùng khớp thì không phê duyệt được (như FR-31)".
  - Sự kiện "quảng bá": "tính theo ngày Sản phẩm ở vị trí Sản phẩm nổi bật (FR-93)" `[ASSUMPTION]`; FR-93 thêm "Admin vận hành gắn Sản phẩm của Nhà bán trực tiếp có Phí hiển thị nổi bật vào vị trí, có Kỳ hiệu lực".

#### A23. Cơ sở Phí dịch vụ khai ở hai chỗ; mức phí thương lượng theo hợp đồng chưa có luồng

- **Nguồn:** AD-M-5 (TB).
- **Vấn đề:** FR-110 cho Hợp đồng đối soát có "cơ sở của Phí dịch vụ"; FR-94 cũng khai cơ sở theo Nhà bán hoặc Hợp đồng. Biểu khởi điểm "3% GMV hoặc 20% Hoa hồng gốc" không nói mặc định là cơ sở nào. Mức phí riêng ký theo ngày với một Nhà bán phải đi qua phiên bản Chính sách phí có Owner duyệt và không hồi tố.
- **Sửa:**
  - FR-110: thay "và cơ sở của Phí dịch vụ (FR-94)" bằng "và tham chiếu tới quy tắc Phí ở phạm vi Nhà bán trực tiếp của Chính sách phí (FR-94). Chính sách phí là nguồn duy nhất của mức Phí".
  - FR-94, biểu khởi điểm: thêm "Mặc định 20% Hoa hồng gốc `[ASSUMPTION]`; 3% GMV là lựa chọn theo Nhà bán".
  - FR-94: thêm "Ký Hợp đồng có mức phí riêng thì Quản lý chính sách tạo phiên bản có quy tắc phạm vi Nhà bán đó, có hiệu lực từ ngày ký trở đi".

#### A24. Phí trên đơn có `channel` là mạng khác hoặc ngoài cookie window

- **Nguồn:** RB-8 (TB).
- **Vấn đề:** FR-102 ghi "không tính Hoa hồng gốc và Phí trên đơn". FR-112 ghi "Mọi trường hợp đều tính Phí phía Nhà bán", và gạch cuối chỉ nói "Hoa hồng gốc bằng 0", không nói Phí bằng 0. Với Phí theo % GMV, hai cách đọc cho hai số tiền khác nhau trên hóa đơn.
- **Sửa:** FR-112: thay "Mọi trường hợp đều tính Phí phía Nhà bán" bằng "Mọi đơn được tính Hoa hồng gốc đều tính Phí phía Nhà bán". Gạch cuối: thêm "Phí trên đơn bằng 0". Thêm "Đơn chưa quy được của Mạng trực tiếp không tính Hoa hồng gốc và Phí".

#### A25. Hệ quả khi tắt công tắc Mạng trực tiếp, Mã nhúng, và khi Chương trình của Nhà bán trực tiếp tạm dừng

- **Nguồn:** RB-10 (TB), AD-M-15 (TB), AD-M-14 (phần FR-92, FR-88, ĐK-6).
- **Vấn đề:** FR-91 có công tắc Mạng trực tiếp và Mã nhúng nhưng không nói hệ quả. Bảng FR-92 không có dòng cho Chiến dịch, Link sale, Mã sale, Hoa hồng sale đang chờ, phần tạm giữ, Số dư trả trước, hóa đơn. FR-91 cho Super Admin tắt công tắc Mạng trực tiếp; chỉ Tài khoản trả trước và eKYC Sale bị giới hạn cho Owner. FR-88 mục 2 (quyền API của tài khoản publisher) chưa được miễn cho Mạng trực tiếp. ĐK-6 chỉ nói "Thành viên được chỉ định", không nói Sale.
- **Sửa:**
  - FR-91: thêm "Tắt công tắc Mạng trực tiếp hoặc Mã nhúng chỉ chặn đăng ký mới và lượt click mới. Link sale vẫn chuyển hướng nhưng không tính Hoa hồng gốc; postback và đơn trong cookie window vẫn được xử lý cho tới khi đóng sổ; Hoa hồng sale và phần tạm giữ đi theo FR-92". Sửa "Bật hoặc tắt công tắc Tài khoản trả trước và eKYC Sale chỉ Owner làm được" thành "…Tài khoản trả trước, Mạng trực tiếp và eKYC Sale…"; sửa ma trận bổ sung tương ứng.
  - FR-92: thêm các dòng: "Chiến dịch | *Nền tảng tạm dừng* | *Đã kết thúc*"; "Link sale, Mã sale | chuyển hướng, không tính Hoa hồng gốc cho click mới | ngừng chuyển hướng sau khi đóng sổ"; "Hoa hồng sale đang chờ, phần tạm giữ | giữ, xử lý tiếp theo FR-108 đến FR-113 | như cột Tạm dừng, tới khi đóng sổ (A26)"; "Số dư trả trước | giữ | hoàn theo A2 khi đóng sổ".
  - FR-88 mục 2: thêm "(không áp cho Chương trình thuộc Mạng trực tiếp)".
  - §9.3 ĐK-6, cột hệ quả: thêm "Sale được chỉ định thấy Nhà bán trực tiếp ở *Thử nghiệm nội bộ* trong Cổng Sale".

#### A26. Chấm dứt hợp đồng với Nhà bán trực tiếp: mốc quyết toán

- **Nguồn:** MF-G-14 (TB), AD-M-14 (phần luồng chấm dứt), MF-G-32 (thấp).
- **Vấn đề:** FR-109 "chỉ cho đề xuất sau khi đơn cuối cùng đã khóa", trong khi đơn có thể tới sau 90 ngày cookie window rồi khóa sau tới 90 ngày nữa. Công thức hoàn lại vẫn trừ "phần tạm giữ của đơn chưa khóa", mâu thuẫn với điều kiện trên. Không có trạng thái *Đang chấm dứt*, không có cửa sổ khiếu nại sau quyết toán. Nhà bán ngừng hoạt động mà không chấm dứt thì số dư treo vô hạn.
- **Sửa:** thêm FR mới hoặc mục trong FR-97, tên "Chấm dứt hợp đồng Nhà bán trực tiếp":
  - "Chủ Nhà bán yêu cầu, hoặc Quản lý Nhà bán trực tiếp đề xuất khi vi phạm; Owner duyệt. Từ ngày chấm dứt, Nhà bán ở *Đang chấm dứt*, mọi Chiến dịch sang *Đã kết thúc*, lượt click sau ngày chấm dứt không được tính."
  - "Ngày quyết toán = ngày chấm dứt + cookie window dài nhất + Thời hạn khóa đơn dài nhất + hạn yêu cầu Giao dịch bù trừ (A14). Tới ngày quyết toán, hệ thống lập hóa đơn cuối hoặc bảng kê cuối, rồi tạo Yêu cầu hoàn tiền (A2)."
  - "Nhà bán không có đơn và không đăng nhập trong 12 tháng `[ASSUMPTION]` thì được nhắc; sau đó Owner quyết định chấm dứt."
  - FR-109, gạch hoàn số dư: thay "Hệ thống chỉ cho đề xuất sau khi đơn cuối cùng đã khóa" bằng "Hệ thống chỉ cho đề xuất ở ngày quyết toán (FR chấm dứt)"; bỏ vế "− phần tạm giữ của đơn chưa khóa".
  - §13 Q15 hoặc Q42: thêm "chấm dứt vì vi phạm thì Số dư trả trước được hoàn hay giữ, và căn cứ".

#### A27. Hồ sơ Sale: trạng thái, khóa liên thông, quan hệ giữa hai Sổ

- **Nguồn:** RB-11 (TB), AD-M-8 (TB), MF-G-23 (TB), MF-G-26 (TB), AD-L-7 (thấp), MF-G-22 (phần trùng chéo loại).
- **Vấn đề:**
  - Hồ sơ Sale không có danh sách trạng thái, không có đường nộp lại khi bị từ chối, không có đường mở khóa.
  - Quản lý Nhà bán trực tiếp "khóa được Sale" (FR-100), trong khi khóa vĩnh viễn cần Owner duyệt (FR-72).
  - Một người có hai Sổ. PRD không nói khóa Sale có chặn Sổ hoàn tiền không, khóa Thành viên có chặn Sổ hoa hồng sale không, cờ chặn chi (FR-70) áp cho Sổ nào, FR-4 (xóa tài khoản) xét Sổ nào, có bù trừ chéo không.
  - FR-72 "giữ để chi" không thực hiện được, vì FR-28 không tạo Yêu cầu chi trả cho người đang bị khóa.
  - Chưa có luồng Sale tự đóng Hồ sơ Sale.
  - FR-100 dùng lại Tài khoản nhận tiền của Thành viên nhưng không nói là tham chiếu hay bản sao.
  - FR-70 chỉ xét trùng giữa Sale với Sale, Thành viên với Thành viên, không xét Thành viên X với Sale Y khác người.
- **Sửa:**
  - FR-100: thêm "Hồ sơ Sale có các trạng thái *Chờ duyệt*, *Đã duyệt*, *Bị từ chối*, *Tạm khóa*, *Khóa vĩnh viễn*, *Đã đóng*. Bị từ chối thì Sale sửa và nộp lại được. Quản lý Nhà bán trực tiếp và Kiểm soát rủi ro tạm khóa được; khóa vĩnh viễn theo FR-72".
  - FR-100: thêm bảng "sự kiện × Sổ bị ảnh hưởng": "Khóa Thành viên → chặn cả hai Sổ. Khóa Sale → chỉ chặn Sổ hoa hồng sale. Cờ chặn chi do trùng giữa hai Hồ sơ Sale → chỉ Sổ hoa hồng sale. Cờ chặn chi do trùng giữa hai Thành viên → cả hai Sổ. Tài khoản nhận tiền 'cần kiểm tra' → Sổ dùng tài khoản đó". Thêm "Không bù trừ chéo giữa hai Sổ `[ASSUMPTION]`".
  - FR-100: "Tài khoản nhận tiền của Sale mặc định là tham chiếu tới Tài khoản nhận tiền của Thành viên; đổi một bên thì đổi cả hai, và quy tắc 48 giờ của FR-3 áp cho cả hai Sổ. Sale khai tài khoản riêng thì hai tài khoản độc lập".
  - FR-72: thêm "'Giữ để chi' tạo một Yêu cầu chi trả cuối, miễn ngưỡng, mỗi khi có Bút toán khả dụng mới, và vẫn đi qua xác minh. Quyết định áp cho cả Bút toán chờ duyệt và *Chờ nhãn hàng thanh toán*".
  - FR-100: thêm "Sale tự đóng Hồ sơ Sale thì dùng các lựa chọn của FR-4 cho Sổ hoa hồng sale". FR-4: thêm "Sổ nào có Số dư khả dụng âm cũng chặn xóa; lựa chọn nhận chi cuối áp cho từng Sổ".
  - FR-70: thay "Áp cho cả Sale: Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với một Sale khác…" bằng "…với một Sale khác hoặc một Thành viên khác người…".

#### A28. Công thức điều chỉnh một phần của FR-26 không áp được cho Sale

- **Nguồn:** AD-M-10 (TB), MF-G-21 (TB).
- **Vấn đề:** FR-26: Điều chỉnh = (Hoa hồng mới − Hoa hồng cũ) × Tỉ lệ chia. Sale không có Tỉ lệ chia; Hoa hồng sale = Hoa hồng gốc − Phí phía Sale. Với Phí cố định, phép nhân cho số sai. §3 nói quy tắc §5.7 áp cho Sale "trừ khi ghi khác", nhưng không chỗ nào ghi khác.
- **Sửa:** FR-113: thêm "Với Sổ hoa hồng sale, Bút toán Điều chỉnh = Hoa hồng sale tính lại − Hoa hồng sale đã ghi, với Hoa hồng sale tính lại = max(0, Hoa hồng gốc mới − Phí phía Sale tính lại theo cùng phiên bản Chính sách phí). Phí không có cờ 'hoàn được' vẫn giữ, nhưng Hoa hồng sale tính lại không xuống dưới 0". FR-95: thêm ví dụ có lời giải "Hoa hồng gốc giảm từ 50.000đ xuống 20.000đ, Phí phía Sale 25.000đ cố định không hoàn được: Hoa hồng sale tính lại 0đ, Điều chỉnh −25.000đ (nếu trước đó Sale nhận 25.000đ)".

#### A29. Quy đơn theo Mã sale

- **Nguồn:** AD-M-11 (TB), MF-G-24 (TB).
- **Vấn đề:** đơn chỉ có Mã sale thì không có lượt click, nên cookie window, CTC, đơn trễ, CVR không tính được, trong khi FR-106 bắt "lượt click phải nằm trong cookie window". Thành viên bấm Link hoàn tiền rồi nhập một Mã sale rò lên trang coupon sẽ mất tiền hoàn mà không được báo. Nhà bán chỉ tải file (KiotViet) thực tế chỉ quy được đơn theo Mã sale, trái với FR-86 ("một loại chính trong ba loại đầu"). Nhà bán có thể đổi `click_id` hoặc Mã sale của đơn trước khóa để gán cho Sale khác.
- **Sửa:**
  - FR-102: thêm "Đơn chỉ có Mã sale, không có `click_id`, được miễn điều kiện cookie window và các quy tắc dựa trên click. FR-116 thêm quy tắc 'đơn theo Mã sale tăng đột biến' cho mã bị rò". FR-106, gạch "lượt click phải nằm trong cookie window": thêm "(trừ đơn chỉ có Mã sale)".
  - FR-82 hoặc FR-114: Cửa hàng hoàn tiền của Nhà bán trực tiếp ghi "Dùng mã giảm giá của người khác thì đơn có thể không được hoàn tiền". FR-27: đơn bị Mã sale lấn hiện cho Thành viên kèm lý do.
  - FR-86: sửa "Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu, và luôn có loại (4)" thành "…; với nền tảng bán hàng không gắn được `click_id` (ví dụ KiotViet), loại (4) kèm Mã sale được dùng làm cách chính".
  - FR-103: thêm "Sau khi đơn đã được quy, postback, nhập tay hoặc file đổi `click_id` hoặc Mã sale của đơn đó bị từ chối; đơn được gắn cờ xung đột cho Quản lý Nhà bán trực tiếp, và Sale hoặc Thành viên bị ảnh hưởng nhận thông báo".

#### A30. Quy tắc thuế: cách áp ngưỡng, bật giữa năm, bản chụp Loại người nhận, nộp thuế

- **Nguồn:** AD-M-18 (TB), MF-G-25 (TB, phần truy thu ở C2), RB-2 (phần báo cáo phơi nhiễm, TB).
- **Vấn đề:** FR-96 có "ngưỡng" nhưng không nói vượt ngưỡng thì khấu trừ trên toàn bộ hay phần vượt. Không nói Yêu cầu chi trả dùng Loại người nhận lúc chốt hay lúc duyệt. Nhãn "cần hóa đơn đầu vào" có chặn chi không, ai đánh dấu đã nhận. Không có báo cáo nộp thuế đã khấu trừ, không có chứng từ khấu trừ cho người nhận. Không có báo cáo "đã chi chưa khấu trừ" để biết mức phơi nhiễm nếu cơ quan thuế yêu cầu khấu trừ hồi tố.
- **Sửa:**
  - FR-96: thêm trường "cách áp ngưỡng: trên toàn bộ số tiền, hoặc chỉ trên phần vượt".
  - FR-96: "Yêu cầu chi trả lưu bản chụp Loại người nhận ở thời điểm chốt. Đổi Loại người nhận sau thời điểm chốt thì yêu cầu bị hủy, như đổi Tài khoản nhận tiền (FR-28)".
  - FR-96, gạch Sale doanh nghiệp: thêm "Yêu cầu ở trạng thái 'chờ hóa đơn' không sang Đã phê duyệt cho tới khi Kế toán đánh dấu đã nhận hóa đơn `[ASSUMPTION]`".
  - FR-74: thêm "báo cáo thuế đã khấu trừ theo kỳ nộp; chứng từ khấu trừ cho từng người nhận; báo cáo 'đã chi chưa khấu trừ' theo Loại người nhận và năm, kèm số thuế ước tính theo từng mẫu của FR-96". NFR-4: thêm đối chiếu "Thuế khấu trừ phải nộp khớp số đã nộp".
  - R-19, cột giảm thiểu: thêm "báo cáo 'đã chi chưa khấu trừ' (FR-74) để biết mức phơi nhiễm".

#### A31. Sổ cái: bút toán lúc tạo đơn, tài khoản còn thiếu, khóa kỳ

- **Nguồn:** MF-G-27 (TB), AD-L-6 (thấp).
- **Vấn đề:** FR-112 sinh Bút toán Hoa hồng sale chờ duyệt ngay khi ghi nhận đơn; NFR-4 có Phải trả Sale (chờ duyệt). Addendum §K.9 chỉ có bút toán từ lúc Đã duyệt, nên mốc chờ duyệt không có đối ứng. Thiếu tài khoản tiền chưa xác định hoặc chờ hoàn trả, Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa. FR-109 đặt khóa idempotent "theo đơn", trong khi một đơn có thể bị sửa giá trị nhiều lần. Chưa có khóa kỳ kế toán.
- **Sửa:**
  - Addendum §K.9: thêm bút toán "đơn mới: Nợ Tiền trả trước (tạm giữ) hoặc Phải thu Nhà bán trực tiếp (dự tính) / Có Phải trả Sale (chờ duyệt) hoặc Phải trả Thành viên (chờ duyệt)".
  - NFR-4, danh mục Mạng trực tiếp: thêm "Tiền chưa xác định (chờ khớp hoặc chờ hoàn trả), Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa".
  - FR-109: thay "có khóa idempotent theo đơn" bằng "có khóa idempotent theo cặp (đơn, phiên bản sự kiện)".
  - NFR-4: thêm "Khóa kỳ hằng tháng: sau khi khóa, điều chỉnh của kỳ cũ ghi vào kỳ hiện tại".

#### A32. Khóa chống trùng của dòng sao kê tiền vào

- **Nguồn:** MF-G-16 (TB; phần "tách tài khoản nhận nạp khỏi tài khoản chi" đã có ở §4.3, xem mục 5).
- **Vấn đề:** FR-109 chỉ ghi "nhập lại cùng sao kê không cộng tiền hai lần". Chưa nói khóa chống trùng là gì, và cách phân biệt nạp trùng thật với dòng nhập trùng khi hai sao kê có khoảng ngày chồng nhau.
- **Sửa:** FR-109: thêm "Khóa chống trùng của dòng sao kê là mã giao dịch ngân hàng, duy nhất trên toàn hệ thống. Dòng không có mã giao dịch vào hàng đợi khớp tay. Hai khoản cùng Nhà bán, cùng số tiền, trong 24 giờ được cộng cả hai nhưng mang nhãn 'có thể nạp trùng', và Chủ Nhà bán được báo".

#### A33. Tiền đến khi nền tảng không được nhận, hoặc người chuyển là bên thứ ba

- **Nguồn:** MF-G-17 (TB).
- **Vấn đề:** tiền nạp đến khi công tắc Tài khoản trả trước đã tắt, khi Nhà bán đã chấm dứt, hoặc khi Nhà bán đang trả sau. Ngân hàng vẫn nhận tiền, nhưng PRD không nói khoản đó đi đâu. Người chuyển là cá nhân hoặc công ty khác cũng không được kiểm, trong khi nhận tiền của bên thứ ba thay Nhà bán làm tăng rủi ro bị coi là thu hộ.
- **Sửa:** FR-109: thêm "Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán trực tiếp, vào hàng đợi 'chờ hoàn trả', không cộng vào Số dư trả trước, và được hoàn về tài khoản nguồn theo A2 trong 5 ngày làm việc `[ASSUMPTION]`. Nạp hộ chỉ được nhận khi Owner duyệt kèm văn bản ủy quyền".

#### A34. Làm tròn Hoa hồng gốc, Phí và hóa đơn

- **Nguồn:** MF-G-20 (TB).
- **Vấn đề:** NFR-4 chỉ quy định làm tròn cho tiền của Thành viên. Hoa hồng gốc, Phí phía Nhà bán, Hoa hồng sale và tổng hóa đơn chưa có quy tắc.
- **Sửa:** NFR-4: thêm "Với Mạng trực tiếp, mọi con số của FR-95 tính tới đồng ở cấp đơn: Hoa hồng gốc làm tròn gần nhất; Phí phía Nhà bán làm tròn xuống; Hoa hồng sale làm tròn xuống `[ASSUMPTION]`. Hóa đơn là tổng các số đã làm tròn của từng đơn, không làm tròn lại. Thuế GTGT tính trên tổng hóa đơn theo quy định".

#### A35. Vòng đời Chiến dịch, Chiến dịch chồng lấn, `campaign_id` lệch

- **Nguồn:** AD-M-7 (TB; phần "vòng phụ thuộc không có lối ra" phóng đại, xem mục 5).
- **Vấn đề:** FR-99 liệt kê sáu trạng thái nhưng không có bảng chuyển. Chưa rõ ai đưa Chiến dịch từ *Nền tảng tạm dừng* chạy lại, và *Nháp* sang *Đang chạy* có cần rà không. Một Sản phẩm trong hai Chiến dịch đang chạy dùng quy tắc nào chưa rõ. `campaign_id` trong postback khác Chiến dịch của `click_id` thì tin bên nào chưa rõ.
- **Sửa:** FR-99: thêm bảng chuyển trạng thái (Nháp → Đang chạy: Chủ Nhà bán, khi đủ điều kiện; Đang chạy ↔ Tạm dừng do thanh toán: hệ thống; Đang chạy ↔ Nhà bán tạm dừng: Chủ Nhà bán; → Nền tảng tạm dừng và trở lại: Quản lý Nhà bán trực tiếp; → Đã kết thúc: hết Kỳ hiệu lực hoặc Chủ Nhà bán). Thêm "Hai Chiến dịch cùng chứa một Sản phẩm thì Chiến dịch có phạm vi hẹp hơn thắng, rồi tới Chiến dịch tạo sau `[ASSUMPTION]`. Chiến dịch lấy theo `click_id`; `campaign_id` lệch thì ghi cảnh báo". FR-107: thêm "Kiểm tra tích hợp chạy được với Chiến dịch *Nháp*".

#### A36. Kiểm tra tích hợp "định kỳ mỗi tháng" không tự chạy được

- **Nguồn:** AD-M-16 (TB).
- **Vấn đề:** bước 3 đến 5 của FR-107 cần một đơn thử đặt trên website của Nhà bán, nên nền tảng không tự chạy được mỗi tháng. Lần kiểm tra tháng không đạt thì Chương trình đang mở có bị tạm dừng không: chưa nói.
- **Sửa:** FR-107: thay "và định kỳ mỗi tháng" bằng "và định kỳ mỗi tháng với các bước tự động được (bước 1, 2), cùng chỉ số tỉ lệ đơn có `click_id` hợp lệ (A16)". Thêm "Lần kiểm tra định kỳ không đạt thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo, kèm hạn khắc phục 14 ngày `[ASSUMPTION]`; quá hạn thì Chương trình sang *Tạm dừng* (FR-92)".

#### A37. Ma trận Quyền bổ sung và mô tả Vai trò

- **Nguồn:** AD-M-17 (TB), RB-18 (thấp).
- **Vấn đề:** ma trận bổ sung không có cột CSKH, Biên tập viên, Người xem báo cáo. CSKH xử lý Khiếu nại của Sale mà không có quyền xem đơn Mạng trực tiếp; Người xem báo cáo không xem được báo cáo Mạng trực tiếp. Ngưỡng của FR-116 quyết định việc chặn chi mà không ai duyệt. Mô tả Quản lý chính sách vẫn chỉ ghi Chính sách hoàn tiền và Chính sách giới thiệu; mô tả Kế toán chưa có Chính sách thuế. "Cấu hình đội tối thiểu" chỉ nói Kế toán và Owner, trong khi Mạng trực tiếp cần thêm Quản lý Nhà bán trực tiếp và Kế toán công nợ.
- **Sửa:**
  - Ma trận bổ sung: thêm cột CSKH (◐ xem đơn Mạng trực tiếp theo Sale khi xử lý Khiếu nại) và Xem BC (✔ dòng "Xem dashboard và báo cáo Mạng trực tiếp", đã ẩn dữ liệu cá nhân).
  - FR-116: thêm "Đổi ngưỡng của quy tắc gian lận Mạng trực tiếp do Kiểm soát rủi ro đề xuất, Owner duyệt". Ma trận bổ sung, dòng FR-116: Owner ◐ duyệt.
  - §4.2 bảng Vai trò: Quản lý chính sách "Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu và Chính sách phí"; Kế toán thêm "soạn Chính sách thuế".
  - §4.2 "Cấu hình đội tối thiểu": thêm "Với Mạng trực tiếp, cần thêm tài khoản Quản lý Nhà bán trực tiếp và Kế toán công nợ; cùng một người giữ được, mỗi vai trò một tài khoản. Lớp bảo vệ thật là đối chiếu tiền vào (A1) và đối chiếu chi trả (FR-90)".

#### A38. Hạn thanh toán của Hợp đồng đối soát lệch ngày chốt, nên SM-15 khó đạt

- **Nguồn:** AD-M-13 (TB).
- **Vấn đề:** hóa đơn lập đầu tháng, hạn 15 ngày kể từ ngày lập, tức ngày 16, sau ngày chốt 15 một ngày. Nhà bán trả đúng hạn thì Sale vẫn chờ thêm một Kỳ chi trả. Một đơn khóa đầu tháng được chi sau khoảng 75 ngày; kể cả khi Nhà bán trả sớm thì cũng khoảng 48 ngày, đều trên mục tiêu SM-15 là 35 ngày.
- **Sửa:** FR-110: thay "mặc định 15 ngày kể từ ngày lập" bằng "mặc định ngày 10 của tháng lập hóa đơn `[ASSUMPTION]`, trước ngày chốt của Kỳ chi trả (FR-28)". §11 SM-15: thêm "Theo dõi riêng cho Tài khoản trả trước và Hợp đồng đối soát; mục tiêu ≤ 35 ngày áp cho Tài khoản trả trước, mục tiêu cho Hợp đồng đối soát đặt sau tháng đầu vận hành".

#### A39. Dữ liệu người mua của Nhà bán và hồ sơ đánh giá tác động dữ liệu cá nhân

- **Nguồn:** AD-M-19 (TB), MK-G-04 (TB; phần ghi memlog ở C8).
- **Vấn đề:** plugin đọc Order API (FR-104, §4.3), trả về họ tên, số điện thoại, địa chỉ người mua. Nền tảng vì vậy xử lý dữ liệu cá nhân thay Nhà bán, nhưng §7 không giới hạn trường được lấy và không có thỏa thuận xử lý dữ liệu. Anh đã chọn bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt (addendum §G.2), nhưng §10 không có rủi ro tương ứng, Q41 không nêu hậu quả, và §7 vẫn ghi đây là yêu cầu `[NOTE FOR PM]`.
- **Sửa:**
  - §7, mục Dữ liệu cá nhân: thêm "Plugin chỉ đọc và lưu các trường ở addendum §K.1. Nền tảng không lưu họ tên, số điện thoại, địa chỉ của người mua; mã băm số điện thoại (nếu dùng ở B3) không đảo ngược được. Điều khoản Nhà bán trực tiếp (FR-115) có điều khoản xử lý dữ liệu". FR-104: thêm hệ quả cùng nội dung.
  - §10: thêm R-33 "Chưa lập hồ sơ đánh giá tác động xử lý dữ liệu cá nhân trước khi mở Cổng Sale công khai; có thể bị xử phạt [M-105]. Mức Trung bình. Anh chấp nhận, theo addendum §G.2; xem lại ở §13 Q41".
  - §7, gạch DPIA: thêm "Theo quyết định ở addendum §G.2, đây không phải Điều kiện ra mắt (R-33)". Q41: dẫn [M-105] và nêu hậu quả.

#### A40. Nhà bán trực tiếp có phải nhận traffic từ app hoàn tiền và Social Publisher không

- **Nguồn:** RB-16 (TB; phương án cờ chọn kênh ở C9).
- **Vấn đề:** FR-99 cho Nhà bán giới hạn nguồn traffic, nhưng chỉ áp cho Sale. FR-114 đưa mọi Sản phẩm của Nhà bán trực tiếp vào app, và FR-112 thu Tổng Nhà bán trả cho cả đơn Thành viên, Bài đăng và khách. PRD không ghi đây là chủ ý. Quyết định ngày 2026-11-25 (memlog mục 64) là Sản phẩm của shop hiện trong app hoàn tiền, nên cách sửa giữ đúng quyết định đó.
- **Sửa:** §5.19 Mô tả: thêm "Tham gia Mạng trực tiếp là chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher. Giới hạn nguồn traffic của Chiến dịch (FR-99) chỉ áp cho Sale". FR-115, Điều khoản Nhà bán trực tiếp: thêm điều tương ứng.

#### A41. Công tắc eKYC Sale chưa dùng được ngay khi cần

- **Nguồn:** AD-H-13 (Cao, hạ xuống TB, xem mục 5; phần chuẩn bị nhà cung cấp ở C7).
- **Vấn đề:** việc chưa làm eKYC là quyết định đã chốt. Hệ quả chưa xử lý: bật công tắc thì mọi Sale chưa xác thực bị chặn lấy link mới cho tới khi tích hợp xong; Link sale đã cấp vẫn tính tiền sau khi bật; dữ liệu xuất cho cơ quan quản lý (FR-115) chỉ là thông tin tự khai.
- **Sửa:** FR-100: thêm "Khi công tắc eKYC Sale bật, Link sale và Mã sale đã cấp cho Sale chưa xác thực tiếp tục được tính Hoa hồng gốc thêm 30 ngày `[ASSUMPTION]`, rồi ngừng cho tới khi Sale xác thực; Sale nhận thông báo". FR-115, gạch cung cấp thông tin: thêm "Hồ sơ Sale xuất ra ghi rõ 'do Sale tự khai, chưa xác thực' khi chưa có eKYC". R-25: thêm "Thời gian từ khi quyết định bật tới khi bật được phụ thuộc việc tích hợp nhà cung cấp eKYC (§13 Q32)".

#### A42. Trụ cột 5 chưa có trong R-10 và trong chỉ số nối với người mua

- **Nguồn:** RB-4 (TB; phần luận đề ở C1).
- **Vấn đề:** R-10 (phạm vi lớn) chưa nêu khối lượng của Trụ cột 5: 20 FR, hai cổng, hai Vai trò, plugin bốn nền tảng, hai luồng thu tiền. SM-10 đo bề mặt nguồn nhưng không có bề mặt "Nhà bán trực tiếp". Không SM nào đo Thành viên có mua ở Nhà bán trực tiếp hay không.
- **Sửa:** R-10: thêm "Trụ cột 5 (§5.19) thêm 20 FR, Cổng Nhà bán, Cổng Sale, plugin bốn nền tảng web và hai hình thức thu tiền; các phần chưa đạt điều kiện ra mắt ở trạng thái tắt (ĐK-12 đến ĐK-15)". SM-10: thêm bề mặt "Sản phẩm của Nhà bán trực tiếp". §11: thêm chỉ số theo dõi "tỉ lệ đơn Sub_id loại Thành viên trên tổng đơn của Mạng trực tiếp".

### 3.4 Thấp

#### A43. Postback: phạm vi chữ ký HMAC và cách gửi token

- **Nguồn:** AD-M-12 (TB, hạ xuống Thấp, xem mục 5).
- **Vấn đề:** chuỗi ký HMAC gợi ý ở §K.2 (`brand_id|order_id|amount|click_id|sent_at`) không có `status`, `channel`, `event_time`, `voucher_code`, `items`, `campaign_id`. §K.2 cho gửi token trên URL, dễ lộ qua log. PRD không nói rõ token của Nhà bán A với `brand_id` B thì bị từ chối.
- **Sửa:** addendum §K.2: "HMAC ký trên toàn bộ phần thân postback đã chuẩn hóa"; "token chỉ nhận qua header". FR-103, gạch Xác thực: thêm "Token không khớp `brand_id` của postback thì postback bị từ chối". NFR-17: thêm "Phần xác thực chạy đồng bộ trước khi trả phản hồi; phần nghiệp vụ chạy sau".

#### A44. Thuật ngữ §3 chưa cập nhật hết

- **Nguồn:** AD-L-1 (thấp), RB-M1, RB-M2.
- **Sửa:**
  - "Đơn chưa quy được": thay "cho Thành viên hay Bài đăng nào" bằng "cho Thành viên, Sale hay Bài đăng nào".
  - "Kỳ chi trả": thay "chu kỳ chi tiền cho Thành viên" bằng "chu kỳ chi tiền cho Thành viên và Sale".
  - "Sub_id": thay "gắn vào Link hoàn tiền" bằng "gắn vào Link hoàn tiền hoặc Link sale".
  - FR-94 và bảng loại Phí: đổi "GMV" thành "Giá trị thuần"; bỏ chú thích "(GMV, tức Giá trị thuần của đơn)".
  - FR-94, câu "loại Chính sách thứ tư … sau Chính sách hoàn tiền, Thưởng khuyến mại và Chính sách giới thiệu": giữ nguyên, nhưng §3 "Thưởng khuyến mại" đổi chữ "quy tắc" thành "loại Chính sách" cho khớp.
  - "Nhà bán trực tiếp": thêm "Nhà bán sau này tham gia mạng khác vẫn là Nhà bán trực tiếp; trùng lặp xử lý bằng `channel` (FR-102)".
  - Thêm mục "Sổ: Sổ hoàn tiền hoặc Sổ hoa hồng sale" và "Tên hiển thị của Sale: tên Sale chọn để Nhà bán thấy, không phải họ tên".
  - Thêm ghi chú phân biệt: "kênh affiliate trực tiếp" (chương trình affiliate riêng của một Nhà bán bên ngoài) khác "Mạng trực tiếp" (mạng do Chủ hệ thống vận hành); "Kế toán" (CMS), "Kế toán công nợ" (CMS) và "Kế toán Nhà bán" (Cổng Nhà bán).
  - FR-28: thay "cho Thành viên đó" ở gạch "Yêu cầu của kỳ trước chưa kết thúc…" bằng "cho Sổ đó".

#### A45. NFR-16: yêu cầu tuyệt đối và danh sách link bị gỡ

- **Nguồn:** AD-L-2 (thấp; phóng đại một phần, xem mục 5).
- **Sửa:** NFR-16: thay "không mất lượt click nào" bằng "không mất lượt click nào đã được chuyển hướng". Thêm "Điểm nhận click giữ bản sao cục bộ danh sách link bị gỡ (FR-115), để vẫn ngừng chuyển hướng khi luồng lõi lỗi". Thêm căn cứ cho con số 500 lượt mỗi giây, hoặc gắn "(ước tính cho đỉnh khuyến mãi của 20 Nhà bán trực tiếp ở SM-12)".

#### A46. UJ-9, UJ-10 và hành trình vận hành

- **Nguồn:** AD-L-3 (thấp), RB-20 (thấp; phần ĐK-12 theo B1).
- **Sửa:**
  - UJ-10, "Kết thúc": thay "Sổ hoa hồng sale của Vy có 260.000đ" bằng "Sau nhiều đơn trong tháng, Sổ hoa hồng sale của Vy có 260.000đ".
  - UJ-9: sửa "Phụ thuộc" theo kết quả B1.
  - §2.3: thêm một UJ ngắn cho phía vận hành, ví dụ "Kế toán công nợ xử lý hóa đơn quá hạn" hoặc "Quản lý Nhà bán trực tiếp xử lý đơn bị hủy sai", dùng Vai trò ở ma trận bổ sung.

#### A47. Nhà bán phải nạp tiền trước khi được duyệt

- **Nguồn:** AD-L-4 (thấp; phần hóa đơn điều chỉnh ở A20).
- **Vấn đề:** FR-97 bắt "Tài khoản trả trước có số dư" trước khi sang *Đang mở*. Nền tảng nhận tiền và xuất hóa đơn cho một Nhà bán mà Owner có thể từ chối; tiền đó chỉ hoàn khi "chấm dứt hợp đồng".
- **Sửa:** FR-97: thay "(Tài khoản trả trước có số dư, hoặc Hợp đồng đối soát đã ký)" bằng "(Tài khoản trả trước đã được chọn, hoặc Hợp đồng đối soát đã ký)". Thêm "Nhà bán chỉ nạp được tiền sau khi Owner duyệt mở; Chiến dịch chỉ *Đang chạy* khi Số dư trả trước đủ (FR-99)".

#### A48. Ngoại tệ trong postback

- **Nguồn:** AD-L-5 (thấp), MF-G-31 (thấp).
- **Sửa:** FR-103: thêm "Ở bản đầu, Mạng trực tiếp chỉ nhận VND `[ASSUMPTION]`; postback có `currency` khác bị từ chối kèm lý do".

#### A49. `channel` vừa bắt buộc vừa có nhánh xử lý khi thiếu

- **Nguồn:** MK-G-10 (thấp).
- **Vấn đề:** FR-103 và §K.1 đưa `channel` vào bộ trường bắt buộc, FR-107 bước 6 kiểm `channel`, nhưng FR-102 có nhánh "Thiếu `channel` thì đơn được tính cho Mạng trực tiếp", và Q42 đã ghi nhánh này là mặc định của hợp đồng.
- **Sửa:** FR-103: bỏ "`channel`" khỏi bộ trường tối thiểu, thêm "`channel` nên có; thiếu thì áp mặc định ở FR-102". Addendum §K.1: đổi `channel` sang "tùy chọn, nên có". FR-107 bước 6: "trường `channel` đúng giá trị khi có".

#### A50. Postback `status=approved` chưa được định nghĩa

- **Nguồn:** MK-G-12 (thấp).
- **Sửa:** FR-103, gạch "Cập nhật trạng thái": thêm "Postback có trạng thái `approved` tương đương xác nhận Đã duyệt sớm (FR-106) và khóa đơn ngay (FR-108)". (Nếu anh chọn B5(a), áp cho postback S2S và plugin, không áp cho Mã nhúng.)

#### A51. Thời hạn khóa đơn tính từ ngày đặt đơn, trong khi thời hạn trả hàng thường tính từ ngày giao

- **Nguồn:** MK-G-13 (thấp).
- **Sửa:** FR-99, gạch thời hạn trả hàng: thêm "Nhà bán khai thời hạn trả hàng tính từ ngày đặt đơn, tức đã cộng thời gian giao dự kiến. Cổng Nhà bán ghi rõ hướng dẫn này". Trần 90 ngày giữ nguyên.

#### A52. R-12 chưa có độ cũ của research mạng trực tiếp

- **Nguồn:** MK-G-14 (thấp).
- **Sửa:** R-12: thêm "Research mạng trực tiếp (2026-11-25): 5/15 claim có ngày đã quá hạn kiểm lại, 18 claim không ghi ngày; các claim cũ làm căn cứ: [M-106], [M-102], [M-118], [M-50], [M-104]. Mốc Refresh 2026-12-01". Q36: thêm "đọc toàn văn điều khoản Shopee bản 01/12/2025 [M-109]".

#### A53. Chính sách thuế không có Loại người nhận cho mẫu 10% tiền công

- **Nguồn:** MK-G-07 (thấp).
- **Sửa:** FR-100: thêm thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống", do Kế toán đặt, không do Sale tự khai. FR-96: mẫu "10% cho khoản từ 5 triệu đồng/lần" áp cho Sale có thuộc tính này.

#### A54. Điều khoản Sale và Nhà bán thiếu một số điều cấm

- **Nguồn:** MK-G-08 (thấp).
- **Sửa:** FR-100, Điều khoản Sale: thêm "cấm thông đồng với Nhà bán để tạo đơn; cấm đăng Mã sale lên trang coupon khi Chiến dịch cấm; cấm typosquatting và brand bidding khi Chiến dịch cấm". FR-115, Điều khoản Nhà bán trực tiếp: thêm "không lôi kéo Sale làm việc trực tiếp ngoài nền tảng trong thời hạn hợp đồng và 12 tháng sau đó `[ASSUMPTION]`". Addendum §K.7: sửa dòng "Thông đồng" cho khớp FR-100.

#### A55. Tiện ích trình duyệt cướp attribution

- **Nguồn:** MK-G-09 (thấp).
- **Sửa:** R-28: thêm "tiện ích trình duyệt cướp attribution; chưa có biện pháp kỹ thuật". FR-100, Điều khoản Sale: thêm "phải khai báo nếu dùng tiện ích trình duyệt để phát link".

#### A56. Giả định về tiền của Trụ cột 5 chưa nằm trong danh sách cần chốt

- **Nguồn:** RB-17 (thấp).
- **Sửa:** §13 Q42: mở rộng thành "danh sách giả định tiền của Trụ cột 5 phải chốt trước khi viết tiêu chí chấp nhận cho epic §5.19", gồm ít nhất: thiếu `channel` thì tính cho Mạng trực tiếp (FR-102); Mã sale thắng `click_id` (FR-102); hóa đơn trên tổng tiền (FR-111, theo B2); phân bổ thanh toán (A4); ngưỡng cảnh báo 7 ngày (FR-109); quá hạn duyệt 14 ngày (FR-108); điều chỉnh Hoa hồng sale sau khóa (FR-108).

#### A57. FR-89 mang ghi chú lịch sử trong thân yêu cầu

- **Nguồn:** RB-M3.
- **Sửa:** FR-89: bỏ câu "FR-89 giữ số cũ. Nội dung này thay cho bản 'Khấu trừ thuế TNCN khi chi trả'… (quyết định của anh ngày 2026-11-26)". Chuyển câu đó vào addendum §G.2.

#### A58. Quy tắc hoa hồng của Chiến dịch không phải thay đổi cấu hình tài chính

- **Nguồn:** AD-M-6 (TB, hạ xuống Thấp, xem mục 5).
- **Vấn đề:** §4.2 coi "quy tắc hoa hồng (FR-69, FR-87)" là thay đổi cấu hình tài chính, cần Owner khác duyệt. FR-99 cho Chủ Nhà bán đổi quy tắc hoa hồng của Chiến dịch, tăng có hiệu lực ngay. Hai chỗ không mâu thuẫn thật, vì FR-69 nói về tham số của Chương trình bên ngoài, nhưng câu chữ dễ đọc lẫn.
- **Sửa:** §4.2, danh sách "Thay đổi cấu hình tài chính": thêm "Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán tự đặt (FR-99) không thuộc danh sách này; Quản lý Nhà bán trực tiếp rà khi vượt ngưỡng bất thường".

---

## 4. Nhóm C: câu hỏi mở

Các câu dưới đây không chặn UX, kiến trúc hay epic.

| Mã | Câu hỏi | Nguồn | Người chịu trách nhiệm | Điều kiện xem lại |
|---|---|---|---|---|
| C1 | Trụ cột 5 là nguồn doanh thu thứ hai, hay là cách tăng số Nhà bán cho người mua? Cần một hoặc hai câu ở §1 | RB-4 (phần luận đề) | Chủ hệ thống | Khi chốt mục tiêu SM-13 và §13 Q23, Q35 |
| C2 | Nếu cơ quan thuế yêu cầu mạng affiliate khấu trừ thay, nghĩa vụ có áp cho các khoản đã chi không? Bật khấu trừ giữa năm thì có truy thu phần đầu năm không? Có thêm vào Điều khoản Sale điều khoản cho phép khấu trừ truy thu vào các kỳ sau không? | RB-2, MF-G-25 (phần truy thu) | Kế toán | Khi có trả lời công văn ở §13 Q29, trước lần chi Hoa hồng sale đầu tiên |
| C3 | Mặc định của Điều khoản Sale: sau khi đơn khóa, Giao dịch bù trừ có thu hồi Hoa hồng sale không, hay chỉ thu hồi khi gian lận đã được xác nhận? (A14 đã làm phần cơ chế) | MF-G-07 (phần mặc định); đã có ở §13 Q42 | Chủ hệ thống, với luật sư | Khi soạn mẫu Điều khoản Sale và hợp đồng Nhà bán trực tiếp |
| C4 | Khi cờ "Cho Sale lấy link" của Shopee bật theo tư cách MCN, có chặn Sale đó thấy Sản phẩm của Chương trình sàn khác (Shopee Điều 3.27) không? | MK-G-16 | Chủ hệ thống | Trước khi bật cờ cho Shopee, cùng §13 Q39 |
| C5 | Việc Sale bấm đồng ý Điều khoản Sale có đủ là "hợp đồng riêng" theo lập luận ở §7 không, hay cần ký hợp đồng điện tử như AccessTrade? | AD-H-1 (phần hợp đồng), MK-G-05 (phần hợp đồng) | Chủ hệ thống, với luật sư | Cùng lúc hỏi luật sư cho §13 Q30; trước lần chi Hoa hồng sale đầu tiên |
| C6 | Có đặt "trần rủi ro" theo Nhà bán, tức dư nợ tối đa sau khi Chiến dịch tự dừng mà nền tảng vẫn ghi Hoa hồng sale, không? (A9 đã làm phần thông báo cho Sale) | MF-G-04 (phần trần) | Kế toán công nợ | Sau 3 tháng vận hành Mạng trực tiếp, theo SM-C7 và SM-C9 |
| C7 | Chọn sẵn nhà cung cấp eKYC và ước lượng thời gian tích hợp, để bật được công tắc eKYC Sale khi có yêu cầu | AD-H-13 (phần chuẩn bị) | Chủ hệ thống | Theo điều kiện xem lại của §13 Q32 |
| C8 | Ghi quyết định "bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt" vào memlog dạng (override), như eKYC ở mục 72 | MK-G-04 (phần memlog) | Chủ hệ thống | Lần cập nhật PRD kế tiếp |
| C9 | Có cho Nhà bán trực tiếp tắt từng kênh của nền tảng (app hoàn tiền, Social Publisher) không? A40 giữ quyết định hiện tại là nhận mọi kênh | RB-16 (phương án cờ) | Chủ hệ thống | Khi có Nhà bán trực tiếp yêu cầu, hoặc khi SM-12 không đạt vì lý do này |

---

## 5. Finding bị loại hoặc hạ mức

Không finding nào bị loại hẳn. Các phần dưới đây bị loại hoặc hạ mức sau khi đối chiếu với PRD.

| Finding gốc | Phần bị loại hoặc hạ mức | Lý do |
|---|---|---|
| AD-H-1 | Loại phương án "chi Hoa hồng sale khi đơn khóa, không chờ Nhà bán trả" | Mở lại quyết định ngày 2026-11-25 (memlog mục 66: chỉ chi khi Chủ hệ thống đã nhận tiền). Phần còn lại vào B2 và C5 |
| AD-H-11 | Phóng đại một phần; gộp vào B2 | Phép tính "GTGT 10% của 60.000đ là 6.000đ, tức 60% phần giữ lại" giả định giá đã gồm GTGT. Nếu giá là số trước thuế, GTGT đầu ra được cộng thêm vào hóa đơn và Nhà bán trả. Chi phí thuế thật phụ thuộc quy ước GTGT (A20) và hình thức pháp lý (Q3). Ý chính, là thuế trên doanh thu gộp ăn vào biên, vẫn đúng |
| AD-H-13 | Hạ từ Cao xuống Trung bình (A41) | Chưa eKYC là quyết định đã chốt, anh đã chấp nhận rủi ro R-25. Phần còn thiếu là hệ quả khi bật công tắc và ghi chú dữ liệu xuất, không phải lỗ hổng mới về tiền |
| AD-M-12 | Hạ từ Trung bình xuống Thấp (A43); loại ý "phải xử lý đồng bộ để trả lỗi 'đơn đã khóa'" | FR-103 không đòi trả lỗi đồng bộ: kết quả xử lý của mọi postback được lưu và hiện trong Cổng Nhà bán. HMAC là khuyến nghị, chuỗi ký chỉ là gợi ý ở addendum §K.2 |
| AD-M-6 | Hạ từ Trung bình xuống Thấp (A58) | Không mâu thuẫn thật. "Quy tắc hoa hồng (FR-69, FR-87)" ở §4.2 là tham số của Chương trình bên ngoài, do Kế toán nhập; quy tắc của Chiến dịch do Nhà bán tự đặt. Chỉ cần ghi rõ |
| AD-M-7 | Loại ý "vòng phụ thuộc không có lối ra" | FR-107 không đòi Chiến dịch *Đang chạy* để chạy Kiểm tra tích hợp; Chiến dịch *Nháp* đã có mã. Chỉ cần ghi rõ (A35). Phần vòng đời và chồng lấn giữ ở Trung bình |
| AD-L-2 | Phóng đại một phần | Câu "không mất lượt click nào" ở NFR-16 nói về khi luồng lõi lỗi, không phải khi Điểm nhận click ngừng. Vẫn sửa câu chữ cho kiểm thử được (A45) |
| RB-3 | Loại ý "FR-73 và FR-74 có cùng lỗi" | FR-74 đã có báo cáo Mạng trực tiếp với Hoa hồng sale và phần giữ lại đúng; FR-73 đã có dòng Mạng trực tiếp có Hoa hồng sale. Chỉ SM-2, FR-23 và dòng tổng của FR-73 cần sửa (A18) |
| RB-12 | Loại ý "PRD không có SLA" | FR-67 đã có SLA Khiếu nại 3 ngày làm việc. Phần còn thiếu là SLA của tranh chấp với Nhà bán (A13) |
| MF-G-16 | Loại đề xuất "tài khoản nhận nạp tách khỏi tài khoản chi" | §4.3 đã có hai dòng riêng: "Ngân hàng của Chủ hệ thống" (chi) và "Ngân hàng nhận tiền nạp của Chủ hệ thống". Phần khóa chống trùng giữ ở A32 |
| MF-G-30 | Loại ý "còn 1.000đ thì Chiến dịch chưa dừng" | FR-109 đã dừng Chiến dịch khi phần còn dùng được không đủ tạm giữ cho đơn mới. Chỉ còn lệch câu chữ giữa FR-99 ("bằng 0") và FR-109, sửa ở A4 |
