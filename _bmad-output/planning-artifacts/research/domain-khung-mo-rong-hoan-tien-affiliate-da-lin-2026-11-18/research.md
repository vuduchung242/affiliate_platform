---
title: 'domain research: Khung mở rộng nền tảng hoàn tiền affiliate tại Việt Nam ra mọi lĩnh vực'
type: 'domain'
topic: 'Khung mở rộng nền tảng hoàn tiền affiliate tại Việt Nam ra mọi lĩnh vực có chương trình affiliate (ví dụ: Du lịch, E-learning)'
decision: 'Thiết kế khung Nhà bán / Lĩnh vực / Năng lực Nhà bán để thêm lĩnh vực mới chỉ bằng cấu hình + một bộ kết nối, và chọn thứ tự mở lĩnh vực'
source: 'native run'
status: complete
preset: 'standard'
validation: 'normal'
created: '2026-11-18'
updated: '2026-11-18'
claims_verified: 14
claims_unverified: 15
---

# Nghiên cứu domain: Khung mở rộng nền tảng hoàn tiền affiliate tại Việt Nam ra mọi lĩnh vực

**Quyết định mà nghiên cứu này phục vụ:** thiết kế khung Nhà bán / Lĩnh vực / Năng lực Nhà bán để thêm lĩnh vực mới chỉ bằng cấu hình và một bộ kết nối; đồng thời chọn thứ tự mở lĩnh vực. Du lịch và E-learning là hai ví dụ minh họa, không phải giới hạn phạm vi.

*Đây là nghiên cứu, không phải tư vấn pháp lý. Mọi kết luận đều dựa trên nguồn đọc được trong lượt chạy ngày 2026-11-18. Chỗ nào là suy luận đều được ghi rõ.*

## Tóm tắt điều hành

**Kết luận: khung Nhà bán / Lĩnh vực / Năng lực Nhà bán là hướng đúng, với điều kiện Lĩnh vực là dữ liệu khai báo chứ không phải danh sách viết cứng. Mọi khác biệt giữa các ngành mà lượt nghiên cứu này gặp đều quy được về một bộ trường khai báo cố định (Sản phẩm 5): lược đồ thuộc tính, tham số giá, Hành động chuyển đổi, mẫu hoa hồng, mốc ngày của vòng đời đơn, quyền cashback, giới hạn điều khoản, hồ sơ pháp lý và Bộ kết nối. Một ngành mới, kể cả ngành chưa có trong báo cáo này, được đưa lên bằng cách điền bộ trường đó và nối với hệ thống của Nhà bán. Khung cần ba điều chỉnh dưới đây.**

*Các ngành được nêu tên trong báo cáo (TMĐT, du lịch, e-learning, SaaS, app, tài chính…) là những trường hợp đã khảo sát để kiểm tra độ tổng quát của khung, không phải phạm vi của sản phẩm. Thứ tự mở ngành là quyết định vận hành, chấm theo cùng một bộ tiêu chí (Sản phẩm 4); thứ tự nêu trong báo cáo chỉ là kết quả chấm thử ở thời điểm 2026-11.*

**Ba điều chỉnh cho khung:**

1. **Cần thêm thực thể "Chương trình" (Nhà bán × kênh affiliate).** Cùng một Nhà bán thường đi qua nhiều kênh, và mỗi kênh có mức hoa hồng, cookie và chu kỳ thanh toán riêng:
   - Agoda có chương trình trực tiếp [18].
   - Traveloka chạy trên Partnerize [24].
   - Booking.com chuyển sang CJ [21].
   - Trip.com có trang trực tiếp [28], đồng thời có mặt trên Awin (trang Awin cần đăng nhập) và Admitad (nguồn thứ cấp).
   - Coursera, edX, Udemy chạy trên Impact [31][32][33].
   - ELSA và Gitiho có trên Indoleads [35][36].

   Vì vậy năng lực, quyền cashback và quy tắc hoa hồng phải gắn với Chương trình, không gắn với Nhà bán.
2. **Quyền làm cashback là thuộc tính của từng chương trình hoặc offer, không phải của cả mạng affiliate.**
   - Involve Asia tách "Cashback & Loyalty" thành một phương thức quảng bá riêng. Advertiser đánh dấu cho phép theo từng offer; phương thức nào không được đánh dấu là không được dùng [6].
   - Admitad để từng nguồn traffic ở trạng thái "Allowed" hoặc "Needs approval" [9].
   - Các offer khác nhau rất nhiều: có offer cho phép, có offer cấm [7][8].

   Khung cần một trạng thái ba giá trị (cho phép / cấm / chưa rõ). Nhà bán nào ở trạng thái "chưa rõ" thì không được bật hoàn tiền.
3. **Vòng đời hoa hồng phải có ngày sử dụng dịch vụ, không chỉ ngày đặt.**
   - Agoda chỉ trả hoa hồng khi khách *đã ở xong* ("Materialized Transaction"), và trả vào cuối tháng sau tháng trả phòng [18].
   - ShopBack xác nhận cashback Trip.com khoảng 120 ngày sau chuyến đi [30].
   - Ở e-learning, ELSA và Gitiho trên Indoleads tạm giữ lần lượt 45 và 30 ngày [35][36].

   Khung cần các trường `ngày đặt`, `ngày bắt đầu dịch vụ`, `ngày kết thúc dịch vụ`, `ngày duyệt`, và cho phép điều chỉnh âm sau khi đã duyệt [18].

**Chấm thử bộ tiêu chí mở (Sản phẩm 4) cho các ngành đã khảo sát** *(ảnh chụp 2026-11; kết quả đổi khi có điều khoản mới)*:
- **Du lịch** mở với Traveloka trước; Agoda chỉ mở sau khi có xác nhận cashback bằng văn bản:
  - Trang affiliate Traveloka, kể cả bản tiếng Việt, ghi chương trình dành cho người "managing a cashback platform" [24]. Đây mới là đối tượng được nêu tên, chưa phải văn bản cho phép có tính ràng buộc, nên vẫn phải xác nhận trong điều khoản.
  - Quyền cashback của Agoda là **chưa rõ**. Bản thỏa thuận v.2023 chỉ cấm thưởng "in the form of e-money or crypto-currency" và không có chữ "cashback" nào [18]. Đây là cách đọc một văn bản cũ, không phải sự cho phép, và vẫn cần xét thêm điều 4.1.7 (Reselling) và 6.1(iv) (giấy phép). Nếu số dư của Thành viên được giữ dưới dạng ví trong app, có thể bị coi là e-money *(suy luận)*. Cần Agoda xác nhận bằng văn bản.
  - Trên trang chủ/landing, goshopback.vn và MoMo chủ yếu hiển thị bán lẻ, du lịch (và giải trí/khảo sát); không thấy Nhà bán tài chính/bảo hiểm [12][15]. TichLuy có "100+ đối tác ở nhiều lĩnh vực khác", chưa kiểm tra [14]. *(quan sát; suy luận, trung bình)*
- **E-learning** có điều khoản công khai của các nền tảng quốc tế (Coursera 15–45%, edX 5–10%) [31][32], nhưng không chương trình nào nói rõ có cho phép cashback hay không. Với các nền tảng Việt Nam, chưa tìm thấy mức hoa hồng công khai (trang AccessTrade cần đăng nhập).
- **Các lĩnh vực bị chặn mặc định** đều có điều kiện cấp phép riêng:
  - bảo hiểm: *nếu* việc giới thiệu được coi là hoạt động đại lý (Điều 4 chưa đọc), hoạt động đại lý cần chứng chỉ và Bộ Tài chính quy định trần hoa hồng [45];
  - P2P: chỉ hợp pháp trong sandbox của NHNN [44];
  - crypto: chỉ bên được Bộ Tài chính cấp phép mới được quảng cáo [43];
  - y dược (thuốc, thiết bị y tế, dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ): chặn cho tới khi rà soát [40][41].

  Ngoại lệ: mỹ phẩm và thực phẩm thường *không* bị chặn; chúng được cho phép, kèm kiểm tra giấy tờ công bố [41].

**Lưu ý lớn nhất:**
- Phần lớn điều khoản của Klook, Trip.com, Booking.com (CJ), các chương trình trên Impact và các chiến dịch AccessTrade **không đọc được** (phải đăng nhập, trang render bằng JS, hoặc lỗi 503). Do đó, đa số ô trong bảng năng lực là "chưa rõ".
- **Luật Du lịch, Điều 40** định nghĩa "đại lý lữ hành" là bán chương trình du lịch để hưởng hoa hồng, và yêu cầu đăng ký kinh doanh cùng hợp đồng đại lý [49]. Việc quảng bá *tour trọn gói* bằng link cashback có thuộc định nghĩa này không vẫn **chưa có lời giải**.

## D1. Bản đồ lĩnh vực có chương trình affiliate tại Việt Nam

- **AccessTrade VN** tự giới thiệu làm việc với hơn 1.000 thương hiệu thuộc các nhóm mỹ phẩm, dược phẩm, thời trang, điện tử, giáo dục, du lịch, tài chính/ngân hàng và TMĐT. Mô hình trả tiền gồm CPS, CPL và CPQL [1].
- **Năm 2026, AccessTrade đẩy mạnh tài chính và bảo hiểm** (theo trích đoạn 2 webinar):
  - mô hình "Financial Publisher", mở rộng sang chứng khoán [2];
  - chiến dịch bảo hiểm MB Life dựa trên luồng eKYC [3].
- **Ngân hàng** từng trả số tiền cố định trên mỗi lượt eKYC, ví dụ 60.000–80.000đ [4]. *Đây là số liệu cũ, độ tin cậy thấp.*
- **Involve Asia** có offer cho Việt Nam ở mảng TMĐT và thời trang, ví dụ Adidas VN theo CPS [5]. Mảng du lịch của mạng này mang tính khu vực (AirAsia, Omio, Trip.com…; trích đoạn) [7].
- **E-learning** đi qua Impact (Coursera, edX, Udemy) [31][32][33] và Indoleads (ELSA, Gitiho, mở cho người dùng ở Việt Nam) [35][36]. Unica có hệ thống affiliate riêng kèm API (theo plugin bên thứ ba) [37].
- **SaaS/hosting:** Hostinger có chương trình affiliate bằng tiếng Việt [38].
- **App:** chiến dịch cài app trên AccessTrade có tích hợp MMP (Airbridge) [39]. Việc đối soát theo MMP khác (AppsFlyer/Adjust) chỉ dựa trên một trích đoạn của AccessTrade (độ tin cậy thấp).
- **Các lĩnh vực khác:**
  - viễn thông: chỉ có thông báo hợp tác AccessTrade × MobiFone 2024 (trích đoạn, chưa có điều khoản);
  - giao đồ ăn: chưa tìm;
  - bất động sản, ô tô: chưa thấy chương trình affiliate mở cho publisher Việt Nam.

## D2. Mô hình hoa hồng theo lĩnh vực

| Lĩnh vực | Ví dụ | Sự kiện được trả tiền | Cách tính | Thời gian duyệt / tạm giữ | Nguồn |
|---|---|---|---|---|---|
| TMĐT / bán lẻ | Sàn, D2C | Đơn hàng thành công | % theo CPS [1]; có trần mỗi đơn (theo research kỹ thuật ngày 2026-11-17) | 1–4 tháng (theo research kỹ thuật ngày 2026-11-17) | [1] (chỉ cho CPS) |
| Du lịch – khách sạn | Agoda | Lượt ở đã hoàn thành | % trên giá trị đặt phòng trừ thuế; bậc 4/4,5/5% theo số lượt trả phòng mỗi tháng; trả bằng USD | Cuối tháng sau tháng trả phòng; giao dịch Agency (khách trả trực tiếp cho cơ sở lưu trú) +60 ngày; tối thiểu US$200 | [18] |
| Du lịch – OTA | Traveloka | Đặt chỗ hoàn tất, không bị hủy | %, có loại trừ theo sản phẩm, không công bố mức (nguồn thứ cấp: 0,36–3,6%) | Trả hằng tháng | [24][25] |
| Du lịch – OTA | Trip.com | Đặt chỗ | "tới 7%" (khách sạn 2–7%, tour 3–7% theo bài marketing của Trip.com) | Khoảng 120 ngày sau chuyến đi (theo ShopBack) | [28][29][30] |
| E-learning | Coursera | Mua trong 30 ngày kể từ click | 15–45%; gói thuê bao chỉ tính tháng đầu | chưa rõ | [31] |
| E-learning | edX | Mua chứng chỉ hoặc khóa trả phí | 5% (site coupon) / 10% (site khác) | chưa rõ | [32] |
| E-learning | ELSA, Gitiho | Mua gói | CPS, không công bố mức | Tạm giữ 45 / 30 ngày | [35][36] |
| SaaS/hosting | Hostinger | Lần mua đầu của khách mới | % theo sản phẩm, bậc theo khối lượng | Chỉ trả khoản đã quá 45 ngày; hoàn tiền trong 30 ngày thì mất hoa hồng | [38] |
| Ngân hàng | VPBank, MB Bank | Đăng ký và eKYC thành công | Số tiền cố định | chưa rõ | [4] |
| App | Chiến dịch cài app | Cài đặt, đăng ký, mua trong app | chưa rõ | Qua MMP (tích hợp Airbridge) | [39] |

**Các mẫu mô hình hoa hồng mà khung phải hỗ trợ** *(suy luận tổng hợp từ bảng trên)*:

| Mẫu | Mô tả | Trường dữ liệu cần có | Ví dụ |
|---|---|---|---|
| M1 | % cố định | tỉ lệ, cơ sở tính (đã trừ thuế/phí?), tiền tệ | Udemy (trích đoạn; tỉ lệ tăng theo hiệu suất, nên là M1 + M4) [33]; Gitiho (không công bố mức, ví dụ yếu) [36] |
| M2 | % theo sản phẩm hoặc ngành | bảng tỉ lệ theo ngành hoặc SKU, danh sách loại trừ | Hostinger, edX, Coursera [38][32][31] |
| M3 | % theo loại publisher | tỉ lệ theo loại (coupon / nội dung / cashback) | edX 5% so với 10% [32] |
| M4 | Bậc theo khối lượng | ngưỡng, kỳ tính, có áp ngược cho cả kỳ không | Agoda, Coursera, Hostinger [18][31][38] |
| M5 | Chỉ tính lần trả đầu của thuê bao | cờ thuê bao, kỳ được tính | Coursera [31] |
| M6 | Chỉ khách mới | cờ khách mới, do advertiser xác định | Hostinger [38] |
| M7 | Số tiền cố định cho mỗi hành động được duyệt (CPA/CPL/CPR) | số tiền, loại hành động (đăng ký, eKYC, dùng thử) | ngân hàng [4] |
| M8 | Kết hợp nhiều quy tắc | nhiều quy tắc trên một Chương trình | (LinkedIn Learning, chưa xác minh) |
| M9 | Cài app / sự kiện trong app (MMP) | tên sự kiện, MMP, chính sách cài lại | [39] |
| M10 | Tạm giữ rồi mới duyệt | số ngày tạm giữ, cửa sổ hoàn tiền, có cho đảo ngược sau duyệt không | ELSA, Gitiho, Hostinger [35][36][38] |
| M11 | Duyệt sau ngày sử dụng dịch vụ | ngày dịch vụ, cách xác nhận | Agoda [18], Trip.com (theo ShopBack) [30] |
| M12 | Ngưỡng và chu kỳ thanh toán phía kênh | tối thiểu, phí, ngày trả | Agoda US$200 [18], Hostinger [38] |
| M13 | Giới hạn nguồn traffic | cashback / coupon / brand bidding / deeplink: cho phép, cấm, chưa rõ | [6][9][18] |

## D3. Điều khoản cashback theo mạng và theo chương trình

- **Mẫu chung là cho phép theo từng offer:**
  - Involve Asia định nghĩa "Cashback & Loyalty" tách khỏi "Incentivized Traffic". Incentivized traffic "allowed only if clearly stated in the offer" [6].
  - Admitad để advertiser đặt từng nguồn ở trạng thái "Allowed" hoặc "Needs approval". Hành động đến từ nguồn bị cấm sẽ bị từ chối [9][10].
  - Không tìm thấy quy tắc nào bắt mọi publisher cashback phải được duyệt trước trên toàn mạng.
- **Theo từng chương trình:**
  - **Traveloka:** trang chính thức ghi chương trình dành cả cho nền tảng cashback [24]. Đây là đối tượng được nêu tên, chưa phải văn bản cho phép có tính ràng buộc.
  - **Agoda:** quyền cashback **chưa rõ**. Bản v.2023 không có điều khoản cấm cashback rõ ràng; điều 6.1(ii)(i) chỉ cấm thưởng bằng e-money hoặc crypto [18] (cách đọc văn bản, chưa được Agoda xác nhận; vẫn cần xét thêm điều 4.1.7 và 6.1(iv)). Agoda có thể coi một đặt chỗ là "Reselling" nếu người trả tiền không phải người đứng tên [18]. Vì vậy Thành viên phải đặt và trả bằng tên của chính mình *(suy luận từ điều 4.1.7)*.
  - **Trip.com:** điều khoản ShopBack cấm đặt chỗ qua đại lý hoặc bên thứ ba [30].
  - **Klook:** chỉ có nguồn thứ cấp nói cashback được phép [26].
  - **E-learning:** chưa chương trình nào công bố. edX chấp nhận site coupon ở mức hoa hồng thấp hơn [32].
- **Tài chính có loại trừ cashback không?** Giả thuyết này **chưa được kiểm chứng**: chưa thấy offer tài chính nào ghi rõ cấm cashback. Offer duy nhất xem được là thẻ tín dụng RinggitPlus của **Malaysia** trên Involve Asia (trích đoạn, độ tin cậy thấp) [53]. Trên trang chủ/landing, goshopback.vn và MoMo không thấy Nhà bán tài chính/bảo hiểm [12][15]; TichLuy có "100+ đối tác ở nhiều lĩnh vực khác", chưa kiểm tra [14]. *(quan sát)*

## D4. Dữ liệu và tracking theo lĩnh vực

- **Du lịch: giá phụ thuộc tham số.**
  - Agoda Lite API bắt buộc nhập ngày nhận phòng và ngày trả phòng; số khách là tham số (ghi chép nghiên cứu không thống nhất: phần chi tiết ghi tùy chọn, bảng tóm tắt ghi bắt buộc). API trả về `dailyRate`, `crossedOutRate`, `discountPercentage` và một landing URL có `cid` [19]. *Tài liệu năm 2018, chưa rõ còn hiệu lực.*
  - Agoda có Availability Search API mới hơn [20].
  - Thỏa thuận Agoda **chỉ cho so sánh giá qua API**, cấm cào, và yêu cầu xếp Agoda ít nhất ngang đối thủ chuyển đổi tốt nhất [18].
  - Trang affiliate chính thức của Traveloka chỉ nêu link, banner và widget, không nêu API/feed [24]. Trang affiliate của Booking.com chỉ nêu link và banner; Demand API chưa được kiểm tra [21].
- **E-learning: dữ liệu catalogue rất hạn chế.**
  - Coursera có "product merchandiser field" cập nhật hằng ngày qua Impact [31].
  - Unica có API lấy danh sách khóa học (theo plugin bên thứ ba) [37].
  - ELSA và Gitiho trên Indoleads không có feed và không cho deeplink [35][36].
- **App:** tích hợp MMP (Airbridge, có postback) [39]. Việc đối soát theo AppsFlyer/Adjust chỉ dựa trên một trích đoạn của AccessTrade (độ tin cậy thấp).
- **Chưa tìm thấy** cho bất kỳ Nhà bán du lịch hay e-learning nào: tài liệu postback, cách gắn sub-ID đã kiểm chứng, và việc deeplink mở app có giữ attribution hay không.

**Hệ quả cho Năng lực Nhà bán:**
- Du lịch (Agoda) làm được so sánh giá, deal và lịch sử giá, nhưng chỉ qua API có điều kiện, và giá phải gắn với bộ tham số (ngày, số khách). *(Suy luận; lịch sử giá cần kiểm tra với điều khoản API, vốn cấm bản sao tĩnh nội dung Agoda.)*
- Traveloka, Booking.com, Klook, Trip.com: chỉ chắc chắn làm được dán link; Cửa hàng hoàn tiền chờ xác nhận quyền cashback.
- E-learning: Cửa hàng hoàn tiền, dán link, và voucher ở nơi có (edX chấp nhận coupon).

## D5. Pháp lý Việt Nam theo lĩnh vực

**Áp cho mọi lĩnh vực.** Luật Quảng cáo sửa đổi 75/2025 có hiệu lực từ 2026-01-01 [40][51]:
- **Điều 15a:** người chuyển tải sản phẩm quảng cáo chịu trách nhiệm nếu nội dung sai luật. Nếu được coi là người có ảnh hưởng, họ còn phải:
  - kiểm tra advertiser;
  - kiểm tra giấy tờ sản phẩm;
  - không giới thiệu sản phẩm mình chưa dùng hoặc chưa hiểu;
  - công bố là quảng cáo trước và trong khi quảng cáo.
- **Điều 20:** quảng cáo hoạt động kinh doanh phải có giấy đăng ký kinh doanh của Nhà bán. Sản phẩm đặc biệt phải có giấy tờ chứng nhận [40].

NĐ 342/2025 liệt kê 11 nhóm sản phẩm đặc biệt [41]:
- mỹ phẩm;
- thực phẩm;
- sữa và sản phẩm dinh dưỡng cho trẻ nhỏ;
- hóa chất, chế phẩm diệt côn trùng/diệt khuẩn gia dụng và y tế;
- thiết bị y tế;
- dịch vụ y tế;
- thuốc BVTV, thuốc thú y, thức ăn chăn nuôi, giống vật nuôi/thủy sản;
- phân bón;
- giống cây trồng;
- thuốc;
- đồ uống có cồn (rượu dưới 15°, bia…).

| Lĩnh vực | Căn cứ | Ràng buộc với bên quảng bá affiliate | Mặc định đề xuất *(suy luận)* | Nguồn |
|---|---|---|---|---|
| Du lịch – khách sạn, vé | Luật Du lịch 2017, Điều 40 | Đặt phòng khách sạn lẻ qua OTA có vẻ nằm ngoài định nghĩa "chương trình du lịch" *(suy luận)* | Cho phép, kèm kiểm tra | [49] |
| Du lịch – tour trọn gói | Luật Du lịch 2017, Điều 40 | Bán chương trình du lịch để hưởng hoa hồng là "đại lý lữ hành": phải đăng ký kinh doanh và có hợp đồng đại lý | Chặn cho tới khi có ý kiến luật sư | [49] |
| Vé máy bay | Thông tư 44/2024 (quản lý giá trần) | Chưa tìm thấy quy định hiện hành bắt buộc niêm yết tổng giá đã gồm thuế và phí | Cho phép, kèm kiểm tra | [50] |
| Giáo dục, đào tạo | — | Không nằm trong danh sách sản phẩm đặc biệt của NĐ 342 [41]. Chưa tìm thấy quy định riêng về quảng cáo khóa học hay bằng cấp. Có dự thảo nghị định xử phạt trong giáo dục (2026-08) [52] | Cho phép, kèm kiểm tra | [41][52] |
| Mỹ phẩm, thực phẩm thường | NĐ 342/2025 | Phải có giấy tờ công bố của Nhà bán | Cho phép, kèm kiểm tra | [41] |
| Thuốc, thiết bị y tế, dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ em | Luật Quảng cáo, Điều 20(4); NĐ 342/2025 | Giấy tờ chứng nhận cho từng sản phẩm | Chặn cho tới khi rà soát | [40][41] |
| Ngân hàng, thẻ | Luật Các tổ chức tín dụng 2024 | Bên cho vay phải là tổ chức tín dụng *(suy luận; không có nguồn trực tiếp trong lượt này)* | Chặn cho tới khi rà soát | — |
| Cho vay P2P | NĐ 94/2025 (sandbox) | Chỉ hợp pháp trong sandbox của NHNN | Chặn cho tới khi rà soát | [44] |
| Bảo hiểm | Luật Kinh doanh bảo hiểm (hợp nhất 2026) | *Nếu* việc giới thiệu được coi là hoạt động đại lý (Điều 4 chưa đọc): cấm hoạt động đại lý khi không đủ điều kiện; đại lý cần chứng chỉ; Bộ Tài chính quy định trần hoa hồng [45]. TT 67/2023 đặt trần thưởng và hỗ trợ cho đại lý (20/30/7%), không phải trần hoa hồng; TT 67 có thể đã được thay thế [46]. Việc chia hoa hồng cho người mua nhiều khả năng xung đột *(suy luận)* | Chặn cho tới khi rà soát | [45][46] |
| Crypto, tài sản số | Nghị quyết 05/2025/NQ-CP | Chỉ bên được Bộ Tài chính cấp phép mới được quảng cáo | Chặn cho tới khi rà soát | [43] |
| Chứng khoán | — | Chưa nghiên cứu | Chặn cho tới khi rà soát | — |
| Game online | NĐ 147/2024 | Phải hiển thị phân loại độ tuổi trong quảng cáo | Cho phép, kèm kiểm tra (chỉ game có phép) | [47] |
| Bất động sản | Luật Kinh doanh BĐS 2023 | Quảng cáo dự án chưa đủ điều kiện bán có rủi ro vi phạm | Chặn cho tới khi rà soát | [48] |
| Thuốc lá điện tử | Nghị quyết 173/2024/QH15 | Bị cấm kinh doanh | Chặn | [42] |
| Rượu từ 15°, cờ bạc | — | Chưa nghiên cứu *(niềm tin chưa kiểm chứng: cấm quảng cáo)* | Chặn | — |
| Viễn thông, SIM | — | Chưa nghiên cứu | Cho phép, kèm kiểm tra (chỉ kênh chính thức của nhà mạng) | — |

## D6. Mô hình đối thủ đa lĩnh vực

- **ShopBack VN (goshopback.vn)** chủ yếu hiển thị hai nhóm Shopping và Travel; khẩu hiệu còn nhắc "giải trí", và trang có Survey Wall (tới 50%):
  - Shopping: Shopee, Tiki, Adidas, H&M, Uniqlo, Apple, CellphoneS, Con Cưng…
  - Travel: Agoda tới 20%, Klook tới 20%, Traveloka tới 12%, Trip.com tới 6%, Booking.com tới 5,5%, Skyscanner.

  Mức hoàn hiển thị dạng "Hoàn tiền đến X%". Trên trang chủ không thấy Nhà bán tài chính hay bảo hiểm (quan sát các Nhà bán nổi bật), và trang không ghi thời gian theo dõi [12].
- **shopback.vn** đang chuyển hướng 301 sang tichluy.vn. *Chưa rõ ý nghĩa của việc chuyển hướng này* [12].
- **TichLuy:** có Lazada, Shopee, Tiki, Traveloka, Booking.com và "hơn 100 đối tác ở nhiều lĩnh vực khác" (các lĩnh vực này chưa được kiểm tra). Mức hiển thị là "hoàn đến X%", rút tối thiểu 50.000đ [14].
- **MoMo "Hoàn tiền mua sắm":**
  - các nhóm: TMĐT, điện tử, làm đẹp và sức khỏe, thời trang, du lịch và di chuyển, mẹ và bé, ăn uống, khác;
  - trạng thái đơn hiện sau 1–3 ngày;
  - trên landing, tài chính và bảo hiểm là dịch vụ riêng của MoMo, không thấy là Nhà bán hoàn tiền (quan sát) [15];
  - chạy trên AccessTrade [11].
- **Doanh thu theo lĩnh vực:** không có số liệu công khai. Bài báo về kết quả kinh doanh năm tài chính 2025 của ShopBack nằm sau paywall [13].
- **Xu hướng:** ngân hàng và ví đang tự tích hợp mục hoàn tiền vào app của mình [17], ví dụ Finhay với "Hoàn tiền 1 chạm" [16].

## Sản phẩm 1: Bảng Lĩnh vực × mô hình hoa hồng × cashback × dữ liệu/tracking × pháp lý

*Mỗi dòng là một ngành đã khảo sát. Ngành mới được thêm thành một dòng mới với đúng các cột này; các cột tương ứng với trường khai báo ở Sản phẩm 5.*

| Lĩnh vực | Mô hình hoa hồng | Cashback được phép? | Dữ liệu / tracking | Rủi ro pháp lý | Mặc định đề xuất |
|---|---|---|---|---|---|
| TMĐT (sàn) | % có trần (M1, M2) | Lazada cần duyệt; Shopee chưa rõ (research trước) | API sàn hoặc AccessTrade | Trung bình | Bật |
| Thời trang, điện tử D2C | % (M1, M2) | Theo từng offer [6][9] | Datafeed AccessTrade / Involve Asia | Thấp | Bật, kiểm tra từng offer |
| Mỹ phẩm, thực phẩm | % | Theo từng offer | Như trên | Giấy tờ công bố [41] | Bật, kèm kiểm tra |
| Du lịch – khách sạn, OTA | % theo bậc, duyệt sau khi dùng dịch vụ (M4, M11) | Traveloka: nêu tên nền tảng cashback là đối tượng (chưa phải văn bản ràng buộc) [24]; Agoda: chưa rõ (v.2023 chỉ cấm e-money/crypto, không có chữ cashback; cách đọc văn bản, chưa được Agoda xác nhận) [18]; Trip.com, Klook: chưa rõ | Agoda có API giá theo ngày [19]; còn lại chỉ có link | Thấp–trung bình [49] | Bật Traveloka trước (vẫn xác nhận trong điều khoản ràng buộc); Agoda chỉ sau khi có xác nhận cashback bằng văn bản |
| Du lịch – tour | % (M2, M11) | Klook: chỉ có nguồn thứ cấp [26] | Chỉ có link | Có thể là "đại lý lữ hành" [49] | Chặn cho tới khi có ý kiến luật sư |
| E-learning | % theo bậc, tháng đầu thuê bao, tạm giữ (M2–M5, M10) | Chưa chương trình nào công bố | Rất ít feed; Unica có API [37] | Thấp *(chưa nghiên cứu đầy đủ)* | Bật sau, xin xác nhận cashback |
| SaaS, hosting | Khách mới, lần mua đầu, tạm giữ 45 ngày (M6, M10) | Chưa rõ | Chỉ có link | Thấp | Bật sau |
| App | CPI, sự kiện trong app (M9) | Chưa rõ | MMP [39] | Thấp | Cân nhắc |
| Ngân hàng, thẻ | Cố định theo eKYC (M7) | Chưa rõ; không thấy trên trang chủ đối thủ (quan sát) [12][15] | Lead | Cao | Chặn cho tới khi rà soát |
| P2P, cho vay | M7 | — | — | Rất cao [44] | Chặn |
| Bảo hiểm | M7 hoặc % | Xung đột trần hoa hồng *(suy luận)* | Lead và eKYC [3] | Rất cao [45] | Chặn |
| Crypto, chứng khoán | — | — | — | Rất cao [43] (chứng khoán: chưa nghiên cứu) | Chặn |
| Game | % hoặc nạp | Có offer cấm [8] | — | Trung bình [47] | Cân nhắc, chỉ game có phép |
| Bất động sản | Lead | — | — | Cao [48] | Chặn |
| Thuốc lá điện tử, cờ bạc | — | — | — | Thuốc lá điện tử: bị cấm [42]; cờ bạc: *niềm tin chưa kiểm chứng* | Chặn |

## Sản phẩm 2: Bảng Nhà bán × năng lực (các ví dụ)

Ký hiệu: ✔ = có bằng chứng; ✖ = có bằng chứng là không; ? = chưa rõ. Cột "Năng lực khả dụng" liệt kê năng lực về mặt kỹ thuật; theo K2, Cửa hàng hoàn tiền chỉ được bật khi quyền cashback là "cho phép".

| Nhà bán | Đường tham gia | Hoa hồng | Cookie | Thời điểm duyệt | Cashback | Dữ liệu SP / giá | Giá theo tham số | Sub-ID / postback | Deeplink app | Năng lực khả dụng |
|---|---|---|---|---|---|---|---|---|---|---|
| Agoda | Trực tiếp [18] | 4–5% theo bậc, USD [18] | ? (nguồn mâu thuẫn) | Sau khi trả phòng [18] | ? (v.2023 chỉ cấm e-money/crypto, không có chữ cashback; cách đọc văn bản, chưa được Agoda xác nhận) [18] | ✔ API [19][20] | ✔ [19] | `cid` ✔ / postback ? | ? | Dán link, so sánh giá (chỉ qua API), deal, lịch sử giá *(suy luận; lịch sử giá cần kiểm tra với điều khoản API, cấm bản sao tĩnh)*; Cửa hàng hoàn tiền sau khi có xác nhận cashback bằng văn bản |
| Traveloka | Partnerize [24] | %, không công bố [24] | ? | Đặt chỗ hoàn tất [24] | ✔ nêu tên đối tượng (chưa phải văn bản ràng buộc) [24] | ? (trang chính thức không nêu API/feed) [24] | ? | ? | ? | Cửa hàng hoàn tiền (vẫn xác nhận trong điều khoản ràng buộc), dán link |
| Booking.com | CJ [21][22] | ? | ? | Sau lượt ở (theo ShopBack) [23] | ? | ? (trang chính thức không nêu API/feed; chưa kiểm tra Demand API) [21] | ? | ? | ? | Dán link; Cửa hàng hoàn tiền chờ xác nhận quyền cashback |
| Trip.com | Trực tiếp [28]; Awin (trang Awin cần đăng nhập) | Tới 7% [28] | ? | Khoảng 120 ngày sau chuyến đi (theo ShopBack, trích đoạn) [30] | ? | ? | ? | ? | ? | Dán link; Cửa hàng hoàn tiền chờ xác nhận quyền cashback |
| Klook | Trực tiếp, Involve Asia [27] | ? (nguồn thứ cấp: 2–20%) [26] | ? | ? | ? (thứ cấp: cho phép) [26] | ? | ? | ? | ? | Dán link; Cửa hàng hoàn tiền chờ xác nhận quyền cashback |
| Coursera | Impact [31] | 15–45% [31] | 30 ngày [31] | ? | ? | ✔ field cập nhật hằng ngày [31] | — | ? | ? | Cửa hàng hoàn tiền, dán link |
| edX | Impact [32] | 5% / 10% [32] | 60 ngày [32] | ? | ? (coupon thì được) [32] | ? (trang chính thức không nêu API/feed) | — | ? | ? | Cửa hàng hoàn tiền, dán link, voucher |
| Udemy | Impact [33] | 10% (trích đoạn) [33] | 7 ngày (trích đoạn) [33] | ? | ? | ? | — | ? | ? | Cửa hàng hoàn tiền, dán link |
| ELSA | Impact, Indoleads [34][35] | CPS, không công bố | 30 ngày [35] | Tạm giữ 45 ngày [35] | ? | ✖ feed [35] | — | ? | ✖ [35] | Cửa hàng hoàn tiền |
| Gitiho | Indoleads [36] | CPS, không công bố | 30 ngày [36] | Tạm giữ 30 ngày [36] | ? | ✖ feed [36] | — | ? | ✖ [36] | Cửa hàng hoàn tiền |
| Unica | Hệ thống riêng [37] | ? | ? | ? | ? | ✔ API khóa học [37] | — | ? | ? | Cửa hàng hoàn tiền, dán link (chờ điều khoản) |

## Sản phẩm 3: Checklist onboarding một Lĩnh vực hoặc Nhà bán mới

*Danh sách được tổng hợp từ các khoảng trống đã gặp trong lượt nghiên cứu này (suy luận có căn cứ).*

1. **Pháp lý lĩnh vực.**
   - Lĩnh vực có nằm trong danh sách chặn hoặc "chặn cho tới khi rà soát" không [40][41][43][44][45]?
   - Có cần giấy phép hay giấy tờ của Nhà bán trước khi quảng cáo không (Điều 20) [40]?
   - Có định nghĩa ngành nghề nào có thể áp lên nền tảng không, ví dụ "đại lý lữ hành" [49]?
2. **Chương trình.**
   - Đi qua kênh nào: trực tiếp, AccessTrade, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads?
   - Ghi một bản ghi Chương trình riêng cho mỗi kênh.
3. **Quyền cashback.**
   - Tìm và lưu văn bản: điều khoản, cờ "promotion method" [6], hoặc "traffic type" [9].
   - Nếu chưa rõ thì gửi yêu cầu duyệt.
   - Trạng thái là "chưa rõ" hoặc "cấm" thì không bật hoàn tiền.
4. **Giới hạn khác.**
   - Brand bidding, coupon, deeplink, việc người đặt và người trả tiền phải là một (Agoda Reselling [18]).
   - Hiển thị cảnh báo cho Thành viên khi cần.
5. **Mô hình hoa hồng.**
   - Chọn mẫu M1–M13 phù hợp; nhập tỉ lệ hoặc số tiền, cơ sở tính, tiền tệ, bậc, loại trừ.
6. **Vòng đời và thời gian.**
   - Cookie; sự kiện ghi nhận; thời gian tạm giữ hoặc ngày dịch vụ.
   - Thời gian duyệt dự kiến hiển thị cho Thành viên.
   - Có cho đảo ngược sau duyệt không; ngưỡng thanh toán và tiền tệ phía kênh.
7. **Năng lực dữ liệu.**
   - Có API hoặc feed sản phẩm không; giá có phụ thuộc tham số không.
   - Có được dùng để so sánh giá không, và kèm điều kiện gì (Agoda [18]).
   - Có voucher feed không.
8. **Tracking.**
   - Tên tham số sub-ID; có postback hoặc API báo cáo không; có MMP không (với app) [39].
9. **Kiểm thử attribution.** Đặt đơn thật trên web, app, Zalo và Facebook. Kiểm tra sub-ID xuất hiện trong báo cáo.
10. **Nội dung.**
    - Nhãn quảng cáo; mô tả điều kiện hoàn tiền.
    - Tham số tìm kiếm và thuộc tính so sánh của Lĩnh vực (nếu là Lĩnh vực mới).
11. **Duyệt bật.** Chỉ bật Nhà bán khi các bước 1, 3 và 9 đều đạt. Lưu toàn bộ bằng chứng vào hồ sơ Chương trình.

## Sản phẩm 4: Tiêu chí ưu tiên mở một Lĩnh vực bất kỳ, và kết quả chấm thử

*Đây là lựa chọn thiết kế dựa trên bằng chứng đã có, không phải sự kiện. Bộ tiêu chí áp dụng cho mọi ngành, kể cả ngành chưa có trong báo cáo.*

| # | Tiêu chí | Câu hỏi | Bằng chứng gợi ra tiêu chí |
|---|---|---|---|
| T1 | Cổng pháp lý | Ngành có bị chặn, cần giấy phép, hoặc có định nghĩa ngành nghề có thể áp lên nền tảng không? Không qua thì dừng, không chấm tiếp. | [40][41][43][44][45][49] |
| T2 | Quyền cashback | Các Chương trình chính của ngành có văn bản cho phép, cần duyệt, hay chưa rõ? | [6][9][18][24] |
| T3 | Bộ kết nối | Nhà bán đi qua mạng đã có Bộ kết nối, cơ chế chuẩn (link mẫu, postback, file), hay chỉ API riêng? | [21][24][31][35] |
| T4 | Năng lực dữ liệu | Có API hoặc datafeed Sản phẩm và giá không? Giá có phụ thuộc tham số không? | [19][31][35][36] |
| T5 | Dòng tiền | Thời gian duyệt (sau đặt hay sau ngày dùng dịch vụ), tạm giữ, tiền tệ, ngưỡng thanh toán. | [18][30][35][38] |
| T6 | Sức hút với người dùng | Đối thủ đã có ngành này chưa; mức hoàn hiển thị có hấp dẫn không. | [12][14][15] |

**Kết quả chấm thử cho các ngành đã khảo sát** *(ảnh chụp 2026-11)*:

1. **TMĐT và bán lẻ D2C:**
   - đã có hạ tầng (AccessTrade, Shopee Open API);
   - đối thủ đều có;
   - rủi ro pháp lý đã được nghiên cứu.
2. **Du lịch – khách sạn và OTA (Traveloka trước; Agoda sau khi có xác nhận cashback bằng văn bản):**
   - Traveloka nêu tên nền tảng cashback là đối tượng [24]; vẫn phải xác nhận trong điều khoản ràng buộc;
   - Agoda: quyền cashback chưa rõ; bản v.2023 chỉ cấm e-money/crypto [18] (cách đọc văn bản, chưa được Agoda xác nhận); Agoda có API giá theo ngày [19];
   - cả ba đối thủ Việt Nam đều có du lịch [12][14][15].

   Điểm phải lưu ý: duyệt chậm (sau khi trả phòng) [18], quy tắc Reselling [18], và tiền về bằng USD [18].
3. **E-learning:**
   - quốc tế qua Impact (Coursera, edX, Udemy) [31][32][33];
   - Việt Nam qua Indoleads (ELSA, Gitiho) [35][36] và Unica [37].

   Phải xin xác nhận cashback trước, vì chưa chương trình nào công bố.
4. **SaaS, hosting và app** (Hostinger [38], chiến dịch MMP [39]): mô hình rõ ràng, rủi ro pháp lý thấp, nhưng chưa rõ quyền cashback.
5. **Du lịch – tour (Klook, tour trọn gói):** chờ ý kiến luật sư về Điều 40 Luật Du lịch [49].
6. **Chặn mặc định:** ngân hàng và thẻ, P2P, bảo hiểm, crypto, bất động sản, y dược và thực phẩm chức năng, thuốc lá điện tử [40][41][42][43][44][45][48]; rượu từ 15°, cờ bạc, chứng khoán (*niềm tin chưa kiểm chứng*). Mỹ phẩm và thực phẩm thường không bị chặn: cho phép, kèm kiểm tra [41].

Các ngành chưa khảo sát (viễn thông, giao đồ ăn, ô tô, game, và ngành mới phát triển affiliate sau này) chấm theo cùng bảng T1–T6 khi có dữ liệu.

## Sản phẩm 5: Mô hình khai báo Lĩnh vực

*Tổng hợp từ các khác biệt giữa ngành đã gặp trong D1–D6 (suy luận có căn cứ). Mỗi khác biệt quan sát được trở thành một trường khai báo, nên ngành mới không cần thiết kế lại khung.*

| Khác biệt quan sát được giữa các ngành | Trường khai báo | Cấp khai báo | Nguồn |
|---|---|---|---|
| Sản phẩm có thuộc tính khác nhau (model, dung lượng / hạng phòng, chính sách hủy / trình độ, hình thức học) | Lược đồ thuộc tính Sản phẩm: tên, kiểu dữ liệu, dùng để lọc / so sánh / ghép nhóm / hiển thị | Lĩnh vực | [19][31] |
| Giá phụ thuộc tham số (ngày, số khách, gói) | Tham số giá và tìm kiếm, tham số bắt buộc, giá trị mặc định | Lĩnh vực | [19] |
| Sự kiện được trả tiền khác nhau (đơn hàng, đặt chỗ, đăng ký, eKYC, cài app) | Hành động chuyển đổi | Lĩnh vực, Chương trình | [1][4][39] |
| Hoa hồng tính theo %, bậc, khách mới, kỳ thuê bao đầu, số tiền cố định… | Quy tắc hoa hồng = mẫu M1–M13 + tham số | Chương trình | [18][31][32][38] |
| Duyệt sau ngày đặt / sau ngày dùng dịch vụ / sau thời gian tạm giữ | Mẫu vòng đời đơn: mốc ngày dùng, mốc tính thời gian duyệt, có điều chỉnh sau duyệt không | Lĩnh vực (mặc định), Chương trình (ghi đè) | [18][30][35][36] |
| Cùng Nhà bán đi qua nhiều kênh với điều khoản khác nhau | Thực thể Chương trình (Nhà bán × kênh) | Chương trình | [21][24][28][31] |
| Quyền cashback đặt theo từng offer | Quyền hoàn tiền: cho phép / cấm / chưa rõ + bằng chứng | Chương trình | [6][9] |
| Giới hạn brand bidding, coupon, so sánh giá chỉ qua API, người đặt phải trả tiền | Giới hạn điều khoản + cảnh báo cho Thành viên | Chương trình | [18] |
| Tiền tệ, ngưỡng và chu kỳ thanh toán khác nhau | Tiền tệ kênh, ngưỡng, chu kỳ (M12) | Chương trình | [18][38] |
| Có / không có API, datafeed, postback, deeplink, MMP | Bộ kết nối + danh sách thao tác nó hỗ trợ → Năng lực | Chương trình | [19][35][36][39] |
| Ngành có luật quảng cáo hoặc kinh doanh riêng | Hồ sơ pháp lý: mức rủi ro, căn cứ, giấy tờ Nhà bán, cảnh báo, quyết định chặn | Lĩnh vực | [40][41][45][49] |

**Hệ quả cho việc thêm ngành mới** *(suy luận)*:
- Nhà bán đi qua mạng affiliate có Bộ kết nối (AccessTrade, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…), hoặc dùng cơ chế chuẩn (link mẫu có sub-ID, postback, file đối soát, datafeed), thì chỉ cần khai báo. Vì các mạng lớn đều đa ngành [1][6][31], một Bộ kết nối mạng mở được nhiều ngành cùng lúc.
- Chỉ cần viết code khi Nhà bán có API riêng chưa có Bộ kết nối, khi cần kiểu dữ liệu hoặc loại tham số mới, hoặc khi gặp cách tính hoa hồng ngoài M1–M13.

## Bảng thuật ngữ ngành

- **Chương trình (programme)** — một Nhà bán đi qua một kênh affiliate cụ thể, có điều khoản, mức hoa hồng, cookie và chu kỳ thanh toán riêng. Ví dụ: Trip.com trực tiếp khác Trip.com qua Awin.
- **Kênh affiliate / mạng affiliate** — bên trung gian như AccessTrade, Involve Asia, Impact, CJ, Partnerize, Awin, Admitad, Indoleads. Cũng có thể là chương trình trực tiếp của Nhà bán.
- **CPS (Cost per Sale)** — hoa hồng theo % hoặc số tiền cố định trên mỗi đơn bán thành công.
- **CPA (Cost per Action)** — trả theo hành động. AccessTrade dùng CPA làm tên chung cho CPS, CPL và CPQL [1].
- **CPL / CPQL / CPR** — trả theo lead / lead đạt chuẩn / lượt đăng ký.
- **CPI** — trả theo lượt cài app.
- **CPUC** — trả theo lượt click duy nhất.
- **eKYC** — xác thực danh tính điện tử. Đây là sự kiện chuyển đổi trong chiến dịch ngân hàng và bảo hiểm.
- **Promotion method / traffic type** — danh sách kênh mà publisher được dùng cho từng offer. Ví dụ "Cashback & Loyalty" [6], "Allowed / Needs approval" [9].
- **Incentivized traffic** — traffic được thưởng cho click, đăng ký hoặc mua. Thường chỉ được phép khi offer ghi rõ.
- **Validation / hold period / đối soát** — thời gian advertiser duyệt hoặc tạm giữ trước khi chi trả.
- **Materialized Transaction (Agoda)** — đặt phòng đã thực sự được sử dụng và được khách sạn xác nhận [18].
- **Affiliate Departures (Agoda)** — số lượt khách trả phòng mỗi tháng, dùng để xác định bậc hoa hồng [18].
- **Reselling (Agoda)** — đặt phòng cho người khác hưởng. Agoda có thể coi là Reselling khi người trả tiền không phải người đứng tên [18].
- **Cookie window / last click** — khoảng thời gian attribution sau một click / quy tắc click cuối được tính.
- **Brand bidding** — mua quảng cáo tìm kiếm bằng tên thương hiệu của Nhà bán. Thường bị cấm.
- **MMP** — đơn vị đo lường app như AppsFlyer, Adjust, Airbridge, Firebase.
- **"Hoàn đến X%" / "Hoàn theo sản phẩm"** — cách hiển thị mức hoàn của các trang hoàn tiền tại Việt Nam [12][15].
- **Người chuyển tải sản phẩm quảng cáo** — vai trò theo Điều 15a Luật Quảng cáo sửa đổi, chịu trách nhiệm về nội dung quảng cáo [40].
- **Đại lý lữ hành** — bán chương trình du lịch để hưởng hoa hồng; phải đăng ký kinh doanh và có hợp đồng đại lý [49].
- **Sản phẩm đặc biệt** — 11 nhóm sản phẩm theo NĐ 342/2025, phải có giấy tờ trước khi quảng cáo [41].

## Kết hợp các hướng

- **D3 × D6 (cashback và đối thủ).**
  - Bằng chứng về việc cho phép cashback (đa phần là trích đoạn, mang tính khu vực) nghiêng về du lịch: Traveloka nêu tên nền tảng cashback [24]; AirAsia, Omio, HopeGoo trên Involve Asia (kèm iMobie – phần mềm) [7].
  - Trên trang chủ/landing, goshopback.vn và MoMo chủ yếu hiển thị bán lẻ, du lịch (và giải trí/khảo sát), không thấy Nhà bán tài chính/bảo hiểm [12][15]; TichLuy có "100+ đối tác ở nhiều lĩnh vực khác", chưa kiểm tra [14]. *(quan sát; suy luận, trung bình)*
  - AccessTrade lại đang đẩy mạnh tài chính và bảo hiểm cho publisher [2][3].

  Khoảng trống này nhiều khả năng *không* phải cơ hội: tài chính và bảo hiểm vừa có rủi ro pháp lý cao nhất [44][45], vừa chưa có bằng chứng cho phép cashback. *Đây là suy luận.*
- **D2 × D4 (hoa hồng và dữ liệu).** Du lịch vừa có giá phụ thuộc tham số [19], vừa duyệt sau khi dùng dịch vụ [18]. Đây là hai đặc điểm buộc khung phải tổng quát hơn TMĐT. Nếu khung xử lý được du lịch thì phần lớn các lĩnh vực khác (e-learning, SaaS) chỉ là trường hợp đơn giản hơn.
- **D5 × D3 (pháp lý và điều khoản).**
  - Agoda yêu cầu affiliate có đủ giấy phép cần thiết (khoản 6.1(iv), theo digest B5) [18].
  - Luật Du lịch có thể coi việc bán tour để hưởng hoa hồng là đại lý lữ hành [49].

  Như vậy, điều khoản chương trình và luật cùng dẫn đến một câu hỏi: nền tảng có phải đăng ký thêm ngành nghề khi bán tour không.

## Khuyến nghị

| # | Khuyến nghị | Đưa vào | Độ tin cậy | Nguồn |
|---|---|---|---|---|
| K1 | **Thêm thực thể Chương trình (Nhà bán × kênh affiliate).** Năng lực, quyền cashback, quy tắc hoa hồng và chu kỳ thanh toán gắn với Chương trình. Một Nhà bán có thể có nhiều Chương trình; mỗi Lượt chuyển đổi đi qua đúng một Chương trình. | PRD: Thuật ngữ, FR-80, FR-81; Architecture | Cao | [18][21][24][28][31][35] |
| K2 | **Quyền cashback ba trạng thái theo Chương trình** (cho phép / cấm / chưa rõ), kèm bằng chứng lưu trữ. Chỉ bật hoàn tiền khi trạng thái là "cho phép". | PRD: FR-80, §7 | Cao | [6][9][7] |
| K3 | **Bộ máy quy tắc hoa hồng hỗ trợ các mẫu M1–M13:** %, số tiền cố định, bậc, khách mới, tháng đầu thuê bao, tạm giữ, duyệt sau ngày dịch vụ, MMP. Mỗi Chương trình có thể có nhiều quy tắc. | PRD: FR-7, FR-24, FR-69 | Trung bình (tổng hợp) | [18][31][32][38][39] |
| K4 | **Vòng đời Đơn ghi nhận có các trường** ngày đặt, ngày bắt đầu và kết thúc dịch vụ, ngày duyệt, ngày trả; cho phép điều chỉnh âm sau khi duyệt; hỗ trợ tiền tệ gốc (USD) và quy đổi. | PRD: FR-21, FR-24 đến FR-26 | Cao | [18][30] |
| K5 | **Năng lực "so sánh giá" phải có cờ "được phép theo điều khoản"** và nguồn dữ liệu (API / feed / không có). Giá du lịch gắn với bộ tham số. | PRD: FR-16, FR-81, FR-83 | Cao (Agoda) | [18][19] |
| K6 | **Cảnh báo cho Thành viên ở du lịch:** đặt và trả bằng tên của chính mình (Agoda Reselling, *suy luận từ điều 4.1.7*), hoàn tất trên cùng thiết bị, thời gian duyệt sau khi dùng dịch vụ. | PRD: UX, FR-82 | Cao | [18][23] |
| K7 | **Danh sách lĩnh vực chặn mặc định:** ngân hàng và thẻ, P2P, bảo hiểm, crypto, bất động sản, y dược và thực phẩm chức năng, thuốc lá điện tử, tour trọn gói; thêm rượu từ 15°, cờ bạc, chứng khoán (*niềm tin chưa kiểm chứng*). Mỹ phẩm và thực phẩm thường: cho phép, kèm kiểm tra. | PRD: §7, FR-64 | Trung bình | [40][41][42][43][44][45][48][49] |
| K8 | **Lĩnh vực là dữ liệu khai báo theo Sản phẩm 5; thứ tự mở là quyết định vận hành chấm theo T1–T6.** Mỗi Lĩnh vực, Nhà bán, Chương trình qua checklist onboarding (Sản phẩm 3). Kết quả chấm thử 2026-11: TMĐT → du lịch (Traveloka trước, vẫn xác nhận điều khoản ràng buộc; Agoda chỉ sau xác nhận cashback bằng văn bản) → e-learning → SaaS/app. | PRD: §5.16, NFR-11, §9, §13 Q19 | Trung bình | Sản phẩm 3, 4, 5 |
| K9 | **Xin ý kiến luật sư về Điều 40 Luật Du lịch** trước khi mở tour trọn gói. | PRD: §13 | Trung bình | [49] |

## Câu hỏi còn mở

- Điều khoản đầy đủ của Klook, Trip.com, Booking.com (CJ), các chương trình trên Impact (Coursera, edX, Udemy, ELSA) về cashback, sub-ID và postback. Cần tài khoản publisher để đọc.
- Agoda có bản thỏa thuận mới hơn v.2023 không? Có kênh riêng cho đối tác cashback và loyalty không (gợi ý: Rocket Travel by Agoda)?
- Mức hoa hồng và quyền cashback của các nền tảng e-learning Việt Nam (Unica, Gitiho, ELSA, Hocmai, Prep) trên AccessTrade. Trang chiến dịch phải đăng nhập.
- Quảng bá tour trọn gói bằng link cashback có phải "đại lý lữ hành" không (Điều 40–43 Luật Du lịch, NĐ 168/2017)? Cần ý kiến luật sư.
- Quy định hiện hành về niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo thay thế năm 2026).
- Có offer tài chính hay bảo hiểm nào cho phép cashback không? Định nghĩa "hoạt động đại lý bảo hiểm" ở Điều 4 Luật Kinh doanh bảo hiểm.
- Việc shopback.vn chuyển hướng sang tichluy.vn có ý nghĩa gì? Doanh thu của các đối thủ chia theo lĩnh vực ra sao?
- Viễn thông, giao đồ ăn, game và ô tô có chương trình mở cho publisher Việt Nam không? Chứng khoán, rượu, cờ bạc: chưa nghiên cứu.

## Phụ lục nguồn

| # | Nhận định được hỗ trợ | Nhà xuất bản | Ngày xuất bản | Ngày truy cập | Độ tin cậy |
|---|---|---|---|---|---|
| [1] | AccessTrade VN: danh mục ngành và mô hình CPS/CPL/CPQL | [AccessTrade VN](https://accesstrade.vn/) | unknown | 2026-11-18 | trung bình–cao |
| [2] | AccessTrade đẩy mạnh Financial Publisher, chứng khoán (webinar 30-10-2026) | [Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/webinar-30-10-2026-beyond-affiliate-mo-rong-co-hoi-voi-cac-chien-dich-tai-chinh-chung-khoan-tren-accesstrade) | 2026-10 | 2026-11-18 | trung bình (trích đoạn) |
| [3] | Chiến dịch bảo hiểm MB Life theo eKYC trên AccessTrade | [Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/webinar-11-11-2026-chinh-phuc-chien-dich-mb-life-diem-tua-vien-phi) | 2026-11 | 2026-11-18 | trung bình (trích đoạn) |
| [4] | Ngân hàng trả cố định theo eKYC (VPBank 80K, MB Bank 60K) | [Brands Vietnam forum](https://www.brandsvietnam.com/congdong/topic/327571-Tu-cong-nhan-may-den-cao-thu-affiliate-voi-thu-nhap-8-con-so) | unknown (~2023) | 2026-11-18 | thấp (cũ) |
| [5] | Involve Asia có offer cho Việt Nam (TMĐT, thời trang, CPUC) | [Involve Asia](https://involve.asia/blog/high-converting-affiliate-offers-to-promote-in-vietnam/) | 2022-03 | 2026-11-18 | trung bình (cũ) |
| [6] | Involve Asia: "Cashback & Loyalty" tách khỏi incentivized traffic, cho phép theo từng offer | [Involve Asia Help Centre](https://helpcentre.involve.asia/portal/en/kb/articles/available-promotion-methods) | unknown | 2026-11-18 | cao |
| [7] | Mỗi offer khác nhau: AirAsia cho phép cashback; Skyscanner, LapakGaming hạn chế | [Involve Asia directory](https://app.involve.asia/directory/airasia-travel-cps-affiliate-program) | unknown | 2026-11-18 | trung bình (trích đoạn) |
| [8] | LapakGaming cấm cashback, điểm thưởng | [Cuelinks](https://www.cuelinks.com/campaigns/lapakgaming-cps-affiliate-program) | unknown | 2026-11-18 | trung bình |
| [9] | Admitad: cashback là một loại traffic; Allowed / Needs approval theo từng chương trình | [Admitad KB](https://admitad.useresponse.com/knowledge-base/article/what-types-of-traffic-are-there-in-admitad_1) | unknown | 2026-11-18 | trung bình |
| [10] | Admitad/Mitgo: hành động từ nguồn bị cấm sẽ bị từ chối | [Mitgo support](https://support.mitgo.com/hc/en-us/articles/4405920514193) | unknown | 2026-11-18 | trung bình |
| [11] | MoMo hoàn tiền chạy trên AccessTrade; đối soát 30–60 ngày | [Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/accesstrade-x-momo-chinh-thuc-ra-mat-tien-ich-hoan-tien-mua-sam-tai-ung-dung-momo) | unknown | 2026-11-18 | trung bình |
| [12] | goshopback.vn: Shopping + Travel, "Hoàn tiền đến X%"; shopback.vn chuyển hướng sang tichluy.vn | [ShopBack VN](https://www.goshopback.vn/) | 2026-11 | 2026-11-18 | cao |
| [13] | ShopBack có lãi năm tài chính 2025 chủ yếu nhờ lãi đánh giá lại; không có cơ cấu theo lĩnh vực | [DealStreetAsia](https://media.dealstreetasia.com/stories/shopback-earnings-2025-478514) | 2026-04 | 2026-11-18 | trung bình |
| [14] | TichLuy: Nhà bán bán lẻ, du lịch và "100+ đối tác ở nhiều lĩnh vực khác", "hoàn đến X%", rút tối thiểu 50.000đ | [TichLuy](https://www.tichluy.vn/gioi-thieu) | unknown | 2026-11-18 | trung bình |
| [15] | MoMo Hoàn tiền mua sắm: các nhóm ngành, trạng thái sau 1–3 ngày, không thấy tài chính trên landing | [MoMo](https://www.momo.vn/hoan-tien-mua-sam) | 2026-06 | 2026-11-18 | cao |
| [16] | Finhay "Hoàn tiền 1 chạm" | [Finhay](https://www.finhay.com.vn/tinh-nang-hoan-tien-1-cham-finhay) | 2026-03 | 2026-11-18 | trung bình |
| [17] | Ngân hàng và ví tích hợp mục hoàn tiền vào app | [VTC News](https://vtcnews.vn/hoan-tien-thuc-day-hanh-vi-mua-sam-cua-gioi-tre-goc-nhin-chuyen-gia-ar1000752.html) | 2026-01 | 2026-11-18 | trung bình |
| [18] | Thỏa thuận affiliate Agoda v.2023: hoa hồng 4–5%, Materialized Transaction, thanh toán, cấm e-money/crypto, Reselling, so sánh giá chỉ qua API | [Agoda](https://partners.agoda.com/Content/pdf/Agoda_OnlineAffiliateAgreement.pdf) | 2023 | 2026-11-18 | cao |
| [19] | Agoda Affiliate Lite API: giá theo ngày và số khách, `cid` | [Agoda](https://partners.agoda.com/Content/Documents/AffiliateLiteApi/Affiliate_Lite_API_V2.0.pdf) | 2018 | 2026-11-18 | trung bình (cũ) |
| [20] | Agoda Availability Search API | [Agoda Developer](https://developer.agoda.com/demand/docs/json-search-api) | unknown | 2026-11-18 | trung bình (trích đoạn) |
| [21] | Booking.com chuyển đăng ký affiliate sang CJ, không công bố mức | [Booking.com](https://www.booking.com/affiliate-program/v2/index.html) | unknown | 2026-11-18 | cao |
| [22] | Booking.com chuyển sang CJ từ khoảng 06/2025 | [track360](https://track360.io/blog/booking-com-affiliate-partner-program-operator-teardown-2026) | 2026 | 2026-11-18 | thấp–trung bình |
| [23] | ShopBack: cashback Booking.com xác nhận sau chuyến đi, lỗi tracking khi đổi thiết bị | [ShopBack AU](https://support.shopback.com.au/hc/en-gb/articles/49342810281107-Booking-com-cashback-through-ShopBack-eligibility-tracking-issues-and-what-to-do) | unknown | 2026-11-18 | trung bình |
| [24] | Traveloka affiliate (Partnerize): dành cả cho nền tảng cashback; chỉ trả đặt chỗ hoàn tất | [Traveloka](https://www.traveloka.com/vi-vn/p/affiliate) | 2026 | 2026-11-18 | cao |
| [25] | Traveloka trên Travelpayouts: 0,36–3,6%, cookie 14 ngày | [Travelpayouts](https://www.travelpayouts.com/en/offers/traveloka-partner-program/) | unknown | 2026-11-18 | thấp |
| [26] | Klook: điều khoản thứ cấp, mâu thuẫn; Cuelinks ghi cashback được phép | [Cuelinks](https://www.cuelinks.com/campaigns/klook-affiliate-program) | unknown | 2026-11-18 | thấp |
| [27] | Klook trên Involve Asia (phải đăng nhập) | [Involve Asia](https://app.involve.asia/directory/klook-affiliate-program) | unknown | 2026-11-18 | trung bình |
| [28] | Trip.com partners: "up to 7% commission" | [Trip.com](https://www.trip.com/partners/index) | unknown | 2026-11-18 | trung bình |
| [29] | Trip.com: tỉ lệ theo loại sản phẩm, công cụ (bài marketing) | [Trip.com](https://sg.trip.com/ask/questions/trip.com-affiliate-program.html) | 2026-06 | 2026-11-18 | trung bình–thấp |
| [30] | ShopBack: cashback Trip.com xác nhận 120 ngày sau chuyến đi; cấm đặt qua đại lý | [ShopBack](https://www.shopback.com/trip-com) | unknown | 2026-11-18 | trung bình |
| [31] | Coursera (Impact): 15–45%, cookie 30 ngày, gói thuê bao chỉ tính tháng đầu | [Coursera](https://www.coursera.org/about/affiliates) | 2026 | 2026-11-18 | cao |
| [32] | edX (Impact): 5% site coupon / 10% site khác, cookie 60 ngày | [edX](https://www.edx.org/affiliate-program) | 2026 | 2026-11-18 | cao |
| [33] | Udemy (Impact): 10%, cookie 7 ngày | [Udemy](https://partnersupport.udemy.com/hc/en-us/articles/360049413973) | 2026 | 2026-11-18 | trung bình (trích đoạn) |
| [34] | ELSA có chương trình affiliate trên Impact | [ELSA](https://blog.elsaspeak.com/en/empower-language-learners-elsas-affiliate-program) | 2023-08 | 2026-11-18 | trung bình (cũ) |
| [35] | ELSA trên Indoleads (mở cho Việt Nam): cookie 30 ngày, tạm giữ 45 ngày, không deeplink | [Indoleads](https://indoleads.com/blog/new-offer-launched-elsa-speak-affiliate-program/) | 2025-06 | 2026-11-18 | trung bình |
| [36] | Gitiho trên Indoleads: cookie 30 ngày, tạm giữ 30 ngày, không mã giảm giá | [Indoleads](https://indoleads.com/?p=16360) | 2025-08 | 2026-11-18 | trung bình |
| [37] | Unica có API affiliate (plugin bên thứ ba) | [WordPress.org](https://snd.wordpress.org/plugins/unica-woo-affiliate-1/) | 2025-02 | 2026-11-18 | trung bình |
| [38] | Hostinger VN: khách mới, lần mua đầu, % theo sản phẩm, chỉ trả khoản đã quá 45 ngày | [Hostinger](https://www.hostinger.com/vn/affiliate/faqs) | unknown | 2026-11-18 | cao |
| [39] | AccessTrade tích hợp MMP Airbridge (postback) cho chiến dịch app | [Airbridge](https://www.airbridge.io/vi/blog/accesstrade-integration) | 2026-03 | 2026-11-18 | trung bình |
| [40] | Luật Quảng cáo 75/2025: Điều 15a, Điều 20 | [LuatVietnam](https://luatvietnam.vn/thuong-mai/luat-quang-cao-sua-doi-2025-so-75-2025-qh15-404208-d1.html) | 2025-06 | 2026-11-18 | cao |
| [41] | NĐ 342/2025 Điều 3: 11 nhóm sản phẩm đặc biệt | [hethongphapluat](https://hethongphapluat.com/nghi-dinh-342-2025-nd-cp-huong-dan-luat-quang-cao/dieu-3) | 2025-12 | 2026-11-18 | cao |
| [42] | Nghị quyết 173/2024 cấm thuốc lá điện tử | [Đoàn ĐBQH Khánh Hòa](https://daibieunhandan.khanhhoa.gov.vn/Resources/Docs/2026/XIN%20Y%20KIEN%20DU%20THAO%20LUAT/C.HIEN/Luat%20phong%20chong%20tac%20hai%20thuoc%20la/5.BAN%20THUYET%20MINH%20QUY%20PHAM%20HOA%20CHINH%20SACH%20LUAT%20PCTHTL%2030.12.2025.pdf) | 2025-12 | 2026-11-18 | trung bình |
| [43] | Nghị quyết 05/2025: chỉ bên được Bộ Tài chính cấp phép mới quảng cáo crypto | [VnEconomy](https://vneconomy.vn/truy-cuu-trach-nhiem-hinh-su-neu-tu-y-giao-dich-tai-san-ma-hoa-ngoai-he-thong-chinh-thuc.htm) | 2025-09 | 2026-11-18 | trung bình |
| [44] | P2P chỉ hợp pháp trong sandbox của NHNN (NĐ 94/2025) | [VnEconomy](https://vneconomy.vn/khach-hang-duoc-vay-toi-da-100-trieu-dong-moi-nen-tang-p2p-lending.htm) | 2025-07 | 2026-11-18 | trung bình |
| [45] | Luật Kinh doanh bảo hiểm (hợp nhất 2026): điều kiện đại lý, trần hoa hồng | [Cổng Chính phủ](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/31-vbhn-vpqh.pdf) | 2026-03 | 2026-11-18 | cao |
| [46] | Thông tư 67/2023: trần thưởng và hỗ trợ đại lý | [LuatVietnam](https://luatvietnam.vn/bao-hiem/diem-moi-cua-thong-tu-67-2023-tt-btc-ve-kinh-doanh-bao-hiem-563-96146-article.html) | 2023-11 | 2026-11-18 | trung bình |
| [47] | NĐ 147/2024: hiển thị phân loại độ tuổi game trong quảng cáo | [LuatVietnam](https://luatvietnam.vn/linh-vuc-khac/kinh-doanh-tro-choi-dien-tu-tren-mang-883-100134-article.html) | 2024-12 | 2026-11-18 | trung bình |
| [48] | Bất động sản: quảng cáo dự án chưa đủ điều kiện bán có rủi ro vi phạm | [Cổng PBGDPL](https://pbgdpl.gov.vn/noidung/Lists/CauChuyenPL/Attachments/1178/TI%E1%BB%82U%20PH%E1%BA%A8M%20BDS.docx) | unknown | 2026-11-18 | thấp–trung bình |
| [49] | Luật Du lịch 2017 Điều 40: đại lý lữ hành | [hethongphapluat](https://hethongphapluat.com/luat-du-lich-2017/dieu-40) | 2017-06 | 2026-11-18 | cao |
| [50] | Thông tư 44/2024 về quản lý giá vé máy bay | [Hoatieu](https://hoatieu.vn/phap-luat/thong-tu-44-2024-tt-bgtvt-227334) | 2024 | 2026-11-18 | thấp |
| [51] | Điểm mới Luật Quảng cáo sửa đổi 2025 (Điều 15a) | [LuatVietnam](https://luatvietnam.vn/linh-vuc-khac/diem-moi-cua-luat-quang-cao-sua-doi-2025-883-102813-article.html) | 2025 | 2026-11-18 | cao |
| [52] | Dự thảo nghị định xử phạt vi phạm hành chính trong giáo dục (2026-08) | [Tuổi Trẻ](https://cdn2.tuoitre.vn/471584752817336320/2026/8/11/1-td-297-du-thao-nghi-dinh-xpvphc-dt-final-17864481766092049709608.pdf) | 2026-08 | 2026-11-18 | thấp (dự thảo) |
| [53] | Offer thẻ tín dụng RinggitPlus (Malaysia) trên Involve Asia: không ghi cấm cashback | [Involve Asia directory](https://app.involve.asia/directory/ringgit-plus-credit-card-malaysia-affiliate-program) | unknown | 2026-11-18 | thấp (trích đoạn) |

## Bản đồ lỗi thời (staleness)

*Tính bằng `recon_kit staleness` từ ledger claim, ngày 2026-11-18.* Ngưỡng theo pack domain: bức tranh các bên 18 tháng; điều khoản chương trình, mô hình hoa hồng, thanh toán, pháp lý và quảng cáo 12 tháng (pháp lý luôn phải kiểm tra lại tình trạng hiện hành); đối thủ và khả năng API 6 tháng; cấu trúc ngành 36 tháng.

| Claim | Class | Ngày nguồn | Hạn kiểm tra lại | Trạng thái |
|---|---|---|---|---|
| [49] Tourism Law 2017 Art.40: travel agency = selling tour programmes for commission; needs bus | licensing | 2017-06 | 2018-06-01 | **lỗi thời** |
| [19] Agoda Affiliate Lite API: date + occupancy required, returns dailyRate, crossedOutRate, di | api-capability | 2018-01 | 2018-07-01 | **lỗi thời** |
| [4] VN bank campaigns paid fixed VND per eKYC (VPBank 80K, MB Bank 60K) — stale forum figures | commission-model | 2023-01 | 2024-01-01 | **lỗi thời** |
| [18] Agoda affiliate agreement v2023: commission (booking value - taxes) x 4/4.5/5% tiered by m | commission-model | 2023-01 | 2024-01-01 | **lỗi thời** |
| [18] Agoda 6.1(ii)(i) bans rewards in form of e-money or crypto only; no cashback/rebate/loyalt | program-terms | 2023-01 | 2024-01-01 | **lỗi thời** |
| [37] Unica exposes affiliate API (getToken, getCourseList) per third-party WP plugin; no public | api-capability | 2025-02 | 2025-08-01 | **lỗi thời** |
| [47] Decree 147/2024: game age classification must be displayed in advertising | advertising | 2024-12 | 2025-12-01 | **lỗi thời** |
| [35] ELSA on Indoleads (VN GEO): 30-day cookie, 45-day hold, no deeplink, no feed | settlement | 2025-06 | 2026-06-01 | **lỗi thời** |
| [40] Advertising Law 75/2025 (eff. 2026-01-01): Art.15a carrier liable for content; influencer  | advertising | 2025-06 | 2026-06-01 | **lỗi thời** |
| [44] P2P lending legal only inside SBV sandbox (Decree 94/2025), borrowing cap disputed 100m vs | licensing | 2025-07 | 2026-07-01 | **lỗi thời** |
| [36] Gitiho on Indoleads (VN): 30-day cookie, 30-day hold, no promo codes, no deeplink | settlement | 2025-08 | 2026-08-01 | **lỗi thời** |
| [43] Resolution 05/2025/NQ-CP: only MoF-licensed providers may advertise/market crypto-asset se | licensing | 2025-09 | 2026-09-01 | **lỗi thời** |
| [13] ShopBack group profit FY2025 largely from fair-value gains; no vertical revenue split publ | competitor | 2026-04 | 2026-10-01 | **lỗi thời** |
| [15] MoMo Hoàn tiền mua sắm categories retail + travel & transport; finance/insurance not cashb | competitor | 2026-06 | 2026-12-01 | sắp đến hạn |
| [41] Decree 342/2025 Art.3: 11 special product groups (cosmetics, food, infant nutrition, chemi | advertising | 2025-12 | 2026-12-01 | sắp đến hạn |
| [45] Insurance Business Law (consolidated 31/VBHN-VPQH 2026): agency activity by unqualified pe | licensing | 2026-03 | 2027-03-01 | còn mới |
| [12] goshopback.vn live: retail + travel store pages, 'Hoàn tiền đến X%'; no finance/insurance  | competitor | 2026-11 | 2027-05-01 | còn mới |
| [6] Involve Asia: 'Cashback & Loyalty' is a promotion method distinct from 'Incentivized Traff | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [9] Admitad: cashback is a traffic type; advertisers set each source Allowed or Needs approval | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [7] Per-offer variance: cashback allowed on AirAsia/iMobie/Omio/HopeGoo; restricted on Skyscan | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [21] Booking.com official affiliate page routes sign-up to CJ; no rates published | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [24] Traveloka affiliate (Partnerize) official page incl. vi-vn names 'managing a cashback plat | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [28] Trip.com partners: 'up to 7%' headline only; cookie/validation/cashback not stated | commission-model | 2026-11 | 2027-11-01 | còn mới |
| [30] ShopBack confirms Trip.com (and Klook) cashback ~120 days after trip; agency/third-party b | settlement | 2026-11 | 2027-11-01 | còn mới |
| [26] Klook terms secondary only and conflicting (2-20% by category, 7-30 day cookie, cashback l | program-terms | 2026-11 | 2027-11-01 | còn mới |
| [31] Coursera (Impact): 15-45%, 30-day cookie, last click, subscriptions first month only, exis | commission-model | 2026-11 | 2027-11-01 | còn mới |
| [32] edX (Impact): 5% coupon/voucher sites vs 10% others, 60-day cookie, Master's/Boot Camp exc | commission-model | 2026-11 | 2027-11-01 | còn mới |
| [38] Hostinger VN: new customer first purchase only, % by product, volume tiers, refund within  | commission-model | 2026-11 | 2027-11-01 | còn mới |
| [2] AccessTrade pushes Financial Publisher model (loans, cards, bank, securities) and insuranc | player-landscape | 2026-10 | 2028-04-01 | còn mới |
| [1] AccessTrade VN categories: cosmetics, pharma, fashion, electronics, education, travel, fin | player-landscape | 2026-11 | 2028-05-01 | còn mới |

**13/30 claim đang lỗi thời.** Hạn kiểm tra lại sớm nhất là **2018-06-01**. Các claim lỗi thời chủ yếu là thỏa thuận Agoda v.2023, tài liệu API Agoda năm 2018 và số liệu ngân hàng cũ; nên kiểm tra lại các claim này khi có tài khoản publisher. Các claim đối thủ (MoMo, ShopBack) đến hạn kiểm tra lại sớm vì ngưỡng 6 tháng.
