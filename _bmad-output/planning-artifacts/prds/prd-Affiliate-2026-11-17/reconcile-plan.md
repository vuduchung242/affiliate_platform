---
title: Đối chiếu plan.md với PRD
created: 2026-11-18
input: plan.md (bản cập nhật 2026-11-18) và plan.backup-2026-11-17.md
target: prd.md, addendum.md, .memlog.md (cùng thư mục)
---

# Đối chiếu plan.md với PRD

## Phạm vi và cách làm

- **Đầu vào:**
  - `plan.md`: 360 dòng, bản cập nhật 2026-11-18.
  - `plan.backup-2026-11-17.md`: 256 dòng, bản gốc.
- **Đối chiếu với:** `prd.md` (đọc toàn bộ, tới §14), `addendum.md` và `.memlog.md`.
- Số dòng ghi `L…` là số dòng trong `plan.md`. Số dòng ghi `B-L…` là số dòng trong bản backup. Số dòng PRD ghi `PRD L…`.
- Những chỗ lệch đã có quyết định hoặc giả định trong memlog thì không tính là lỗ hổng. Các chỗ này được liệt kê ở cuối tài liệu.

**Tổng số lỗ hổng:** 26.
- Cao: 3.
- Trung bình: 10.
- Thấp: 13.

---

## A. Mức cao

### G-01. Bài review phải do người thật viết: PRD làm mất ý này

- **Plan:**
  - L152: "Biên tập viên viết bài review: cảm nhận, điểm mạnh và yếu, phù hợp với ai, so sánh giá. **Không chép nguyên mô tả của shop.**"
  - L153: "AI có thể gợi ý bản nháp đầu tiên, nhưng **người viết luôn chỉnh sửa và chịu trách nhiệm**."
  - L188: "người đăng phải đã dùng hoặc hiểu sản phẩm, và đây là một lý do nữa để **bài phải do người thật viết**."
  - L146: "Luật Quảng cáo 75/2025 buộc người đăng chịu trách nhiệm về nội dung."
- **PRD đang có:**
  - FR-50 (PRD L703–712) có AI làm mượt và "Gợi ý bản nháp đầu tiên", nhưng không có yêu cầu nào buộc người viết phải chỉnh sửa bản nháp AI.
  - Không có cấu trúc nội dung review: cảm nhận, điểm mạnh và yếu, phù hợp với ai, so sánh giá.
  - Không kiểm tra việc chép nguyên mô tả của shop.
  - Không có bước người viết xác nhận chịu trách nhiệm.
  - Q11 (PRD L1689) chỉ nêu câu hỏi "người có ảnh hưởng", bỏ mất hệ quả "bài phải do người thật viết".
- **Vì sao quan trọng:**
  - Đây là ý định tính cốt lõi của Trụ cột 4: review thật, không phải đăng lại nội dung bán hàng.
  - Ý này cũng là một biện pháp giảm thiểu cho R-11 và R-13: Meta và TikTok hạ phân phối nội dung không nguyên bản, và FR-78 lại cho dùng lại video của shop.
  - Theo cấu trúc FR hiện tại, một bài 100% do AI viết từ mô tả shop vẫn qua được mọi hệ quả kiểm thử.
- **Mức độ:** Cao.
- **Đề xuất:** Sửa PRD, thêm vào FR-50 hoặc FR-51:
  - Mẫu soạn bài có các mục gợi ý theo plan L152.
  - Cảnh báo khi caption trùng mô tả shop quá ngưỡng cấu hình.
  - Không cho gửi duyệt bản nháp AI chưa được người viết chỉnh sửa.
  - Người viết xác nhận "đã dùng hoặc tìm hiểu sản phẩm và chịu trách nhiệm nội dung" khi gửi duyệt, và xác nhận này được ghi vào Nhật ký kiểm toán.

### G-02. Mỹ phẩm bị chặn ở Social Publisher theo plan, nhưng FR-64 lại cho phép

- **Plan:** L158: "Ngành hàng đặc biệt: **mỹ phẩm**, thực phẩm chức năng, thiết bị y tế, thuốc bị **chặn ở bản đầu** (NĐ 342/2025 có quy định quảng cáo riêng)."
- **PRD đang có:**
  - FR-49 (PRD L672) chặn mỹ phẩm, thực phẩm chức năng, thiết bị y tế và thuốc khi chọn Sản phẩm cho Bài đăng. Khớp với plan.
  - FR-64 (PRD L1209, L1213) nói FR-49 dùng danh sách chặn của FR-64. Nhưng danh sách khởi tạo của FR-64 ghi "**Mỹ phẩm và thực phẩm thường: Cho phép kèm kiểm tra giấy tờ công bố**".
  - Như vậy PRD tự mâu thuẫn. PRD cũng không tách rõ hai việc: chặn trên mọi bề mặt (FR-64) và chặn riêng ở Social Publisher. Hồ sơ pháp lý có trường "có cho dùng Social Publisher không" (FR-84, PRD L1274), nhưng giá trị mặc định cho mỹ phẩm không được ghi.
  - Memlog không có quyết định nào mở mỹ phẩm cho Social Publisher.
- **Mức độ:** Cao. Đây là ràng buộc pháp lý quảng cáo, và người làm theo hai FR này sẽ ra hai kết quả khác nhau.
- **Đề xuất:** Sửa PRD.
  - FR-64 tách hai danh sách: "chặn toàn nền tảng" và "chặn ở Social Publisher".
  - Mỹ phẩm, thực phẩm chức năng, thiết bị y tế và thuốc mặc định nằm trong danh sách chặn ở Social Publisher.
  - Mỹ phẩm vẫn có thể "Cho phép kèm kiểm tra" ở Deal và so sánh giá.

### G-03. Bài đăng dùng link chế độ (b) không quy được đơn về Bài đăng, nên A/B test và báo cáo theo bài bị hỏng

- **Plan:**
  - L164–166: hai chế độ link cho phép A/B test. Chế độ (b) "Link về trang sản phẩm trên web: hiện 'Đăng nhập để được hoàn X đồng'".
  - L185: "Thống kê **click, đơn hàng, hoa hồng theo từng bài**… (đối soát qua sub_id)".
- **PRD đang có:**
  - FR-53 (PRD L736–741) có hai chế độ và yêu cầu "Báo cáo tách riêng hai nhánh".
  - FR-56 (PRD L776) chỉ quy Hoa hồng cho Bài đăng qua "Đơn ghi nhận có Sub_id của Bài đăng đó".
  - Với chế độ (b), người xem vào web rồi bấm mua:
    - Thành viên nhận Link hoàn tiền mang Sub_id của chính họ (FR-8).
    - Khách nhận link mang mã của Chủ hệ thống, không có Sub_id (FR-8, PRD L438).
    - Trong cả hai trường hợp, đơn không mang Sub_id của Bài đăng.
  - Lượt chuyển đổi (PRD L436) không lưu Bài đăng nguồn.
  - PRD không nói click của Bài đăng được đo từ đâu.
- **Mức độ:** Cao. Ở chế độ (b), FR-56 luôn ra 0 đơn, nên A/B test ở L164 vô nghĩa. Chế độ (b) là phễu chính để kéo người dùng về hệ thống.
- **Đề xuất:** Sửa PRD, ở FR-8, FR-53 và FR-56:
  - Lượt chuyển đổi lưu nguồn giới thiệu, ví dụ mã Bài đăng lấy từ tham số trên trang Sản phẩm.
  - FR-56 quy đơn của chế độ (b) về Bài đăng qua Lượt chuyển đổi gốc.
  - Ghi rõ nguồn số click: click trên trang web, hoặc báo cáo click của kênh affiliate.
  - Phần cơ chế kỹ thuật đưa vào addendum §D.

---

## B. Mức trung bình

### G-04. "Chế độ đội nhỏ" làm thủng nguyên tắc tách quyền tuyệt đối của plan

- **Plan:**
  - L204: "Hệ thống **bắt buộc tách quyền**: người soạn không tự duyệt, người xác minh không tự phê duyệt."
  - L112: "Người xác minh và người phê duyệt phải là hai người khác nhau."
- **PRD đang có:** §4.2 (PRD L299) thêm ngoại lệ: Owner duy nhất được tự duyệt Chính sách khi bật "chế độ đội nhỏ". Ngoại lệ này gắn tag `[ASSUMPTION]` nhưng **memlog không ghi**. §14 có ghi giả định này.
- **Mức độ:** Trung bình. Chính sách quyết định số tiền ghi cho Thành viên.
- **Đề xuất:** Sửa PRD:
  - Hỏi anh Hung có chấp nhận ngoại lệ này không, rồi ghi quyết định vào memlog.
  - Nếu giữ, giới hạn ngoại lệ: chỉ bật được khi hệ thống có đúng một Owner, và tự tắt khi có thêm Quản lý chính sách.

### G-05. Cách tính thưởng giới thiệu kiểu (b) lệch so với plan

- **Plan:**
  - L123: "người giới thiệu nhận **hoa hồng của đơn đầu tiên** của bạn bè".
  - Memlog L15 ghi cùng ý: "referrer gets referee's first commission".
- **PRD đang có:**
  - FR-33(b) (PRD L960): thưởng bằng "toàn bộ hoặc một tỉ lệ của **phần Hoa hồng Chủ hệ thống giữ lại**".
  - FR-33(c) lại tính trên "Hoa hồng affiliate mà Chủ hệ thống nhận được", tức là trên tổng Hoa hồng.
  - Memlog L20 chỉ nói *nguồn tiền* thưởng lấy từ phần Chủ hệ thống giữ lại. Memlog không nói *cơ sở tính* của quy tắc (b) phải đổi.
- **Mức độ:** Trung bình. Với cùng một đơn, số thưởng chênh 2–4 lần tùy cơ sở tính, và hai quy tắc (b), (c) dùng hai cơ sở khác nhau.
- **Đề xuất:** Sửa PRD. Cho chọn cơ sở tính trong tham số quy tắc: tổng Hoa hồng hoặc phần giữ lại. Giữ trần là phần giữ lại để không lỗ. Xác nhận lại với anh Hung.

### G-06. FR-49 nới điều kiện "không cào trang" của Social Publisher

- **Plan:** L148: "Bước 1: Chọn sản phẩm & lấy dữ liệu (**qua API affiliate, không cào trang**)".
- **PRD đang có:**
  - FR-49 (PRD L668) lấy dữ liệu "từ kênh affiliate chính thức **hoặc Nguồn dữ liệu**".
  - Nguồn dữ liệu bao gồm cả các nguồn không chính thức, ví dụ API không chính thức của Tiki hay endpoint flash sale của Shopee (§4.3).
  - Addendum §G (L173) khẳng định "dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49)", nhưng chữ trong FR-49 không nói vậy.
- **Mức độ:** Trung bình. Media và dữ liệu trong Bài đăng là nội dung công khai. Lấy từ nguồn vi phạm điều khoản làm tăng rủi ro R-1 và R-13.
- **Đề xuất:** Sửa PRD. FR-49 chỉ cho lấy dữ liệu và media cho Bài đăng từ Nguồn dữ liệu được đánh dấu "chính thức".

### G-07. "Ghi nguồn từng media" chưa rõ có hiện công khai hay không

- **Plan:** L138: "Được dùng lại video và ảnh của shop, giữ nguyên bản… **Ghi nguồn từng media.**"
- **PRD đang có:**
  - FR-78 (PRD L680) chỉ ghi nguồn trong bản xem trước và Nhật ký kiểm toán. Không có yêu cầu ghi nguồn trên Bài đăng được đăng, ví dụ "Video: shop X trên Shopee".
  - §7 (PRD L1564) nói "dùng lại nguyên bản và ghi nguồn", gây hiểu là có ghi nguồn công khai.
- **Mức độ:** Trung bình. Ghi nguồn công khai là một biện pháp giảm thiểu cho R-13, rủi ro ở mức Cao.
- **Đề xuất:** Sửa PRD, FR-78:
  - Thêm dòng ghi nguồn trong caption. Dòng này do hệ thống tự gắn, giống Nhãn bắt buộc.
  - Mỗi Nhà bán cấu hình được có bật dòng này hay không.

### G-08. Chưa có cơ chế "link ở bio" cho Instagram

- **Plan:** L169: "Instagram: link trong caption không bấm được. **Đặt link ở bio hoặc Story**, hoặc dùng công cụ affiliate Shopee trên Instagram".
- **PRD đang có:**
  - FR-53 (PRD L744) ghi "Instagram: link ở bio hoặc Story".
  - Bio chỉ có một link. Hệ thống cần một trang tổng hợp, kiểu "link in bio", liệt kê các Bài đăng gần đây kèm link mua. PRD không có tính năng hay FR nào cho trang này.
  - Theo hiểu biết chung về Instagram API, link trong Story và bio cũng không đặt được qua Content Publishing API.
- **Mức độ:** Trung bình. Thiếu trang này thì Bài đăng Instagram không có đường dẫn mua, và không đo được hiệu quả (FR-56).
- **Đề xuất:**
  - Sửa PRD: thêm hệ quả cho FR-53 hoặc FR mới về "Trang link Instagram". Trang này tự cập nhật khi Bài đăng Instagram được đăng, và mỗi mục mang mã Bài đăng (liên quan G-03).
  - Đưa chi tiết giới hạn API của Instagram vào addendum §E.

### G-09. "Sản phẩm nổi bật" và trang chủ của web chưa có FR

- **Plan:**
  - L211: "Deal hot **và sản phẩm nổi bật**: chọn, ghim, sắp xếp, đặt thời gian hiển thị. Ẩn ngay khi sản phẩm hết hàng hoặc đổi giá."
  - L264: "Fast SPA **Tabs**".
- **PRD đang có:**
  - "Sản phẩm nổi bật" xuất hiện trong trách nhiệm của Admin vận hành và Biên tập viên (§4.2, PRD L259–260).
  - Không FR nào định nghĩa Sản phẩm nổi bật: hiện ở đâu, ghim ra sao, tự ẩn thế nào. FR-15 chỉ nói về Deal.
  - PRD cũng không mô tả trang chủ hay các tab chính của web Thành viên. Banner có trong FR-63 nhưng chưa có chỗ để hiển thị.
- **Mức độ:** Trung bình. Màn hình này là điểm vào của 4 trụ cột. Bước `bmad-ux` sẽ phải tự đoán.
- **Đề xuất:** Sửa PRD:
  - Thêm FR "Sản phẩm nổi bật" theo khuôn FR-15 và FR-14.
  - Thêm mô tả ngắn về khung điều hướng chính, ví dụ các tab: Dán link, Deal, So sánh, Voucher, Sổ hoàn tiền.

### G-10. Yêu cầu chi trả đang mở khi Thành viên đổi Tài khoản nhận tiền

- **Plan:** L100: "Đổi tài khoản ngân hàng phải xác thực lại bằng OTP và **chờ 48 giờ mới được chi trả tới tài khoản mới**."
- **PRD đang có:**
  - FR-3 (PRD L366) chỉ chặn *tạo* Yêu cầu chi trả mới trong 48 giờ.
  - PRD không xử lý trường hợp đã có yêu cầu ở trạng thái Mới hoặc Đã xác minh trước khi đổi tài khoản. File chuyển khoản và mã QR (FR-30) có thể dùng tài khoản mới ngay.
- **Mức độ:** Trung bình. Đây đúng là kịch bản chiếm đoạt tài khoản mà thời gian chờ 48 giờ muốn chặn.
- **Đề xuất:** Sửa PRD, FR-3 hoặc FR-29:
  - Mỗi Yêu cầu chi trả chụp lại Tài khoản nhận tiền tại lúc tạo.
  - Khi Thành viên đổi tài khoản, các yêu cầu đang mở bị hủy và tiền trả về Số dư khả dụng, hoặc các yêu cầu đó bị chặn tới hết 48 giờ.

### G-11. Mất tên gọi marketing "Giá Siêu Rẻ Kịch Sàn"

- **Plan:**
  - L75: "`[Giá Flash Sale của Sàn]` - `[Hoàn Tiền Affiliate]` = **`[Giá Siêu Rẻ Kịch Sàn]`**".
  - L77: "Tag % giảm giá kịch sàn".
- **PRD đang có:**
  - Gộp tên này vào thuật ngữ trung tính "Giá sau hoàn" (§3, FR-12).
  - PRD không ghi đây là quyết định đổi tên. Cũng không nói tên marketing có được dùng trên giao diện hay không.
  - "Kịch sàn" là một kiểu khẳng định tuyệt đối, gần với "nhất", nên có thể vướng §7 Quảng cáo.
  - Memlog chỉ giải thích việc thay nhãn "RẺ NHẤT", không nói gì về tên này.
- **Mức độ:** Trung bình. Đây là thông điệp nhận diện của Trụ cột 2.
- **Đề xuất:** Sửa PRD:
  - Thêm một dòng ở §3 hoặc FR-12: "Giá sau hoàn" là thuật ngữ nghiệp vụ, còn nhãn hiển thị do UX quyết định nhưng không dùng từ tuyệt đối như "kịch sàn" hay "nhất" khi không có căn cứ.
  - Hoặc hỏi anh Hung có muốn giữ tên này không.

### G-12. Cảm giác sản phẩm và phong cách giao diện bị rơi

- **Plan:**
  - L234: "chuyển đổi tab **tức thì**, không bị tải lại trang".
  - L236: "Mobile-First… **vuốt chạm mượt mà**".
  - L237: "dùng **toàn màn hình như App thật**".
  - L264: "Fast SPA Tabs, **Glassmorphic UI**".
- **PRD đang có:**
  - NFR-8 (PRD L1524) chỉ giữ mobile-first, PWA, chế độ sáng và tối, WCAG AA.
  - Addendum §A cũng không ghi glassmorphism, chuyển tab tức thì hay cảm giác như app gốc.
- **Mức độ:** Trung bình. Đây là ý định thẩm mỹ rõ ràng của chủ dự án. Đầu vào của `bmad-ux` sẽ mất nó.
- **Đề xuất:**
  - Đưa vào addendum: thêm mục "Định hướng cảm giác và phong cách" làm đầu vào cho `bmad-ux`.
  - Có thể thêm vào NFR-1 một chỉ tiêu chuyển tab, ví dụ dưới 300ms, nếu anh muốn đo được.
  - Lưu ý cho UX: glassmorphism cần kiểm tra độ tương phản để giữ WCAG AA.

### G-13. Plan còn sót chữ "ví", và PRD chưa có quy tắc từ ngữ

- **Plan:**
  - L66: "Số tiền hoàn **về ví**".
  - L166: "kéo người dùng về **hệ thống ví**".
  - L247: "số dư ví".
  - L273: "Wallet & Cashback Balance Engine".
  - L279: "Users & Wallets".
  - Những dòng này mâu thuẫn với L14 và L27 ("Sổ hoàn tiền không phải ví").
- **PRD đang có:**
  - Dùng đúng thuật ngữ "Sổ hoàn tiền", và §3 ghi "không dùng từ đồng nghĩa".
  - Nhưng PRD không có yêu cầu rằng giao diện và nội dung truyền thông không được gọi Sổ hoàn tiền là "ví". Lập trường "không phải ví điện tử" ở §7 lại dựa một phần vào cách thể hiện này.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Sửa PRD: thêm vào §7 hoặc NFR-9 quy tắc từ ngữ "Không gọi Sổ hoàn tiền là ví, không dùng 'rút tiền', 'nạp', 'số dư ví' trên giao diện".
  - Sửa plan ở 5 dòng trên.

---

## C. Mức thấp

### G-14. Tên các tính năng trong plan bị bỏ

- **Plan:**
  - L10, L67: "Smart Deeplink".
  - L57: "Quick Cashback Link Converter".
  - L70: "Flash Sale & Hot Deals Aggregator".
  - L115: "Price Tracker".
  - L118: "Price Drop Alert".
  - B-L81: "Referral Viral Engine".
  - L66 và L93: "Giá thực chi / Giá thực trả sau hoàn tiền".
- **PRD đang có:** Chỉ giữ "Upsell Checker" (FR-10) và "Deal chồng Deal". Các tên còn lại được thay bằng thuật ngữ nghiệp vụ.
- **Mức độ:** Thấp.
- **Đề xuất:** Đưa vào addendum một bảng "tên tính năng trong plan → thuật ngữ PRD", để UX và marketing dùng thống nhất. Không cần sửa FR.

### G-15. Mục tiêu "chốt đơn cao nhất" của deeplink chưa có chỉ số đo

- **Plan:**
  - B-L3: Smart Deeplink "để đạt tỉ lệ giữ cookie **và chốt đơn cao nhất**".
  - L67: "Bấm 1 chạm".
- **PRD đang có:**
  - FR-9 có bộ kiểm thử attribution.
  - SM-3 đo tỉ lệ attribution, nhưng không đo tỉ lệ chuyển đổi từ Lượt chuyển đổi sang Đơn ghi nhận.
- **Mức độ:** Thấp.
- **Đề xuất:** Sửa PRD, thêm chỉ số phụ ở §11: tỉ lệ Lượt chuyển đổi → Đơn ghi nhận, theo Nhà bán và theo trình duyệt hoặc app. Chỉ theo dõi, chưa đặt mục tiêu.

### G-16. Tài khoản "TikTok Shop Partner" của Chủ hệ thống không có trong §4.3

- **Plan:** L25: Chủ sở hữu có "Shopee Affiliate, **TikTok Shop Partner**, AccessTrade/Lazada/Tiki".
- **PRD đang có:** TikTok Shop chỉ đi qua AccessTrade và Ecomobi (§4.3, PRD L306–307). Không ghi lý do bỏ kênh trực tiếp, và memlog cũng không ghi.
- **Mức độ:** Thấp.
- **Đề xuất:** Đưa vào addendum §B. Ghi rõ TikTok Shop trực tiếp có được cân nhắc không, và lý do nếu bỏ, ví dụ cần tài khoản creator. Kiến trúc Bộ kết nối đã đủ để thêm sau.

### G-17. Thiếu phương án "công cụ affiliate Shopee trên Instagram"

- **Plan:** L169: "hoặc dùng công cụ affiliate Shopee trên Instagram (mở tại VN từ 07/2026)".
- **PRD đang có:** FR-53 bỏ phương án này. Addendum §E (L110) chỉ nhắc là có công cụ này.
- **Mức độ:** Thấp.
- **Đề xuất:** Sửa PRD, thêm một dòng vào FR-53 ở phần Instagram: cho phép gắn Sản phẩm Shopee bằng công cụ của Instagram, kèm chú ý về cách đo Sub_id.

### G-18. Danh sách "Hành Vi Bị Cấm" của Shopee affiliate không có trong câu hỏi mở

- **Plan:** L190: "Danh sách 'Hành Vi Bị Cấm' của Shopee affiliate và quyền dùng ảnh sản phẩm."
- **PRD đang có:** Q1 hỏi về điều khoản cashback, Q16 hỏi về quyền dùng media. Không câu nào hỏi danh sách hành vi bị cấm, ví dụ đặt link ở đâu hay dùng loại trang nào.
- **Mức độ:** Thấp.
- **Đề xuất:** Sửa PRD, gộp vào Q1 hoặc Q16.

### G-19. Ràng buộc quảng cáo riêng của du lịch và giáo dục chưa có câu hỏi mở

- **Plan:** L334: "Ràng buộc pháp lý riêng: quảng cáo dịch vụ du lịch, **quảng cáo giáo dục và đào tạo**."
- **PRD đang có:** Q22 chỉ hỏi về tour trọn gói. Quảng cáo giáo dục được xử lý chung qua Hồ sơ pháp lý (FR-84), nhưng không có câu hỏi nào cần luật sư trả lời.
- **Mức độ:** Thấp. Khung đã xử lý được; chỉ thiếu việc theo dõi.
- **Đề xuất:** Sửa PRD, thêm Q23: chặn mở Lĩnh vực Giáo dục cho tới khi có Hồ sơ pháp lý.

### G-20. Thứ tự ưu tiên giữa các Sàn và đặc thù "video & live" của TikTok Shop

- **Plan:**
  - L37: "Shopee (**Chiếm tỉ trọng lớn nhất**)".
  - L38: "TikTok Shop (Kênh tăng trưởng bùng nổ, **tập trung video & live**)".
- **PRD đang có:**
  - Bốn Sàn được coi như nhau.
  - Không nói gì về đơn từ livestream. Addendum §B có ghi Lazada không tính đơn livestream, nhưng không nói gì về TikTok.
- **Mức độ:** Thấp.
- **Đề xuất:** Đưa vào addendum. Ghi Shopee là Nhà bán ưu tiên khi kiểm thử attribution và khi chọn Ngành hàng bật ghép nhóm. Ghi câu hỏi "đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không" vào §B.

### G-21. Không có nút "đi tới nơi rẻ nhất" trên bảng so sánh

- **Plan:** L94: "**Nút dẫn thẳng tới sàn rẻ nhất** có gắn link affiliate."
- **PRD đang có:** FR-17 có nút mua ở mỗi dòng. FR-18 có nhãn giá thấp nhất. PRD không có nút chính (CTA) nổi bật gắn với dòng đứng đầu.
- **Mức độ:** Thấp.
- **Đề xuất:** Sửa PRD, thêm một hệ quả vào FR-18: dòng mang nhãn giá thấp nhất có nút mua nổi bật. Lời trên nút tránh chữ "rẻ nhất".

### G-22. Trang lịch sử Lượt chuyển đổi và Đơn ghi nhận của Thành viên chưa có FR riêng

- **Plan:**
  - L311 (roadmap cũ, phần ý định vẫn còn): "Lịch sử đơn hàng ghi nhận theo `sub_id`".
  - L102–103: đối soát đơn về Thành viên.
- **PRD đang có:**
  - §4.1 ghi Thành viên "xem Sổ hoàn tiền và Đơn ghi nhận".
  - FR-66 (PRD L1230) cho "chọn Lượt chuyển đổi liên quan từ lịch sử".
  - Nhưng không FR nào định nghĩa trang lịch sử Lượt chuyển đổi, gồm cả những link đã bấm mà chưa có đơn.
- **Mức độ:** Thấp.
- **Đề xuất:** Sửa PRD, thêm hệ quả vào FR-27 hoặc một FR ngắn: danh sách Lượt chuyển đổi và Đơn ghi nhận, kèm trạng thái "chưa thấy đơn".

### G-23. Vai trò Kiểm soát rủi ro: "đề xuất khóa" hay "khóa"?

- **Plan:** L202: "Kiểm soát rủi ro (mới): cảnh báo gian lận, gắn cờ **và khóa tài khoản**."
- **PRD đang có:**
  - Bảng vai trò ở §4.2 (PRD L264) ghi "**đề xuất** khóa Thành viên".
  - Ma trận Quyền (PRD L291) và FR-72 (PRD L1444) lại cho Kiểm soát rủi ro khóa trực tiếp.
- **Mức độ:** Thấp. PRD mâu thuẫn ở chỗ này.
- **Đề xuất:** Sửa PRD, thống nhất theo plan: Kiểm soát rủi ro khóa được. Khóa vĩnh viễn vẫn cần Owner duyệt, như FR-72 đang ghi.

### G-24. Plan ghi như đã chốt những điểm PRD còn gắn `[ASSUMPTION]`

- **Plan:**
  - L100: 48 giờ.
  - L110: 50.000đ.
  - L140–141: 14 ngày, 10%.
  - L46: chặn nhóm tài chính.
  - L127: một cấp.
  - L200–202: ba vai trò mới.
  - L205: chuyển quyền "duyệt rút tiền".
- **PRD đang có:** Các điểm này vẫn gắn `[ASSUMPTION]` ở FR-3, FR-28, FR-79, FR-33, §4.2 và §14. Memlog L32 ghi rằng plan được cập nhật *theo* PRD, nên plan chưa phải xác nhận độc lập.
- **Mức độ:** Thấp.
- **Đề xuất:** Hỏi anh Hung xác nhận một lần. Sau đó gỡ tag ở PRD hoặc ghi "(giả định)" vào plan để hai tài liệu cùng trạng thái.

### G-25. Addendum chép "Wallet & Cashback Balance Engine" mà không chú thích

- **Plan:** L273: "Wallet & Cashback Balance Engine". L279: "Users & Wallets".
- **Addendum đang có:** §A (addendum L42) chép nguyên "Wallet & Cashback Balance Engine".
- **Mức độ:** Thấp.
- **Đề xuất:** Đưa vào addendum, thêm `[NOTE: "Wallet" ở đây là Sổ hoàn tiền; không phải ví điện tử, xem PRD §7]`.

### G-26. Số liệu làm mới research trong plan đã cũ

- **Plan:** L352: "19/39 claim… quá hạn. Cần chạy bước Refresh trước 2026-12-01."
- **PRD đang có:** R-12 (PRD L1640) có số mới hơn (12/52 và 13/30) và yêu cầu "Chạy Refresh trước ra mắt".
- **Mức độ:** Thấp.
- **Đề xuất:** Không sửa PRD vì PRD đã mới hơn. Chỉ sửa plan L352 cho khớp. Nếu anh muốn giữ hạn 2026-12-01 thì ghi hạn đó vào R-12.

---

## D. Các chỗ lệch đã được memlog giải thích (không tính là lỗ hổng)

| Plan | PRD | Căn cứ |
|---|---|---|
| Lộ trình 3 giai đoạn, MVP (L297–320) | Làm toàn bộ tính năng, thứ tự phụ thuộc kỹ thuật ở §9.1 | memlog L11 |
| Ví, rút về ATM hoặc MoMo (B-L12–13, B-L64–73) | Sổ hoàn tiền, chuyển khoản thủ công, không chi qua MoMo | memlog L12, L23 |
| `sub_id = USER_ID` (L67, B-L67) | Sub_id ẩn danh | plan L102, addendum §D |
| Huy hiệu "RẺ NHẤT TẠI…" (L92) | Nhãn có phạm vi và thời điểm (FR-18) | memlog L22 |
| "Bóc phốt sale ảo", "shop vừa nâng giá ảo" (L115–117) | Nhận định chỉ dựa trên dữ liệu (FR-43) | memlog L22 |
| Custom scheme `shopee://`… (L244) | Short link affiliate, kiểm thử attribution (FR-9, addendum §C) | research R4, addendum §C |
| Capacitor, app gốc (L238) | Không có trong bản đầu (§8) | memlog L23 |
| Không đăng lại video của shop (B-L94) | Được dùng lại nguyên bản (FR-78) | memlog L25, L36 |
| Thưởng "% trọn đời từ tiền hoàn của bạn bè" (B-L83) | Một cấp, có thời hạn, trích từ phần giữ lại (FR-33) | memlog L20 |
| Admin vận hành "duyệt rút tiền" (B-L140) | Kế toán xác minh → Owner phê duyệt (FR-29) | memlog L18 |
| Mọi Nhà bán có Cửa hàng hoàn tiền (L51) | Chỉ Chương trình có Quyền hoàn tiền *Cho phép* | memlog L35 |
| Số dư khả dụng khi "sàn đã quyết toán cho admin" (B-L71) | Cấu hình được, mặc định "kênh affiliate đã duyệt" (FR-25) | memlog L21 |
| Không có chống gian lận | §5.17 do PM đề xuất | memlog L23 |
| Hạn đổi trả 15–30 ngày (B-L70) | 1–4 tháng theo Nhà bán | plan L105, research |
| Chưa eKYC | FR-1, R-18 | memlog L37 |
| SQLite cho MVP (L246–248) | Addendum gợi ý PostgreSQL | addendum §A, ghi chú NFR-4 và NFR-7 |

## E. Các phần đã đối chiếu và khớp

Những phần sau có trong plan và PRD đã phản ánh đủ:
- **Trụ cột 1:** L59–68, ứng với FR-5 đến FR-10 và FR-82.
- **Trụ cột 2:** công thức, thẻ Deal, bộ lọc, ứng với FR-11 đến FR-15.
- **Trụ cột 3:** tham số theo Lĩnh vực, hai cột giá, ứng với FR-16, FR-17 và FR-83.
- **Sổ hoàn tiền và chi trả:** L96–112, ứng với FR-1 đến FR-3, FR-24 đến FR-30 và NFR-4.
- **Dịch vụ chính sách:** L120–127, ứng với FR-31 đến FR-37. Riêng G-05 còn lệch.
- **Voucher:** khung giờ vàng, ứng với FR-46.
- **Social Publisher:**
  - Ngành phụ trách, xu hướng, đăng lại: FR-76, FR-77, FR-79.
  - Nhãn bắt buộc: FR-52.
  - Trạng thái duyệt: FR-54.
  - Facebook, Instagram, TikTok, giới hạn số bài, gỡ bài: FR-55.
  - Kênh đã khai báo: FR-62.
- **CMS:** vai trò, quản lý Nhà bán và Lĩnh vực, chống gian lận, tích hợp, Nhật ký kiểm toán, ứng với §4.2, FR-59 đến FR-75 và FR-80 đến FR-88.
- **Câu hỏi nghiên cứu ở plan §V:** Q1–Q22 của PRD phủ gần hết. Phần còn thiếu ghi ở G-18 và G-19.
