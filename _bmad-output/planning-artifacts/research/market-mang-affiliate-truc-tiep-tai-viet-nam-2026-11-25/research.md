---
title: 'Nghiên cứu market + technical + domain: Mạng affiliate trực tiếp tại Việt Nam'
type: 'market'
topic: 'Mạng affiliate trực tiếp tại Việt Nam (kết nối thẳng nhãn hàng có website riêng, publisher/sale nhận hoa hồng)'
decision: 'Thiết kế trụ cột Mạng affiliate trực tiếp cho PRD prd-Affiliate-2026-11-17: ghi nhận đơn, Chính sách phí, thu tiền nhãn hàng, trả tiền sale, nghĩa vụ pháp lý'
source: 'native run'
status: complete
preset: 'standard'
validation: 'normal'
created: '2026-11-25'
updated: '2026-11-25'
claims_verified: 12
claims_unverified: 18
claims_disputed: 3
---

# Nghiên cứu: Mạng affiliate trực tiếp tại Việt Nam

**Quyết định mà nghiên cứu này phục vụ:** thiết kế trụ cột "Mạng affiliate trực tiếp" cho PRD: cách ghi nhận đơn, Chính sách phí, thu tiền nhãn hàng, trả tiền sale, nghĩa vụ pháp lý.

> Bản tổng hợp từ 10 digest (D1–D5, mỗi hướng 2 vòng); mọi nguồn truy cập ngày 2026-11-25. Đây là nghiên cứu, không phải tư vấn pháp lý. Đoạn ghi *(suy luận)* là kết luận của người tổng hợp, không có nguồn nói thẳng.

## Tóm tắt điều hành

**Nên làm mạng affiliate trực tiếp với S2S làm lõi, thu phí nhãn hàng theo mẫu "thuê bao + %" của các mạng quốc tế, và giữ quy tắc "chỉ chi hoa hồng khi đã nhận tiền nhãn hàng" như Admitad. Nhưng chỉ nên ra mắt sau khi chốt ba điều kiện pháp lý: (1) eKYC sale theo Điều 25 Luật 122/2025; (2) cấu trúc tài khoản trả trước sao cho không thành dịch vụ trung gian thanh toán theo NĐ 52/2024; (3) sửa FR-89, vì thu nhập affiliate nay được xếp là thu nhập kinh doanh (TNCN 5%), không phải thu nhập vãng lai 10%.**

Năm phát hiện quyết định câu trả lời:

1. **Phí và thanh toán.** Không tìm thấy mạng VN nào công bố công khai phí nhãn hàng hay hình thức thanh toán [1][4][19]. Mốc quốc tế cho gói tự phục vụ là thuê bao tháng cộng 2–3,5% giá trị giao dịch [9][12][14]. Trả trước có tiền lệ: Awin cho tài khoản chuyển từ ShareASale nạp tiền [11], Admitad treo hoa hồng publisher ở trạng thái "Awaiting advertiser payment" khi số dư thiếu [16]. Trả sau có tiền lệ: Impact cho Net 30 với tài khoản được duyệt [12].
2. **Tracking.** Safari ITP xóa cookie tạo bằng JavaScript sau 7 ngày không tương tác, và chỉ giữ 24 giờ khi URL có click ID [53]. Nếu lưu click ID bằng cookie, Awin bắt buộc cookie đó do server đặt qua header HTTP [56]. Everflow và Awin đều khuyên S2S [55][56]. Shopify đã bỏ script ở trang Thank you [39][40].
3. **Nền tảng web.** Haravan và Sapo có webhook, API đơn và trường `note_attributes` để gắn `click_id` [23][24][30][31]. Riêng danh sách topic đơn của Haravan chưa công khai [23]. Sapo có topic `refunds/create` [30]. WooCommerce dẫn đầu thị phần, nhưng hai trang thống kê cho số rất khác nhau (58,9% và 74,2%) [50][51].
4. **Pháp lý.** Điều 25 Luật 122/2025 buộc bên cung cấp dịch vụ tiếp thị liên kết xác thực điện tử danh tính người tiếp thị trước khi cấp link [82]. Luật có hiệu lực từ 01/07/2026 [82][84]. CV 7403/CT-TMĐT xếp thu nhập affiliate của cá nhân không theo HĐLĐ là thu nhập kinh doanh, TNCN 5% [90][91]. Báo ngành của Bộ Tài chính cũng xếp như vậy [94]. Nghĩa vụ khấu trừ thay chỉ thấy gắn với nền tảng có cả chức năng đặt hàng lẫn thanh toán [94][97][98].
5. **Link sàn.** Shopee VN có loại đối tác MCN chính thức. Theo bản diễn giải điều khoản, Shopee tự đối soát và trả cho cả MCN lẫn đơn vị thứ cấp [110]. TikTok Shop VN gọi TAP là "Agency bên thứ ba" được chia link cho nhà sáng tạo [118]. Lazada cấm sub-affiliate nếu chưa chấp thuận bằng văn bản [106].

**Lưu ý lớn nhất:** chưa có nguồn nào phân định "tài khoản trả trước cho dịch vụ của chính mạng" với "dịch vụ hỗ trợ thu hộ, chi hộ" phải có giấy phép NHNN [86][87][88]. Cũng chưa có nguồn nào nói một mạng affiliate độc lập có phải khấu trừ thuế thay sale hay không. Hai câu hỏi này cần ý kiến luật sư và công văn hỏi cơ quan thuế trước khi ra mắt.

## D1. Thị trường mạng affiliate VN và cách thu phí

**Quy mô.** Báo Đầu Tư dẫn báo cáo của AccessTrade: thị trường tiếp thị liên kết VN năm 2024 ước đạt 700 triệu – 1 tỷ USD, và affiliate chiếm khoảng 10% doanh số các thương hiệu [8]. Độ tin cậy: trung bình, vì số liệu do chính một mạng tự công bố và đã cũ 22 tháng. Có trang gắn con số này với năm 2025, nhiều khả năng là gán nhầm năm từ cùng nguồn *(chưa có nguồn)*.

**Các mạng chính.** AccessTrade có hơn 200 khách hàng doanh nghiệp, mạnh nhất ở TMĐT [8]. MasOffer và Ecomobi cũng hoạt động tại VN [4][19]. Involve Asia là mạng khu vực Đông Nam Á [7]; nguồn không nói rõ mạng này có hoạt động tại VN.

**Cách thu phí nhãn hàng.**

- Không tìm thấy trang giá nào của AccessTrade, MasOffer hay Ecomobi. Cũng không thấy phí setup, % phí mạng hay phí tối thiểu tháng [1][4][19].
- Involve Asia xác nhận nhãn hàng "thường trả" phí kích hoạt một lần và phí thuê bao tháng, nhưng không nêu mức tiền [6].
- Mâu thuẫn: blog Involve Asia năm 2026 chỉ nêu phí cố định [6], còn CEO Involve Asia năm 2018 nói thêm phần % trên mỗi giao dịch [7]. Có thể mô hình đã đổi, hoặc blog chỉ nêu phần phí cố định.
- Mốc quốc tế, đọc từ trang giá chính thức:
  - Awin UK: £99/tháng + 3,5% mỗi giao dịch, hoặc £199 + 2,5% [9]. Awin US: $99 + 3,5% hoặc $199 + 2,5% (giá khuyến mãi thấp hơn) [10].
  - Impact Starter: $30/tháng + 2,5% doanh thu. Gói Essentials $500/tháng. Phí triển khai ban đầu (onboarding) tính $250/giờ. Hợp đồng 12 tháng [12].
  - Refersion: $39 + 3%, hoặc $199 + 2% [14].
  - Tapfiliate: thuê bao thuần $89–179, không lấy %, tính thêm khi vượt hạn mức click và chuyển đổi [13].
  - Everflow: báo giá riêng, cam kết 6 tháng [15].
- Có hai cơ sở tính phí mạng. Trang giá Awin tính theo % giá trị giao dịch [9]. Bài trợ giúp cho tài khoản chuyển từ ShareASale có ví dụ tính 20% trên hoa hồng [11].

**Hình thức thanh toán của nhãn hàng.**

- VN: không tìm thấy điều khoản công khai nào về đặt cọc, ký quỹ, công nợ hay tạm dừng chiến dịch khi hết tiền [1][2][4].
- Trả trước: với tài khoản Awin chuyển từ ShareASale, mỗi lần nạp tiền (thủ công hoặc tự động) sinh một hóa đơn trả trước. Phí được lập hóa đơn hằng tháng [11]. Admitad trả hoa hồng từ số dư chương trình do nhãn hàng nạp. Thiếu số dư thì hoa hồng của publisher bị treo ở trạng thái "Awaiting advertiser payment" [16].
- Trả sau: Impact cho Net 30 qua chuyển khoản với tài khoản được duyệt [12].
- Chưa thấy số dư tối thiểu hay quy tắc tạm dừng chiến dịch ở Awin [11].

**Chính sách trả publisher tại VN.**

- AccessTrade:
  - chỉ trả trên hoa hồng đã duyệt, ngưỡng 200.000đ mỗi kỳ, phần thiếu cộng dồn sang kỳ sau [1];
  - chạy lệnh trả ngày 18 và 25 hằng tháng [1];
  - publisher phải định danh CCCD, có MST và ký hợp đồng điện tử [1];
  - có chính sách tạm ứng doanh thu (nguồn tự đăng, độ tin cậy thấp) [3];
  - điều khoản cho phép từ chối trả khi publisher vi phạm, và tước quyền lợi nếu publisher ký thẳng với nhãn hàng [2].
- MasOffer: trả từ ngày 20 đến 25 hằng tháng. Đơn chỉ được ghi nhận khi khách thanh toán xong và hết thời gian hoàn trả [4]. Một blog ghi ngưỡng 200.000đ và kênh trả gồm ngân hàng, bưu điện, PayPal (độ tin cậy thấp) [5].
- Ecomobi: trang hướng dẫn thanh toán không có ngưỡng hay kỳ trả [19].
- Không thấy phí rút tiền ở trang chính thức của AccessTrade và MasOffer [1][4].
- Admitad có dịch vụ ứng trước khoản đang chờ cho publisher đã hợp tác trên 6 tháng [17].

**Thuế trên trang các mạng đã cũ.** Trang AccessTrade (không ghi ngày, chân trang 2021) ghi khấu trừ 10% với thu nhập từ 2 triệu đồng [1]. Nguồn năm 2026 dẫn Khoản 2 Điều 50 NĐ 253/2026: ngưỡng 10% nay là 5 triệu đồng/lần [20]. Xem thêm D4.

## D2. Tích hợp với nền tảng web bán hàng

**Haravan.** Đủ dữ kiện nhất.

- Webhook đăng ký qua API, cần scope `wh_api`. Mỗi payload ký HMAC-SHA256 trong header `X-Haravan-Hmacsha256`. Haravan chờ phản hồi 5 giây, gửi lại 19 lần trong 48 giờ, rồi xóa subscription [23].
- Tài liệu công khai không liệt kê đủ topic. Danh sách đầy đủ chỉ hiện trong partner portal sau khi đăng ký callback [23].
- Order API có `note_attributes`, `landing_site`, `landing_site_ref`, `financial_status` (gồm `refunded`, `partially_refunded`) và mảng `refunds` [24].
- Có ScriptTag API, nhưng `display_scope` chỉ có giá trị `all`. Tài liệu không nói script có chạy ở checkout hay trang cảm ơn [25]. Danh mục API không có trang Checkout hay Cart [26].
- Có Partner dashboard và hướng dẫn "Managing app reviews", là dấu hiệu có quy trình duyệt app. Chưa thấy điều kiện hay phí [27]. Có thêm "Private webhook" cấu hình trong admin cửa hàng [28].
- Similarweb ghi nhận 33.759 website dùng Haravan, 85,23% ở VN [29].

**Sapo (Sapo Web).**

- Topic webhook gồm `orders/create`, `orders/updated`, `orders/paid`, `orders/cancelled`, `orders/fulfilled`, `refunds/create` và `app/uninstalled` [30].
- Trang webhook không nhắc tới chữ ký HMAC [30].
- Order có `note_attributes`, `landing_site`, `referring_site`, `source_name`. Không có `landing_site_ref` [31]. Trạng thái hoàn tiền và hủy nằm ở `financial_status`, mảng `refunds`, `cancelled_on` [31].
- ScriptTag chỉ có event `onload` trên storefront. Chưa rõ script có chạy ở checkout không [32].
- Merchant có thể tự cấp API key qua "Ứng dụng riêng" [33].
- Sapo tự công bố hơn 230.000 nhà bán hàng, tính mọi sản phẩm chứ không riêng website [34].

**WooCommerce.**

- Có webhook cấu hình trong admin. Payload được băm bằng secret và đặt vào header [35].
- Topic đơn gồm `order.created`, `order.updated`, `order.deleted`, `order.restored` [37].
- REST API v3 có `meta_data` trên Order và ghi được qua POST/PUT, nên lưu được `click_id` [36].
- Tìm trên wordpress.org không thấy plugin chính thức của AccessTrade *(chưa có nguồn)*. MasOffer có plugin WordPress, nhưng plugin này dành cho publisher, không dành cho nhãn hàng [21].

**Shopify.**

- Script tags, additional scripts và checkout.liquid ở trang Thank you đã bị loại bỏ [39]. Theo một nguồn bên thứ ba, shop không phải Plus bị tự nâng cấp từ 2026-08-26 [40].
- Thay thế là web pixel app, chạy trong sandbox và tôn trọng consent [38]. Sự kiện `checkout_completed` có `checkout.order.id` và `attributes` [42]. Tài liệu không nói pixel có đọc được cookie không [42].
- Từ gói Basic đã dùng được app tùy biến trang Thank you [39].
- REST Admin API là "legacy". App mới nên dùng GraphQL [41].
- Theo một nguồn bên thứ ba, trường `landing_site` đã bị thay bằng `customer_visit` (độ tin cậy thấp) [43].

**Nhanh.vn.** Webhook trạng thái đơn chỉ gửi cho đơn do hệ thống khác đẩy vào Nhanh.vn. Đơn tạo trực tiếp trên Nhanh.vn thì không [44]. Có Open API v3 cho đơn [45]. Vì vậy Nhanh.vn khó dùng làm nguồn đơn qua webhook *(suy luận)*.

**KiotViet.** Public API Retail có webhook ký HMAC-SHA256 qua `X-Hub-Signature`, có payload `order.update` [46]. Trong phần tài liệu đọc được, không thấy Order có trường tùy chỉnh, chỉ có `description` và `saleChannelId` [46]. Bản F&B không có webhook đơn [47]. API và webhook là tính năng trả phí, từ 8.000đ/ngày (độ tin cậy thấp) [48].

**Mẫu tích hợp của mạng VN.** AccessTrade nối với Airbridge bằng link tracking và postback S2S [49]. Không tìm thấy tích hợp công khai AccessTrade–Haravan hay AccessTrade–Sapo [49].

**Thị phần (mâu thuẫn).** AfterShip: WooCommerce 58,9%, Sapo 11,86%, Haravan 10,62%, Shopify 3,70% theo số cửa hàng [50]. WMTips: WooCommerce khoảng 74,2%, Haravan 14,1%, OpenCart 3,1% [51]. Cả hai trang đều trả 403, chỉ đọc được qua đoạn trích tìm kiếm. Độ tin cậy: thấp.

## D3. Tracking và chống gian lận

**Trình duyệt.**

- Chrome giữ cách cho người dùng tự chọn cookie bên thứ ba. Google cho nghỉ hưu Attribution Reporting API vì ít người dùng [52]. Không nên dựa vào API trình duyệt cho attribution *(suy luận)*.
- Safari ITP [53]:
  - xóa cookie tạo bằng JavaScript sau 7 ngày không tương tác;
  - giới hạn còn 24 giờ khi trang đích nhận URL có click ID;
  - cookie đặt qua header HTTP chỉ bị giới hạn 7 ngày khi bị phát hiện CNAME hoặc IP cloaking kiểu bên thứ ba. Kịch bản first-party thì không bị giới hạn.
- Safari 26 gỡ tham số theo dõi (ví dụ gclid, fbclid). Theo Stape, Apple mới xác nhận việc này trong Private Browsing, Mail và Messages [54]. Phạm vi còn đang tranh cãi.

**Phương thức ghi nhận.**

- Everflow khuyên S2S "for the most amount of reliability" và không khuyến khích HTML pixel [55].
- Awin dùng S2S để vượt hạn chế của trình duyệt. Cookie lưu click ID phải đặt qua header HTTP, có cờ HttpOnly và Secure [56].
- Chưa có số liệu định lượng về mức chênh giữa pixel và S2S.

**Trường postback (mẫu Awin).** `merchant`, `amount` (giá trị ròng), `ch` (kênh), `parts` (nhóm hoa hồng), `ref` (mã đơn duy nhất, tối đa 50 ký tự), `cr` (ISO 4217), `vc` (mã giảm giá), `cks` (click ID), `testmode` [56]. Khi ưu tiên phương thức tracking, Awin không tính S2S đến muộn hơn 3 phút so với request phía client, và khuyên gửi trong 2 phút đầu [56].

**Attribution và khử trùng lặp.**

- Last click là mặc định ở Awin, kèm thứ bậc cookie [72]. AccessTrade và MasOffer cũng dùng last click; cookie bị ghi đè khi khách click nguồn khác [1][4]. Impact gọi last click là mặc định của đa số chương trình (bài blog) [73].
- Mẫu khử trùng lặp của Awin [57]:
  - nhãn hàng lưu tham số `source` vào cookie first-party;
  - trang xác nhận gửi `ch` là kênh last click;
  - có bốn chế độ xử lý theo `ch`.
- Cookie window: Awin [70] và Commission Factory [71] cùng gọi 30 ngày là chuẩn ngành. Commission Factory nói phần lớn đơn đến trong 24 giờ – 7 ngày, nhưng không đưa số liệu [71]. Everflow mặc định cửa sổ tối đa 90 ngày [74]. Độ tin cậy: trung bình, vì chỉ đọc qua đoạn trích tìm kiếm.

**Khóa đơn và duyệt.**

- Impact chỉ cho sửa hoặc đảo action trước locking date. Sau đó phải bù bằng chuyển tiền riêng (make-good) [58]. Trả hàng được xử lý bằng cách sửa giá trị đơn [58].
- Impact có hai kiểu khóa: theo số ngày (tối đa 90 ngày), hoặc theo tháng + ngày tính từ cuối tháng [59].
- Awin gọi đây là AVP. Quá hạn mà nhãn hàng chưa xử lý thì đơn tự duyệt. Awin khuyên AVP = thời hạn trả hàng + 7 ngày [60][61].
- Mâu thuẫn về trần AVP của Awin: 67 ngày ở gói Access [60], bảng cũ trên wiki cũng quy đổi tối đa 67 ngày; nhưng một bài support khác ghi 60 ngày [61].

**Xác thực postback.**

- TUNE: whitelist IP theo offer. Với nhãn hàng có IP động, dùng `security_token` trong URL. Postback thiếu token bị từ chối [63][64].
- Everflow: whitelist IP và domain theo nhãn hàng, mặc định tắt, bật theo offer [65]. Webhook dùng dải IP hoặc shared secret [66].
- Admitad: `postback_key` bí mật [68]. Bước tự đối soát (revision) ký HMAC-SHA1 [69].
- Conversion API của Impact [62] và API của Partnerize [67] dùng HTTP Basic Auth.
- Awin khuyên dùng Conversion API có xác thực, thay cho endpoint `sread.php` không có tham số xác thực [56].

**Gian lận.**

- Everflow [75]:
  - CTC dưới 5 giây là cờ đỏ cho coupon poaching (mức nền của TMĐT là 10–30 phút);
  - chuyển đổi đến sau hơn 24 giờ là dấu hiệu click stuffing;
  - CVR vượt chuẩn kênh là dấu hiệu đơn ảo hoặc tăng đột biến;
  - cờ proxy có dương tính giả, nên để "Fail Traffic" 1–2 tuần rồi mới chặn;
  - hoàn tiền phải rà thủ công hằng tuần.
- Trang tổng quan của Everflow lại dùng ngưỡng CTC 15 giây [76]. Ngưỡng phụ thuộc loại traffic.
- Awin có khoảng 15 chuyên viên tuân thủ, nhưng không công bố cách phát hiện [77].
- AppsFlyer dùng CTIT, nhưng đó là bối cảnh app [78].
- Vụ cookie stuffing eBay: Hogan bị kết án 5 tháng tù năm 2014 [79], Dunning 15 tháng [80].
- Chưa có nguồn cho brand bidding, typosquatting hay rò mã giảm giá.

## D4. Pháp lý Việt Nam

**Luật TMĐT 122/2025/QH15 (hiệu lực 01/07/2026)** [82][84].

- Điều 25 [82]. Bên cung cấp dịch vụ tiếp thị liên kết phải:
  - xác thực điện tử danh tính người tiếp thị liên kết trước khi tạo link hoặc mã; người nước ngoài xác thực bằng giấy tờ hợp pháp;
  - từ chối hàng cấm kinh doanh, hàng đa cấp không giấy chứng nhận, hàng đã bị công khai vi phạm, và khi cơ quan có thẩm quyền yêu cầu;
  - ngăn chặn và gỡ link tới hàng vi phạm;
  - cung cấp thông tin cho cơ quan quản lý TMĐT khi được yêu cầu.
- Điều 26 đặt nghĩa vụ song song lên người tiếp thị: cung cấp thông tin để xác thực, từ chối nội dung vi phạm, gỡ link [83].
- Phạm vi:
  - Định nghĩa dịch vụ tiếp thị liên kết gắn với link "được liên kết với nền tảng thương mại điện tử" [81].
  - "Nền tảng TMĐT" gồm cả loại "kinh doanh trực tiếp", tức nền tảng do tổ chức tự lập để tự bán hàng [81].
  - Vì vậy, link trỏ về website riêng của nhãn hàng nhiều khả năng vẫn thuộc Điều 25 *(suy luận)*.

**NĐ 248/2026/NĐ-CP (hiệu lực 01/07/2026)** [85].

- Bản dịch đọc được không có chương riêng về affiliate [85].
- Việc xác thực người bán và người livestream lùi tới 01/01/2027, nhưng nghị định không nhắc affiliate [85]. Trong Luật 122 không thấy mốc lùi [82]. Như vậy, nghĩa vụ eKYC sale có thể đã áp dụng từ 01/07/2026. Đây là niềm tin chưa kiểm chứng.
- Nền tảng trung gian xác thực người bán bằng họ tên, ngày sinh và số định danh. Đây là tham chiếu gần nhất cho eKYC sale, không phải quy định dành cho affiliate [85].
- Chỉ nền tảng trung gian, mạng xã hội và nền tảng tích hợp phải đăng ký với Bộ Công Thương. Không thấy loại đăng ký riêng cho mạng affiliate [85].

**Thanh toán (NĐ 52/2024/NĐ-CP).**

- Ví điện tử và "hỗ trợ thu hộ, chi hộ" là dịch vụ trung gian thanh toán, phải có giấy phép NHNN [86][87][88].
- Vốn tối thiểu 50 tỷ đồng, an toàn hệ thống cấp độ 3 [88].
- Cung ứng dịch vụ trung gian thanh toán khi chưa có giấy phép là hành vi bị cấm [86].
- NĐ 52 đã có văn bản hợp nhất năm 2026, nhưng chưa đọc được nội dung sửa đổi [89].
- Chưa tìm thấy văn bản, công văn hay bình luận nào về số dư trả trước cho dịch vụ quảng cáo hay affiliate [86][88].
- Niềm tin chưa kiểm chứng: trả trước có thể không cần phép nếu đồng thời:
  - tiền chỉ dùng trả dịch vụ của chính mạng;
  - mạng ghi doanh thu và xuất hóa đơn;
  - mạng trả sale như chi phí của mình theo hợp đồng riêng.

**Thuế.**

- CV 7403/CT-TMĐT ngày 06/10/2026 [90][91][94]:
  - thu nhập affiliate không theo HĐLĐ, nhận từ nền tảng hoặc nhãn hàng, là thu nhập kinh doanh, TNCN 5% [90][91][94];
  - nếu có HĐLĐ thì tổ chức trả thu nhập khấu trừ như tiền lương [90].
- Ngưỡng 10% từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho thu nhập tiền lương, tiền công vãng lai [20][95][96].
- Shopee đã đổi từ khấu trừ 10% TNCN sang 5% GTGT + 5% TNCN từ 10/2026 [93][94]. Hỏi đáp của Bộ Tài chính cũng nêu mức 10% trước 01/10/2026 và 5% sau đó (chỉ đọc qua đoạn trích tìm kiếm) [22].
- Ai phải khấu trừ thay:
  - nghĩa vụ chỉ thấy gắn với chủ quản nền tảng có chức năng đặt hàng trực tuyến và chức năng thanh toán [94][97][98];
  - nền tảng không đủ hai chức năng thì hộ hoặc cá nhân tự khai [97][98];
  - Luật QLT 108/2025 và NĐ 252/2026 có hiệu lực 01/07/2026 [99];
  - không tìm thấy quy định nào buộc mạng affiliate độc lập khấu trừ thay. Mạng chỉ cấp link và trả hoa hồng thì nhiều khả năng không thuộc diện này *(suy luận)*.
- Chứng từ chi phí [92]:
  - sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn;
  - sale dưới ngưỡng chịu thuế GTGT thì doanh nghiệp dùng chứng từ thanh toán và bảng kê;
  - mua từ một bên từ 5 triệu đồng/ngày phải trả không dùng tiền mặt.
- Mâu thuẫn và điểm chưa rõ:
  - NĐ 117/2025 (sàn khấu trừ thay) có dự thảo đề xuất bãi bỏ. Tình trạng hiệu lực sau 01/07/2026 chưa rõ [100][98].
  - Ngưỡng miễn 500 triệu đồng/năm chỉ thấy trong nguồn chất lượng thấp [18][101].
  - Bài của Ecomobi tự mâu thuẫn về mức 7% [18].
- Chưa có hướng dẫn mạng phải xuất hóa đơn cho nhãn hàng trên tổng tiền hay chỉ trên phí.

**Quảng cáo.** Luật 75/2025/QH15 có hiệu lực 01/01/2026, có NĐ 342/2025 hướng dẫn [103]. Luật bổ sung khái niệm "người chuyển tải sản phẩm quảng cáo" và Điều 15a [102]:

- người chuyển tải có quyền được người quảng cáo cung cấp thông tin trung thực;
- người chuyển tải phải tuân thủ luật bảo vệ người tiêu dùng, nộp thuế, và chịu trách nhiệm khi nội dung không đạt;
- người có ảnh hưởng phải xác minh người quảng cáo, không giới thiệu sản phẩm chưa dùng, và phải thông báo việc quảng cáo.

**Dữ liệu cá nhân.** Luật Bảo vệ dữ liệu cá nhân và NĐ 356/2025 có hiệu lực 01/01/2026 [104]. NĐ 330 quy định xử phạt [105].

- Ảnh CCCD và thông tin tài khoản ngân hàng là dữ liệu nhạy cảm [104].
- Sự đồng ý phải rõ ràng, kiểm chứng được [104].
- Doanh nghiệp nhỏ được miễn hồ sơ đánh giá tác động trong 5 năm từ 01/01/2026, nhưng mất miễn trừ nếu trực tiếp xử lý dữ liệu nhạy cảm hoặc xử lý từ 100.000 chủ thể trở lên [104].

## D5. Điều khoản sàn về kênh affiliate cấp 2

**Lazada VN** (bản 24/04/2023, chưa xác nhận còn hiện hành) [106].

- Mặc định là cấm. Khoản 17 cho thuê "Bên Liên Kết Thứ Cấp" nếu khai báo, được chấp thuận trước bằng văn bản, và gắn tham số theo dõi riêng cho từng bên. Publisher chính chịu trách nhiệm [106]. Bản tiếng Anh có cùng cơ chế [107].
- Khoản 43(11): không dùng kênh thứ cấp khi chưa có đồng ý bằng văn bản [106].
- Khoản 50: chỉ quảng bá ưu đãi đã được duyệt, cấm quảng cáo "ưu đãi hoàn lại" [106].
- Khoản 27(2): đơn do thông đồng giữa affiliate và nhà bán là không hợp lệ [106].
- Khoản 67: bên thứ ba không được xem tỷ lệ hoa hồng hay báo cáo khi chưa có đồng ý bằng văn bản [106].
- AccessTrade tự công bố đã ký hợp tác chiến lược với Lazada [108].

**Shopee VN** (bài trợ giúp 206429, cập nhật 15/09/2026) [110].

- MCN là một trong 5 loại đối tác. Chỉ doanh nghiệp và hộ kinh doanh được làm MCN [110].
- Điều kiện (bản diễn giải): mạng lưới ít nhất 10 KOL/KOC, và đã làm ít nhất một phiên livestream nhiều thương hiệu [110].
- Shopee tự đối soát và trả cho cả MCN lẫn đơn vị thứ cấp. MCN nhận "MCN Management Fee" và "Campaign Service Fee" [110]. Hệ thống MCN cho MCN đặt mức chia thu nhập với nhà sáng tạo [112].
- Hồ sơ gửi về affiliate.mcn@shopee.com. Shopee phản hồi trong 7 ngày làm việc [111].
- Rủi ro nếu phát lại link mà không có tư cách MCN [110]:
  - cấm chuyển nhượng quyền (Điều 13.5);
  - cấm dùng công cụ ngoài Shopee để sửa link (Điều 3.29);
  - cấm nhiều tài khoản trên một thiết bị (Điều 3.14.5);
  - cấm đăng link sàn đối thủ, có nêu TikTok và Lazada (Điều 3.27).
- Điều khoản trên shopee.vn (bản 01/12/2025) trả lỗi 503, chưa đọc được [109].
- Ở Singapore, MCN chỉ theo lời mời [113] và có "MCN Model Link" riêng [114]. Ở VN có kênh nộp hồ sơ mở [111].

**TikTok Shop VN.**

- TAP là "Agency bên thứ ba". TAP lập chiến dịch và "chia sẻ link sản phẩm với Nhà Sáng Tạo" [118]. Ecomobi mô tả TAP tương tự [119].
- Chưa có trang chính thức tại VN nêu điều kiện đăng ký TAP hay cách TAP nhận phí.
- Theo nguồn bên thứ ba, nhà sáng tạo được tham gia nhiều TAP cùng lúc nhưng chỉ gắn với một MCN [121].

**Các mạng VN đi đường nào.** AccessTrade tự công bố nhận giải "Outstanding Omni-Channel MCN" của Shopee [115], đối tác TAP [116] và MCN của TikTok Shop [117]. Ecomobi tự nhận là Shopee MCN [120]. Chưa có xác nhận từ phía sàn.

## Sản phẩm 1: Mạng affiliate × cách thu phí × thanh toán × cookie × thời gian duyệt × chính sách trả publisher

| Mạng | Cách thu phí nhãn hàng | Hình thức thanh toán của nhãn hàng | Cookie | Thời gian duyệt | Chính sách trả publisher |
|---|---|---|---|---|---|
| AccessTrade (VN) | ? | ? | Theo chiến dịch (ví dụ 30 ngày), last click [1] | Đa số chiến dịch lên đơn trong 24–48 giờ. Chiến dịch lớn đối soát 2–3 tháng [1] | Ngày 18 và 25. Ngưỡng 200.000đ. Cần CCCD, MST, hợp đồng điện tử. Trang ghi khấu trừ 10% từ 2 triệu (có thể cũ) [1]. Có tạm ứng [3] |
| MasOffer (VN) | ? | ? | ?, last click [4] | Sau khi khách thanh toán và hết thời gian hoàn trả [4] | Ngày 20–25 [4]. Ngưỡng 200.000đ (blog) [5] |
| Ecomobi (VN) | ? | ? | ? | ? | ? (trang không có số liệu) [19] |
| Involve Asia (SEA) | Phí kích hoạt + thuê bao tháng [6]. Năm 2018 thêm % giao dịch [7] | ? | ? | ? | ? |
| Awin | £99 + 3,5% hoặc £199 + 2,5% [9]. US $99/$199 [10]. Có ví dụ 20% trên hoa hồng [11] | Trả trước (nạp tiền, tự nạp) với tài khoản từ ShareASale; phí lập hóa đơn tháng [11] | 30 ngày "chuẩn ngành", nhãn hàng tự đặt [70] | AVP tự duyệt, tối đa 67 ngày ở gói Access [60] | ? |
| Impact | $30 + 2,5% (Starter); $500/tháng (Essentials); triển khai ban đầu $250/giờ [12] | Thẻ, ACH; Net 30 cho tài khoản được duyệt; hợp đồng 12 tháng [12] | ? | Khóa tối đa 90 ngày [59] | ? |
| Refersion | $39 + 3% hoặc $199 + 2% [14] | Thuê bao [14] | ? | ? | ? |
| Tapfiliate | $89–179/tháng, 0%, tính thêm khi vượt hạn mức [13] | Thuê bao [13] | ? | ? | ? |
| Admitad | ? | Trả trước bằng số dư chương trình [16] | ? | ? | Hoa hồng chỉ rút được khi nhãn hàng đã nạp đủ [16]. Ứng trước cho publisher trên 6 tháng [17] |
| Everflow | Báo giá riêng, cam kết 6 tháng [15] | ? | Cửa sổ mặc định tối đa 90 ngày [74] | ? | ? |

## Sản phẩm 2: Nền tảng web × khả năng tích hợp

| Nền tảng | Kho app | Webhook đơn / hoàn tiền | API đơn | Chèn script ở checkout | Thuộc tính đơn tùy chỉnh | Công sức ước tính *(suy luận)* | Thị phần |
|---|---|---|---|---|---|---|---|
| Haravan | Có partner portal, có dấu hiệu duyệt app; chưa rõ điều kiện, phí [27] | Có, ký HMAC-SHA256; topic đơn và hoàn tiền không công khai [23] | Có; `financial_status` refunded, mảng `refunds` [24] | ? ScriptTag chỉ có `all`/`onload` [25] | `note_attributes`, `landing_site_ref` [24] | Trung bình: app OAuth, xác minh HMAC, chờ duyệt app | 10,62% [50] hoặc 14,1% [51]; khoảng 33,8 nghìn site toàn cầu, 85% ở VN [29] |
| Sapo Web | Có "Sapo App" [30]; có Private Apps [33] | Có `orders/*` và `refunds/create`; không thấy HMAC [30] | Có [31] | ? ScriptTag `onload` trên storefront [32] | `note_attributes`, `landing_site`; không có `landing_site_ref` [31] | Trung bình: thêm bước đối chiếu đơn qua API vì không thấy chữ ký | 11,86% [50] |
| WooCommerce | Thư mục plugin wordpress.org [21] | `order.created/updated/deleted/restored`, có băm secret; không thấy topic hoàn tiền riêng [35][37] | REST v3 [36] | ? (hook PHP chưa kiểm chứng) | `meta_data` [36] | Thấp–trung bình: plugin PHP, server tự đặt cookie | 58,9% [50] hoặc 74,2% [51] |
| Shopify | ? (App Store chưa kiểm chứng) | ? (chưa kiểm chứng) | GraphQL Admin; REST là legacy [41] | Không có script ở Thank you [39]; thay bằng web pixel `checkout_completed` [38][42] | `attributes` trong pixel [42]; `landing_site` có thể đã bị thay [43] | Cao: web pixel extension, GraphQL, duyệt app | 3,70% [50] |
| KiotViet (Retail) | API trả phí [48] | `order.update`, ký HMAC; F&B không có webhook đơn [46][47] | Có [46] | Không áp dụng (POS) | Chỉ thấy `description`, `saleChannelId` [46] | Trung bình; khó gắn `click_id`, nên dùng file hoặc cổng | ? |
| Nhanh.vn | ? | Chỉ cho đơn do hệ thống ngoài đẩy vào [44] | Open API v3 [45] | ? | ? | Cao hoặc không khả thi qua webhook | ? |
| Pancake, Bizfly, OpenCart | ? | ? | ? | ? | ? | ? | OpenCart 3,1% [51] |

## Sản phẩm 3: Checklist pháp lý để mở mạng affiliate tại VN

1. **eKYC sale trước khi cấp link hoặc mã.** Căn cứ: Điều 25.1.a Luật 122/2025 [82]; Điều 26.1.a buộc sale cung cấp thông tin [83]. Trường tối thiểu tham chiếu NĐ 248 Điều 18.1.a: họ tên, ngày sinh, số định danh [85]. Người nước ngoài xác thực bằng giấy tờ hợp pháp [82].
2. **Sàng lọc nhãn hàng và sản phẩm khi tiếp nhận.** Từ chối hàng cấm, hàng đa cấp không giấy chứng nhận, hàng đã bị công khai vi phạm trên Hệ thống quản lý TMĐT, và khi cơ quan có thẩm quyền yêu cầu. Căn cứ: Điều 25.1.b [82].
3. **Quy trình gỡ link vi phạm**, khi tự phát hiện hoặc theo yêu cầu. Căn cứ: Điều 25.2.a [82]; Điều 26.2 với sale [83].
4. **Cung cấp thông tin hoạt động affiliate cho cơ quan quản lý TMĐT khi được yêu cầu.** Căn cứ: Điều 25.2.b [82]. Với nền tảng, NĐ 248 đặt thời hạn xử lý yêu cầu là 24 giờ; có thể dùng làm mốc SLA [85] *(suy luận)*.
5. **Rà xem có phải đăng ký hay thông báo với Bộ Công Thương không.** NĐ 248 chỉ buộc nền tảng trung gian, mạng xã hội và nền tảng tích hợp đăng ký. Không thấy loại riêng cho mạng affiliate [85]. Độ tin cậy: trung bình, vì một phần nghị định chưa đọc được.
6. **Phân loại thuế thu nhập của sale.** Thu nhập không theo HĐLĐ là thu nhập kinh doanh, TNCN 5% [90][91][94]. Mức 10% từ 5 triệu đồng/lần chỉ dành cho tiền công vãng lai [20][95][96].
7. **Xác định nghĩa vụ khấu trừ thay.** Nghĩa vụ chỉ thấy gắn với nền tảng có chức năng đặt hàng và thanh toán [94][97][98]. Mạng độc lập chưa có nguồn. Cần công văn hỏi cơ quan thuế.
8. **Chứng từ chi phí khi trả sale.** Sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn. Sale dưới ngưỡng chịu thuế GTGT thì dùng bảng kê và chứng từ thanh toán. Từ 5 triệu đồng/ngày phải chuyển khoản [92].
9. **Cấu trúc tài khoản trả trước của nhãn hàng.** Không được cung ứng ví điện tử hay thu hộ, chi hộ khi chưa có giấy phép NHNN [86][87]. Vốn tối thiểu 50 tỷ đồng nếu xin phép [88]. Cần ý kiến luật sư bằng văn bản.
10. **Hóa đơn GTGT cho nhãn hàng.** Chưa có hướng dẫn xuất trên tổng tiền hay trên phí. Cần hỏi tư vấn thuế. Tiền lệ: Awin lập hóa đơn cho mỗi lần nạp tiền [11].
11. **Dữ liệu cá nhân của sale.** Ảnh CCCD và tài khoản ngân hàng là dữ liệu nhạy cảm. Phải có đồng ý rõ ràng [104]. Mạng trực tiếp xử lý dữ liệu nhạy cảm nên mất miễn trừ, tức là phải lập hồ sơ đánh giá tác động [104] *(suy luận)*. Có chế tài xử phạt [105].
12. **Điều khoản quảng cáo cho sale.** Sale nhiều khả năng là người chuyển tải sản phẩm quảng cáo *(suy luận)*. Nhãn hàng phải cung cấp thông tin trung thực. Người có ảnh hưởng phải thông báo việc quảng cáo [102][103].
13. **Link sàn chỉ qua kênh được phép.** Đăng ký MCN Shopee [110][111], TAP TikTok Shop [118], hoặc xin chấp thuận bằng văn bản của Lazada [106].

## Sản phẩm 4: Thông số mặc định đề xuất

**Cookie window.**

- Mặc định 30 ngày, cấu hình được theo chiến dịch.
- Căn cứ: Awin và Commission Factory gọi 30 ngày là chuẩn ngành [70][71]; AccessTrade cấu hình theo chiến dịch, ví dụ 30 ngày [1].
- Trần cấu hình 90 ngày, theo mặc định của Everflow [74].
- Độ tin cậy: trung bình. Chưa có số liệu theo ngành.

**Attribution và khử trùng lặp.**

- Giữa các sale trong mạng: last click, chỉ tính post-click [72][1][4].
- Giữa các mạng: nhãn hàng gửi kênh last click trong trường `channel` (mẫu `ch` của Awin) [57]. Nếu `channel` khác mạng mình thì ghi nhận đơn nhưng không trả hoa hồng.
- Plugin lưu tham số nguồn vào cookie first-party `source` như ví dụ của Awin [57].
- Khi không có thông tin nguồn, Awin mặc định nhận đơn về mình [57]. Với nhãn hàng VN, nên cho họ tự chọn hành vi này trong hợp đồng *(suy luận)*.

**Lưu `click_id`.**

1. Server của nhãn hàng (hoặc plugin chạy phía server) đặt cookie first-party qua header HTTP, có cờ HttpOnly và Secure [56]. Không đặt bằng JavaScript, vì ITP giới hạn 7 ngày hoặc 24 giờ [53]. Không dùng CNAME trỏ về IP của mạng, vì sẽ bị giới hạn 7 ngày [53].
2. Ghi `click_id` vào đơn: `note_attributes` (Haravan, Sapo) [24][31], `meta_data` (WooCommerce) [36], `attributes` qua pixel (Shopify) [42].
3. Dự phòng: tách `click_id` từ `landing_site` / `landing_site_ref` của đơn [24][31] *(suy luận; chưa kiểm chứng trường này giữ tham số qua nhiều phiên)*.
4. Đặt tên tham số riêng, không dùng tên phổ biến như gclid hay fbclid. Lý do: Safari đang gỡ các tham số theo dõi phổ biến [54] *(suy luận)*.

**Các trường của postback.** Dựa trên Awin [56], cộng trường trạng thái theo mẫu sửa action của Impact [58]:

- `brand_id`, `campaign_id`;
- `click_id` (như `cks`);
- `order_id`: duy nhất, khóa khử trùng lặp, tối đa 50 ký tự (như `ref`);
- `amount`: giá trị hàng ròng;
- `currency` (ISO 4217);
- `commission_group` (như `parts`);
- `voucher_code` (như `vc`);
- `channel` (như `ch`);
- `items` (như `bd[n]`);
- `status`: pending, approved, cancelled, refunded, partially_refunded;
- `event_time`, `sent_at`;
- `test` (như `testmode`);
- `signature` *(suy luận)*.

**Cơ chế xác thực postback.**

- Bắt buộc: token bí mật theo nhãn hàng. Postback thiếu token thì từ chối [64][68].
- Khuyến nghị: chữ ký HMAC-SHA256 trên `brand_id|order_id|amount|click_id|sent_at`, từ chối nếu `sent_at` lệch quá xa *(suy luận)*. Tiền lệ: Admitad ký HMAC-SHA1 ở bước revision [69]; Haravan [23] và KiotViet [46] ký HMAC-SHA256 cho webhook.
- Tùy chọn: IP allowlist theo chiến dịch, mặc định tắt [65]. Nhãn hàng có IP động thì dùng token [63].
- API gửi lô đơn: API key hoặc Basic Auth [62][67].
- Webhook của nền tảng: xác minh HMAC của Haravan [23], WooCommerce [35], KiotViet [46]. Với Sapo, đối chiếu lại qua API đơn vì không thấy chữ ký [30][31] *(suy luận)*.
- Phản hồi webhook dưới 5 giây và theo dõi subscription. Haravan xóa subscription sau 19 lần lỗi [23].

**Thời hạn khóa và duyệt đơn.**

- Thời hạn khóa = thời hạn trả hàng của nhãn hàng + 7 ngày [60]. Trần 90 ngày [59]. Chiến dịch lớn ở VN đối soát mất 2–3 tháng [1], tức là sát trần này *(suy luận)*.
- Hết hạn mà nhãn hàng chưa xử lý thì tự duyệt, như AVP của Awin [60]. Cho nhãn hàng bật hoặc tắt.
- Trước khi khóa: sửa giá trị đơn khi trả hàng [58]. Sau khi khóa: điều chỉnh bằng giao dịch bù trừ riêng [58].
- Độ tin cậy: trung bình. Trần AVP của Awin đang mâu thuẫn [60][61].

**Biểu phí khởi điểm.** *(Suy luận, dựa trên mốc quốc tế, vì VN không công khai.)*

- Phí mạng thu nhãn hàng: chọn một cơ sở cho mỗi hợp đồng, hoặc 3% GMV (giữa 2–3,5% của Awin, Impact, Refersion [9][12][14]), hoặc 20% trên hoa hồng (ví dụ của Awin [11]).
- Thuê bao tháng: gói khởi điểm 0đ. Gói tăng trưởng có thuê bao để đổi lấy % thấp hơn, giống bậc Access/Accelerate của Awin [9].
- Phí setup: 0đ cho tự phục vụ. Tích hợp riêng tính theo giờ, như Impact $250/giờ [12].
- Phí sale: 0đ, vì không thấy mạng VN nào thu phí rút [1][4].
- Ngưỡng chi trả sale: 200.000đ [1][5]. Kỳ chi: 1–2 kỳ mỗi tháng [1][4].

## Sản phẩm 5: Kiểu gian lận × tín hiệu × biện pháp × nguồn

| Kiểu gian lận | Tín hiệu phát hiện | Biện pháp | Nguồn |
|---|---|---|---|
| Coupon poaching (chèn click ngay trước checkout) | CTC dưới 5 giây, trong khi mức nền của TMĐT là 10–30 phút | Ngưỡng CTC tối thiểu để tự từ chối; cảnh báo CTC | [75] |
| Bot, chuyển đổi tự động | CTC dưới 15 giây; có chuyển đổi mà thiếu sự kiện phễu; nhiều thêm giỏ nhưng 0 checkout | CTC tối thiểu 15 giây; so phễu theo sale | [76][75] |
| Click stuffing / cookie stuffing | Chuyển đổi đến hơn 24 giờ sau click; trên 30% chuyển đổi của chiến dịch đến sau 24 giờ | Ngưỡng CTC tối đa; cảnh báo tỷ lệ click không hợp lệ | [75][76] |
| Cookie stuffing (vụ thật) | Không có tín hiệu kỹ thuật trong nguồn | Khởi kiện; truy tố hình sự | [79][80] |
| Proxy, IP ẩn danh | Tỷ lệ click gắn cờ proxy cao; có dương tính giả | Để "Fail Traffic" 1–2 tuần rồi mới chặn | [75] |
| Đơn ảo, tăng đột biến | CVR vượt chuẩn kênh (Social 1–3%, Coupon 5–15%, Email 10–25%) | Cảnh báo CVR theo loại traffic | [75] |
| Tự mua, hoàn hủy cao | Hoàn tiền dồn vào vài sale, nhất là sau khuyến mãi | Rà hằng tuần; thời hạn khóa dài hơn thời hạn trả hàng | [75][60] |
| Thông đồng sale với nhà bán | Đơn do sale và nhà bán phối hợp tạo | Coi là đơn không hợp lệ, thu hồi hoa hồng | [106] |
| Nhiều tài khoản một người | Nhiều tài khoản trên cùng thiết bị | Một danh tính một tài khoản; dùng eKYC để đối chiếu *(suy luận)* | [110][82] |
| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | Token, IP allowlist, chữ ký HMAC | [63][64][65][69] |
| Extension trình duyệt cướp attribution | Chưa có tín hiệu cụ thể | Bắt khai báo extension; trạng thái "Soft Click" | [72] |
| Brand bidding, typosquatting, rò mã | Không có nguồn | Cấm trong điều khoản sale *(suy luận)* | ? |

## Bảng thuật ngữ ngành

| Thuật ngữ | Nghĩa |
|---|---|
| MCN | Multi-Channel Network: mạng lưới quản lý nhiều nhà sáng tạo. Ở Shopee VN, đây là một loại đối tác affiliate chính thức [110] |
| TAP | TikTok Affiliate Partner: agency bên thứ ba lập chiến dịch và chia link cho nhà sáng tạo [118] |
| S2S | Server-to-server: máy chủ nhãn hàng gửi chuyển đổi thẳng tới máy chủ mạng, không qua trình duyệt [55] |
| Postback | Lời gọi HTTP báo một chuyển đổi, mang click ID và thông tin đơn [55][56] |
| click_id | Mã định danh một lượt click, gắn vào URL trang đích rồi trả về cùng đơn (Awin gọi là `awc`) [56] |
| ITP | Intelligent Tracking Prevention của Safari: giới hạn cookie và bộ nhớ ghi bằng script [53] |
| Link decoration | Gắn click ID vào tham số URL; ITP rút hạn cookie JS còn 24 giờ khi phát hiện [53] |
| AVP / locking date | Auto-Validation Period (Awin) / ngày khóa (Impact): hạn để nhãn hàng duyệt hoặc hủy đơn; sau mốc này đơn tự duyệt hoặc không sửa được nữa [60][59] |
| Make-good | Khoản bù trừ riêng khi cần điều chỉnh đơn đã khóa [58] |
| Override / network fee | Phí mạng thu trên hoa hồng hoặc trên giá trị giao dịch, ngoài hoa hồng của publisher [9][11] |
| Program balance | Số dư chương trình do nhãn hàng nạp trước, dùng trả hoa hồng [16] |
| Net 30 | Trả sau trong 30 ngày kể từ hóa đơn [12] |
| CVR | Tỷ lệ chuyển đổi [75] |
| CTIT / CTC | Click-to-install time (app) / click-to-conversion time (web): thời gian từ click tới chuyển đổi, dùng phát hiện gian lận [78][75] |
| Cookie stuffing | Đặt cookie affiliate lên trình duyệt người dùng mà họ không click thật [79] |
| Coupon poaching | Chèn click affiliate ngay trước checkout để cướp hoa hồng [75] |
| Sub-affiliate / Bên Liên Kết Thứ Cấp | Affiliate cấp 2, hoạt động dưới một affiliate chính [106] |
| Last click | Quy tắc trả hoa hồng cho nguồn click cuối cùng trước khi mua [72] |
| Dedup | Khử trùng lặp: tránh trả hai lần cho một đơn, giữa các mạng hoặc giữa các sale [57] |
| Thu hộ, chi hộ | Dịch vụ trung gian thanh toán phải có giấy phép NHNN theo NĐ 52/2024 [87] |
| eKYC | Xác thực điện tử danh tính, bắt buộc với người tiếp thị liên kết theo Điều 25 Luật 122/2025 [82] |
| Người chuyển tải sản phẩm quảng cáo | Người trực tiếp quảng cáo, khuyến nghị sản phẩm, theo Luật 75/2025 [102] |

## Kết hợp các hướng

1. **Thuế (D4) × chính sách trả tiền của mạng VN (D1).** Trang AccessTrade vẫn ghi khấu trừ 10% từ 2 triệu đồng [1]. Luật nay đã đổi theo hai cách:
   - ngưỡng vãng lai lên 5 triệu đồng/lần [20];
   - thu nhập affiliate bị xếp là thu nhập kinh doanh, TNCN 5% [90].

   Hệ quả: không nên chép cách khấu trừ của đối thủ. FR-89 hiện theo mức 10%/5 triệu, tức là đúng ngưỡng NĐ 253 nhưng sai cách phân loại thu nhập *(suy luận)*.
2. **Tài khoản trả trước (D4) × mốc trả trước quốc tế (D1).** Mẫu Admitad là nhãn hàng nạp tiền, hoa hồng publisher chờ nhãn hàng trả [16]. Mẫu này rất gần với định nghĩa "thu hộ, chi hộ": tính kết quả và "thực hiện thanh toán cho các bên có liên quan" [87] *(suy luận)*. Mẫu Awin (mỗi lần nạp sinh hóa đơn trả trước [11]) gần hơn với "trả trước dịch vụ của chính mình". Ở VN nên đi theo mẫu Awin: mạng xuất hóa đơn khi nhận tiền, rồi trả sale bằng tiền của chính mạng theo hợp đồng riêng. Quy tắc "chỉ chi khi đã nhận tiền" vẫn giữ được, vì đó là điều kiện trong hợp đồng sale, không phải chuyển tiền hộ *(suy luận; chưa có nguồn pháp lý xác nhận)*.
3. **ITP (D3) × khả năng chèn script ở checkout (D2).** Trên Safari, cookie JS chỉ sống 7 ngày không tương tác, hoặc 24 giờ khi có click ID trong URL [53]. Trong khi đó, ScriptTag của Haravan và Sapo chỉ chạy `onload` trên storefront, chưa rõ có chạy ở checkout không [25][32]. Shopify thì đã bỏ script ở Thank you [39]. Vì vậy, mã nhúng JS không thể bảo đảm cookie window 30 ngày trên Safari *(suy luận)*. Nền nên là:
   - webhook đơn kèm `click_id` trong `note_attributes` [24][31];
   - hoặc tách `click_id` từ `landing_site` [24][31] (chưa kiểm chứng trường này giữ được tham số).

   Với WooCommerce, server tự đặt được cookie qua header [56] *(suy luận về khả năng của plugin PHP)*.
4. **MCN/TAP (D5) × Điều 25 và thuế (D4).** Với MCN, Shopee tự đối soát và trả cho đơn vị thứ cấp [110]. Shopee cũng tự khấu trừ 5% + 5% với tư cách sàn có chức năng thanh toán [93][94]. Như vậy, đi đường MCN thì mạng không phải tự chi trả hay khấu trừ thuế cho phần link sàn *(suy luận)*. Điều 25 buộc bên tạo link xác thực người tiếp thị [82]. Dù sàn là bên tạo link, eKYC chung cho mọi sale vẫn đơn giản và an toàn hơn *(suy luận)*. MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh [110], nên pháp nhân của mạng phải phù hợp.
5. **Điều 3.27 Shopee (D5) × hai trụ cột cùng một cổng sale.** Shopee cấm đối tác đăng link sàn đối thủ, có nêu TikTok và Lazada [110]. Nếu cùng một kênh sale phát cả link Shopee lẫn link TikTok hay Lazada thì có thể vi phạm. Phạm vi điều khoản chưa rõ.
6. **eKYC (D4) × gian lận (D3, D5).** eKYC bắt buộc [82] là nền để áp quy tắc "một danh tính một tài khoản", giống quy tắc nhiều tài khoản của Shopee [110]. Nó cũng giúp đối chiếu khi nghi sale tự mua *(suy luận)*. Nhưng ảnh CCCD là dữ liệu nhạy cảm [104], nên nhiều khả năng phải lập hồ sơ đánh giá tác động *(suy luận)*.

## Khuyến nghị

| K | Khuyến nghị | Đưa vào | Độ tin cậy | Nguồn |
|---|---|---|---|---|
| K1 | **Sửa FR-89.** Bỏ mặc định "10% cho khoản từ 5 triệu/lần". Thay bằng bộ máy thuế có tham số (tỷ lệ GTGT, tỷ lệ TNCN, ngưỡng, cơ sở tính, ngày hiệu lực) và ba chế độ: (a) mặc định: sale cá nhân không HĐLĐ có thu nhập kinh doanh, TNCN 5%; mạng không khấu trừ, chỉ lưu bảng kê và chứng từ chuyển khoản, cho tới khi cơ quan thuế xác nhận; (b) khấu trừ thay 5% GTGT + 5% TNCN, bật khi có xác nhận; (c) 10% từ 5 triệu/lần, chỉ cho sale có quan hệ tiền công. Thêm cảnh báo khi sale vượt 1 tỷ đồng/năm (phải có hóa đơn), và buộc chuyển khoản. | FR-89, §9.3 | Trung bình–cao cho cách phân loại thu nhập kinh doanh 5% (ba nguồn đồng ý, nhưng đều là bản tóm tắt; chưa đọc nguyên văn CV 7403). **Thấp** cho việc mạng có phải khấu trừ thay không: chưa có nguồn. | [90][91][94][93][20][95][97][98][92] |
| K2 | **Xử lý rủi ro tài khoản trả trước.** Định nghĩa tiền trả trước là phí dịch vụ trả trước cho chính mạng. Không gọi là "ví". Không cho rút hay chuyển cho bên thứ ba. Xuất hóa đơn mỗi lần nạp, như Awin. Hoa hồng sale chi từ tiền của mạng theo hợp đồng riêng, có điều kiện "nhãn hàng đã thanh toán". Ý kiến luật sư bằng văn bản về NĐ 52/2024 là điều kiện ra mắt. Nếu ý kiến là bất lợi: chỉ dùng hợp đồng đối soát tháng có hạn mức công nợ (mẫu Net 30 của Impact), hoặc thu qua đơn vị có giấy phép trung gian thanh toán. | Chính sách thu tiền nhãn hàng, §7, §9.3 | **Thấp.** Ranh giới trả trước và thu hộ, chi hộ chưa có nguồn nào; cấu trúc đề xuất là suy luận. | [86][87][88][11][16][12] |
| K3 | **eKYC sale là bắt buộc**, làm trước khi cấp link hoặc mã. Áp cho cả link về website riêng của nhãn hàng. Trường tối thiểu: họ tên, ngày sinh, số định danh; người nước ngoài dùng giấy tờ hợp pháp. Coi ảnh CCCD và tài khoản ngân hàng là dữ liệu nhạy cảm: có màn hình đồng ý riêng, lập hồ sơ đánh giá tác động. Trả lời Q21: bắt buộc từ 01/07/2026, không chờ mốc 01/01/2027. | Q21, §7, §9.3 | Cao cho nghĩa vụ ở Điều 25. Trung bình cho việc áp lên website riêng (suy luận từ Điều 3) và cho mốc áp dụng (chưa thấy mốc lùi riêng cho affiliate). | [82][83][81][85][104] |
| K4 | **Link sàn cho sale chỉ đi qua MCN/TAP.** Đăng ký MCN Shopee qua affiliate.mcn@shopee.com, và TAP TikTok Shop; hoặc làm mạng con dưới một MCN/TAP có sẵn. Với Lazada, xin chấp thuận bằng văn bản cho từng Bên Liên Kết Thứ Cấp. Không phát lại link của tài khoản publisher thường. Tách luồng tiền link sàn khỏi trụ cột trực tiếp, vì Shopee tự trả cho đơn vị thứ cấp. Chặn hiển thị link sàn đối thủ trên cùng kênh khi sale thuộc MCN Shopee. | §5.16, §7 | Trung bình. Điều kiện và cơ chế trả tiền của MCN là bản diễn giải; chưa rõ có được làm mạng con dưới MCN không; điều kiện và phí TAP chưa có nguồn; điều khoản Lazada là bản 2023. | [110][111][112][118][106] |
| K5 | **Thứ tự làm plugin:** đợt 1 WooCommerce và Haravan; đợt 2 Sapo; đợt 3 Shopify (web pixel + GraphQL). Nhanh.vn và KiotViet không làm plugin, dùng API/S2S hoặc tải file. | §5.16, FR-86 | **Thấp–trung bình.** Hai nguồn thị phần mâu thuẫn và đều chỉ đọc qua đoạn trích tìm kiếm; công sức là suy luận. | [50][51][23][24][30][31][35][36][39][42][44][46] |
| K6 | **Postback S2S trong FR-86** dùng bộ trường ở Sản phẩm 4. Khử trùng lặp theo `brand_id` + `order_id`. Xác thực bằng token bí mật bắt buộc, cộng chữ ký HMAC-SHA256 có `sent_at`, cộng IP allowlist tùy chọn (mặc định tắt). Plugin xác minh HMAC webhook của nền tảng. | §5.16, FR-86 | Trung bình. Token và IP allowlist có ở nhiều mạng; HMAC mới thấy ở bước revision của Admitad (SHA1), chưa thấy mạng nào ký HMAC trên postback. | [56][63][64][65][68][69][23] |
| K7 | **Lưu `click_id` bằng cookie first-party do server đặt** (HttpOnly, Secure), ghi vào thuộc tính đơn, và dự phòng bằng `landing_site`. Mã nhúng JS chỉ là phương án phụ, không hứa cookie window 30 ngày trên Safari. | §5.16, FR-86 | Cao cho cơ chế ITP và yêu cầu của Awin. Thấp cho dự phòng `landing_site` (suy luận). | [53][56][24][31][36] |
| K8 | **Chính sách phí (§5.8)** hỗ trợ: cơ sở % GMV hoặc % hoa hồng; thuê bao tháng; phí setup; phí sale. Biểu khởi điểm: 3% GMV hoặc 20% hoa hồng, thuê bao 0đ, phí sale 0đ, ngưỡng chi 200.000đ. | §5.8 | Trung bình cho cấu trúc (mốc quốc tế đã đối chiếu). **Thấp** cho mức VN: suy luận, không có dữ liệu VN. | [9][11][12][14][1][4] |
| K9 | **Trạng thái hoa hồng "Chờ nhãn hàng thanh toán"** theo mẫu Admitad, để thực thi quy tắc chỉ chi khi đã nhận tiền. Có thể thêm ứng trước cho sale lâu năm, sau khi pháp lý đã rõ (K2). | §5.8, chính sách trả sale | Trung bình. | [16][17][3] |
| K10 | **Thời hạn khóa đơn** = thời hạn trả hàng + 7 ngày, trần 90 ngày; tự duyệt khi hết hạn (nhãn hàng bật/tắt). Sau khi khóa, điều chỉnh bằng giao dịch bù trừ riêng. | §5.16 | Trung bình. Trần AVP của Awin đang mâu thuẫn (60, 67 ngày). | [60][61][59][58][1] |
| K11 | **Bộ quy tắc gian lận khởi điểm:** CTC tối thiểu 5–15 giây; cảnh báo khi trên 30% chuyển đổi đến sau 24 giờ; cảnh báo CVR theo kênh; proxy chỉ gắn cờ, chưa chặn; báo cáo hoàn tiền theo sale hằng tuần; một danh tính eKYC một tài khoản. | §5.16, §7 | Trung bình. Ngưỡng CTC giữa các trang Everflow không thống nhất; mọi ngưỡng đều do nhà cung cấp tự nêu. | [75][76][110][82] |
| K12 | **§7 Tuân thủ** thêm: sàng lọc nhãn hàng theo Điều 25.1.b; quy trình gỡ link; đầu mối trả lời cơ quan TMĐT; điều khoản sale theo Điều 26 và Điều 15a Luật Quảng cáo (thông báo quảng cáo; nhãn hàng cung cấp thông tin trung thực). | §7 | Cao. | [82][83][102] |
| K13 | **§9.3 Điều kiện ra mắt** thêm: (1) ý kiến luật sư về NĐ 52 (K2); (2) công văn hỏi cơ quan thuế về khấu trừ thay và hóa đơn gross/net (K1); (3) eKYC chạy thật (K3); (4) hồ sơ đánh giá tác động dữ liệu cá nhân; (5) tư cách MCN/TAP nếu ra mắt link sàn (K4). | §9.3 | Trung bình. Danh sách tổng hợp từ các khuyến nghị trên. | [86][94][82][104][110] |

## Câu hỏi còn mở

1. **Mạng affiliate độc lập có phải khấu trừ thuế thay sale không?** Cách trả lời: đọc nguyên văn CV 7403, NĐ 252/2026 Điều 43, NĐ 68/2026 Điều 8–11; gửi công văn hỏi Cục Thuế.
2. **Tài khoản trả trước có bị coi là thu hộ, chi hộ hay ví điện tử không?** Cách trả lời: xin ý kiến luật sư ngân hàng; đọc văn bản hợp nhất 75/VBHN-NHNN; nếu cần thì hỏi NHNN.
3. **Mạng xuất hóa đơn GTGT cho nhãn hàng trên tổng tiền hay trên phí?** Cách trả lời: hỏi tư vấn thuế; tìm văn bản hiện hành theo NĐ 123/2020 (sửa bởi NĐ 70/2025) về khoản chi hộ.
4. **Nghĩa vụ eKYC affiliate áp dụng từ 01/07/2026 hay có mốc lùi?** Cách trả lời: đọc toàn văn tiếng Việt NĐ 248/2026 trên Công báo, phần Điều 26–43.
5. **Haravan có topic webhook đơn hủy và hoàn tiền không?** Cách trả lời: tạo app thử trên partners.haravan.com và chụp danh sách topic.
6. **ScriptTag của Haravan và Sapo có chạy ở checkout và trang cảm ơn không?** Cách trả lời: thử trên shop dev của từng nền tảng.
7. **Sapo có ký HMAC cho webhook không?** Cách trả lời: nhận một webhook thật và xem header.
8. **Web pixel Shopify có đọc được cookie hay cart attributes chứa `click_id` không?** Cách trả lời: đọc tài liệu `browser.cookie` của Web Pixels API; thử trên dev store.
9. **`landing_site` có giữ tham số `click_id` khi khách quay lại ở phiên sau không?** Cách trả lời: thử trên Haravan, Sapo với hai phiên cách nhau vài ngày.
10. **Mạng VN thu phí nhãn hàng bao nhiêu, trả trước hay trả sau?** Cách trả lời: xin báo giá AccessTrade, MasOffer, Ecomobi với tư cách nhãn hàng; phỏng vấn nhãn hàng đang chạy.
11. **Điều kiện đăng ký và phí của TAP TikTok Shop VN?** Cách trả lời: liên hệ TikTok Shop VN; đọc Partner Center.
12. **Nguyên văn điều kiện MCN Shopee, và có được làm mạng con dưới MCN không?** Cách trả lời: mở bài 206429 trên trình duyệt; email affiliate.mcn@shopee.com.
13. **Điều khoản Lazada năm 2023 còn hiện hành không?** Cách trả lời: vào cổng Lazada Affiliate xem link điều khoản.
14. **Thị phần thật của nền tảng web trong tệp nhãn hàng mục tiêu?** Cách trả lời: lấy danh sách nhãn hàng mục tiêu, nhận diện công nghệ từng site (BuiltWith, Wappalyzer).
15. **Cookie window thực tế theo ngành ở VN?** Cách trả lời: thu thập cookie ghi trong các chiến dịch công khai của AccessTrade.

## Phụ lục nguồn

| # | Claim/phát hiện nó hỗ trợ | Nhà xuất bản | Ngày xuất bản | Ngày truy cập | Độ tin cậy |
|---|---|---|---|---|---|
| [1] | AccessTrade: ngưỡng 200.000đ, trả ngày 18/25, eKYC, 10% từ 2 triệu, cookie theo chiến dịch, last click, đối soát 2–3 tháng | [ACCESSTRADE](https://help.accesstrade.vn/faq-publisher/) | unknown (chân trang 2021) | 2026-11-25 | cao, có thể cũ |
| [2] | AccessTrade: điều khoản từ chối trả, chống "đi tắt"; không có điều khoản thanh toán nhãn hàng | [ACCESSTRADE](https://help.accesstrade.vn/dieu-khoan-su-dung/) | 2023-09 | 2026-11-25 | cao, cũ |
| [3] | AccessTrade: tạm ứng doanh thu cho publisher | [ACCESSTRADE trên Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/330289-The-thanh-vien-ACCESSTRADE-Dau-quot-tick-xanh-quot-cho-publisher-chan-chinh) | unknown | 2026-11-25 | thấp |
| [4] | MasOffer: trả ngày 20–25, last click, ghi nhận sau thời gian hoàn trả | [MasOffer](https://masoffer.com/faq/sau-khi-dang-ky/) | unknown | 2026-11-25 | cao |
| [5] | MasOffer: ngưỡng 200.000đ, 10% từ 2 triệu (blog) | [webaffiliatevn](https://webaffiliatevn.com/masoffer-lua-dao-la-that-hay-gia/) | unknown | 2026-11-25 | thấp |
| [6] | Involve Asia: phí kích hoạt + thuê bao tháng | [Involve Asia](https://involve.asia/?p=68796) | 2026-04 | 2026-11-25 | cao |
| [7] | Involve Asia: thuê bao + % giao dịch (2018) | [The Edge Malaysia](https://theedgemalaysia.com/article/marketing-how-affiliate-marketing-changing-game) | 2018-10 | 2026-11-25 | trung bình, cũ |
| [8] | Quy mô thị trường VN 2024: 700 triệu – 1 tỷ USD; AccessTrade hơn 200 khách hàng | [Báo Đầu Tư](https://baodautu.vn/quy-mo-thi-truong-tiep-thi-lien-ket-tai-viet-nam-dat-700-trieu-usd-d241639.html) | 2025-01 | 2026-11-25 | trung bình |
| [9] | Awin UK: £99 + 3,5% / £199 + 2,5% | [Awin](https://www.awin.com/gb/pricing/advertisers) | unknown | 2026-11-25 | cao |
| [10] | Awin US: $99/$199 + 3,5%/2,5% | [Awin](https://www.awin.com/us/pricing) | unknown | 2026-11-25 | cao |
| [11] | Awin: nạp tiền trả trước, hóa đơn mỗi lần nạp, ví dụ phí 20% trên hoa hồng | [Awin Help](https://help.awin.com/docs/understanding-awin-invoices-and-pricing-terms-guide-for-shareasale-advertisers) | 2026-10 | 2026-11-25 | cao |
| [12] | Impact: $30 + 2,5%, Essentials $500, Net 30, hợp đồng 12 tháng, $250/giờ | [impact.com](https://impact.com/pricing/) | unknown | 2026-11-25 | cao |
| [13] | Tapfiliate: thuê bao thuần, không lấy % | [Tapfiliate](https://tapfiliate.com/pricing/) | unknown | 2026-11-25 | cao |
| [14] | Refersion: $39 + 3% / $199 + 2% | [Refersion](https://www.refersion.com/pricing/) | unknown | 2026-11-25 | cao |
| [15] | Everflow: báo giá riêng, cam kết 6 tháng | [Everflow](https://www.everflow.io/pricing) | unknown | 2026-11-25 | cao |
| [16] | Admitad: số dư chương trình, "Awaiting advertiser payment" | [Admitad/Mitgo Help](https://support.mitgo.com/hc/en-us/articles/360019116657) | unknown | 2026-11-25 | trung bình–cao |
| [17] | Admitad: ứng trước cho publisher trên 6 tháng | [Admitad Help](https://admitad.useresponse.com/knowledge-base/article/admitad-instant-payout_8) | unknown | 2026-11-25 | trung bình |
| [18] | Ecomobi: ngưỡng 500 triệu, "7%", bài tự mâu thuẫn | [Ecomobi](https://ecomobi.com/vi/cap-nhat-thue-tncn-koc-affiliate/) | 2026-03 | 2026-11-25 | thấp |
| [19] | Ecomobi: trang thanh toán hoa hồng không có số liệu | [Ecomobi](https://ecomobi.com/vi/guide-category/thanh-toan-hoa-hong/) | unknown | 2026-11-25 | thấp |
| [20] | NĐ 253/2026 Điều 50.2: 10% từ 5 triệu đồng/lần | [MISA meInvoice](https://www.meinvoice.vn/tin-tuc/43835/khau-tru-10-thue-thu-nhap-ca-nhan/) | 2026-07 | 2026-11-25 | trung bình |
| [21] | Plugin WordPress của MasOffer dành cho publisher; không có plugin AccessTrade | [WordPress.org](https://en-gb.wordpress.org/plugins/masoffer-dynamic-link/) | unknown | 2026-11-25 | trung bình |
| [22] | Shopee khấu trừ 10% trước 01/10/2026, 5% sau đó | [Bộ Tài chính](https://portal.mof.gov.vn/hoidapcstc/home/cthoidap/167151) | 2025-07 | 2026-11-25 | thấp (snippet) |
| [23] | Haravan webhook: HMAC-SHA256, 5 giây, 19 lần/48 giờ, topic không công khai | [Haravan](https://docs.haravan.com/docs/tutorials/webhooks/connect-webhook/) | unknown | 2026-11-25 | cao |
| [24] | Haravan Order: `note_attributes`, `landing_site_ref`, refunds | [Haravan](https://docs.haravan.com/docs/omni-apis/orders/) | unknown | 2026-11-25 | cao |
| [25] | Haravan ScriptTag: `display_scope` chỉ `all` | [Haravan](https://docs.haravan.com/docs/omni-apis/script_tags) | unknown | 2026-11-25 | cao (API), thấp (checkout) |
| [26] | Haravan: không có API Checkout/Cart | [Haravan](https://docs.haravan.com/docs/omni-apis/) | unknown | 2026-11-25 | cao |
| [27] | Haravan: Partner dashboard, duyệt app | [Haravan](https://docs.haravan.com/docs/tutorials/webhooks/) | unknown | 2026-11-25 | trung bình |
| [28] | Haravan: Private webhook | [Haravan](https://docs.haravan.com/docs/tutorials/webhooks/private-webhook/) | unknown | 2026-11-25 | trung bình |
| [29] | Haravan: 33.759 website, 85,23% ở VN | [Similarweb](https://www.similarweb.com/technology/haravan/) | 2026-11 | 2026-11-25 | trung bình |
| [30] | Sapo webhook: `orders/*`, `refunds/create`; không thấy HMAC | [Sapo](https://support.sapo.vn/sapo-webhook) | unknown | 2026-11-25 | cao |
| [31] | Sapo Order: `note_attributes`, `landing_site`, refunds | [Sapo](https://support.sapo.vn/cac-thuoc-tinh-cua-order-api) | unknown | 2026-11-25 | cao |
| [32] | Sapo ScriptTag: chỉ `onload` | [Sapo](https://support.sapo.vn/scripttag) | unknown | 2026-11-25 | trung bình |
| [33] | Sapo: Private Apps | [Sapo](https://support.sapo.vn/ung-dung-rieng-private-apps) | unknown | 2026-11-25 | thấp |
| [34] | Sapo: hơn 230.000 nhà bán hàng | [Sapo](https://sapo.vn/sapo-la-gi.html) | unknown | 2026-11-25 | thấp |
| [35] | WooCommerce webhook có băm secret | [WooCommerce](https://woocommerce.com/document/webhooks/) | unknown | 2026-11-25 | cao |
| [36] | WooCommerce REST v3: `meta_data` | [WooCommerce](https://woocommerce.github.io/woocommerce-rest-api-docs/) | unknown | 2026-11-25 | cao |
| [37] | WooCommerce topic đơn gồm `order.restored` | [Hookdeck](https://hookdeck.com/webhooks/woocommerce/events) | unknown | 2026-11-25 | trung bình |
| [38] | Shopify web pixel: sandbox, consent | [Shopify](https://shopify.dev/docs/apps/build/marketing-analytics/pixels) | unknown | 2026-11-25 | cao |
| [39] | Shopify bỏ script ở Thank you; gói Basic dùng được app trang Thank you | [Shopify Help](https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility/checkout-upgrade) | unknown | 2026-11-25 | cao/trung bình |
| [40] | Shopify non-Plus tự nâng cấp từ 2026-08-26 | [Consentmo](https://www.consentmo.com/blog-posts/shopify-thank-you-order-status-upgrade-august-2026) | unknown | 2026-11-25 | thấp |
| [41] | Shopify REST Admin API là legacy | [Shopify](https://shopify.dev/docs/api/admin-rest/latest/resources/scripttag) | 2024-10 | 2026-11-25 | trung bình |
| [42] | Shopify `checkout_completed`: `order.id`, `attributes` | [Shopify](https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed) | unknown | 2026-11-25 | cao |
| [43] | Shopify `landing_site` bị thay bằng `customer_visit` | [Fivetran community](https://support.fivetran.com/hc/en-us/community/posts/7546099331223) | unknown | 2026-11-25 | thấp |
| [44] | Nhanh.vn webhook chỉ cho đơn do hệ thống ngoài đẩy vào | [Nhanh.vn](https://apidocs.nhanh.vn/v1/listen-webhooks-from-nhanh.vn/listenorder) | unknown | 2026-11-25 | trung bình |
| [45] | Nhanh.vn Open API v3 cho đơn | [Nhanh.vn](https://apidocs.nhanh.vn/v3/order/add) | unknown | 2026-11-25 | trung bình |
| [46] | KiotViet: webhook HMAC `X-Hub-Signature`, `order.update`, không có trường tùy chỉnh | [KiotViet](https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/retail-ket-noi-api/public-api/) | ~2025-12 | 2026-11-25 | trung bình |
| [47] | KiotViet F&B không có webhook đơn | [KiotViet](https://www.kiotviet.vn/public-api-fnb/) | unknown | 2026-11-25 | trung bình |
| [48] | KiotViet API trả phí từ 8.000đ/ngày | [KiotViet](https://www.kiotviet.vn/phi-dich-vu) | unknown | 2026-11-25 | thấp |
| [49] | AccessTrade dùng postback S2S với Airbridge | [Airbridge](https://airbridge.io/ko/blog/accesstrade-integration) | unknown | 2026-11-25 | trung bình |
| [50] | Thị phần VN: WooCommerce 58,9%, Sapo 11,86%, Haravan 10,62%, Shopify 3,7% | [AfterShip](https://www.aftership.com/ecommerce/statistics/regions/vn) | 2025 | 2026-11-25 | thấp |
| [51] | Thị phần VN: WooCommerce 74,2%, Haravan 14,1%, OpenCart 3,1% | [WMTips](https://www.wmtips.com/technologies/e-commerce/country/vn/) | unknown | 2026-11-25 | thấp |
| [52] | Chrome giữ lựa chọn cookie bên thứ ba; nghỉ hưu Attribution Reporting API | [Google Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) | 2025-10 | 2026-11-25 | cao |
| [53] | ITP: cookie JS 7 ngày / 24 giờ; cookie HTTP chỉ bị giới hạn khi cloaking | [Apple WebKit](https://webkit.org/tracking-prevention/) | unknown | 2026-11-25 | cao |
| [54] | Safari 26 gỡ tham số theo dõi, phạm vi chưa rõ | [Stape](https://stape.io/news/safari-ios26-advanced-fingerprinting-protection) | 2025-08 | 2026-11-25 | thấp–trung bình |
| [55] | Everflow khuyên S2S, không khuyến khích pixel | [Everflow](https://helpdesk.everflow.io/customer/introduction-to-conversion-tracking-methods) | unknown | 2026-11-25 | cao |
| [56] | Awin S2S: cookie đặt qua header HTTP, trường postback, cửa sổ 3 phút, khuyên API có xác thực | [Awin](https://help.awin.com/developers/docs/direct-s2s) | 2024-09 (cập nhật 2026-04) | 2026-11-25 | cao |
| [57] | Awin: tham số `ch`, cookie `source`, bốn chế độ khử trùng lặp | [Awin](https://help.awin.com/developers/docs/channel-parameter) | 2026-04 | 2026-11-25 | cao |
| [58] | Impact: sửa/đảo trước locking date, make-good, trả hàng bằng sửa giá trị | [impact.com](https://help.impact.com/brand/what-would-you-like-to-learn-about/platform-features/submit-and-modify-conversion-data/batch-modify-conversion-data/batch-modifications-and-reversals-overview) | unknown | 2026-11-25 | cao |
| [59] | Impact: khóa tối đa 90 ngày | [impact.com](https://help.impact.com/brand/what-would-you-like-to-learn-about/readme/set-action-locking-and-payment-scheduling-periods) | unknown | 2026-11-25 | cao |
| [60] | Awin AVP: tự duyệt, tối đa 67 ngày, = trả hàng + 7 ngày | [Awin](https://help.awin.com/docs/auto-validation) | unknown | 2026-11-25 | trung bình–cao |
| [61] | Awin bảng AVP cũ; mức 60 ngày | [Awin wiki](https://wiki.awin.com/index.php/Returns_period) | unknown (cũ) | 2026-11-25 | trung bình |
| [62] | Impact Conversions API: Basic Auth | [impact.com](https://integrations.impact.com/impact-brand/reference/authentication) | unknown | 2026-11-25 | trung bình–cao |
| [63] | TUNE: whitelist IP; IP động thì dùng token | [TUNE](https://support.tune.com/hc/en-us/articles/1500007722942) | unknown | 2026-11-25 | trung bình |
| [64] | TUNE: security token, postback thiếu token bị từ chối | [TUNE](https://support.tune.com/hc/en-us/articles/1500008229962) | unknown | 2026-11-25 | trung bình |
| [65] | Everflow: whitelist IP/domain, mặc định tắt | [Everflow](https://helpdesk.everflow.io/customer/ip-domain-whitelisting-for-advertisers) | unknown | 2026-11-25 | cao |
| [66] | Everflow: webhook dùng dải IP hoặc shared secret | [Everflow Developers](https://developers.everflow.io/user-guide/security) | unknown | 2026-11-25 | trung bình |
| [67] | Partnerize API: Basic Auth | [Partnerize](https://api-docs.partnerize.com/brand) | unknown | 2026-11-25 | trung bình |
| [68] | Admitad: `postback_key` | [Admitad](https://admitad.useresponse.com/knowledge-base/article/integration-via-postback-request_2) | unknown | 2026-11-25 | trung bình |
| [69] | Admitad/Mitgo: revision ký HMAC-SHA1 | [Mitgo](https://support.mitgo.com/hc/en-us/articles/4405920526353) | unknown | 2026-11-25 | trung bình |
| [70] | Awin: 30 ngày là chuẩn ngành | [Awin](https://help.awin.com/docs/understanding-cookies-in-affiliate-marketing) | unknown | 2026-11-25 | trung bình |
| [71] | Commission Factory: 30 ngày chuẩn ngành, đơn chủ yếu trong 24 giờ – 7 ngày | [Commission Factory](https://help.commissionfactory.com/cookie-length) | unknown | 2026-11-25 | trung bình |
| [72] | Awin: last contact wins, thứ bậc cookie, "Soft Click" | [Awin](https://help.awin.com/docs/awin-cookie-types-and-attribution-hierarchy) | unknown | 2026-11-25 | trung bình |
| [73] | Impact: last click là mặc định của đa số chương trình | [impact.com](https://impact.com/partnerships/choose-marketing-attribution-model/) | unknown | 2026-11-25 | thấp–trung bình |
| [74] | Everflow: cửa sổ mặc định tối đa 90 ngày | [Everflow](https://helpdesk.everflow.io/customer/how-to-enable-click-to-conversion-time) | unknown | 2026-11-25 | trung bình |
| [75] | Everflow: CTC dưới 5 giây, sau 24 giờ, CVR theo kênh, proxy, hoàn tiền | [Everflow](https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce) | unknown | 2026-11-25 | cao |
| [76] | Everflow: CTC 15 giây, trên 30% conversion sau 24 giờ | [Everflow](https://helpdesk.everflow.io/customer/fraud-prevention-detection) | unknown | 2026-11-25 | trung bình |
| [77] | Awin: đội tuân thủ khoảng 15 người | [Awin](https://help.awin.com/docs/fraud-prevention-measures-at-awin) | unknown | 2026-11-25 | trung bình |
| [78] | AppsFlyer: CTIT (bối cảnh app) | [AppsFlyer](https://www.appsflyer.com/glossary/ctit) | unknown | 2026-11-25 | trung bình |
| [79] | Vụ eBay: Hogan 5 tháng tù | [MarTech](https://martech.org/top-ebay-affiliate-sentenced-5-months-prison-wire-fraud) | 2014-05 | 2026-11-25 | trung bình–cao |
| [80] | Vụ eBay: Dunning 15 tháng tù | [U.S. DOJ](https://www.justice.gov/usao-ndca/pr/laguna-niguel-man-receives-fifteen-month-prison-term-defrauding-ebay) | 2014 | 2026-11-25 | cao |
| [81] | Luật 122 Điều 3: định nghĩa tiếp thị liên kết; nền tảng gồm kinh doanh trực tiếp | [Hệ thống pháp luật](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-3) | unknown | 2026-11-25 | cao |
| [82] | Luật 122 Điều 25: eKYC, từ chối hàng, gỡ link, cung cấp thông tin; hiệu lực 01/07/2026 | [Hệ thống pháp luật](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-25) | unknown | 2026-11-25 | cao |
| [83] | Luật 122 Điều 26: nghĩa vụ người tiếp thị liên kết | [Hệ thống pháp luật](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-26) | unknown | 2026-11-25 | cao |
| [84] | Luật 122 hiệu lực 01/07/2026 | [KPMG](https://kpmg.com/us/en/taxnewsflash/news/2026/06/tnf-vietnam-law-on-e-commerce-2025-effective-july-1-2026.html) | 2026-06 | 2026-11-25 | trung bình (chỉ tiêu đề) |
| [85] | NĐ 248/2026: mốc 01/01/2027, Điều 18.1.a, Điều 25.1, thời hạn 24 giờ | [LuatVietnam](https://english.luatvietnam.vn/decree-no-248-2026-nd-cp-dated-june-30-2026-of-the-government-detailing-a-number-of-articles-of-the-law-on-e-commerce-439480-doc1.html) | 2026-06 | 2026-11-25 | trung bình–cao |
| [86] | NĐ 52/2024: ví điện tử, thu hộ chi hộ, cấm cung ứng khi chưa có phép | [Tạp chí Tòa án nhân dân](https://tapchitoaan.vn/tu-ngay-01-thang-7-nam-2024-nghi-dinh-thanh-toan-khong-dung-tien-mat-co-hieu-luc-thi-hanh11073.html) | 2024-06 | 2026-11-25 | trung bình |
| [87] | NĐ 52/2024: định nghĩa "hỗ trợ thu hộ, chi hộ" | [Thư viện pháp luật](https://thuvienphapluat.vn/van-ban/Tien-te-Ngan-hang/Decree-52-2024-ND-CP-regulations-on-cashless-payments-613117.aspx?tab=1) | 2024-05 | 2026-11-25 | trung bình–cao |
| [88] | NĐ 52/2024: vốn tối thiểu 50 tỷ đồng | [Deloitte Việt Nam](https://www2.deloitte.com/content/dam/Deloitte/vn/Documents/tax/vn-tax-alert-decree-52-non-cash-payment-vi.pdf) | 2024 | 2026-11-25 | trung bình |
| [89] | Văn bản hợp nhất NĐ 52 năm 2026 | [Chính phủ](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/75-vbhn-nhnn.signed.pdf) | 2026-07 | 2026-11-25 | thấp (chỉ tên file) |
| [90] | CV 7403: thu nhập kinh doanh, 5%; có HĐLĐ thì khấu trừ như tiền lương | [Luật sư Việt Nam](https://lsvn.vn/huong-dan-xac-dinh-nghia-vu-thue-doi-voi-thu-nhap-tu-hoat-dong-tiep-thi-lien-ket-sang-tao-noi-dung-so-a180742.html) | 2026-10 | 2026-11-25 | trung bình–cao |
| [91] | CV 7403: TNCN 5% theo Luật 109/2025 | [LuatVietnam](https://luatvietnam.vn/legal-updates/affiliate-marketing-on-e-commerce-platforms-subject-to-5-pit-892-113927-article.html) | 2026-10 | 2026-11-25 | trung bình–cao |
| [92] | CV 7403: trên 1 tỷ đồng/năm dùng hóa đơn; bảng kê; từ 5 triệu/ngày chuyển khoản | [LuatVietnam](https://luatvietnam.vn/legal-updates/affiliate-marketers-earning-over-vnd-1-billion-year-must-register-for-invoice-use-892-113929-article.html) | 2026-10 | 2026-11-25 | trung bình–cao |
| [93] | Shopee đổi sang 5% GTGT + 5% TNCN từ 10/2026 | [Báo Pháp luật Việt Nam](https://doanhnhan.baophapluat.vn/cac-khoan-thue-phai-nop-khi-hoat-dong-tiep-thi-lien-ket.md) | 2026-11 | 2026-11-25 | trung bình |
| [94] | Thu nhập kinh doanh; sàn khấu trừ 5% + 5%; nghĩa vụ chỉ gắn nền tảng có đặt hàng và thanh toán | [Thuế & Hải quan Online](https://thuehaiquan.tapchikinhtetaichinh.vn/chua-dang-ky-kinh-doanh-van-co-the-bi-khau-tru-thue-tu-tiep-thi-lien-ket-171469.html) | 2026-11 | 2026-11-25 | trung bình–cao |
| [95] | NĐ 253: ngưỡng vãng lai 5 triệu đồng/lần | [VCCI](https://vcci.com.vn/tin-tuc/thu-nhap-vang-lai-tren-5-trieu-dong-moi-phai-khau-tru-thue-tncn) | 2026-07 | 2026-11-25 | trung bình |
| [96] | NĐ 253: ngưỡng vãng lai 5 triệu đồng/lần | [Luật sư Việt Nam](https://lsvn.vn/chinh-thuc-nang-nguong-khau-tru-thue-thu-nhap-vang-lai-len-5-trieu-dong-lan-a175301.html) | 2026-07 | 2026-11-25 | trung bình |
| [97] | NĐ 68/2026: khấu trừ thay chỉ với nền tảng có đặt hàng và thanh toán | [Sapo blog](https://www.sapo.vn/blog/nghi-dinh-68-ve-quan-ly-thue-doi-voi-ho-ca-nhan-kinh-doanh) | 2026-03 | 2026-11-25 | trung bình |
| [98] | Hướng dẫn khấu trừ thay theo NĐ 68/2026 Điều 11; vẫn dẫn NĐ 117 | [UBND tỉnh Hà Tĩnh](https://hatinh.gov.vn/vi/bai-viet/huong-dan-khai-thue-khau-tru-thue-voi-hoat-dong-kinh-doanh-tren-nen-tang-thuong-mai-dien-tu) | 2026-03 | 2026-11-25 | cao |
| [99] | Luật QLT 108/2025 và NĐ 252/2026 hiệu lực 01/07/2026 | [EY Việt Nam](https://www.ey.com/content/dam/ey-unified-site/ey-com/vi-vn/technical/tax/documents/ey-vn-decree-252-guiding-the-implementation-of-law-on-tax-administration-v1.pdf) | 2026 | 2026-11-25 | trung bình |
| [100] | NĐ 117/2025: sàn khấu trừ thay; có dự thảo bãi bỏ | [LuatVietnam](https://luatvietnam.vn/tin-van-ban-moi/da-co-nghi-dinh-117-2025-nd-cp-ve-quan-ly-thue-doi-voi-kinh-doanh-tren-nen-tang-so-cua-ho-ca-nhan-186-102478-article.html) | 2025-06 | 2026-11-25 | trung bình |
| [101] | Ngưỡng 500 triệu đồng/năm (hướng dẫn Shopee) | [Thư viện pháp luật](https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/cach-xin-chung-tu-khau-tru-thue-tncn-tiep-thi-lien-ket-shoppe-moi-nhat-2026-765927-223318.html) | 2026 | 2026-11-25 | thấp |
| [102] | Luật 75/2025: người chuyển tải, Điều 15a | [LuatVietnam](https://luatvietnam.vn/thuong-mai/luat-quang-cao-sua-doi-2025-so-75-2025-qh15-404208-d1.html) | 2025-06 | 2026-11-25 | cao |
| [103] | Luật 75/2025 hiệu lực 01/01/2026; NĐ 342/2025 | [LuatVietnam](https://luatvietnam.vn/tin-van-ban-moi/da-co-luat-quang-cao-sua-doi-2025-so-75-2025-qh15-186-102769-article.html) | 2025-06 | 2026-11-25 | trung bình |
| [104] | NĐ 356/2025: CCCD và tài khoản ngân hàng là dữ liệu nhạy cảm; đồng ý; miễn đánh giá tác động | [EY Việt Nam](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan) | 2026-03 | 2026-11-25 | trung bình–cao |
| [105] | NĐ 330: xử phạt vi phạm dữ liệu cá nhân | [EY Việt Nam](https://www.ey.com/content/dam/ey-unified-site/ey-com/vi-vn/technical/tax/documents/ey-vn-decree-330-providing-sanctions-for-personal-data-protection.pdf) | 2026 | 2026-11-25 | trung bình |
| [106] | Lazada VN: Bên Liên Kết Thứ Cấp cần chấp thuận văn bản; cấm ưu đãi hoàn lại; thông đồng; dữ liệu hoa hồng | [Lazada (Công ty TNHH Recess)](https://terms.alicdn.com/legal-agreement/terms/platform_service/20230406233411842/20230406233411842.html) | 2023-04 | 2026-11-25 | cao (văn bản), trung bình (hiện hành) |
| [107] | Lazada bản tiếng Anh: cùng cơ chế Sub-Affiliates | [Lazada](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_other/suit_bu1_other201808302027_56985.html) | unknown | 2026-11-25 | trung bình |
| [108] | AccessTrade ký hợp tác chiến lược với Lazada | [ACCESSTRADE trên Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/accesstrade-x-lazada-mot-thap-ky-dong-hanh-mo-ra-tuong-lai-day-tham-vong) | 2025-09 | 2026-11-25 | thấp–trung bình |
| [109] | Shopee VN: điều khoản bản 01/12/2025 tồn tại, chưa đọc được | [Shopee VN](https://shopee.vn/affiliate/kol-dieu-khoan-tham-gia-update-01-12-2025/) | 2025-12 | 2026-11-25 | trung bình (sự tồn tại) |
| [110] | Shopee VN: MCN, điều kiện, Shopee tự trả cho đơn vị thứ cấp; Điều 13.5, 3.29, 3.14, 3.27 | [Shopee VN Help Center](https://help.shopee.vn/portal/10/article/206429) | 2026-09 | 2026-11-25 | cao (một số mục là bản diễn giải) |
| [111] | Shopee VN: đăng ký MCN qua email, phản hồi 7 ngày làm việc | [Shopee VN Help Center](https://help.shopee.vn/portal/10/article/178649) | unknown | 2026-11-25 | cao |
| [112] | Shopee VN: hệ thống MCN, MCN đặt mức chia thu nhập | [Shopee VN Help Center](https://help.shopee.vn/portal/10/article/148615) | 2024-06 | 2026-11-25 | cao |
| [113] | Shopee SG: MCN chỉ theo lời mời | [Shopee SG Help Center](https://help.shopee.sg/portal/10/article/150114-Multi-Channel-Networks-%28MCN%29-on-Shopee) | unknown | 2026-11-25 | cao với SG, thấp với VN |
| [114] | Shopee SG: "MCN Model Link" | [Shopee SG Help Center](https://help.shopee.sg/portal/4/article/77189) | unknown | 2026-11-25 | thấp |
| [115] | AccessTrade tự công bố là MCN của Shopee | [ACCESSTRADE trên Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/tu-0-den-25-trieu-don-hang-cong-thuc-tang-truong-cung-shopee-suot-mot-thap-ky) | unknown | 2026-11-25 | thấp |
| [116] | AccessTrade tự công bố là đối tác TAP | [ACCESSTRADE trên Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/336479-ACCESSTRADE-chinh-thuc-tro-thanh-doi-tac-chien-luoc-cua-TikTok-Shop-TikTok-Affiliate-Partner-TAP) | 2023-11 | 2026-11-25 | thấp–trung bình |
| [117] | AccessTrade tự công bố là MCN của TikTok Shop | [ACCESSTRADE trên Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/326585-ACCESSTRADE-tro-thanh-MCN-chinh-thuc-cua-TikTok-Shop) | unknown | 2026-11-25 | thấp |
| [118] | TikTok Shop VN: TAP là agency bên thứ ba, chia link cho nhà sáng tạo | [TikTok Shop VN Seller University](https://seller-vn.tiktok.com/university/essay?knowledge_id=8436675252651777) | 2025-06 | 2026-11-25 | cao |
| [119] | Ecomobi mô tả TAP là đối tác chính thức | [Ecomobi](https://ecomobi.com/guide-to-joining-tap/) | unknown | 2026-11-25 | thấp |
| [120] | Ecomobi tự nhận là Shopee MCN | [Ecomobi](https://ecomobi.com/vi/tham-gia-ecomobi-shopee-mcn/) | unknown | 2026-11-25 | thấp |
| [121] | Nhà sáng tạo tham gia nhiều TAP, chỉ gắn một MCN | [Admatrix](https://admatrix.vn/cac-loai-hinh-doi-tac-nen-tang-tiktok/) | unknown | 2026-11-25 | thấp |

## Bản đồ lỗi thời (staleness)

Tính bằng `recon_kit.py staleness` ngày 2026-11-25, với hạn theo lớp claim: giá, phí, điều khoản thanh toán và trả publisher 3 tháng; điều khoản chương trình, chương trình đối tác, pháp lý, thuế, quảng cáo, dữ liệu cá nhân và khả năng API 6 tháng; thị phần 18 tháng; mẫu tracking, attribution, bảo mật, gian lận 24 tháng.

**5/15 claim có ngày xuất bản đã quá hạn kiểm tra lại. Ngoài ra 18 claim có nguồn không ghi ngày** (chủ yếu trang trợ giúp và điều khoản chính thức), được coi là cần kiểm tra lại ở lần Refresh kế tiếp.

| Claim | Lớp | Ngày xuất bản | Hạn kiểm tra lại | Trạng thái |
|---|---|---|---|---|
| [106] Lazada VN: sub-affiliate mặc định cấm, cần chấp thuận văn bản từng bên, publisher chính ch | program-terms | 2023-04 | 2023-10-01 | **lỗi thời** |
| [102] Luật 75/2025 Đ15a: nghĩa vụ người chuyển tải sản phẩm quảng cáo; người có ảnh hưởng phải t | advertising | 2025-06 | 2025-12-01 | **lỗi thời** |
| [118] TikTok Shop TAP là agency bên thứ ba được chia link sản phẩm cho nhà sáng tạo (TikTok [118 | partner-program | 2025-06 | 2025-12-01 | **lỗi thời** |
| [50] WooCommerce dẫn đầu thị phần nền tảng web VN nhưng số lệch: 58,9% (AfterShip [50]) vs 74,2 | market-share | 2025 | 2026-07-01 | **lỗi thời** |
| [104] NĐ 356/2025: ảnh CCCD và tài khoản ngân hàng là dữ liệu nhạy cảm; mất miễn hồ sơ đánh giá  | data-protection | 2026-03 | 2026-09-01 | **lỗi thời** |
| [82] Luật TMĐT 122/2025/QH15 có hiệu lực 01/07/2026 (Hệ thống pháp luật [82], KPMG [84]) | regulatory | 2026-06 | 2026-12-01 | còn mới |
| [85] NĐ 248: chỉ nền tảng trung gian, MXH, tích hợp phải đăng ký Bộ Công Thương; không thấy loạ | licensing | 2026-06 | 2026-12-01 | còn mới |
| [20] NĐ 253/2026 Đ50.2: khấu trừ 10% vãng lai từ 5 triệu/lần, chỉ cho tiền lương tiền công (meI | tax | 2026-07 | 2027-01-01 | còn mới |
| [11] Mạng quốc tế có mô hình trả trước: Awin nạp tiền sinh hóa đơn trả trước [11], Admitad trả  | payment-terms | 2026-10 | 2027-01-01 | còn mới |
| [110] Shopee Đ3.27 cấm đối tác đăng link sàn đối thủ (TikTok, Lazada); phạm vi áp dụng chưa rõ | program-terms | 2026-09 | 2027-03-01 | còn mới |
| [90] CV 7403/CT-TMĐT: thu nhập affiliate cá nhân không theo HĐLĐ là thu nhập kinh doanh, TNCN 5 | tax | 2026-10 | 2027-04-01 | còn mới |
| [92] CV 7403: sale doanh thu trên 1 tỷ/năm phải dùng hóa đơn; dưới ngưỡng dùng bảng kê + chứng  | tax | 2026-10 | 2027-04-01 | còn mới |
| [93] Shopee đổi từ 10% TNCN sang 5% GTGT + 5% TNCN từ 10/2026 (Báo Pháp luật [93], Thuế & Hải q | tax | 2026-11 | 2027-05-01 | còn mới |
| [94] Không nguồn nào buộc mạng affiliate độc lập khấu trừ thay sale; kết luận không thuộc diện  | tax | 2026-11 | 2027-05-01 | còn mới |
| [56] Awin bắt buộc cookie click ID đặt qua header HTTP với cờ HttpOnly và Secure, không đặt bằn | tracking-pattern | 2026-04 | 2028-04-01 | còn mới |

Claim có nguồn không ghi ngày:

- [1] AccessTrade: ngưỡng 200.000đ, trả ngày 18 và 25, cần CCCD + MST + hợp đồng điện tử; không  (publisher-payout)
- [81] Đ3 Luật 122: nền tảng TMĐT gồm loại kinh doanh trực tiếp; suy luận: link về web riêng nhãn (regulatory)
- [86] Không nguồn nào phân định tài khoản trả trước dịch vụ của chính mạng với thu hộ chi hộ; cấ (licensing)
- [9] Gói tự phục vụ quốc tế: thuê bao tháng + 2–3,5% giá trị giao dịch (Awin [9], Impact [12],  (pricing)
- [16] Admitad: thiếu số dư thì hoa hồng publisher ở trạng thái Awaiting advertiser payment, chỉ  (payment-terms)
- [12] Impact cho Net 30 qua chuyển khoản với tài khoản được duyệt, hợp đồng 12 tháng (payment-terms)
- [53] ITP: cookie JS bị xóa sau 7 ngày, còn 24 giờ khi URL có click ID; cookie HTTP first-party  (browser-policy)
- [55] S2S được khuyến nghị là phương thức ghi nhận tin cậy nhất (Everflow [55], Awin [56]) (tracking-pattern)
- [70] Cookie window 30 ngày được gọi là chuẩn ngành (Awin [70], Commission Factory [71]) (attribution)
- [72] Last click là quy tắc attribution mặc định (Awin [72], AccessTrade [1], MasOffer [4]) (attribution)
- [60] Awin AVP: tối đa 67 ngày [60] vs 60 ngày [61]; công thức khuyên = thời hạn trả hàng + 7 ng (tracking-pattern)
- [59] Impact: khóa action tối đa 90 ngày; sau khóa chỉ bù bằng make-good [58] (tracking-pattern)
- [63] Xác thực postback phổ biến bằng token bí mật hoặc IP allowlist (TUNE [63][64], Everflow [6 (security)
- [69] HMAC trên postback chỉ thấy ở bước revision của Admitad (HMAC-SHA1); HMAC-SHA256 cho postb (security)
- [75] Ngưỡng CTC cho gian lận không thống nhất: Everflow e-com dưới 5 giây [75] vs tổng quan dướ (fraud)
- [23] Haravan: webhook ký HMAC-SHA256; Order API có note_attributes, landing_site_ref, refunds [ (api-capability)
- [30] Sapo: webhook có orders/* và refunds/create; Order có note_attributes, landing_site [31];  (api-capability)
- [39] Shopify đã loại bỏ script ở trang Thank you (Shopify Help [39], Consentmo [40]); ngày cho  (api-capability)

Hạn kiểm tra lại sớm nhất trong các claim còn mới: **2026-12-01** (pháp lý: Luật 122/2025, NĐ 248/2026). Nên chạy Refresh trước mốc này, và ngay khi có tài khoản publisher hoặc nhà quảng cáo để đọc điều khoản phải đăng nhập.
