---
title: Đối chiếu research domain với PRD
input: research/domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18/research.md
prd: prds/prd-Affiliate-2026-11-17/prd.md (§5.16, FR-80 đến FR-88, NFR-11 và các FR liên quan), addendum.md §I, .memlog.md
created: 2026-11-18
status: chỉ đọc, chưa sửa PRD
---

# Đối chiếu research domain "Khung mở rộng hoàn tiền ra mọi lĩnh vực" với PRD

**Phạm vi đã đọc trong research:** Tóm tắt điều hành, D1–D6, Sản phẩm 1–5, bảng mẫu M1–M13, checklist onboarding (Sản phẩm 3), K1–K9, Câu hỏi còn mở, Phụ lục nguồn và Bản đồ lỗi thời.

**Phạm vi đã đọc trong PRD:** §0, §1, §2.3 UJ-8, §3 Thuật ngữ, FR-5 đến FR-10, FR-82, FR-16 đến FR-19, FR-83, FR-20 đến FR-27, FR-64, §5.16 (FR-80, FR-81, FR-84 đến FR-88), FR-68, FR-69, NFR-11, §7, §9, §10, §13, §14; addendum §G, §I; .memlog.md.

**Quyết định đã có, không tính là lỗ hổng:** Lĩnh vực là dữ liệu khai báo. Thứ tự mở ngành là quyết định vận hành, không cố định trong PRD. PRD phản ánh đúng cả hai (§5.16, FR-88, NFR-11, §9.1, Q19, addendum §I).

## Tổng hợp

| Mức độ | Số lỗ hổng | Mã |
|---|---|---|
| Cao | 2 | G1, G2 |
| Trung bình | 10 | G3 đến G12 |
| Thấp | 9 | G13 đến G21 |
| **Tổng** | **21** | |

Hai lỗ hổng mức Cao:
- **G1:** PRD trích sai ràng buộc xếp hạng của Agoda, và chưa có chỗ khai báo ràng buộc này. Ràng buộc đó xung đột với cách sắp xếp mặc định ở FR-17.
- **G2:** Việc chặn ngành mới chỉ áp ở bề mặt hiển thị. Đơn thuộc Ngành hàng bị chặn vẫn có thể được hoàn tiền khi đi qua Cửa hàng hoàn tiền hoặc link trang chủ của một Nhà bán bán nhiều ngành.

---

## A. Kiểm tra trích dẫn `[D-n]`

PRD có 8 chỗ trích dẫn `[D-n]`. Số hiệu được so với Phụ lục nguồn của research.

| # | Vị trí trong PRD | Trích dẫn | Nội dung nguồn | Kết luận |
|---|---|---|---|---|
| 1 | FR-82, hệ quả cảnh báo du lịch | [D-18][D-23] | [18] Agoda v.2023: Reselling, Materialized Transaction. [23] ShopBack: Booking.com xác nhận sau chuyến đi, lỗi tracking khi đổi thiết bị | **Khớp.** Có một lưu ý: research ghi cảnh báo Reselling là *"suy luận từ điều 4.1.7"*, còn PRD viết thành "quy tắc Reselling của Agoda" (xem G12). |
| 2 | FR-64, danh sách chặn khởi tạo | [D-40][D-41][D-42][D-43][D-44][D-45][D-48][D-49] | Trùng đúng cột nguồn của K7 | **Số hiệu khớp, nhưng dễ đọc sai.** Bốn mục trong danh sách không có nguồn nào: chứng khoán, rượu từ 15° và cờ bạc là *"niềm tin chưa kiểm chứng"*, còn ngân hàng và thẻ *"không có nguồn trực tiếp"*. Đặt chung dưới một cụm trích dẫn làm người đọc tưởng cả bốn mục đều có căn cứ (G13). |
| 3 | FR-85, Quyền hoàn tiền | [D-6][D-9] | Involve Asia cho phép theo từng offer; Admitad đặt Allowed / Needs approval | **Khớp.** |
| 4 | FR-87, Thư viện mẫu hoa hồng | [D-18][D-31][D-32][D-38][D-39] | Trùng cột nguồn của K3 | **Khớp.** |
| 5 | §7, Lĩnh vực có quy định riêng | [D-40][D-41] | Luật Quảng cáo 75/2025 Điều 15a, Điều 20; NĐ 342/2025 | **Số hiệu khớp, nội dung bị thu hẹp.** Điều 20 yêu cầu giấy đăng ký kinh doanh của Nhà bán cho *mọi* quảng cáo hoạt động kinh doanh, rồi mới đến giấy chứng nhận cho sản phẩm đặc biệt. PRD chỉ nêu phần sản phẩm đặc biệt (G21). |
| 6 | §7, Điều khoản chương trình affiliate | [D-6][D-9] | Như dòng 3 | **Khớp.** |
| 7 | §13 Q20, giá theo ngày cho Du lịch | [D-18][D-19] | [18]: so sánh giá chỉ qua API, cấm cào, **"yêu cầu xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất"**. [19]: Lite API giá theo ngày và số khách | **Số hiệu khớp, nội dung sai.** PRD viết "phải giữ nguyên thứ hạng", nhưng nguồn yêu cầu xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất. Hai yêu cầu này khác nhau (G1). |
| 8 | §13 Q22, tour trọn gói | [D-49] | Luật Du lịch 2017 Điều 40 | **Khớp.** |

Một quy ước cần giữ: trích dẫn `[n]` không có tiền tố trỏ về research kỹ thuật, ví dụ [46][53] ở FR-9 hay [44][98] ở FR-89. Hai số này cũng có trong phụ lục research domain nhưng với nội dung khác ([46] là TT 67/2023, [53] là RinggitPlus). Bản PRD hiện tại không dùng lẫn hai loại, nhưng các lần sửa sau phải giữ đúng tiền tố `D-`.

---

## B. Bốn điểm kiểm tra trọng tâm

### B1. Khác biệt giữa các ngành (Sản phẩm 5) và trường khai báo trong FR-84 đến FR-87

| # | Khác biệt (Sản phẩm 5) | Cấp theo research | PRD | Kết luận |
|---|---|---|---|---|
| 1 | Lược đồ thuộc tính: lọc, so sánh, ghép nhóm, hiển thị | Lĩnh vực | FR-84 (lược đồ, 4 cờ dùng), FR-83 | ✔ Đủ |
| 2 | Tham số giá và tìm kiếm, tham số bắt buộc, giá trị mặc định | Lĩnh vực | FR-84, FR-83; khóa giá theo bộ tham số (FR-41, addendum §I) | ✔ Đủ |
| 3 | Hành động chuyển đổi | **Lĩnh vực và Chương trình** | FR-84 có ở cấp Lĩnh vực; FR-85 **không có** | ✖ Thiếu ở cấp Chương trình (G4) |
| 4 | Quy tắc hoa hồng = mẫu M1–M13 **+ tham số** | Chương trình | FR-85, FR-87 có tên mẫu, **không có tham số của từng mẫu** | ◐ Thiếu tham số (G5); FR-7 và FR-69 vẫn gắn ở cấp Nhà bán (G6) |
| 5 | Mẫu vòng đời đơn: mốc ngày dùng, mốc tính thời gian duyệt, có điều chỉnh sau duyệt không | **Lĩnh vực (mặc định), Chương trình (ghi đè)** | FR-84 chỉ có ở cấp Lĩnh vực; FR-21 ghi "theo Mẫu vòng đời đơn **của Lĩnh vực**" | ✖ Thiếu cơ chế ghi đè ở cấp Chương trình (G3) |
| 6 | Thực thể Chương trình (Nhà bán × kênh) | Chương trình | FR-85, Thuật ngữ | ✔ Đủ |
| 7 | Quyền hoàn tiền: cho phép / cấm / chưa rõ + bằng chứng | Chương trình | FR-85 | ✔ Đủ. Thiếu trạng thái "đã gửi yêu cầu duyệt" (G14) |
| 8 | Giới hạn điều khoản + cảnh báo cho Thành viên | Chương trình | FR-85 (brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt phải trả tiền) | ◐ Thiếu ràng buộc xếp hạng (G1), cấm cào và cấm bản sao tĩnh (G10), cấm đặt qua đại lý hoặc bên thứ ba (G12) |
| 9 | Tiền tệ kênh, ngưỡng, chu kỳ thanh toán (M12) | Chương trình | FR-85 | ◐ Có trường, thiếu phí và quy tắc tỉ giá (G7) |
| 10 | Bộ kết nối + danh sách thao tác → Năng lực | Chương trình | FR-86, FR-81 | ✔ Đủ. Thiếu năng lực deeplink tới trang bất kỳ và loại nguồn dữ liệu (G17) |
| 11 | Hồ sơ pháp lý: mức rủi ro, căn cứ, giấy tờ, cảnh báo, quyết định chặn | Lĩnh vực | FR-84, FR-64 | ◐ Chỉ có ở cấp Lĩnh vực, trong khi khác biệt pháp lý nằm ở cấp Ngành hàng (khách sạn và tour). Thiếu dữ liệu khởi tạo cho các nhóm "Cho phép kèm kiểm tra" (G11) |

### B2. Vòng đời đơn: mốc ngày, tiền tệ gốc, điều chỉnh âm sau duyệt

- **Mốc ngày: ✔ đủ.** Thuật ngữ "Mẫu vòng đời đơn" có đủ năm mốc của K4: ngày đặt, ngày bắt đầu dùng dịch vụ, ngày kết thúc dùng dịch vụ, ngày duyệt, ngày kênh trả tiền. FR-21 và addendum §I cũng có. Còn thiếu cơ chế ghi đè theo Chương trình (G3).
- **Tiền tệ gốc (USD): ◐ có trường, thiếu quy tắc.** FR-21 lưu tiền tệ gốc kèm quy đổi VND, FR-86 chuẩn hóa tiền tệ, FR-7 quy đổi theo tỉ giá cấu hình. PRD chưa quy định ba việc: tỉ giá chốt ở mốc nào khi sinh Bút toán, chênh lệch tỉ giá xử lý ra sao, và FR-23 đối soát theo tiền tệ nào (G7).
- **Điều chỉnh âm sau khi duyệt: ◐.** FR-22 cho phép nhận điều chỉnh âm sau Đã duyệt, nhưng FR-26 chỉ mô tả thu hồi toàn phần. Điều chỉnh một phần chưa có cách tính (G8).

### B3. Cảnh báo cho Thành viên ở du lịch (K6): ◐ có, chưa đủ chặt

FR-82 có đủ ba cảnh báo của K6: đặt và trả bằng tên của chính mình, hoàn tất trên cùng thiết bị, duyệt sau ngày trả phòng. Cảnh báo hiện ở Cửa hàng hoàn tiền và "ngay trước khi đi tới Nhà bán". Còn ba chỗ hở:
- PRD chưa buộc cảnh báo hiện trên mọi đường đi tới Nhà bán. Trong UJ-8, Thành viên mua thẳng từ bảng so sánh mà không thấy cảnh báo Reselling hay cảnh báo thiết bị.
- Nguồn cảnh báo chỉ gắn với giới hạn điều khoản (FR-85). Cảnh báo "cùng thiết bị" thực ra đến từ tracking, còn "duyệt sau ngày trả phòng" đến từ vòng đời đơn.
- Thiếu cảnh báo "không đặt qua đại lý hoặc bên thứ ba" của Trip.com [30].

Chi tiết ở G12.

### B4. Danh sách ngành chặn ở FR-64 so với K7: ✔ khớp về nội dung, ◐ thiếu phân loại

| K7 | FR-64 | Kết luận |
|---|---|---|
| ngân hàng và thẻ | ngân hàng và thẻ | ✔ (research: suy luận, không có nguồn trực tiếp) |
| P2P | P2P và cho vay | ✔ |
| bảo hiểm | bảo hiểm | ✔ |
| crypto | crypto | ✔ |
| bất động sản | bất động sản | ✔ |
| y dược và thực phẩm chức năng | thuốc, thiết bị và dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ em | ✔ (khớp chi tiết dòng D5) |
| thuốc lá điện tử | thuốc lá điện tử | ✔ |
| tour trọn gói | tour trọn gói (chờ luật sư) | ✔ |
| rượu từ 15°, cờ bạc, chứng khoán (*niềm tin chưa kiểm chứng*) | có cả ba | ✔ về nội dung; ✖ không ghi là chưa kiểm chứng (G13) |
| mỹ phẩm, thực phẩm thường: cho phép kèm kiểm tra | có | ✔ |

PRD không bỏ sót mục nào của K7. Có ba chỗ chưa khớp hoàn toàn:
- FR-64 không phân biệt "Chặn" hẳn (thuốc lá điện tử bị cấm kinh doanh) với "Chặn cho tới khi rà soát" (G13).
- Thiếu dữ liệu khởi tạo "Cho phép kèm kiểm tra" cho các nhóm còn lại của NĐ 342 và cho game (G11).
- Danh sách chặn hiện chỉ có hiệu lực ở bề mặt hiển thị (G2).

---

## C. Danh sách lỗ hổng

### G1. Agoda yêu cầu xếp hạng ngang đối thủ tốt nhất: PRD trích sai và chưa có chỗ khai báo

- **Trích dẫn research:**
  - D4: *"Thỏa thuận Agoda **chỉ cho so sánh giá qua API**, cấm cào, và yêu cầu xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất [18]."*
  - Sản phẩm 5, dòng giới hạn điều khoản: *"so sánh giá chỉ qua API … Giới hạn điều khoản + cảnh báo cho Thành viên | Chương trình"*.
- **PRD đang có:**
  - Q20 viết *"chỉ được so sánh giá qua API và phải giữ nguyên thứ hạng [D-18][D-19]"*. Đây là cách diễn đạt sai nghĩa.
  - FR-85 chỉ có giới hạn "so sánh giá chỉ qua API", không có ràng buộc về thứ hạng hay vị trí hiển thị.
  - FR-17 sắp mặc định theo Giá sau hoàn tăng dần. FR-18 gắn nhãn "Giá thấp nhất" cho một dòng. FR-10 gợi ý Nhà bán khác rẻ hơn.

  Nếu Agoda vào bảng so sánh, cách sắp này có thể đặt Agoda dưới một đối thủ, tức là vi phạm điều khoản Agoda.
- **Mức độ:** Cao. Trích dẫn sai nghĩa, ràng buộc không khai báo được, và xung đột trực tiếp với hành vi lõi của Trụ cột 3.
- **Đề xuất:**
  1. Sửa Q20 theo đúng nguồn.
  2. Thêm vào "Giới hạn điều khoản khác" của FR-85 một loại giới hạn chung, ví dụ "ràng buộc xếp hạng / vị trí hiển thị trong so sánh giá", kèm tham số.
  3. Thêm hệ quả cho FR-17, FR-18 và FR-10: Chương trình có ràng buộc xếp hạng thì hoặc không vào bảng so sánh, hoặc bảng sắp theo luật đã khai báo. Hệ quả cũng phải chốt cách gắn nhãn "Giá thấp nhất" cho phù hợp.
  4. Ghi rằng tài liệu [18] là bản v.2023, đã lỗi thời theo bản đồ staleness.

### G2. Chặn ngành mới chỉ áp ở hiển thị, chưa áp ở hoàn tiền với Nhà bán bán nhiều ngành

- **Trích dẫn research:**
  - D5: *"Du lịch – tour trọn gói … Chặn cho tới khi có ý kiến luật sư [49]"*; *"Thuốc, thiết bị y tế, dịch vụ y tế, thực phẩm chức năng … Chặn cho tới khi rà soát [40][41]"*.
  - Sản phẩm 1, dòng "Du lịch – tour": *"Klook … Chặn cho tới khi có ý kiến luật sư"*.
  - M2: *"bảng tỉ lệ theo ngành hoặc SKU, **danh sách loại trừ**"*.
  - Hệ quả D5 × D3 là *suy luận* của báo cáo: Traveloka, Trip.com và Klook đều bán cả khách sạn lẫn tour trong một Chương trình.
- **PRD đang có:**
  - FR-64: *"Lĩnh vực hoặc Ngành hàng bị chặn không bật được Nhà bán hay Chương trình nào, và Sản phẩm thuộc đó không hiện ở bất kỳ bề mặt nào."*
  - FR-82 cho phép link trang chủ của Nhà bán.
  - Không có quy tắc nào loại Đơn ghi nhận thuộc Ngành hàng bị chặn khỏi Bút toán Hoàn tiền đơn. Ví dụ: Thành viên vào Trip.com từ Cửa hàng hoàn tiền rồi đặt tour trọn gói, hoặc mua thực phẩm chức năng trên Shopee qua link trang chủ.
  - Câu "không bật được Nhà bán" còn mơ hồ: Shopee có ngành thực phẩm chức năng, vậy có bật được Shopee không?
- **Mức độ:** Cao. Rủi ro pháp lý mà research yêu cầu chặn ("đại lý lữ hành", quảng cáo sản phẩm y tế) vẫn phát sinh qua đường hoàn tiền. *(Chi tiết cơ chế là suy luận từ research.)*
- **Đề xuất:**
  1. Viết lại FR-64 theo ba tầng:
     - Lĩnh vực bị chặn thì không bật Nhà bán nào.
     - Ngành hàng bị chặn trong Nhà bán đa ngành thì Nhà bán vẫn bật được, nhưng Ngành hàng đó bị loại khỏi hiển thị *và* khỏi hoàn tiền.
     - Mọi Chương trình của Nhà bán đa ngành có danh sách loại trừ M2 sinh tự động từ danh sách chặn.
  2. Thêm vào FR-21 và FR-24 hai hệ quả:
     - Đơn ghi nhận được ánh xạ về Ngành hàng.
     - Đơn thuộc Ngành hàng bị chặn không sinh Bút toán Hoàn tiền đơn và được đưa vào danh sách để Kế toán xem.
  3. Cửa hàng hoàn tiền ghi rõ Ngành hàng không được hoàn.

### G3. Mẫu vòng đời đơn chưa ghi đè được ở cấp Chương trình

- **Trích dẫn research:**
  - Sản phẩm 5: *"Mẫu vòng đời đơn … | **Lĩnh vực (mặc định), Chương trình (ghi đè)** | [18][30][35][36]"*.
  - D2:
    - Agoda: *"giao dịch Agency … +60 ngày"*.
    - Trip.com: *"Khoảng 120 ngày sau chuyến đi"*.
    - ELSA và Gitiho: *"Tạm giữ 45 / 30 ngày"*.
- **PRD đang có:**
  - FR-84 đặt Mẫu vòng đời đơn trong Hồ sơ Lĩnh vực.
  - FR-21 ghi *"các mốc ngày theo Mẫu vòng đời đơn **của Lĩnh vực**"*.
  - FR-85 có "thời gian duyệt dự kiến" và "mốc ngày" trong bảng ánh xạ trạng thái, nhưng không nói rõ được ghi đè mốc tính thời gian duyệt, số ngày tạm giữ hay việc cho điều chỉnh sau duyệt.
  - Nhà bán thuộc nhiều Lĩnh vực (FR-80) thì chưa rõ dùng mẫu của Lĩnh vực nào.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm vào FR-85 trường "Mẫu vòng đời đơn (ghi đè)". Các trường được ghi đè gồm: mốc tính thời gian duyệt, số ngày tạm giữ, thời gian duyệt theo loại giao dịch (ví dụ Agency +60 ngày), có cho điều chỉnh sau duyệt không.
  - Sửa FR-21 thành "theo Mẫu vòng đời đơn của Chương trình, mặc định lấy từ Lĩnh vực của Ngành hàng của Đơn ghi nhận".

### G4. Hành động chuyển đổi chưa khai báo ở cấp Chương trình

- **Trích dẫn research:**
  - Sản phẩm 5: *"Sự kiện được trả tiền khác nhau (đơn hàng, đặt chỗ, đăng ký, eKYC, cài app) | Hành động chuyển đổi | **Lĩnh vực, Chương trình**"*.
  - M9: *"tên sự kiện, MMP, chính sách cài lại"*.
  - D2, Traveloka: *"Đặt chỗ hoàn tất, không bị hủy"*.
- **PRD đang có:**
  - FR-84 khai báo Hành động chuyển đổi ở cấp Lĩnh vực.
  - FR-82 hiện "Hành động chuyển đổi được tính" trên Cửa hàng hoàn tiền, nhưng FR-85 không có trường nào cung cấp dữ liệu này.
  - Thuật ngữ "Mô hình hoa hồng" nói quy tắc khác nhau theo Hành động chuyển đổi, nhưng chưa ràng buộc rằng Chương trình chỉ trả cho một tập con các hành động.
- **Mức độ:** Trung bình.
- **Đề xuất:** Thêm vào FR-85 trường "Hành động chuyển đổi được trả". Đây là tập con của Lĩnh vực, mỗi hành động kèm tên sự kiện phía kênh hoặc MMP. Thêm hệ quả: Đơn ghi nhận có hành động ngoài tập này thì vào danh sách "Đơn chưa quy được".

### G5. Thư viện mẫu hoa hồng có tên mẫu nhưng thiếu tham số; "Giá trị thuần" chỉ định nghĩa cho TMĐT

- **Trích dẫn research (bảng M, cột "Trường dữ liệu cần có"):**

  | Mẫu | Trường cần có |
  |---|---|
  | M1 | *"tỉ lệ, **cơ sở tính (đã trừ thuế/phí?)**, tiền tệ"* |
  | M2 | *"danh sách loại trừ"* |
  | M4 | *"ngưỡng, kỳ tính, **có áp ngược cho cả kỳ không**"* |
  | M5 | *"cờ thuê bao, kỳ được tính"* |
  | M6 | *"cờ khách mới, do advertiser xác định"* |
  | M9 | *"tên sự kiện, MMP, chính sách cài lại"* |
  | M10 | *"số ngày tạm giữ, cửa sổ hoàn tiền, có cho đảo ngược sau duyệt không"* |
  | M11 | *"ngày dịch vụ, cách xác nhận"* |
  | M12 | *"tối thiểu, phí, ngày trả"* |

  D2, Agoda: *"% trên giá trị đặt phòng trừ thuế"*.
- **PRD đang có:**
  - FR-87 chỉ liệt kê tên M1–M13.
  - Thuật ngữ "Giá trị thuần" là *"sau voucher, không gồm phí ship"*. Định nghĩa này chỉ đúng với TMĐT nhưng đang được dùng chung cho mọi Lĩnh vực.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm vào FR-87 bảng tham số bắt buộc của từng mẫu, theo đúng cột research.
  - Định nghĩa lại "Giá trị thuần" là "cơ sở tính Hoa hồng do Chương trình khai báo (M1)". Ví dụ TMĐT và ví dụ khách sạn (trừ thuế) chỉ là hai trường hợp.
  - FR-7 ghi chú rằng ước tính theo cơ sở tính của Chương trình.

### G6. FR-7 và FR-69 vẫn gắn tỉ lệ và Trần hoa hồng ở cấp Nhà bán, ngược với K1

- **Trích dẫn research:**
  - K1: *"Năng lực, quyền cashback, quy tắc hoa hồng và chu kỳ thanh toán gắn với **Chương trình** … PRD: Thuật ngữ, FR-80, FR-81"*.
  - K3 ghi đích là *"PRD: FR-7, FR-24, FR-69"*.
- **PRD đang có:**
  - FR-7: *"tỉ lệ riêng của Sản phẩm, rồi tỉ lệ ngành, rồi **tỉ lệ mặc định của Nhà bán**"*.
  - FR-69: *"lưu tỉ lệ Hoa hồng theo **Nhà bán**, ngành và Sản phẩm, cùng Trần hoa hồng của từng **Nhà bán**"*.
  - FR-25 ghi Điều kiện khả dụng "cấu hình cho kênh affiliate", trong khi FR-85 đặt nó ở cấp Chương trình.
  - FR-85 và FR-87 thì đã gắn đúng vào Chương trình. Hai nhóm FR đang mâu thuẫn nhau.
- **Mức độ:** Trung bình. Hai nguồn sự thật cho cùng một con số dễ làm FR-7 và FR-24 tính lệch nhau.
- **Đề xuất:**
  - Sửa FR-7, FR-69 và FR-25 để lấy tỉ lệ, Trần hoa hồng và Điều kiện khả dụng từ quy tắc của Chương trình (FR-85, FR-87).
  - FR-69 trở thành nơi lưu giá trị tham số của các quy tắc, kèm nguồn và thời điểm.

### G7. Tiền tệ gốc có trường nhưng thiếu quy tắc tỉ giá

- **Trích dẫn research:**
  - K4: *"hỗ trợ tiền tệ gốc (USD) và quy đổi"*.
  - D2, Agoda: *"trả bằng USD … Cuối tháng sau tháng trả phòng … tối thiểu US$200"*.
  - Sản phẩm 4: *"tiền về bằng USD [18]"* là một điểm phải lưu ý.
  - M12: *"tối thiểu, phí, ngày trả"*.
- **PRD đang có:**
  - FR-21: Hoa hồng thực tế lưu tiền tệ gốc kèm quy đổi VND.
  - FR-7: quy đổi theo "tỉ giá cấu hình".
  - FR-24: Bút toán = Hoa hồng thực tế × Tỉ lệ chia, nhưng chưa nói dùng tỉ giá nào và chốt ở mốc nào (đặt, duyệt hay kênh trả).
  - Chưa quy định ai chịu chênh lệch tỉ giá giữa lúc duyệt và lúc nhận tiền, có thể cách nhau vài tháng.
  - FR-23 đối chiếu "số tiền kênh thực trả" mà không nói theo tiền tệ nào.
  - FR-85 có ngưỡng thanh toán nhưng không có phí. FR-25 ở lựa chọn "đã nhận tiền" chưa tính tới việc chưa đạt ngưỡng US$200 thì kênh chưa trả.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm vào FR-24 quy tắc chốt tỉ giá, cấu hình theo Chương trình, ví dụ "tỉ giá tại ngày duyệt", và lưu tỉ giá đã dùng.
  - Thêm vào FR-23 việc đối soát theo tiền tệ gốc và hiện chênh lệch quy đổi.
  - Thêm "phí thanh toán của kênh" vào FR-85.
  - Thêm vào FR-27 một ghi chú về thời gian dự kiến khi Chương trình có ngưỡng thanh toán.

### G8. Điều chỉnh âm sau khi duyệt chỉ có dạng thu hồi toàn phần

- **Trích dẫn research:**
  - K4: *"cho phép điều chỉnh âm sau khi duyệt"*.
  - Tóm tắt điều hành: *"cho phép điều chỉnh âm sau khi đã duyệt [18]"*.
  - M10: *"có cho đảo ngược sau duyệt không"*.
  - Hostinger: *"hoàn tiền trong 30 ngày thì mất hoa hồng"*.
- **PRD đang có:**
  - FR-22: *"Đơn đã Đã duyệt vẫn nhận được điều chỉnh âm từ kênh affiliate (FR-26)"*.
  - FR-26 chỉ mô tả *"thu hồi Hoa hồng … Bút toán Điều chỉnh âm bằng phần đã chia của đơn đó"*, tức là thu hồi toàn bộ.
  - Chưa có cách tính khi Hoa hồng thực tế chỉ giảm một phần sau duyệt, ví dụ hủy một phần đêm phòng hay điều chỉnh bậc.
  - Trạng thái đơn chỉ có "Bị thu hồi".
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Mở rộng FR-26: Điều chỉnh âm = (Hoa hồng thực tế cũ − mới) × Tỉ lệ chia của phiên bản Chính sách đã áp.
  - Tách hai trường hợp thu hồi toàn phần và điều chỉnh một phần. Mỗi lần điều chỉnh là một Bút toán riêng, kèm giá trị trước và sau.
  - Điều chỉnh tăng sau duyệt (ví dụ áp ngược bậc M4) cũng cần một quy tắc.

### G9. PRD cho mở Chương trình chưa có quyền cashback dưới dạng "không hoàn tiền", trong khi research yêu cầu bước 3 phải đạt

- **Trích dẫn research:**
  - Sản phẩm 3, bước 11: *"Chỉ bật Nhà bán khi các bước **1, 3 và 9** đều đạt."*
  - Bước 3: *"Trạng thái là 'chưa rõ' hoặc 'cấm' thì không bật hoàn tiền."*
  - D3: Involve Asia *"phương thức nào không được đánh dấu là không được dùng [6]"*; Admitad *"Hành động đến từ nguồn bị cấm sẽ bị từ chối [9][10]"*.
- **PRD đang có:**
  - FR-88: chỉ bắt buộc mục 1 và mục 9. *"Mục 3 chưa có kết quả Cho phép thì Chương trình chỉ mở được ở dạng không hoàn tiền."*
  - FR-85 `[ASSUMPTION]`: Chương trình chưa *Cho phép* vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường.

  Vấn đề: nguồn traffic là chính website hoàn tiền. Mạng affiliate có thể phân loại nó là "Cashback & Loyalty" bất kể đơn đó có được chia tiền hay không. Nếu offer không đánh dấu phương thức này, hành động có thể bị từ chối. *(Đây là suy luận từ [6][9][10].)*
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Giữ giả định nếu chủ dự án muốn, nhưng thêm điều kiện: dạng "không hoàn tiền" chỉ áp cho Chương trình có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, content, so sánh giá) được phép, *và* Quyền hoàn tiền không phải *Cấm*.
  - Ghi rõ đây là điểm PRD lệch khỏi bước 11 của research, và thêm vào §14.

### G10. Điều khoản về dữ liệu (cấm cào, cấm bản sao tĩnh) chưa ràng buộc chỉ mục tự lưu và Lịch sử giá

- **Trích dẫn research:**
  - D4: *"cấm cào"*.
  - Hệ quả D4: *"lịch sử giá cần kiểm tra với điều khoản API, vốn **cấm bản sao tĩnh nội dung Agoda**"*.
  - K5: *"Năng lực 'so sánh giá' phải có cờ 'được phép theo điều khoản' và **nguồn dữ liệu (API / feed / không có)**"*.
- **PRD đang có:**
  - FR-81 điều kiện 2 chỉ lấy so sánh giá làm ví dụ.
  - FR-16: với Nhà bán không tìm được theo từ khóa, hệ thống *"tìm trên chỉ mục do hệ thống tự lưu"*.
  - FR-41 ghi Lịch sử giá theo bộ tham số.

  Cả hai việc (chỉ mục tự lưu và Lịch sử giá) đều là bản sao tĩnh, nhưng PRD chưa buộc kiểm điều khoản trước khi làm.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Thêm vào FR-85 hai loại giới hạn: "cấm lưu hoặc sao chép nội dung và giá" và "cấm cào".
  - Thêm vào FR-81 hệ quả: năng lực Lịch sử giá, Cảnh báo giá và chỉ mục tìm kiếm tự lưu chỉ bật khi điều khoản không cấm lưu.
  - Ghi loại nguồn dữ liệu (API, feed, không có) cho từng năng lực.

### G11. Dữ liệu khởi tạo pháp lý thiếu các nhóm "Cho phép kèm kiểm tra"; Hồ sơ pháp lý chỉ có ở cấp Lĩnh vực

- **Trích dẫn research:**
  - D5, NĐ 342/2025 liệt kê 11 nhóm sản phẩm đặc biệt, gồm cả *"hóa chất, chế phẩm diệt côn trùng/diệt khuẩn"*, *"thuốc BVTV, thuốc thú y, thức ăn chăn nuôi …"*, *"phân bón"*, *"giống cây trồng"*, *"đồ uống có cồn (rượu dưới 15°, bia…)"*. Điều 20 yêu cầu giấy tờ chứng nhận cho sản phẩm đặc biệt.
  - Các dòng "Cho phép kèm kiểm tra" trong bảng D5:

    | Ngành | Ràng buộc kèm theo |
    |---|---|
    | Game online | *"Phải hiển thị phân loại độ tuổi trong quảng cáo … (chỉ game có phép) [47]"* |
    | Viễn thông, SIM | *"(chỉ kênh chính thức của nhà mạng)"* |
    | Vé máy bay | *"Cho phép, kèm kiểm tra [50]"* |
    | Giáo dục | *"Cho phép, kèm kiểm tra [41][52]"* |
- **PRD đang có:**
  - Dữ liệu khởi tạo ở FR-64 chỉ có danh sách chặn, cộng "mỹ phẩm và thực phẩm thường".
  - Các nhóm NĐ 342 còn lại, game, viễn thông, vé máy bay và giáo dục không có dữ liệu khởi tạo, cũng không có cảnh báo hay giấy tờ bắt buộc.
  - FR-84 đặt Hồ sơ pháp lý ở cấp Lĩnh vực, trong khi trong cùng Du lịch thì khách sạn là "Cho phép kèm kiểm tra" còn tour là "Chặn". Trong TMĐT, bia và phân bón cần giấy tờ còn quần áo thì không.
  - Phân loại độ tuổi của game là một yêu cầu hiển thị, nhưng chưa có trường nào chứa.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Cho phép Hồ sơ pháp lý, hoặc ít nhất là quyết định, giấy tờ, cảnh báo và nhãn bổ sung, khai báo ở cấp Ngành hàng và ghi đè cấp Lĩnh vực.
  - Bổ sung dữ liệu khởi tạo theo bảng D5: các nhóm NĐ 342 còn lại, game, viễn thông, vé máy bay và giáo dục ở mức "Cho phép kèm kiểm tra", kèm giấy tờ hoặc nhãn tương ứng.
  - Thêm "nhãn hoặc thông tin bắt buộc trên quảng cáo" vào Hồ sơ pháp lý, ví dụ phân loại độ tuổi của game.

### G12. Cảnh báo du lịch (K6) chưa buộc hiện trên mọi đường đi tới Nhà bán; nguồn cảnh báo bị giới hạn

- **Trích dẫn research:**
  - K6: *"Cảnh báo cho Thành viên ở du lịch: đặt và trả bằng tên của chính mình (Agoda Reselling, **suy luận từ điều 4.1.7**), hoàn tất trên cùng thiết bị, thời gian duyệt sau khi dùng dịch vụ. | PRD: UX, FR-82"*.
  - D3, Trip.com: *"điều khoản ShopBack cấm đặt chỗ qua đại lý hoặc bên thứ ba [30]"*.
- **PRD đang có:**
  - FR-82 có đủ ba cảnh báo, hiện trên Cửa hàng hoàn tiền và "ngay trước khi đi tới Nhà bán".
  - FR-8, FR-17 và FR-12 không có hệ quả nào về cảnh báo.
  - UJ-8: Bảo mua thẳng từ bảng so sánh và chỉ thấy "Hoàn tiền được duyệt sau ngày trả phòng".
  - FR-82 ghi cảnh báo gắn với "giới hạn điều khoản của Chương trình (FR-85)". Nhưng "cùng thiết bị" là đặc điểm tracking ([23] là Booking.com), còn "duyệt sau trả phòng" là thuộc tính của Mẫu vòng đời đơn.
  - Thiếu cảnh báo Trip.com không đặt qua đại lý.
  - PRD viết Reselling như quy tắc đã xác nhận, trong khi research ghi đây là suy luận.
- **Mức độ:** Trung bình.
- **Đề xuất:**
  - Chuyển hệ quả cảnh báo sang FR-8 để áp cho mọi lần sinh Link hoàn tiền, từ mọi bề mặt.
  - Cho phép gắn cảnh báo từ ba nguồn: giới hạn điều khoản (FR-85), Mẫu vòng đời đơn (FR-84) và đặc điểm tracking của Chương trình.
  - Thêm ví dụ Trip.com.
  - Sửa câu Reselling thành "theo cách đọc điều 4.1.7 (suy luận)".
  - Cập nhật UJ-8.

### G13. FR-64 không ghi độ tin cậy từng mục và không phân biệt "Chặn" với "Chặn cho tới khi rà soát"

- **Trích dẫn research:**
  - K7: *"thêm rượu từ 15°, cờ bạc, chứng khoán (**niềm tin chưa kiểm chứng**)"*.
  - D5:
    - Ngân hàng: *"(suy luận; không có nguồn trực tiếp trong lượt này)"*.
    - Thuốc lá điện tử: *"Bị cấm kinh doanh | **Chặn**"*.
    - Phần lớn các ngành còn lại: *"Chặn cho tới khi rà soát"*.
    - Tour: *"Chặn cho tới khi có ý kiến luật sư"*.
- **PRD đang có:**
  - FR-64 gộp tất cả dưới một cụm trích dẫn và một trạng thái "bị chặn".
  - FR-84 có ba quyết định: Chặn / Cho phép kèm kiểm tra / Cho phép. Không có "Chặn cho tới khi rà soát".
- **Mức độ:** Thấp. Việc gỡ chặn đã cần Owner duyệt kèm căn cứ pháp lý.
- **Đề xuất:**
  - Mỗi mục trong danh sách khởi tạo ghi căn cứ và độ tin cậy, đánh dấu rõ các mục chưa kiểm chứng.
  - Thêm quyết định "Chặn cho tới khi rà soát" kèm điều kiện gỡ, ví dụ "ý kiến luật sư", để tách khỏi "Chặn" hẳn (cấm kinh doanh).

### G14. Quyền hoàn tiền chưa theo dõi được trạng thái "đã gửi yêu cầu duyệt"

- **Trích dẫn research:**
  - Sản phẩm 3, bước 3: *"Nếu chưa rõ thì gửi yêu cầu duyệt."*
  - Admitad: *"'Allowed' hoặc 'Needs approval' [9]"*.
  - D3, Agoda: *"Đây là cách đọc một văn bản cũ, không phải sự cho phép"*.
- **PRD đang có:** FR-85 có ba trạng thái kèm bằng chứng, ngày kiểm tra và người kiểm tra. Chưa có chỗ ghi yêu cầu xác nhận đã gửi cho kênh: gửi ngày nào, cho ai, đang chờ hay đã trả lời.
- **Mức độ:** Thấp.
- **Đề xuất:** Thêm vào FR-85 lịch sử yêu cầu xác nhận. Đây là trường phụ, không thêm trạng thái thứ tư. Thêm nhắc việc khi yêu cầu quá hạn chưa có trả lời.

### G15. Một số câu hỏi mở của research chưa có trong §13

- **Trích dẫn research (Câu hỏi còn mở và D3):**
  - *"Agoda có bản thỏa thuận mới hơn v.2023 không? Có kênh riêng cho đối tác cashback và loyalty không (gợi ý: Rocket Travel by Agoda)?"*
  - *"Nếu số dư của Thành viên được giữ dưới dạng ví trong app, có thể bị coi là e-money (suy luận). Cần Agoda xác nhận bằng văn bản."* Điều 6.1(iv) về giấy phép.
  - *"Mức hoa hồng và quyền cashback của các nền tảng e-learning Việt Nam (Unica, Gitiho, ELSA, Hocmai, Prep) trên AccessTrade."*
  - *"Quy định hiện hành về niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo thay thế năm 2026)."*
- **PRD đang có:**
  - Q18 chỉ nêu chung các điều khoản phải đăng nhập mới đọc được.
  - Q22 nói về tour.
  - Chưa có câu hỏi riêng về Agoda (bản mới, kênh Rocket Travel, Sổ hoàn tiền có bị coi là e-money theo 6.1(ii)(i), giấy phép theo 6.1(iv)), về e-learning Việt Nam, về niêm yết giá vé máy bay và về quảng cáo giáo dục.
- **Mức độ:** Thấp.
- **Đề xuất:** Bổ sung các câu này vào Q18, hoặc tách thành câu riêng. Riêng câu e-money nên kèm mô tả Sổ hoàn tiền và cách chi bằng chuyển khoản để gửi Agoda.

### G16. Bảng so sánh ứng viên ở FR-88 coi T1 là một tiêu chí, trong khi research coi T1 là cổng

- **Trích dẫn research:**
  - Sản phẩm 4, T1: *"Không qua thì dừng, không chấm tiếp."*
  - T5: *"Thời gian duyệt …, **tạm giữ**, tiền tệ, **ngưỡng thanh toán**."*
  - T6: *"Đối thủ đã có ngành này chưa; **mức hoàn hiển thị có hấp dẫn không**."*
- **PRD đang có:** Bảng ở FR-88 liệt kê sáu tiêu chí ngang hàng. T5 chỉ ghi "thời gian duyệt và tiền tệ", T6 chỉ ghi "đối thủ đã có chưa".
- **Mức độ:** Thấp.
- **Đề xuất:** Ghi T1 là cổng: ứng viên không qua T1 không được chấm tiếp. Bổ sung đủ các thành phần của T5 và T6.

### G17. Danh sách năng lực thiếu "deeplink tới trang bất kỳ" và loại nguồn dữ liệu

- **Trích dẫn research:**
  - D4: *"ELSA và Gitiho trên Indoleads không có feed và **không cho deeplink**"*.
  - Sản phẩm 2: cột "Deeplink app" và cột "Năng lực khả dụng" (ELSA và Gitiho chỉ có "Cửa hàng hoàn tiền").
- **PRD đang có:**
  - FR-82: nút đi tới dẫn tới *"trang chủ hoặc **trang người dùng chọn**"*.
  - FR-81 có "mở app" nhưng không có năng lực "deeplink tới trang bất kỳ".
  - FR-85 có "deeplink" trong giới hạn điều khoản, nhưng chưa nối sang FR-82 và FR-5.
- **Mức độ:** Thấp.
- **Đề xuất:** Thêm năng lực "deeplink tới trang cụ thể" vào FR-81. Thêm hệ quả cho FR-82 và FR-5: Chương trình không có năng lực này chỉ dẫn được về trang chủ.

### G18. Các trích dẫn `[D-n]` phần lớn trỏ vào claim đã lỗi thời nhưng PRD không đánh dấu tại chỗ

- **Trích dẫn research (Bản đồ lỗi thời):** Các nguồn [18], [19], [40], [43], [44], [47], [49] đều ở trạng thái **lỗi thời**. *"Agoda Lite API … Tài liệu năm 2018, chưa rõ còn hiệu lực."*
- **PRD đang có:** R-12 nêu tỉ lệ chung 13/30. Nhưng FR-64, Q20, Q22 và §7 dẫn các nguồn này như căn cứ hiện hành.
- **Mức độ:** Thấp.
- **Đề xuất:** Gắn nhãn "(nguồn cần kiểm lại)" cạnh các `[D-n]` lỗi thời ở FR-64, Q20, Q22 và §7. Bắt buộc refresh nhóm pháp lý trước khi gỡ hay xác nhận một mục chặn.

### G19. M12 và M13 nằm trong Thư viện mẫu hoa hồng, trùng với các trường của FR-85

- **Trích dẫn research:**
  - M12: *"Ngưỡng và chu kỳ thanh toán phía kênh"*.
  - M13: *"Giới hạn nguồn traffic … cho phép, cấm, chưa rõ"*.
  - Sản phẩm 5 tách hai mục này thành các trường riêng của Chương trình: "Tiền tệ kênh, ngưỡng, chu kỳ (M12)" và "Giới hạn điều khoản".
- **PRD đang có:**
  - FR-87 liệt kê M12 và M13 là mẫu hoa hồng, với hệ quả "quy tắc cụ thể hơn thắng" và có phiên bản.
  - FR-85 cũng có "ngưỡng và chu kỳ thanh toán" và "giới hạn điều khoản".

  Cùng một dữ liệu đang được khai báo ở hai nơi.
- **Mức độ:** Thấp.
- **Đề xuất:** Ghi rõ M12 và M13 *là* các trường của FR-85 (cùng một nguồn dữ liệu), không phải quy tắc tính tiền. Như vậy FR-87 chỉ chứa các mẫu tham gia tính Hoa hồng.

### G20. UJ-8 mô tả một kịch bản mà research chưa cho thấy là làm được

- **Trích dẫn research:**
  - D4: *"Traveloka, Booking.com, Klook, Trip.com: chỉ chắc chắn làm được dán link"*. Chỉ Agoda có API giá theo ngày.
  - Agoda chỉ mở *"sau khi có xác nhận cashback bằng văn bản"*.
- **PRD đang có:** UJ-8 cho bảng so sánh hiện *"cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn"*. Hành trình này đã được gắn `[ASSUMPTION]`.
- **Mức độ:** Thấp.
- **Đề xuất:** Thêm ghi chú: kịch bản phụ thuộc Q20 (nguồn giá thứ hai), Q18 (quyền cashback) và G1 (ràng buộc xếp hạng của Agoda).

### G21. §7 và FR-88 thu hẹp Điều 20 Luật Quảng cáo về sản phẩm đặc biệt

- **Trích dẫn research:** D5: *"Điều 20: quảng cáo hoạt động kinh doanh phải có **giấy đăng ký kinh doanh của Nhà bán**. Sản phẩm đặc biệt phải có giấy tờ chứng nhận [40]."*
- **PRD đang có:**
  - §7 chỉ nêu *"Điều 20 yêu cầu giấy tờ của Nhà bán với sản phẩm đặc biệt"*.
  - Mục 1 checklist FR-88 ghi "giấy tờ Nhà bán" nhưng không nói rõ là bắt buộc cho mọi Nhà bán.
  - FR-80 không có trường lưu giấy tờ.
- **Mức độ:** Thấp.
- **Đề xuất:** Thêm vào FR-80 trường "giấy tờ pháp lý của Nhà bán" (giấy đăng ký kinh doanh hoặc tương đương với Nhà bán nước ngoài, kèm ngày kiểm). Sửa câu Điều 20 ở §7 cho đủ hai vế.

---

## D. Những điểm PRD đã phản ánh đúng

- Ba điều chỉnh khung của research:
  - Thực thể Chương trình: Thuật ngữ, FR-85.
  - Quyền hoàn tiền ba trạng thái kèm bằng chứng, chỉ *Cho phép* mới bật hoàn tiền, mặc định *Chưa rõ*: FR-85, §7.
  - Đủ năm mốc ngày của vòng đời đơn: Thuật ngữ, FR-21, addendum §I.
- Ranh giới cấu hình và code (§5.16, addendum §I) khớp với "Hệ quả cho việc thêm ngành mới" ở Sản phẩm 5: chỉ viết code khi có API riêng, kiểu dữ liệu hoặc tham số mới, hoặc mẫu hoa hồng ngoài M1–M13.
- Checklist ở FR-88 khớp đủ 11 bước của Sản phẩm 3.
- Bảng tiêu chí ứng viên ở FR-88 phủ đủ T1–T6 (còn thiếu chi tiết, xem G16).
- Thứ tự mở là quyết định vận hành (Q19), đúng với K8 và với quyết định của chủ dự án.
- K9 (tour trọn gói và Điều 40) có ở Q22 và trong danh sách chặn FR-64.
- Giá phụ thuộc tham số: FR-83, FR-84, FR-41 và addendum §I (khóa giá gồm bộ tham số) khớp K5.
- Bộ kết nối Mạng affiliate là đòn bẩy cho nhiều ngành cùng lúc, và có Bộ kết nối chung (FR-86, addendum §I).
- R-12 phản ánh đúng tỉ lệ claim lỗi thời của research domain (13/30).
