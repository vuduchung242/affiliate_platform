# D2 – Tích hợp tracking affiliate với nền tảng website bán hàng VN (vòng r1-1)

- Ngày nghiên cứu / truy cập: 2026-11-25
- Ngân sách đã dùng: khoảng 18 lần gọi công cụ, 9 trang đọc trực tiếp, phần còn lại là đoạn trích từ kết quả tìm kiếm.
- Phạm vi bằng chứng: chắc nhất ở Haravan, Sapo (webhook) và Shopify (pixel, thank-you page). WooCommerce, Nhanh.vn, KiotViet mới có bằng chứng một phần. Pancake, Bizfly, OpenCart, Magento **chưa tìm** trong vòng này.
- Quy ước: claim gắn "(đoạn trích tìm kiếm)" là claim lấy từ đoạn trích kết quả tìm kiếm, chưa mở trang gốc. Các claim này bị hạ độ tin cậy một bậc.

## Claims

Định dạng: claim | URL nguồn | nhà xuất bản | ngày xuất bản | ngày truy cập | độ tin cậy | lớp claim

### Haravan
- C1. Webhook của Haravan đăng ký qua API bằng access token dạng Bearer, cần scope `wh_api`. Haravan gửi một GET kèm verify token để xác minh callback. Mỗi payload được ký HMAC-SHA256 bằng Client Secret trong header `X-Haravan-Hmacsha256`. Haravan chờ phản hồi 5 giây, thử lại 19 lần trong 48 giờ, sau đó xóa subscription. Trang chỉ nêu ví dụ topic `app/uninstalled`, `products/update`, `shop/update`, `user/update`. Danh sách topic đơn hàng không có trên trang; nó nằm trong Partner dashboard. | https://docs.haravan.com/docs/tutorials/webhooks/connect-webhook/ | Haravan | unknown (footer © 2026) | 2026-11-25 | cao (cơ chế); chưa xác minh topic đơn | api-capability
- C2. Order API của Haravan có `GET /com/orders.json`, `GET /com/orders/{id}.json`, `PUT` để cập nhật đơn, và các lệnh `cancel`/`close`/`open`/`confirm`. Scope cần dùng là `com.read_orders` và `com.write_orders`. Đơn có các trường `note_attributes` (mảng name/value), `note`, `landing_site`, `landing_site_ref`, `referring_site`, `source_name`. Trạng thái có `financial_status` (gồm `refunded` và `partially_refunded`), `fulfillment_status`, `cancelled_at`, `cancel_reason`, cùng mảng `refunds`. | https://docs.haravan.com/docs/omni-apis/orders | Haravan | unknown (ví dụ có mốc 2021-10) | 2026-11-25 | cao | api-capability
- C3. Haravan có ScriptTag API: `POST https://apis.haravan.com/web/script_tags.json`, scope `web.read_script_tags` / `com.write_script_tags`. `display_scope` chỉ có giá trị `all`, `event` chỉ có `onload`. Tài liệu không nói script có chạy ở checkout hoặc trang cảm ơn hay không. | https://docs.haravan.com/docs/omni-apis/script_tags | Haravan | unknown (ví dụ có mốc 2022-02) | 2026-11-25 | cao (có API); thấp (phạm vi trang checkout) | api-capability
- C4. Tài liệu Haravan có mục "Partners", có hướng dẫn "Managing app reviews" và Partner dashboard để tạo app. Đây là dấu hiệu có kho app và quy trình duyệt. Chưa thấy điều kiện hay phí. | https://docs.haravan.com/docs/tutorials/webhooks/ | Haravan | unknown | 2026-11-25 | trung bình | app-store
- C5. Similarweb ghi nhận 33.759 website dùng Haravan, 85,23% ở Việt Nam (tự tính: khoảng 28,8 nghìn site). Dữ liệu ngày 2026-11-23. Đây là ước tính bằng nhận diện công nghệ, không phải số shop trả phí. | https://www.similarweb.com/technology/haravan/ | Similarweb | 2026-11 | 2026-11-25 | trung bình | market-share
- C6. Casso kết nối Haravan bằng API token tạo trong "private app" của shop. Điều này cho thấy Haravan có kiểu xác thực private app token, bên cạnh OAuth app (đoạn trích tìm kiếm). | https://docs.casso.vn/tich-hop/haravan | Casso | unknown | 2026-11-25 | trung bình | integration-pattern

### Sapo (Sapo Web, Bizweb cũ)
- C7. Sapo có các topic webhook đơn hàng: `orders/create`, `orders/updated`, `orders/delete`, `orders/paid`, `orders/cancelled`, `orders/fulfilled`, `orders/partially_fulfilled`, `order_transactions/create`, cùng `app/uninstalled`. Webhook được tạo cho app sau khi shop cài Sapo App. Trang không có topic hoàn tiền hay trả hàng riêng. | https://support.sapo.vn/sapo-webhook | Sapo | unknown (footer © 2026) | 2026-11-25 | cao | api-capability
- C8. Trang webhook của Sapo dẫn tới mục Authentication (`/oauth`). Vậy Sapo có luồng OAuth cho app, nhưng chi tiết chưa được đọc. | https://support.sapo.vn/sapo-webhook | Sapo | unknown | 2026-11-25 | trung bình | api-capability
- C9. Sapo tự công bố hơn 230.000 nhà bán hàng. Con số gồm mọi sản phẩm (POS, đa kênh), không riêng website (đoạn trích tìm kiếm, nguồn marketing). | https://sapo.vn/sapo-la-gi.html | Sapo | unknown | 2026-11-25 | thấp | market-share
- C10. Một node cộng đồng n8n cho Sapo tạo webhook topic `orders/create`. Đây là bằng chứng phụ rằng bên thứ ba dùng được API webhook (đoạn trích tìm kiếm). | https://frontend-f26.pages.dev/node/n8n-nodes-sapo@0.2.2-sapowebhook/Default:X%C3%B3a | bên thứ ba (n8n community) | unknown | 2026-11-25 | thấp | integration-pattern

### WooCommerce (WordPress)
- C11. WooCommerce có webhook cấu hình trong admin. Topic gồm sự kiện của orders, coupons, customers, products và Action. Có thể thêm topic tùy chỉnh bằng filter `woocommerce_webhook_topic_hooks`. Secret được dùng để băm payload và đặt vào header; nếu để trống, secret mặc định là consumer secret của API user. Trang không ghi tên topic cụ thể. | https://woocommerce.com/document/webhooks/ | WooCommerce (Automattic) | unknown (footer © 2026) | 2026-11-25 | cao | api-capability
- C12. Tìm trên wordpress.org không thấy plugin chính thức của AccessTrade cho WooCommerce (đoạn trích tìm kiếm, kết quả âm tính). | https://wordpress.org/plugins/ | WordPress.org | n/a | 2026-11-25 | trung bình (âm tính) | integration-pattern

### Shopify
- C13. App pixel (web pixel app extension) chạy trong sandbox `strict` (web worker, không truy cập DOM). Custom pixel chạy trong sandbox `lax` (iframe, không truy cập top frame). Shopify khuyên làm app thay vì custom pixel. Pixel tôn trọng consent; ở vùng cần consent, sự kiện chỉ chạy sau khi khách đồng ý và được phát lại. | https://shopify.dev/docs/apps/build/marketing-analytics/pixels | Shopify | unknown | 2026-11-25 | cao | api-capability
- C14. Từ gói Basic trở lên đều dùng được app tùy biến trang Thank you và Order status. Tùy biến các bước information, shipping, payment là tính năng riêng của Plus. | https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility/checkout-upgrade | Shopify | unknown | 2026-11-25 | cao | api-capability
- C15. Script tags, additional scripts và checkout.liquid trên trang Thank you và Order status đã bị deprecate. Hạn nâng cấp cho Plus là 2025-08-28 (đoạn trích tìm kiếm từ help center và changelog Shopify; lần mở trang không hiện đoạn này). | https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility/checkout-upgrade | Shopify | unknown | 2026-11-25 | trung bình | api-capability
- C16. Shop không phải Plus bị tự động nâng cấp trang Thank you và Order status từ 2026-08-26; additional scripts bị gỡ (đoạn trích tìm kiếm, nguồn bên thứ ba). | https://www.consentmo.com/blog-posts/shopify-thank-you-order-status-upgrade-august-2026 | Consentmo | unknown | 2026-11-25 | thấp | api-capability
- C17. REST Admin API là "legacy" từ 2024-10-01. App mới nên dùng GraphQL Admin API. App nộp lên App Store nên dùng theme app extension thay cho script tag (đoạn trích tìm kiếm). | https://shopify.dev/docs/api/admin-rest/latest/resources/scripttag | Shopify | 2024-10 | 2026-11-25 | trung bình | api-capability / app-store

### Nhanh.vn
- C18. Nhanh.vn có webhook báo thay đổi trạng thái đơn, gửi POST tới URL của app, payload gồm id đơn, status, reason, carrier. Theo đoạn trích, Nhanh chỉ gửi cho đơn được đẩy vào Nhanh từ hệ thống khác, không gửi cho đơn tạo trực tiếp trên Nhanh (đoạn trích tìm kiếm; trang là tài liệu v1). | https://apidocs.nhanh.vn/v1/listen-webhooks-from-nhanh.vn/listenorder | Nhanh.vn | unknown (v1, có thể cũ) | 2026-11-25 | trung bình | api-capability
- C19. Nhanh.vn có Open API v3 cho đơn hàng (thêm, sửa, lịch sử). App được tạo trên open.nhanh.vn và lấy access code qua link kiểu OAuth. Cần tài khoản developer (đoạn trích tìm kiếm). | https://apidocs.nhanh.vn/v3/order/add | Nhanh.vn | unknown | 2026-11-25 | trung bình | api-capability
- C20. Webhook sản phẩm của Nhanh có trường `webhooksVerifyToken` để xác minh nguồn gửi (đoạn trích tìm kiếm). | https://apidocs.nhanh.vn/webhooks/product | Nhanh.vn | unknown | 2026-11-25 | trung bình | api-capability

### KiotViet
- C21. KiotViet cho bật Webhook trong Thiết lập cửa hàng, URL phải là HTTPS. Trang này là hướng dẫn cho ngành khách sạn; không có danh sách sự kiện (đoạn trích tìm kiếm). | https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/hotel-ket-noi-api/thiet-lap-webhook/ | KiotViet | unknown | 2026-11-25 | thấp (cho bán lẻ/website) | api-capability

### Mạng affiliate
- C22. AccessTrade tích hợp với Airbridge (công cụ đo lường mobile) bằng tracking link và postback server-to-server theo mục tiêu chuyển đổi. Đây là mẫu S2S postback, không phải plugin cho nền tảng web (đoạn trích tìm kiếm). | https://airbridge.io/ko/blog/accesstrade-integration | Airbridge | unknown | 2026-11-25 | trung bình | integration-pattern
- C23. Không tìm thấy tích hợp công khai AccessTrade–Haravan hay AccessTrade–Sapo (kết quả âm tính sau một truy vấn). | (truy vấn "AccessTrade Haravan Sapo tích hợp tracking") | n/a | n/a | 2026-11-25 | thấp (âm tính, mới thử một truy vấn) | integration-pattern

### Niềm tin chưa kiểm chứng (không tính là claim)
Các điểm dưới đây đến từ kiến thức sẵn có, chưa có bằng chứng trong vòng này:
- Shopify có webhook `orders/create`, `orders/updated`, `orders/cancelled`, `refunds/create`, đơn có `note_attributes`/metafield, và có kho Shopify App Store.
- WooCommerce có REST API xác thực bằng consumer key/secret, có order meta, và chèn script được bằng hook PHP ở trang thank-you.
- Ecomobi và MasOffer có plugin hoặc app trên các nền tảng này.

## Bảng tóm tắt

| Nền tảng | Kho app / plugin | Webhook đơn | API đơn (xác thực) | Chèn script storefront / thank-you | Thuộc tính đơn tùy chỉnh |
|---|---|---|---|---|---|
| Haravan | ✔ (C4, có Partner và duyệt app; chưa rõ phí) | ✔ cơ chế / ? topic đơn (C1) | ✔ OAuth scope + private app token (C2, C6) | ✔ storefront (C3) / ? thank-you | ✔ `note_attributes`, `landing_site_ref` (C2) |
| Sapo Web | ? (có "Sapo App" theo C7; chưa thấy điều kiện kho) | ✔ create/updated/paid/cancelled/fulfilled; ✖ không có topic refund riêng (C7) | ? OAuth có nhắc tới (C8), chưa đọc API đơn | ? | ? |
| WooCommerce | ✔ thư mục plugin wordpress.org (C12) | ✔ có topic orders, tên chưa xác minh (C11) | ? (chưa kiểm chứng) | ? (chưa kiểm chứng) | ? (chưa kiểm chứng) |
| Shopify | ? (chưa kiểm chứng; C17 gián tiếp) | ? (chưa kiểm chứng) | ✔ GraphQL Admin; REST là legacy (C17) | ✔ storefront qua theme app extension (C17) / ✖ script tag ở thank-you (C15, C16), thay bằng web pixel ✔ (C13) và UI extension (C14) | ? (chưa kiểm chứng) |
| Nhanh.vn | ✔ cổng developer open.nhanh.vn (C19); chưa thấy kho app | ✔ có giới hạn: chỉ đơn đẩy từ ngoài vào (C18) | ✔ Open API v3, xác thực kiểu OAuth (C19) | ? | ? |
| KiotViet (website) | ? | ? (C21, chỉ thấy bật webhook chung) | ? | ? | ? |
| Pancake, Bizfly, OpenCart, Magento | ? chưa tìm | ? | ? | ? | ? |

Đánh giá sơ bộ: theo bằng chứng vòng này, **Haravan** đủ dữ kiện nhất. Nó có webhook ký HMAC, Order API trả đủ trạng thái hủy và hoàn tiền, ScriptTag API, và `note_attributes` để gắn `click_id`. **Sapo** có bộ topic webhook đơn rõ nhất, nhưng còn thiếu thông tin về ScriptTag và thuộc tính đơn. **Shopify** đã bỏ script trên trang thank-you, nên phải làm web pixel app (chạy trong sandbox, theo consent), cộng với webhook và GraphQL phía server.

## Đầu mối đáng theo tiếp
1. Danh sách topic webhook đơn của Haravan: tìm trang "Webhook topics" trong docs.haravan.com hoặc trên Partner dashboard. Cần biết có `orders/cancelled`, `refunds/create` hay không.
2. ScriptTag của Haravan: script có chạy ở trang checkout/thank-you không (`display_scope` chỉ có `all`). Thử trên shop dev. Kiểm tra thêm cart attributes để đẩy `click_id` vào `note_attributes` từ storefront.
3. Sapo: đọc tài liệu Order API (`note_attributes`?), ScriptTag API và điều kiện đưa app lên apps.sapo.vn (support.sapo.vn, mục /oauth).
4. Shopify: đọc trang standard events của Web Pixels API (`checkout_completed`), API `browser.cookie` trong sandbox strict, và ngày tự nâng cấp chính thức cho shop non-Plus. Đối chiếu C16 với changelog của Shopify.
5. Tài liệu hỗ trợ của Awin, "Shopify's checkout extensibility" (help.awin.com/advertisers/docs/en/shopifys-checkout-extensibility): mẫu tham chiếu về cách một mạng affiliate lớn chuyển sang web pixel.
6. Nhanh.vn v3: tài liệu webhook v3 (tên sự kiện đơn, retry). Kiểm tra lại giới hạn "chỉ đơn đẩy từ ngoài vào".
7. KiotViet: tài liệu Public API retail (developer KiotViet) để xem sự kiện `order.update`/`invoice.update` và kiểu xác thực (client_credentials?).
8. AccessTrade, Ecomobi, MasOffer: trang tích hợp cho advertiser (pixel, postback, plugin). Tìm thêm trong kho app Haravan/Sapo theo tên mạng.
9. Thị phần: tìm số site Sapo, WooCommerce, Shopify ở .vn qua BuiltWith, Wappalyzer, Similarweb technology.

## Đã tìm nhưng không thấy
- Tài liệu chính thức về webhook đơn của KiotViet cho bán lẻ/website. Chỉ thấy hướng dẫn cho ngành khách sạn.
- Plugin AccessTrade trên wordpress.org.
- Tích hợp công khai AccessTrade–Haravan và AccessTrade–Sapo.
- Số liệu thị phần độc lập (không do nhà cung cấp tự công bố) cho Sapo. Similarweb technology không nhắc Sapo.
- Topic webhook refund hoặc trả hàng trên trang webhook của Sapo.
- Tên topic đơn cụ thể của WooCommerce trên trang webhooks (trang chỉ ghi nhóm "orders").
- Ngày hết hạn cho shop non-Plus trên trang chính thức của Shopify.

## Mâu thuẫn giữa các nguồn
- Hạn nâng cấp trang Thank you/Order status của Shopify: trang chính thức (theo đoạn trích) ghi 2025-08-28 cho Plus. Consentmo và Fiverr ghi 2026-08-26 (có vẻ là mốc cho non-Plus). Hai ngày có thể không mâu thuẫn mà áp dụng cho hai nhóm gói khác nhau, nhưng ngày cho non-Plus chưa có nguồn gốc chính thức.
- Lần mở trực tiếp trang help.shopify.com không thấy các mốc ngày mà đoạn trích tìm kiếm có nêu. Có thể nội dung đã đổi hoặc nằm ở trang con. Cần đối chiếu lại.
- `fulfillment_status` của Haravan: tài liệu liệt kê `fulfilled`/`null`/`partial`/`restocked`, nhưng response mẫu có `notfulfilled`. Code parser phải xử lý cả hai.
