# D2, vòng 2: Khả năng tích hợp tracking affiliate với các nền tảng web bán hàng (lấp lỗ hổng)

- Ngày truy cập: 2026-11-25
- Phạm vi: chỉ tìm kiếm web và đọc trang. Đã dùng khoảng 26 lần gọi công cụ (vượt ngân sách 18 vì nhiều trang tài liệu bị cắt hoặc trả 403/404).
- Quyết định cần phục vụ: lưu `click_id` lúc người mua đến web, gắn mã đó vào đơn, rồi nhận đơn và trạng thái đơn qua webhook hoặc API.
- Không lặp lại các điểm vòng 1 đã xác nhận (Haravan HMAC, note_attributes, landing_site_ref, ScriptTag display_scope; Sapo có webhook orders/*; Shopify bỏ script tag ở Thank you).

## Claims

Định dạng: claim; URL; nhà xuất bản; ngày xuất bản; ngày truy cập; độ tin cậy; lớp

### Haravan
- C1. Tài liệu webhook công khai của Haravan **không liệt kê đầy đủ các topic**. Trang "Connect webhook" chỉ nêu ví dụ `user/update`, `app/uninstalled`, `products/update`, `shop/update`, và ghi rằng danh sách sự kiện đầy đủ chỉ hiện trong trang webhook của app trên partner portal sau khi đăng ký callback URL; https://docs.haravan.com/docs/tutorials/webhooks/connect-webhook/; Haravan; unknown; 2026-11-25; cao (về việc tài liệu thiếu danh sách); api-capability
- C2. Webhook app của Haravan dùng HTTPS và header HMAC-SHA256. Haravan thử gửi lại 19 lần trong 48 giờ, rồi xóa subscription sau 19 lần lỗi liên tiếp. Webhook cần scope `wh_api`; https://docs.haravan.com/docs/tutorials/webhooks/connect-webhook/ (theo snippet tìm kiếm, chưa đọc trực tiếp phần này); Haravan; unknown; 2026-11-25; trung bình; api-capability
- C3. Ngoài webhook của app còn có "Private webhook", cấu hình trong admin cửa hàng (Cài đặt > Thông báo). Payload có `org_id` và `topic`, xác thực không bắt buộc; https://docs.haravan.com/docs/tutorials/webhooks/private-webhook/ (snippet); Haravan; unknown; 2026-11-25; trung bình; integration-pattern
- C4. Mục Orders của Omni API có 3 trang con: Order, Refund, Transaction. Theo tài liệu, `landing_site` là "URL for the page where the buyer landed", `landing_site_ref` là "the ref for the page where the buyer landed", còn `note_attributes` là mảng name/value hiện trong mục "Additional details" của đơn. Mô tả của `referring_site` bị chép nhầm thành mô tả của refunds, tức là tài liệu có lỗi; https://docs.haravan.com/docs/omni-apis/orders/; Haravan; unknown; 2026-11-25; cao; api-capability
- C5. Danh mục Omni API (AccessScope, Customers, Discounts, Events, Inventory, Metafield, Online store, Orders, Products, Shipping, Store properties, Subscription) không có trang riêng cho Checkout hay Cart/AJAX; https://docs.haravan.com/docs/omni-apis/; Haravan; unknown; 2026-11-25; cao (chỉ về cấu trúc tài liệu); api-capability
- C6. Haravan có cổng Partners (partners.haravan.com) và mục tài liệu "Partner Apps". Trang chủ tài liệu không nêu điều kiện hay phí để lên App Store; https://docs.haravan.com/; Haravan; unknown; 2026-11-25; thấp (về điều kiện); app-store

### Sapo
- C7. Danh sách topic webhook hợp lệ của Sapo gồm `orders/create`, `orders/delete`, `orders/updated`, `orders/paid`, `orders/cancelled`, `orders/fulfilled`, `orders/partially_fulfilled`, `order_transactions/create`, **`refunds/create`**, `carts/create`, `carts/update`, `fulfillments/create`, `fulfillments/update`, `app/uninstalled`, cùng các topic về sản phẩm và khách hàng; https://support.sapo.vn/sapo-webhook; Sapo; unknown; 2026-11-25; cao; api-capability
- C8. Trang webhook của Sapo không nhắc tới chữ ký HMAC hay header signature. Phần tổng quan cũng lệch với danh sách topic: có nêu `app/charge` nhưng thiếu `carts/*`; https://support.sapo.vn/sapo-webhook; Sapo; unknown; 2026-11-25; trung bình (không thấy HMAC trong tài liệu, không có nghĩa là chắc chắn không có); api-capability
- C9. Order của Sapo có `note_attributes` ("Các thông tin thêm được đưa vào Order", gồm cặp name/value), `landing_site` ("Địa chỉ URL của trang từ đó người mua truy cập vào Shop", ví dụ `?source=abc`), `referring_site` và `source_name`. **Không có `landing_site_ref`**; https://support.sapo.vn/cac-thuoc-tinh-cua-order-api; Sapo; unknown; 2026-11-25; cao; api-capability
- C10. Trạng thái hoàn tiền và hủy đơn của Sapo nằm ở `financial_status` (gồm `partially_refunded`, `refunded`, `voided`), mảng `refunds` ("Danh sách tất cả các Refund thực hiện trên Order"), `cancelled_on` và `cancel_reason` (customer, fraud, inventory, other); https://support.sapo.vn/cac-thuoc-tinh-cua-order-api; Sapo; unknown; 2026-11-25; cao; api-capability
- C11. Sapo có ScriptTag API để nạp JavaScript lên các trang storefront: `src` phải là https, chỉ hỗ trợ event `onload`, và tag tự bị xóa khi gỡ app. Tài liệu không nói ScriptTag có chạy ở trang checkout hay trang cảm ơn hay không; https://support.sapo.vn/scripttag (snippet); Sapo; unknown; 2026-11-25; trung bình; api-capability
- C12. Khi tạo Order qua API, cờ `send_webhooks` quyết định có bắn webhook hay không. Đơn tạo qua API không lưu thông tin thanh toán và không sinh transaction; https://support.sapo.vn/phuong-thuc-post-cua-order-phan-2 và https://support.sapo.vn/gioi-thieu-order-api (snippet); Sapo; unknown; 2026-11-25; trung bình; api-capability
- C13. Sapo có hình thức "Ứng dụng riêng (Private Apps)", nên một merchant có thể tự cấp API key mà không cần app nằm trên kho app; https://support.sapo.vn/ung-dung-rieng-private-apps (chỉ thấy tiêu đề trong kết quả tìm kiếm); Sapo; unknown; 2026-11-25; thấp; integration-pattern

### WooCommerce
- C14. REST API v3 của WooCommerce có `meta_data` trên Order (mảng các `{id (read-only), key, value}`, mô tả "Meta data."). Trường này xuất hiện trong schema POST và PUT của orders, nên có thể ghi `click_id` vào order meta qua API; https://woocommerce.github.io/woocommerce-rest-api-docs/; WooCommerce; unknown; 2026-11-25; cao; api-capability
- C15. Các topic webhook đơn hàng gồm `order.created`, `order.updated`, `order.deleted` và **`order.restored`**. Riêng `order.restored` có trong dropdown admin và trong code nhưng không có trong danh sách topic của tài liệu REST chính thức; https://hookdeck.com/webhooks/woocommerce/events; Hookdeck (bên thứ ba); unknown; 2026-11-25; trung bình; api-capability
- C16. Webhook WooCommerce được ký bằng một hash sinh từ secret và đặt trong header. Nếu để trống ô Secret thì mặc định dùng consumer secret của API user. Trang này không nêu tên header và không liệt kê từng topic đơn hàng; https://woocommerce.com/document/webhooks/; WooCommerce; unknown; 2026-11-25; cao (về cơ chế), thấp (về tên header); api-capability

### Shopify
- C17. Sự kiện `checkout_completed` của Web Pixels API bắn một lần cho mỗi checkout, thường ở trang Thank you. Nếu có upsell hoặc post-purchase thì nó bắn ở trang upsell đầu tiên, và không bắn nếu trang lỗi tải. Payload có `checkout.order.id` (chỉ khác null ở sự kiện này), `totalPrice`, `discountApplications` và `attributes` ("A list of attributes accumulated throughout the checkout process"). App pixel đăng ký qua `register(({analytics}) => analytics.subscribe('checkout_completed', …))` trong `@shopify/web-pixels-extension`; https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed; Shopify; unknown; 2026-11-25; cao; integration-pattern
- C18. Trang về `checkout_completed` không nói pixel có đọc được cookie hay storage hay không (chỉ có `navigator.cookieEnabled`); https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed; Shopify; unknown; 2026-11-25; cao (về việc trang không nêu); integration-pattern
- C19. Theo một nhân viên Fivetran, trường `landing_site` của Shopify Order đã bị deprecate và được thay bằng `customer_visit`; https://support.fivetran.com/hc/en-us/community/posts/7546099331223; Fivetran community (bên thứ ba); unknown; 2026-11-25; thấp; api-capability

### KiotViet
- C20. Public API Retail của KiotViet có webhook dạng push. Bên tích hợp đăng ký bằng POST, khai báo type, url, trạng thái và secret. Request được ký HMAC-SHA256 qua header `X-Hub-Signature`. Endpoint phải phản hồi trong 5 giây và sẽ bị ngừng gửi nếu trả một số mã 4xx. Có payload cho `order.update`; https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/retail-ket-noi-api/public-api/ (tóm tắt từ kết quả tìm kiếm); KiotViet; ~2025-12 (suy từ đường dẫn ảnh); 2026-11-25; trung bình; api-capability
- C21. Mục lục phần Webhook (2.11) của Public API Retail có các nhóm Khách hàng, Hàng hóa, Tồn kho, **Đặt hàng**, **Hóa đơn**, Bảng giá, Danh mục, Chi nhánh và Thanh toán QR. Order có `description` và `saleChannelId`, nhưng không thấy trường tùy chỉnh. Trong phần đã đọc được, không thấy API trả hàng; cùng URL C20; KiotViet; ~2025-12; 2026-11-25; trung bình (chưa đọc được tên Type chính xác của nhóm Hóa đơn); api-capability
- C22. Public API cho ngành F&B chỉ có webhook customer, product và stock, **không có webhook đơn**; https://www.kiotviet.vn/public-api-fnb/ (snippet); KiotViet; unknown; 2026-11-25; trung bình; api-capability
- C23. Public API và Webhook là tính năng trả phí. Với ngành bán lẻ, giá từ 8.000đ/ngày; https://www.kiotviet.vn/phi-dich-vu (snippet); KiotViet; unknown; 2026-11-25; thấp; app-store

### Nhanh.vn
- C24. Nhanh.vn có webhook "Nhận cập nhật trạng thái đơn hàng" gửi POST realtime tới URL lắng nghe, gồm id, status, reason và carrierId. Tuy nhiên, tài liệu nói chỉ những đơn do hệ thống khác gửi sang Nhanh.vn mới nhận được cập nhật này, đơn tạo trực tiếp trên Nhanh.vn thì không; https://apidocs.nhanh.vn/v1/listen-webhooks-from-nhanh.vn/listenorder (snippet); Nhanh.vn; unknown; 2026-11-25; trung bình; api-capability
- C25. API v3 có các endpoint `order/add` và `order/edit`. Webhook sản phẩm dùng tên sự kiện như `productAdd` và `productUpdate`, kèm `webhooksVerifyToken`. Không tìm được trang webhook đơn của v3 (`/webhooks/order` trả 404); https://apidocs.nhanh.vn/v3/order/add, https://apidocs.nhanh.vn/webhooks/product; Nhanh.vn; unknown; 2026-11-25; thấp; api-capability

### Thị phần
- C26. Theo snippet của AfterShip, tính theo số cửa hàng ở VN: WooCommerce 58,90%, Sapo 11,86%, Haravan 10,62%, Shopify 3,70%. Tính theo doanh số ước tính: WooCommerce khoảng 46,9%, Haravan khoảng 7,9%. Trang trả 403 nên chưa đọc được phương pháp và ngày dữ liệu; https://www.aftership.com/ecommerce/statistics/regions/vn; AfterShip (tracker bên thứ ba); 2025 (theo tiêu đề); 2026-11-25; thấp; market-share
- C27. Theo snippet của WMTips, thị phần nền tảng e-commerce ở VN là WooCommerce khoảng 74,2%, Haravan 14,1%, OpenCart 3,1%. Trang trả 403 nên chưa kiểm chứng được; https://www.wmtips.com/technologies/e-commerce/country/vn/; WMTips; unknown; 2026-11-25; thấp; market-share

## Bảng cập nhật

Ký hiệu: ✔ có bằng chứng · ✖ có bằng chứng là không có · ? chưa rõ. Ghi chú "V1" là điểm đã xác nhận ở vòng 1.

| Nền tảng | Kho app | Webhook đơn | Webhook hoặc dữ liệu hoàn tiền | API đơn | Script ở checkout/thank-you | Thuộc tính đơn tùy chỉnh |
|---|---|---|---|---|---|---|
| Haravan | ✔ có Partner portal (C6); ? điều kiện/phí | ? danh sách topic không công khai (C1); ✔ cơ chế HMAC, retry (C2) | ✔ có trang Refund API (C4); ? topic webhook refund | ✔ (C4, V1) | ? ScriptTag ở checkout chưa rõ (V1 chỉ có display_scope) | ✔ note_attributes, landing_site_ref (C4) |
| Sapo | ? | ✔ create/updated/paid/cancelled/fulfilled/delete (C7) | ✔ `refunds/create`, financial_status refunded (C7, C10) | ✔ (C9, C10) | ? ScriptTag chỉ có `onload` storefront (C11) | ✔ note_attributes, landing_site; ✖ landing_site_ref (C9) |
| WooCommerce | không cần kho app (plugin, niềm tin chưa kiểm chứng) | ✔ created/updated/deleted/restored (C15) | ? không có topic refund riêng trong nguồn đọc được | ✔ (C14) | ? (hook PHP chưa kiểm chứng vòng này) | ✔ meta_data (C14) |
| Shopify | ? (không kiểm chứng vòng này) | ? (không kiểm chứng vòng này) | ? | ? | ✔ chỉ qua web pixel `checkout_completed` (C17); ✖ script tag (V1) | ✔ `attributes` trong pixel (C17); ? landing_site bị deprecate (C19) |
| KiotViet (Retail) | ✔ API trả phí (C23) | ✔ order.update, nhóm Đặt hàng và Hóa đơn (C20, C21); ✖ F&B (C22) | ? không thấy API trả hàng (C21) | ✔ (C21) | ✖ không áp dụng (POS) | ? chỉ có description và saleChannelId (C21) |
| Nhanh.vn | ? | ? chỉ có webhook trạng thái cho đơn do hệ thống ngoài đẩy vào (C24) | ? | ✔ order/add, edit (C25) | ? | ? |
| Pancake, Bizfly, OpenCart | ? | ? | ? | ? | ? | ? |

## Đầu mối
- Haravan: danh sách topic đầy đủ chỉ thấy được trong partner portal sau khi tạo app (C1). Cần tạo một app thử trên partners.haravan.com để chụp danh sách này. Nên đọc thêm trang Refund API (`/docs/omni-apis/orders/` > Refund) và mục Partner Apps (`/docs/partners/`) để biết điều kiện lên kho app.
- Sapo: kiểm tra chữ ký HMAC bằng cách nhận thử một webhook thật. Đọc các trang ScriptTag và Private Apps đầy đủ. Tìm trang chính sách đối tác hoặc App Store của Sapo (apps.sapo.vn).
- KiotViet: đọc lại khoảng ký tự 100000–180000 của trang Public API để lấy chính xác Type của nhóm Hóa đơn (dự đoán `invoice.update`, chưa kiểm chứng).
- Nhanh.vn: tài liệu có `https://apidocs.nhanh.vn/sitemap.md` và `llms-full.txt`, có thể dùng để tìm webhook đơn của v3.
- Shopify: vòng sau cần đọc `shopify.dev` về webhook topics (orders/create, orders/updated, orders/cancelled, refunds/create), về `customAttributes` của Order trong GraphQL, và về `browser.cookie` trong Web Pixels API (ghi `click_id` vào cart attributes ở storefront rồi đọc lại ở `checkout.attributes`).
- WooCommerce: trang `developer.woocommerce.com/docs/apis/rest-api/v3/webhooks/` (có trong kết quả tìm kiếm) là nguồn chính thức cho danh sách topic. Cần đọc trực tiếp.
- Thị phần: tất cả số liệu đều đến từ tracker bên thứ ba, trang trả 403 và các nguồn lệch nhau nhiều. Có thể thử `trends.builtwith.com/shop/country/Vietnam`.

## Không thấy
- Haravan: danh sách topic webhook đơn và hoàn tiền trong tài liệu công khai; việc ScriptTag có chạy ở checkout hay thank-you không; cart attributes do storefront đặt; điều kiện và phí lên App Store.
- Sapo: chữ ký HMAC; ScriptTag ở checkout hay thank-you; điều kiện lên App Store.
- WooCommerce: tên hook PHP ở bước checkout (ví dụ `woocommerce_checkout_create_order`, `woocommerce_checkout_update_order_meta`) vẫn là niềm tin chưa kiểm chứng vì vòng này không đọc tài liệu. Cũng chưa đọc plugin affiliate trên wordpress.org (Awin, CJ, Impact, Admitad, Tradedoubler).
- Shopify: chưa đọc tài liệu chính thức về webhook topics, `note_attributes`/`customAttributes` và `landing_site` trong vòng này.
- Pancake (pages.fm, POS), Bizfly, OpenCart: chưa tìm vì hết ngân sách.
- Báo cáo của Bộ Công Thương hoặc VECOM về thị phần nền tảng web: chưa tìm thấy.

## Mâu thuẫn
- Thị phần ở VN: AfterShip cho WooCommerce 58,9% và Haravan 10,6%, còn WMTips cho WooCommerce 74,2% và Haravan 14,1%. Hai bên khác nhau về cách nhận diện và cách đếm (C26, C27).
- Sapo: phần tổng quan của trang webhook nêu `app/charge` và thiếu `carts/*`, không khớp với danh sách topic hợp lệ trên cùng trang (C8).
- Haravan: mô tả `referring_site` trong Order API bị chép nhầm thành "A list of refunds applied to the order" (C4).
- WooCommerce: `order.restored` có trong code và admin nhưng không có trong danh sách topic của tài liệu REST (C15).
- Nhanh.vn: webhook trạng thái đơn chỉ áp dụng cho đơn do hệ thống ngoài đẩy vào, trong khi mạng affiliate lại cần đơn phát sinh trên chính web của merchant. Điều này có thể khiến Nhanh.vn không dùng được làm nguồn đơn (C24).
