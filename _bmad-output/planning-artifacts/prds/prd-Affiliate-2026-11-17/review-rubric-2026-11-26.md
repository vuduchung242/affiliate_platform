# PRD Quality Review — Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate (prd-Affiliate-2026-11-17)

*Ngày rà soát: 2026-11-26. Phạm vi: `prd.md` (bản cập nhật 2026-11-26) và `addendum.md`. Trọng tâm là phần mới: §5.19 (FR-97 đến FR-115), Chính sách phí và Chính sách thuế ở §5.8 (FR-94 đến FR-96, FR-89 viết lại), FR-116, NFR-16 đến NFR-18, R-25 đến R-31, SM-12 đến SM-16, Q29 đến Q42, ĐK-12 đến ĐK-15, UJ-9, UJ-10, và cách các phần này nối vào PRD cũ. Mức kỳ vọng: PRD cho bản ra mắt công khai, có chi tiền thật. Năm lựa chọn có chủ đích không bị chấm là lỗi: chưa eKYC Sale; Tài khoản trả trước sau công tắc; cờ "Cho Sale lấy link" mặc định tắt; Chính sách thuế mặc định không khấu trừ; không tách MVP. Review chỉ nêu chỗ hệ quả của các lựa chọn đó chưa được PRD xử lý.*

## Overall verdict

Trụ cột 5 được ghép vào khung có sẵn một cách kỷ luật, không dựng khung song song. Nhà bán trực tiếp là một Nhà bán, mỗi cách ghi nhận đơn là một Bộ kết nối, Phí và thuế là hai loại Chính sách mới. FR-95 có ví dụ có lời giải, các NFR mới có ngưỡng số, và các quyết định chấp nhận rủi ro đều ghi ngày cùng điều kiện xem lại. Rủi ro nằm ở các đường tiền ít đi:
- link sàn cho Sale chưa có công thức tiền;
- Tài khoản trả trước khi thiếu tiền chưa có thứ tự trừ nợ và chưa có lối thoát;
- cách xuất hóa đơn và chi phí thuế của Hoa hồng sale chưa được đặt thành một đánh đổi;
- SM-2 và bảng "phần giữ lại" đếm sai với đơn có Sale;
- Mạng trực tiếp vẫn thu tiền và xuất hóa đơn được khi hình thức pháp lý của Chủ hệ thống chưa chốt.

Các lỗ này cần đóng trước khi viết story cho luồng tiền của Trụ cột 5.

## Decision-readiness — adequate

Các quyết định mới được nêu đúng là quyết định. Addendum §G.2 (bảng 2026-11-25/26) ghi phương án đã cân nhắc, phương án được chọn và rủi ro chấp nhận. §7, §9.3 và R-25, R-26 nói rõ "anh chấp nhận rủi ro", kèm điều kiện và người xem lại. Câu hỏi Q29 đến Q42 đều mở thật, có người chịu trách nhiệm, có cách trả lời và mốc xem lại. Ví dụ là Q29: "đọc nguyên văn CV 7403… rồi gửi công văn hỏi Cục Thuế".

Chỗ hụt: ba lựa chọn về tiền được trình bày như ba câu hỏi riêng, trong khi chúng ràng buộc nhau. Đó là cách xuất hóa đơn (Q31), rủi ro thu hộ, chi hộ (R-26) và việc không khấu trừ cho Sale (FR-96). Người ra quyết định chưa thấy được cái giá của tổ hợp mặc định hiện tại.

### Findings

- **[high] Đánh đổi giữa cách xuất hóa đơn, rủi ro thu hộ chi hộ và chi phí thuế của Hoa hồng sale chưa được nêu** (FR-111, FR-95, FR-96, §7 "Tài khoản trả trước", R-26, §13 Q23, Q31, Q35)
  - FR-111 mặc định "xuất trên tổng số tiền Nhà bán trả, gồm Hoa hồng gốc và Phí". §7 định khung tiền chi cho Sale là "nền tảng chi Hoa hồng sale bằng tiền của mình theo hợp đồng riêng với Sale". Hai câu này đi cùng nhau: xuất hóa đơn trên tổng tiền thì Hoa hồng gốc là doanh thu của nền tảng, và Hoa hồng sale là chi phí của nền tảng.
  - Khi đó, với đơn ở ví dụ 1 của FR-95, nền tảng ghi doanh thu 60.000đ nhưng chỉ giữ lại 10.000đ. Nếu khoản 50.000đ chi cho Sale cá nhân không đủ chứng từ để được trừ, thì thuế tính trên doanh thu 60.000đ có thể vượt 10.000đ biên lợi nhuận. Chứng từ không đủ là khả năng có thật, vì không khấu trừ và Hồ sơ Sale không có số định danh (xem Scope honesty).
  - Phương án ngược lại, xuất hóa đơn chỉ trên Phí, lại đưa Hoa hồng gốc về dạng tiền thu hộ để chi cho Sale. Đó chính là rủi ro R-26.
  - Q23 (kinh tế đơn vị) chỉ tính cho app hoàn tiền. Q31 ghi "hỏi tư vấn thuế", Q35 hỏi giá thị trường. Không câu nào nêu đánh đổi này. Biểu phí khởi điểm "20% Hoa hồng gốc" đang được chọn mà chưa tính thuế.
  - *Fix:*
    - Gộp Q31 và Q35 vào một câu hỏi "mô hình doanh thu và thuế của Mạng trực tiếp", kèm hai phương án. (a) Xuất hóa đơn trên tổng tiền: kéo theo chi phí thuế, cần chứng từ chi cho Sale. (b) Xuất hóa đơn trên Phí: kéo theo rủi ro thu hộ, chi hộ.
    - Thêm vào FR-95 một ví dụ có lời giải tính cả thuế ước tính cho mỗi phương án, ghi rõ là ước tính chờ kế toán xác nhận.
    - Ghi vào §9.3 ĐK-13 rằng biểu phí khởi điểm (FR-94) chỉ chốt sau khi chọn được (a) hoặc (b).

- **[medium] Hệ quả hồi tố của mặc định không khấu trừ chưa có phương án** (FR-96, FR-89, R-19, §9.3 ĐK-13)
  - R-19 giảm thiểu bằng mẫu khấu trừ "có sẵn để bật". Nhưng nếu cơ quan thuế trả lời rằng mạng affiliate phải khấu trừ thay, nghĩa vụ đó có thể áp cho cả các khoản đã chi.
  - FR-89 chỉ có quy tắc "Thuế đã khấu trừ không hoàn lại khi thu hồi". PRD không có báo cáo phơi nhiễm, tức tổng đã chi chưa khấu trừ theo Loại người nhận. PRD cũng không có cơ chế truy thu từ các kỳ chi sau, và Điều khoản Sale (FR-100) không có điều khoản cho phép việc đó.
  - *Fix:*
    - Thêm vào FR-74 báo cáo "đã chi chưa khấu trừ" theo Loại người nhận và năm, kèm số thuế ước tính theo từng mẫu của FR-96.
    - Thêm vào FR-100 một điều khoản tối thiểu: Sale đồng ý để nền tảng khấu trừ thuế truy thu vào Hoa hồng sale các kỳ sau, nếu cơ quan thuế yêu cầu.
    - Ghi phương án này vào cột giảm thiểu của R-19.

## Substance over theater — strong

Phần mới không có đồ trang trí.
- Hai nhân vật mới đều tác động tới quyết định. Chị Mai (UJ-9) dẫn tới Kiểm tra tích hợp, Tài khoản trả trước và ví dụ "60.000đ = 50.000đ + 10.000đ". Vy (UJ-10) dẫn tới *Chờ nhãn hàng thanh toán* và ngưỡng 200.000đ.
- Các NFR mới có ngưỡng cụ thể theo sản phẩm. NFR-16 có "p95 ≤ 150 ms, p99 ≤ 500 ms", "500 lượt click mỗi giây". NFR-17 lấy "p95 ≤ 2 giây" từ hạn 5 giây của Haravan. NFR-18 có "bộ kiểm thử truy cập chéo, chạy trước mỗi lần phát hành".
- FR-116 đưa ngưỡng gian lận có nguồn (CTC 5 và 15 giây, CVR theo kênh), không viết "chống gian lận hiệu quả".
- Khác biệt "không phải ví" được đẩy xuống tới từ ngữ giao diện (NFR-9, FR-109). Đây là yêu cầu thật, không phải văn mẫu.

Không có finding.

## Strategic coherence — adequate

Luận đề ở §1 là "người mua được trả lại một phần tiền và biết mình đang mua ở đâu có lợi nhất". Trụ cột 5 được thêm vào danh sách trụ cột, nhưng PRD chưa nói vì sao một mạng affiliate hai phía (tuyển Nhà bán, tuyển Sale) phục vụ luận đề đó, hay đây là một cược doanh thu riêng. Bộ chỉ số mới có điểm tốt: có SM-C7, SM-C8 và SM-C9 làm chỉ số đối trọng thật, và SM-15 đo trải nghiệm của Sale chứ không chỉ đếm hoạt động. Nhưng chỉ số chính SM-2 chưa được sửa cho dòng tiền mới.

### Findings

- **[high] SM-2 và các bảng "phần Chủ hệ thống giữ lại" tính sai với đơn có Sale** (§11 SM-2, FR-23, FR-73, §3 "Hoa hồng")
  - SM-2 định nghĩa: "Hoa hồng đã duyệt − phần chia cho Thành viên − Thưởng giới thiệu và khuyến mại". §3 nay định nghĩa: "Với Nhà bán trực tiếp, Hoa hồng là Hoa hồng gốc".
  - Với đơn có Sale, Hoa hồng gốc đi gần hết cho Sale, nhưng SM-2 không trừ Hoa hồng sale. Ở ví dụ 1 của FR-95, SM-2 sẽ đếm 50.000đ là doanh thu giữ lại, trong khi số đúng là 10.000đ.
  - FR-23 ("tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại") và FR-73 ("tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại") có cùng lỗi. Chỉ FR-95 có công thức đúng ("Tổng Nhà bán trả − Hoa hồng sale − tiền ghi cho Thành viên").
  - SM-1 ("Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên") cũng mơ hồ: Sale là một trạng thái của Thành viên, vậy đơn của Sale có được đếm không?
  - *Fix:*
    - Viết lại SM-2 theo công thức "Chủ hệ thống giữ lại" của FR-95. Tách SM-2 thành phần app hoàn tiền và phần Mạng trực tiếp, hoặc ghi rõ SM-13 là phần thứ hai.
    - Sửa FR-23 và FR-73 để dùng cùng công thức, có cột Hoa hồng sale.
    - Ghi rõ SM-1 chỉ đếm đơn có Sub_id loại Thành viên.

- **[medium] Trụ cột 5 chưa có luận đề riêng, và chưa có chỉ số nối nó với người mua** (§1, §2.1, §11 SM-10, SM-12 đến SM-16, R-10)
  - JTBD mới ở §2.1 là của Nhà bán trực tiếp và của Sale, không phải của người mua. Đường nối duy nhất với người mua là FR-114: Sản phẩm của Nhà bán trực tiếp hiện trong app.
  - SM-10 được gọi là thước đo "luận đề ở §1", nhưng không có bề mặt "Sản phẩm của Nhà bán trực tiếp". Không SM nào đo Thành viên có mua ở Nhà bán trực tiếp hay không.
  - R-10 (phạm vi lớn) chưa được cập nhật, dù Trụ cột 5 thêm 20 FR, hai cổng, hai Vai trò, plugin bốn nền tảng và hai luồng thu tiền.
  - *Fix:*
    - Thêm vào §1 một hoặc hai câu nêu cược của Trụ cột 5: nó là nguồn doanh thu thứ hai, hay là cách mở rộng độ phủ Nhà bán cho người mua.
    - Thêm vào SM-10 bề mặt "Nhà bán trực tiếp", hoặc thêm một SM về tỉ lệ đơn Sub_id Thành viên ở Mạng trực tiếp.
    - Cập nhật R-10 để nêu riêng khối lượng của Trụ cột 5, cùng các phần ra mắt ở trạng thái tắt (ĐK-12, ĐK-14, ĐK-15).

## Done-ness clarity — adequate

Phần lớn FR mới có hệ quả kiểm thử được, nhiều chỗ rất tốt:
- FR-95 có thứ tự tính và ba ví dụ có lời giải;
- FR-107 kiểm từng bước, có trạng thái "không áp dụng";
- FR-103 nêu khóa chống trùng và hành vi sau khi đơn bị khóa;
- FR-109 có công thức hoàn số dư.

Chỗ hụt là các đường tiền ngoại lệ. Ở đó engineer sẽ phải tự đoán, và lựa chọn của họ quyết định ai mất tiền.

### Findings

- **[high] Link sale cho Chương trình sàn chưa có công thức tiền** (FR-85, FR-94 "phạm vi", FR-95, FR-101, FR-112, FR-113)
  - FR-85 cho Owner bật cờ "Cho Sale lấy link", và yêu cầu "Owner phải khai quy tắc phí phía Sale cho Chương trình trước khi bật". Nhưng trường phạm vi của FR-94 không có cấp Chương trình: "mặc định → Lĩnh vực → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm → Hạng sale hoặc từng Sale".
  - FR-95 chỉ áp cho "mỗi Đơn ghi nhận của Mạng trực tiếp", và FR-112 cũng chỉ áp cho Mạng trực tiếp. Với một đơn Shopee qua Link sale, PRD không nói:
    - Hoa hồng sale bằng bao nhiêu phần Hoa hồng thực tế;
    - Trần hoa hồng và thu hồi của sàn được chuyển sang Sale thế nào;
    - Bút toán ở trạng thái nào trong lúc chờ sàn trả, vì *Chờ nhãn hàng thanh toán* chỉ định nghĩa cho Nhà bán trực tiếp;
    - Thời hạn khóa đơn có áp không.
  - Cờ này mặc định tắt (lựa chọn có chủ đích), nhưng Owner bật được kèm ghi chú "chấp nhận rủi ro". Vì vậy luồng này thuộc phạm vi xây dựng.
  - *Fix:*
    - Thêm vào FR-112, hoặc một FR mới, nhánh "đơn có Sub_id loại Sale ở Chương trình không thuộc Mạng trực tiếp", với công thức: Hoa hồng sale = Hoa hồng thực tế − Phí phía Sale.
    - Ghi rõ Điều kiện khả dụng theo FR-25 (kênh đã trả), thu hồi theo FR-26, và trạng thái hiển thị *chờ sàn trả*.
    - Thêm cấp Chương trình vào phạm vi của FR-94.
    - Thêm một ví dụ có lời giải vào FR-95.

- **[high] Tài khoản trả trước khi thiếu tiền: chưa có thứ tự trừ nợ và chưa có lối thoát cho Hoa hồng sale bị treo** (FR-109, FR-110, FR-113, R-27, SM-C9)
  - FR-109 ghi: "Phần còn dùng được không đủ để tạm giữ cho một đơn mới thì đơn vẫn được ghi nhận. Phần thiếu ghi vào Phải thu Nhà bán trực tiếp". Còn ba chỗ chưa định nghĩa:
    - Phải thu được ghi ngay lúc tạm giữ, dù đơn còn có thể bị hủy, hay lúc đơn Đã duyệt.
    - Khi Nhà bán nạp lại, khoản nạp trả Phải thu của đơn cũ trước, hay vào phần còn dùng được. FR-110 có quy tắc "phân bổ cho đơn cũ trước", nhưng chỉ cho Hợp đồng đối soát.
    - Nhà bán ngừng nạp thì sao. Cookie window tới 90 ngày (FR-99), nên đơn vẫn đổ về sau khi Chiến dịch tự dừng.
  - Lối thoát duy nhất trong PRD là hàng đợi xử lý nợ của FR-110 ("Hóa đơn quá hạn 90 ngày"). Hàng đợi này không áp cho Tài khoản trả trước, vì hình thức này không có hóa đơn đối soát. Hoa hồng sale của Nhà bán trả trước có thể nằm ở *Chờ nhãn hàng thanh toán* vô thời hạn. SM-C9 chỉ đo hiện tượng này, không xử lý nó.
  - *Fix:* thêm vào FR-109 ba hệ quả:
    - Phải thu chỉ ghi khi đơn Đã duyệt.
    - Khoản nạp trả Phải thu theo đơn cũ trước, rồi mới vào phần còn dùng được.
    - Phải thu của Tài khoản trả trước quá N ngày đi vào cùng hàng đợi xử lý nợ của FR-110, với cùng lựa chọn cho Hoa hồng sale. Cập nhật R-27 theo.

- **[medium] Phí không gắn đơn chưa có cách thu với Tài khoản trả trước** (FR-94, FR-109, FR-111, NFR-4)
  - FR-94 có thuê bao, Phí tối thiểu tháng, Phí mở tài khoản và Phí hiển thị nổi bật, và ghi "Mức tối thiểu tháng áp ở hóa đơn tháng (FR-111)". Nhưng Nhà bán dùng Tài khoản trả trước không có hóa đơn tháng. FR-111 cho họ "bảng kê sử dụng" và hóa đơn theo lần nạp.
  - PRD không nói các Phí này có được trừ vào Số dư trả trước không. Nếu có, chúng đã được xuất hóa đơn ở lần nạp hay cần hóa đơn riêng.
  - Công thức đối chiếu của NFR-4 ("khoản nạp đã khớp − Phí nạp tiền − số đã trừ ± Giao dịch bù trừ − số đã hoàn") không có dòng cho các Phí này.
  - *Fix:*
    - Thêm vào FR-109 hệ quả: Phí không gắn đơn được trừ vào phần còn dùng được ở thời điểm của sự kiện. Không đủ tiền thì phần thiếu ghi vào Phải thu Nhà bán trực tiếp.
    - Ghi rõ trong FR-111 cách hóa đơn cho các khoản này.
    - Bổ sung dòng tương ứng vào công thức đối chiếu của NFR-4.

- **[medium] Mâu thuẫn về Phí trên đơn có `channel` là mạng khác hoặc ngoài cookie window** (FR-102, FR-112)
  - FR-102 ghi: "`channel` là một mạng khác thì đơn được ghi nhận, nhưng không tính Hoa hồng gốc và Phí trên đơn".
  - FR-112 ghi: "Mọi trường hợp đều tính Phí phía Nhà bán". Hệ quả cuối của FR-112 chỉ nói "Hoa hồng gốc bằng 0 và không có Bút toán", không nói Phí bằng 0.
  - Với Phí dịch vụ tính theo % GMV, hai cách đọc cho hai số tiền khác nhau trên hóa đơn của Nhà bán.
  - *Fix:* sửa FR-112 thành "Mọi đơn được tính Hoa hồng gốc đều tính Phí phía Nhà bán", và thêm vào hệ quả cuối "Phí trên đơn bằng 0". Ghi cách xử lý tương tự cho Đơn chưa quy được.

- **[medium] Tự duyệt tắt thì đơn quá hạn không bao giờ bị khóa, và Nhà bán hủy được vô thời hạn** (FR-108, §3 "Thời hạn khóa đơn")
  - FR-108 ghi: với "cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn 'quá hạn duyệt'". Sau 14 ngày, Chiến dịch bị *Nền tảng tạm dừng*. Nhưng các đơn đó vẫn chưa khóa.
  - Theo §3, "Trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn". Như vậy Nhà bán có thể hủy đơn đã quá hạn bất cứ lúc nào, không qua Giao dịch bù trừ. Trần 90 ngày của Thời hạn khóa đơn mất tác dụng.
  - *Fix:* thêm vào FR-108 hệ quả: sau Thời hạn khóa đơn, đơn chưa xử lý chỉ hủy hoặc sửa được khi Quản lý Nhà bán trực tiếp duyệt kèm bằng chứng. Hoặc đơn tự khóa ở mốc 90 ngày, bất kể cờ tự duyệt.

- **[medium] Hệ quả khi Chương trình của Nhà bán trực tiếp tạm dừng, hoặc khi tắt công tắc Mạng trực tiếp, chưa được định nghĩa** (FR-92, FR-91, FR-97)
  - FR-97 ghi Nhà bán vi phạm thì "Chương trình chuyển sang *Tạm dừng* và chịu các hệ quả ở FR-92". Nhưng bảng của FR-92 chỉ có Bút toán, Lượt chuyển đổi, Bài đăng, Cảnh báo giá, Deal và Cửa hàng hoàn tiền. Bảng không có dòng cho Link sale, Mã sale, Chiến dịch, Hoa hồng sale đang chờ, phần tạm giữ và Số dư trả trước.
  - FR-91 liệt kê công tắc "Mạng trực tiếp", nhưng không nói khi tắt thì Điểm nhận click còn chuyển hướng không, và đơn đang mở xử lý ra sao.
  - Theo câu đầu của FR-91, Super Admin cũng tắt được công tắc này. Chỉ công tắc Tài khoản trả trước và eKYC Sale được giới hạn cho Owner.
  - *Fix:*
    - Thêm vào bảng FR-92 các dòng cho đối tượng của Mạng trực tiếp.
    - Thêm vào FR-91 hệ quả khi tắt Mạng trực tiếp: Link sale vẫn chuyển hướng nhưng không tính tiền, đơn trong cookie window vẫn ghi nhận, và Hoa hồng sale cùng tạm giữ đi theo FR-92.
    - Giới hạn công tắc Mạng trực tiếp cho Owner.

- **[medium] Phạm vi của cờ chặn chi và khóa giữa Thành viên và Sale còn mơ hồ** (FR-28 danh sách loại trừ, FR-70, FR-72, FR-100, §3 "Sổ hoa hồng sale")
  - §3 ghi các quy tắc ở §5.7 "cũng áp cho Sale và Sổ hoa hồng sale, trừ khi ghi khác". Nhưng một người có hai Sổ, và PRD không nói các trường hợp sau ảnh hưởng tới sổ nào:
    - Sale bị khóa (FR-100): Sổ hoàn tiền của cùng người có bị chặn chi không?
    - Thành viên bị khóa (FR-72): Sổ hoa hồng sale có bị chặn không?
    - Cờ chặn chi do trùng số điện thoại giữa hai Hồ sơ Sale (FR-70): cờ áp cho một Sổ hay cả hai?
  - *Fix:* thêm vào FR-100 một bảng nhỏ "sự kiện × Sổ bị ảnh hưởng" cho khóa tạm, khóa vĩnh viễn, cờ chặn chi và Tài khoản nhận tiền "cần kiểm tra".

- **[medium] Tranh chấp giữa Sale và Nhà bán trực tiếp chưa có quy trình, và FR-66, FR-67 chưa được cập nhật** (FR-66, FR-67, FR-106, §4.2 "Quản lý Nhà bán trực tiếp")
  - FR-106 cho Sale gửi Khiếu nại "đơn bị hủy sai", và giao "Quản lý Nhà bán trực tiếp xử lý tranh chấp với Nhà bán".
  - Nhưng FR-67 vẫn giao Khiếu nại cho CSKH và Kế toán, và ghi "Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate". Với Mạng trực tiếp, "kênh" chính là Nhà bán, bên bị khiếu nại. Vì vậy loại "đơn không được ghi nhận" của Sale không xử lý được theo FR-67.
  - PRD không có SLA, không có quy định về bằng chứng, và không nói kết quả buộc Nhà bán thế nào (đề xuất Giao dịch bù trừ thay Nhà bán?).
  - Nhà bán trực tiếp cũng không có kênh khiếu nại về Phí, hóa đơn hay đơn bị gắn cờ.
  - *Fix:*
    - Thêm vào FR-67 nhánh Mạng trực tiếp: Khiếu nại về đơn của Mạng trực tiếp chuyển cho Quản lý Nhà bán trực tiếp. Bằng chứng gồm lượt click theo `click_id`, mã đơn và ảnh xác nhận đơn.
    - Kết luận "Sale đúng" thì Quản lý Nhà bán trực tiếp đề xuất Giao dịch bù trừ hoặc ghi đơn, theo ma trận ở §4.2.
    - Thêm vào FR-98 mục Khiếu nại cho Nhà bán.

- **[medium] Gian lận của Sale phát hiện sau khi khóa đơn: tiền Nhà bán đã trả chưa có hướng xử lý, và chưa có quy tắc phát hiện tự mua** (FR-116, FR-72, FR-108, R-28, addendum §K.7)
  - FR-116 ghi "Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72", tức "giữ để chi, hoặc hủy theo điều khoản". Nếu hủy, Tổng Nhà bán trả của các đơn gian lận vẫn nằm ở nền tảng. PRD không nói số đó được hoàn cho Nhà bán, hay thành doanh thu.
  - FR-108 chỉ cho Nhà bán khởi tạo Giao dịch bù trừ, không cho nền tảng khởi tạo khi Kiểm soát rủi ro phát hiện gian lận.
  - R-28 nêu "tự mua rồi hủy", và FR-100 cấm "tự mua để lấy hoa hồng". Nhưng FR-116 không có quy tắc nào bắt việc này. Addendum §K.7 đã gợi ý tín hiệu: Nhà bán gửi mã băm số điện thoại người mua, để so với Hồ sơ Sale.
  - *Fix:*
    - Thêm vào FR-116 hệ quả: đơn bị kết luận gian lận sau khóa thì nền tảng tạo Giao dịch bù trừ hoàn Hoa hồng gốc cho Nhà bán. Phí được hoàn theo cờ "hoàn được".
    - Thêm quy tắc "tự mua": trùng số điện thoại băm của người mua với Sale, hoặc trùng dấu vết thiết bị giữa lượt click và phiên đăng nhập của Sale. Thêm trường băm tùy chọn vào K.1.

## Scope honesty — adequate

§9.2 và §9.3 làm tốt việc của mình:
- eKYC Sale, ứng trước Hoa hồng sale, plugin Nhanh.vn và KiotViet, và trung gian thanh toán được ghi rõ là ngoài phạm vi.
- Mỗi Điều kiện ra mắt mới có "Hệ quả khi chưa đạt".
- Chỉ mục giả định đã được bổ sung đầy đủ cho phần mới. Kiểm thử ngẫu nhiên các tag ở FR-97 đến FR-116, FR-94 đến FR-96 và NFR-16, NFR-17 không thấy tag nào thiếu trong chỉ mục.

Chỗ hụt: hai hệ quả của lựa chọn có chủ đích bị bỏ ngỏ mà không nói ra, và mật độ giả định về tiền của Trụ cột 5 cao so với mức rủi ro.

### Findings

- **[high] Hồ sơ Sale cá nhân không có số định danh để kê khai thuế** (FR-100, FR-74, FR-96, §13 Q2, addendum §K.6)
  - FR-100 chỉ thu "họ tên, số điện thoại và email". Chỉ "Hộ kinh doanh và doanh nghiệp khai thêm tên và mã số thuế". Sale cá nhân không khai CCCD hay mã số thuế.
  - Chính sách thuế mặc định không khấu trừ dựa vào việc "lưu bảng kê và chứng từ chuyển khoản" (FR-96, §7). Nhưng bảng kê của FR-74 chỉ có "người nhận, Loại người nhận, số tiền chi…", không có số định danh. Addendum §K.6 ghi AccessTrade cần "CCCD, MST và hợp đồng điện tử" để trả publisher.
  - Câu hỏi về định danh ở Q2 chỉ nhắc cho Thành viên. Việc này độc lập với quyết định chưa eKYC: đây là số tự khai, không phải xác thực.
  - *Fix:*
    - Thêm vào FR-100 trường CCCD hoặc mã số thuế cá nhân cho Sale cá nhân. Trường này bắt buộc trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale, và được coi là dữ liệu nhạy cảm theo NFR-5.
    - Thêm trường đó vào bảng kê ở FR-74.
    - Mở rộng Q29 để hỏi kế toán bộ trường tối thiểu của bảng kê.

- **[high] Hình thức pháp lý của Chủ hệ thống không chặn việc Mạng trực tiếp thu tiền và xuất hóa đơn** (§9.3 ĐK-4, ĐK-6, FR-109 đến FR-111, §13 Q3, Q36)
  - ĐK-4 gắn Q3 (hình thức pháp lý của Chủ hệ thống), nhưng hệ quả khi chưa đạt chỉ là "công tắc Yêu cầu chi trả tắt". ĐK-6 chỉ chặn ra mắt công khai theo phân loại ở Luật 122/2025.
  - Trong khi đó, Mạng trực tiếp ký Hợp đồng đối soát, nhận tiền nạp và xuất hóa đơn điện tử (FR-111) dưới tên Chủ hệ thống. Theo PRD hiện tại, các việc này chạy được khi ĐK-6 đã đạt mà Q3 chưa có kết luận. Kết quả là nền tảng thu tiền của Nhà bán nhưng không chi được cho Sale.
  - Q36 đã nhận ra cùng vấn đề cho MCN ("MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh, nên cần chốt cùng §13 Q3"), nhưng chưa áp sang việc thu tiền.
  - *Fix:* thêm vào cột "Phạm vi bị chặn" của ĐK-4 dòng "Mạng trực tiếp: nhận tiền nạp, Hợp đồng đối soát, hóa đơn (FR-109 đến FR-111)". Chưa đạt thì công tắc Mạng trực tiếp tắt, hoặc Nhà bán trực tiếp giữ ở *Thử nghiệm nội bộ*.

- **[medium] Nhà bán trực tiếp không chọn được có nhận traffic từ app hoàn tiền và Social Publisher hay không** (FR-99, FR-112, FR-114)
  - FR-99 cho Nhà bán đặt "giới hạn nguồn traffic, ví dụ cấm brand bidding hay cấm trang coupon". Nhưng giới hạn này chỉ áp cho Sale.
  - FR-114 đưa mọi Sản phẩm của Nhà bán trực tiếp vào app "như Sản phẩm của mọi Nhà bán khác", và FR-112 thu Tổng Nhà bán trả cho cả đơn Sub_id Thành viên, Bài đăng và khách.
  - Nhà bán không có cách nào loại kênh cashback của chính nền tảng, dù đây là loại traffic nhãn hàng thường muốn kiểm soát. Họ có thể phải trả hoa hồng cho khách quen của mình. PRD không ghi đây là quyết định hay là chỗ bị bỏ sót.
  - *Fix:* thêm vào Chiến dịch (FR-99) các cờ "cho app hoàn tiền", "cho Social Publisher" và "cho Sale", mặc định bật. Hoặc ghi rõ ở §5.19 rằng tham gia Mạng trực tiếp là chấp nhận mọi kênh của nền tảng, và đưa điều đó vào Điều khoản Nhà bán trực tiếp (FR-115).

- **[low] Mật độ giả định về tiền của Trụ cột 5 cao, nhưng danh sách cần chốt chưa bao gồm chúng** (§14 "Bổ sung ngày 2026-11-26", §13 Q24, Q42)
  - Phần mới thêm khoảng 40 `[ASSUMPTION]`. Nhiều giả định quyết định ai trả tiền:
    - `channel` thiếu thì tính cho Mạng trực tiếp (FR-102);
    - Mã sale thắng `click_id` (FR-102);
    - hóa đơn trên tổng tiền (FR-111);
    - thanh toán thiếu phân bổ cho đơn cũ (FR-110);
    - ngưỡng 7 ngày của FR-109.
  - Q42 gom được ba giả định, còn Q24 ("Chốt mục tiêu SM và các giả định…") chưa nhắc tới Trụ cột 5.
  - *Fix:* mở rộng Q24, hoặc Q42, thành danh sách giả định tiền của Trụ cột 5 phải chốt trước khi viết tiêu chí chấp nhận cho epic §5.19.

## Downstream usability — adequate

Thuật ngữ của phần mới rất chặt:
- §3 có cả một nhóm "Mạng affiliate trực tiếp";
- các tên dễ nhầm được phân định rõ: "Mạng trực tiếp" khác "kênh affiliate trực tiếp", và "Tài khoản trả trước" không gọi là "ví";
- *Chờ nhãn hàng thanh toán* được ghi chú vì sao giữ chữ "nhãn hàng".

ID liền mạch, chỉ mục FR theo mục (§5) đã cập nhật. Chỗ hụt là một số mục cũ chưa được kéo theo phần mới, nên nếu trích riêng các mục đó sẽ ra mô hình cũ. Ví dụ là FR-66, FR-67 và FR-92 ở trên, cùng các mục dưới đây.

### Findings

- **[low] Mô tả Vai trò và cấu hình đội tối thiểu ở §4.2 chưa cập nhật cho Trụ cột 5** (§4.2 bảng Vai trò, §4.2 "Cấu hình đội tối thiểu")
  - Quản lý chính sách vẫn được mô tả là soạn "Chính sách hoàn tiền và Chính sách giới thiệu", trong khi FR-94 và ma trận bổ sung giao thêm Chính sách phí.
  - Câu "một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả" không còn đủ. Đề xuất Giao dịch bù trừ chỉ Quản lý Nhà bán trực tiếp làm được. Đề xuất Hạn mức công nợ và khớp tay khoản nạp chỉ Kế toán công nợ làm được.
  - *Fix:* sửa mô tả Vai trò Quản lý chính sách. Thêm vào cấu hình đội tối thiểu: với Mạng trực tiếp, cần thêm tài khoản Quản lý Nhà bán trực tiếp và Kế toán công nợ, cùng một người giữ được, kèm ghi chú rằng lớp bảo vệ thật là đối chiếu sao kê tài khoản nhận tiền nạp.

- **[low] Báo cáo luân chuyển và đối chiếu hằng ngày chưa có Phải trả Sale và Phải thu Nhà bán trực tiếp** (FR-74, NFR-4)
  - FR-74 chỉ có "báo cáo luân chuyển Phải trả Thành viên theo kỳ".
  - Tác vụ đối chiếu của NFR-4 khớp Sổ hoàn tiền với Phải trả Thành viên, và khớp Số dư trả trước. Tác vụ này không khớp tổng các Sổ hoa hồng sale với tài khoản Phải trả Sale, và không khớp Phải thu Nhà bán trực tiếp với hóa đơn chưa thanh toán.
  - *Fix:* thêm hai dòng đối chiếu vào NFR-4, và một báo cáo luân chuyển Phải trả Sale vào FR-74.

## Shape fit — strong

PRD có nhiều bên liên quan và hai cổng mới cho người ngoài. UJ có nhân vật được đặt tên và mang bối cảnh ngay trong hành trình (chị Mai, Vy), có nhánh ngoại lệ chạm đúng luồng tiền. §4.4 tách tác nhân của Cổng Nhà bán thành một bảng riêng. Hình thức của PRD khớp với sản phẩm.

### Findings

- **[low] Phụ thuộc của UJ-9 thiếu ĐK-12, và chưa có hành trình cho phía vận hành của Mạng trực tiếp** (§2.3 UJ-9, UJ-10, §9.3 ĐK-12)
  - UJ-9 chọn Tài khoản trả trước nhưng chỉ ghi phụ thuộc "ứng dụng Haravan… (FR-104, §9.3 ĐK-15)". Tài khoản trả trước tắt cho tới khi có ý kiến pháp lý (ĐK-12).
  - Chưa có UJ nào cho Kế toán công nợ (khớp khoản nạp, hóa đơn quá hạn) hay Quản lý Nhà bán trực tiếp (tranh chấp đơn), dù đây là nơi tách quyền mới được áp dụng.
  - *Fix:* thêm ĐK-12 vào phụ thuộc của UJ-9. Cân nhắc thêm một UJ ngắn cho tranh chấp đơn hoặc nợ quá hạn, dùng Vai trò ở ma trận bổ sung.

## Mechanical notes

- **ID liền mạch.** UJ-1 đến UJ-10, NFR-1 đến NFR-18, R-1 đến R-31, SM-1 đến SM-16, SM-C1 đến SM-C9, Q1 đến Q42 đều liên tục. FR-94 đến FR-96 nằm ở §5.8 và FR-116 nằm ở §5.17, đúng như chỉ mục FR theo mục. Việc bỏ ĐK-2 có giải thích. Các tham chiếu chéo đã kiểm đều trỏ đúng mục: SM-C7 ở R-27, Q23 và Q35 ở SM-13, addendum §K ở FR-103 và FR-104, ĐK-15 ở UJ-9.
- **Lệch thuật ngữ nhỏ.**
  - FR-94 định nghĩa "giá trị đơn (GMV, tức Giá trị thuần của đơn)". Bảng loại Phí và biểu phí sau đó dùng "% GMV". GMV thường hiểu là giá trị gộp, nên nên dùng thẳng "Giá trị thuần" để tránh kiến trúc hiểu sai cơ sở tính.
  - FR-28 dùng "cho Thành viên đó" ở cả chỗ áp cho Sổ hoa hồng sale. Có thể chấp nhận nhờ quy tắc ở §3, nhưng dễ đọc sai khi trích riêng FR-28.
- **Chỉ mục giả định.** Phần bổ sung ngày 2026-11-26 được đối chiếu hai chiều với các tag inline ở §3, §4, §5.8, §5.19, NFR-16, NFR-17 và §11. Không thấy tag nào thiếu trong chỉ mục, và không thấy mục chỉ mục nào thiếu tag inline.
- **Tiêu đề FR-89.** Tiêu đề FR-89 vẫn đứng ở §5.7, còn nội dung định nghĩa nằm ở FR-96 (§5.8). Câu "FR-89 giữ số cũ" là ghi chú lịch sử. Nên chuyển nó vào addendum §G để FR-89 đọc độc lập được.
