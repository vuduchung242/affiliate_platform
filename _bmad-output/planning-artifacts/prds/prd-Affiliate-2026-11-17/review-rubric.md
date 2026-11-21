# PRD Quality Review — Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate (prd-Affiliate-2026-11-17)

*Ngày rà soát: 2026-11-18. Phạm vi: `prd.md` + `addendum.md`. Mức kỳ vọng: PRD cho bản ra mắt công khai, có chi tiền thật. Bốn lựa chọn có chủ đích (làm toàn bộ tính năng, không ví và chi trả tay qua ngân hàng, dùng lại video của shop, chưa eKYC) không bị chấm như lỗi. Các mục dưới đây chỉ nêu những chỗ PRD chưa xử lý đủ rủi ro của các lựa chọn đó.*

## Overall verdict

PRD có nội dung thật. Các quyết định ghi rõ ngày, phương án đã cân nhắc và rủi ro chấp nhận (addendum §G). Thuật ngữ chặt. Gần như mọi FR có "Hệ quả (kiểm thử được)". Bộ chỉ số đối trọng tốt hơn hẳn mức thường gặp. Chỗ yếu nằm ở các biện pháp bù cho những lựa chọn rủi ro, và ở tầng kiểm soát tiền:
- Chưa có biện pháp bù cho việc không eKYC, ví dụ đối chiếu tên chủ tài khoản với ngân hàng.
- Chưa có kiểm soát cho bước chuyển khoản tay: đối chiếu sao kê, bằng chứng khi đánh dấu chuyển thất bại.
- Tách quyền chưa khớp với quy mô đội thực tế.
- Chưa có điều kiện ra mắt gom lại một chỗ.
- Có mâu thuẫn quanh Tiki và quanh việc ai sở hữu tỉ lệ hoa hồng (Nhà bán hay Chương trình).

Nếu chưa sửa những điểm này, story cho luồng tiền sẽ được viết trên một mô hình chưa nhất quán.

## Decision-readiness — adequate

Đây là điểm mạnh về hình thức. §7, §9.1 và addendum §G nêu quyết định như quyết định ("Anh chọn (b)", "Anh chấp nhận rủi ro ở bản đầu"), có ghi cái đã bỏ. Các `[NOTE FOR PM]` đặt đúng chỗ căng thẳng thật: ví/"số dư phải trả" (§7), Điều 25, phạm vi so với khuyến nghị R1 (§9.1). Câu hỏi mở đều thật sự mở, nhiều câu được gắn nhãn "chặn ra mắt".

Chỗ hụt là cách xử lý rủi ro của các lựa chọn có chủ đích:
- **Không eKYC:** PRD chưa có biện pháp bù nào đáng kể. Rủi ro Điều 25 bị đánh giá thấp so với chính tính năng giới thiệu mà PRD đưa vào bản đầu.
- **Làm toàn bộ tính năng:** chưa có tiêu chí định lượng nào để biết khi nào phải lùi lại.
- **Chi trả tay:** mặc định Điều kiện khả dụng làm Chủ hệ thống chi trước khi nhận tiền, nhưng PRD không đặt giới hạn phơi nhiễm.

### Findings

- **[high] Rủi ro Điều 25 bị định khung thấp hơn mức tính năng thực sự gây ra** (§7 "Điều 25", §10 R-18, §13 Q21, FR-38, UJ-4)
  - PRD gọi đây là "suy luận, chưa nguồn nào bàn tới" và chấm R-18 mức "Trung bình". Nhưng FR-38 cấp cho mọi Thành viên một Mã giới thiệu và khuyến khích chia sẻ qua Zalo và Facebook, còn §7 dẫn Cục TMĐT "coi đây là điều kiện bắt buộc" [91]. Chương trình giới thiệu chính là "tạo mã giới thiệu cho người tiếp thị liên kết", không chỉ là chuyện Thành viên tình cờ chia sẻ Link hoàn tiền.
  - Ba phương án dự phòng ở R-18 ("chỉ cấp Link hoàn tiền cho chính người mua", "tách Mã giới thiệu", "thêm eKYC") đều không có điểm móc trong FR. Nếu luật sư trả lời "bắt buộc" sát ngày ra mắt, chưa có gì để bật.
  - Q21 ghi "không chặn xây dựng; xem lại trước khi ra mắt công khai". Với một PRD ra mắt công khai, câu đó thực chất là chặn ra mắt.
  - *Fix:*
    - Nâng R-18 lên mức Cao.
    - Ghi Q21 là *(chặn ra mắt Giới thiệu)*, kèm người chịu trách nhiệm và hạn trả lời.
    - Thêm một FR cho công tắc vận hành: tắt toàn bộ chương trình Giới thiệu, và một điểm chặn "eKYC trước khi cấp Mã giới thiệu / trước lần chi đầu" được thiết kế sẵn nhưng mặc định tắt.
    - Không cần làm eKYC ngay. Chỉ cần bật được trong vài ngày.

- **[high] Thiếu biện pháp bù cho việc không eKYC: kiểm tra tên chủ tài khoản đang tự so với chính nó** (FR-2, FR-70)
  - FR-2 yêu cầu "Tên chủ tài khoản phải khớp với họ tên Thành viên đã khai". Cả hai trường đều do Thành viên tự nhập, nên phép so khớp gần như không chứng minh gì. FR-1 cũng không thu họ tên ở đâu cả.
  - Khi đã chọn không eKYC, mỏ neo danh tính thật duy nhất là tài khoản ngân hàng, vốn đã được ngân hàng eKYC sinh trắc. PRD chưa tận dụng mỏ neo đó. FR-70 chỉ bắt được trùng số tài khoản, không bắt được tài khoản đứng tên người khác.
  - *Fix:* thêm hệ quả vào FR-2 hoặc FR-29: trước lần chi đầu, hệ thống tra tên chủ tài khoản qua dịch vụ tra cứu tên của NAPAS 247/VietQR, hoặc Kế toán xác nhận tên hiện trên app ngân hàng khi chuyển. Ghi lại kết quả. Tên không khớp thì chặn chi. Ghi rõ đây là biện pháp bù cho quyết định không eKYC.

- **[medium] R-10 dựa vào một năng lực không có FR, và không có tiêu chí để lùi** (§10 R-10, §9.1 NOTE FOR PM)
  - Biện pháp giảm thiểu của R-10 là "tắt được từng tính năng theo cấu hình `[ASSUMPTION]`". Không FR nào định nghĩa công tắc cấp tính năng. FR-81 chỉ tắt năng lực theo Chương trình, không tắt được Giới thiệu, Yêu cầu chi trả, Social Publisher hay Cảnh báo giá trên toàn hệ thống.
  - NOTE ở §9.1 nói sẽ "quay lại nếu tiến độ hoặc kết quả kiểm thử attribution không đạt", nhưng không có ngưỡng hay mốc ngày.
  - *Fix:*
    - Thêm FR "Công tắc tính năng" (bật hoặc tắt theo trụ cột hoặc tính năng, có Nhật ký kiểm toán).
    - Ghi tiêu chí lùi cụ thể. Ví dụ: "nếu đến tuần X chưa đạt FR-9 cho ≥2 Sàn TMĐT thì ra mắt chỉ Trụ cột 1"; "nếu SM-8 chưa đạt thì Trụ cột 3 ra mắt ở chế độ không nhóm".

- **[medium] Mặc định Điều kiện khả dụng làm Chủ hệ thống chi trước khi nhận tiền, nhưng không có trần phơi nhiễm** (FR-25, §10 R-9, R-1, R-13)
  - Mặc định là "kênh affiliate đã duyệt" `[ASSUMPTION]`. Theo §4.3, AccessTrade chỉ trả khoản đã duyệt, tối thiểu 200.000đ, vào ngày 18 và 25, còn Shopee có quyền thu hồi sau khi đã trả [52]. Thành viên có thể rút tiền mà Chủ hệ thống chưa nhận, hoặc sẽ không bao giờ nhận.
  - Kịch bản thật nhất: một Chương trình bị khóa vì R-1 hoặc R-13 (Lazada cấm dùng media bên thứ ba), và kênh giữ lại cả kỳ.
  - PRD chỉ có dashboard nghĩa vụ chi trả (FR-73). Không có trần, không có cảnh báo, không có quy tắc xử lý hàng loạt Bút toán của Chương trình bị đình chỉ.
  - *Fix:*
    - Thêm vào FR-25 hoặc FR-73: một ngưỡng "nghĩa vụ chưa được kênh trả" theo Chương trình. Vượt ngưỡng thì cảnh báo Owner và có tùy chọn tạm chuyển Chương trình sang Điều kiện khả dụng "đã nhận tiền".
    - Thêm FR cho việc đình chỉ Chương trình: giữ hoặc hủy hàng loạt Bút toán chờ, kèm thông báo Thành viên. Ghi điều khoản tương ứng vào trang điều khoản (FR-63).

- **[medium] Lazada: mặc định dùng lại media và phạm vi ảnh hưởng chưa được nói rõ** (FR-78, §7 "Quảng cáo", R-13, addendum §G)
  - Quyết định giữ dùng lại media được tôn trọng. Nhưng PRD không nói lúc ra mắt Lazada ở trạng thái bật hay tắt, chỉ nói có "cờ cảnh báo". R-13 cũng chỉ tính hậu quả ở cấp Bài đăng (hạ phân phối, gỡ bài).
  - Hậu quả lớn nhất là mất Chương trình Lazada, kéo theo Hoa hồng chờ của mọi Thành viên mua Lazada. PRD không nối hậu quả này với R-1 và R-9.
  - *Fix:* ghi rõ trạng thái ra mắt của công tắc FR-78 cho từng Sàn TMĐT. Bổ sung vào R-13 cột hậu quả "đình chỉ Chương trình → ảnh hưởng Số dư chờ duyệt", và trỏ sang finding đình chỉ Chương trình ở trên.

- **[medium] % giảm trên thẻ Deal gộp cả tiền hoàn chưa chắc chắn** (FR-12, UJ-2, §7 "Quảng cáo")
  - FR-12 tính "tag % giảm… trên Giá sau hoàn so với giá gốc" (UJ-2 hiện "-52%"). Trong khi đó, FR-7 nói Hoàn tiền dự kiến "là ước tính, chưa phải cam kết", có thể mất khi hủy hoặc trả hàng, và bị trần giới hạn.
  - Hiển thị mức giảm có gộp một khoản không chắc chắn là rủi ro quảng cáo gây hiểu nhầm, cùng loại với "rẻ nhất" mà §7 đã cẩn thận né. PRD chưa nhận diện căng thẳng này.
  - *Fix:* tách hai con số trên thẻ ("-40% giá deal · hoàn thêm ~X đ"), hoặc ghi chú bắt buộc ngay cạnh tag. Thêm một dòng vào §7.

## Substance over theater — strong

Không có persona theater. Năm nhóm JTBD và tám UJ đều có nhân vật, và từng UJ kéo theo FR cụ thể: UJ-7 dẫn ra FR-34 về quay về phiên bản cũ; UJ-6 dẫn ra nhánh *Chuyển thất bại*. Tầm nhìn đặc thù cho sản phẩm này (Sổ hoàn tiền không phải ví, bốn trụ cột, Lĩnh vực là dữ liệu). Không có innovation theater. NFR phần lớn có ngưỡng số (NFR-1 p95 ≤ 3 giây, NFR-3 99,5%, NFR-4 đối chiếu hằng ngày). §7 dẫn nguồn cụ thể cho từng ràng buộc. Chỉ có một chỗ hơi giống đồ đạc:

### Findings

- **[low] Một số năng lực khung được làm cho Lĩnh vực chưa mở lúc ra mắt** (FR-87 "tối thiểu các mẫu M1–M13", FR-88 "bảng so sánh các Lĩnh vực và Nhà bán ứng viên")
  - Dữ liệu khởi tạo chỉ có TMĐT (§9.1). Các mẫu M5 (thuê bao), M9 (cài app/MMP), M11 (duyệt sau ngày dùng dịch vụ) và bảng chấm điểm ứng viên trong CMS chưa phục vụ người dùng nào khi ra mắt. Chính §5.16 nói thêm mẫu là "một lần phát hành nhỏ".
  - Đây không phải phản biện quyết định làm toàn bộ tính năng: các mẫu này đến từ research domain, không có trong plan.
  - *Fix:* đổi "tối thiểu M1–M13" thành "các mẫu mà Chương trình khởi tạo cần (M1, M2, M10, M12…) và giao diện cho phép thêm mẫu". Bảng ở FR-88 có thể để dạng báo cáo xuất file.

## Strategic coherence — adequate

Luận đề có thật: gộp ba giá trị (hoàn tiền, deal, so sánh giá) vào một chỗ, cộng traffic từ Social Publisher, trên một khung Lĩnh vực động. Thứ tự phụ thuộc ở §9.1 đi theo luận đề chứ không theo "cái dễ làm trước". Chỉ số đối trọng SM-C1 đến SM-C6 có định nghĩa và cặp rõ với chỉ số chính, đây là điểm mạnh. Phần yếu là chỉ số chưa kiểm chứng luận đề, và kinh tế đơn vị chưa khớp với mục tiêu.

### Findings

- **[medium] SM-1 và SM-2 chưa được đối chiếu bằng kinh tế đơn vị** (§11 SM-1, SM-2; addendum §G "Mô hình tài chính tham khảo")
  - SM-1 nhắm 1.000 đơn Đã duyệt/tháng ở tháng 6. SM-2 nhắm doanh thu giữ lại ròng "vượt chi phí vận hành" từ tháng 6, nhưng chi phí vận hành không có con số.
  - Với trần khoảng 30.000đ/đơn và Tỉ lệ chia 70% (addendum R10), phần giữ lại khoảng ≤9.000đ/đơn, tức chưa tới 9 triệu đồng/tháng ở mức SM-1. Con số này còn phải trả cho SMS/ZNS, LLM, hạ tầng, và một đội chín Vai trò. Người đọc không biết hai mục tiêu này có tương thích không.
  - *Fix:* thêm một dòng tính: Hoa hồng trung bình/đơn × (1 − Tỉ lệ chia) × SM-1 − thưởng so với chi phí vận hành ước tính. Từ đó suy ra SM-1 tối thiểu để SM-2 đạt.

- **[medium] Định nghĩa SM-3 cho ra con số lệch** (§11 SM-3)
  - Mẫu số là "số đơn mà Thành viên tự báo (qua Khiếu nại cộng đơn ghi nhận)". Đơn mất attribution mà Thành viên không khiếu nại thì không bao giờ vào mẫu số, nên chỉ số sẽ luôn trông tốt.
  - *Fix:* đo SM-3 bằng bộ đơn thử có kiểm soát (lặp lại bộ kiểm thử FR-9 định kỳ theo Nhà bán và trình duyệt). Giữ tỉ lệ khiếu nại làm chỉ số phụ (đã có SM-6).

- **[low] Không chỉ số nào kiểm chứng phần "gộp vào một chỗ" hay Trụ cột 4** (§1, §11)
  - SM-7 "chưa đặt mục tiêu". Không có chỉ số nào cho thấy người dùng có dùng nhiều trụ cột hay không, ví dụ tỉ lệ đơn đến từ gợi ý Nhà bán khác (FR-10) hoặc từ so sánh giá. Đây lại chính là luận đề ở §1.
  - *Fix:* thêm một chỉ số phụ: tỉ lệ Lượt chuyển đổi theo bề mặt nguồn (dán link / Deal / so sánh / Upsell / Bài đăng). Đặt mục tiêu tối thiểu cho SM-7 sau tháng đầu.

- **[low] Biện pháp giảm thiểu R-16 là chính kế hoạch, không phải biện pháp** (§10 R-16)
  - "Dựng khung trước, rồi cắm bốn Sàn TMĐT vào" làm thời gian ra mắt dài thêm chứ không ngắn lại.
  - *Fix:* ghi biện pháp thật, ví dụ "Bộ kết nối chung và lược đồ Lĩnh vực chỉ làm đủ cho TMĐT; kiểm chứng tính tổng quát bằng một Lĩnh vực giả lập trong kiểm thử, không mở thật".

## Done-ness clarity — adequate

Phần lớn FR có hệ quả kiểm thử được và có số: FR-3 48 giờ, FR-28 một yêu cầu mở, FR-34 chặn chồng lấn Kỳ hiệu lực, FR-54 API từ chối bài chưa duyệt, NFR-4 bút toán chỉ thêm. Kỹ sư làm story sẽ dựa được vào phần lớn tài liệu. Nhưng ở luồng tiền và tích hợp, còn mấy chỗ một story sẽ không biết thế nào là "xong", hoặc hai yêu cầu không thể cùng đạt.

### Findings

- **[high] NFR-1 (độ trễ) xung đột với NFR-10 (hạn mức) mà không có quy tắc ưu tiên** (NFR-1, NFR-10, §4.3 AccessTrade "10 request/phút", FR-8, FR-16)
  - NFR-1 đòi chuyển đổi link p95 ≤ 3 giây và tìm kiếm có kết quả đầu tiên ≤ 2 giây. NFR-10 đòi "không bao giờ vượt hạn mức… xếp hàng chờ".
  - Với AccessTrade 10 request/phút dùng chung cho mọi người dùng (Lazada, TikTok Shop), chỉ cần hơn 10 lượt sinh link hoặc tìm kiếm mỗi phút là hàng chờ phá NFR-1.
  - FR-16 chỉ bắt tự lập chỉ mục với nguồn "không tìm được theo từ khóa", không áp dụng cho nguồn bị giới hạn tần suất. Kiến trúc sẽ phải tự đoán.
  - *Fix:* thêm vào NFR-10 hoặc FR-16 và FR-8:
    - Với kênh có hạn mức thấp, tìm kiếm luôn chạy trên chỉ mục nội bộ. Link hoàn tiền dựng theo mẫu link khi kênh cho phép (sub1–sub4), không gọi API mỗi lần.
    - Thứ tự ưu tiên dùng hạn mức: sinh link > đồng bộ đơn > làm mới giá > tìm kiếm.
    - Khi hạn mức cạn: báo "đang bận" trong ngưỡng NFR-1, không để chờ vô hạn.

- **[high] Ai sở hữu tỉ lệ và trần Hoa hồng, và quy tắc nào sinh ra số tiền Bút toán, đang mâu thuẫn** (FR-7, FR-24, FR-69, FR-85, FR-87, §3 "Trần hoa hồng")
  - FR-7 và FR-69 (mô hình cũ thời "Sàn") gắn tỉ lệ và "Trần hoa hồng của từng Nhà bán". FR-85 và FR-87 đặt Mô hình hoa hồng và Trần hoa hồng ở cấp Chương trình. Hai Chương trình của cùng Nhà bán (ví dụ Trip.com trực tiếp và qua Awin) có tỉ lệ khác nhau.
  - FR-87 ghi "Hoàn tiền dự kiến (FR-7) và Bút toán Hoàn tiền đơn (FR-24) dùng cùng một quy tắc", còn FR-24 tính Bút toán = "Hoa hồng thực tế × Tỉ lệ chia". Không rõ quy tắc mẫu có được dùng để tính tiền thật hay không (ví dụ với Bộ kết nối chung nhập file không có cột hoa hồng).
  - FR-87 và FR-69 cho Kế toán hoặc Quản lý chính sách sửa quy tắc hoa hồng mà không cần duyệt, trong khi Chính sách (cũng quyết định tiền) cần Owner phê duyệt.
  - *Fix:*
    - Viết lại FR-7 và FR-69 theo Chương trình. Sửa định nghĩa "Trần hoa hồng" ở §3.
    - Ghi rõ trong FR-24: tiền Bút toán lấy từ Hoa hồng kênh báo về. Quy tắc mẫu chỉ dùng cho ước tính, và cho trường hợp kênh không báo số tiền (nêu cụ thể trường hợp nào).
    - Đưa thay đổi quy tắc hoa hồng nhập tay vào luồng đề xuất và duyệt, có tách quyền.

- **[high] Bước chuyển khoản tay chưa có kiểm soát đầu ra** (FR-29, FR-30, NFR-4, UJ-6)
  - Kế toán vừa thực hiện chuyển khoản vừa tự ghi kết quả. *Chuyển thất bại* trả tiền về Số dư khả dụng mà không cần bằng chứng và không cần người thứ hai. Nếu chuyển khoản thực ra đã thành công (ngân hàng báo trễ, nhập nhầm dòng trong file kết quả hàng loạt), Thành viên sẽ được chi hai lần.
  - NFR-4 chỉ đối chiếu nội bộ (tổng Bút toán = tổng số dư), không đối chiếu với sao kê ngân hàng. FR-23 đối chiếu dòng tiền vào, không đối chiếu dòng tiền ra.
  - Với lựa chọn chi trả tay, đây là rủi ro chính cần xử lý.
  - *Fix:* thêm hệ quả vào FR-29 và FR-30:
    - *Chuyển thất bại* cần đính kèm bằng chứng (thông báo hoàn tiền hoặc ảnh lỗi của ngân hàng) và cần người thứ hai xác nhận.
    - Thêm FR "Đối chiếu chi trả": nhập sao kê tài khoản chi, khớp theo mã Yêu cầu chi trả trong nội dung chuyển khoản (FR-30 đã có mã này), báo các dòng lệch.
    - Không cho đặt lại một yêu cầu từ Đã chuyển sang Chuyển thất bại khi chưa có đối chiếu.

- **[medium] Lấy phiên bản Chính sách ở thời điểm bấm link hay thời điểm đặt đơn chưa thống nhất** (FR-8, FR-24, §5.8, UJ-7)
  - FR-8 lưu "phiên bản Chính sách" vào Lượt chuyển đổi lúc bấm. FR-24 và §5.8 áp dụng phiên bản "tại thời điểm đặt đơn".
  - Với cookie Shopee 7 ngày, Thành viên thấy mức hoàn 80% lúc 23:50 ngày 11/12 nhưng đặt đơn hôm sau có thể nhận mức khác. Không FR nào nói Thành viên được báo gì, hay Khiếu nại xử lý thế nào.
  - *Fix:* chốt một quy tắc: theo đơn, hoặc theo lần bấm nếu có lợi hơn cho Thành viên. Ghi phiên bản trên Lượt chuyển đổi chỉ để hiển thị. Thêm câu chú thích vào FR-7.

- **[medium] Không có rào chặn tổng tiền ghi ra vượt Hoa hồng của đơn** (FR-31, FR-32, FR-33)
  - FR-31 cho Tỉ lệ chia tới 100%, chỉ "cảnh báo, không chặn". FR-33(b) cho thưởng "toàn bộ phần giữ lại". FR-33(c) tính X% trên Hoa hồng gộp. FR-32 có thưởng cố định cộng thêm.
  - Một đơn có thể sinh Hoàn tiền + Thưởng giới thiệu + Thưởng khuyến mại lớn hơn Hoa hồng nhận được. Chỉ FR-32 có ngân sách tổng.
  - *Fix:* thêm hệ quả vào FR-35 hoặc FR-36: mô phỏng phải báo các đơn có tổng chi > Hoa hồng. Chặn phê duyệt Chính sách làm phần giữ lại âm, trừ khi Owner đánh dấu rõ là "trợ giá có ngân sách".

- **[medium] Nhiều ngưỡng "cấu hình được" không có giá trị mặc định, trong đó có ngưỡng chạm tới tiền** (§4.2 "Duyệt Bút toán Điều chỉnh ◐ dưới ngưỡng", FR-10, FR-14, FR-19 "Sản phẩm nhiều traffic", FR-55 số bài/ngày, FR-67 SLA, FR-68 "lỗi liên tục quá ngưỡng", FR-71, FR-79 độ giống caption)
  - Story không viết được tiêu chí chấp nhận cho trạng thái ra mắt. Riêng ngưỡng Kế toán tự duyệt Bút toán Điều chỉnh là kiểm soát tiền, không thể để trống.
  - *Fix:* đặt mặc định cho từng ngưỡng (gắn `[ASSUMPTION]` nếu cần). Ưu tiên ngưỡng Điều chỉnh, ngưỡng độ tin cậy FR-10/FR-19, và bộ quy tắc FR-71 khởi tạo.

- **[medium] Quy Hoa hồng về từng Bài đăng không làm được trên Instagram và TikTok như đang viết** (FR-53, FR-56, SM-7)
  - Instagram: "link ở bio hoặc Story". Một link bio dùng chung không mang được mã Bài đăng. TikTok: "ưu tiên Sản phẩm TikTok Shop gắn giỏ hàng". Hoa hồng giỏ hàng đi qua tài khoản creator TikTok, không qua Sub_id của hệ thống.
  - Hệ quả FR-56 "Số liệu Hoa hồng của Bài đăng khớp với Đơn ghi nhận có Sub_id" vì vậy không kiểm thử được cho hai kênh này.
  - *Fix:* với Instagram, dùng trang đích kiểu link-in-bio của nền tảng, mỗi Bài đăng một đường dẫn và một Sub_id. Với TikTok, ghi rõ nguồn số liệu (báo cáo creator nhập tay hoặc file), hoặc ghi rằng FR-56 chỉ đo ở mức kênh.

- **[medium] Thiếu sao lưu, RPO và RTO cho Sổ hoàn tiền** (NFR-3, NFR-4)
  - NFR-3 chỉ nói tỉ lệ sẵn sàng. Với một sổ ghi nghĩa vụ trả tiền thật, mất dữ liệu nghĩa là không chứng minh được ai được nợ bao nhiêu.
  - *Fix:* thêm NFR: RPO (ví dụ ≤ 15 phút) và RTO cho Sổ hoàn tiền và Nhật ký kiểm toán, sao lưu ngoài vùng, diễn tập khôi phục trước ra mắt.

- **[medium] FR-70 "dấu vết thiết bị và mạng" không có tiêu chí, dễ chặn nhầm người thật** (FR-70, FR-39)
  - Người trong một gia đình dùng chung wifi hoặc thiết bị sẽ bị gắn cờ. Nếu cờ chặn chi trả như trường hợp trùng số tài khoản, Thành viên thật sẽ bị giữ tiền mà không có quy trình kháng nghị.
  - *Fix:* tách hai mức: trùng số tài khoản hoặc số điện thoại thì chặn; trùng thiết bị hoặc mạng thì chỉ chấm điểm rủi ro và bỏ Thưởng giới thiệu, không chặn chi. Thêm thời hạn xử lý cờ và kênh kháng nghị qua Khiếu nại.

- **[low] Một số chỗ nhỏ chưa có tiêu chí "xong"** (FR-5 "báo lỗi rõ ràng"; FR-21 tỉ giá quy đổi lấy ở ngày nào; FR-24 quy tắc làm tròn của Bút toán thật (FR-7 chỉ nói cho ước tính); FR-29 điều kiện từ Đã chuyển sang *Hoàn tất*; FR-56 "gợi ý Sản phẩm và khung giờ đăng hiệu quả" không có hệ quả)
  - *Fix:* thêm một hệ quả cho mỗi chỗ. Tỉ giá: chốt theo ngày kênh báo Đã duyệt, lưu cả tỉ giá. Làm tròn: xuống đồng. Hoàn tất: sau N ngày không có khiếu nại, hoặc sau khi đối chiếu sao kê.

## Scope honesty — adequate

Ranh giới phạm vi ghi tốt:
- §2.2 và §9.2 nêu rõ những gì không làm (cổng người bán, ví, eKYC, API ngân hàng, đăng TikTok qua API).
- Khoảng 46 tag `[ASSUMPTION]` inline, gần như đủ trong §14.
- Có 22 câu hỏi mở, nhiều câu ghi rõ mức chặn.

Mật độ mục mở như vậy là cao với một PRD chuẩn bị bật đèn xanh cho xây dựng. Phần lớn là mặc định hợp lý, nên tự thân mật độ không phải vấn đề. Vấn đề là các điều kiện chặn nằm rải rác, và có một lời hứa phạm vi (Tiki) mâu thuẫn với chính các FR.

### Findings

- **[high] Chưa có điều kiện ra mắt gom lại một chỗ** (§13 Q1, Q2, Q3, Q4, Q21; FR-9; FR-19/SM-8; FR-88)
  - Các điều kiện chặn nằm rải ở năm nơi, không có người chịu trách nhiệm, không có hạn. Không nơi nào nói điều gì xảy ra khi một điều kiện không đạt: cả bản phát hành lùi lại, hay trụ cột đó ra mắt ở trạng thái tắt?
  - Ví dụ FR-19: "Trước khi phát hành, độ chính xác ghép nhóm… phải đạt ngưỡng ở §11 SM-8". Nếu không đạt, có chặn luôn Trụ cột 1 không?
  - Với quyết định không tách MVP, câu trả lời này quyết định ngày ra mắt.
  - *Fix:* thêm mục "§9.3 Điều kiện ra mắt". Bảng gồm điều kiện, chặn cái gì (toàn bộ / trụ cột / Nhà bán / chi tiền thật), người chịu trách nhiệm, hạn, và hành vi khi chưa đạt. Ví dụ: Q2 chưa trả lời thì mở đăng ký nhưng tắt Yêu cầu chi trả; SM-8 chưa đạt thì FR-17 chạy không nhóm và tắt FR-10.

- **[high] Tiki: lời hứa ở R-6 mâu thuẫn với FR-80, FR-81 và FR-88** (§10 R-6, §9.1 "bốn Sàn TMĐT", §4.3 "Kênh dữ liệu Tiki", FR-80, FR-81, FR-85, FR-88)
  - R-6 hứa "Tiki vẫn có trong so sánh giá và Deal". Nhưng theo chính các FR:
    - FR-80: Nhà bán chỉ hiện khi "có ít nhất một Chương trình đang bật và đã đạt bộ kiểm thử attribution".
    - FR-88: không mở được khi chưa đạt mục 9 (kiểm thử attribution).
    - FR-81: Năng lực Nhà bán là hợp Năng lực của các Chương trình. Không có Chương trình thì không có năng lực nào.
    - FR-85: Nhà bán không hoàn tiền chỉ hiện "với link affiliate thông thường", mà Tiki không có kênh affiliate nào.
  - Theo PRD, Tiki không thể xuất hiện. Thêm nữa, nguồn dữ liệu Tiki là "API không chính thức" nhưng R-6 không nêu rủi ro điều khoản của việc dùng nó công khai.
  - *Fix:* chọn một trong hai. (a) Bỏ Tiki khỏi dữ liệu khởi tạo cho tới khi Q5 có lời giải, và sửa §9.1 cùng R-6. (b) Thêm khái niệm "Nhà bán chỉ tham khảo giá" (không có Chương trình, nút mua là link thường, không cần kiểm thử attribution) vào FR-80, FR-81 và FR-88. Ghi rõ rủi ro dùng API không chính thức.

- **[medium] Điều kiện an toàn "dữ liệu Shopee chỉ qua kênh chính thức" không có trong FR nào** (addendum §G, FR-49, FR-11, addendum §B "Flash sale", UJ-2, §13 Q8)
  - Addendum §G nói PRD đã giữ điều kiện "dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49…)". Nhưng FR-49 viết "từ kênh affiliate chính thức **hoặc Nguồn dữ liệu**", và FR-11 thu Deal "từ mọi Nguồn dữ liệu đang bật". Addendum §B lại liệt kê endpoint flash sale không chính thức của Shopee.
  - UJ-2 minh họa Deal TikTok Shop có đồng hồ đếm ngược và "Đã bán 85%", dù §B ghi TikTok Shop "Không có" nguồn flash sale.
  - Trụ cột 2 vì vậy đang được mô tả bằng dữ liệu chưa có nguồn hợp lệ.
  - *Fix:*
    - Thêm một NFR "Chính sách Nguồn dữ liệu": cấm cào hoặc dùng endpoint không chính thức với Nhà bán có điều khoản cấm, mỗi Nguồn dữ liệu khai trạng thái điều khoản.
    - Sửa UJ-2 theo nguồn thật (Deal nhập tay hoặc % giảm từ feed).
    - Ghi rõ Trụ cột 2 lúc ra mắt gồm gì nếu Q8 chưa có lời giải.

- **[low] Mọi mục tiêu SM đều là `[ASSUMPTION]`** (§11)
  - Chấp nhận được ở giai đoạn này. Nhưng với PRD ra mắt, ít nhất SM-2 (hòa vốn) và SM-4 (thời gian chi trả, một cam kết với Thành viên) cần được chốt trước khi dùng để quyết định.
  - *Fix:* thêm Q23 "chốt SM-2, SM-4" vào §13, có hạn.

- **[low] Chưa nói gì về người dùng chưa thành niên** (FR-1, §7 "Dữ liệu cá nhân")
  - Ngân hàng cho mở tài khoản từ 15 tuổi. Luật 91/2025 có quy định riêng về dữ liệu trẻ em. PRD không nêu độ tuổi tối thiểu.
  - *Fix:* thêm hệ quả vào FR-1 (xác nhận ≥ 18 tuổi hoặc quy trình đồng ý của người giám hộ), hoặc ghi vào §9.2 như một non-goal.

## Downstream usability — adequate

PRD là đầu chuỗi (UX → kiến trúc → epic), nên tiêu chí này có trọng số cao. Điểm mạnh:
- §3 Thuật ngữ đầy đủ, có lời cam kết "Không dùng từ đồng nghĩa".
- ID FR-1 đến FR-89 duy nhất và liên tục.
- UJ nào cũng có nhân vật và bối cảnh inline.
- §9.1 có thứ tự phụ thuộc kỹ thuật cho bước chia epic.

Điểm trừ là hai lớp mô hình chồng lên nhau: lớp "Sàn/Nhà bán" cũ và lớp "Chương trình" mới sau quyết định 2026-11-18. Ma trận quyền cũng chưa theo kịp các FR mới.

### Findings

- **[medium] Ma trận Quyền ở §4.2 thiếu dòng cho các thao tác mới, kể cả thao tác chạm tới tiền** (§4.2 ma trận; FR-20, FR-64, FR-69, FR-72, FR-85, FR-87, FR-88, FR-89)
  - Không có dòng cho:
    - sửa quy tắc hoa hồng (FR-87: "Quản lý chính sách hoặc Kế toán");
    - nhập tỉ lệ tay (FR-69);
    - duyệt chuyển Quyền hoàn tiền sang *Cho phép* (FR-85, Owner);
    - duyệt mở Lĩnh vực hoặc Nhà bán (FR-88, Owner);
    - cấu hình và duyệt quy tắc thuế (FR-89);
    - gỡ mục khỏi danh sách chặn (FR-64);
    - chạy lại đồng bộ (FR-20, "Super Admin hoặc Kế toán");
    - quyết định Số dư khi khóa vĩnh viễn (FR-72).
  - Mặt khác, dòng "Quản lý Lĩnh vực, Nhà bán, Chương trình" chỉ cho Owner, Super Admin và Admin VH, mâu thuẫn với FR-87.
  - Story RBAC sẽ được viết từ ma trận này.
  - *Fix:* bổ sung các dòng trên, đánh dấu ◐ kèm điều kiện. Thêm nguyên tắc tách quyền cho thay đổi quy tắc hoa hồng.

- **[medium] Cấp cấu hình bị trôi giữa "kênh affiliate", "Nhà bán" và "Chương trình"** (§3 "Điều kiện khả dụng", FR-25, FR-27, FR-85; FR-7, FR-24 "(Nhà bán, ngành)")
  - Glossary và FR-25 nói Điều kiện khả dụng "cấu hình được cho từng kênh affiliate". FR-85 đặt nó trong Chương trình. FR-27 hiện thời gian dự kiến "theo kênh affiliate".
  - "Kênh affiliate" không có mục riêng trong §3 nhưng được dùng như một thực thể cấu hình. FR-24 lấy Tỉ lệ chia theo "(Nhà bán, ngành)", trong khi FR-31 có bốn chiều Lĩnh vực > Nhà bán > Ngành hàng > Sản phẩm.
  - Kiến trúc sẽ phải chọn thực thể nào giữ cấu hình.
  - *Fix:* quy mọi cấu hình kênh về Chương trình. Thay "kênh affiliate" bằng "Chương trình" trong FR-20 đến FR-27. Thêm vào §3 một dòng: "kênh affiliate = Mạng affiliate hoặc kênh trực tiếp; cấu hình nằm ở Chương trình".

- **[low] FR nằm lệch thứ tự và vài danh từ chưa có định nghĩa** (§5.2 có FR-82 sau FR-10; §5.5 có FR-76–79 trước FR-49–50; FR-89 sau FR-30; FR-68, FR-69 nằm trong §5.16; "Sản phẩm nổi bật" ở §4.2 không có FR; "Mã giới thiệu" không có trong §3)
  - ID vẫn duy nhất nên tham chiếu không gãy. Nhưng người đọc theo số FR sẽ phải nhảy trang. "Sản phẩm nổi bật" là một quyền không có tính năng nào đi kèm.
  - *Fix:* thêm bảng chỉ mục FR → mục ở đầu §5. Định nghĩa "Mã giới thiệu". Hoặc thêm FR cho "Sản phẩm nổi bật", hoặc bỏ nó khỏi §4.2.

## Shape fit — adequate

Hình dạng phù hợp: sản phẩm tiêu dùng, nhiều bên liên quan, có vận hành CMS nhiều vai trò. UJ có nhân vật là cần thiết và đã có đủ cho cả phía người dùng (UJ-1 đến UJ-4, UJ-8) lẫn phía vận hành (UJ-5 đến UJ-7). Đây là PRD đầu chuỗi nên độ chặt về truy vết là đúng mức. Tuy vậy, mức hình thức của tầng vận hành (chín Vai trò, bốn quy tắc tách quyền) được viết mà không đối chiếu với quy mô đội thật của một dự án cá nhân.

### Findings

- **[high] Quy tắc tách quyền có thể làm luồng chi trả không chạy được với đội nhỏ, và PRD không nêu quy mô đội lúc ra mắt** (§1 "vận hành bởi nhiều người", §4.2 nguyên tắc tách quyền, ma trận Quyền, FR-29, FR-61)
  - Theo ma trận, chỉ Kế toán được xác minh, chỉ Owner được phê duyệt Lô chi trả, và FR-61 chỉ gán quyền phê duyệt cho Owner. Người xác minh lại không được phê duyệt lô của chính mình.
  - Một người giữ cả hai Vai trò thì không hoàn tất được một Yêu cầu chi trả nào. "Chế độ đội nhỏ" chỉ nới cho Chính sách, không nới cho chi trả, Bút toán Điều chỉnh hay duyệt Bài đăng.
  - Nếu lúc ra mắt chỉ có 1–2 người, SM-4 (p90 ≤ 3 ngày) không đạt được. Rủi ro khác là đội sẽ tạo tài khoản quản trị "giả" để lách, làm mất luôn ý nghĩa kiểm toán.
  - *Fix:*
    - Ghi ở §4.2 số người và cách gán Vai trò dự kiến lúc ra mắt.
    - Mở rộng "chế độ đội nhỏ" có điều kiện cho chi trả và Điều chỉnh, kèm biện pháp bù: trần số tiền mỗi lô, thời gian chờ trước khi chuyển, thông báo cho một người thứ hai không có quyền thao tác (cố vấn hoặc Người xem báo cáo), và đối chiếu sao kê bắt buộc (xem finding chi trả ở Done-ness).
    - Có thể thêm Vai trò "Owner dự phòng" để tránh nghẽn khi Owner vắng.

## Mechanical notes

- **Liên tục ID:**
  - FR-1 đến FR-89 đủ, không trùng. Thứ tự trình bày lệch (xem finding ở Downstream).
  - UJ-1 đến UJ-8 đủ.
  - SM-1 đến SM-9 và SM-C1 đến SM-C6 đủ.
  - R-1 đến R-19 đủ nhưng R-12 bị đặt sau R-19 ở bảng §10.
- **Assumptions Index (§14), đối chiếu hai chiều:**
  - Mục "§7: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn" không có tag inline ở §7 hay FR-64 (FR-64 liệt kê danh sách nhưng không gắn tag).
  - Mục "FR-79… ngưỡng giảm giá để gợi ý lại là 10%" có trong chỉ mục nhưng inline không gắn tag (chỉ 14 ngày được gắn).
  - Mục "§2.3: UJ-1 đến UJ-7" lệch với tag ở §2.3, vốn áp cho mọi UJ kể cả UJ-8.
  - Các tag inline khác đều có trong chỉ mục.
- **Mặc định có số nhưng không gắn `[ASSUMPTION]`, dù cùng loại với các số đã gắn:** FR-12 80%, FR-58 15 phút (FR-45 30 phút thì có gắn), FR-62 7 ngày, FR-69 30 ngày, NFR-1 (3 giây/2 giây/6 giây), NFR-2 15 phút, NFR-3 99,5%. Nên gắn tag, hoặc ghi nguồn (plan hay research).
- **Glossary drift:**
  - "đa sàn" (tên §5.4, FR-16, NFR-1) được dùng cho cả Lĩnh vực ngoài TMĐT, nên đổi thành "đa Nhà bán".
  - "ngành" viết thường thay cho "Ngành hàng" ở FR-7, FR-11, FR-24, FR-46, FR-49, FR-73.
  - "kênh" mang năm nghĩa (kênh affiliate, Kênh MXH, kênh thông báo, kênh web/PWA trong Lượt chuyển đổi, kênh fb/ig/tt trong Sub_id).
  - Trạng thái *Hoàn tất* của FR-29 không có định nghĩa.
- **Tham chiếu chéo:**
  - Addendum §G viện dẫn FR-49 cho điều kiện "Shopee chỉ qua kênh chính thức", nhưng FR-49 không nói vậy (xem finding ở Scope honesty).
  - FR-2 so với "họ tên Thành viên đã khai", nhưng FR-1 không thu họ tên.
  - Các tham chiếu §13 Q14, Q16, Q21, §5.16, addendum §B, §C, §E, §F đều khớp.
- **Mục bắt buộc:** đủ cho mức ra mắt (Tầm nhìn, người dùng, UJ, Thuật ngữ, FR, NFR, Tuân thủ, Phạm vi, Rủi ro, SM, Câu hỏi mở, Chỉ mục giả định). Thiếu một mục "Điều kiện ra mắt" (xem finding ở Scope honesty).

---

**Tổng số findings:** critical 0 · high 8 · medium 15 · low 7.
