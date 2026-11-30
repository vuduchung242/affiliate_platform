---
title: Review phản biện — phần Mạng affiliate trực tiếp, Chính sách phí, Chính sách thuế
target: prd.md, addendum.md (bản cập nhật 2026-11-26)
date: 2026-11-26
reviewer: adversarial
---

# Review phản biện: phần mới ngày 2026-11-26

**Phạm vi:** §5.19 (FR-97 đến FR-115), FR-94, FR-95, FR-96, FR-89, FR-116, NFR-16 đến NFR-18, phần thêm vào §3, §4.2 và §4.4, §9.3 ĐK-12 đến ĐK-15, R-25 đến R-31, addendum §K. Review cũng xét chỗ phần mới chạm vào FR-24 đến FR-30, FR-90, FR-31 đến FR-37, FR-80 đến FR-92 và §5.17.

**Không tính là lỗi:** các lựa chọn có chủ ý của anh: chưa làm eKYC Sale; có Tài khoản trả trước sau công tắc, Hợp đồng đối soát làm dự phòng; cờ "Cho Sale lấy link" mặc định tắt; thuế mặc định không khấu trừ; không cắt MVP. Hệ quả của các lựa chọn đó mà PRD chưa xử lý thì vẫn tính là lỗi.

**Kết luận:** phần mới viết kỹ ở luồng chính, nhưng còn lỗ trong xác thực đơn, trong cách tính tiền khi đơn đi lệch luồng chính, và trong phần tách quyền. Mã nhúng cho phép làm giả đơn mà PRD không chặn. Trạng thái mặc định của Tài khoản trả trước mâu thuẫn ngay trong PRD. Nhiều trạng thái của đơn, Chiến dịch và Hồ sơ Sale chưa có đường chuyển.

| Mức | Số mục |
|---|---|
| Nghiêm trọng (critical) | 2 |
| Cao (high) | 13 |
| Trung bình (medium) | 19 |
| Thấp (low) | 8 |
| **Tổng** | **42** |

---

## NGHIÊM TRỌNG

### C-1. Mã nhúng JavaScript không giữ được token bí mật, nên ai cũng làm giả được đơn

- **Vị trí:** FR-86, FR-103, FR-105; addendum §K.2, §K.3.
- **Trích:**
  - FR-86: "Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc".
  - FR-105: "Mã nhúng đọc `click_id` từ URL, lưu lại, và gửi đơn từ trang cảm ơn kèm mã đơn, Giá trị thuần và `click_id`."
- **Vấn đề:**
  - Mã nhúng chạy trên trình duyệt của người mua. Token nằm trong mã nhúng thì ai mở mã nguồn trang cũng thấy, nên token không còn bí mật. Vì vậy, yêu cầu "token bắt buộc" không đạt được với loại Bộ kết nối này.
  - Một Sale có thể tự bấm Link sale của mình để lấy `click_id`, rồi gọi thẳng điểm nhận đơn với mã đơn bịa. Mã nhúng không gửi được thay đổi trạng thái (FR-105), và tự duyệt bật mặc định (FR-99). Nhà bán không tự rà thì đơn giả tự khóa sau Thời hạn khóa đơn, tiền bị trừ khỏi Số dư trả trước, và Sale được chi tiền thật.
  - Chống trùng theo mã đơn không cứu được, vì kẻ gian tự đặt mã đơn mới.
  - R-28 và §K.7 chỉ nói tới "postback giả mạo" từ máy chủ, không nói tới đơn giả từ trình duyệt.
- **Sửa:**
  - Thêm một hệ quả cho FR-105: đơn từ Mã nhúng không bao giờ tự duyệt. Đơn chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán, hoặc khi Nhà bán tải file đối chiếu khớp mã đơn (FR-106).
  - Hoặc: đơn từ Mã nhúng mang nhãn "chưa xác thực" và không sinh Bút toán khả dụng cho tới khi Nhà bán xác nhận.
  - Ghi rõ ở FR-86 rằng Mã nhúng là ngoại lệ của quy tắc "token bắt buộc", và nêu biện pháp thay thế: token công khai chỉ dùng để định danh, giới hạn tần suất theo `click_id` và IP, mỗi `click_id` chỉ tạo tối đa một đơn.
  - Thêm "đơn giả từ trình duyệt" vào R-28 và §K.7.

### C-2. Trạng thái mặc định của công tắc Tài khoản trả trước mâu thuẫn trong PRD

- **Vị trí:** §7 mục "Tài khoản trả trước"; §9.3 ĐK-12; R-26; FR-109; FR-91; addendum §G (dòng "Thu tiền Nhà bán"); UJ-9.
- **Trích:**
  - §7: "Tài khoản trả trước có công tắc riêng, chỉ bật khi có ý kiến pháp lý bằng văn bản (§9.3 ĐK-12, R-26). Chưa có ý kiến, hoặc ý kiến bất lợi, thì Nhà bán trực tiếp chỉ dùng Hợp đồng đối soát."
  - FR-109: "Công tắc Tài khoản trả trước (FR-91) tắt được riêng hình thức này, ví dụ khi ý kiến pháp lý về NĐ 52/2024 bất lợi".
  - Addendum §G: "Tài khoản trả trước có công tắc riêng, tắt nếu ý kiến pháp lý về NĐ 52/2024 bất lợi".
  - UJ-9 cho chị Mai nạp 5.000.000đ, nhưng "Phụ thuộc" chỉ ghi FR-104 và ĐK-15, không ghi ĐK-12.
- **Vấn đề:**
  - §7, ĐK-12 và R-26 hiểu là **tắt cho tới khi có ý kiến pháp lý**. FR-109, addendum §G và .memlog hiểu là **bật, rồi tắt khi ý kiến pháp lý bất lợi**. Hai cách hiểu cho hai trạng thái khác nhau lúc ra mắt.
  - Với cách hiểu thứ hai, nền tảng sẽ giữ tiền của bên thứ ba ngay từ ngày đầu mà chưa có ý kiến pháp lý. Đây chính là rủi ro cần giấy phép NHNN với vốn 50 tỷ đồng mà R-26 xếp mức Cao.
  - Architect không biết phải làm công tắc mặc định bật hay tắt. Người viết epic không biết UJ-9 có chạy được ngày ra mắt hay không.
- **Sửa:** hỏi lại anh và chốt một câu dùng chung cho cả năm chỗ. Nếu anh chọn "bật, tắt khi bất lợi", thì sửa §7, ĐK-12 và R-26, và ghi rõ rủi ro anh chấp nhận. Nếu chọn "tắt tới khi có ý kiến", thì sửa FR-109, addendum §G, và thêm ĐK-12 vào phần Phụ thuộc của UJ-9.

---

## CAO

### H-1. Chuyển sang Hợp đồng đối soát chưa chắc gỡ được rủi ro "thu hộ, chi hộ"; PRD chọn đúng mẫu mà research cảnh báo

- **Vị trí:** §7; R-26; FR-113; FR-25; addendum §K.9; addendum §G (dòng "Chi Hoa hồng sale").
- **Trích:**
  - Addendum §K.9: "Research khuyên đi theo mẫu Awin, vì mẫu Admitad gần với định nghĩa thu hộ, chi hộ hơn".
  - Addendum §G chọn "(b) chi khi đã nhận tiền của Nhà bán, có trạng thái *Chờ nhãn hàng thanh toán*" và dẫn [M-16], tức mẫu Admitad.
  - §7: "nền tảng chi Hoa hồng sale bằng tiền của mình theo hợp đồng riêng với Sale, với điều kiện Nhà bán đã thanh toán."
- **Vấn đề:**
  - Chi tiền cho Sale theo từng đơn và chỉ sau khi Nhà bán trả tiền cho đúng đơn đó làm dòng tiền trông giống chi hộ, dù tiền tới bằng trả trước hay trả sau. R-26 cho rằng ý kiến bất lợi thì chuyển sang Hợp đồng đối soát là xong. Nhưng nếu cơ quan quản lý coi việc **thu của Nhà bán để chi cho Sale** là chi hộ, thì hình thức trả sau cũng bị như vậy.
  - Kế hoạch dự phòng giả định rủi ro chỉ nằm ở việc trả trước.
  - "Hợp đồng riêng với Sale" thực tế chỉ là việc Sale bấm đồng ý Điều khoản Sale (FR-100). PRD chưa nói hình thức đó có đủ làm "hợp đồng riêng" như lập luận ở §7 cần hay không. Addendum §K.6 ghi AccessTrade dùng hợp đồng điện tử, có CCCD và MST.
- **Sửa:**
  - Thêm vào §13 Q30 một câu hỏi cho luật sư: mô hình *Chờ nhãn hàng thanh toán* có làm cả hai hình thức thu tiền bị coi là chi hộ không.
  - R-26 thêm phương án khi ý kiến bất lợi cho cả hai hình thức. Ví dụ: chi Hoa hồng sale khi đơn khóa, không chờ Nhà bán trả, và Chủ hệ thống chịu rủi ro tín dụng. Hoặc dùng phương án (d), thu qua đơn vị trung gian thanh toán có phép.
  - Ghi rõ hình thức pháp lý của "hợp đồng riêng với Sale" ở FR-100.

### H-2. Thành viên tự đăng ký làm Sale rồi mua qua Link sale của chính mình để lấy 100% thay vì 70%; PRD không có cách phát hiện

- **Vị trí:** FR-100, FR-95 (ví dụ 1 và 2), FR-116, R-28, addendum §K.7.
- **Trích:**
  - FR-100: "Hồ sơ Sale được duyệt tự động khi không có dấu hiệu chống gian lận".
  - FR-95, ví dụ 1 và 2: có Sale thì "Sale nhận 50.000đ"; Thành viên tự mua thì "Hoàn tiền đơn 35.000đ".
  - Addendum §K.7: "Có thể thêm tín hiệu tự mua khi Nhà bán gửi mã băm số điện thoại người mua trong postback (suy luận, chưa có trong PRD)".
- **Vấn đề:**
  - Sale và Thành viên dùng chung tài khoản. Hồ sơ Sale được duyệt tự động, và Phí phía Sale mặc định 0đ. Vì vậy, mọi Thành viên đều có lý do đăng ký làm Sale rồi mua qua Link sale của mình. Phần Chủ hệ thống giữ lại trên mỗi đơn giảm từ 25.000đ xuống 10.000đ, theo đúng ví dụ của PRD.
  - Điều khoản Sale có cấm "tự mua để lấy hoa hồng", nhưng không quy tắc nào ở FR-116 bắt được việc tự mua khi đơn không bị hủy. R-28 chỉ liệt kê "tự mua rồi hủy".
  - Điểm nhận click có thể biết người bấm đang đăng nhập đúng tài khoản Sale đó, nhưng PRD không yêu cầu kiểm tra.
- **Sửa:**
  - Thêm một quy tắc vào FR-116: lượt click qua Link sale từ phiên đăng nhập, thiết bị hoặc dấu vết của chính Sale thì không tính Hoa hồng sale. Đơn đó được quy như Sub_id loại Thành viên và chia theo Chính sách hoàn tiền.
  - Thêm trường tùy chọn "mã băm số điện thoại người mua" vào §K.1, và quy tắc so với số điện thoại của Sale.
  - Ghi vào R-28 rằng tự mua mà không hủy là kiểu gian lận làm giảm biên lợi nhuận.

### H-3. Tắt tự duyệt thì đơn không bao giờ khóa, nên trần 90 ngày không còn tác dụng

- **Vị trí:** FR-108, FR-99, §3 "Thời hạn khóa đơn", R-31, FR-109 (hoàn số dư).
- **Trích:**
  - FR-108: "cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn 'quá hạn duyệt' … Quá 14 ngày sau hạn … thì Chiến dịch chuyển sang *Nền tảng tạm dừng*."
  - §3: "Thời hạn khóa đơn — số ngày từ Thời điểm đặt đơn tới khi một Đơn ghi nhận của Mạng trực tiếp bị khóa … trần 90 ngày."
  - R-31 dùng "Thời hạn khóa đơn có trần 90 ngày" làm biện pháp giảm thiểu.
- **Vấn đề:**
  - Với cờ tự duyệt tắt, đơn không khóa ở mốc 90 ngày. Nhà bán vẫn hủy được đơn bất cứ lúc nào, vì "trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn".
  - Tạm dừng Chiến dịch chỉ chặn đơn mới; đơn cũ vẫn treo mãi. Sale không bao giờ được chi.
  - Hoàn Số dư trả trước "chỉ cho đề xuất sau khi đơn cuối cùng đã khóa", nên việc hoàn số dư cũng bị chặn vô thời hạn.
  - Chủ Nhà bán tự tạo Chiến dịch (FR-99), nên Nhà bán tự quyết tắt tự duyệt mà không cần nền tảng đồng ý.
- **Sửa:** chọn một trong hai cách:
  - Thời hạn khóa đơn luôn là mốc khóa cứng. Hết hạn mà Nhà bán chưa xử lý thì đơn tự sang Đã duyệt; cờ tự duyệt chỉ đổi việc Nhà bán được nhắc trước bao nhiêu ngày.
  - Hoặc: việc tắt tự duyệt cần Quản lý Nhà bán trực tiếp duyệt. Đơn quá hạn duyệt N ngày thì tự khóa.
  - Sửa định nghĩa ở §3 cho khớp với cách đã chọn.

### H-4. Link sàn cho Sale không có công thức tính tiền và không có luồng ghi đơn

- **Vị trí:** FR-85 (cờ "Cho Sale lấy link"), FR-101, FR-95, FR-112, FR-21, FR-94 (phạm vi), §3 "Hoa hồng gốc", "Điểm nhận click", R-29.
- **Trích:**
  - FR-85: "Owner phải khai quy tắc phí phía Sale cho Chương trình trước khi bật".
  - FR-94, phạm vi: "mặc định → Lĩnh vực → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm → Hạng sale hoặc từng Sale".
  - FR-21: "Với Mạng trực tiếp, … Đơn có Sub_id loại Sale được quy cho Sale".
  - FR-101: Sale "xem danh sách Sản phẩm của các Chiến dịch *Đang chạy*".
- **Vấn đề:**
  - Hoa hồng gốc và Hoa hồng sale chỉ được định nghĩa cho đơn của Mạng trực tiếp (FR-95, FR-112). Với đơn Shopee có Sub_id loại Sale, PRD không nói Sale nhận Hoa hồng thực tế trừ Phí phía Sale, hay nhận theo một Tỉ lệ chia riêng.
  - FR-21 và FR-112 chỉ quy Sub_id loại Sale cho đơn của Mạng trực tiếp. Đơn sàn mang Sub_id loại Sale không có chỗ đi, và nhiều khả năng rơi vào Đơn chưa quy được.
  - Phạm vi của Chính sách phí không có cấp Chương trình, nên không khai được "quy tắc phí phía Sale cho Chương trình" mà FR-85 bắt buộc.
  - Chương trình sàn không có Chiến dịch, nên Cổng Sale không liệt kê được Sản phẩm sàn theo FR-101.
  - Glossary ghi "mọi Link sale … đi qua" Điểm nhận click, còn FR-102 chỉ nói tới link "tới Nhà bán trực tiếp". Vì vậy chưa rõ lượt click sàn có `click_id`, có quy tắc CTC hay không.
  - R-29 nói "tắt được ngay", nhưng PRD không nói Link sale sàn đã phát và Hoa hồng sale đang chờ sẽ ra sao khi tắt cờ.
- **Sửa:** thêm một FR riêng, hoặc một mục trong FR-112, cho đơn sàn có Sub_id loại Sale. FR đó cần nêu:
  - công thức: Hoa hồng sale = Hoa hồng thực tế − Phí phía Sale;
  - Điều kiện khả dụng theo FR-23 và FR-25 (Kỳ đối soát của sàn);
  - thêm cấp "Chương trình" vào phạm vi của Chính sách phí;
  - nguồn danh sách Sản phẩm sàn cho Cổng Sale;
  - có đi qua Điểm nhận click hay không;
  - hệ quả khi tắt cờ.

### H-5. Hoa hồng theo Ngành hàng cần dòng đơn, nhưng `items` là tùy chọn và chính Nhà bán tự khai nhóm hoa hồng

- **Vị trí:** FR-99, FR-103, FR-21, addendum §K.1.
- **Trích:**
  - FR-99: "quy tắc hoa hồng … ví dụ % Giá trị thuần theo Ngành hàng".
  - Addendum §K.1: "`items` | dòng đơn: mã Sản phẩm, số lượng, giá trị, mã dòng | tùy chọn"; "`commission_group` | nhóm hoa hồng, ví dụ theo Ngành hàng | tùy chọn".
  - FR-103: "Khóa là (Nhà bán, mã đơn của Nhà bán, mã dòng)".
- **Vấn đề:**
  - Không có `items` thì không tính được hoa hồng theo Ngành hàng hay theo Sản phẩm (FR-99). Cũng không áp được Chính sách phí ở cấp Ngành hàng hoặc Sản phẩm (FR-94), không tính được Tỉ lệ chia theo Sản phẩm (FR-31), và không có mã dòng cho khóa chống trùng.
  - `commission_group` do Nhà bán tự khai, nên Nhà bán gắn nhóm hoa hồng thấp là trả ít hơn.
  - Đơn chỉ có `amount` thì dùng quy tắc nào: quy tắc của cả website, hay quy tắc thấp nhất?
- **Sửa:**
  - `items` bắt buộc khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm. Postback thiếu `items` thì bị từ chối.
  - Khi không có dòng đơn, khóa chống trùng là (Nhà bán, mã đơn) và mã dòng mặc định là "0".
  - Nền tảng tự ánh xạ mã Sản phẩm sang Ngành hàng từ datafeed (FR-114), không tin `commission_group`.
  - Kiểm tra tích hợp (FR-107) thêm một bước kiểm `items`.

### H-6. Thiếu hẳn rủi ro và biện pháp cho gian lận phía Nhà bán

- **Vị trí:** §10 (R-25 đến R-31), FR-116, FR-102, FR-103, FR-106, FR-115 (Điều khoản Nhà bán), addendum §K.1, §K.7.
- **Trích:**
  - FR-102: "`channel` là một mạng khác thì đơn được ghi nhận, nhưng không tính Hoa hồng gốc và Phí trên đơn."
  - FR-115: "không khai sai trạng thái đơn để né hoa hồng; khai đúng trường `channel`."
- **Vấn đề:**
  - Mọi dữ kiện quyết định tiền đều do Nhà bán tự khai: `channel`, `event_time` (Thời điểm đặt đơn quyết định cookie window), `commission_group`, `amount`, việc có gửi postback hay không, việc hủy với lý do "trả hàng", và việc gỡ plugin.
  - FR-116 chỉ có quy tắc cho Sale. Phía Nhà bán chỉ có cảnh báo tỉ lệ hủy (FR-106) và cảnh báo có click mà không có postback trong 7 ngày (FR-104).
  - R-28 chỉ nói tới gian lận của Sale. Không có rủi ro nào cho việc Nhà bán khai thiếu (advertiser shaving), dù đây là tranh chấp phổ biến nhất của các mạng affiliate.
- **Sửa:**
  - Thêm R-32 "Nhà bán khai thiếu hoặc khai sai đơn".
  - Thêm vào FR-116 các quy tắc phía Nhà bán:
    - tỉ lệ `channel` là mạng khác vượt ngưỡng;
    - `event_time` lệch xa thời điểm nhận postback;
    - tỉ lệ đơn trên click thấp bất thường so với Nhà bán cùng Ngành hàng;
    - tỉ lệ hủy với lý do "trả hàng" cao hơn mức chung của Ngành hàng.
  - Lấy Thời điểm đặt đơn bằng giá trị nhỏ hơn giữa `event_time` và thời điểm nhận postback đầu tiên. Gán quyền rà các cảnh báo này cho Quản lý Nhà bán trực tiếp.

### H-7. Ứng dụng Haravan trong đợt 1 có thể không đáp ứng được FR-102, nhưng UJ-9 lại xây trên Haravan

- **Vị trí:** FR-102, FR-104, UJ-9, §9.3 ĐK-15, §13 Q33, addendum §K.3.
- **Trích:**
  - FR-102: "Bộ kết nối của Nhà bán lưu `click_id` bằng cookie first-party trên tên miền của Nhà bán, do máy chủ đặt (HttpOnly, Secure)".
  - Addendum §K.3, dòng Haravan: "cách đặt cookie phía máy chủ chưa rõ … dự phòng: tách từ `landing_site` … (chưa kiểm chứng giữ được qua nhiều phiên)".
- **Vấn đề:**
  - Haravan, Sapo và Shopify là nền tảng thuê bao (SaaS), nên ứng dụng bên thứ ba thường không đặt được cookie qua header HTTP. Vậy hệ quả của FR-102 có thể không đạt được với ba trên bốn plugin, kể cả Haravan ở đợt 1.
  - UJ-9, luồng chính của Trụ cột 5, lại dùng Haravan và ghi "Mọi bước đều đạt".
  - ĐK-15 chỉ kiểm trên cửa hàng thử. Kiểm tra tích hợp (FR-107) chạy click thử rồi đặt đơn ngay trong một phiên, nên không phát hiện được việc mất `click_id` khi người mua quay lại sau vài ngày.
- **Sửa:**
  - Viết lại FR-102 theo kết quả cần đạt: giữ được `click_id` trong cookie window với tỉ lệ X%, kèm cách đo. Không ép cách làm.
  - Thêm vào FR-107 một bước "đơn ở phiên sau", hoặc chỉ số theo dõi tỉ lệ đơn có `click_id` trên mỗi Nhà bán.
  - Đưa spike Q33 thành điều kiện trước khi chốt plugin đợt 1. Nếu spike thất bại, sửa UJ-9 cho khớp.

### H-8. Sao kê nạp tiền là gốc tin cậy, nhưng không ai được giao quyền nhập và việc khớp tự động không cần người thứ hai

- **Vị trí:** FR-109, FR-111, FR-25 (mục Mạng trực tiếp), NFR-4 (đối chiếu hằng ngày), ma trận Quyền bổ sung ở §4.2.
- **Trích:**
  - FR-109: "Hệ thống khớp tự động khoản nạp theo Mã nạp khi nhập sao kê của tài khoản nhận tiền nạp."
  - FR-25: "Hệ thống tự đánh dấu; Kế toán không phải đánh dấu tay trong Kỳ đối soát."
  - NFR-4: "Số dư trả trước … khớp với: khoản nạp đã khớp − Phí nạp tiền − số đã trừ …".
- **Vấn đề:**
  - Với kênh affiliate, đánh dấu "đã nhận tiền" cần Kế toán nhập và Owner xác nhận (FR-23). Với Mạng trực tiếp, bước đó được thay bằng việc tự khớp từ một file sao kê, và ma trận không có dòng "nhập sao kê tài khoản nhận tiền nạp".
  - Một người giữ vai trò Kế toán công nợ, cũng có thể đồng thời là Kế toán theo §4.2, nhập một sao kê bị sửa là tạo được khoản nạp giả. Đơn khi đó thành "đã nhận tiền", và Hoa hồng sale thành khả dụng.
  - Đối chiếu ở NFR-4 so Số dư trả trước với "khoản nạp đã khớp", tức so với chính dữ liệu đã nhập. Nó không so với số dư thật trên ngân hàng.
- **Sửa:**
  - Thêm Quyền "nhập sao kê tài khoản nhận tiền nạp" vào ma trận.
  - Mỗi file sao kê ở trạng thái Chờ duyệt, và một tài khoản khác duyệt, như file đối soát ở FR-86.
  - NFR-4 thêm một phép đối chiếu: tổng khoản nạp đã khớp trong kỳ phải bằng tổng phát sinh có trên sao kê của tài khoản đó, theo số dư đầu và cuối kỳ.

### H-9. Dời ngưỡng chi trả và Phí chuyển khoản vào Chính sách phí làm lỏng việc tách quyền

- **Vị trí:** §4.2 (chế độ đội nhỏ; định nghĩa "Thay đổi cấu hình tài chính"), FR-94, FR-28, FR-29.
- **Trích:**
  - §4.2: "Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính."
  - §4.2: "Quy tắc thuế, ngưỡng chi trả và Phí chuyển khoản nay nằm trong Chính sách thuế và Chính sách phí, nên đi qua phê duyệt Chính sách".
  - Chế độ đội nhỏ: "Chế độ đội nhỏ không áp dụng cho Chính sách thuế".
- **Vấn đề:**
  - Trước đây, ngưỡng chi trả là thay đổi cấu hình tài chính: Kế toán đề xuất, một Owner khác duyệt, và chế độ đội nhỏ không áp.
  - Nay ngưỡng chi trả nằm trong Chính sách phí, nên chế độ đội nhỏ áp được, vì nó chỉ loại trừ Chính sách thuế. Một Owner duy nhất tự duyệt được việc đổi ngưỡng chi trả, đặt Phí chuyển khoản thu của Thành viên, và đặt Phí của Nhà bán.
  - Quyền soạn cũng chuyển từ Kế toán sang Quản lý chính sách, là vai trò không có Quyền tài chính.
  - Đây là bước lùi về kiểm soát, xảy ra như tác dụng phụ của việc gom cấu hình, không phải quyết định có chủ ý.
- **Sửa:** chế độ đội nhỏ không áp cho Chính sách phí, giống Chính sách thuế. Hoặc tách các quy tắc ngưỡng chi trả và Phí chuyển khoản ra để chúng vẫn đi luồng thay đổi cấu hình tài chính. Ghi lại quyết định ở §4.2.

### H-10. Không thu CCCD hay MST của Sale cá nhân, nên bảng kê, ngưỡng cộng dồn năm và cảnh báo 1 tỷ đồng không chạy đúng

- **Vị trí:** FR-100, FR-96, FR-89, FR-74, FR-70; addendum §K.6.
- **Trích:**
  - FR-100: "Hộ kinh doanh và doanh nghiệp khai thêm tên và mã số thuế". Sale cá nhân không khai MST hay CCCD.
  - FR-96: "Với cơ sở cộng dồn năm, ngưỡng so với tổng đã chi cho người nhận đó trong năm dương lịch"; "Một Sale có tổng được chi trong năm vượt 1 tỷ đồng thì … cảnh báo".
  - Addendum §K.6: AccessTrade "cần CCCD, MST và hợp đồng điện tử".
- **Vấn đề:**
  - Đây là hệ quả của việc chưa làm eKYC mà PRD chưa xử lý. "Người nhận" không được định danh, nên một người có nhiều tài khoản, mỗi tài khoản dùng một số điện thoại và một tài khoản ngân hàng khác, sẽ né được cả ngưỡng cộng dồn năm lẫn cảnh báo 1 tỷ đồng. FR-70 chỉ bắt trùng số điện thoại và Tài khoản nhận tiền.
  - Khi bật mẫu khấu trừ thay 5% + 5%, nền tảng phải kê khai theo MST hoặc CCCD của từng người, nhưng không có dữ liệu đó.
  - Loại người nhận do Sale tự khai. Một Sale cá nhân tự khai là doanh nghiệp thì không bị khấu trừ (FR-96), và PRD không kiểm tra MST.
- **Sửa:**
  - Hồ sơ Sale có trường MST hoặc CCCD. Trường này bắt buộc trước Yêu cầu chi trả đầu tiên của Sale, hoặc khi tổng đã chi trong năm vượt một ngưỡng. Việc này không phải eKYC.
  - Gộp ngưỡng năm theo MST hoặc CCCD, không theo Sổ.
  - Kiểm MST của Sale hộ kinh doanh và Sale doanh nghiệp với tra cứu MST công khai trước khi áp Loại người nhận.
  - Ghi hệ quả còn lại vào R-19 và R-25.

### H-11. Hóa đơn GTGT xuất trên tổng tiền làm mất phần lớn biên lợi nhuận; ví dụ và chỉ số không tính khoản này

- **Vị trí:** FR-111, §9.3 ĐK-13, FR-95 (ví dụ có lời giải), SM-13, addendum §K.9.
- **Trích:**
  - FR-111: "Hóa đơn mặc định xuất trên tổng số tiền Nhà bán trả, gồm Hoa hồng gốc và Phí".
  - FR-95, ví dụ 1: "Tổng Nhà bán trả 60.000đ; Sale nhận 50.000đ; … Chủ hệ thống giữ lại 10.000đ."
- **Vấn đề:**
  - Xuất hóa đơn trên 60.000đ thì doanh thu chịu thuế là 60.000đ. Sale cá nhân không có hóa đơn đầu vào. Với thuế suất GTGT 10% trên dịch vụ, khoản thuế khoảng 6.000đ, tức 60% của 10.000đ phần giữ lại. Nếu Chủ hệ thống là hộ kinh doanh (§13 Q3), tỉ lệ thuế khoán trên doanh thu cũng ăn vào phần lớn số đó.
  - PRD đặt mặc định này là phương án dự phòng của ĐK-13, nhưng ví dụ của FR-95, mô phỏng ở FR-35, chỉ số SM-13 và bút toán ở §K.9 đều không có dòng thuế. Biểu phí khởi điểm 3% hoặc 20% vì vậy có thể lỗ sau thuế.
- **Sửa:**
  - Mô phỏng Chính sách phí hiện thêm con số "thuế ước tính trên hóa đơn" theo cách xuất hóa đơn đang cấu hình.
  - SM-13 tính sau thuế.
  - §K.9 thêm bút toán Thuế GTGT đầu ra.
  - Đưa câu hỏi "biểu phí có còn lãi khi xuất hóa đơn trên tổng tiền không" vào Q31 và Q35, trước khi chốt biểu phí.

### H-12. Vòng đời đơn bị gắn cờ trong Mạng trực tiếp chưa đóng

- **Vị trí:** FR-22 (bảng chuyển trạng thái), FR-116, FR-112, FR-108, FR-109.
- **Trích:**
  - FR-22: "Bị gắn cờ → trạng thái theo kênh | Kiểm soát rủi ro xác nhận gỡ cờ sau khi kênh gỡ cờ".
  - FR-116: "Đơn *Bị gắn cờ* không sinh Bút toán Hoa hồng sale cho tới khi Kiểm soát rủi ro gỡ cờ".
  - FR-112: "Sub_id loại Sale: hệ thống sinh Bút toán Hoa hồng sale ở trạng thái chờ duyệt" ngay khi đơn được ghi nhận.
- **Vấn đề:**
  - Với Mạng trực tiếp, nền tảng chính là kênh, nên không có "kênh gỡ cờ". Điều kiện chuyển trạng thái này không bao giờ thỏa.
  - Đơn bị gắn cờ sau khi đã có Bút toán chờ duyệt (FR-22 cho Chờ duyệt → Bị gắn cờ): Bút toán đó bị đảo, hay giữ nguyên?
  - Đơn đang Bị gắn cờ khi tới Thời hạn khóa đơn: có tự khóa và trừ Số dư trả trước không? Nhà bán còn hủy được không?
  - Đơn đã Đã duyệt, tức đã khóa và Nhà bán đã trả tiền, rồi bị gắn cờ và bị xác nhận gian lận, sẽ sang Đã hủy. Khi đó Nhà bán được hoàn tiền bằng Giao dịch bù trừ, hay nền tảng giữ tiền? PRD không nói.
- **Sửa:** thêm một bảng trạng thái riêng cho đơn của Mạng trực tiếp ở FR-112. Bảng đó cần nêu:
  - ai gỡ cờ; với FR-116 là Kiểm soát rủi ro, không cần kênh;
  - Bút toán xử lý ra sao khi gắn cờ;
  - đồng hồ Thời hạn khóa đơn có dừng khi đơn bị gắn cờ không;
  - hệ quả với tiền tạm giữ và tiền đã trừ của Nhà bán khi đơn bị xác nhận gian lận. Đề xuất: hoàn cho Nhà bán bằng Giao dịch bù trừ do nền tảng khởi tạo.

### H-13. Công tắc eKYC Sale chưa dùng được ngay khi cần, nên biện pháp giảm thiểu của R-25 chỉ có trên giấy

- **Vị trí:** FR-100, FR-101, FR-91, R-25, §9.2, FR-115.
- **Trích:**
  - FR-100: "Khi công tắc bật, Sale chưa xác thực không lấy được Link sale hay Mã sale mới. Việc tích hợp nhà cung cấp eKYC làm khi bật (§9.2)."
  - R-25: "Giảm thiểu: Hồ sơ Sale có chỗ gắn eKYC và Công tắc eKYC Sale, mặc định tắt".
- **Vấn đề:**
  - Nhà cung cấp eKYC chưa được tích hợp. Nếu cơ quan quản lý yêu cầu, bật công tắc đồng nghĩa với việc chặn mọi Sale lấy link mới cho tới khi tích hợp xong. Thời gian tích hợp chưa được ước lượng.
  - Link sale đã cấp khi chưa eKYC vẫn được tính hoa hồng sau khi bật công tắc. Trong khi Điều 25 yêu cầu xác thực **trước khi cấp link**.
  - Điều 25(d) yêu cầu cung cấp thông tin cho cơ quan quản lý, nhưng nền tảng chỉ xuất được thông tin Sale tự khai (FR-115).
- **Sửa:**
  - R-25 ghi rõ thời gian cần để bật thật, và có một kế hoạch: chọn sẵn nhà cung cấp eKYC, hoặc làm sẵn bộ kết nối ở mức tối thiểu.
  - FR-100 thêm hệ quả khi bật công tắc: Link sale cũ của Sale chưa xác thực có ngừng tính Hoa hồng gốc sau N ngày không.
  - FR-115 ghi rõ dữ liệu xuất cho cơ quan quản lý là "do Sale tự khai, chưa xác thực".

---

## TRUNG BÌNH

### M-1. Tắt công tắc Tài khoản trả trước làm Nhà bán dùng hai hình thức thu tiền cùng lúc, và cần một hợp đồng chưa ký

- **Vị trí:** FR-109, FR-91, FR-97, §5.19 Mô tả.
- **Trích:**
  - §5.19: "Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm".
  - FR-109: khi tắt công tắc, "Nhà bán trực tiếp đang dùng được chuyển sang Hợp đồng đối soát … Số dư trả trước còn lại được dùng tiếp cho đơn tới khi hết".
- **Vấn đề:**
  - Trong thời gian chuyển, Nhà bán vừa dùng Số dư trả trước vừa dùng Hợp đồng đối soát, trái với quy tắc "một hình thức tại một thời điểm".
  - FR-97 coi Hợp đồng đối soát là "đã ký". Tự động chuyển Nhà bán sang một hợp đồng họ chưa ký là không hợp lệ.
  - Việc Nhà bán tự đổi hình thức thu tiền cũng chưa được mô tả.
- **Sửa:** thêm vào FR-109 hoặc FR-110 một bảng trạng thái hình thức thu tiền: *Trả trước*, *Đang chuyển*, *Đối soát*, *Chờ ký*. Bảng nêu thứ tự trừ tiền trong lúc chuyển, và Chiến dịch có chạy khi hợp đồng chưa ký hay không.

### M-2. Chưa rõ tiền nạp thêm trả cho khoản nợ cũ trước hay vào phần còn dùng được; chưa rõ mốc ghi Phải thu

- **Vị trí:** FR-109, FR-113, FR-99, §3 "Phải thu Nhà bán trực tiếp", UJ-9.
- **Trích:**
  - §3: Phải thu gồm "phần đơn Đã duyệt mà Số dư trả trước không đủ để trừ".
  - FR-109: "Phần còn dùng được không đủ để tạm giữ cho một đơn mới thì … Phần thiếu ghi vào Phải thu".
  - FR-113: "Khi Nhà bán nạp đủ tiền".
- **Vấn đề:**
  - Glossary ghi Phải thu lúc đơn Đã duyệt; FR-109 ghi lúc tạm giữ. Hai mốc khác nhau.
  - PRD không nói khoản nạp mới trả Phải thu trước hay cộng vào phần còn dùng được trước, và không nói phân bổ cho đơn nào trước.
  - Điều kiện để Chiến dịch chạy lại cũng chưa rõ: chỉ cần số dư lớn hơn 0, hay còn phải hết Phải thu?
  - "Nạp đủ" chưa được định nghĩa.
- **Sửa:** chốt một mốc ghi Phải thu. Quy định khoản nạp trả Phải thu trước, theo đơn cũ trước, như FR-110. Điều kiện chạy lại là Phải thu bằng 0 và phần còn dùng được lớn hơn 0.

### M-3. Mô hình bảy trường của quy tắc phí không khớp với chính các quy tắc trong Chính sách phí

- **Vị trí:** FR-94.
- **Trích:**
  - "Quy tắc phí thiếu một trong bảy trường thì không lưu được."
  - "Chính sách phí còn giữ ngưỡng chi trả".
  - "bên chịu phí: Nhà bán trực tiếp, Sale, hoặc cả hai".
- **Vấn đề:**
  - Ngưỡng chi trả không phải là Phí, nên không có "cách tính", "cơ sở tính" hay cờ "hoàn được". Quy tắc ngưỡng vì vậy không lưu được, trong khi phiên bản thiếu quy tắc ngưỡng lại không được duyệt.
  - "Cả hai" bên chịu không nói tiền chia theo tỉ lệ nào.
  - Phạm vi trộn hai chiều trên một chuỗi: Hạng sale đứng sau Sản phẩm. Với Phí phía Nhà bán, điều này nghĩa là Nhà bán trả Phí khác nhau tùy Sale nào mang đơn về.
  - Trong cùng một cấp "Hạng sale hoặc từng Sale", quy tắc nào thắng?
  - Sự kiện "quảng bá" chưa có định nghĩa: tính theo ngày, theo lượt hiển thị hay theo vị trí? FR nào cho Nhà bán mua vị trí?
- **Sửa:**
  - Tách "tham số chi trả" (ngưỡng chi trả) khỏi quy tắc phí, hoặc cho phép các trường không áp dụng là N/A.
  - Bỏ lựa chọn "cả hai", hoặc khai thêm tỉ lệ chia.
  - Tách chuỗi phạm vi phía Nhà bán và chuỗi phạm vi phía Sale.
  - Định nghĩa sự kiện "quảng bá", hoặc hoãn loại phí này lại.

### M-4. Phí theo bậc, thuê bao và phí tối thiểu tháng không thu được với Nhà bán trả trước; phí theo bậc tháng trái với việc chốt phí theo đơn

- **Vị trí:** FR-94, FR-95, FR-109, FR-111.
- **Trích:**
  - FR-94: "Quy tắc theo bậc khai các ngưỡng và kỳ tính bậc"; "Mức tối thiểu tháng áp ở hóa đơn tháng (FR-111)".
  - FR-95: "Mọi Phí trên đơn chốt theo phiên bản Chính sách phí có hiệu lực tại Thời điểm đặt đơn."
- **Vấn đề:**
  - Nhà bán trả trước chỉ có hóa đơn cho mỗi lần nạp và bảng kê, không có hóa đơn tháng. Vậy thuê bao và phí tối thiểu tháng bị trừ vào Số dư trả trước lúc nào, và có hóa đơn hay không?
  - Bậc tính theo sản lượng tháng thì chỉ biết được vào cuối tháng, trong khi Phí trên đơn được chốt khi đơn Đã duyệt. Nếu không tính lại thì bậc vô nghĩa; nếu tính lại thì trái với việc chốt.
- **Sửa:**
  - Nêu rõ: với Nhà bán trả trước, Phí định kỳ được trừ vào phần còn dùng được ở ngày đầu tháng; không đủ thì ghi Phải thu.
  - Phí theo bậc tháng được tính bù cuối tháng thành một dòng Phí riêng không gắn đơn, không sửa Phí đã chốt trên từng đơn.

### M-5. Một nguồn cấu hình phí hay hai: Chính sách phí, hay Hợp đồng đối soát?

- **Vị trí:** FR-110, FR-94, FR-34.
- **Trích:**
  - FR-110: "Mỗi Hợp đồng đối soát có Hạn mức công nợ, hạn thanh toán hóa đơn … và cơ sở của Phí dịch vụ (FR-94)."
  - FR-94: "Phí dịch vụ … mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở".
  - Biểu phí khởi điểm: "3% GMV hoặc 20% Hoa hồng gốc".
- **Vấn đề:**
  - Cơ sở tính Phí nằm ở hai chỗ.
  - Mỗi mức phí thương lượng riêng với một Nhà bán cần một phiên bản Chính sách phí mới, có Owner duyệt và không được hồi tố (FR-34), trong khi hợp đồng ký theo ngày.
  - Biểu khởi điểm không nói mặc định là cơ sở nào. Nhà bán tự phục vụ, không có Hợp đồng, rơi vào cơ sở nào?
- **Sửa:**
  - Chốt Chính sách phí là nguồn duy nhất. Hợp đồng chỉ tham chiếu tới quy tắc ở phạm vi Nhà bán.
  - Đặt mặc định cụ thể, ví dụ 20% Hoa hồng gốc.
  - Ghi rõ luồng ký hợp đồng có mức phí riêng: tạo phiên bản phạm vi Nhà bán, có hiệu lực từ ngày ký trở đi.

### M-6. Nhà bán tự đổi quy tắc hoa hồng của Chiến dịch, trái với quy định "quy tắc hoa hồng là thay đổi cấu hình tài chính"

- **Vị trí:** FR-99, §4.2.
- **Trích:**
  - §4.2: "Thay đổi cấu hình tài chính gồm: … quy tắc hoa hồng và tỉ lệ nhập tay (FR-69, FR-87) … Mỗi thay đổi do một Tài khoản quản trị đề xuất và một tài khoản Owner khác duyệt."
  - FR-99: "Đổi quy tắc hoa hồng áp theo Thời điểm đặt đơn … tăng hoa hồng có hiệu lực ngay."
- **Vấn đề:** người đổi quy tắc ở FR-99 là Chủ Nhà bán, không phải Tài khoản quản trị. PRD không nói việc này có cần Owner duyệt không. Nếu cần, thì "tăng có hiệu lực ngay" không làm được.
- **Sửa:** ghi vào §4.2 rằng quy tắc hoa hồng của Chiến dịch do Nhà bán tự đặt, không phải thay đổi cấu hình tài chính, và chỉ cần Quản lý Nhà bán trực tiếp rà khi vượt các ngưỡng bất thường.

### M-7. Vòng đời Chiến dịch chưa đủ; Chiến dịch chồng lấn; Kiểm tra tích hợp và Chiến dịch phụ thuộc vòng lẫn nhau

- **Vị trí:** FR-99, FR-107, FR-97, FR-103, addendum §K.1.
- **Trích:**
  - FR-99: "Chiến dịch có các trạng thái *Nháp*, *Đang chạy*, *Tạm dừng do thanh toán*, *Nhà bán tạm dừng*, *Nền tảng tạm dừng* và *Đã kết thúc*."
  - FR-99: "Chiến dịch chỉ *Đang chạy* khi Chương trình *Đang mở*".
  - Addendum §K.1: `campaign_id` bắt buộc.
- **Vấn đề:**
  - FR-99 không có bảng chuyển trạng thái. Chưa rõ ai đưa Chiến dịch từ *Nền tảng tạm dừng* chạy lại. Chưa rõ *Nháp* sang *Đang chạy* có cần Quản lý Nhà bán trực tiếp rà không, dù ma trận có quyền "Rà".
  - Một Sản phẩm nằm trong hai Chiến dịch đang chạy thì dùng quy tắc và cookie window nào?
  - `campaign_id` trong postback có thể khác Chiến dịch của `click_id`. Khi đó tin bên nào?
  - Kiểm tra tích hợp cần `campaign_id`, nhưng Chiến dịch chưa chạy được khi Chương trình chưa *Đang mở*, và Chương trình chỉ mở được sau khi Kiểm tra tích hợp đạt. Vòng phụ thuộc này không có lối ra.
- **Sửa:**
  - Thêm bảng chuyển trạng thái của Chiến dịch.
  - Đặt quy tắc chọn khi chồng lấn, ví dụ "Chiến dịch có phạm vi hẹp nhất thắng, sau đó tới hoa hồng cao hơn".
  - Lấy Chiến dịch theo `click_id` làm chuẩn, và ghi cảnh báo khi postback lệch.
  - Cho phép Kiểm tra tích hợp chạy với Chiến dịch *Nháp*.

### M-8. Hồ sơ Sale không có máy trạng thái; quan hệ giữa khóa Sale và khóa Thành viên chưa rõ

- **Vị trí:** FR-100, FR-72, FR-116, FR-28, §3 "Sale".
- **Trích:**
  - FR-100: "Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp khóa được Sale … việc chi đi theo FR-72."
  - FR-72: "Khóa vĩnh viễn do Kiểm soát rủi ro hoặc Admin vận hành đề xuất, và Owner duyệt."
- **Vấn đề:**
  - Hồ sơ Sale không có danh sách trạng thái: chờ duyệt, đã duyệt, bị từ chối, tạm khóa, khóa vĩnh viễn, cùng các trạng thái eKYC. Không có đường nộp lại khi bị từ chối, và không có đường mở khóa.
  - Quản lý Nhà bán trực tiếp khóa Sale là khóa tạm hay khóa vĩnh viễn? Nếu là khóa vĩnh viễn thì trái với FR-72, vì FR-72 cần Owner duyệt.
  - Khóa Sale có khóa luôn Sổ hoàn tiền không, và ngược lại? FR-28 liệt kê "Thành viên đang bị khóa" là lý do không tạo Yêu cầu chi trả.
  - Hoa hồng sale bị "hủy theo điều khoản" khi Nhà bán đã trả tiền cho đơn: tiền đó hoàn cho Nhà bán, hay nền tảng giữ?
- **Sửa:**
  - Thêm bảng trạng thái của Hồ sơ Sale.
  - Nêu rõ khóa Sale chỉ chặn Sổ hoa hồng sale, còn khóa Thành viên chặn cả hai Sổ.
  - Nêu rõ tiền của Nhà bán xử lý ra sao khi Hoa hồng sale bị hủy.

### M-9. Giao dịch bù trừ: ai đề xuất, ngưỡng tính theo đơn vị nào, và nền tảng có tự khởi tạo được không

- **Vị trí:** FR-108, §4.4, ma trận Quyền bổ sung, FR-106, FR-66, FR-67.
- **Trích:**
  - FR-108: "Chủ Nhà bán đề xuất kèm lý do và bằng chứng; Quản lý Nhà bán trực tiếp rà rồi chuyển đề xuất".
  - Ma trận: "Đề xuất Giao dịch bù trừ (FR-108)" chỉ có cột QL Nhà bán TT.
  - Ma trận: KT công nợ duyệt "◐ dưới ngưỡng tự duyệt Điều chỉnh (§4.2)".
- **Vấn đề:**
  - Hai chỗ ghi hai người đề xuất khác nhau. Vì vậy nguyên tắc "tài khoản đề xuất không tự duyệt" áp cho ai cũng không rõ.
  - Ngưỡng tự duyệt Điều chỉnh tính theo Bút toán của Thành viên (200.000đ, và 500.000đ cho mỗi Thành viên trong 30 ngày), nên không dùng được cho số tiền Nhà bán phải trả.
  - Khi Sale khiếu nại "đơn bị hủy sai" (FR-106) và thắng, PRD không có đường để nền tảng mở lại đơn hoặc tính tiền Nhà bán.
  - FR-67 cho CSKH đề xuất ghi nhận đơn thủ công, nhưng với Mạng trực tiếp thì việc này tính tiền Nhà bán mà Nhà bán chưa đồng ý.
  - Sau khi bù trừ, Trạng thái đơn đổi ra sao: giữ Đã duyệt, hay sang Bị thu hồi?
- **Sửa:**
  - Thống nhất người đề xuất.
  - Đặt ngưỡng riêng cho Giao dịch bù trừ, tính theo Nhà bán và theo tháng.
  - Thêm Giao dịch bù trừ do nền tảng khởi tạo khi xử lý tranh chấp, và nêu Nhà bán được báo hoặc được phản đối ra sao.
  - Ánh xạ Giao dịch bù trừ vào các chuyển trạng thái của FR-22.

### M-10. Công thức điều chỉnh một phần ở FR-26 không áp được cho Sale

- **Vị trí:** FR-26, FR-113, §3 "Sổ hoa hồng sale".
- **Trích:**
  - FR-26: "Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng."
  - §3: "các quy tắc viết cho Thành viên và Sổ hoàn tiền cũng áp cho Sale và Sổ hoa hồng sale, trừ khi ghi khác".
- **Vấn đề:** Sale không có Tỉ lệ chia; Hoa hồng sale bằng Hoa hồng gốc trừ Phí phía Sale. Với Phí cố định hoặc Phí theo bậc, phép nhân với tỉ lệ cho ra số sai. PRD lại không "ghi khác" ở chỗ nào.
- **Sửa:** ghi rõ ở FR-113: với Sổ hoa hồng sale, Bút toán Điều chỉnh bằng Hoa hồng sale tính lại theo FR-95 trừ Hoa hồng sale đã ghi. Rà lại FR-24 đến FR-30 để liệt kê mọi chỗ "ghi khác" cho Sale.

### M-11. Quy đơn theo Mã sale: không có click, lấn quyền hoàn tiền của Thành viên, và là cách ghi duy nhất của Nhà bán chỉ tải file

- **Vị trí:** FR-102, FR-106, FR-116, FR-86, FR-104.
- **Trích:**
  - FR-102: "Đơn có Mã sale của một Sale và `click_id` của người khác thì quy về Sale của Mã sale".
  - FR-106: "lượt click phải nằm trong cookie window".
  - FR-86: "Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu".
  - FR-104: Nhanh.vn và KiotViet "dùng Postback S2S hoặc tải file".
- **Vấn đề:**
  - Đơn chỉ có Mã sale thì không có lượt click. Cookie window và các quy tắc CTC, đơn trễ, CVR không tính được, và FR-106 lại bắt "lượt click phải nằm trong cookie window".
  - Thành viên bấm Link hoàn tiền rồi dùng một mã bị rò lên trang coupon sẽ mất tiền hoàn mà không được báo.
  - Nhà bán chỉ tải file (KiotViet) không lấy được `click_id`, nên trên thực tế chỉ quy được đơn theo Mã sale. Việc này trái với FR-86, vốn bắt buộc một loại chính trong ba loại đầu.
- **Sửa:**
  - Quy định đơn chỉ có Mã sale được miễn điều kiện cookie window, và có quy tắc gian lận riêng cho mã bị rò, ví dụ đơn theo mã tăng đột biến.
  - Cảnh báo Thành viên trong FR-7 hoặc FR-27 khi đơn bị Mã sale lấn.
  - Sửa FR-86 cho phép "chỉ tải file kèm Mã sale" làm cách chính với nền tảng POS.

### M-12. NFR-17 xử lý không đồng bộ, nhưng FR-103 cần trả lỗi ngay; chữ ký HMAC không phủ các trường quyết định tiền

- **Vị trí:** NFR-17, FR-103, addendum §K.2.
- **Trích:**
  - NFR-17: "Xử lý nghiệp vụ chạy sau, không chặn phản hồi."
  - FR-103: "postback đổi trạng thái hoặc giá trị bị từ chối kèm lý do 'đơn đã khóa'".
  - Addendum §K.2: HMAC "trên chuỗi `brand_id|order_id|amount|click_id|sent_at`".
- **Vấn đề:**
  - Muốn trả lỗi "đơn đã khóa" thì phải tra trạng thái đơn ngay khi nhận, tức là xử lý đồng bộ.
  - Chuỗi ký không có `status`, `channel`, `event_time`, `voucher_code`, `items` hay `campaign_id`. Kẻ có được một postback hợp lệ đổi `status` hoặc `channel` mà chữ ký vẫn đúng, trong khung 15 phút.
  - Token đặt được trên URL, nên dễ lộ qua log.
  - PRD không yêu cầu token phải khớp với `brand_id` của postback.
- **Sửa:**
  - Tách hai việc: kiểm đồng bộ phần xác thực và trạng thái khóa; xử lý sau phần nghiệp vụ.
  - Ký trên toàn bộ phần thân postback đã chuẩn hóa.
  - Chỉ nhận token qua header.
  - Thêm hệ quả "token của Nhà bán A với `brand_id` B thì bị từ chối".

### M-13. Lịch thanh toán mặc định của Hợp đồng đối soát lệch một ngày với ngày chốt, nên không đạt được SM-15

- **Vị trí:** FR-110, FR-28, SM-15.
- **Trích:**
  - FR-110: hóa đơn lập đầu tháng, "hạn thanh toán … mặc định 15 ngày kể từ ngày lập".
  - FR-28: ngày chốt là ngày 15, "23:59:59 ngày chốt".
  - SM-15: "Mục tiêu ≤ 35 ngày".
- **Vấn đề:**
  - Hóa đơn lập ngày 1 thì hạn thanh toán là ngày 16, tức sau thời điểm chốt một ngày. Nhà bán trả đúng hạn thì Sale vẫn phải chờ thêm một Kỳ chi trả.
  - Một đơn khóa đầu tháng sẽ được chi sau khoảng 75 ngày, cao gấp đôi mục tiêu của SM-15.
- **Sửa:** đặt hạn thanh toán trước ngày chốt, ví dụ ngày 10, hoặc dời ngày lập hóa đơn. Tách SM-15 theo hình thức thu tiền.

### M-14. Chưa có luồng chấm dứt hợp đồng với Nhà bán trực tiếp; FR-92 chưa có dòng cho Mạng trực tiếp

- **Vị trí:** FR-109 (hoàn số dư), FR-92, FR-88, FR-97, FR-99, §9.3 ĐK-6.
- **Trích:**
  - FR-109: "Hệ thống chỉ cho đề xuất sau khi đơn cuối cùng đã khóa."
  - FR-99: "Đơn từ lượt click trước lúc dừng vẫn được ghi nhận và tính tiền trong cookie window".
- **Vấn đề:**
  - "Đơn cuối cùng" có thể tới sau tối đa 90 ngày của cookie window, rồi khóa sau tối đa 90 ngày nữa. PRD không có trạng thái *Đang chấm dứt* và không có mốc đóng sổ.
  - Bảng ở FR-92 không có dòng cho Chiến dịch, Link sale, Mã sale, phần tạm giữ, hóa đơn hay Hoa hồng sale đang chờ.
  - FR-88 mục 2 (quyền API của tài khoản publisher, ĐK-1) chưa được miễn cho Mạng trực tiếp.
  - Ở ĐK-6, Thử nghiệm nội bộ chỉ nói tới "Thành viên được chỉ định". Sale có thấy Nhà bán đang ở Thử nghiệm nội bộ không?
- **Sửa:**
  - Thêm luồng chấm dứt: ngừng tính click mới, chờ hết cookie window và Thời hạn khóa đơn, lập hóa đơn cuối, rồi hoàn số dư.
  - Thêm các dòng của Mạng trực tiếp vào FR-92.
  - Miễn mục 2 của FR-88 cho Mạng trực tiếp.
  - Ghi rõ Sale có được chỉ định thấy Nhà bán ở Thử nghiệm nội bộ không.

### M-15. Hệ quả khi tắt công tắc Mạng trực tiếp và công tắc Mã nhúng chưa được nêu

- **Vị trí:** FR-91.
- **Trích:** "Danh sách tối thiểu: … Mạng trực tiếp, Tài khoản trả trước (FR-109), Mã nhúng JavaScript (FR-105), eKYC Sale".
- **Vấn đề:**
  - Tắt công tắc Mạng trực tiếp thì Điểm nhận click có còn chuyển hướng không, postback có được nhận không, và các đơn đang chạy có được ghi tiếp không?
  - Tắt công tắc Mã nhúng thì Nhà bán đang dùng Mã nhúng mất cách ghi đơn. Đơn của họ có bị mất không?
  - Chỉ có công tắc Tài khoản trả trước là có hệ quả được viết ra.
- **Sửa:** viết hệ quả cho từng công tắc. Đề xuất: tắt công tắc chỉ chặn đăng ký mới và click mới; postback và đơn đang chạy vẫn được xử lý cho tới khi đóng sổ.

### M-16. Kiểm tra tích hợp "định kỳ mỗi tháng" không tự động được; Kiểm tra tích hợp hỏng giữa chừng không có hệ quả

- **Vị trí:** FR-107, FR-97, FR-88.
- **Trích:**
  - FR-107: "Kiểm tra tích hợp được chạy lại … định kỳ mỗi tháng".
  - FR-107: "Chương trình … chỉ sang *Đang mở* khi lần Kiểm tra tích hợp gần nhất đạt".
- **Vấn đề:**
  - Các bước 3 đến 5 cần một đơn thử đặt trên website của Nhà bán. Nền tảng không tự chạy được mỗi tháng.
  - Nếu lần kiểm tra tháng không đạt, Chương trình đang mở có bị tạm dừng không? Điều kiện ở FR-107 chỉ áp lúc chuyển vào *Đang mở*.
- **Sửa:** lần chạy hằng tháng chỉ gồm các bước tự động được, là bước 1 và 2, cộng chỉ số "tỉ lệ đơn có `click_id`". Kiểm tra không đạt thì gửi cảnh báo và mở một hạn khắc phục N ngày, rồi mới tạm dừng.

### M-17. Ma trận Quyền bổ sung thiếu vai trò và thiếu người duyệt

- **Vị trí:** §4.2, ma trận Quyền bổ sung và bảng Vai trò.
- **Trích:**
  - Ma trận bổ sung có các cột: "Owner | Super Admin | Admin VH | Kế toán | QL chính sách | KS rủi ro | QL Nhà bán TT | KT công nợ".
  - Dòng "Cấu hình quy tắc gian lận của Mạng trực tiếp (FR-116)" chỉ có KS rủi ro.
- **Vấn đề:**
  - Ma trận bổ sung không có cột CSKH, Biên tập viên hay Người xem báo cáo. Vì vậy:
    - CSKH xử lý Khiếu nại của Sale ("đơn bị hủy sai") mà không có quyền xem đơn của Mạng trực tiếp;
    - Người xem báo cáo, vai trò sinh ra để xem báo cáo, lại không xem được báo cáo của Mạng trực tiếp.
  - Ngưỡng của quy tắc gian lận quyết định việc chặn chi, nhưng do một vai trò tự cấu hình mà không ai duyệt.
  - Mô tả vai trò Quản lý chính sách vẫn ghi "Chính sách hoàn tiền và Chính sách giới thiệu". Mô tả vai trò Kế toán chưa có việc soạn Chính sách thuế.
- **Sửa:**
  - Thêm các cột còn thiếu.
  - Đổi ngưỡng của FR-116 thành thay đổi có duyệt.
  - Cập nhật mô tả của hai vai trò.

### M-18. Quy tắc thuế chưa rõ cách áp ngưỡng, cách bật giữa năm, và việc chặn chi khi thiếu hóa đơn

- **Vị trí:** FR-96, FR-89.
- **Trích:**
  - FR-96: "ngưỡng"; "cộng dồn năm dương lịch".
  - FR-96: "Yêu cầu chi trả của Sale doanh nghiệp mang nhãn 'cần hóa đơn đầu vào'".
- **Vấn đề:**
  - Khi vượt ngưỡng, khấu trừ tính trên toàn bộ số tiền hay chỉ trên phần vượt?
  - Bật mẫu khấu trừ giữa năm thì các khoản đã chi trước đó có tính vào cộng dồn không, và có truy thu không?
  - Nhãn "cần hóa đơn đầu vào" có chặn việc chi không? Ai đánh dấu đã nhận hóa đơn?
- **Sửa:** thêm vào FR-96 trường "cách áp ngưỡng" (toàn bộ hay phần vượt), quy tắc khi bật giữa năm, và một trạng thái "chờ hóa đơn" có hoặc không chặn chi.

### M-19. Nền tảng xử lý dữ liệu người mua của Nhà bán mà PRD không nhắc tới; hồ sơ đánh giá tác động thực chất là điều kiện mở nhưng nằm ngoài §9.3

- **Vị trí:** FR-104, §7 Dữ liệu cá nhân, §13 Q41, §9.3.
- **Trích:**
  - FR-104: plugin "đọc Order API".
  - §4.3: Haravan "nhận webhook đơn, đọc Order API".
  - Q41: "Xem lại trước khi mở Cổng Sale công khai".
- **Vấn đề:**
  - Order API trả về họ tên, số điện thoại và địa chỉ của người mua. Nền tảng vì vậy là bên xử lý dữ liệu cá nhân cho Nhà bán, nhưng §7 không có thỏa thuận xử lý dữ liệu và không giới hạn trường được lấy.
  - Q41 có hiệu lực như một điều kiện mở Cổng Sale, nhưng không có trong §9.3, nên không có trạng thái "tắt" khi chưa đạt.
- **Sửa:**
  - Thêm vào §7: plugin chỉ đọc và lưu các trường ở §K.1, không lưu dữ liệu cá nhân của người mua, và Điều khoản Nhà bán có điều khoản xử lý dữ liệu.
  - Hoặc đưa Q41 vào §9.3, hoặc ghi rõ anh chấp nhận mở Cổng Sale khi chưa có hồ sơ đánh giá tác động.

---

## THẤP

### L-1. Glossary chưa cập nhật hết và dùng thuật ngữ chưa nhất quán

- **Vị trí:** §3.
- **Trích và vấn đề:**
  - "Đơn chưa quy được — … không quy được cho Thành viên hay Bài đăng nào": thiếu Sale.
  - "Kỳ chi trả — chu kỳ chi tiền cho Thành viên": thiếu Sale.
  - "Sub_id — mã ẩn danh gắn vào Link hoàn tiền": Link sale không phải Link hoàn tiền.
  - FR-94 gọi Chính sách phí là "loại Chính sách thứ tư … sau … Thưởng khuyến mại", trong khi §3 gọi Thưởng khuyến mại là "quy tắc".
  - "GMV, tức Giá trị thuần": GMV thường hiểu là tổng giá trị gộp, nên dễ đọc nhầm.
  - "Nhà bán trực tiếp — … chưa có chương trình affiliate", trong khi FR-102 khử trùng lặp theo `channel` vì Nhà bán chạy nhiều mạng. Định nghĩa không nói Nhà bán sau này tham gia mạng khác thì sao.
  - Ba cặp tên dễ lẫn: "kênh affiliate trực tiếp", "Mạng trực tiếp" và "Nhà bán trực tiếp"; "Kế toán", "Kế toán công nợ" và "Kế toán Nhà bán".
  - "Tên hiển thị" của Sale và từ "Sổ" dùng chung (FR-28, FR-89) không có định nghĩa.
- **Sửa:**
  - Cập nhật các mục trên.
  - Thêm "Sổ" (Sổ hoàn tiền hoặc Sổ hoa hồng sale) và "Tên hiển thị của Sale" vào §3.
  - Đổi "GMV" thành "Giá trị thuần".
  - Ghi chú rõ phân biệt ba cặp tên.

### L-2. NFR-16 có yêu cầu không kiểm thử được, và chế độ suy giảm trái với việc gỡ link

- **Vị trí:** NFR-16, FR-115.
- **Trích:** NFR-16: "không mất lượt click nào"; FR-115: "Link bị gỡ ngừng chuyển hướng qua Điểm nhận click".
- **Vấn đề:**
  - Mức sẵn sàng 99,9% vẫn cho phép khoảng 43 phút ngừng mỗi tháng, nên "không mất lượt click nào" là yêu cầu tuyệt đối không đo được.
  - Khi luồng lõi lỗi, Điểm nhận click có thể không biết link đã bị gỡ mà vẫn chuyển hướng.
  - Mức 500 lượt click mỗi giây không có căn cứ đặt cạnh SM-12, mục tiêu 20 Nhà bán.
- **Sửa:**
  - Đổi thành "lượt click đã được chuyển hướng thì không mất".
  - Điểm nhận click giữ một bản sao cục bộ danh sách link bị gỡ.
  - Ghi căn cứ cho con số 500 lượt mỗi giây.

### L-3. Số trong UJ-10 không khớp với diễn biến

- **Vị trí:** UJ-10.
- **Trích:** "Sổ hoa hồng sale của Vy có 260.000đ Số dư khả dụng".
- **Vấn đề:** diễn biến chỉ kể một đơn 50.000đ.
- **Sửa:** ghi "sau nhiều đơn trong tháng", hoặc sửa con số.

### L-4. Nhà bán phải nạp tiền trước khi được duyệt; hoàn số dư không nói tới hóa đơn điều chỉnh

- **Vị trí:** FR-97, FR-109, FR-111.
- **Trích:** FR-97: "có hình thức thu tiền đang hiệu lực (Tài khoản trả trước có số dư …)" là điều kiện để mở.
- **Vấn đề:**
  - Nền tảng nhận tiền và xuất hóa đơn cho một Nhà bán có thể bị Owner từ chối. Tiền đó chỉ được hoàn khi "chấm dứt hợp đồng".
  - Hoàn số dư cần hóa đơn điều chỉnh cho các hóa đơn nạp, nhưng FR-109 không nói.
- **Sửa:** chỉ cho nạp tiền sau khi Owner duyệt. Thêm vào FR-109 việc lập hóa đơn điều chỉnh khi hoàn số dư.

### L-5. Postback có trường `currency`, nhưng PRD không nói xử lý đơn không bằng VND

- **Vị trí:** FR-103, FR-24.
- **Trích:** FR-103: postback mang "tiền tệ".
- **Vấn đề:** đơn bằng ngoại tệ thì Tỉ giá quy đổi theo nguồn nào?
- **Sửa:** ở bản đầu, chỉ nhận VND; postback có `currency` khác thì bị từ chối.

### L-6. Bút toán gợi ý ở §K.9 lệch với NFR-4; khóa idempotent đặt sai cấp

- **Vị trí:** addendum §K.9, FR-109, NFR-4.
- **Trích:**
  - §K.9: "đơn Đã duyệt: Nợ Tiền trả trước (tạm giữ) / Có Phải trả Sale".
  - FR-109: "có khóa idempotent theo đơn".
- **Vấn đề:**
  - Bút toán Hoa hồng sale chờ duyệt sinh từ lúc ghi nhận đơn (FR-112), nhưng §K.9 không có bút toán đối ứng ở mốc đó, trái với NFR-4.
  - Một đơn có thể bị sửa giá trị nhiều lần, nên mỗi lần tạm giữ lại cần khóa riêng theo sự kiện, không theo đơn.
- **Sửa:** thêm bút toán ở mốc chờ duyệt vào §K.9. Đặt khóa idempotent theo cặp (đơn, phiên bản sự kiện).

### L-7. Chưa rõ Tài khoản nhận tiền của Sale có đi theo khi Thành viên đổi tài khoản

- **Vị trí:** FR-100, FR-3.
- **Trích:** "Tài khoản nhận tiền của Sale: mặc định dùng lại Tài khoản nhận tiền của Thành viên."
- **Vấn đề:** Thành viên đổi Tài khoản nhận tiền thì Hồ sơ Sale có đổi theo không, và quy tắc 48 giờ của FR-3 áp cho Sổ nào?
- **Sửa:** chốt một trong hai cách: tham chiếu (đổi theo cả hai) hoặc bản sao (độc lập), rồi ghi vào FR-100.

### L-8. Nhà bán không có kênh khiếu nại

- **Vị trí:** FR-66, FR-98, FR-116.
- **Trích:** FR-116: "Nhà bán trực tiếp thấy đơn đang được rà, không thấy lý do chi tiết."
- **Vấn đề:** Nhà bán không có đường khiếu nại cờ gian lận, hóa đơn, Phí hay quyết định tạm dừng Chiến dịch. Khiếu nại ở FR-66 chỉ dành cho Thành viên.
- **Sửa:** cho Cổng Nhà bán dùng luồng Khiếu nại của FR-66, với các loại khiếu nại riêng cho Nhà bán.

---

## Chỗ phần mới làm lệch phần cũ

| Phần cũ | Lệch do phần mới | Mục |
|---|---|---|
| FR-22: gỡ cờ cần "kênh gỡ cờ" | Với Mạng trực tiếp, nền tảng chính là kênh | H-12 |
| FR-23 và FR-25: đánh dấu đã nhận tiền cần Kế toán nhập và Owner xác nhận | Mạng trực tiếp tự khớp theo sao kê, không có người thứ hai | H-8 |
| FR-26: công thức nhân với Tỉ lệ chia | Không áp được cho Sổ hoa hồng sale | M-10 |
| FR-28: ngưỡng chi trả là cấu hình tài chính | Nay chịu chế độ đội nhỏ qua Chính sách phí | H-9 |
| FR-31 và FR-34: phiên bản không hồi tố, cần Owner duyệt | Mức phí thương lượng theo hợp đồng của từng Nhà bán | M-5 |
| §4.2: quy tắc hoa hồng là cấu hình tài chính | Nhà bán tự đổi quy tắc hoa hồng của Chiến dịch | M-6 |
| FR-70: chống trùng thay cho eKYC | Không chặn được nhiều tài khoản khi tính thuế cộng dồn năm | H-10 |
| FR-72: khóa vĩnh viễn cần Owner | Quản lý Nhà bán trực tiếp khóa Sale | M-8 |
| FR-88 mục 2: quyền API của tài khoản publisher | Chưa miễn cho Mạng trực tiếp | M-14 |
| FR-92: hệ quả khi Chương trình đổi trạng thái | Chưa có dòng cho Chiến dịch, Link sale, tạm giữ, hóa đơn | M-14 |
