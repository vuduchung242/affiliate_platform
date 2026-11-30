---
title: 'Đối chiếu research mạng affiliate trực tiếp với PRD'
input: '../../research/market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25/research.md'
target: 'prd.md (bản 2026-11-26T09:08), addendum.md §G, §K, .memlog.md'
created: '2026-11-26'
---

# Đối chiếu research mạng affiliate trực tiếp với PRD

**Phạm vi đã đọc:**
- Research: toàn bộ, gồm D1–D5, Sản phẩm 1–5, Kết hợp các hướng, K1–K13, Câu hỏi còn mở, Phụ lục nguồn và Bản đồ lỗi thời.
- PRD: §5.19 (FR-97 đến FR-115), §5.8 (FR-94 đến FR-96), FR-89, FR-85, FR-91, FR-116, FR-70, FR-73–75, NFR-16 đến NFR-18, §7, §9.2, §9.3 (ĐK-12 đến ĐK-15), §10 (R-25 đến R-31, R-12, R-19), §13 (Q29 đến Q42, Q3).
- Addendum §G.2 (bảng quyết định 2026-11-25/26), §K.1–K.9; `.memlog.md`.

**Không tính là lỗ hổng** vì đã chốt và PRD có rủi ro tương ứng:
- chưa làm eKYC Sale (R-25, Q32);
- làm cả Tài khoản trả trước, có công tắc tắt (R-26, ĐK-12);
- cờ "Cho Sale lấy link" mặc định tắt, Owner bật được kể cả khi chỉ có ghi chú chấp nhận rủi ro (R-29, ĐK-14);
- Chính sách thuế mặc định không khấu trừ (R-19, ĐK-13).

## Tóm tắt

| Mức | Số lỗ hổng | Mã |
|---|---|---|
| Cao | 2 | G-01, G-02 |
| Trung bình | 4 | G-03, G-04, G-05, G-06 |
| Thấp | 10 | G-07 đến G-16 |
| **Tổng** | **16** | |

- **Trích dẫn `[M-n]`:** đã lấy mẫu 40 trích dẫn trong PRD và addendum. Không có trích dẫn nào trỏ sai số nguồn trong phụ lục. Có 2 chỗ trích dẫn đúng số nhưng nội dung PRD nói khác nguồn hoặc nói quá nguồn (G-01, G-03).
- **Thông số mặc định của Sản phẩm 4:** phần lớn khớp. Lệch ở cách lưu `click_id` (G-02, G-03), và vài chi tiết nhỏ của bộ trường postback (G-10, G-11, G-12). Bảng chi tiết ở cuối file.

## Bảng tổng hợp

| Mã | Mức | Chủ đề | Chỗ trong PRD |
|---|---|---|---|
| G-01 | Cao | Tài khoản trả trước đang theo mẫu Admitad (tiền Nhà bán chuyển thẳng thành tiền phải trả Sale), trong khi research khuyên mẫu Awin | FR-109, FR-111, FR-113, NFR-4, addendum §K.9 |
| G-02 | Cao | Giới hạn ITP cũng áp cho ứng dụng Haravan, Sapo, Shopify, nhưng PRD chỉ cảnh báo cho Mã nhúng | FR-102, FR-104, FR-99, FR-107 |
| G-03 | Trung bình | FR-105 ghi cookie JavaScript trên Safari "tối đa 7 ngày"; với URL có click ID, nguồn ghi 24 giờ | FR-105 |
| G-04 | Trung bình | Bỏ hồ sơ đánh giá tác động dữ liệu cá nhân khỏi Điều kiện ra mắt nhưng không có rủi ro tương ứng | §9.3, §10, Q41, addendum §G.2 |
| G-05 | Trung bình | Hồ sơ Sale thiếu thông tin định danh và thuế để lập bảng kê, chứng từ chi phí | FR-100, FR-96 |
| G-06 | Trung bình | Trạng thái mặc định của công tắc Tài khoản trả trước mâu thuẫn giữa các mục | FR-109, FR-91, §7, ĐK-12, R-26 |
| G-07 | Thấp | Chính sách thuế không có Loại người nhận "có quan hệ tiền công hoặc HĐLĐ" | FR-96 |
| G-08 | Thấp | Điều khoản Sale và Nhà bán thiếu điều cấm thông đồng, đi tắt, brand bidding, typosquatting, rò mã | FR-100, FR-115, addendum §K.7 |
| G-09 | Thấp | Tiện ích trình duyệt cướp attribution: không có rủi ro hay câu hỏi mở | FR-116, R-28 |
| G-10 | Thấp | `channel` vừa bắt buộc, vừa có nhánh xử lý khi thiếu | FR-102, FR-103, FR-107, addendum §K.1 |
| G-11 | Thấp | Khóa chống trùng thêm "mã dòng", trong khi `items` là tùy chọn | FR-103, FR-106 |
| G-12 | Thấp | Chưa định nghĩa postback `status=approved` làm gì | FR-103 |
| G-13 | Thấp | Thời hạn khóa đơn tính từ ngày đặt đơn; thời hạn trả hàng ở VN thường tính từ ngày giao | FR-108, FR-99 |
| G-14 | Thấp | R-12 chưa có độ cũ của research mạng trực tiếp | R-12 |
| G-15 | Thấp | Hình thức pháp lý (Q3) chưa gắn với việc xuất hóa đơn cho Nhà bán và việc đăng ký theo NĐ 248 | Q3, ĐK-6, ĐK-13, FR-111 |
| G-16 | Thấp | Chặn link sàn đối thủ trên cùng kênh khi Sale thuộc MCN Shopee mới chỉ là câu hỏi mở | Q39, FR-101 |

---

## Chi tiết lỗ hổng

### G-01 (Cao): Tài khoản trả trước đang theo mẫu Admitad, research khuyên mẫu Awin

**Research nói:**
- Kết hợp 2: *"Mẫu Admitad là nhãn hàng nạp tiền, hoa hồng publisher chờ nhãn hàng trả [16]. Mẫu này rất gần với định nghĩa 'thu hộ, chi hộ': tính kết quả và 'thực hiện thanh toán cho các bên có liên quan' [87]… Ở VN nên đi theo mẫu Awin: mạng xuất hóa đơn khi nhận tiền, rồi trả sale bằng tiền của chính mạng theo hợp đồng riêng."*
- D4, niềm tin chưa kiểm chứng: trả trước có thể không cần giấy phép nếu đồng thời *"tiền chỉ dùng trả dịch vụ của chính mạng; mạng ghi doanh thu và xuất hóa đơn; mạng trả sale như chi phí của mình theo hợp đồng riêng."*
- K2: *"Hoa hồng sale chi từ tiền của mạng theo hợp đồng riêng, có điều kiện 'nhãn hàng đã thanh toán'."*

**PRD đang có:**
- FR-109 tạm giữ Tổng Nhà bán trả cho từng đơn. Khi đơn Đã duyệt và đã trừ đủ, Bút toán Hoa hồng sale chuyển khả dụng.
- Addendum §K.9 gợi ý bút toán: *"đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) / Có Phải trả Sale…, Có Doanh thu Phí"*. Như vậy phần hoa hồng đi thẳng từ tiền Nhà bán sang tiền phải trả Sale. Phần này không bao giờ là doanh thu của nền tảng; chỉ Phí là doanh thu. Đây đúng là mẫu chuyển tiền hộ mà research cảnh báo.
- FR-111 lại tạm xuất hóa đơn trên tổng tiền (hoa hồng + Phí). Hai cách ghi sổ và xuất hóa đơn này không khớp nhau.
- FR-113 và addendum §G.2 dẫn [M-16] (Admitad) làm căn cứ cho quy tắc "chỉ chi khi đã nhận tiền". §7 thì nói đúng cấu trúc của K2.
- FR-109 có hoàn Số dư trả trước khi chấm dứt hợp đồng, nhưng FR-111 không có hóa đơn điều chỉnh cho phần hoàn. Mỗi lần nạp đã xuất một hóa đơn, nên phần hoàn cần hóa đơn điều chỉnh.

**Vì sao là cao:** R-26 là rủi ro Cao. Ý kiến luật sư (ĐK-12) sẽ dựa vào cách hệ thống thực sự ghi tiền. Thiết kế "tạm giữ theo đơn → phải trả Sale" có thể làm ý kiến đó bất lợi, kể cả khi tên gọi và hóa đơn đã theo mẫu Awin.

**Đề xuất sửa:**
- FR-109 và §K.9: khi đơn Đã duyệt, ghi nhận doanh thu dịch vụ của nền tảng trên Tổng Nhà bán trả. Hoa hồng sale ghi riêng thành Chi phí hoa hồng / Phải trả Sale của nền tảng. Không ghi Có Phải trả Sale trực tiếp từ Tiền trả trước. Khi đó cách ghi sổ khớp với hóa đơn trên tổng tiền ở FR-111.
- Cân nhắc đổi "tạm giữ theo đơn" thành một phép kiểm số dư đủ để cung cấp dịch vụ. Điều kiện chi cho Sale nên viết thành điều kiện của Điều khoản Sale (nền tảng đã thu phí dịch vụ của đơn), không phải liên kết tiền theo đơn.
- FR-111: thêm hóa đơn điều chỉnh giảm khi hoàn Số dư trả trước lúc chấm dứt hợp đồng.
- FR-113: dẫn [M-11] cùng điều khoản hợp đồng Sale, để [M-16] chỉ là tiền lệ của trạng thái *Chờ nhãn hàng thanh toán*.
- ĐK-12: hồ sơ gửi luật sư phải mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn và hoàn số dư khi chấm dứt.

### G-02 (Cao): Giới hạn ITP cũng áp cho ứng dụng Haravan, Sapo, Shopify

**Research nói:**
- Kết hợp 3: *"ScriptTag của Haravan và Sapo chỉ chạy `onload` trên storefront… Shopify thì đã bỏ script ở Thank you [39]. Vì vậy, mã nhúng JS không thể bảo đảm cookie window 30 ngày trên Safari (suy luận). Nền nên là: webhook đơn kèm `click_id` trong `note_attributes`… hoặc tách `click_id` từ `landing_site`… Với WooCommerce, server tự đặt được cookie qua header [56]."*
- Sản phẩm 2: chỉ WooCommerce được ghi "server tự đặt cookie". Haravan và Sapo chỉ có ScriptTag. Shopify chỉ có web pixel trong sandbox, *"Tài liệu không nói pixel có đọc được cookie không [42]"*.
- K7: *"Mã nhúng JS chỉ là phương án phụ, không hứa cookie window 30 ngày trên Safari."*

**PRD đang có:**
- FR-102 viết như quy tắc chung: *"Bộ kết nối của Nhà bán lưu `click_id` bằng cookie first-party… do máy chủ đặt (HttpOnly, Secure)"*. Addendum §K.3 lại ghi Haravan *"cách đặt cookie phía máy chủ chưa rõ"*, còn Shopify *"chưa rõ đọc được cookie không"*.
- Cảnh báo về Safari chỉ có ở FR-105 (Mã nhúng) và câu cuối FR-102 (cũng về Mã nhúng). Ứng dụng Haravan, Sapo, Shopify cũng phải dùng script hoặc pixel phía trình duyệt để đưa `click_id` vào thuộc tính đơn, nhưng không mang cảnh báo này.
- FR-99 hứa cookie window mặc định 30 ngày cho mọi Chiến dịch. Bước 2 của Kiểm tra tích hợp (FR-107) chỉ kiểm `click_id` có được lưu, không kiểm nó còn sau nhiều ngày hay qua phiên khác.
- Q33 và Q34 hỏi ScriptTag và pixel có chạy không, nhưng không nêu hệ quả với cookie window.

**Đề xuất sửa:**
- FR-102: tách hai nhóm. (a) Máy chủ đặt được cookie: WooCommerce, Postback S2S từ hệ thống tự xây. (b) Nền tảng SaaS: Haravan, Sapo, Shopify. Với nhóm (b), ghi rõ cookie window trên Safari có thể chỉ còn 24 giờ hoặc 7 ngày cho tới khi spike Q33, Q34 xác nhận được cách khác.
- FR-104 và Cổng Nhà bán: hiện giới hạn này theo từng Bộ kết nối, như FR-105 đang làm cho Mã nhúng. Cổng Sale cũng nên ghi rõ.
- FR-107: thêm bước tùy chọn kiểm `click_id` qua hai phiên cách nhau, đúng cách trả lời câu hỏi mở số 9 của research.
- Q33, Q34: ghi rõ kết quả spike quyết định cookie window được hứa cho nền tảng đó.

### G-03 (Trung bình): FR-105 ghi "tối đa 7 ngày", nguồn ghi 24 giờ khi URL có click ID

**Research nói:** D3, Safari ITP [53]: *"xóa cookie tạo bằng JavaScript sau 7 ngày không tương tác; giới hạn còn 24 giờ khi trang đích nhận URL có click ID."* Sản phẩm 4 cũng ghi *"ITP giới hạn 7 ngày hoặc 24 giờ"*.

**PRD đang có:** FR-105: *"Cổng Nhà bán ghi rõ giới hạn: trên Safari, cookie do script đặt chỉ giữ tối đa 7 ngày"* [M-53]. FR-102 chuyển hướng tới trang đích với `click_id` trên URL, và Mã nhúng đọc `click_id` từ URL. Đây đúng là trường hợp 24 giờ. Câu PRD đưa cho Nhà bán đang nói hạn dài gấp 7 lần nguồn.

**Đề xuất sửa:** sửa FR-105 thành "trên Safari, cookie do script đặt có thể chỉ giữ 24 giờ khi trang đích nhận URL có click ID, và tối đa 7 ngày trong trường hợp khác [M-53]". Áp cùng câu cho các Bộ kết nối nhóm (b) ở G-02.

### G-04 (Trung bình): Bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt nhưng không có rủi ro tương ứng

**Research nói:**
- Sản phẩm 3, mục 11: *"Mạng trực tiếp xử lý dữ liệu nhạy cảm nên mất miễn trừ, tức là phải lập hồ sơ đánh giá tác động [104] (suy luận). Có chế tài xử phạt [105]."*
- K13, mục 4: hồ sơ đánh giá tác động dữ liệu cá nhân là Điều kiện ra mắt.

**PRD đang có:**
- Addendum §G.2, dòng "Điều kiện ra mắt": anh chọn *"(b) bỏ eKYC và hồ sơ đánh giá tác động khỏi danh sách… Hồ sơ đánh giá tác động để ở Q41"*.
- eKYC có R-25. Hồ sơ đánh giá tác động không có mục rủi ro nào trong §10. Q41 không nói hậu quả, và không dẫn [M-105].
- `.memlog.md` không có dòng (decision) hay (override) nào ghi quyết định này của anh, chỉ có dòng (change) chung ở mục 77.
- §7 vẫn ghi hồ sơ đánh giá tác động (DPIA, nộp A05) là yêu cầu `[NOTE FOR PM]`, nên trạng thái của yêu cầu này không rõ.

**Đề xuất sửa:**
- Thêm một R, ví dụ R-32: "Chưa lập hồ sơ đánh giá tác động trước khi mở Cổng Sale công khai; bị xử phạt theo NĐ 330 [M-105]". Ghi mức, người chịu trách nhiệm và điều kiện xem lại. Gắn R này vào Q41.
- Ghi quyết định vào `.memlog.md` dạng (override), giống eKYC ở mục 72.
- §7: nói rõ hồ sơ đánh giá tác động là yêu cầu không chặn ra mắt, theo quyết định ở §G.2.

### G-05 (Trung bình): Hồ sơ Sale thiếu thông tin định danh và thuế để lập bảng kê, chứng từ chi phí

**Research nói:**
- D4 và Sản phẩm 3, mục 8 [92]: *"sale dưới ngưỡng chịu thuế GTGT thì doanh nghiệp dùng chứng từ thanh toán và bảng kê"*. Sale trên 1 tỷ đồng/năm phải dùng hóa đơn.
- D1 [1]: AccessTrade bắt publisher *"định danh CCCD, có MST và ký hợp đồng điện tử"*.
- K2: trả Sale *"theo hợp đồng riêng"*.

**PRD đang có:**
- FR-100: Sale cá nhân chỉ khai họ tên, số điện thoại, email, kênh bán hàng và Tài khoản nhận tiền. Chỉ Sale hộ kinh doanh và doanh nghiệp khai mã số thuế. Không có số định danh, địa chỉ hay mã số thuế cá nhân.
- FR-96 và FR-74 hứa "bảng kê chi trả" cho kê khai. Thông thường bảng kê chi phí cần họ tên, địa chỉ và số giấy tờ tùy thân của người nhận. Đây là việc kế toán cần xác nhận.
- Q2 có hỏi "cần thông tin định danh nào của người nhận", nhưng chỉ cho Thành viên.
- Quyết định "chưa eKYC" là bỏ *xác thực điện tử*. Quyết định đó không nói tới việc *khai* số định danh hay mã số thuế phục vụ thuế.

**Đề xuất sửa:**
- Thêm câu hỏi mở cho Kế toán: bảng kê chi Hoa hồng sale cần những trường nào để là chứng từ chi phí hợp lệ theo CV 7403 [M-92].
- FR-100: thêm trường tùy chọn số định danh, địa chỉ và mã số thuế cá nhân. Cấu hình được để bắt buộc khai trước Yêu cầu chi trả đầu tiên, giống cấu hình B13 cho Tài khoản nhận tiền. Không cần eKYC. Coi đây là dữ liệu nhạy cảm (§7, NFR-5).
- Ghi rõ "Điều khoản Sale" có giá trị hợp đồng điện tử, hoặc thêm bước ký hợp đồng điện tử như AccessTrade [M-1].

### G-06 (Trung bình): Trạng thái mặc định của công tắc Tài khoản trả trước mâu thuẫn

**Research nói:** K2: *"Ý kiến luật sư bằng văn bản về NĐ 52/2024 là điều kiện ra mắt."* Sản phẩm 3, mục 9: *"Cần ý kiến luật sư bằng văn bản."*

**PRD đang có:**
- §7: *"Tài khoản trả trước có công tắc riêng, chỉ bật khi có ý kiến pháp lý bằng văn bản"*. ĐK-12 và R-26 nói giống vậy.
- FR-109 viết theo hướng ngược lại: công tắc *"tắt được riêng hình thức này, ví dụ khi ý kiến pháp lý về NĐ 52/2024 bất lợi"*. `.memlog.md` mục 74 ghi quyết định *"tắt được nếu ý kiến pháp lý bất lợi"*.
- FR-91 liệt kê công tắc Tài khoản trả trước nhưng không ghi mặc định. Công tắc eKYC Sale thì có ghi "mặc định tắt".
- FR-97 cho Nhà bán chọn Tài khoản trả trước ngay lúc đăng ký.

**Đề xuất sửa:** chốt một cách hiểu và ghi ở mọi chỗ. Theo research và ĐK-12: mặc định tắt cho tới khi có ý kiến bằng văn bản. FR-91 ghi "mặc định tắt". FR-109 sửa câu "ví dụ khi ý kiến… bất lợi" thành "bật khi có ý kiến bằng văn bản (ĐK-12), tắt lại khi ý kiến bất lợi". FR-97 chỉ hiện lựa chọn này khi công tắc đang bật. Nếu anh muốn mặc định bật, thì phải sửa ĐK-12, §7, R-26, và nâng mức hoặc ghi rõ việc chấp nhận rủi ro.

### G-07 (Thấp): Chính sách thuế không có Loại người nhận "có quan hệ tiền công hoặc HĐLĐ"

**Research nói:**
- K1(c): *"10% từ 5 triệu/lần, chỉ cho sale có quan hệ tiền công."*
- D4 [90]: *"nếu có HĐLĐ thì tổ chức trả thu nhập khấu trừ như tiền lương."*

**PRD đang có:** FR-96 có mẫu "10% cho khoản từ 5 triệu đồng/lần (tiền công)" *"cho người nhận có quan hệ tiền công"*. Nhưng Loại người nhận chỉ có Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp. Không có loại nào để gắn mẫu này, và cũng không có cách xử lý Sale có HĐLĐ.

**Đề xuất sửa:** thêm thuộc tính "có HĐLĐ hoặc quan hệ tiền công với Chủ hệ thống" vào Hồ sơ Sale, do Kế toán đặt. Hoặc thêm một Loại người nhận tương ứng để gắn mẫu 10%.

### G-08 (Thấp): Điều khoản Sale và Nhà bán thiếu một số điều cấm

**Research nói:**
- Sản phẩm 5 [106]: *"Thông đồng sale với nhà bán… Coi là đơn không hợp lệ, thu hồi hoa hồng."*
- Sản phẩm 5: *"Brand bidding, typosquatting, rò mã: Cấm trong điều khoản sale (suy luận)."*
- D1 [2]: AccessTrade *"tước quyền lợi nếu publisher ký thẳng với nhãn hàng"*, tức điều khoản chống đi tắt.

**PRD đang có:**
- FR-100 cấm *"cookie stuffing, chèn click, đơn ảo, và tự mua"*, không có thông đồng và rò mã.
- Addendum §K.7 ghi thông đồng đã có ở *"Điều khoản Sale (FR-100)"*, nhưng FR-100 không có điều đó.
- Brand bidding chỉ là giới hạn tùy chọn của từng Chiến dịch (FR-99).
- Không có điều khoản chống Nhà bán và Sale bỏ qua nền tảng để làm việc trực tiếp.

**Đề xuất sửa:** thêm vào FR-100: cấm thông đồng với Nhà bán để tạo đơn, cấm đăng mã sale lên trang coupon khi Chiến dịch cấm, cấm typosquatting. Thêm vào FR-115 (Điều khoản Nhà bán trực tiếp): điều khoản không lôi kéo Sale ra ngoài nền tảng trong một thời hạn. Sửa §K.7 cho khớp.

### G-09 (Thấp): Tiện ích trình duyệt cướp attribution chưa có rủi ro hay câu hỏi mở

**Research nói:** Sản phẩm 5 [72]: *"Extension trình duyệt cướp attribution… Bắt khai báo extension; trạng thái 'Soft Click'."*

**PRD đang có:** addendum §K.7 ghi *"Chưa có"*. FR-116, R-28 và §13 không nhắc tới.

**Đề xuất sửa:** thêm vào R-28 như một kiểu gian lận chưa có biện pháp. Hoặc thêm một dòng vào Điều khoản Sale: phải khai báo nếu dùng tiện ích trình duyệt để phát link.

### G-10 (Thấp): `channel` vừa bắt buộc, vừa có nhánh xử lý khi thiếu

**Research nói:** Sản phẩm 4: *"Khi không có thông tin nguồn, Awin mặc định nhận đơn về mình [57]. Với nhãn hàng VN, nên cho họ tự chọn hành vi này trong hợp đồng."*

**PRD đang có:**
- FR-103 đưa `channel` vào bộ trường tối thiểu. Addendum §K.1 đánh dấu ✔ bắt buộc. FR-107 bước 6 kiểm `channel` có mặt.
- FR-102 lại có nhánh *"Thiếu `channel` thì đơn được tính cho Mạng trực tiếp"*. Không rõ postback thiếu `channel` bị từ chối như thiếu trường bắt buộc, hay được nhận theo nhánh này.

**Đề xuất sửa:** chọn một cách. Hoặc `channel` là trường tùy chọn và thiếu thì áp mặc định của hợp đồng (FR-102, Q42). Hoặc `channel` bắt buộc và bỏ nhánh "thiếu" khỏi FR-102. Cách thứ nhất đúng ý research hơn.

### G-11 (Thấp): Khóa chống trùng thêm "mã dòng", trong khi `items` là tùy chọn

**Research nói:** K6: *"Khử trùng lặp theo `brand_id` + `order_id`."* Sản phẩm 4: *"`order_id`: duy nhất, khóa khử trùng lặp."*

**PRD đang có:** FR-103 và FR-106 dùng khóa (Nhà bán, mã đơn của Nhà bán, mã dòng). Addendum §K.1 để `items`, và mã dòng bên trong, là tùy chọn. Một đơn gửi lần đầu không có `items`, rồi gửi lại có `items`, có thể tạo hai Đơn ghi nhận.

**Đề xuất sửa:** quy định khi thiếu `items` thì đơn có một dòng ngầm định với mã dòng cố định. Hoặc khóa chống trùng ở cấp đơn là (Nhà bán, `order_id`), còn dòng là chi tiết bên trong.

### G-12 (Thấp): Chưa định nghĩa postback `status=approved` làm gì

**Research nói:** Sản phẩm 4: `status` gồm *"pending, approved, cancelled, refunded, partially_refunded"* theo mẫu Impact [58].

**PRD đang có:** FR-103 mô tả postback hủy và sửa giá trị. FR-106 cho "xác nhận Đã duyệt sớm" trong Cổng Nhà bán và khóa đơn ngay. PRD không nói postback `approved` có tương đương duyệt sớm không, hay chỉ được ghi lại.

**Đề xuất sửa:** thêm vào FR-103 rằng `approved` tương đương xác nhận Đã duyệt sớm (FR-106, FR-108), hoặc chỉ được ghi nhận mà không khóa đơn.

### G-13 (Thấp): Thời hạn khóa đơn tính từ ngày đặt đơn

**Research nói:**
- Sản phẩm 4: *"Thời hạn khóa = thời hạn trả hàng của nhãn hàng + 7 ngày [60]… Chiến dịch lớn ở VN đối soát mất 2–3 tháng [1]."*
- D1 [4]: MasOffer chỉ ghi nhận đơn *"khi khách thanh toán xong và hết thời gian hoàn trả"*.

**PRD đang có:** FR-108 tính *"từ Thời điểm đặt đơn"*. Ở VN, thời hạn trả hàng thường tính từ ngày giao, và đơn COD có thể giao sau vài ngày. Với cách tính này, đơn có thể bị khóa trước khi hết thời hạn trả hàng thật. Khi đó trả hàng muộn phải xử lý bằng Giao dịch bù trừ.

**Đề xuất sửa:** FR-99 hướng dẫn Nhà bán khai "thời hạn trả hàng tính từ ngày đặt", tức đã cộng thời gian giao. Hoặc cho khai thêm "thời gian giao dự kiến" để cộng vào Thời hạn khóa đơn, vẫn giữ trần 90 ngày.

### G-14 (Thấp): R-12 chưa có độ cũ của research mạng trực tiếp

**Research nói:** Bản đồ lỗi thời: *"5/15 claim có ngày xuất bản đã quá hạn kiểm tra lại. Ngoài ra 18 claim có nguồn không ghi ngày… Hạn kiểm tra lại sớm nhất… 2026-12-01."* Các claim đã cũ gồm [106] Lazada (bản 2023), [102] Luật Quảng cáo, [118] TAP, [50] thị phần, [104] NĐ 356. Điều khoản Shopee bản 01/12/2025 [109] chưa đọc được.

**PRD đang có:** R-12 chỉ nêu research kỹ thuật và research domain. Những claim cũ ở trên đang làm căn cứ cho ĐK-14, Điều khoản Sale, Q41 và thứ tự plugin.

**Đề xuất sửa:** thêm vào R-12 số claim cũ của research mạng trực tiếp, các claim [M-106], [M-102], [M-118], [M-50], [M-104], và mốc Refresh 2026-12-01. Thêm vào Q36 việc đọc toàn văn điều khoản Shopee [M-109].

### G-15 (Thấp): Q3 chưa gắn với việc xuất hóa đơn cho Nhà bán và việc đăng ký theo NĐ 248

**Research nói:**
- Sản phẩm 3, mục 5: *"Rà xem có phải đăng ký hay thông báo với Bộ Công Thương không… Không thấy loại riêng cho mạng affiliate [85]."*
- Kết hợp 4: *"MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh [110], nên pháp nhân của mạng phải phù hợp."*
- Sản phẩm 3, mục 10: hóa đơn GTGT cho nhãn hàng.

**PRD đang có:**
- Q3 và ĐK-6 vẫn chỉ dựa trên research D6 cũ và chưa dẫn [M-85].
- FR-111 và ĐK-13 giả định nền tảng xuất được hóa đơn điện tử cho Nhà bán trực tiếp, nhưng không gắn với Q3 (Chủ hệ thống là hộ kinh doanh hay công ty).
- Q36 có gắn MCN với Q3.

**Đề xuất sửa:** cập nhật Q3 cho Trụ cột 5, dẫn [M-85]. Thêm Q3 vào phạm vi bị chặn của Mạng trực tiếp: Chương trình của Nhà bán trực tiếp không mở khi chưa xuất được hóa đơn điện tử.

### G-16 (Thấp): Chặn link sàn đối thủ khi Sale thuộc MCN Shopee mới chỉ là câu hỏi mở

**Research nói:** K4: *"Chặn hiển thị link sàn đối thủ trên cùng kênh khi sale thuộc MCN Shopee."* Kết hợp 5 [110], Điều 3.27.

**PRD đang có:** chỉ có Q39 và một câu trong R-29. Không FR nào có năng lực này. Cờ "Cho Sale lấy link" mặc định tắt nên rủi ro trước mắt thấp.

**Đề xuất sửa:** thêm vào FR-101 hoặc FR-85: khi cờ của Chương trình Shopee bật theo căn cứ MCN, Sale đã lấy link Shopee không thấy Sản phẩm của Chương trình sàn khác, hoặc được cảnh báo, tùy câu trả lời của Q39.

---

## Kiểm tra trích dẫn `[M-n]` (lấy mẫu)

PRD định nghĩa `[M-n]` là số trong phụ lục nguồn của research mạng trực tiếp (PRD dòng 21, 26). Có 40 mẫu được lấy, phủ mọi mục mới.

| # | Chỗ | Trích dẫn | PRD dùng cho | Phụ lục research | Kết quả |
|---|---|---|---|---|---|
| 1 | FR-97 | [M-82] | Điều 25.1.b, sàng lọc hàng | [82] Luật 122 Điều 25 | Khớp |
| 2 | FR-99 | [M-70][M-74] | cookie mặc định 30, trần 90 | [70] Awin 30 ngày; [74] Everflow 90 ngày | Khớp |
| 3 | FR-100 | [M-102] | Điều 15a, người chuyển tải | [102] Luật 75/2025 Điều 15a | Khớp |
| 4 | FR-100 | [M-83] | Điều 26 | [83] Luật 122 Điều 26 | Khớp |
| 5 | FR-102 | [M-53][M-56] | cookie do máy chủ đặt, ITP | [53] WebKit ITP; [56] Awin S2S | Khớp số; xem G-02 |
| 6 | FR-102 | [M-72] | last click | [72] Awin last contact | Khớp |
| 7 | FR-102 | [M-57] | `channel` | [57] Awin channel parameter | Khớp |
| 8 | FR-103 | [M-56][M-58] | bộ trường postback | [56] Awin; [58] Impact sửa action | Khớp |
| 9 | FR-103 | [M-64][M-68] | token bắt buộc | [64] TUNE token; [68] Admitad postback_key | Khớp |
| 10 | FR-103 | [M-65] | IP allowlist mặc định tắt | [65] Everflow | Khớp |
| 11 | FR-104 | [M-50][M-51] | thứ tự plugin | [50] AfterShip; [51] WMTips | Khớp |
| 12 | FR-104 | [M-44][M-46] | Nhanh.vn, KiotViet | [44] Nhanh.vn webhook; [46] KiotViet | Khớp |
| 13 | FR-104 | [M-23][M-30] | xác minh chữ ký webhook | [23] Haravan HMAC; [30] Sapo không thấy HMAC | Khớp |
| 14 | FR-105 | [M-53] | Safari "tối đa 7 ngày" | [53] 7 ngày / 24 giờ khi URL có click ID | **Khớp số, nói khác nguồn** (G-03) |
| 15 | FR-108 | [M-59][M-60] | trả hàng + 7, trần 90 | [59] Impact 90 ngày; [60] Awin AVP | Khớp |
| 16 | FR-108 | [M-58] | Giao dịch bù trừ | [58] Impact make-good | Khớp |
| 17 | FR-109 | [M-11] | "không phải ví" | [11] Awin hóa đơn mỗi lần nạp | Khớp số; nguồn chỉ là tiền lệ hóa đơn, không phải căn cứ pháp lý "không phải ví" |
| 18 | FR-110 | [M-12] | trả sau theo tháng | [12] Impact Net 30 | Khớp |
| 19 | FR-111 | [M-11] | bảng kê, hóa đơn lần nạp | [11] Awin | Khớp |
| 20 | FR-113 | [M-16] | chỉ chi khi đã nhận tiền | [16] Admitad Awaiting advertiser payment | **Khớp số; research khuyên không theo mẫu này** (G-01) |
| 21 | FR-113, §9.2 | [M-17] | ứng trước | [17] Admitad ứng trước | Khớp |
| 22 | FR-115 | [M-85] | mốc 24 giờ | [85] NĐ 248, thời hạn 24 giờ | Khớp |
| 23 | FR-94 | [M-9][M-11][M-12][M-14] | biểu phí 3% GMV / 20% hoa hồng | Awin, Awin Help, Impact, Refersion | Khớp |
| 24 | FR-94 | [M-1][M-5] | ngưỡng Sale 200.000đ | [1] AccessTrade; [5] blog MasOffer | Khớp |
| 25 | FR-96 | [M-90][M-91] | thu nhập kinh doanh, TNCN 5% | CV 7403 (LSVN, LuatVietnam) | Khớp |
| 26 | FR-96 | [M-20] | 10% từ 5 triệu chỉ cho tiền công | [20] MISA, NĐ 253 Điều 50.2 | Khớp |
| 27 | FR-96 | [M-93][M-94] | mẫu 5% GTGT + 5% TNCN | [93] Báo Pháp luật; [94] Thuế & Hải quan | Khớp |
| 28 | FR-96 | [M-92] | 1 tỷ đồng/năm, chuyển khoản | [92] CV 7403 hóa đơn, bảng kê | Khớp |
| 29 | FR-116 | [M-75][M-76] | CTC, đơn trễ, CVR, proxy | [75][76] Everflow | Khớp |
| 30 | §7 | [M-86][M-87][M-88] | NĐ 52, thu hộ chi hộ, 50 tỷ | [86][87][88] | Khớp |
| 31 | §7 | [M-81][M-82] | nền tảng gồm loại kinh doanh trực tiếp | [81] Điều 3; [82] Điều 25 | Khớp |
| 32 | §7 | [M-104] | tài khoản ngân hàng là dữ liệu nhạy cảm | [104] NĐ 356 | Khớp |
| 33 | §7 | [M-106][M-110][M-118] | link sàn cho Sale | Lazada, Shopee MCN, TikTok TAP | Khớp |
| 34 | NFR-17 | [M-23] | hạn 5 giây | [23] Haravan 5 giây | Khớp |
| 35 | R-30 | [M-39][M-23] | Shopify bỏ script; Haravan xóa đăng ký | [39]; [23] | Khớp |
| 36 | Q29 | [M-94][M-97][M-98] | khấu trừ thay | [94]; [97] NĐ 68; [98] Hà Tĩnh | Khớp |
| 37 | Q30 | [M-89] | 75/VBHN-NHNN | [89] văn bản hợp nhất NĐ 52 | Khớp |
| 38 | Q33 | [M-25][M-32][M-24][M-31] | ScriptTag, `landing_site` | Haravan, Sapo | Khớp |
| 39 | §K.3 | [M-54] | không dùng tên gclid, fbclid | [54] Stape Safari 26 | Khớp |
| 40 | §K.6 | [M-6][M-7][M-13][M-15] | Involve Asia, Tapfiliate, Everflow | [6][7][13][15] | Khớp |

**Kết luận:** 40/40 trích dẫn đúng số nguồn. Mẫu 14 nói khác nguồn. Mẫu 17 và 20 dùng nguồn ở mức mạnh hơn hoặc theo hướng research không khuyên.

## Kiểm tra thông số mặc định của Sản phẩm 4

| Thông số | Research (Sản phẩm 4) | PRD và addendum | Kết quả |
|---|---|---|---|
| Cookie window | 30 ngày, cấu hình theo chiến dịch, trần 90 | FR-99, FR-102: mặc định 30, trần 90, không lưu được trên 90; Q38 xem lại | Khớp |
| Attribution giữa Sale | last click, chỉ post-click | FR-102: last click theo `click_id` trong postback | Khớp (post-click là ngầm định) |
| Khử trùng lặp giữa mạng | `channel` theo mẫu `ch`; mạng khác thì ghi nhận, không trả | FR-102, FR-112 | Khớp; `channel` bắt buộc hay không đang mâu thuẫn (G-10) |
| Cookie `source` | lưu nguồn last click vào cookie first-party | §K.3 | Khớp |
| Thiếu thông tin nguồn | Awin nhận về mình; cho nhãn hàng chọn trong hợp đồng | FR-102 `[ASSUMPTION]`, Q42 | Khớp |
| Lưu `click_id`, bước 1 | cookie do máy chủ đặt qua header, HttpOnly, Secure; không dùng JS, không dùng CNAME | FR-102, §K.3 | Khớp về nguyên tắc; **áp chung cho nền tảng SaaS là sai** (G-02) |
| Lưu `click_id`, bước 2 | `note_attributes`, `meta_data`, `attributes` | §K.3 | Khớp |
| Lưu `click_id`, bước 3 | dự phòng `landing_site` / `landing_site_ref` (chưa kiểm chứng) | §K.3, Q33 | Khớp |
| Lưu `click_id`, bước 4 | tên tham số riêng | FR-102, §K.3 | Khớp |
| Giới hạn ITP | 7 ngày, hoặc 24 giờ khi URL có click ID | FR-105: "tối đa 7 ngày" | **Lệch** (G-03) |
| Trường postback | brand_id, campaign_id, click_id, order_id (≤50), amount, currency, commission_group, voucher_code, channel, items, status (5 giá trị), event_time, sent_at, test, signature | FR-103 có bộ tối thiểu; §K.1 có đủ | Khớp; chi tiết ở G-11, G-12 |
| Xác thực | token bắt buộc; HMAC-SHA256 khuyến nghị kèm `sent_at`; IP allowlist tùy chọn, mặc định tắt; API lô bằng API key hoặc Basic Auth; xác minh HMAC webhook; Sapo đối chiếu qua API; phản hồi dưới 5 giây | FR-86, FR-103, FR-104, NFR-17 (lệch tối đa 15 phút), §K.2 | Khớp |
| Thời hạn khóa đơn | thời hạn trả hàng + 7, trần 90; tự duyệt khi hết hạn, nhãn hàng bật hoặc tắt; trước khóa sửa giá trị, sau khóa bù trừ | FR-99, FR-108 | Khớp; mốc tính từ ngày đặt đơn (G-13) |
| Biểu phí | 3% GMV hoặc 20% hoa hồng, chọn một cơ sở mỗi hợp đồng; thuê bao 0đ, gói tăng trưởng có thuê bao; setup 0đ, tích hợp riêng tính giờ; phí Sale 0đ; ngưỡng 200.000đ; 1–2 kỳ chi mỗi tháng | FR-94 (biểu khởi điểm), §K.6 (đủ cả setup và gói tăng trưởng); kỳ chi dùng chung Kỳ chi trả tháng (FR-28) | Khớp; FR-94 không ghi setup 0đ nhưng §K.6 có |

## Đã đối chiếu và khớp (không phải lỗ hổng)

- **K1** → FR-89, FR-96, §7, ĐK-5, ĐK-13, R-19. Còn G-05, G-07.
- **K2** → FR-109 đến FR-111, §7, ĐK-12, R-26, §9.2 (phương án đơn vị trung gian thanh toán). Còn G-01, G-06.
- **K3** → đã chốt chưa làm (R-25, Q32). Màn hình đồng ý riêng cho dữ liệu Sale có ở FR-100 và §7.
- **K4** → FR-85, FR-101, ĐK-14, R-29, Q36, Q39, "kênh trả thẳng cho Sale". Còn G-16.
- **K5** → FR-104, §9.1, §K.5, Q37.
- **K6** → FR-86, FR-103, NFR-17, §K.1, §K.2. Còn G-10, G-11, G-12.
- **K7** → FR-102, FR-105, §K.3. Còn G-02, G-03.
- **K8** → FR-94, FR-95, §K.6.
- **K9** → FR-113 (*Chờ nhãn hàng thanh toán*), §9.2 (ứng trước).
- **K10** → FR-99, FR-108.
- **K11** → FR-116, FR-70 (bỏ phần eKYC theo quyết định). Còn G-08, G-09.
- **K12** → FR-97, FR-100, FR-115, §7.
- **K13** → ĐK-12, ĐK-13, ĐK-14. Đã chốt bỏ eKYC. Hồ sơ đánh giá tác động thiếu R (G-04).
- **Câu hỏi còn mở 1–15 của research** đều có trong PRD: 1 → Q29; 2 → Q30; 3 → Q31; 4 → Q32; 5, 6, 7, 9 → Q33; 8 → Q34; 10 → Q35; 11, 12, 13 → Q36; 14 → Q37; 15 → Q38.
- **Sản phẩm 3, checklist pháp lý:** mục 1 đã chốt; mục 2, 3, 4 → FR-97, FR-115; mục 6, 7, 8 → FR-96, Q29; mục 9 → ĐK-12; mục 10 → Q31; mục 11 → Q41 (G-04); mục 12 → FR-100, FR-115; mục 13 → ĐK-14. Mục 5 xem G-15.
