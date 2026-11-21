---
title: Gộp kết quả review — PRD Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
created: 2026-11-18
inputs:
  - review-rubric.md
  - review-adversarial.md
  - review-money-flow.md
  - reconcile-plan.md
  - reconcile-research-technical.md
  - reconcile-research-domain.md
checked_against: prd.md, addendum.md, .memlog.md (cùng thư mục)
status: chỉ đọc, chưa sửa PRD
---

# Gộp kết quả review PRD

## Cách đọc

**Ký hiệu nguồn:**

| Ký hiệu | File | Cách ghi mã |
|---|---|---|
| RUB | `review-rubric.md` | File không đánh mã; ghi tên ngắn của finding, ví dụ RUB "Tiki R-6" |
| ADV | `review-adversarial.md` | C-1…C-5, H-1…H-20, M-1…M-27, L-1…L-10 |
| MF | `review-money-flow.md` | MF-01…MF-34 |
| PLAN | `reconcile-plan.md` | G-01…G-26 |
| TECH | `reconcile-research-technical.md` | G1…G21; trích dẫn C1…C8 |
| DOM | `reconcile-research-domain.md` | G1…G21 |

**Quy tắc gộp:**
- Mỗi mục lấy mức cao nhất trong các nguồn. Mục nào bị hạ mức thì ghi "Hạ mức" kèm lý do đã kiểm trong PRD.
- Các quyết định đã chốt không bị mở lại: làm mọi tính năng, không tách MVP; không ví, chuyển khoản thủ công; dùng lại video của shop (FR-78); chưa eKYC, đăng ký bằng số điện thoại hoặc email, Thành viên tự chịu nếu khai sai tài khoản; khung Lĩnh vực động; FR-89 có sẵn nhưng mặc định tắt; SM-8 tính precision trên nhóm được hiển thị. Các mục dưới đây chỉ xử lý hệ quả của các quyết định này.
- Số dòng PRD ghi dạng "L…" là số dòng trong `prd.md` hiện tại.

---

## 1. Tóm tắt số lượng

**Đầu vào:** 202 finding gốc.

| File | Critical | High | Medium | Low | Tổng |
|---|---|---|---|---|---|
| RUB | 0 | 8 | 15 | 7 | 30 |
| ADV | 5 | 20 | 27 | 10 | 62 |
| MF | 4 | 12 | 14 | 4 | 34 |
| PLAN | — | 3 | 10 | 13 | 26 |
| TECH (gồm 8 trích dẫn) | — | 1 | 8 | 20 | 29 |
| DOM | — | 2 | 10 | 9 | 21 |

**Sau khi gộp:** 109 mục, cộng 8 finding bị loại (toàn bộ hoặc một phần).

| Nhóm | Critical | High | Medium | Low | Tổng |
|---|---|---|---|---|---|
| **B** — cần chủ dự án quyết | 0 | 8 | 5 | 0 | **13** |
| **A** — tự sửa được | 4 | 24 | 32 | 24 | **84** |
| **C** — câu hỏi mở | — | — | — | — | **12** |
| Loại | | | | | 8 |

**Hạ mức sau khi kiểm PRD:**
- ADV C-1, C-2, C-3: critical → high (mơ hồ đặc tả, chưa chắc dẫn tới sai tiền; xem A5, A7, B8).
- ADV H-13: high → medium (chỉ xảy ra khi một Nhà bán có từ hai Chương trình cùng bật; xem A30).
- ADV H-16: high → medium (§7 L1544 và Q9 đã ghi nhận một phần; xem B13).
- ADV H-17: high → medium (FR-19 L577 đã giới hạn nhãn vào nhóm đủ điều kiện, chỉ thiếu ca không nhóm; xem A31).
- DOM G1: high → medium (Agoda không có trong dữ liệu khởi tạo, chỉ ảnh hưởng khi mở Du lịch; xem A49).
- ADV M-22: medium → low (FR-51 L723 đã chỉ cảnh báo và cho ghi lý do giữ nguyên, ảnh hưởng gọn trong luồng duyệt; xem A61).

**Thứ tự xử lý gợi ý:** chốt B1, B2, B4, B5, B8 trước; sau đó sửa A1–A28 (lõi tiền, tách quyền, nguồn dữ liệu); rồi tới phần còn lại. Nên sửa xong A critical và A high trước khi chạy `bmad-architecture`.

---

## 2. Nhóm B — cần chủ dự án quyết

### B — High

#### B1. Số người trong đội lúc ra mắt và cách tách quyền chi trả
- **Nguồn:** RUB "Tách quyền có thể làm luồng chi trả không chạy được với đội nhỏ" (high); MF-29 (medium); PLAN G-04 (medium); MF §4 "Ghi chú về kiểm soát" (maker/checker ngân hàng).
- **Mức:** high.
- **Vấn đề:**
  - Theo §4.2 (L284–285, L296) và FR-61 (L1185), chỉ Kế toán xác minh, chỉ Owner phê duyệt Lô chi trả, và người xác minh không phê duyệt lô của mình. Một người giữ cả hai Vai trò thì không hoàn tất được Yêu cầu chi trả nào.
  - "Chế độ đội nhỏ" (L299) chỉ nới cho Chính sách, không nới cho chi trả, Bút toán Điều chỉnh hay duyệt Bài đăng. Memlog không ghi quyết định về chế độ này (PLAN G-04). PRD cũng không nói ai bật nó.
  - PRD không nêu đội có bao nhiêu người lúc ra mắt. Đội 1–2 người không đạt được SM-4, và dễ tạo Tài khoản quản trị "giả" để lách, làm mất ý nghĩa kiểm toán.
- **Chạm memlog:** L16 (CMS nhiều người, nhiều vai trò), L18 (luồng chi trả và tách quyền).
- **Phương án:**
  - **(a)** Ra mắt với tối thiểu ba người: Owner, Kế toán, và một người thứ ba giữ Kiểm soát rủi ro hoặc Admin vận hành. Giữ nguyên tách quyền.
  - **(b)** Mở rộng chế độ đội nhỏ cho chi trả và Bút toán Điều chỉnh, kèm kiểm soát bù:
    - chỉ Owner bật hoặc tắt được, và mỗi lần bật hoặc tắt được ghi Nhật ký kiểm toán;
    - trần tiền mỗi Lô chi trả và mỗi ngày;
    - thời gian chờ cấu hình được giữa phê duyệt và chuyển khoản;
    - thông báo cho một người thứ hai không có quyền thao tác (Người xem báo cáo hoặc cố vấn);
    - đối chiếu sao kê bắt buộc (A3);
    - báo cáo tự duyệt hằng tuần;
    - tự tắt khi có Tài khoản quản trị thứ hai giữ Quyền tài chính.
  - **(c)** Dùng phân quyền tạo lệnh và duyệt lệnh (maker/checker) của internet banking doanh nghiệp làm lớp phê duyệt thứ hai: Kế toán tạo lệnh, Owner duyệt trong app ngân hàng.
- **Khuyến nghị:** (b) kết hợp (c). Ghi vào §4.2 số người và cách gán Vai trò dự kiến lúc ra mắt.
- **Lý do:** dự án cá nhân khó có ngay ba người. (b) giữ luồng chạy được mà vẫn có dấu vết và trần thiệt hại. (c) là kiểm soát duy nhất nằm ở chỗ tiền thật đi ra. Kiểm soát trong CMS chỉ là phòng ngừa trên giấy, vì ai có quyền vào ngân hàng vẫn chuyển được tiền ngoài hệ thống.

#### B2. Tra tên chủ tài khoản qua ngân hàng để bù cho việc chưa eKYC
- **Nguồn:** RUB "Thiếu biện pháp bù cho việc không eKYC" (high); ADV C-4 (phần khớp tên); MF-03 (phần "tài khoản mới có kiểm tra khớp tên không"); RUB Mechanical "FR-2 so với họ tên mà FR-1 không thu".
- **Mức:** high.
- **Vấn đề:**
  - FR-2 (L357) đòi tên chủ tài khoản khớp "họ tên Thành viên đã khai", nhưng FR-1 (L338–347) không thu họ tên. Kể cả khi có trường này, cả hai giá trị đều do Thành viên tự nhập, nên phép so gần như không chứng minh gì. Kẻ chiếm tài khoản chỉ cần sửa họ tên cho khớp.
  - Khi đã chọn không eKYC, mỏ neo danh tính thật duy nhất là tài khoản ngân hàng, vốn đã được ngân hàng định danh. PRD chưa dùng tới mỏ neo này. FR-70 chỉ bắt trùng số tài khoản, không bắt được tài khoản đứng tên người khác.
- **Chạm memlog:** L37 (chưa eKYC, Thành viên tự chịu nếu khai sai). Không mở lại quyết định; đây là biện pháp bù.
- **Phương án:**
  - **(a)** Tra tên tự động qua dịch vụ tra cứu tên tài khoản (NAPAS 247 hoặc VietQR, qua một nhà cung cấp) trước lần chi đầu tới mỗi tài khoản và sau mỗi lần đổi tài khoản. Tên không khớp thì chặn chi. Cần hợp đồng với nhà cung cấp; việc này chỉ là tra cứu, không phải chi hộ nên không trái §9.2.
  - **(b)** Kế toán xác nhận tay: với lần chi đầu tới mỗi Tài khoản nhận tiền, Kế toán nhập tên ngân hàng trả về trên app khi tạo lệnh, kèm ảnh chụp. Hệ thống so với tên đã khai. Lệch thì chặn chi.
  - **(c)** Giữ như hiện tại: chỉ thêm trường họ tên ở FR-1 và so với tên chủ tài khoản tự khai.
- **Khuyến nghị:** (b) cho bản đầu. Thiết kế trường dữ liệu để nâng lên (a) sau mà không đổi luồng.
- **Lý do:** (b) không cần tích hợp, khớp với chuyển khoản thủ công, và chặn được kịch bản chiếm tài khoản rồi đổi sang tài khoản đứng tên người khác. Ghi rõ trong FR-2 hoặc FR-29 rằng đây là biện pháp bù cho quyết định không eKYC.
- **Sửa kèm theo (không phụ thuộc phương án):** FR-1 thêm trường họ tên; đổi họ tên là thao tác nhạy cảm như đổi Tài khoản nhận tiền (A1).

#### B3. Biện pháp bù cho rủi ro Luật 122/2025 Điều 25 khi chưa eKYC
- **Nguồn:** RUB "Rủi ro Điều 25 bị định khung thấp" (high); ADV H-9 (phần chia sẻ link, nâng R-18); ADV M-18 (phần rủi ro chia sẻ link); TECH G4 (phần khoản 43(11) kênh cấp 2).
- **Mức:** high.
- **Vấn đề:**
  - R-18 (L1638) chấm "Trung bình", trong khi §7 (L1558) dẫn rằng Cục TMĐT coi eKYC là điều kiện bắt buộc [91], và FR-38 cấp Mã giới thiệu cho mọi Thành viên kèm chia sẻ qua Zalo và Facebook.
  - Link hoàn tiền là short link affiliate. Thành viên sao chép lên group được, và mọi đơn từ link đó quy về Sub_id của họ. Không FR nào phát hiện việc này. Lazada khoản 43(11) cũng cấm kênh affiliate cấp 2.
  - Ba phương án dự phòng ở R-18 không có điểm móc nào trong FR. Q21 ghi "không chặn xây dựng", nên nếu luật sư trả lời "bắt buộc" sát ngày ra mắt thì không có gì để bật.
- **Chạm memlog:** L37 (chưa eKYC). Không mở lại quyết định.
- **Phương án:**
  - **(a)** Chỉ nâng R-18 lên Cao và đổi nhãn Q21 thành *(chặn ra mắt tính năng Giới thiệu)*, có người chịu trách nhiệm và hạn.
  - **(b)** Làm (a), cộng thêm:
    - công tắc tắt toàn bộ chương trình Giới thiệu (một phần của A29);
    - quy tắc FR-71 phát hiện Link hoàn tiền bị chia sẻ: một Lượt chuyển đổi hoặc Sub_id ra nhiều đơn từ nhiều thiết bị hoặc địa chỉ giao hàng;
    - Điều khoản sử dụng cấm chia sẻ Link hoàn tiền cho người khác mua;
    - một điểm chặn "định danh trước khi cấp Mã giới thiệu hoặc trước lần chi đầu", thiết kế sẵn nhưng mặc định tắt, giống cách làm của FR-89.
  - **(c)** Bỏ link giới thiệu chia sẻ công khai ở bản đầu, chỉ giữ Mã giới thiệu nhập tay.
- **Khuyến nghị:** (b).
- **Lý do:** không phải làm eKYC ngay, nên giữ được quyết định. Nhưng nếu luật sư trả lời "bắt buộc" thì bật được trong vài ngày thay vì phải làm lại. Cách làm cùng khuôn với FR-89 mà anh đã chấp nhận.

#### B4. Quyền truy cập API và văn bản cho phép cashback: lấy trước khi viết code hay trước khi ra mắt
- **Nguồn:** TECH G1 (high).
- **Mức:** high.
- **Vấn đề:**
  - Research R3 đặt mốc "trước khi viết code". Q1 và Q3 (L1679, L1681) chỉ ghi "chặn ra mắt".
  - Quyền Shopee Affiliate Open API được cấp theo từng tài khoản, có thể bị từ chối hoặc đưa vào blacklist, và không có đường thay thế bằng cào dữ liệu.
  - Vì làm mọi tính năng ngay (§9.1), các Bộ kết nối Shopee, Lazada, TikTok cùng FR-6, FR-16, FR-20, FR-77 có thể được xây xong trước khi biết có được cấp quyền.
  - R-1 gộp "khóa tài khoản API" chung với rủi ro bị từ chối cashback.
- **Phương án:**
  - **(a)** Điều kiện tiên quyết theo từng Chương trình: không bắt đầu Bộ kết nối của một Chương trình khi chưa có tài khoản đã duyệt và văn bản về cashback (với Lazada là văn bản duyệt theo Điều 50). Khung Lĩnh vực động, luồng lõi và Bộ kết nối chung vẫn xây song song.
  - **(b)** Không viết code nào trước khi có đủ tài khoản và văn bản của Shopee, AccessTrade và Ecomobi (đúng R3).
  - **(c)** Giữ mốc "trước ra mắt" như hiện tại và chấp nhận rủi ro.
- **Khuyến nghị:** (a). Thêm mục "Điều kiện tiên quyết trước khi xây Bộ kết nối" vào §9.1. Đổi nhãn Q1 thành "chặn xây Bộ kết nối của Chương trình tương ứng". Tách khỏi R-1 một rủi ro riêng "không được cấp hoặc bị blacklist Shopee Affiliate Open API", kèm phương án dự phòng (Shopee qua Mạng affiliate nếu có).
- **Lý do:** khung động không phụ thuộc Nhà bán nào, nên không cần chờ. Nhưng không nên đổ công vào Bộ kết nối của một kênh có thể không bao giờ được cấp quyền.

#### B5. Điều kiện ra mắt gom về một chỗ, và hành vi khi một điều kiện chưa đạt
- **Nguồn:** RUB "Chưa có điều kiện ra mắt gom lại một chỗ" (high); RUB "R-10 dựa vào năng lực không có FR, không có tiêu chí để lùi" (medium, phần tiêu chí); TECH G2 (phần điều kiện tiên quyết về hình thức pháp lý).
- **Mức:** high.
- **Vấn đề:**
  - Các điều kiện chặn nằm rải ở Q1, Q2, Q3, Q4, Q21, FR-9, FR-19/SM-8, FR-88, không có người chịu trách nhiệm và không có hạn.
  - Không nơi nào nói điều gì xảy ra khi một điều kiện chưa đạt: lùi cả bản phát hành, hay phần đó ra mắt ở trạng thái tắt. Ví dụ FR-19 (L580): nếu SM-8 chưa đạt thì có chặn luôn so sánh giá không?
  - NOTE §9.1 (L1607) nói sẽ "quay lại" nếu tiến độ không đạt, nhưng không có ngưỡng.
- **Chạm memlog:** L11 (làm mọi tính năng, không tách MVP). Mọi phương án dưới đây đều giữ quyết định này: tính năng vẫn được xây đủ.
- **Phương án:**
  - **(a)** Một điều kiện chưa đạt thì lùi cả bản phát hành.
  - **(b)** Mỗi điều kiện gắn với một phạm vi. Chưa đạt thì riêng phạm vi đó ra mắt ở trạng thái tắt bằng công tắc tính năng (A29), phần còn lại vẫn ra mắt.
  - **(c)** Không lập bảng, xử lý từng trường hợp khi tới gần ngày ra mắt.
- **Khuyến nghị:** (b). Thêm §9.3 "Điều kiện ra mắt", dạng bảng: điều kiện | chặn cái gì (toàn bộ / trụ cột / Nhà bán / Chương trình / chi tiền thật) | người chịu trách nhiệm | hạn | hành vi khi chưa đạt. Các dòng tối thiểu:
  - Q1 theo từng Chương trình → Chương trình đó mở ở dạng không hoàn tiền (FR-88).
  - Q2 và hình thức pháp lý của Chủ hệ thống (C3) → mở đăng ký, ghi Sổ hoàn tiền, nhưng tắt Yêu cầu chi trả.
  - Q3 → chặn ra mắt công khai.
  - Q21 → tắt tính năng Giới thiệu (B3).
  - FR-9 theo từng Nhà bán → Nhà bán đó không hiện (FR-80).
  - SM-8 → FR-17 chạy chế độ không nhóm; tắt FR-10 và nhãn FR-18.
  - Q11 → Social Publisher chỉ chạy nội bộ, không đăng công khai.
  - Q16 theo Nhà bán → tắt FR-78 cho Nhà bán đó.
- **Lý do:** (b) giữ quyết định làm đủ tính năng, nhưng ngày ra mắt không bị một câu hỏi pháp lý đơn lẻ giữ lại. Ví dụ "nếu chưa đạt thì chỉ ra mắt Trụ cột 1" trong RUB bị loại vì đó là tách MVP (xem mục Loại, L2).

#### B6. Tiki: hiện hay không, và hiện theo cách nào
- **Nguồn:** RUB "Tiki: lời hứa ở R-6 mâu thuẫn với FR-80, FR-81 và FR-88" (high); ADV H-6 (high); TECH G6 (medium); TECH C8 (trích dẫn FR-77 so với §4.3).
- **Mức:** high.
- **Vấn đề:**
  - R-6 (L1627) hứa "Tiki vẫn có trong so sánh giá và Deal". §3 (L167), §9.1 (L1599) và UJ-3 (L100) tính Tiki là một trong bốn Sàn TMĐT.
  - Nhưng FR-80 (L1295) chỉ cho Nhà bán hiện khi có ít nhất một Chương trình đang bật và đã đạt kiểm thử attribution. FR-81 (L1359) tính Năng lực Nhà bán từ các Chương trình. FR-8 (L437) cấm link thiếu tracking. Tiki không có kênh affiliate nào, nên theo chính PRD, Tiki không thể hiện.
  - Nguồn dữ liệu Tiki là API không chính thức (§4.3 L309), nhưng FR-77 (L657) ghi "Tiki: chưa có Nguồn dữ liệu". R-6 không nêu rủi ro điều khoản của việc dùng API không chính thức.
- **Chạm memlog:** L7 và L11. Research khuyên lùi Tiki, anh đã bác các khuyến nghị lùi phạm vi.
- **Phương án:**
  - **(a)** Bỏ Tiki khỏi dữ liệu khởi tạo cho tới khi Q5 có kênh affiliate. Sửa §1, §3, §9.1, R-6, UJ-3. Khung cho phép thêm Tiki bằng cấu hình về sau.
  - **(b)** Thêm kiểu Nhà bán "chỉ tham khảo giá": không có Chương trình; nút "Xem trên Tiki" là link thường không tracking; ghi rõ "không có hoàn tiền". Miễn mục 9 (kiểm thử attribution) của FR-88. Sửa FR-80, FR-81, FR-8. Nguồn dữ liệu không chính thức phải được Owner bật riêng, gắn nhãn best-effort và có công tắc tắt (A23).
  - **(c)** Tiki chỉ hiện khi tìm được một nguồn dữ liệu chính thức. Cho tới lúc đó, Tiki có trong dữ liệu khởi tạo ở trạng thái Nháp.
- **Khuyến nghị:** (b).
- **Lý do:** (b) giữ đúng ý anh muốn có Tiki trong so sánh giá, và khái niệm này dùng lại được cho các Nhà bán khác chưa có kênh. Đổi lại, Tiki không mang về doanh thu và dựa vào một API dễ gãy, nên rủi ro đó phải được ghi ở R-6. Nếu anh thấy rủi ro điều khoản không đáng, (a) là phương án rẻ nhất.

#### B7. Mỹ phẩm có được dùng trong Social Publisher không
- **Nguồn:** ADV H-7 (high); PLAN G-02 (high); TECH G17 (low).
- **Mức:** high.
- **Vấn đề:**
  - FR-49 (L672) chặn mỹ phẩm, thực phẩm chức năng, thiết bị y tế và thuốc khỏi Bài đăng.
  - FR-64 (L1209) nói FR-49 dùng danh sách của FR-64, nhưng danh sách khởi tạo của FR-64 (L1213) ghi "Mỹ phẩm và thực phẩm thường: Cho phép kèm kiểm tra giấy tờ công bố".
  - Có hai nghĩa "bị chặn" đang dùng chung một từ: chặn ở mọi bề mặt (FR-64 L1212) và chỉ chặn ở Social Publisher (FR-49; cờ "có cho dùng Social Publisher không" ở FR-84 L1274). Giá trị mặc định của cờ này cho mỹ phẩm không được ghi.
  - "Cho phép kèm kiểm tra" chưa nói ai kiểm tra, ở cấp nào (Nhà bán, shop hay Sản phẩm), và lưu bằng chứng ở đâu. Hệ thống không có thực thể shop.
- **Chạm memlog:** không có quyết định nào mở mỹ phẩm cho Social Publisher. Plan L158 và research R12 đều chặn ở bản đầu.
- **Phương án:**
  - **(a)** Chặn mỹ phẩm, thực phẩm chức năng, thiết bị y tế và thuốc ở Social Publisher. Ở Deal và so sánh giá, mỹ phẩm được "Cho phép kèm kiểm tra". FR-64 tách thành hai danh sách: "Chặn toàn nền tảng" và "Chặn ở Social Publisher".
  - **(b)** Cho phép mỹ phẩm ở Social Publisher, kèm kiểm tra giấy công bố cho từng Sản phẩm và nhãn bổ sung.
  - **(c)** Chặn mỹ phẩm trên toàn nền tảng.
- **Khuyến nghị:** (a). Sửa FR-49 để tham chiếu danh sách "Chặn ở Social Publisher" thay vì liệt kê cứng. Đặc tả "Cho phép kèm kiểm tra" ở cấp Sản phẩm: Admin vận hành kiểm, lưu bằng chứng trên Sản phẩm, chưa kiểm thì không hiện ở Deal.
- **Lý do:** khớp với plan, research và chính §7 (L1563: "Loại các ngành có quy định quảng cáo riêng khỏi Social Publisher"). (b) cần quy trình kiểm giấy tờ mà hệ thống chưa có chỗ lưu. (c) bỏ mất một ngành hoa hồng cao mà addendum §G khuyên ưu tiên cho hoàn tiền.

#### B8. Chính sách được áp theo thời điểm nào
- **Nguồn:** ADV C-3 (critical); RUB "Lấy phiên bản Chính sách ở thời điểm bấm link hay đặt đơn chưa thống nhất" (medium); MF-19 (medium); ADV H-8 (phần thời hạn Quan hệ giới thiệu).
- **Mức:** high. **Hạ mức** từ critical: FR-7 (L187) ghi rõ Hoàn tiền dự kiến là ước tính, nên chênh lệch gây Khiếu nại chứ không làm sai sổ. Vẫn để ở mức high vì đây là quyết định cấu trúc.
- **Vấn đề:**
  - FR-8 (L436) lưu "phiên bản Chính sách" vào Lượt chuyển đổi lúc bấm. FR-24 (L842) và §5.8 (L930) áp theo "thời điểm đặt đơn". §5.9 (L1011) dùng mốc thứ ba, "thời điểm phát sinh đơn".
  - Thành viên bấm lúc 23:58 ngày 12/12 khi đang có kỳ 80%, đặt đơn lúc 00:03 ngày 13/12, và nhận mức nền.
  - "Thời điểm đặt đơn" chưa được định nghĩa cho Lĩnh vực có nhiều mốc ngày, cho kênh chỉ báo thời điểm duyệt, và cho múi giờ của kênh.
  - Chưa cấm phê duyệt một phiên bản có Kỳ hiệu lực bắt đầu ở quá khứ (hồi tố).
  - Thời hạn Quan hệ giới thiệu lấy theo phiên bản lúc đăng ký hay lúc phát sinh đơn chưa rõ.
- **Chạm memlog:** L20 ("policy versions apply by order time").
- **Phương án:**
  - **(a)** Thời điểm đặt đơn do kênh báo về, quy về Asia/Ho_Chi_Minh theo múi giờ khai cho Chương trình. Kênh không báo thì dùng thời điểm của Lượt chuyển đổi. Phiên bản lưu trên Lượt chuyển đổi chỉ dùng để hiển thị. Thẻ tóm tắt ghi "mức hoàn áp theo thời điểm đặt đơn", và cảnh báo khi Kỳ hiệu lực đang áp dụng còn dưới 2 giờ.
  - **(b)** Thời điểm của Lượt chuyển đổi (lúc bấm). Thành viên nhận đúng mức đã thấy.
  - **(c)** Mức có lợi hơn cho Thành viên giữa hai mốc, trong cửa sổ cookie.
- **Khuyến nghị:** (a).
- **Lý do:** khớp memlog L20, FR-24 và §5.8. Dễ đối soát vì mốc nằm trên dữ liệu của kênh. (b) mở đường cho việc sinh link hàng loạt trong kỳ khuyến mại để giữ mức cao. (c) làm tăng chi phí và khó giải thích.
- **Sửa kèm theo phương án (a):**
  - §3 định nghĩa "thời điểm đặt đơn".
  - Mẫu vòng đời đơn chỉ định mốc ngày nào dùng để chọn Chính sách (mặc định là ngày đặt).
  - Chính sách giới thiệu và Thưởng khuyến mại dùng cùng mốc; sửa §5.9 L1011.
  - FR-34: không phê duyệt được phiên bản có thời điểm bắt đầu ở quá khứ.
  - Quan hệ giới thiệu chốt thời hạn và trần của phiên bản Chính sách giới thiệu có hiệu lực lúc đăng ký.

### B — Medium

#### B9. Thưởng giới thiệu: cơ sở tính và rủi ro bị coi là đa cấp
- **Nguồn:** TECH G3 (medium); PLAN G-05 (medium); ADV H-8 (phần quy tắc (c) tính trên Hoa hồng gộp).
- **Mức:** medium.
- **Vấn đề:**
  - Research R7 khuyên "bỏ % trọn đời hoặc để luật sư rà soát trước". FR-33(c) (L961) vẫn giữ thưởng X% trên mọi đơn trong thời hạn Quan hệ giới thiệu, và thời hạn là tham số tự do, không có mức tối đa. §10 không có rủi ro đa cấp, §13 không có câu hỏi về đa cấp. D6e của research ghi rằng tiền hoàn của người mua cộng thưởng của người giới thiệu vẫn có thể bị lập luận là hai tầng.
  - Plan L123 và memlog L15 ghi quy tắc (b) là "người giới thiệu nhận hoa hồng của đơn đầu tiên". FR-33(b) (L960) đổi cơ sở tính thành "phần Chủ hệ thống giữ lại". FR-33(c) lại tính trên tổng Hoa hồng. Cùng một đơn, số thưởng chênh 2–4 lần tùy cơ sở.
- **Chạm memlog:** L15 (anh nêu ví dụ "5% hoa hồng của Owner từ đơn của người được giới thiệu"), L20 (thưởng trích từ phần giữ lại).
- **Phương án:**
  - **(a)** Giữ cả ba quy tắc. Cho chọn cơ sở tính trong tham số của (b) và (c): tổng Hoa hồng hoặc phần giữ lại. Trần luôn là phần giữ lại (A16). Thêm R-20 "thưởng theo % bị coi là dấu hiệu đa cấp", đặt trần thời hạn Quan hệ giới thiệu (ví dụ ≤ 90 ngày) và trần thưởng. Gộp việc rà soát FR-33(c) vào câu hỏi gửi luật sư cùng Q21.
  - **(b)** Bỏ quy tắc (c) ở bản đầu, chỉ giữ (a) và (b).
  - **(c)** Giữ (c) nhưng bắt buộc tính trên phần giữ lại.
- **Khuyến nghị:** (a). Mặc định của (b) theo memlog L15: tính trên Hoa hồng của đơn đầu tiên, giới hạn bởi phần giữ lại.
- **Lý do:** memlog L15 cho thấy anh muốn có thưởng theo %. (a) giữ ý đó, đóng lỗ "chi quá phần giữ lại", và đưa rủi ro đa cấp vào bảng rủi ro thay vì để ngầm.

#### B10. Mặc định Điều kiện khả dụng và trần phơi nhiễm dòng tiền
- **Nguồn:** RUB "Mặc định Điều kiện khả dụng làm Chủ hệ thống chi trước khi nhận tiền" (medium); MF-28 (medium).
- **Mức:** medium.
- **Vấn đề:**
  - Mặc định là "kênh affiliate đã duyệt" (FR-25 L855). AccessTrade chỉ trả khoản đã duyệt, tối thiểu 200.000đ, vào ngày 18 và 25, đối soát 2–4 tháng (§4.3 L306). Shopee có quyền thu hồi sau khi đã trả [52].
  - Thành viên rút được khoản mà Chủ hệ thống chưa nhận, hoặc sẽ không bao giờ nhận nếu Chương trình bị khóa (R-1, R-13).
  - PRD chỉ có dashboard nghĩa vụ (FR-73), không có trần và không có cảnh báo.
- **Chạm memlog:** L21 (mặc định "affiliate approved").
- **Phương án:**
  - **(a)** Giữ mặc định. Thêm trần "đã chi mà kênh chưa trả" cho từng Chương trình và cho toàn hệ thống. Vượt trần thì Bút toán mới của Chương trình đó tự chuyển sang Điều kiện khả dụng "Chủ hệ thống đã nhận tiền", và Owner nhận cảnh báo.
  - **(b)** Đổi mặc định sang "Chủ hệ thống đã nhận tiền". Cần thực thể Kỳ đối soát (A14).
  - **(c)** Đặt mặc định theo từng Chương trình: Chương trình có tỉ lệ thu hồi cao hoặc chu kỳ trả dài dùng "đã nhận tiền".
- **Khuyến nghị:** (a).
- **Lý do:** giữ được trải nghiệm rút tiền nhanh (SM-4) mà vẫn giới hạn được số tiền có thể mất. (b) làm Thành viên chờ thêm 1–2 tháng ở mọi đơn.

#### B11. Trạng thái dùng lại media của Lazada lúc ra mắt
- **Nguồn:** RUB "Lazada: mặc định dùng lại media và phạm vi ảnh hưởng chưa được nói rõ" (medium).
- **Mức:** medium.
- **Vấn đề:**
  - FR-78 (L682) có cờ cảnh báo cho Lazada (khoản 43(6) [16]) và công tắc tắt theo Nhà bán, nhưng không nói lúc ra mắt công tắc của Lazada đang bật hay tắt.
  - R-13 chỉ tính hậu quả ở cấp Bài đăng. Hậu quả lớn nhất là mất Chương trình Lazada, kéo theo Hoa hồng chờ của mọi Thành viên mua Lazada, và PRD chưa nối hậu quả đó với R-1 và R-9.
- **Chạm memlog:** L36 (giữ dùng lại media dù Lazada cấm; giảm thiểu bằng cờ cảnh báo và công tắc theo Nhà bán).
- **Phương án:**
  - **(a)** Lúc ra mắt tắt dùng lại media của shop cho riêng Lazada. Bật lại khi có văn bản cho phép (Q16). Các Nhà bán khác giữ như FR-78.
  - **(b)** Bật cho Lazada kèm cờ cảnh báo như hiện tại, chấp nhận rủi ro mất Chương trình.
  - **(c)** Với Lazada, chỉ dùng tài liệu do Lazada cung cấp (khoản 56), không dùng media của shop.
- **Khuyến nghị:** (a).
- **Lý do:** đây đúng là công tắc giảm thiểu anh đã chọn ở memlog L36, chỉ cần chốt giá trị ban đầu. Với Lazada, điều khoản đã rõ là cấm, và cái giá phải trả là toàn bộ Hoa hồng Lazada, không chỉ một Bài đăng.
- **Sửa kèm theo (A52):** R-13 thêm hậu quả "đình chỉ Chương trình → ảnh hưởng Số dư chờ duyệt", trỏ sang A19.

#### B12. Tag % giảm trên thẻ Deal và tên "Giá Siêu Rẻ Kịch Sàn"
- **Nguồn:** RUB "% giảm trên thẻ Deal gộp cả tiền hoàn chưa chắc chắn" (medium); ADV M-12 (medium); PLAN G-11 (medium).
- **Mức:** medium.
- **Vấn đề:**
  - FR-12 (L501) tính tag % giảm trên Giá sau hoàn so với giá gốc (UJ-2 hiện "-52%"). Giá sau hoàn có chứa Hoàn tiền dự kiến, là ước tính có thể mất. Đây là rủi ro quảng cáo gây hiểu nhầm, cùng loại với "rẻ nhất" mà §7 đã né.
  - Plan L75–77 có tên marketing "Giá Siêu Rẻ Kịch Sàn" và "tag % giảm giá kịch sàn". PRD gộp vào thuật ngữ "Giá sau hoàn" mà không ghi là quyết định đổi tên. "Kịch sàn" cũng là một khẳng định tuyệt đối.
- **Phương án:**
  - **(a)** Tag % giảm tính trên giá deal so với giá gốc. Tiền hoàn hiện ở một dòng riêng, ví dụ "-40% · hoàn thêm ~X đ".
  - **(b)** Giữ cách tính trên Giá sau hoàn, nhưng bắt buộc có ghi chú ngay cạnh tag: "đã gồm hoàn tiền dự kiến".
  - **(c)** Hiện cả hai mức % trên thẻ.
- **Khuyến nghị:** (a). Thêm một dòng vào FR-12 và §7: "Giá sau hoàn" là thuật ngữ nghiệp vụ; nhãn hiển thị do UX chọn nhưng không dùng từ tuyệt đối như "kịch sàn" hay "nhất" khi không có căn cứ.
- **Lý do:** vẫn giữ được thông điệp "deal chồng deal" vì tiền hoàn vẫn hiện ngay trên thẻ, mà không quảng cáo một con số chưa chắc chắn.

#### B13. Bắt buộc khai Tài khoản nhận tiền ngay khi đăng ký
- **Nguồn:** ADV H-16 (high); TECH G16 (low).
- **Mức:** medium. **Hạ mức** từ high: §7 (L1544) đã ghi hệ quả mất miễn trừ, và Q9 (L1687) đã có phương án khác. Phần còn thiếu chỉ là góc nhìn pháp lý.
- **Vấn đề:**
  - FR-2 (L354) không cho hoàn tất đăng ký khi chưa khai Tài khoản nhận tiền. Nếu dữ liệu nhạy cảm là điều kiện để dùng mọi tính năng, kể cả Cảnh báo giá, thì "đồng ý tách theo mục đích" ở FR-1 có thể không còn là tự nguyện.
  - Việc này cũng làm tăng số người có dữ liệu nhạy cảm bị lưu, kể cả người không bao giờ được hoàn tiền.
  - Q9 mới xét việc này dưới góc tỉ lệ hoàn tất đăng ký.
- **Chạm memlog:** L12 (Thành viên khai số tài khoản khi đăng ký).
- **Phương án:**
  - **(a)** Giữ bắt buộc lúc đăng ký. Thêm góc pháp lý vào Q9 và gửi luật sư cùng Q2.
  - **(b)** Giữ mặc định bắt buộc lúc đăng ký, nhưng làm thành cấu hình ("lúc đăng ký" hoặc "trước Yêu cầu chi trả đầu tiên") để đổi được mà không cần phát hành phiên bản mới.
  - **(c)** Chuyển sang khai trước Yêu cầu chi trả đầu tiên.
- **Khuyến nghị:** (b).
- **Lý do:** giữ quyết định hiện tại. Nếu luật sư cho rằng cách thu này không tự nguyện, chỉ cần đổi cấu hình.

---

## 3. Nhóm A — tự sửa được

### A — Critical

#### A1. Yêu cầu chi trả không chốt Tài khoản nhận tiền
- **Nguồn:** ADV C-4 (critical); MF-03 (critical); PLAN G-10 (medium).
- **Vấn đề:**
  - FR-3 (L366) chỉ chặn *tạo* yêu cầu mới trong 48 giờ sau khi đổi tài khoản. FR-30 (L904) không nói file chuyển khoản lấy số tài khoản từ đâu.
  - Kẻ chiếm tài khoản đổi số tài khoản khi đang có yêu cầu ở trạng thái Đã xác minh hoặc Đã phê duyệt. Nếu file lấy tài khoản hiện tại, tiền đi tới kẻ đó, và FR-2 (L359) nói nền tảng "không chi lại".
  - Đổi họ tên chưa được coi là thao tác nhạy cảm.
- **Sửa:**
  - FR-28 thêm hệ quả: "Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền tại lúc tạo. File chuyển khoản và mã QR (FR-30) dùng bản sao này."
  - FR-3 thêm hệ quả: "Đổi Tài khoản nhận tiền khi có Yêu cầu chi trả chưa Đã chuyển thì yêu cầu đó tự chuyển sang *Bị từ chối* với lý do 'Tài khoản nhận tiền đã thay đổi'. Số tiền trả về Số dư khả dụng. File hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu."
  - FR-3 thêm: "Yêu cầu chi trả đầu tiên tới tài khoản mới luôn qua xác minh thủ công, kèm kiểm tra tên theo B2."
  - FR-4 thêm: "Đổi họ tên là thao tác nhạy cảm: cần OTP, có thời gian chờ như FR-3, và được ghi Nhật ký kiểm toán."
  - §10 thêm rủi ro "chiếm tài khoản để đổi nơi nhận tiền", trỏ về A1 và B2 (R-8 hiện chỉ nói rò rỉ dữ liệu).

#### A2. Super Admin tự gán được Vai trò Chủ hệ thống
- **Nguồn:** ADV C-5 (critical); MF-04 (critical).
- **Vấn đề:**
  - Ma trận §4.2 (L271) cho Super Admin "Quản lý Tài khoản quản trị & Vai trò". FR-59 (L1164) cho Super Admin gán Vai trò. FR-61 (L1185) chỉ giới hạn Quyền nào thuộc Vai trò Owner, không giới hạn *ai* được gán Vai trò Owner.
  - Super Admin gán Owner cho chính mình hoặc cho một tài khoản giả, rồi phê duyệt Lô chi trả. Giả định ở §4.2 (L258) mất hiệu lực.
- **Sửa:**
  - FR-59 thêm hệ quả: "Chỉ Owner hiện tại gán hoặc gỡ được Vai trò Owner. Không Tài khoản quản trị nào tự gán Vai trò cho chính mình."
  - FR-59 thêm: "Gán, gỡ hoặc sửa một Vai trò có Quyền tài chính (xác minh, phê duyệt, ghi nhận chuyển khoản, duyệt Điều chỉnh, xem Tài khoản nhận tiền đầy đủ) cần Owner duyệt, có hiệu lực sau một thời gian chờ cấu hình được, và gửi thông báo tới mọi Owner."
  - FR-61: Super Admin không tạo được Vai trò tùy chỉnh chứa Quyền tài chính.
  - §4.2: ghi rõ chỉ Owner bật hoặc tắt chế độ đội nhỏ (B1).

#### A3. Chi trả hai lần và bước chuyển khoản tay không có kiểm soát đầu ra
- **Nguồn:** MF-02 (critical); RUB "Bước chuyển khoản tay chưa có kiểm soát đầu ra" (high); MF-14 (phần lỗi vận hành); RUB "chỗ nhỏ chưa có tiêu chí xong" (phần *Hoàn tất*); ADV H-1 (phần *Hoàn tất*).
- **Vấn đề:**
  - FR-30 (L910) cho nhập hàng loạt kết quả từ file. Nhập lại cùng file, hoặc hai Kế toán cùng đánh dấu, có thể sinh hai Bút toán Chi trả. NFR-4 (L1512) chỉ đòi idempotent cho sự kiện đồng bộ.
  - Kế toán vừa chuyển tiền vừa tự ghi kết quả. *Chuyển thất bại* trả tiền về Số dư khả dụng mà không cần bằng chứng hay người thứ hai. Nếu thực tế đã chuyển thành công, Thành viên được chi hai lần.
  - Không có đối chiếu với sao kê ngân hàng. FR-23 chỉ đối chiếu dòng tiền vào. *Hoàn tất* (L891) không có điều kiện kích hoạt.
- **Sửa:**
  - FR-29 thêm hệ quả: "Mỗi Yêu cầu chi trả sinh tối đa một Bút toán Chi trả. Mã giao dịch ngân hàng là duy nhất trong toàn hệ thống. Đánh dấu lại hoặc nhập trùng trả về kết quả cũ, không sinh Bút toán mới."
  - FR-29 thêm: "Đánh dấu *Chuyển thất bại* cần đính kèm bằng chứng (thông báo hoàn tiền hoặc ảnh lỗi của ngân hàng) và cần một người khác người ghi xác nhận."
  - FR mới **FR-90 Đối chiếu chi trả:** "Kế toán nhập sao kê tài khoản chi theo kỳ. Hệ thống khớp từng dòng ghi nợ với Yêu cầu chi trả qua mã yêu cầu trong nội dung chuyển khoản (FR-30), rồi báo: dòng chuyển không có yêu cầu, chuyển trùng, lệch số tiền, yêu cầu Đã chuyển mà không thấy trên sao kê."
  - FR-29: định nghĩa "*Hoàn tất* khi giao dịch đã khớp sao kê (FR-90)". Không cho chuyển một yêu cầu từ Đã chuyển sang trạng thái thất bại khi chưa đối chiếu.
  - FR-29: "Lỗi chuyển do vận hành (sai người nhận, sai số tiền) được ghi thành *Sự cố chi trả*, có người chịu trách nhiệm và số tổn thất. Thành viên vẫn được chi đúng số tiền yêu cầu. Tiền chi thừa được thu hồi bằng Bút toán Điều chỉnh âm có người duyệt."
  - Addendum §F: khuyến nghị dùng ngân hàng có phân quyền tạo lệnh và duyệt lệnh (xem B1).

#### A4. Postback và file đối soát không được xác thực, nên có thể tạo đơn giả rồi được chi tiền
- **Nguồn:** MF-01 (critical); MF-10 (phần file đối soát).
- **Vấn đề:**
  - FR-20 (L798) xử lý postback ngay. FR-86 (L1330) có "URL nhận postback chung". NFR-5 không có yêu cầu xác thực postback.
  - Postback giả mang Sub_id của kẻ gian và trạng thái "approved" sẽ tạo Bút toán. Với mặc định "kênh đã duyệt" (FR-25), Bút toán khả dụng ngay.
  - File đối soát do Kế toán tải lên (FR-86 L1336) cũng tạo được Đơn ghi nhận mà không qua người thứ hai.
- **Sửa:**
  - FR-86 thêm hệ quả: "Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo (chữ ký HMAC, token bí mật hoặc danh sách IP cho phép). Postback không xác thực bị từ chối và ghi log."
  - FR-25 thêm: "Với Chương trình có API báo cáo, một Đơn ghi nhận chỉ đạt Điều kiện khả dụng khi trạng thái Đã duyệt đã được xác nhận bằng báo cáo kéo từ kênh. Postback chỉ tạo hoặc cập nhật trạng thái Chờ duyệt."
  - FR-71 thêm quy tắc mặc định: "Đơn có Hoa hồng vượt ngưỡng cấu hình của Chương trình, hoặc vượt Trần hoa hồng đã khai, tự gắn cờ cho Kiểm soát rủi ro."
  - FR-86: "Mỗi file đối soát tải lên ở trạng thái Chờ duyệt. Người duyệt không được là người tải lên. Đơn ghi nhận từ file mang nhãn nguồn, và nhãn hiện khi xác minh chi trả (FR-29)."
  - NFR-5 thêm một dòng trỏ về các yêu cầu trên.

### A — High

#### A5. Sổ hoàn tiền vừa "chỉ thêm" vừa "tính lại" và "hủy" Bút toán
- **Nguồn:** ADV C-1 (critical); MF-18 (medium).
- **Hạ mức** từ critical: NFR-4 (L1511) đã nói rõ "không sửa hay xóa Bút toán cũ", nên kiến trúc sư nhiều khả năng sẽ chọn sổ chỉ thêm. Vẫn để high vì schema phụ thuộc vào điểm này.
- **Vấn đề:**
  - FR-24 (L847–848): "số tiền Bút toán được tính lại", "Bút toán tương ứng bị hủy". Hai câu này trái NFR-4.
  - §3 (L195–197) không định nghĩa trạng thái của Bút toán và quy ước dấu. Con số "Đã chi" (FR-27) không có trong §3. Tiền "đang chờ chi" (FR-28) không phải Bút toán.
  - Đối chiếu NFR-4 (L1513) là phép so một con số với chính nó, nên không kiểm được gì.
- **Sửa:**
  - FR-24 viết lại: "Tính lại, hủy và thu hồi đều thể hiện bằng *Bút toán đảo* tham chiếu Bút toán gốc, rồi thêm Bút toán mới nếu cần."
  - §3 bổ sung: trạng thái của số tiền (chờ duyệt, khả dụng, đang khóa chi, đã chi), quy ước dấu (Chi trả là số âm), định nghĩa "Đã chi", và loại Bút toán "Khóa chi" hoặc cách biểu diễn tương đương cho số tiền FR-28 khóa lại.
  - NFR-4 viết lại dòng đối chiếu: "Tổng phần đã chia của các Đơn ghi nhận khớp tổng Bút toán Hoàn tiền đơn; tổng Bút toán theo từng Thành viên khớp số dư lưu sẵn (nếu có); kết quả đối chiếu với sổ cái (A6)."

#### A6. Thiếu sổ cái của Chủ hệ thống; dashboard báo thấp nghĩa vụ
- **Nguồn:** MF-16 (high); ADV M-4 (medium); MF-25 (medium).
- **Vấn đề:**
  - Chỉ có sổ theo Thành viên. Owner không trả lời được: kênh còn nợ bao nhiêu, đang nợ Thành viên bao nhiêu, thuế phải nộp bao nhiêu, thu hồi chưa bù được bao nhiêu.
  - FR-73 (L1459) tính "nghĩa vụ = chờ duyệt + khả dụng". Công thức bỏ sót tiền đang khóa cho chi trả, và số dư âm kéo tổng xuống.
  - FR-75 không ghi các thao tác: tải file đối soát, ghi nhận kênh đã trả, đổi tỉ giá, đổi ánh xạ trạng thái, chạy lại đồng bộ, đổi Quyền hoàn tiền, xóa nợ.
- **Sửa:**
  - NFR-4 thêm: "Mỗi Bút toán của Thành viên có bút toán đối ứng trong sổ cái của Chủ hệ thống, với tối thiểu các tài khoản: Phải thu kênh (theo Chương trình), Phải trả Thành viên (chờ duyệt, khả dụng, đang chi), Phải thu Thành viên (số dư âm), Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất."
  - NFR-4: đối chiếu hằng ngày gồm tổng nợ bằng tổng có; Phải trả Thành viên khớp Sổ hoàn tiền; Chi trả khớp sao kê (A3); Phải thu kênh khớp Kỳ đối soát (A14).
  - FR-73 sửa: "Phải trả Thành viên = tổng phần dương của chờ duyệt, khả dụng và đang khóa chi. Phải thu Thành viên = tổng các số dư âm, hiện riêng."
  - FR-74 thêm: báo cáo luân chuyển nghĩa vụ theo kỳ (đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ), tuổi nợ âm, phải thu kênh theo Kỳ đối soát, giá trị Đơn chưa quy được, tổn thất.
  - FR-75 bổ sung các thao tác nêu trên.

#### A7. Mô hình quy tắc của Chính sách hoàn tiền chưa đủ để tính tiền
- **Nguồn:** ADV C-2 (critical); MF-15 (high).
- **Hạ mức** từ critical: đây là chỗ mơ hồ của thuật toán, sửa được bằng đặc tả trước khi viết code, chưa chắc dẫn tới sai tiền.
- **Vấn đề:**
  - FR-31 (L938, L941) chỉ xếp hạng từng chiều riêng lẻ: Sản phẩm > Ngành hàng > Nhà bán > Lĩnh vực. UJ-7 (L137) cần quy tắc trên tổ hợp (Thời trang × Shopee). Chưa biết quy tắc "Thời trang" (mọi Nhà bán) hay quy tắc "Shopee" thắng.
  - Không có chiều Chương trình. Trip.com trực tiếp và Trip.com qua Awin không đặt được hai Tỉ lệ chia khác nhau. Cách "đặt Tỉ lệ chia bằng 0 cho một Chương trình" ở §7 (L1576) không làm được. R-1 lại nói "theo từng Nhà bán".
  - "Phiên bản nền", "phiên bản theo kỳ" và "tổ hợp quy tắc" (FR-34 L979–980) chưa được định nghĩa. Một phiên bản theo kỳ chỉ đè lên quy tắc nó khai, hay thay cả bộ?
  - FR-7 (L415) vẫn ghi Tỉ lệ chia cho "(Nhà bán, ngành)".
- **Sửa:**
  - FR-31 viết lại: "Mỗi quy tắc có một bộ chọn trên các chiều Lĩnh vực, Nhà bán, Chương trình, Ngành hàng, Sản phẩm và Hành động chuyển đổi. Thứ tự ưu tiên: Sản phẩm > Chương trình + Ngành hàng > Chương trình > Nhà bán + Ngành hàng > Ngành hàng > Nhà bán > Lĩnh vực > mặc định. Hành động chuyển đổi là chiều lọc bổ sung ở mọi cấp. Hai quy tắc cùng cấp cùng khớp thì không phê duyệt được."
  - §3 định nghĩa "lớp nền" và "lớp theo kỳ": lớp theo kỳ chỉ đè lên các quy tắc có cùng bộ chọn, và luôn thắng lớp nền. Khi lớp theo kỳ hết hạn, hệ thống dùng lớp nền đang hiệu lực tại thời điểm đó.
  - FR-31 thêm ví dụ có lời giải cho ít nhất ba ca xung đột, trong đó có UJ-7.
  - Sửa FR-7 L415 và R-1 cho khớp.

#### A8. Ai giữ tỉ lệ và Trần hoa hồng; cấu hình đặt ở kênh affiliate hay Chương trình
- **Nguồn:** RUB "Ai sở hữu tỉ lệ và trần Hoa hồng… đang mâu thuẫn" (high); ADV H-3 (high); DOM G6 (medium); RUB "Cấp cấu hình bị trôi giữa kênh affiliate, Nhà bán và Chương trình" (medium); ADV H-11 (phần cấp cấu hình); MF-31 (low).
- **Vấn đề:**
  - FR-7 (L414) và FR-69 (L1410) gắn tỉ lệ và Trần hoa hồng ở cấp Nhà bán. §3 (L184) định nghĩa Trần hoa hồng ở cấp Nhà bán. FR-85 (L1303) và FR-87 đặt Mô hình hoa hồng và Trần hoa hồng ở cấp Chương trình.
  - FR-87 (L1347) ghi Hoàn tiền dự kiến và Bút toán "dùng cùng một quy tắc", còn FR-24 (L842) tính Bút toán từ Hoa hồng *thực tế* do kênh báo.
  - §3 (L198), FR-25 (L852) và FR-27 (L873) đặt Điều kiện khả dụng ở "kênh affiliate", còn FR-85 (L1305) đặt ở Chương trình. "Kênh affiliate" không có mục riêng trong §3.
- **Sửa:**
  - FR-69 đổi thành nơi lưu giá trị tham số của quy tắc hoa hồng thuộc Chương trình (FR-87), kèm nguồn và thời điểm. Bỏ "Trần hoa hồng của từng Nhà bán".
  - FR-7 L414 viết lại: "Tỉ lệ Hoa hồng áp dụng lấy từ quy tắc của Chương trình (FR-87)."
  - §3 sửa "Trần hoa hồng — mức Hoa hồng tối đa mà Chương trình áp dụng" (cấp đơn hay dòng xem A34).
  - FR-24 thêm: "Số tiền Bút toán lấy từ Hoa hồng thực tế do kênh báo. Quy tắc hoa hồng (FR-87) chỉ dùng cho Hoàn tiền dự kiến, và cho Chương trình mà kênh không báo số tiền (Bộ kết nối chung nhập file không có cột Hoa hồng). Chênh lệch giữa ước tính và thực tế được báo cáo riêng." Sửa câu tương ứng ở FR-87.
  - Thay "kênh affiliate" bằng "Chương trình" ở FR-20 đến FR-27 khi nói về cấu hình. §3 thêm: "kênh affiliate = Mạng affiliate hoặc kênh trực tiếp; mọi cấu hình nằm ở Chương trình."

#### A9. Các cấu hình quyết định tiền nằm ngoài luồng duyệt
- **Nguồn:** ADV H-4 (high); MF-10 (high); RUB "Ai sở hữu tỉ lệ…" (phần quy tắc hoa hồng sửa không cần duyệt).
- **Vấn đề:**
  - FR-84 (L1276): Super Admin và Admin vận hành đặt "Chính sách hoàn tiền mặc định" cho Lĩnh vực mà không qua Owner (trái FR-36).
  - FR-25 (L856): Super Admin đổi được Điều kiện khả dụng, dù vai trò này được thiết kế để không chạm tới tiền.
  - FR-87 (L1340) và FR-69 (L1410): Kế toán hoặc Quản lý chính sách sửa quy tắc hoa hồng và tỉ lệ mà không cần duyệt. FR-22 và FR-85: Admin vận hành sửa bảng ánh xạ trạng thái; ánh xạ nhầm "pending" sang Đã duyệt làm hàng nghìn Bút toán khả dụng ngay.
  - Nguyên tắc tách quyền ở §4.2 chỉ phủ cặp xác minh và phê duyệt, không phủ cặp *người tạo nguồn tiền* và *người chi*.
- **Sửa:**
  - §4.2 thêm nguyên tắc: "Các thay đổi sau là *thay đổi cấu hình tài chính*: ánh xạ trạng thái, Điều kiện khả dụng, quy tắc hoa hồng, tỉ giá, quy tắc thuế, Quyền hoàn tiền, ngưỡng chi trả, ngưỡng Điều chỉnh. Mỗi thay đổi cần Owner duyệt, có hiệu lực từ lúc duyệt, và không áp ngược cho Bút toán đã khả dụng."
  - FR-84 sửa: Hồ sơ Lĩnh vực chỉ *tham chiếu* tới một phiên bản Chính sách đã được phê duyệt.
  - FR-25 sửa: "Super Admin đổi được lựa chọn" → "Admin vận hành đề xuất, Owner duyệt".
  - FR-22, FR-69, FR-87: thêm câu "là thay đổi cấu hình tài chính (§4.2)".

#### A10. Ma trận Quyền thiếu dòng cho các FR mới, trong khi FR-60 lấy ma trận làm đặc tả
- **Nguồn:** RUB "Ma trận Quyền ở §4.2 thiếu dòng" (medium); ADV H-5 (high); PLAN G-23 (low); MF-07 (phần Quyền tỉ giá); MF-10 (phần ma trận).
- **Vấn đề:**
  - FR-60 (L1173) kiểm Quyền theo ma trận §4.2. Ma trận (L269–293) không có dòng cho: quy tắc hoa hồng (FR-87), tỉ lệ nhập tay (FR-69), duyệt Quyền hoàn tiền (FR-85), checklist và duyệt mở (FR-88), chỉ định Thành viên thấy bản Thử nghiệm nội bộ, danh sách chặn và gỡ mục chặn (FR-64), xác nhận hoặc tách, gộp Nhóm sản phẩm tương đương (FR-19), Điều kiện khả dụng (FR-25), quy tắc thuế (FR-89), tải file đối soát (FR-86), chạy lại đồng bộ (FR-20), quyết định Số dư khi khóa vĩnh viễn (FR-72), tỉ giá, ghi nhận kênh đã trả (A14), xóa nợ (A17), "Sản phẩm nổi bật".
  - Dòng "Quản lý Lĩnh vực, Nhà bán, Chương trình" (L272) chỉ có Owner, Super Admin, Admin VH, mâu thuẫn với FR-87 (Quản lý chính sách hoặc Kế toán).
  - Kiểm soát rủi ro: bảng vai trò (L264) ghi "đề xuất khóa", còn ma trận (L291) và FR-72 (L1444) cho khóa trực tiếp.
  - Ngưỡng duyệt Bút toán Điều chỉnh (L288) chưa có giá trị (xem A11).
- **Sửa:**
  - Bổ sung các dòng trên vào ma trận; dòng nào là thay đổi cấu hình tài chính thì ghi ◐ "đề xuất; Owner duyệt" (A9).
  - Bảng vai trò L264 sửa theo plan L202: "gắn hoặc gỡ cờ, tạm khóa Thành viên; khóa vĩnh viễn cần Owner duyệt (FR-72)".
  - FR-60 thêm: "Mỗi FR có thao tác CMS phải có ít nhất một dòng trong ma trận."

#### A11. Nhân sự CMS đồng thời là Thành viên; Điều chỉnh dưới ngưỡng không có trần
- **Nguồn:** MF-13 (high); ADV C-5 (phần người hưởng lợi); ADV M-9 (phần hai Kế toán thông đồng); MF-27 (medium).
- **Vấn đề:**
  - FR-59 (L1168) tách Tài khoản quản trị khỏi tài khoản Thành viên "dù cùng một người", nên hệ thống không biết Kế toán đang xác minh yêu cầu của chính mình hay người nhà. Tách quyền ở §4.2 chỉ xét người đề xuất và người duyệt, không xét người hưởng lợi.
  - §4.2 (L264) cho Kiểm soát rủi ro và Kế toán là cùng một người: tự gỡ cờ rồi tự xác minh chi trả.
  - Ngưỡng "◐ dưới ngưỡng" (L288) không có giá trị và không cộng dồn: một khoản 2.000.000đ tách thành năm khoản 400.000đ là lọt.
- **Sửa:**
  - FR-59 thêm: "Mỗi Tài khoản quản trị khai các tài khoản Thành viên liên quan. Hệ thống còn tự phát hiện liên quan qua FR-70. Tài khoản quản trị không thực hiện được thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình."
  - FR-72 hoặc FR-29: "Người gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó."
  - §4.2 hoặc FR-75: "Ngưỡng tự duyệt Điều chỉnh của Kế toán có giá trị mặc định `[ASSUMPTION]`, áp cho từng Bút toán và cho tổng cộng dồn của một Thành viên trong 30 ngày. Điều chỉnh dương và âm có ngưỡng riêng. Đổi ngưỡng là thay đổi cấu hình tài chính."

#### A12. Máy trạng thái Yêu cầu chi trả và Lô chi trả chưa đầy đủ
- **Nguồn:** ADV H-1 (high); MF-06 (high); MF-14 (phần *Bị hoàn trả*); MF-23 (medium); MF-21 (phần yêu cầu đang mở khi bị khóa).
- **Vấn đề:**
  - FR-29 (L891–893) chưa nói: *Chuyển thất bại* rẽ từ trạng thái nào; Thành viên có hủy được yêu cầu không; *Bị từ chối* ở trạng thái nào và ai từ chối; ngân hàng trả tiền về sau khi đã Đã chuyển thì sao.
  - Lô chi trả không có vòng đời: ai tạo, có duyệt từng phần không, có gỡ một yêu cầu ra khỏi lô không, lô bị từ chối thì yêu cầu về đâu.
  - Thu hồi, cờ gian lận hoặc khóa Thành viên xảy ra khi yêu cầu đã Đã phê duyệt thì lô vẫn đi tiếp. FR-28 chỉ chặn *tạo* yêu cầu.
  - Kiểm tra "tối đa một yêu cầu đang mở" và khóa số tiền chưa được yêu cầu là nguyên tử.
- **Sửa:**
  - FR-29 thay mô tả trạng thái bằng bảng chuyển trạng thái đầy đủ cho Yêu cầu chi trả và Lô chi trả. Mỗi dòng: trạng thái nguồn, trạng thái đích, ai thực hiện, Bút toán sinh ra, thông báo gửi đi.
  - Thêm trạng thái *Cần xác minh lại*: "Khi có thu hồi, cờ gian lận, khóa Thành viên hoặc đổi Tài khoản nhận tiền, mọi Yêu cầu chi trả chưa Đã chuyển của Thành viên đó tự chuyển về *Cần xác minh lại*, bị gỡ khỏi Lô chi trả, và file hoặc QR đã xuất bị vô hiệu."
  - Thêm cạnh Đã chuyển → *Bị hoàn trả*: sinh Bút toán đảo của Bút toán Chi trả, trả tiền về Số dư khả dụng, thông báo Thành viên, cần người duyệt khác người ghi Đã chuyển.
  - FR-29: "Ngay trước khi cho đánh dấu Đã chuyển, hệ thống kiểm tra lại: Số dư khả dụng sau khi trừ yêu cầu không âm, không có cờ, không bị khóa."
  - FR-29 hoặc FR-30: Owner phê duyệt từng yêu cầu hoặc cả lô, thấy tổng tiền, số yêu cầu và các cờ. Yêu cầu bị gỡ khỏi lô quay về Đã xác minh. File và QR có mã phiên bản và hết hiệu lực khi một yêu cầu trong đó đổi trạng thái. Yêu cầu Đã phê duyệt quá N ngày chưa chuyển thì cảnh báo Owner.
  - FR-28: "Kiểm tra một yêu cầu đang mở và khóa số tiền là một thao tác nguyên tử. Thao tác tạo yêu cầu idempotent theo khóa phía client."

#### A13. Vòng đời Trạng thái đơn thiếu các chuyển trạng thái có thật
- **Nguồn:** ADV H-2 (high); MF-17 (medium); DOM G8 (medium); MF-33 (low).
- **Vấn đề:**
  - §3 (L190) chỉ có Chờ duyệt → Đã duyệt / Đã hủy → Bị thu hồi. Chưa có: Đã hủy → Đã duyệt (kênh mở lại), sự kiện đến sai thứ tự, hoàn trả một phần, điều chỉnh tăng sau khả dụng.
  - FR-22 (L817) nói "điều chỉnh âm" nhưng FR-26 (L861) chỉ tính thu hồi toàn phần.
  - Addendum §B ánh xạ `fraudStatus` sang Đã hủy, còn FR-21 (L808) chuyển đơn bị gắn cờ sang Kiểm soát rủi ro. Kênh gỡ cờ thì chưa có hướng xử lý.
  - FR-22 (L818): đơn mới có trạng thái lạ thì "giữ nguyên trạng thái cũ", nhưng đơn mới chưa có trạng thái cũ.
- **Sửa:**
  - §3 và FR-22: thay chuỗi trạng thái bằng bảng chuyển trạng thái hợp lệ, gồm cả cạnh đi ngược, và thêm trạng thái *Bị gắn cờ* chờ Kiểm soát rủi ro.
  - FR-22: "Sự kiện có thời điểm cập nhật cũ hơn trạng thái đang lưu thì bị bỏ qua và ghi log." "Đơn mới có trạng thái lạ được tạo ở Chờ duyệt kèm cờ."
  - FR-26 mở rộng: "Mọi thay đổi Hoa hồng thực tế sau khả dụng sinh Bút toán Điều chỉnh = (Hoa hồng mới − cũ) × Tỉ lệ chia đã áp dụng, âm hoặc dương. Thu hồi toàn phần và điều chỉnh một phần là hai trường hợp riêng, mỗi lần một Bút toán, lưu giá trị trước và sau."
  - FR-21: "Kênh gỡ cờ thì đơn quay về luồng thường sau khi Kiểm soát rủi ro xác nhận."
  - FR-21: "Đơn có số tiền hoàn bằng 0 vẫn hiện cho Thành viên kèm lý do, nhưng không sinh Bút toán."

#### A14. Không có thực thể ghi khoản kênh đã trả, nên không cài được Điều kiện khả dụng "đã nhận tiền"
- **Nguồn:** ADV H-11 (high); MF-08 (high).
- **Vấn đề:**
  - FR-25 (L852) có lựa chọn "Chủ hệ thống đã nhận tiền cho kỳ đối soát chứa đơn đó", nhưng không có thực thể nào ghi kênh đã trả khoản nào, cho kỳ nào, gồm những đơn nào. FR-23 (L826) chỉ đối chiếu tổng.
  - Kênh trả thiếu (bù trừ thu hồi gộp, thuế 5%, phí, ngưỡng dời kỳ) thì chưa biết Bút toán nào được khả dụng và ai chịu phần thiếu.
- **Sửa:**
  - FR-23 thêm thực thể *Kỳ đối soát* cho từng Chương trình: danh sách đơn, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí), chênh lệch còn lại. Thêm thuật ngữ vào §3.
  - FR-23: "Ghi nhận đã nhận tiền cho một Kỳ đối soát cần Kế toán nhập và Owner xác nhận. Nhận đủ thì Bút toán của kỳ khả dụng theo lựa chọn 2 của FR-25. Nhận một phần thì chỉ đơn được kênh xác nhận đã trả mới khả dụng."
  - FR-23: "Chênh lệch có mã đơn được xử lý như thu hồi theo đơn (FR-26). Chênh lệch không có mã đơn mặc định do Chủ hệ thống chịu, ghi vào tổn thất; chỉ phân bổ cho Thành viên khi Owner duyệt và có căn cứ. Chênh lệch vượt ngưỡng phần trăm gửi cảnh báo tới Owner và Kế toán."

#### A15. Tỉ giá cho Chương trình trả bằng ngoại tệ chưa có quy tắc
- **Nguồn:** MF-07 (high); ADV M-6 (medium); DOM G7 (medium); RUB "chỗ nhỏ chưa có tiêu chí xong" (phần tỉ giá).
- **Vấn đề:**
  - FR-7 (L420) quy đổi "theo tỉ giá cấu hình". FR-21 lưu tiền tệ gốc và VND. Chưa có: nguồn tỉ giá, ngày chốt cho Bút toán, tỉ giá có phiên bản không, ai chịu chênh lệch giữa ngày chốt và ngày kênh trả, thu hồi trừ theo số VND nào, Trần hoa hồng tính theo tiền tệ nào, ai được sửa tỉ giá.
  - FR-23 đối chiếu số tiền kênh trả mà không nói theo tiền tệ nào. FR-85 có ngưỡng thanh toán nhưng không có phí.
- **Sửa:**
  - FR-24 thêm: "Bút toán Hoàn tiền đơn quy đổi theo tỉ giá chốt tại ngày kênh duyệt đơn `[ASSUMPTION]`, từ nguồn tỉ giá cấu hình theo Chương trình. Bút toán lưu tỉ giá, nguồn và thời điểm. Sau khi chốt, biến động tỉ giá không đổi Bút toán; chênh lệch tới ngày nhận tiền thuộc Chủ hệ thống. Thu hồi trừ đúng số VND đã ghi."
  - Tỉ giá là dữ liệu có phiên bản do Kế toán quản lý; đổi tỉ giá là thay đổi cấu hình tài chính (A9) và có dòng trong ma trận (A10).
  - FR-23: đối soát theo tiền tệ gốc và hiện chênh lệch quy đổi. FR-85 thêm "phí thanh toán của kênh". FR-27: thời gian dự kiến có tính ngưỡng thanh toán của Chương trình.

#### A16. Tổng tiền ghi cho một đơn có thể vượt Hoa hồng của đơn
- **Nguồn:** MF-12 (high); RUB "Không có rào chặn tổng tiền ghi ra vượt Hoa hồng của đơn" (medium); ADV H-8 (phần quy tắc (c)).
- **Vấn đề:**
  - FR-31 (L942–943) cho Tỉ lệ chia tới 100% và chỉ cảnh báo. FR-33(c) (L961) tính trên Hoa hồng gộp. FR-32 có thưởng tăng Tỉ lệ chia. Ví dụ: 80% + 25% + 10% = 115% Hoa hồng.
  - Câu "trích từ phần giữ lại, không làm giảm tiền hoàn" (FR-33 L969) không được thực thi khi phần giữ lại không đủ.
- **Sửa:**
  - FR-35 thêm: "Mô phỏng báo các tổ hợp có tổng chi > Hoa hồng."
  - FR-36 thêm: "Không phê duyệt được phiên bản Chính sách làm phần giữ lại âm ở bất kỳ tổ hợp nào, trừ khi Owner đánh dấu 'trợ giá' và đặt ngân sách."
  - FR-24 hoặc FR-39 thêm: "Với mỗi Đơn ghi nhận, tổng Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại (trừ thưởng cố định có ngân sách riêng) không vượt Hoa hồng thực tế. Phần vượt bị cắt theo thứ tự cấu hình (mặc định cắt Thưởng giới thiệu trước), và việc cắt được ghi lại."
  - FR-32: nói rõ thứ tự cộng dồn giữa khuyến mại tăng Tỉ lệ chia và Chính sách hoàn tiền.

#### A17. Thu hồi sau khi đã chi: số dư âm không có điểm kết thúc
- **Nguồn:** MF-05 (high); ADV M-5 (medium).
- **Vấn đề:**
  - FR-26 (L865) cho số dư âm "bù dần". Chưa có: hạn thu hồi tối đa của kênh, quy trình đòi hoàn trả, xóa nợ (ai duyệt, Bút toán loại gì), bù vào Thưởng giới thiệu hay Số dư chờ duyệt không, thưởng khuyến mại của đơn bị thu hồi.
  - FR-4 (L375) chưa nói số dư âm có chặn xóa tài khoản không. Xóa xong đăng ký lại bằng thông tin đã ẩn danh thì không chặn được.
- **Sửa:**
  - FR-85 thêm trường "thời hạn thu hồi tối đa". FR-26: "Thu hồi đến sau hạn này vẫn được ghi ở phía Chủ hệ thống, nhưng chỉ trừ vào Thành viên khi Owner duyệt."
  - §3 thêm loại Bút toán *Xóa nợ*. FR-26: "Số dư âm quá N ngày không được bù thì vào hàng đợi xóa nợ; Owner duyệt; ghi vào tổn thất (A6)."
  - FR-4 sửa: "Tài khoản có Số dư khả dụng âm không xóa được và không dùng được Mã giới thiệu."
  - FR-4: "Số điện thoại và Tài khoản nhận tiền của tài khoản đã xóa mà còn nợ, hoặc đã bị khóa vĩnh viễn, được giữ dạng băm để chặn đăng ký lại."
  - FR-32 và FR-39: Bút toán thưởng của đơn bị thu hồi được đảo theo đơn nguồn.
  - FR-63: Điều khoản sử dụng ghi rõ nghĩa vụ hoàn trả khoản bị thu hồi.

#### A18. Thuế và phí chuyển khoản chưa có chỗ trong Sổ hoàn tiền
- **Nguồn:** ADV H-10 (high); MF-11 (high); TECH G13 (low); MF-32 (low).
- **Vấn đề:**
  - §3 (L195) không có loại Bút toán cho khoản khấu trừ thuế hay phí. Bút toán Chi trả ghi số gộp hay số thực chuyển? Nếu ghi số thực chuyển thì phần khấu trừ vẫn nằm trong Số dư khả dụng và rút lại được.
  - Quy tắc thuế bật giữa lúc xác minh và lúc chuyển thì số tiền trên QR đổi.
  - FR-89 (L920) chỉ cảnh báo khi nhiều yêu cầu trong *cùng ngày*; tách qua nhiều ngày thì lọt.
  - FR-4 (L376) ẩn danh khi xóa, làm mất họ tên mà FR-74 cần cho quyết toán.
- **Sửa:**
  - §3 thêm loại Bút toán *Khấu trừ thuế* và *Phí chuyển khoản*. FR-89: "Khi có khấu trừ, hệ thống sinh hai Bút toán: Chi trả (số thực chuyển) và Khấu trừ thuế. Tổng hai Bút toán bằng số tiền yêu cầu."
  - FR-89: "Quy tắc thuế áp theo phiên bản có hiệu lực lúc *phê duyệt* Lô chi trả. Nếu số khấu trừ khác số Thành viên đã thấy, yêu cầu quay về để Thành viên xác nhận lại."
  - FR-89: cửa sổ gộp ngưỡng là tham số (ngày, tuần, tháng, lũy kế năm), giá trị chờ kế toán (C4). "Thuế đã khấu trừ không hoàn lại khi thu hồi; thu hồi trừ theo số gộp đã ghi."
  - FR-4: "Dữ liệu phục vụ thuế và kế toán (họ tên, số tiền, ngày chi, số khấu trừ) được giữ theo thời hạn luật định (C4), tách khỏi luồng ẩn danh."
  - FR-29: phí chuyển khoản, nếu Thành viên chịu, được trừ bằng Bút toán riêng và hiện cho Thành viên trước khi gửi yêu cầu; nếu Chủ hệ thống chịu thì ghi chi phí ở sổ cái (A6). Ai chịu phí là câu hỏi C6.

#### A19. Đổi Quyền hoàn tiền, Tạm dừng hoặc Đóng Chương trình: tiền đang chờ và nội dung đã đăng
- **Nguồn:** ADV H-12 (high); MF-09 (high); RUB "Mặc định Điều kiện khả dụng…" (phần FR đình chỉ Chương trình).
- **Vấn đề:**
  - FR-85 (L1310) nói Chương trình không *Cho phép* thì không ghi Bút toán, nhưng không nói gì về Bút toán đang chờ, đơn của Lượt chuyển đổi tạo trước thời điểm đổi, thông báo cho Thành viên, và chuyển sang *Cấm* có cần duyệt không (chiều ngược lại cần Owner, L1311).
  - Bài đăng có link của Chương trình đã Đóng, Cảnh báo giá trên Nhà bán Tạm dừng, Deal đang ghim: PRD không xử lý.
- **Sửa:**
  - FR-85 thêm: "Quyền hoàn tiền có lịch sử với thời điểm hiệu lực. Đơn được xét theo Quyền hoàn tiền tại thời điểm đặt đơn (B8)."
  - FR-85: "Chuyển sang *Cấm* có hiệu lực ngay. Owner nhận thông báo và trong N ngày chọn: (a) giữ Bút toán của đơn đặt trước thời điểm hiệu lực, hoặc (b) hủy chúng nếu điều khoản kênh yêu cầu. Trường hợp (b) tạo Bút toán đảo kèm lý do và thông báo cho Thành viên."
  - FR mới hoặc bảng trong FR-88: "Hệ quả khi Chương trình hoặc Nhà bán đổi trạng thái", với các cột Bút toán đang chờ, Lượt chuyển đổi mới, Bài đăng đã đăng (đề xuất gỡ), Cảnh báo giá (tạm dừng và báo Thành viên), Deal, Cửa hàng hoàn tiền.
  - FR-63: Điều khoản sử dụng có điều tương ứng.

#### A20. Hạn mức API của kênh mâu thuẫn với NFR-1, NFR-2 và NFR-10
- **Nguồn:** RUB "NFR-1 xung đột với NFR-10" (high); ADV H-15 (high); ADV M-10 (medium); ADV M-11 (medium, phần năng lực giá); TECH G21 (low, phần polling).
- **Vấn đề:**
  - AccessTrade giới hạn 10 request mỗi phút (§4.3 L306), dùng chung cho sinh link Lazada và TikTok Shop, tìm kiếm, đồng bộ đơn, kiểm giá Deal (FR-14) và Điểm xu hướng.
  - NFR-10 (L1532) xếp hàng mọi lời gọi khi chạm hạn mức, nên lời gọi của người dùng phải chờ nhiều phút, trái NFR-1 (L1499–1500).
  - PRD không nói link AccessTrade sinh qua API hay dựng theo mẫu link (sub1–sub4).
  - FR-41 "ghi mốc giá định kỳ" không có chu kỳ, và tập "Sản phẩm từng được xem" (L1050) tăng không giới hạn. Mốc 30 phút ở FR-45 phụ thuộc vào chu kỳ này.
  - FR-14 (L524) kiểm lại giá trước khi sinh link, nhưng Nhà bán chỉ có datafeed (Lazada) không có giá thời gian thực.
- **Sửa:**
  - NFR-10 viết lại: "Lời gọi được chia ba loại có hạn mức riêng: lời gọi của người dùng, lời gọi đồng bộ đơn, lời gọi nền. Thứ tự ưu tiên: sinh link > đồng bộ đơn > làm mới giá > tìm kiếm nền. Chỉ lời gọi nền và đồng bộ được xếp hàng. Lời gọi của người dùng khi hết hạn mức thất bại nhanh trong ngưỡng NFR-1 và hiện 'đang bận'."
  - FR-8 và FR-86: "Với kênh cho phép dựng link theo mẫu, Link hoàn tiền dựng từ mẫu, không gọi API mỗi lần." Addendum §B ghi kết quả xác minh cơ chế sinh link của AccessTrade.
  - FR-16: "Với Nhà bán có hạn mức thấp, tìm kiếm chạy trên chỉ mục nội bộ" (trong giới hạn điều khoản, A23).
  - FR-41: chu kỳ lấy giá theo loại Sản phẩm (có Cảnh báo giá, đang là Deal, chỉ được xem) và theo Năng lực của Nguồn dữ liệu; Sản phẩm chỉ được xem ngừng theo dõi sau N ngày không có lượt xem.
  - NFR-2: chu kỳ kiểm giá Deal đặt theo Năng lực của Nguồn dữ liệu thay vì một số chung.
  - FR-81 thêm năng lực "giá thời gian thực". FR-14: Nhà bán không có năng lực này thì hiện "giá lúc HH:MM, có thể đã đổi" thay vì kiểm lại.
  - §4.3 dòng AccessTrade: ghi "postback (chưa xác nhận cho VN)"; NFR-2 và FR-20 coi polling là đường chính.

#### A21. Không có nút dừng khẩn cấp cho một Chính sách sai đang chạy
- **Nguồn:** ADV H-19 (high).
- **Vấn đề:** FR-34 (L978) không cho sửa phiên bản đã duyệt. Nếu một phiên bản nhập nhầm (ví dụ 100%) đã chạy, cách duy nhất là soạn phiên bản mới, mô phỏng và chờ duyệt. Không có cách hủy một phiên bản Đã lên lịch.
- **Sửa:**
  - FR-34 thêm thao tác "Dừng khẩn cấp" (Owner): kết thúc Kỳ hiệu lực ngay và quay về lớp nền. Thao tác ghi Nhật ký kiểm toán và báo cho Quản lý chính sách.
  - FR-34 thêm thao tác "Hủy lịch" cho phiên bản chưa có hiệu lực.
  - FR-34: "Đơn đặt trong khoảng phiên bản sai có hiệu lực vẫn giữ Bút toán theo phiên bản đó; mọi điều chỉnh đi qua Bút toán Điều chỉnh có duyệt."

#### A22. Chưa liệt kê Bộ kết nối của bản đầu và tập kiểu dữ liệu, loại tham số
- **Nguồn:** ADV H-18 (high).
- **Vấn đề:** §9.1 (L1603) ghi "các Bộ kết nối đầu tiên" mà không liệt kê. FR-84 (L1270, L1281) có "…" trong tập kiểu dữ liệu và không liệt kê loại tham số, trong khi đây chính là ranh giới cấu hình và code ở §5.16. Người chia epic không ước lượng được phạm vi.
- **Sửa:**
  - §9.1 thêm bảng "Bộ kết nối trong bản phát hành đầu": tên, loại (Mạng affiliate / riêng / chung), các thao tác FR-86 hỗ trợ, Chương trình dùng nó. Tối thiểu: Shopee Affiliate Open API, AccessTrade, Ecomobi, Bộ kết nối chung; Involve Asia ghi là dự phòng.
  - FR-84 liệt kê đóng tập kiểu dữ liệu thuộc tính và tập loại tham số.
  - UJ-8 ghi rõ: lúc ra mắt chỉ cần chứng minh khung bằng dữ liệu thử, không chạy dữ liệu thật (gắn với Q20).

#### A23. Điều kiện "dữ liệu Shopee chỉ qua kênh chính thức" và điều khoản dữ liệu chưa thành yêu cầu
- **Nguồn:** RUB "Điều kiện an toàn dữ liệu Shopee chỉ qua kênh chính thức không có trong FR nào" (medium); ADV H-20 (high); PLAN G-06 (medium); TECH G5 (medium); DOM G10 (medium); RUB Mechanical (tham chiếu chéo addendum §G).
- **Vấn đề:**
  - Addendum §G (L173) nói PRD đã giữ điều kiện "dữ liệu Shopee chỉ lấy qua kênh affiliate chính thức (FR-49…)", nhưng FR-49 (L668) ghi "từ kênh affiliate chính thức **hoặc Nguồn dữ liệu**", và FR-11 (L490) thu Deal từ mọi Nguồn dữ liệu đang bật. Addendum §B (L55) còn liệt kê endpoint flash sale không chính thức của Shopee.
  - Nguồn dữ liệu (§3 L177) không có thuộc tính điều khoản. Admin vận hành bật được một nguồn cào dữ liệu trái điều khoản mà không cần ai duyệt.
  - Chỉ mục tự lưu (FR-16 L554) và Lịch sử giá (FR-41) là bản sao tĩnh, có thể trái điều khoản cấm lưu (ví dụ Agoda).
- **Sửa:**
  - NFR mới **NFR-12 Nguồn dữ liệu tuân thủ điều khoản:** "Mỗi Nguồn dữ liệu khai loại (API chính thức / feed / không chính thức) và trạng thái điều khoản kèm bằng chứng. Không cào và không dùng endpoint không chính thức với Nhà bán có điều khoản cấm (Shopee, Lazada). Nguồn không chính thức chỉ bật khi Owner duyệt, mang nhãn best-effort và có công tắc tắt."
  - FR-49 sửa: "chỉ từ Nguồn dữ liệu có loại API chính thức hoặc feed".
  - FR-85 thêm hai loại giới hạn điều khoản: "cấm lưu hoặc sao chép nội dung và giá", "cấm cào". FR-81: Lịch sử giá, Cảnh báo giá và chỉ mục tự lưu chỉ bật khi điều khoản không cấm lưu.
  - Addendum §B: đánh dấu endpoint flash sale Shopee là "không dùng"; Lazada "JSON web" là "không dùng khi T&C cấm". Addendum §G: sửa tham chiếu FR-49 cho đúng với NFR-12.
  - Ghi rõ Trụ cột 2 lúc ra mắt gồm gì nếu Q8 chưa có lời giải (Deal nhập tay và % giảm từ feed).

#### A24. Ngành bị chặn mới chỉ bị ẩn ở bề mặt hiển thị, đơn vẫn được hoàn tiền
- **Nguồn:** DOM G2 (high).
- **Vấn đề:**
  - FR-64 (L1212): "Lĩnh vực hoặc Ngành hàng bị chặn không bật được Nhà bán hay Chương trình nào, và Sản phẩm thuộc đó không hiện ở bất kỳ bề mặt nào."
  - Không có quy tắc nào loại Đơn ghi nhận thuộc Ngành hàng bị chặn khỏi Bút toán. Thành viên vào Shopee qua link trang chủ (FR-82) rồi mua thực phẩm chức năng, hoặc vào Trip.com rồi đặt tour trọn gói, vẫn được hoàn.
  - Câu "không bật được Nhà bán" mơ hồ với Nhà bán bán nhiều ngành: Shopee có ngành thực phẩm chức năng.
- **Sửa:**
  - FR-64 viết lại theo ba tầng: Lĩnh vực bị chặn thì không bật Nhà bán nào; Ngành hàng bị chặn trong Nhà bán đa ngành thì Nhà bán vẫn bật được, nhưng Ngành hàng đó bị loại khỏi hiển thị *và* khỏi hoàn tiền; Chương trình của Nhà bán đa ngành có danh sách loại trừ (mẫu M2) sinh tự động từ danh sách chặn.
  - FR-21: "Đơn ghi nhận được ánh xạ về Ngành hàng." FR-24: "Đơn thuộc Ngành hàng bị chặn không sinh Bút toán Hoàn tiền đơn và được đưa vào danh sách để Kế toán xem."
  - FR-82: Cửa hàng hoàn tiền ghi rõ Ngành hàng không được hoàn.

#### A25. Bài đăng phải do người thật viết: ý định của plan bị mất, và rủi ro Luật Quảng cáo Điều 15a
- **Nguồn:** PLAN G-01 (high); TECH G9 (medium).
- **Vấn đề:**
  - Plan L152–153, L188: "Không chép nguyên mô tả của shop", "người viết luôn chỉnh sửa và chịu trách nhiệm", "bài phải do người thật viết".
  - FR-50 (L703–712) có gợi ý bản nháp đầu tiên nhưng không buộc người viết sửa bản nháp. Không có cấu trúc review, không kiểm việc chép mô tả shop, không có bước người viết xác nhận chịu trách nhiệm. Một bài 100% do AI viết từ mô tả shop vẫn qua mọi hệ quả kiểm thử.
  - Research D5: người có ảnh hưởng không được quảng cáo sản phẩm mình chưa dùng. §10 không có dòng rủi ro nào; R-11 chỉ nói bị hạ hiển thị.
- **Sửa:**
  - FR-50 thêm hệ quả:
    - "Trình soạn có mẫu gợi ý: cảm nhận, điểm mạnh và yếu, phù hợp với ai, so sánh giá."
    - "Không gửi duyệt được bản nháp AI chưa được người viết chỉnh sửa."
    - "Cảnh báo khi caption trùng mô tả của shop quá ngưỡng cấu hình."
    - "Khi gửi duyệt, người viết xác nhận 'đã dùng hoặc đã tìm hiểu Sản phẩm và chịu trách nhiệm nội dung'. Xác nhận được ghi Nhật ký kiểm toán. Bài có cờ 'Biên tập viên đã dùng Sản phẩm' hoặc không."
  - FR-51: thêm "review", "đã dùng" vào danh sách cảnh báo khi cờ "đã dùng" chưa bật.
  - §10 thêm rủi ro "Page affiliate bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025", giảm thiểu bằng các hệ quả trên. Q11 gắn nhãn *(chặn đăng Social Publisher công khai)*, đưa vào B5.

#### A26. Click và đơn không quy được về Bài đăng ở chế độ (b), Instagram và TikTok
- **Nguồn:** PLAN G-03 (high); RUB "Quy Hoa hồng về từng Bài đăng không làm được trên Instagram và TikTok" (medium); ADV M-2 (medium); PLAN G-08 (medium); ADV M-23 (phần link bio); TECH G10 (low); PLAN G-17 (low).
- **Vấn đề:**
  - FR-56 (L776) chỉ quy Hoa hồng qua "Đơn ghi nhận có Sub_id của Bài đăng". Ở chế độ (b) (FR-53 L738), người xem vào web rồi bấm mua: Thành viên nhận Sub_id của chính họ, Khách nhận link không Sub_id. Đơn không mang Sub_id Bài đăng, nên chế độ (b) luôn ra 0 đơn và phép thử A/B ở FR-53 vô nghĩa.
  - Link chế độ (a) đi thẳng sang Nhà bán, nên nền tảng không thấy click. FR-9 (L446) cấm trang trung gian.
  - Instagram: một link bio dùng chung không mang được mã Bài đăng, và Content Publishing API không đặt được link trong Story hay bio. TikTok: Hoa hồng giỏ hàng đi qua tài khoản creator, không qua Sub_id của hệ thống.
  - FR-53 bỏ phương án công cụ affiliate Shopee trên Instagram (plan L169, research R11).
- **Sửa:**
  - FR-8: Lượt chuyển đổi lưu thêm "Bài đăng nguồn" (lấy từ tham số trên trang Sản phẩm). FR-56: đơn của chế độ (b) được quy về Bài đăng qua Lượt chuyển đổi gốc, và vẫn ghi cho Thành viên như thường.
  - FR-53 và FR-9: cho phép chuyển hướng 302 phía máy chủ (không phải trang trung gian hiển thị) để đếm click của chế độ (a); ghi nguồn số click ở FR-56.
  - FR mới hoặc hệ quả của FR-53: "Trang link Instagram" tự cập nhật khi Bài đăng Instagram được đăng, mỗi mục mang mã Bài đăng và Sub_id riêng.
  - FR-53 phần Instagram: thêm lựa chọn gắn Sản phẩm Shopee bằng công cụ affiliate của Instagram, kèm ghi chú cách đo.
  - FR-56: với TikTok giỏ hàng, số liệu lấy từ báo cáo creator nhập tay hoặc file, hoặc chỉ đo ở mức kênh. Ghi rõ trong hệ quả để kiểm thử được.
  - Addendum §D, §E: cơ chế kỹ thuật và giới hạn API Instagram.

#### A27. Chưa có cơ chế chống trại tài khoản và đăng ký lại sau khi bị khóa
- **Nguồn:** ADV H-9 (high, phần trại tài khoản và đăng ký lại; phần chia sẻ link nằm ở B3).
- **Vấn đề:** Không eKYC thì SIM rác và tài khoản ngân hàng thuê cho phép lập trại tài khoản ăn thưởng FR-33(a). FR-70 (L1424–1427) chỉ bắt trùng khớp tuyệt đối. Thành viên bị khóa vĩnh viễn (FR-72) đăng ký lại bằng số điện thoại mới mà không FR nào bắt.
- **Sửa:**
  - FR-70 thêm quy tắc so khớp mờ: tên chủ tài khoản gần giống, cùng thiết bị, cùng dải IP, cùng địa chỉ giao hàng nếu kênh báo. Các quy tắc này chỉ chấm điểm rủi ro (A37).
  - FR-72: "Tài khoản nhận tiền và số điện thoại của Thành viên bị khóa vĩnh viễn vào danh sách chặn (dạng băm). Đăng ký mới hoặc khai Tài khoản nhận tiền trùng danh sách thì bị gắn cờ."
  - FR-71 thêm quy tắc mặc định: nhiều Người được giới thiệu của cùng một Người giới thiệu có cùng dấu vết thiết bị hoặc mạng.

#### A28. Bộ kiểm thử attribution bỏ sót kênh chính và chỉ chạy một lần
- **Nguồn:** ADV H-14 (high).
- **Vấn đề:**
  - FR-9 (L445) chỉ kiểm Safari iOS, Chrome Android, trình duyệt trong Zalo và Facebook. Thiếu PWA chế độ standalone (kênh chính của UJ-1, L77), trình duyệt trong Telegram (UJ-3), Instagram và TikTok (đều là Kênh MXH).
  - Kiểm thử chỉ chạy trước phát hành, trong khi app Nhà bán cập nhật hằng tuần.
- **Sửa:**
  - FR-9 mở rộng ma trận: thêm PWA standalone iOS và Android, trình duyệt trong Telegram, Instagram, TikTok.
  - FR-9 thêm hệ quả: "Bộ kiểm thử được chạy lại định kỳ (mặc định hằng tháng `[ASSUMPTION]`) và sau mỗi lần đổi Bộ kết nối. Tỉ lệ attribution theo Nhà bán (SM-3 định nghĩa lại ở A44) tụt dưới ngưỡng thì Admin vận hành nhận cảnh báo."
  - Cách đặt đơn thử hợp lệ là câu hỏi C7.

### A — Medium

#### A29. Rủi ro R-10 dựa vào công tắc tính năng không có FR
- **Nguồn:** RUB "R-10 dựa vào một năng lực không có FR" (medium, phần công tắc); ADV M-18 (medium).
- **Vấn đề:** R-10 (L1631) giảm thiểu bằng "tắt được từng tính năng theo cấu hình", nhưng FR-81 chỉ tắt năng lực theo Chương trình, không tắt được Giới thiệu, Yêu cầu chi trả, Social Publisher hay Cảnh báo giá trên toàn hệ thống. B3 và B5 cần công tắc này.
- **Sửa:** FR mới **FR-91 Công tắc tính năng:** "Owner hoặc Super Admin bật, tắt từng trụ cột hoặc tính năng (Giới thiệu, Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép nhóm, Deal) trên toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán. Mọi thay đổi ghi Nhật ký kiểm toán. Tắt Yêu cầu chi trả không ảnh hưởng tới việc ghi Bút toán." R-10 trỏ về FR-91.

#### A30. Một đơn có thể bị ghi hai lần qua hai Chương trình
- **Nguồn:** ADV H-13 (high); MF-24 (phần khóa duy nhất).
- **Hạ mức** từ high: chỉ xảy ra khi một Nhà bán có từ hai Chương trình cùng bật. Lúc ra mắt chỉ TikTok Shop có thể rơi vào trường hợp này (AccessTrade và Ecomobi dự phòng, §4.3 L306–307).
- **Vấn đề:** FR-20 (L796) chống trùng trong một lần đồng bộ lại. Khóa duy nhất của Đơn ghi nhận chưa được định nghĩa. Thành viên bấm link Chương trình A rồi Chương trình B; cả hai kênh có thể báo cùng một mã đơn.
- **Sửa:**
  - FR-21: "Khóa duy nhất của Đơn ghi nhận là (Nhà bán, mã đơn của Nhà bán, mã dòng)."
  - FR-21: "Hai Chương trình cùng báo một đơn thì giữ đơn có Lượt chuyển đổi muộn hơn; đơn còn lại vào hàng đợi của Kế toán và không sinh Bút toán."

#### A31. Nhãn "Giá thấp nhất" áp được lên kết quả không cùng mặt hàng
- **Nguồn:** ADV H-17 (high).
- **Hạ mức** từ high: FR-19 (L577) đã giới hạn nhãn vào nhóm đủ điều kiện. Chỗ hở chỉ còn ở chế độ không nhóm, nơi FR-18 (L566) đọc theo chữ là "dòng có Giá sau hoàn thấp nhất".
- **Vấn đề:** Tìm "Galaxy A56 8/256" ở chế độ không nhóm thì ốp lưng 50.000đ nhận nhãn.
- **Sửa:** FR-18 viết lại: "Nhãn chỉ gắn trong một Nhóm sản phẩm tương đương đủ điều kiện ở FR-19. Kết quả không thuộc nhóm nào, hoặc khi chế độ nhóm đang tắt, không có nhãn." Thêm ca kiểm thử với phụ kiện.

#### A32. Thưởng giới thiệu và Thưởng khuyến mại: mốc, "đầu tiên", ngân sách
- **Nguồn:** ADV H-8 (phần còn lại); MF-20 (medium); ADV M-21 (medium); ADV L-5 (low).
- **Vấn đề:**
  - "Đơn Đã duyệt đầu tiên" bị thu hồi thì đơn thứ hai có thành đầu tiên không. Đơn đặt ngày 89, duyệt ngày 150 thì Quan hệ còn hạn không. Trần tháng tính theo tháng đặt hay tháng duyệt.
  - FR-39 (L1028) sinh Bút toán "theo Trạng thái của đơn nguồn" (tức từ lúc Chờ duyệt), còn UJ-4 nói thưởng phát sinh khi đơn Đã duyệt.
  - FR-32 (L953): ngân sách bị trừ lúc nào, có trả lại khi hủy không, và nhiều đơn đến cùng lúc thì sao. Hoàn tiền dự kiến có cộng khuyến mại không. Ví dụ "tăng Tỉ lệ chia cho một ngành" trùng với lớp theo kỳ của FR-31/FR-34.
  - FR-33 (L968) có điều kiện "Người được giới thiệu là Thành viên mới", nhưng FR-38 (L1024) chỉ cho gắn mã lúc đăng ký nên điều kiện này luôn đúng.
- **Sửa:**
  - FR-33 định nghĩa: "'Đơn Đã duyệt đầu tiên' là đơn sớm nhất theo ngày đặt đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi. Mỗi Quan hệ giới thiệu nhận thưởng cố định tối đa một lần. Đơn đó bị thu hồi thì thưởng bị đảo và đơn kế tiếp đủ điều kiện được xét."
  - FR-33: "Hạn Quan hệ và trần tháng xét theo ngày đặt đơn."
  - FR-39 và FR-32: "Bút toán thưởng sinh cùng lúc với Bút toán nguồn ở trạng thái chờ, và khả dụng cùng nguồn." Sửa UJ-4 cho khớp.
  - FR-32: "Ngân sách được giữ chỗ khi sinh Bút toán, trả lại khi hủy, kiểm tra nguyên tử để không vượt. Hoàn tiền dự kiến có cộng khuyến mại đang áp dụng, ghi riêng." Ghi rõ FR-32 chỉ chứa thưởng ngoài Tỉ lệ chia; tăng Tỉ lệ chia theo kỳ thuộc FR-31/FR-34.
  - FR-33: đổi điều kiện "Thành viên mới" thành "khách mới của Nhà bán (nếu kênh báo)", hoặc bỏ.

#### A33. Chưa có quy tắc làm tròn cho số tiền thật
- **Nguồn:** MF-26 (medium); ADV M-6 (phần làm tròn); RUB "chỗ nhỏ chưa có tiêu chí xong" (phần làm tròn).
- **Vấn đề:** FR-7 (L418) chỉ làm tròn Hoàn tiền dự kiến (xuống 100đ). FR-24, FR-33(c), FR-89 và phép quy đổi ngoại tệ không có quy tắc.
- **Sửa:** NFR-4 thêm: "Mọi phép tính tiền cho Thành viên làm tròn xuống tới đồng ở bước cuối của từng Bút toán. Quy đổi ngoại tệ giữ độ chính xác đầy đủ tới bước cuối. Thuế khấu trừ làm tròn theo quy định thuế. Phần dư thuộc Chủ hệ thống."

#### A34. Trần hoa hồng tính theo đơn hay theo dòng đơn
- **Nguồn:** ADV M-7 (medium).
- **Vấn đề:** §3 (L184) đặt trần "mỗi đơn", nhưng Đơn ghi nhận (L189) là một dòng đơn hàng. Giỏ nhiều món sẽ được hứa sai.
- **Sửa:** FR-85: "Mỗi Chương trình khai cấp áp dụng Trần hoa hồng (dòng hoặc đơn) và quy tắc phân bổ trần giữa các dòng." FR-7 dùng cấp này khi ước tính.

#### A35. Đơn của Khách làm ngập danh sách Đơn chưa quy được
- **Nguồn:** ADV M-8 (medium).
- **Vấn đề:** FR-8 (L438) cho Khách đi tới Nhà bán không Sub_id. FR-21 (L806) đưa đơn không Sub_id vào hàng đợi của Kế toán, nên mọi đơn của Khách vào đó.
- **Sửa:** FR-8: "Link của Khách mang Sub_id loại 'khách' kèm mã Lượt chuyển đổi." FR-21: "Đơn có Sub_id loại khách được ghi doanh thu cho Chủ hệ thống, không vào danh sách Đơn chưa quy được."

#### A36. Ghi nhận đơn thủ công là một lỗ gian lận
- **Nguồn:** ADV M-9 (medium); MF-24 (medium).
- **Vấn đề:** FR-67 (L1241) chỉ đòi đơn có trong báo cáo của kênh. Đơn chưa quy được là đơn của người khác hoặc của Khách, ảnh chụp làm giả được. Một tuần sau khi ghi tay, kênh có thể gửi lại cùng đơn với Sub_id của Thành viên khác.
- **Sửa:**
  - FR-67: "Chỉ ghép được khi có Lượt chuyển đổi của chính Thành viên đó, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước giờ đặt đơn, và giá trị đơn khớp."
  - FR-67: "Đơn đã ghép tay mà sau đó đồng bộ về với Sub_id khác thì gắn cờ xung đột cho Kế toán, không tạo Bút toán thứ hai. Đơn ghép muộn dùng Chính sách theo ngày đặt và nhận trạng thái hiện tại của đơn."
  - FR-66: đặt hạn khiếu nại tối đa kể từ ngày đặt đơn.

#### A37. FR-70 không phân mức cờ, dễ chặn nhầm và dễ bị lợi dụng
- **Nguồn:** RUB "FR-70 dấu vết thiết bị và mạng không có tiêu chí" (medium); ADV M-27 (medium).
- **Vấn đề:**
  - Người trong một nhà dùng chung wifi hoặc thiết bị bị gắn cờ. Nếu cờ chặn chi như trùng số tài khoản (L1427), Thành viên thật bị giữ tiền.
  - Kẻ xấu khai số tài khoản của nạn nhân là chặn được chi trả của nạn nhân.
- **Sửa:**
  - FR-70 tách hai mức: trùng Tài khoản nhận tiền hoặc số điện thoại thì chặn chi; trùng thiết bị hoặc mạng thì chỉ chấm điểm rủi ro và bỏ Thưởng giới thiệu, không chặn chi.
  - FR-70: "Khi hai Thành viên trùng Tài khoản nhận tiền, chỉ tài khoản khai sau bị chặn chi. Tài khoản khai trước giữ quyền chi trong lúc Kiểm soát rủi ro xem xét."
  - FR-70: thời hạn xử lý cờ; FR-66 thêm loại Khiếu nại "bị gắn cờ sai".
  - FR-1: thêm mục đích đồng ý "chống gian lận" cho việc thu dấu vết thiết bị (A42).

#### A38. Nhiều ngưỡng "cấu hình được" không có giá trị mặc định
- **Nguồn:** RUB "Nhiều ngưỡng cấu hình được không có giá trị mặc định" (medium); ADV M-25 (phần ngưỡng chưa định nghĩa).
- **Vấn đề:** Không viết được tiêu chí chấp nhận cho trạng thái ra mắt. Các ngưỡng: §4.2 duyệt Điều chỉnh (A11), FR-10 và FR-19 độ tin cậy, FR-14 lệch giá, FR-19 "Sản phẩm nhiều traffic", FR-55 số bài mỗi ngày, FR-67 SLA, FR-68 lỗi liên tục, FR-71 bộ quy tắc khởi tạo, FR-79 độ giống caption và "nhóm Hoa hồng cao nhất", NFR-1 "mạng 4G".
- **Sửa:** đặt giá trị mặc định cho từng ngưỡng, gắn `[ASSUMPTION]` và thêm vào §14. Ưu tiên ngưỡng Điều chỉnh, ngưỡng độ tin cậy FR-10/FR-19 và bộ quy tắc khởi tạo của FR-71.

#### A39. Thiếu yêu cầu toàn vẹn cho dữ liệu tài chính
- **Nguồn:** RUB "Thiếu sao lưu, RPO và RTO cho Sổ hoàn tiền" (medium); MF-30 (medium).
- **Vấn đề:** NFR-3 chỉ nói tỉ lệ sẵn sàng của web. Không có RPO, RTO, sao lưu ngoài vùng, kiểm soát đồng thời cho thao tác số dư, idempotent cho thao tác CMS chạm tới tiền, hay thời gian phát hiện lệch đối chiếu.
- **Sửa:** NFR mới **NFR-13 Toàn vẹn tài chính:** "RPO ≤ 15 phút và RTO ≤ 4 giờ cho Sổ hoàn tiền, sổ cái và Nhật ký kiểm toán `[ASSUMPTION]`; sao lưu ngoài vùng; diễn tập khôi phục trước ra mắt. Mọi thao tác thay đổi số dư là giao dịch nguyên tử có khóa idempotent. Lệch đối chiếu được báo trong vòng 1 giờ sau tác vụ đối chiếu."

#### A40. Kênh OTP và thông báo bảo mật không khớp với cách đăng ký
- **Nguồn:** ADV M-3 (medium).
- **Vấn đề:** FR-57 (L1138) không có SMS trong danh sách kênh. Thành viên đăng ký bằng email không bắt buộc có số điện thoại (FR-1 L344 chỉ bắt người đăng nhập Google), vậy OTP ở FR-3 gửi qua đâu.
- **Sửa:** FR-1 L344 sửa: "Thành viên đăng nhập bằng email hoặc Google mà chưa có số điện thoại phải bổ sung và xác thực số điện thoại trước khi khai Tài khoản nhận tiền." FR-57 thêm SMS làm kênh bắt buộc cho thông báo bảo mật.

#### A41. Xóa tài khoản, đồng ý lại điều khoản và thời hạn lưu chứng từ
- **Nguồn:** ADV M-20 (medium); MF-22 (medium); MF-05 (phần xóa khi số dư âm, đã đưa vào A17).
- **Vấn đề:**
  - FR-4 (L375) chặn xóa khi còn số dư. Thành viên có 30.000đ (dưới ngưỡng 50.000đ) không rút được mà cũng không xóa được. Số dư chờ duyệt ở du lịch có thể kéo dài hơn 120 ngày.
  - FR-63 (L1205) hỏi đồng ý lại ở "lần đăng nhập kế tiếp", có thể nhiều tháng sau với phiên PWA dài. Chưa có nhánh Thành viên từ chối điều khoản mới.
- **Sửa:**
  - FR-4: "Khi yêu cầu xóa, Thành viên chọn tạo một Yêu cầu chi trả cuối không áp ngưỡng tối thiểu, hoặc xác nhận hai lần việc từ bỏ số dư (sinh Bút toán Điều chỉnh). Số dư chờ duyệt không chặn xóa: Thành viên chọn nhận chi khi đơn được duyệt, hoặc từ bỏ."
  - FR-63: hỏi đồng ý lại ở lần mở app kế tiếp. "Thành viên từ chối điều khoản mới thì tài khoản chuyển sang chế độ chỉ xem và chỉ tạo được Yêu cầu chi trả cuối."
  - Thời hạn lưu Bút toán và chứng từ chi: xem C4.

#### A42. Một số yêu cầu ở §7 không có FR hoặc NFR đi kèm
- **Nguồn:** ADV M-19 (medium).
- **Vấn đề:** §7 (L1550–1554) có thông báo vi phạm dữ liệu trong 72 giờ, trang thông tin chủ thể vận hành, chuyển dữ liệu xuyên biên giới, nhưng không có năng lực tương ứng. Email, Telegram, Web Push là dịch vụ ở nước ngoài nhận dữ liệu gắn với Thành viên. FR-70 dùng dấu vết thiết bị mà FR-1 không có mục đích đồng ý riêng.
- **Sửa:**
  - NFR mới hoặc FR: xử lý sự cố dữ liệu (phát hiện, quy trình, mốc 72 giờ).
  - FR-63 thêm trang thông tin chủ thể vận hành.
  - FR-1 thêm mục đích đồng ý "chống gian lận".
  - §7 liệt kê các bên xử lý dữ liệu ở nước ngoài (email, Telegram, Web Push, LLM, cloud).

#### A43. Tự bỏ tham số tracking của bên thứ ba có thể bị coi là chiếm link
- **Nguồn:** ADV M-24 (medium).
- **Vấn đề:** FR-5 (L401) tự bỏ tham số tracking có sẵn trong Link gốc. Thay link affiliate của publisher khác bằng link của mình có thể bị mạng affiliate coi là chiếm link, làm tăng phơi nhiễm R-1.
- **Sửa:** FR-5 sửa: "Việc bỏ tham số tracking của bên thứ ba là cấu hình theo Chương trình, mặc định tắt cho tới khi có văn bản xác nhận." Câu hỏi gửi kênh nằm ở C8.

#### A44. Một loạt chỉ số không đo được hoặc không kiểm chứng luận đề
- **Nguồn:** RUB "Định nghĩa SM-3 cho ra con số lệch" (medium); ADV M-25 (medium); RUB "Không chỉ số nào kiểm chứng phần gộp vào một chỗ hay Trụ cột 4" (low); PLAN G-15 (low).
- **Vấn đề:**
  - SM-3 (L1651) lấy mẫu số là số đơn Thành viên tự khiếu nại, nên đơn mất attribution mà không ai khiếu nại không bao giờ vào mẫu số.
  - NFR-7 không có tải mục tiêu. FR-77 không có khung công thức Điểm xu hướng. Bộ mẫu SM-8 là điều kiện phát hành nhưng chưa ai được giao (Q4), và không có giám sát độ chính xác sau khi chạy thật. FR-56 "gợi ý khung giờ hiệu quả" không có tiêu chí chấp nhận.
  - Không chỉ số nào cho thấy người dùng có dùng nhiều trụ cột, trong khi đó là luận đề ở §1. Không đo tỉ lệ Lượt chuyển đổi → Đơn ghi nhận.
- **Sửa:**
  - SM-3 định nghĩa lại bằng bộ đơn thử định kỳ theo Nhà bán và trình duyệt (A28); giữ tỉ lệ khiếu nại ở SM-6.
  - NFR-7 thêm tải mục tiêu (yêu cầu mỗi giây, người dùng đồng thời) `[ASSUMPTION]`.
  - FR-77 thêm khung công thức: tín hiệu chuẩn hóa theo phân vị trong Ngành hàng, có trọng số.
  - FR-19 hoặc SM-8: giao người sở hữu, cỡ mẫu và cách lấy mẫu; thêm lấy mẫu kiểm tra hằng tuần khi đã chạy thật.
  - FR-56: bỏ "gợi ý khung giờ" hoặc thêm hệ quả kiểm thử được.
  - §11 thêm chỉ số phụ: tỉ lệ Lượt chuyển đổi theo bề mặt nguồn (dán link / Deal / so sánh / gợi ý Nhà bán khác / Bài đăng); tỉ lệ Lượt chuyển đổi → Đơn ghi nhận theo Nhà bán và trình duyệt. Chỉ theo dõi; SM-7 đặt mục tiêu sau tháng đầu.

#### A45. Thư viện mẫu hoa hồng: thiếu tham số, thiếu loại trừ, lẫn khái niệm
- **Nguồn:** ADV M-13 (medium); DOM G5 (medium); TECH G7 (medium); DOM G19 (low); RUB "Một số năng lực khung được làm cho Lĩnh vực chưa mở" (low, phần còn giữ sau khi loại, xem L1).
- **Vấn đề:**
  - FR-87 (L1340–1344) chỉ liệt kê tên M1–M13, không có tham số bắt buộc của từng mẫu (cơ sở tính, danh sách loại trừ, kỳ tính bậc, có áp ngược không, MMP…).
  - M12 (ngưỡng, chu kỳ thanh toán) và M13 (giới hạn nguồn traffic) không phải mẫu tính tiền, và trùng với các trường của FR-85.
  - M8 "kết hợp nhiều quy tắc" không có ngữ nghĩa (cộng, lấy lớn nhất, khớp đầu tiên). M9 cần MMP mà §4.3 không có. M4 và M6 không biết được lúc ước tính.
  - Lazada không tính đơn livestream và hàng Choice/Retail, có trần theo hạng đối tác (research D2). FR-87 không có kiểu "loại trừ", nên Hoàn tiền dự kiến sẽ khác 0 với hàng có Hoa hồng bằng 0.
  - "Giá trị thuần" (§3 L185) chỉ định nghĩa cho TMĐT.
- **Sửa:**
  - FR-87 thêm bảng tham số bắt buộc của từng mẫu theo cột "Trường dữ liệu cần có" của research domain.
  - FR-87: M12 và M13 ghi là trường của FR-85, không phải quy tắc tính tiền.
  - FR-87: định nghĩa ngữ nghĩa của M8; M9 ghi phụ thuộc MMP (thêm vào §4.3 hoặc ghi chưa hỗ trợ ở bản đầu); M4 và M6 hiển thị ước tính theo mức thấp nhất (FR-7 đã có cho bậc).
  - FR-87 thêm kiểu quy tắc "loại trừ" (loại hàng, kênh bán như livestream, nhóm shop). FR-7: khi quy tắc loại trừ khớp thì hiện "Không có hoàn tiền cho loại hàng này". Trần hoa hồng lưu theo hạng đối tác và có ngày hiệu lực.
  - §3 định nghĩa lại "Giá trị thuần — cơ sở tính Hoa hồng do Chương trình khai báo (M1)", kèm ví dụ TMĐT và ví dụ khách sạn (trừ thuế).

#### A46. Chương trình chưa ghi đè được Mẫu vòng đời đơn và Hành động chuyển đổi
- **Nguồn:** DOM G3 (medium); DOM G4 (medium).
- **Vấn đề:** FR-21 (L803) ghi mốc ngày "theo Mẫu vòng đời đơn của Lĩnh vực"; Agoda (Agency +60 ngày), Trip.com (~120 ngày sau chuyến đi), ELSA (tạm giữ 45 ngày) khác nhau trong cùng Lĩnh vực. FR-85 không có trường "Hành động chuyển đổi được trả", trong khi FR-82 (L463) cần dữ liệu này. Nhà bán thuộc nhiều Lĩnh vực chưa biết dùng mẫu nào.
- **Sửa:**
  - FR-85 thêm trường "Mẫu vòng đời đơn (ghi đè)": mốc tính thời gian duyệt, số ngày tạm giữ, thời gian duyệt theo loại giao dịch, có cho điều chỉnh sau duyệt không.
  - FR-21 sửa: "theo Mẫu vòng đời đơn của Chương trình, mặc định lấy từ Lĩnh vực của Ngành hàng của Đơn ghi nhận".
  - FR-85 thêm trường "Hành động chuyển đổi được trả": tập con của Lĩnh vực, mỗi hành động kèm tên sự kiện phía kênh hoặc MMP. Đơn có hành động ngoài tập này vào danh sách Đơn chưa quy được.

#### A47. Hồ sơ pháp lý chỉ ở cấp Lĩnh vực; dữ liệu khởi tạo thiếu các nhóm "Cho phép kèm kiểm tra"
- **Nguồn:** DOM G11 (medium).
- **Vấn đề:** FR-84 (L1274) đặt Hồ sơ pháp lý ở cấp Lĩnh vực, trong khi trong Du lịch khách sạn là "Cho phép kèm kiểm tra" còn tour là "Chặn"; trong TMĐT bia và phân bón cần giấy tờ còn quần áo thì không. Dữ liệu khởi tạo FR-64 thiếu các nhóm NĐ 342 còn lại, game (phân loại độ tuổi), viễn thông, vé máy bay, giáo dục.
- **Sửa:**
  - FR-84: quyết định, giấy tờ, cảnh báo và nhãn bổ sung khai được ở cấp Ngành hàng và ghi đè cấp Lĩnh vực. Thêm trường "nhãn hoặc thông tin bắt buộc trên quảng cáo".
  - FR-64: bổ sung dữ liệu khởi tạo theo bảng D5 của research domain.

#### A48. Cảnh báo du lịch chưa hiện trên mọi đường đi tới Nhà bán
- **Nguồn:** DOM G12 (medium).
- **Vấn đề:** FR-82 (L473) hiện cảnh báo ở Cửa hàng hoàn tiền và "ngay trước khi đi tới Nhà bán", nhưng FR-8, FR-12, FR-17 không có hệ quả này. UJ-8: Bảo mua thẳng từ bảng so sánh. Nguồn cảnh báo chỉ gắn với giới hạn điều khoản, trong khi "cùng thiết bị" đến từ tracking và "duyệt sau trả phòng" đến từ vòng đời đơn. Thiếu cảnh báo Trip.com không đặt qua đại lý [30]. PRD viết Reselling như quy tắc đã xác nhận, trong khi research ghi là suy luận.
- **Sửa:**
  - Chuyển hệ quả cảnh báo sang FR-8, áp cho mọi lần sinh Link hoàn tiền từ mọi bề mặt.
  - FR-82: cảnh báo gắn được từ ba nguồn: giới hạn điều khoản (FR-85), Mẫu vòng đời đơn (FR-84), đặc điểm tracking của Chương trình. Thêm ví dụ Trip.com.
  - Sửa câu Reselling thành "theo cách đọc điều 4.1.7 (suy luận)". Cập nhật UJ-8.

#### A49. Ràng buộc xếp hạng của Agoda bị trích sai và không khai báo được
- **Nguồn:** DOM G1 (high).
- **Hạ mức** từ high: Agoda không có trong dữ liệu khởi tạo (§9.1 L1599), nên chỉ ảnh hưởng khi mở Lĩnh vực Du lịch.
- **Vấn đề:** Q20 (L1698) viết "phải giữ nguyên thứ hạng [D-18]", trong khi nguồn yêu cầu xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất. FR-85 không có loại giới hạn về vị trí hiển thị. FR-17 sắp theo Giá sau hoàn, FR-18 và FR-10 có thể đặt Agoda dưới đối thủ.
- **Sửa:**
  - Q20 sửa theo đúng nguồn, ghi tài liệu [D-18] là bản v.2023 cần kiểm lại.
  - FR-85 thêm loại giới hạn "ràng buộc xếp hạng / vị trí hiển thị trong so sánh giá", kèm tham số.
  - FR-17, FR-18, FR-10: Chương trình có ràng buộc xếp hạng thì không vào bảng so sánh, hoặc bảng sắp theo luật đã khai; chốt cách gắn nhãn "Giá thấp nhất" cho trường hợp này.

#### A50. Mở Chương trình chưa có quyền cashback ở dạng "không hoàn tiền" thiếu điều kiện
- **Nguồn:** DOM G9 (medium).
- **Vấn đề:** FR-88 (L1394) cho Chương trình chưa *Cho phép* mở ở dạng không hoàn tiền; FR-85 (L1310) cho hiện ở so sánh giá, Deal, Social Publisher với link thường. Nhưng nguồn traffic vẫn là một website hoàn tiền; mạng có thể từ chối hành động nếu phương thức này không được đánh dấu cho phép. Research bước 11 đòi mục 3 đạt.
- **Sửa:** FR-85 thêm điều kiện cho dạng không hoàn tiền: "có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, nội dung, so sánh giá) được phép, và Quyền hoàn tiền không phải *Cấm*". Ghi điểm lệch so với bước 11 của research vào §14.

#### A51. Bỏ sót ba khoản điều khoản Lazada: 43(11), 50A, 59
- **Nguồn:** TECH G4 (medium).
- **Vấn đề:** PRD chỉ nhắc khoản 43(6), 56 và Điều 50. Khoản 59 cấm sao chép ảnh, logo, nhận diện thương hiệu Lazada, trong khi FR-80 (L1288) lưu logo và FR-12 (L500) hiện huy hiệu Nhà bán. Khoản 43(11) cấm kênh cấp 2, liên quan tới việc Thành viên chia sẻ link. Khoản 50A về lạm dụng cashback.
- **Sửa:**
  - Ghi 43(11), 50A, 59 vào "Giới hạn điều khoản khác" của Chương trình Lazada (FR-85) và vào §7.
  - FR-80 thêm cờ "được phép dùng logo"; khi tắt thì chỉ dùng tên chữ hoặc logo do Nhà bán cấp.
  - Gộp 43(11) vào câu hỏi Q21 (B3).

#### A52. Dùng lại media của shop: ghi nguồn công khai, phép biến đổi, gỡ bài đăng tay, hậu quả cấp Chương trình
- **Nguồn:** PLAN G-07 (medium); ADV M-23 (medium, phần chuyển mã và gỡ TikTok); RUB "Lazada: mặc định dùng lại media…" (phần hậu quả R-13).
- **Vấn đề:**
  - Plan L138 "Ghi nguồn từng media". FR-78 (L680) chỉ ghi nguồn trong bản xem trước và Nhật ký kiểm toán; §7 (L1564) nói "dùng lại nguyên bản và ghi nguồn", gây hiểu là có ghi nguồn công khai.
  - FR-78 (L679) cấm cắt ghép. Reels cần khung 9:16: video ngang phải cắt hay thêm viền? Chuyển mã có tính là sửa không?
  - Bài TikTok đăng tay không gỡ được từ CMS khi có Yêu cầu gỡ (FR-65).
  - R-13 (L1633) chỉ tính hậu quả ở cấp Bài đăng.
- **Sửa:**
  - FR-78 thêm: "Hệ thống tự gắn dòng ghi nguồn media vào caption (ví dụ 'Video: shop X trên [Nhà bán]'), giống Nhãn bắt buộc. Mỗi Nhà bán cấu hình được bật hay tắt dòng này."
  - FR-78 liệt kê phép biến đổi được phép: chuyển mã, đổi độ phân giải, thêm viền để đổi tỉ lệ khung hình. Mọi phép khác là chỉnh sửa.
  - FR-65: với bài đăng tay, tạo nhiệm vụ gỡ tay có theo dõi trạng thái.
  - R-13 thêm hậu quả "đình chỉ Chương trình → ảnh hưởng Số dư chờ duyệt", trỏ về A19 và B11.

#### A53. Máy trạng thái Bài đăng còn lỗ
- **Nguồn:** ADV M-1 (medium).
- **Vấn đề:** FR-54 (L749) và FR-55 (L769) chưa nói: "Đăng ngay" có qua Đã lên lịch không; đăng thất bại có thử lại tự động không; Bị trả lại quay về Nháp không; bài TikTok đăng tay sang Đã đăng bằng cách nào; bài bị Meta tự gỡ ở trạng thái nào. Admin vận hành sửa bài Đã duyệt rồi tự duyệt lại bản sửa của mình.
- **Sửa:** FR-54 thay chuỗi trạng thái bằng bảng chuyển trạng thái đầy đủ. Thêm: "Bài TikTok sang Đã đăng khi người đăng nhập URL bài." "Người soạn là mọi người đã sửa nội dung kể từ lần duyệt trước; người soạn không duyệt bài." Áp nguyên tắc này vào §4.2.

#### A54. Hai vòng đời chồng nhau cho Nhà bán và Chương trình
- **Nguồn:** ADV M-14 (medium).
- **Vấn đề:** FR-80 (L1287) có "bật và tắt Nhà bán"; FR-88 (L1380) có vòng đời Nháp → … → Tạm dừng / Đã đóng. Tạm dừng về Đang mở có cần duyệt lại không chưa rõ. Checklist 11 mục áp đồng loạt lên Lĩnh vực, trong khi Lĩnh vực không có kiểm thử attribution. Hồ sơ Lĩnh vực có phiên bản, nhưng đổi Mẫu vòng đời đơn áp cho đơn đang chờ hay chỉ đơn mới chưa rõ.
- **Sửa:** FR-80 bỏ "bật/tắt", chỉ dùng vòng đời FR-88. FR-88: tách checklist theo loại bản ghi; Tạm dừng → Đang mở cần Owner duyệt. FR-84: "Đơn đang chờ giữ phiên bản Hồ sơ Lĩnh vực có hiệu lực lúc tạo đơn."

#### A55. Thuật ngữ thiếu hoặc dùng không nhất quán
- **Nguồn:** ADV M-15 (medium); MF-34 (low); RUB Mechanical "Glossary drift"; RUB "FR nằm lệch thứ tự và vài danh từ chưa có định nghĩa" (phần danh từ); ADV M-16 (low, phần còn giữ sau khi loại, xem L6).
- **Vấn đề:**
  - §3 không có: Chủ hệ thống (vừa là chủ thể pháp lý vừa là Vai trò CMS), Shop, kênh affiliate, Hoa hồng ước tính, Thời gian duyệt dự kiến, Mã giới thiệu và link giới thiệu, Đã chi, cờ gian lận, Đơn chưa quy được, phiên bản nền, Giá flash sale, Giá deal, giá gốc, Giá bán, *Hoàn tất*.
  - Thiếu các khái niệm dòng tiền: Kỳ đối soát, Tỉ giá quy đổi, Bút toán đảo, Khấu trừ thuế, Xóa nợ, Phải thu Thành viên, trạng thái Bút toán, Sự cố chi trả, Bị hoàn trả; chưa phân biệt thu hồi toàn phần và một phần.
  - Còn sót "đa sàn" ở §5.4, FR-16, NFR-1 sau khi đã đổi sang Nhà bán. "ngành" viết thường thay cho "Ngành hàng" ở FR-7, FR-11, FR-24, FR-46, FR-49, FR-73. "kênh" mang năm nghĩa.
  - "Lượt chuyển đổi" (§3 L175) dễ bị hiểu là đơn hàng theo thói quen ngành affiliate.
- **Sửa:**
  - Bổ sung các mục trên vào §3. Thêm thực thể Shop với thuộc tính tối thiểu (mã, Nhà bán, trạng thái gỡ, giấy tờ).
  - Đổi "đa sàn" thành "đa Nhà bán"; thay "ngành" bằng "Ngành hàng"; gắn tiền tố cho mỗi nghĩa của "kênh" (kênh affiliate → Chương trình theo A8, Kênh MXH, kênh thông báo, kênh truy cập).
  - §3 thêm câu sau định nghĩa Lượt chuyển đổi: "Lượt chuyển đổi không phải đơn hàng; đơn hàng là Đơn ghi nhận."

#### A56. "Sản phẩm nổi bật" và khung điều hướng chính chưa có FR
- **Nguồn:** PLAN G-09 (medium); RUB "FR nằm lệch thứ tự…" (phần "Sản phẩm nổi bật").
- **Vấn đề:** "Sản phẩm nổi bật" có trong §4.2 (L259–260) và plan L211, nhưng không FR nào định nghĩa. PRD không mô tả trang chủ và các tab chính, nên `bmad-ux` phải tự đoán. Banner ở FR-63 chưa có chỗ hiển thị.
- **Sửa:** FR mới "Sản phẩm nổi bật" theo khuôn FR-14 và FR-15 (chọn, ghim, sắp xếp, khung giờ hiển thị, tự ẩn khi hết hàng hoặc đổi giá). Thêm mô tả ngắn khung điều hướng chính (ví dụ các tab Dán link, Deal, So sánh, Voucher, Sổ hoàn tiền) và vị trí banner.

#### A57. Chưa có quy tắc không gọi Sổ hoàn tiền là "ví"
- **Nguồn:** PLAN G-13 (medium, phần PRD).
- **Vấn đề:** Lập trường "không phải ví điện tử" ở §7 (L1543) dựa một phần vào cách thể hiện, nhưng PRD không cấm giao diện và truyền thông dùng "ví", "rút tiền", "nạp", "số dư ví".
- **Sửa:** NFR-9 hoặc §7 thêm: "Giao diện và nội dung truyền thông không gọi Sổ hoàn tiền là ví và không dùng các từ 'ví', 'nạp', 'số dư ví'. Dùng 'Yêu cầu chi trả' thay cho 'rút tiền'." Phần sửa plan nằm ở A84.

#### A58. Định hướng cảm giác và phong cách giao diện bị rơi
- **Nguồn:** PLAN G-12 (medium).
- **Vấn đề:** Plan L234–237, L264 có: chuyển tab tức thì không tải lại trang, vuốt chạm mượt, dùng toàn màn hình như app thật, Glassmorphic UI. NFR-8 và addendum §A không giữ các ý này.
- **Sửa:** addendum thêm mục "Định hướng cảm giác và phong cách" làm đầu vào cho `bmad-ux`, kèm lưu ý glassmorphism cần kiểm độ tương phản WCAG AA. Có thể thêm vào NFR-1 chỉ tiêu chuyển tab dưới 300ms `[ASSUMPTION]`.

#### A59. NFR-11 tự mâu thuẫn và không kiểm thử được
- **Nguồn:** ADV M-17 (medium).
- **Vấn đề:** NFR-11 (L1534) "Code không chứa tên Lĩnh vực, Nhà bán hay Chương trình nào", nhưng Bộ kết nối riêng của Shopee bắt buộc mang tên Shopee. FR-62 (L1196) viết cứng "Shopee, Lazada hoặc AccessTrade"; FR-51 (L719) viết cứng "tên Sàn TMĐT khác trong bài TikTok".
- **Sửa:**
  - NFR-11 viết lại: "Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình. Tên chỉ xuất hiện trong Bộ kết nối và dữ liệu khởi tạo."
  - FR-62: việc khai báo Kênh MXH đặt theo Chương trình.
  - FR-51: dùng danh sách cấm theo Kênh MXH trong Hồ sơ pháp lý thay vì viết cứng.

#### A60. Ngõ cụt khi Nhà bán không có hoàn tiền và không có thông tin Sản phẩm
- **Nguồn:** ADV M-26 (medium).
- **Vấn đề:** FR-81 (L1374) dẫn Link gốc của Nhà bán không có thông tin Sản phẩm tới Cửa hàng hoàn tiền; FR-85 (L1310) nói Chương trình không *Cho phép* thì không có Cửa hàng hoàn tiền. Nhà bán thiếu cả hai thì dán link đi đâu?
- **Sửa:** FR-5 thêm hệ quả: "Nhà bán không có hoàn tiền và không có thông tin Sản phẩm thì hiện 'Nhà bán này chưa có hoàn tiền', kèm link thường nếu Chương trình cho phép."

### A — Low

#### A61. FR-51 và FR-52 có điều kiện không kiểm thử được
- **Nguồn:** ADV M-22 (medium); TECH G19 (low).
- **Mức:** low. FR-51 đã chỉ cảnh báo và cho ghi lý do (L723), nên ảnh hưởng gọn trong luồng duyệt.
- **Vấn đề:** FR-51 (L717) cảnh báo "nhất" "khi chưa có tài liệu chứng minh", nhưng không có trường đính kèm tài liệu. Research D4: muốn dùng "nhất" phải ghi tên, số hiệu, ngày của tài liệu. FR-52 (L728) gắn nhãn AI "khi có AI tham gia viết" mà không định nghĩa.
- **Sửa:** FR-51: thêm trường đính kèm tài liệu cho từng tuyên bố; giữ từ "nhất" thì phải đính kèm và hệ thống tự chèn tên, số hiệu, ngày tài liệu vào caption; không có tài liệu thì không duyệt được. FR-52: "AI tham gia viết = có ít nhất một đoạn do AI đề xuất được chấp nhận (dữ liệu FR-50)."

#### A62. Một số UJ không khớp với FR
- **Nguồn:** ADV L-2, L-3; TECH G18; RUB "Điều kiện an toàn dữ liệu Shopee…" (phần UJ-2); DOM G20.
- **Vấn đề:**
  - UJ-1 (L82): app Lazada mở thẳng, trong khi FR-10 (L457) cho ra thẻ tóm tắt trước.
  - UJ-2 (L92–94): Deal TikTok Shop có đồng hồ và "Đã bán 85%", trong khi không nguồn nào cung cấp flash sale TikTok Shop.
  - UJ-3 (L102): biểu đồ 90 ngày lúc ra mắt, trong khi FR-42 (L1072) bắt đầu theo dõi từ khi có người xem.
  - UJ-7 (L137): "đến 23:59 12/12", trái với khoảng nửa mở `[bắt đầu, kết thúc)` ở §3.
  - UJ-8 phụ thuộc Q18, Q20 và A49 mà không ghi.
- **Sửa:** sửa UJ-1 theo FR-10; đổi ví dụ UJ-2 sang Shopee hoặc ghi chú thẻ TikTok Shop có thể không có đồng hồ; UJ-3 ghi "nếu Sản phẩm đã được theo dõi đủ lâu" hoặc thêm bước nạp sẵn Lịch sử giá vào kế hoạch ra mắt; UJ-7 ghi "đến trước 00:00 13/12"; UJ-8 thêm ghi chú phụ thuộc.

#### A63. Cảnh báo giá với Lĩnh vực có giá theo tham số
- **Nguồn:** ADV L-4.
- **Vấn đề:** FR-44 (L1092): cảnh báo có ngày nhận phòng đã qua vẫn chạy tới hết 90 ngày; Lịch sử giá theo bộ tham số tăng rất nhanh.
- **Sửa:** FR-44: "Cảnh báo tự hết hạn khi tham số ngày đã qua." FR-41: giới hạn số bộ tham số được theo dõi cho mỗi Sản phẩm.

#### A64. Addendum còn sót khái niệm ví và MVP
- **Nguồn:** ADV L-6; PLAN G-25.
- **Vấn đề:** Addendum §A (L42) "Wallet & Cashback Balance Engine", L28 "SQLite cho MVP", trái quyết định không ví và không MVP.
- **Sửa:** chú thích tại chỗ: `[NOTE: "Wallet" ở đây là Sổ hoàn tiền, không phải ví điện tử (PRD §7); "MVP" đã bị thay bởi quyết định 2026-11-17 làm toàn bộ tính năng]`.

#### A65. "Hoàn tới" mâu thuẫn với nguyên tắc ước tính thận trọng
- **Nguồn:** ADV L-7.
- **Vấn đề:** FR-82 (L472) quảng cáo "Hoàn tới 4,2%" (mức cao nhất), còn FR-7 (L420) dùng bậc thấp nhất.
- **Sửa:** FR-82 hiện khoảng "từ … tới …", hoặc dùng cùng nguyên tắc với FR-7.

#### A66. Khiếu nại không có trạng thái và thiếu loại
- **Nguồn:** ADV L-8.
- **Sửa:** FR-66 thêm máy trạng thái Khiếu nại (Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối) và các loại "đơn bị hủy sai", "bị gắn cờ sai" (A37).

#### A67. Gộp Deal trùng không có quy tắc chọn nguồn
- **Nguồn:** ADV L-9.
- **Sửa:** FR-11 (L495): "Khi nhiều nguồn cho giá hoặc giờ kết thúc khác nhau, lấy theo thứ tự ưu tiên của Nguồn dữ liệu; cùng ưu tiên thì lấy dữ liệu mới nhất."

#### A68. Không có cơ chế nhận việc khi nhiều người cùng xử lý hàng đợi CMS
- **Nguồn:** ADV L-10.
- **Vấn đề:** JTBD §2.1 "không giẫm chân nhau" không có FR nào thực hiện.
- **Sửa:** NFR hoặc FR: "Hàng đợi Yêu cầu chi trả, Khiếu nại, Bài đăng có thao tác nhận việc. Hai người sửa cùng bản ghi thì người lưu sau được báo xung đột (khóa lạc quan)."

#### A69. Trích dẫn sai và nhãn nguồn đã cũ
- **Nguồn:** TECH C1–C7; TECH G14; DOM G18; DOM A (dòng FR-64 "dễ đọc sai", phần trích dẫn).
- **Sửa:**
  - §7 dữ liệu cá nhân (L1550): "72 giờ [95]" → "[94]" (hoặc "[94][95]").
  - §4.3 Meta Graph API (L320): thêm [68] cho "cấm đăng tự động tần suất cao".
  - SM-8 (L1656): "0,64–0,89 F1 trên toàn bộ cặp [104]" → "tùy biến thể benchmark [104]; GPT-4o 81,6–87,1 F1 [103]".
  - Addendum §E: "nội dung không nguyên bản [68]" → "[69]".
  - Addendum §B: "khoảng 50 kết quả mỗi lần [1][2]" → sửa theo delta #1 (mặc định 10, wrapper ghi 500 [99]).
  - Addendum §E: xóa bảng tín hiệu cũ đã bị D6c thay thế (`units_sold` [79]).
  - §7 mở đầu (L1541): "research §4" → "research D4, D6".
  - R-12: thêm mốc "Refresh trước 2026-12-01" và các claim sắp đến hạn ([1], [21], [24], [71], [99]).
  - FR-64, Q20, Q22, §7: gắn nhãn "(nguồn cần kiểm lại)" cạnh các `[D-n]` lỗi thời ([18], [19], [40], [43], [44], [47], [49]).
  - Báo người duy trì research: Bản đồ lỗi thời research kỹ thuật ghi 43(6) là [82], đúng phải là [16] (lỗi của research, không phải PRD).

#### A70. Chỉ mục giả định và tag `[ASSUMPTION]` lệch với thân bài
- **Nguồn:** RUB Mechanical (Assumptions Index; mặc định có số nhưng không gắn tag); ADV L-1.
- **Sửa:**
  - §14 sửa "UJ-1 đến UJ-7" → "UJ-1 đến UJ-8".
  - Mục §14 "§7: Tài chính… mặc định bị chặn": gắn tag tại FR-64 và sửa §14 trỏ về FR-64.
  - FR-79: gắn tag cho ngưỡng 10%.
  - Gắn `[ASSUMPTION]` hoặc ghi nguồn cho: FR-12 80%, FR-58 15 phút, FR-62 7 ngày, FR-69 30 ngày, NFR-1 (3 giây, 2 giây, 6 giây), NFR-2 15 phút, NFR-3 99,5%. Thêm vào §14.

#### A71. Thứ tự FR và bảng rủi ro khó tra
- **Nguồn:** RUB "FR nằm lệch thứ tự…" (phần thứ tự); RUB Mechanical (R-12 sau R-19).
- **Sửa:** thêm bảng chỉ mục FR → mục ở đầu §5 (FR-82 ở §5.2, FR-76–79 ở §5.5, FR-89 ở §5.7, FR-68–69 ở §5.16…). Đưa R-12 về đúng vị trí trong bảng §10.

#### A72. Biện pháp giảm thiểu R-16 là chính kế hoạch
- **Nguồn:** RUB "Biện pháp giảm thiểu R-16 là chính kế hoạch" (low).
- **Sửa:** R-16 (L1636) thay bằng: "Bộ kết nối chung và lược đồ Lĩnh vực chỉ làm đủ cho TMĐT; kiểm chứng tính tổng quát bằng một Lĩnh vực giả lập trong kiểm thử, không mở thật." Không thu hẹp tính năng, chỉ thu hẹp phần kiểm thử lúc ra mắt.

#### A73. Chưa nói gì về người dùng chưa thành niên
- **Nguồn:** RUB "Chưa nói gì về người dùng chưa thành niên" (low).
- **Sửa:** FR-1 thêm: "Khách xác nhận từ 18 tuổi trở lên khi đăng ký `[ASSUMPTION]`." Ghi vào §9.2 rằng quy trình đồng ý của người giám hộ ngoài phạm vi bản đầu.

#### A74. FR-64 không ghi độ tin cậy từng mục và không phân biệt hai mức chặn
- **Nguồn:** DOM G13 (low); DOM A dòng 2 (phần nội dung).
- **Vấn đề:** Rượu từ 15°, cờ bạc, chứng khoán là "niềm tin chưa kiểm chứng"; ngân hàng và thẻ "không có nguồn trực tiếp"; nhưng FR-64 (L1213) đặt tất cả dưới một cụm trích dẫn. Thuốc lá điện tử bị cấm kinh doanh, còn phần lớn ngành khác là "chặn cho tới khi rà soát".
- **Sửa:** mỗi mục khởi tạo ghi căn cứ và độ tin cậy. FR-84 thêm quyết định "Chặn cho tới khi rà soát" kèm điều kiện gỡ (ví dụ ý kiến luật sư), tách khỏi "Chặn".

#### A75. Quyền hoàn tiền không theo dõi được yêu cầu xác nhận đã gửi
- **Nguồn:** DOM G14 (low).
- **Sửa:** FR-85 thêm lịch sử yêu cầu xác nhận (gửi ngày nào, cho ai, đang chờ hay đã trả lời) và nhắc việc khi quá hạn. Không thêm trạng thái thứ tư.

#### A76. Bảng ứng viên FR-88 coi T1 là tiêu chí thay vì cổng
- **Nguồn:** DOM G16 (low).
- **Sửa:** FR-88 (L1397): "Ứng viên không qua tiêu chí rủi ro pháp lý (T1) không được chấm tiếp." Bổ sung tạm giữ và ngưỡng thanh toán vào T5; "mức hoàn hiển thị có hấp dẫn không" vào T6.

#### A77. Năng lực Nhà bán thiếu "deeplink tới trang cụ thể"
- **Nguồn:** DOM G17 (low).
- **Sửa:** FR-81 thêm năng lực "deeplink tới trang cụ thể". FR-82 và FR-5: Chương trình không có năng lực này chỉ dẫn được về trang chủ.

#### A78. §7 và FR-88 thu hẹp Điều 20 Luật Quảng cáo
- **Nguồn:** DOM G21 (low).
- **Sửa:** §7 (L1571) sửa thành hai vế: giấy đăng ký kinh doanh của Nhà bán cho mọi quảng cáo hoạt động kinh doanh, và giấy chứng nhận cho sản phẩm đặc biệt. FR-80 thêm trường "giấy tờ pháp lý của Nhà bán" kèm ngày kiểm.

#### A79. Gói đăng TikTok thiếu checklist cờ quảng bá và AI
- **Nguồn:** TECH G11 (low, phần checklist).
- **Sửa:** FR-55 gói TikTok thêm checklist cho người đăng: bật "nội dung quảng bá", bật nhãn AI (`is_aigc`) nếu có AI. Câu hỏi chính sách TikTok Shop VN nằm ở C9.

#### A80. Addendum thiếu giới hạn Shopee API và trạng thái postback AccessTrade
- **Nguồn:** TECH G12 (low); TECH G21 (low, phần §4.3).
- **Sửa:** addendum §B thêm: `conversionReport` tối đa 500 dòng mỗi trang, `scrollId` hết hạn sau 30 giây và dùng một lần, mã 10030 là lỗi giới hạn tần suất. Dùng làm đầu vào cho FR-20. §4.3 (L306) ghi postback AccessTrade "(chưa xác nhận cho VN)" (đã nêu ở A20).

#### A81. Bảng so sánh không có nút chính dẫn tới dòng đứng đầu
- **Nguồn:** PLAN G-21 (low).
- **Sửa:** FR-18 thêm hệ quả: "Dòng mang nhãn giá thấp nhất có nút mua nổi bật. Lời trên nút không dùng chữ 'rẻ nhất'."

#### A82. Chưa có trang lịch sử Lượt chuyển đổi và Đơn ghi nhận
- **Nguồn:** PLAN G-22 (low).
- **Sửa:** FR-27 thêm hệ quả hoặc FR ngắn: "Thành viên xem danh sách Lượt chuyển đổi và Đơn ghi nhận, kèm trạng thái 'chưa thấy đơn' cho các lượt chưa có đơn."

#### A83. Tên tính năng trong plan bị thay mà không có bảng đối chiếu
- **Nguồn:** PLAN G-14 (low).
- **Sửa:** addendum thêm bảng "tên tính năng trong plan → thuật ngữ PRD" (Smart Deeplink, Quick Cashback Link Converter, Flash Sale & Hot Deals Aggregator, Price Tracker, Price Drop Alert, Referral Viral Engine, Giá thực chi). Không sửa FR.

#### A84. Đồng bộ plan.md với PRD
- **Nguồn:** PLAN G-13 (phần plan); PLAN G-26.
- **Sửa (trên plan.md, không phải PRD):** sửa năm dòng còn chữ "ví" (L66, L166, L247, L273, L279); sửa L352 cho khớp số liệu R-12 mới. Nếu anh giữ hạn 2026-12-01 thì ghi vào R-12 (đã nêu ở A69).

---

## 4. Nhóm C — để vào câu hỏi mở

| Mã | Câu hỏi | Nguồn | Người chịu trách nhiệm | Điều kiện xem lại |
|---|---|---|---|---|
| C1 | Mô hình kinh tế đơn vị: Hoa hồng trung bình mỗi đơn theo Ngành hàng × (1 − Tỉ lệ chia) − thưởng − thuế 5% − tỉ lệ hủy, so với chi phí vận hành (đội, LLM, ZNS, SMS, hạ tầng). Từ đó suy ra SM-1 tối thiểu để SM-2 đạt. Ví dụ RUB: trần ~30.000đ/đơn × 30% giữ lại × 1.000 đơn = dưới 9 triệu đồng mỗi tháng. | RUB "SM-1 và SM-2 chưa được đối chiếu bằng kinh tế đơn vị" (medium); TECH G8 (medium) | Owner, với kế toán | Trước khi chốt SM-2, và trước khi chốt số người trong đội (B1) |
| C2 | Chốt các mục tiêu SM (ít nhất SM-2 và SM-4) và xác nhận một lần các `[ASSUMPTION]` mà plan đang ghi như đã chốt (48 giờ, 50.000đ, 14 ngày, 10%, một cấp, ba vai trò mới, chặn nhóm tài chính). | RUB "Mọi mục tiêu SM đều là ASSUMPTION" (low); PLAN G-24 (low) | Owner | Trước khi viết tiêu chí chấp nhận cho epic tương ứng |
| C3 | Hình thức pháp lý của Chủ hệ thống (hộ kinh doanh hay công ty), ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43], và viết lại Q3 theo suy luận mới của research D6 (nhiều khả năng không phải "nền tảng tích hợp" theo Điều 3(6)). Gộp với Q21 thành một bộ câu hỏi gửi luật sư. | TECH G2 (medium); TECH G20 (low) | Luật sư, kế toán | Trước lần chi tiền thật đầu tiên (là một dòng trong §9.3, B5) |
| C4 | Thuế khấu trừ: cửa sổ gộp ngưỡng (ngày, tuần, tháng, lũy kế năm); cần thông tin định danh nào của người nhận (mã số thuế, CCCD) để kê khai; thời hạn lưu Bút toán, Yêu cầu chi trả và chứng từ chi (dự kiến 10 năm theo luật kế toán). Gộp vào Q2. | MF-11 (phần cửa sổ gộp, định danh); TECH G13; ADV H-10 (phần định danh); MF-22 (phần thời hạn lưu) | Kế toán | Trước khi bật FR-89; thời hạn lưu cần trước khi chốt NFR-13 (A39) |
| C5 | Số dư khi khóa vĩnh viễn và số dư không hoạt động lâu (Q15): có thời hạn hết hiệu lực không, nội dung điều khoản "hủy số dư khi gian lận" và căn cứ. | MF-21 (medium, phần Q15 và điều khoản hủy) | Owner, với luật sư | Trước khi công bố Điều khoản sử dụng; FR-72 chỉ cho chọn "hủy" khi điều khoản đã có |
| C6 | Phí chuyển khoản do ai chịu, ngưỡng chi tối thiểu, tần suất chi (Q10). | MF-32 (low) | Owner, với kế toán | Trước khi chốt UX Yêu cầu chi trả; cách ghi sổ đã có ở A18 |
| C7 | Đặt đơn thử cho bộ kiểm thử attribution thế nào cho hợp lệ, khi AccessTrade cấm mua hộ và mua để bán lại [19] và đơn thử có thể bị gắn cờ gian lận. | ADV H-14 (phần đơn thử) | Owner, hỏi từng Mạng affiliate | Trước khi chạy bộ kiểm thử FR-9 lần đầu |
| C8 | Danh sách "Hành Vi Bị Cấm" của Shopee affiliate (vị trí đặt link, loại trang); việc bỏ tham số tracking của publisher khác (FR-5) có bị coi là chiếm link không. Gộp vào Q1. | PLAN G-18 (low); ADV M-24 (phần câu hỏi) | Owner, hỏi Shopee và các Mạng affiliate | Khi có tài khoản publisher; trước khi bật bỏ tham số ở A43 |
| C9 | TikTok Shop VN có chính sách đóng băng hoa hồng với nội dung không nguyên bản như ở Mỹ (6 lần trong 90 ngày) không [87]. | TECH G11 (low) | Owner | Trước khi bật dùng lại media cho TikTok Shop |
| C10 | Short link `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng thế nào; `vt.tiktok.com` có cần trình duyệt headless không, và nếu cần thì NFR-1 có cần ngoại lệ. | TECH G15 (low) | Owner, giao một spike kỹ thuật | Trước khi chốt NFR-1 cho FR-5 |
| C11 | Agoda có thỏa thuận mới hơn v.2023 và kênh riêng cho cashback (Rocket Travel) không; Sổ hoàn tiền có bị Agoda coi là e-money theo 6.1 không; hoa hồng và quyền cashback của e-learning Việt Nam trên AccessTrade; quy định niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo 2026). Gộp vào Q18 hoặc tách câu riêng. | DOM G15 (low); PLAN G-19 (low) | Owner, với luật sư | Trước khi mở Lĩnh vực Du lịch hoặc Giáo dục (FR-88) |
| C12 | Có làm kênh TikTok Shop trực tiếp (TikTok Shop Partner) không, và lý do nếu bỏ; đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không; Shopee có là Nhà bán ưu tiên khi kiểm thử attribution và chọn Ngành hàng bật ghép nhóm không. Ghi vào addendum §B. | PLAN G-16 (low); PLAN G-20 (low) | Owner | Khi lập kế hoạch Bộ kết nối (B4); không chặn khung |

---

## 5. Các finding bị loại

| Mã | Finding gốc | Loại toàn bộ hay một phần | Lý do |
|---|---|---|---|
| L1 | RUB "Một số năng lực khung được làm cho Lĩnh vực chưa mở lúc ra mắt": đổi "tối thiểu M1–M13" thành "chỉ các mẫu Chương trình khởi tạo cần"; bảng FR-88 để dạng file xuất | Một phần (đề xuất thu hẹp) | Thu hẹp thư viện mẫu và bảng ứng viên là mở lại hai quyết định đã chốt: làm mọi tính năng, và khung Lĩnh vực động (memlog L11, L33–34). Phần đặc tả tham số của từng mẫu được giữ ở A45. |
| L2 | RUB "R-10… không có tiêu chí để lùi", ví dụ "nếu đến tuần X chưa đạt FR-9 cho ≥2 Sàn TMĐT thì ra mắt chỉ Trụ cột 1" | Một phần (ví dụ tiêu chí lùi) | Ra mắt chỉ Trụ cột 1 là tách MVP, mở lại quyết định memlog L11. Ý điều kiện ra mắt được giữ ở B5 theo cách "tính năng đã xây nhưng tắt khi chưa đạt điều kiện"; công tắc giữ ở A29. |
| L3 | ADV M-13, ý "M3 % theo loại publisher là vô nghĩa vì publisher luôn là Chủ hệ thống" | Một phần | Sai. Mạng affiliate trả mức khác nhau theo loại publisher mà nền tảng được xếp (cashback, nội dung, so sánh giá), và nền tảng có cả traffic hoàn tiền lẫn traffic Social Publisher. M3 vẫn cần. Các ý còn lại của M-13 giữ ở A45. |
| L4 | ADV C-1, ý "định nghĩa Số dư khả dụng ('trừ đi các khoản đã chi') sẽ trừ hai lần nếu Bút toán Chi trả là số âm" | Một phần | Suy diễn. §3 (L197) định nghĩa ở mức tổng và chỉ thiếu quy ước dấu; không có câu nào nói Chi trả vừa là Bút toán âm vừa bị trừ thêm. Phần thiếu quy ước dấu giữ ở A5. |
| L5 | MF-05, ý "FR-4 chỉ chặn xóa tài khoản khi còn số dư *dương*" | Một phần | Đọc sai. FR-4 (L375) ghi "còn Số dư khả dụng, Số dư chờ duyệt hoặc Yêu cầu chi trả đang mở", không có chữ "dương". Câu hỏi thật là số dư âm có tính là "còn số dư" không; giữ ở A17. |
| L6 | ADV M-16, đề xuất đổi tên "Lượt chuyển đổi" thành "Lượt nhận link" hoặc "Lượt đi tới Nhà bán" | Một phần (đề xuất đổi tên) | Đây là thuật ngữ lõi đã dùng khắp PRD và addendum. Đổi tên tốn công và dễ sót, trong khi lợi ích chỉ là tránh nhầm. Giữ tên, thêm câu phân biệt trong §3 (A55). |
| L7 | ADV M-11, khẳng định "FR-14 không thực hiện được với Lazada" | Một phần (phóng đại) | Datafeed Lazada có giá, chỉ không phải thời gian thực; FR-14 vẫn làm được ở mức "giá lúc HH:MM". Phần năng lực "giá thời gian thực" giữ ở A20. |
| L8 | MF-22, ý "Nhật ký kiểm toán chỉ lưu 5 năm trong khi chứng từ kế toán phải lưu 10 năm" | Một phần | Nhật ký kiểm toán (FR-75) không phải chứng từ kế toán; thời hạn 10 năm áp cho Bút toán và chứng từ chi. Câu hỏi thời hạn lưu chứng từ giữ ở C4. |
