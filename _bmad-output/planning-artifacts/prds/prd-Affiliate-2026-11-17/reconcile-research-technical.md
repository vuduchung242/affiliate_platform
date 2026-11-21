---
title: Đối chiếu research kỹ thuật với PRD
input: research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md (làm mới 2026-11-18)
prd: prds/prd-Affiliate-2026-11-17/prd.md (updated 2026-11-18), addendum.md, .memlog.md
created: 2026-11-18
---

# Đối chiếu research kỹ thuật với PRD

**Phạm vi đã đọc:** toàn bộ research.md (Tóm tắt, D1–D6, Báo cáo delta, Kết hợp, R1–R19, Câu hỏi còn mở, Phụ lục nguồn, Bản đồ lỗi thời), toàn bộ prd.md, addendum.md và .memlog.md. File này không sửa PRD.

**Tổng hợp:** có 21 lỗ hổng: 1 mức cao, 8 mức trung bình, 12 mức thấp. Ngoài ra có 8 trích dẫn `[n]` bị lệch (đều mức thấp) và 1 lỗi nằm trong chính research.

## 1. Các khuyến nghị đã bị bác và cách PRD ghi nhận

| Khuyến nghị bị bác | PRD có rủi ro hoặc ghi chú kèm theo? | Kết luận |
|---|---|---|
| R1: MVP chỉ gồm Trụ cột 1, lùi so sánh giá, flash sale, Tiki, Social Publisher | Có: §9.1 `NOTE FOR PM`, R-10, R-3, R-5, R-6, addendum §G | Đủ |
| R13: không dùng lại video và ảnh của shop | Có: FR-78 (cờ cảnh báo Lazada 43(6), tắt theo Nhà bán hoặc Kênh MXH), §7, R-13 mức Cao, Q16 | Đủ |
| R15: hỏi luật sư Điều 25, cân nhắc eKYC | Có: FR-1, §7, §9.2, R-18, Q21 | Đủ |
| Làm Tiki (research: chưa có kênh affiliate, chưa có feed) | Có R-6 và Q5, nhưng cơ chế trong PRD tự mâu thuẫn | Xem **G6** |
| Làm so sánh giá và flash sale | Có: R-3, R-5, FR-19, SM-8 phương án (a) | Đủ |
| R14 (một phần): đăng lại vẫn được dùng cùng media, chỉ cảnh báo | Có: cảnh báo trong FR-79, R-13 | Đủ |
| R16 (phương án chi hộ để khỏi tự lưu số tài khoản) | Có một phần: §9.2 loại chi hộ, §7 ghi việc mất miễn trừ | Xem **G16** |
| R7 (bỏ "%" hoặc để luật sư rà soát trước) | **Không**: FR-33(c) vẫn giữ thưởng theo %, nhưng không có rủi ro đa cấp ở §10 và không có câu hỏi cho luật sư | Xem **G3** |

## 2. Lỗ hổng

### Mức cao

#### G1. Xin quyền truy cập API và văn bản cho phép cashback phải làm *trước khi viết code*, nhưng PRD chỉ đặt mốc *trước khi ra mắt*
- **Research:**
  - R3 (dòng 345): "Xin quyền truy cập và hỏi về cashback… Thời điểm: **Trước khi viết code**".
  - Câu hỏi còn mở (dòng 367): "Ba câu hỏi đầu **chặn PRD**", gồm điều khoản cashback của Shopee, thuế và ví, phân loại theo Luật 122.
  - D1 (dòng 63): quyền Shopee Open API "được cấp theo từng tài khoản: tài khoản có thể bị từ chối, đóng băng hoặc đưa vào blacklist (10031/10033/10034/10035)"; "Tài liệu chính thức nằm sau trang đăng nhập".
  - R2 (dòng 348): không có đường thay thế bằng cào dữ liệu Shopee.
- **PRD hiện có:**
  - Q1 ghi "Cần văn bản trước khi ra mắt *(chặn ra mắt)*".
  - Q3 ghi *chặn ra mắt*; Q2 ghi *chặn chi tiền thật*.
  - R-1 gộp chung "khóa tài khoản API" vào rủi ro bị từ chối cashback.
  - Vì PRD làm mọi tính năng ngay (§9.1), các Bộ kết nối Shopee, Lazada và TikTok cùng FR-6, FR-16, FR-20, FR-77 sẽ được xây xong trước khi biết có được cấp quyền hay không.
- **Mức độ:** Cao. Toàn bộ doanh thu và đường dữ liệu Shopee phụ thuộc vào việc được cấp API, mà research nói rõ không có đường thay thế.
- **Đề xuất:**
  - Thêm một mục "Điều kiện tiên quyết trước khi xây dựng" ở §9.1: có tài khoản Shopee Affiliate Open API, AccessTrade và Ecomobi đã được duyệt; có văn bản trả lời về cashback (riêng Lazada là văn bản duyệt theo Điều 50).
  - Đổi nhãn Q1 thành "chặn xây Bộ kết nối của Chương trình tương ứng".
  - Tách khỏi R-1 một rủi ro riêng: "không được cấp hoặc bị blacklist Shopee Affiliate Open API". Kèm phương án dự phòng, ví dụ Shopee đi qua mạng affiliate nếu có.

### Mức trung bình

#### G2. R9 (đăng ký hộ kinh doanh hoặc công ty) chưa thành điều kiện tiên quyết
- **Research:**
  - R9 (dòng 353): "Đăng ký hộ kinh doanh hoặc công ty. Lý do: định danh affiliate theo Luật 122/2025, khả năng phải đăng ký nền tảng, và thuế. **Trước khi chi tiền thật**. Đưa vào: PRD: điều kiện tiên quyết".
  - D4 (dòng 119, 132): Điều 14 yêu cầu nền tảng trung gian là pháp nhân; ngưỡng 1 tỷ đồng/năm miễn GTGT và TNCN theo NĐ 141/2026 [43][49].
- **PRD hiện có:**
  - §7 chỉ có "thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh" và thuế TNCN 5% [42].
  - Q3 chỉ hỏi về phân loại nền tảng.
  - Không có điều kiện tiên quyết về hình thức pháp lý của Chủ hệ thống, cũng không nhắc ngưỡng 1 tỷ.
  - CMS được thiết kế cho nhiều nhân sự (§4.2), nên việc thuê người, ký hợp đồng và trả lương cũng cần một chủ thể pháp lý.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm vào §7 hoặc §9.1: "Chủ hệ thống có hộ kinh doanh hoặc pháp nhân trước lần chi tiền thật đầu tiên".
  - Ghi ngưỡng 1 tỷ/năm [43] vào phần thuế.
  - Gộp nội dung này vào Q3 để luật sư trả lời một lần.

#### G3. Thưởng giới thiệu theo % vẫn giữ, nhưng không có rủi ro đa cấp và không có câu hỏi cho luật sư
- **Research:**
  - R7 (dòng 356): "Có thời hạn, không thu phí, không dùng điểm hay token. **Bỏ "% trọn đời" hoặc để luật sư rà soát trước**".
  - D6e (dòng 248): việc nằm ngoài định nghĩa đa cấp mới là "suy luận, độ tin cậy thấp… cơ quan quản lý vẫn có thể lập luận rằng tiền hoàn của người mua cộng với thưởng của người giới thiệu tạo thành hai tầng".
  - Kết hợp (dòng 336): tính năng giới thiệu là nơi phát sinh *cả* nghĩa vụ eKYC *lẫn* rủi ro đa cấp.
- **PRD hiện có:**
  - FR-33(c) cho thưởng X% trên mọi đơn trong thời hạn Quan hệ giới thiệu.
  - Thời hạn là tham số tự do, không có mức tối đa.
  - §7 khẳng định thiết kế một cấp, không thu phí.
  - §10 không có dòng rủi ro đa cấp. §13 không có câu hỏi về đa cấp. R-18 chỉ nói về Điều 25.
- **Mức độ:** Trung bình. Đây là khuyến nghị bị bác mà không có rủi ro đi kèm.
- **Đề xuất:**
  - Thêm R-20 "Thưởng giới thiệu theo % bị coi là dấu hiệu đa cấp (hai tầng: người mua + người giới thiệu)". Giảm thiểu bằng cách đặt mức tối đa cho thời hạn Quan hệ giới thiệu (ví dụ ≤ 90 ngày) và có trần thưởng.
  - Gộp vào Q21 (hoặc thêm câu hỏi mới) để luật sư rà soát FR-33(c) cùng với Điều 25.

#### G4. PRD bỏ sót ba khoản trong điều khoản Lazada mà bản làm mới bổ sung: 43(11), 50A và 59
- **Research:**
  - Báo cáo delta #16 (dòng 297): "Thêm khoản 43(6) (nội dung bên thứ ba), **43(11) (kênh affiliate cấp 2), 50A (lạm dụng cashback), 59**".
  - D6a (dòng 183): "Không được sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59)".
  - D2 (dòng 77): "cấm dùng sub-affiliate khi chưa có chấp thuận bằng văn bản".
- **PRD hiện có:**
  - Chỉ nhắc 43(6) và 56 (FR-78, §7) và Điều 50 (§7).
  - FR-80 lưu "tên, logo" của Nhà bán. FR-12 hiển thị "huy hiệu Nhà bán", tức sẽ hiển thị logo Lazada.
  - Không nhắc việc Thành viên chia sẻ link có thể bị coi là kênh cấp 2. Không nhắc 50A.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Ghi 43(11), 50A và 59 vào "Giới hạn điều khoản khác" của Chương trình Lazada (FR-85) và vào §7.
  - Với khoản 59, chỉ dùng tên chữ hoặc logo do Lazada cấp. Thêm vào FR-80 một cờ "được phép dùng logo".
  - Gộp 43(11) vào câu hỏi Q21 về việc chia sẻ link.

#### G5. R2 (không cào dữ liệu) chưa thành yêu cầu, và addendum dẫn nhầm FR
- **Research:**
  - R2 (dòng 348): "Mọi dữ liệu Shopee lấy qua API affiliate. Nếu làm flash sale thì coi là nguồn best-effort".
  - D1 (dòng 67): Lazada Sponsored Services T&C "cấm cào dữ liệu tự động nếu không được phép" [11].
  - D6c (dòng 221): "muốn lấy phải cào, mà cào thì không được phép".
- **PRD hiện có:**
  - Không có FR hay NFR nào cấm thu thập dữ liệu trái điều khoản.
  - Addendum §G ghi "PRD đã giữ… dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49, addendum §B)". Nhưng FR-49 chỉ là bước chọn Sản phẩm cho Bài đăng.
  - Addendum §B vẫn liệt kê "JSON web" của Lazada (bị T&C cấm) và endpoint flash sale không chính thức của Shopee làm tuyến dữ liệu.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm NFR "Nguồn dữ liệu tuân thủ điều khoản": không cào Shopee; không cào Lazada khi T&C cấm; nguồn không chính thức phải được Owner bật riêng, gắn nhãn best-effort và có công tắc tắt.
  - Sửa tham chiếu FR-49 trong addendum §G.

#### G6. Cách PRD xử lý Tiki tự mâu thuẫn
- **Research:**
  - D1 (dòng 71): "Tiki. Không có API affiliate hay datafeed nào được xác nhận. API không chính thức `tiki.vn/api/v2/products`…" [3].
  - D6c (dòng 219): AccessTrade không có feed nào cho Tiki [100].
  - Kết hợp (dòng 337): "gần như không có ở Tiki".
- **PRD hiện có:** các phần sau mâu thuẫn với nhau.
  - R-6 ghi "Tiki vẫn có trong so sánh giá và Deal". §9.1 khởi tạo bốn Sàn gồm cả Tiki. UJ-3 so sánh "từ bốn sàn".
  - FR-80 lại ghi: Nhà bán chỉ hiện khi "có ít nhất một Chương trình đang bật và đã đạt bộ kiểm thử attribution (FR-9)". Tiki không có Chương trình nào, nên theo FR-80 Tiki sẽ không hiện.
  - FR-77 ghi "Tiki: chưa có Nguồn dữ liệu", trong khi §4.3 ghi Tiki có API không chính thức [3].
- **Mức độ:** Trung bình. Làm Tiki là quyết định của chủ dự án, nhưng các yêu cầu phải nhất quán.
- **Đề xuất:**
  - Cho phép một Nhà bán "chỉ hiển thị, không hoàn tiền, không có Chương trình", có quy tắc riêng trong FR-80 và FR-85: nút mua dẫn link thường và ghi rõ "không có hoàn tiền".
  - Thống nhất câu chữ giữa FR-77 và §4.3.
  - Ghi trong R-6 rằng API Tiki không chính thức, dễ gãy (gắn với G5).

#### G7. Các loại trừ hoa hồng của Lazada chưa được mô hình hóa, nên Hoàn tiền dự kiến sẽ hứa quá
- **Research:**
  - D2 (dòng 88): "Lazada: hoa hồng gốc 3–6%, trần 30.000–60.000đ/đơn, **không tính đơn livestream và hàng Choice/Retail**" [17].
  - Báo cáo delta #17 (dòng 298): trần 60k cho đối tác chiến lược và 30k cho đối tác khác; năm 2024 là 100k/30k.
- **PRD hiện có:**
  - Loại trừ này chỉ có trong bảng addendum §B.
  - FR-7, FR-69 và FR-87 (M1–M13) không có kiểu quy tắc "loại trừ theo loại hàng hoặc kênh bán". FR-69 chỉ có một Trần hoa hồng cho mỗi Nhà bán, không theo hạng đối tác.
  - Kết quả là Hoàn tiền dự kiến sẽ khác 0 với hàng Choice/Retail, dù thực tế hoa hồng bằng 0.
- **Mức độ:** Trung bình. FR-7 cam kết hiển thị trung thực (R-2).
- **Đề xuất:**
  - Thêm vào FR-87 kiểu quy tắc "loại trừ" (loại hàng, kênh bán như livestream, nhóm shop).
  - Khi quy tắc loại trừ khớp, FR-7 hiện "Không có hoàn tiền cho loại hàng này".
  - Trần hoa hồng lưu theo hạng đối tác và có ngày hiệu lực.

#### G8. R10 (mô hình tài chính) chưa được làm
- **Research:**
  - R10 (dòng 346): "Tính lại mô hình tài chính. Tính đủ trần hoa hồng theo đơn, hoa hồng trên giá trị thuần, thuế 5% và tỉ lệ hủy/trả hàng. **Trước khi viết code**".
  - Kết hợp (dòng 323): "đơn 30 triệu nhận tối đa khoảng 21.000đ sau 2–4 tháng… Với hàng công nghệ đắt tiền, khoản hoàn gần như không đáng kể".
- **PRD hiện có:**
  - Addendum §G chỉ có một ví dụ.
  - SM-2 đặt mục tiêu "dương và vượt chi phí vận hành từ tháng thứ 6", nhưng không có mô hình nào làm căn cứ.
  - Chi phí vận hành tăng lên vì CMS cho 9 Vai trò (§4.2), chi phí LLM, chi phí ZNS và chuyển khoản tay.
  - R-2 chỉ nêu rủi ro "thông điệp kém hấp dẫn".
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Bổ sung một mô hình unit economics trong addendum (doanh thu ròng mỗi đơn theo ngành, sau Tỉ lệ chia, thuế 5%, tỉ lệ hủy, thưởng giới thiệu), cùng chi phí cố định của đội vận hành.
  - Gắn SM-2 với mô hình đó.
  - Ghi vào §13 rằng đây là việc trước khi xây dựng, đúng như R10.

#### G9. "Viết review" có thể xung đột với Điều 15a Luật Quảng cáo: PRD có câu hỏi nhưng chưa có rủi ro
- **Research:**
  - D5 (dòng 165): người có ảnh hưởng "**không quảng cáo sản phẩm mình chưa dùng**… Nếu một Page affiliate bị xếp vào nhóm 'người có ảnh hưởng' thì quy định này xung đột trực tiếp với việc đăng tự động hàng loạt" *(suy luận)*.
  - Kết hợp (dòng 328): "Đăng tự động vướng… nghĩa vụ của người chuyển tải quảng cáo [71]".
- **PRD hiện có:**
  - Q11 có hỏi.
  - Nhưng Trụ cột 4, UJ-5 và FR-50 đều xây quanh "bài review" do Biên tập viên viết về Sản phẩm họ chưa dùng.
  - §10 không có dòng rủi ro nào. R-11 chỉ nói về việc bị hạ hiển thị.
- **Mức độ:** Trung bình. Social Publisher có mặt ngay từ bản đầu.
- **Đề xuất:**
  - Thêm một dòng rủi ro, giảm thiểu như sau: tránh từ "review" hoặc "đã dùng" khi chưa dùng thật (đưa vào danh mục cấm ở FR-51), thêm cờ "Biên tập viên đã dùng sản phẩm" trong FR-50.
  - Đánh dấu Q11 là "chặn bật Social Publisher công khai".

### Mức thấp

#### G10. Công cụ affiliate gốc của Shopee trên Instagram không có trong PRD
- **Research:** R11 (dòng 354): "Instagram ưu tiên công cụ affiliate Shopee trên Instagram" [76]. D5 (dòng 144): link trong caption Instagram không bấm được.
- **PRD hiện có:** FR-53 chỉ ghi "Instagram: link ở bio hoặc Story". [76] chỉ có trong addendum §E.
- **Mức độ:** Thấp.
- **Đề xuất:** thêm chế độ link thứ ba cho Instagram trong FR-53 (công cụ affiliate Shopee–Meta), hoặc ghi một câu hỏi mở để kiểm tra Sub_id có đi qua công cụ này hay không.

#### G11. Chính sách TikTok Shop với nội dung không nguyên bản, và các cờ nhãn khi đăng tay
- **Research:**
  - D6b (dòng 206): tại Mỹ, "6 lần trong 90 ngày có thể bị đóng băng hoa hồng" [87].
  - Câu hỏi còn mở (dòng 387): TikTok Shop VN có chính sách tương tự không.
  - D5 (dòng 152): TikTok có cờ "nội dung quảng bá" và `is_aigc` [65].
- **PRD hiện có:** không nhắc [87], và §13 không có câu hỏi tương ứng. FR-55 gói bài cho TikTok không có chỉ dẫn bật cờ quảng bá hoặc AIGC khi đăng tay.
- **Mức độ:** Thấp.
- **Đề xuất:** thêm một câu hỏi vào §13. Thêm vào gói TikTok của FR-55 một checklist cho người đăng: bật "nội dung quảng bá", bật nhãn AI nếu có.

#### G12. Các giới hạn vận hành của Shopee API trong bản làm mới chưa có trong addendum
- **Research:** Báo cáo delta #1 (dòng 293): "`conversionReport` tối đa 500 dòng mỗi trang, `scrollId` hết hạn sau 30 giây và chỉ dùng được một lần, mã 10030 là lỗi giới hạn tần suất".
- **PRD hiện có:** addendum §B chỉ có các mã 10031–10035. NFR-2 đặt chu kỳ đồng bộ 2 giờ nhưng không tính tới phân trang.
- **Mức độ:** Thấp. Thông tin này phục vụ kiến trúc.
- **Đề xuất:** bổ sung vào addendum §B và dùng làm đầu vào cho FR-20.

#### G13. Khi bật khấu trừ thuế, hệ thống cần thông tin định danh thuế của Thành viên
- **Research:** R17 (dòng 361): "khấu trừ 10% với lệnh chi từ 5 triệu đồng/lần, và lập danh sách hoặc quyết toán cuối năm theo hướng dẫn [98]".
- **PRD hiện có:** FR-89 và FR-74 xuất danh sách với họ tên, số tiền, ngày chi. PRD không thu mã số thuế hay số CCCD (và chưa làm eKYC).
- **Mức độ:** Thấp. *Suy luận: kê khai khấu trừ thường cần mã số thuế hoặc định danh cá nhân, research không nói thẳng.*
- **Đề xuất:** thêm vào Q2 câu hỏi "cần những thông tin định danh nào của người nhận". Nếu cần, FR-89 phải thu các thông tin đó trước lệnh chi đầu tiên vượt ngưỡng.

#### G14. Mốc làm mới research
- **Research:**
  - Tóm tắt (dòng 59): "chạy lại bước Refresh của Deep Recon **trước 2026-12-01**".
  - Bản đồ lỗi thời (dòng 517–521): [1], [21], [24], [71], [99] "sắp đến hạn 2026-12-01".
- **PRD hiện có:** R-12 ghi "Chạy Refresh trước ra mắt", không có ngày.
- **Mức độ:** Thấp.
- **Đề xuất:** ghi mốc 2026-12-01 và các claim sắp đến hạn vào R-12.

#### G15. Short link: cách chuyển hướng chưa được xác minh
- **Research:**
  - D1 (dòng 73): "Không nguồn nào ghi lại cách `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng… Metric.vn phải mở link `vt.tiktok.com` trong trình duyệt".
  - Câu hỏi còn mở (dòng 375).
- **PRD hiện có:** FR-5 cam kết nhận diện đúng mọi dạng short link, NFR-1 đặt p95 ≤ 3 giây. Ghi chú cần xác minh chỉ có ở addendum §C, không có trong §13.
- **Mức độ:** Thấp.
- **Đề xuất:** thêm một câu hỏi vào §13. Ghi điều kiện cho FR-5 và NFR-1: link `vt.tiktok.com` có thể cần trình duyệt headless, nên có thể không đạt 3 giây.

#### G16. Bắt buộc khai số tài khoản ngay khi đăng ký: PRD chỉ xét theo tỉ lệ chuyển đổi
- **Research:**
  - R16 (dòng 360): "Phương án thay thế: chi qua đối tác chi hộ để không phải tự lưu".
  - Kết hợp (dòng 324): "giảm việc tự lưu số tài khoản ngân hàng… giảm cả… nghĩa vụ với dữ liệu nhạy cảm".
- **PRD hiện có:** §7 thừa nhận việc lưu ngay khi đăng ký làm mất miễn trừ, nhưng Q9 chỉ xét ảnh hưởng tới tỉ lệ hoàn tất đăng ký.
- **Mức độ:** Thấp. Quyết định đã có và §7 đã ghi hệ quả.
- **Đề xuất:** thêm vào Q9 góc độ tối thiểu hóa dữ liệu: nếu chỉ thu số tài khoản trước Yêu cầu chi trả đầu tiên, số người có dữ liệu nhạy cảm giảm hẳn.

#### G17. Mỹ phẩm: FR-49 và FR-64 không khớp nhau
- **Research:** R12 (dòng 355): "Bản đầu loại mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc" (cho Social Publisher).
- **PRD hiện có:** FR-49 chặn mỹ phẩm khỏi Bài đăng, nhưng FR-64 ghi "Mỹ phẩm…: Cho phép kèm kiểm tra giấy tờ công bố", và Hồ sơ pháp lý (FR-84) có cờ "có cho dùng Social Publisher không".
- **Mức độ:** Thấp.
- **Đề xuất:** ghi rõ trong FR-64 rằng cờ Social Publisher của ngành Mỹ phẩm mặc định tắt, để khớp với FR-49 và R12.

#### G18. UJ-2 mô tả dữ liệu flash sale TikTok Shop mà không nguồn nào cung cấp
- **Research:** D1 (dòng 49) "không tìm thấy API flash sale chính thức nào"; delta #14 (dòng 296) "AccessTrade không có endpoint flash sale" [81].
- **PRD hiện có:** UJ-2 có một tai nghe TikTok Shop với đồng hồ đếm ngược và dòng "Đã bán 85%".
- **Mức độ:** Thấp. FR-12 đã xử lý trường hợp thiếu dữ liệu.
- **Đề xuất:** đổi ví dụ trong UJ-2 sang Shopee, hoặc ghi chú rằng thẻ TikTok Shop có thể không có đồng hồ và thanh đã bán.

#### G19. Yêu cầu dẫn tài liệu chứng minh khi dùng từ "nhất" chưa có cơ chế
- **Research:** D4 (dòng 128): muốn dùng "nhất" thì "quảng cáo phải **ghi rõ tên, số hiệu, ngày của tài liệu** đó" [41].
- **PRD hiện có:** FR-51 chỉ cảnh báo và cho Biên tập viên ghi lý do giữ nguyên. Không có chỗ đính kèm tài liệu và không buộc hiển thị trích dẫn của tài liệu.
- **Mức độ:** Thấp.
- **Đề xuất:** trong FR-51, nếu giữ từ "nhất" thì phải đính kèm tài liệu và tự chèn tên, số hiệu, ngày của tài liệu vào caption. Nếu không có tài liệu, người duyệt không duyệt được.

#### G20. Q3 chưa cập nhật suy luận mới của D6
- **Research:** D6 (dòng 285): "Nền tảng nhiều khả năng **không** phải 'nền tảng tích hợp' theo Điều 3(6)"; D6 (dòng 282–284) phân vai người tiếp thị liên kết và bên cung cấp dịch vụ.
- **PRD hiện có:** Q3 vẫn dùng câu hỏi cũ "Nền tảng có cần pháp nhân và đăng ký không?".
- **Mức độ:** Thấp.
- **Đề xuất:** viết lại Q3 theo suy luận mới, gộp với Q21 và G2 thành một bộ câu hỏi cho luật sư.

#### G21. AccessTrade postback cho VN chưa có tài liệu, nhưng PRD liệt kê như năng lực đã có
- **Research:** delta #25 (dòng 302): "Postback cho VN vẫn chưa có tài liệu [25][81]"; D3 (dòng 105): trang postback là trang toàn cầu [26].
- **PRD hiện có:** §4.3, dòng AccessTrade, ghi "postback" là năng lực, không kèm điều kiện (addendum §B có kèm).
- **Mức độ:** Thấp.
- **Đề xuất:** ghi "(chưa xác nhận cho VN)" trong §4.3. NFR-2 và FR-20 coi polling là đường chính.

> Ghi chú về số đếm: G21 cũng là một lỗi trích dẫn. Nó được tính trong 12 lỗ hổng mức thấp và không tính lại ở mục 3.

## 3. Kiểm tra trích dẫn `[n]` (lấy mẫu)

**Khớp với nguồn (đã đối chiếu với phụ lục):**
- FR-1 [94]
- §7: [37], [97], [89][33][91], [38][39], [41], [71], [72], [74][75], [42], [44][98], [16] (khoản 43(6) và 56), [88][77], [69][86], [52], [19], [93][40][96]
- §4.3: [1][24][28][30], [12][13][25][29], [20], [27], [3], [5][9][14], [46][53], [61][62], [64][65]
- FR-9 [46][53]; FR-77 [99] và [79][99][100][101]; FR-78 [16]; FR-79 [69][86]; FR-89 [44][98]; R-13 [16]; R-14 [100]; R-18 [89]; Q2 [44][98][97]; Q16 [16]; Q17 [100][101]
- R-12 ghi "12/52 claim lỗi thời", khớp với research dòng 558.

**Lệch (đều mức thấp):**

| # | Vị trí | Hiện ghi | Vấn đề | Sửa |
|---|---|---|---|---|
| C1 | PRD §7, dữ liệu cá nhân | "thông báo vi phạm dữ liệu trong 72 giờ [95]" | Phụ lục ghi nguồn cho mốc 72 giờ là [94]. [95] là nguồn về DPIA, DPO và chuyển dữ liệu xuyên biên giới | [94] (hoặc [94][95] như research dòng 232) |
| C2 | PRD §4.3, dòng Meta Graph API | "cấm đăng tự động tần suất cao [16][59][60]" | Claim này đến từ [68]. [16] chỉ hỗ trợ ý "chỉ Fan Page" (Lazada khoản 14) | Thêm [68] |
| C3 | PRD SM-8 | "chỉ đạt 0,64–0,89 F1 **trên toàn bộ cặp** [104]" | Research (dòng 258) ghi "tùy biến thể". Cụm "trên toàn bộ cặp" không có trong nguồn. Số liệu sát nhất là [103] (81,6 / 87,1 F1) nhưng không được dẫn | "tùy biến thể benchmark [104]; GPT-4o 81,6–87,1 F1 [103]" |
| C4 | Addendum §E, video của shop | "Meta giảm phân phối nội dung không nguyên bản [68]" | [68] là chính sách spam; nội dung không nguyên bản là [69] | [69] |
| C5 | Addendum §B, Shopee | "khoảng 50 kết quả mỗi lần [1][2]" | Delta #1 (dòng 293): "Con số '~50 kết quả' **không được xác nhận**: mặc định 10… wrapper ghi 500 [99]". Addendum §E lại ghi "tối đa 500" | Sửa theo delta #1 |
| C6 | Addendum §E, bảng tín hiệu đầu tiên | TikTok Shop "[12]… Chưa rõ có lượng bán không" | Đã bị D6c thay thế (`units_sold` [79]). Addendum có hai bảng tín hiệu mâu thuẫn nhau | Xóa bảng cũ |
| C7 | PRD §7, mở đầu | "Căn cứ chi tiết nằm ở research §4" | Research dùng mã D4 và D6, không có §4 | "research D4, D6" |
| C8 | PRD FR-77 so với §4.3 | FR-77: "Tiki: chưa có Nguồn dữ liệu" [100]; §4.3: Tiki có API không chính thức [3] | [100] chỉ nói AccessTrade không có feed Tiki. Hai phần của PRD nói khác nhau (gắn với G6) | "Tiki: không có feed chính thức, chỉ có API không chính thức [3][100]" |

**Lỗi nằm trong research (không phải lỗi của PRD):** Bản đồ lỗi thời (dòng 509) ghi claim Lazada khoản 43(6) là **[82]**, trong khi phụ lục ghi [82] là blog hoa hồng Lazada 60k/30k. Điều khoản 43(6) thuộc [16]. PRD dẫn đúng [16]. Nên báo người duy trì research để sửa ledger.
