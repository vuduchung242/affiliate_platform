# Digest D3 – Tracking & Fraud, vòng 2 (r2-1)

- Chủ đề: bảo mật postback, cookie window/attribution, chống gian lận cho mạng affiliate trên web
- Quyết định phục vụ: cơ chế xác thực postback; cookie window mặc định; bộ quy tắc gian lận khởi điểm
- Ngày truy cập mọi nguồn: 2026-11-25
- Ngân sách đã dùng: khoảng 19 lần gọi công cụ. Có 2 trang không đọc được (TUNE trả 403; Awin wiki chuyển hướng về trang chủ), nên phần TUNE chỉ dựa trên đoạn trích kết quả tìm kiếm.
- Ghi chú phương pháp: nhiều claim lấy từ đoạn trích trên trang kết quả tìm kiếm của trang chính thức, không đọc toàn văn. Các claim đó được hạ một bậc độ tin cậy và ghi "(trích SERP)".

## 1. Claims

Định dạng: claim; URL; nhà xuất bản; ngày xuất bản; ngày truy cập; độ tin cậy; lớp

### Xác thực postback / conversion API (security)

1. Impact Conversions API dùng HTTP Basic Auth (username = Account SID, password = Auth Token). Endpoint có dạng POST `https://api.impact.com/Advertisers/<AccountSID>/Conversions`. Token được tạo trong Settings > Technical > API; https://integrations.impact.com/impact-brand/reference/authentication; impact.com; unknown; 2026-11-25; trung bình–cao (trích SERP, trang chính thức); security
2. Theo một hướng dẫn bên thứ ba, Impact Conversions API chỉ cho ghi thêm: không sửa hay xóa conversion qua API. Lỗi xác thực trả 401; https://composable-docs.zeotap.com/destinations/advertising/impact/; Zeotap; unknown; 2026-11-25; thấp–trung bình (bên thứ ba); security
3. TUNE/HasOffers có "Offer Whitelist" cho IP postback. Có thể nhập IP đơn, dải IP hoặc subnet, không hỗ trợ wildcard. Conversion bắn từ IP ngoài whitelist bị từ chối. Nếu IP của advertiser là động, TUNE khuyên dùng security token thay thế; https://support.tune.com/hc/en-us/articles/1500007722942; TUNE; unknown; 2026-11-25; trung bình (trích SERP, trang bị 403); security
4. "Advertiser security token" của TUNE gắn với từng advertiser, hoạt động như API key. Advertiser nối tham số `security_token` vào URL postback. Tính năng chỉ bật sau khi bấm "Apply Token". Postback thiếu token bị ghi là rejected. Chỉ có ở gói Enterprise; https://support.tune.com/hc/en-us/articles/1500008229962; TUNE; unknown; 2026-11-25; trung bình (trích SERP); security
5. Everflow có whitelist IP và whitelist domain theo advertiser (ở cấp advertiser chỉ có whitelist, không có blacklist). Mỗi dòng một IP, không cho dải hay wildcard. Domain chỉ nhập root domain. Whitelist chỉ có hiệu lực khi bật "Enforce Advertiser Whitelist" ở cấp offer; mặc định tắt, có thể bật hàng loạt bằng Bulk Edit. Khi bật, conversion từ IP hoặc domain ngoài whitelist bị chặn hoàn toàn; https://helpdesk.everflow.io/customer/ip-domain-whitelisting-for-advertisers; Everflow; unknown; 2026-11-25; cao (đã đọc trang); security
6. Everflow chặn ở 3 cấp. IP block cấp offer và blacklist cấp account áp lúc click, theo IP phiên. Whitelist cấp advertiser áp lúc conversion, theo IP của conversion; https://helpdesk.everflow.io/customer/ip-domain-whitelisting-for-advertisers; Everflow; unknown; 2026-11-25; cao; security/tracking-pattern
7. Everflow công bố danh sách IP máy chủ dùng để bắn postback đi, để đối tác allowlist chiều ngược lại; https://helpdesk.everflow.io/customer/everflow-server-ips; Everflow; unknown; 2026-11-25; trung bình (trích SERP); security
8. Whitelist cho API của Everflow là cấu hình riêng (Control Center > Security > API Whitelist). Để trống thì nhận API từ mọi IP. Tài liệu developer cho webhook khuyên giới hạn theo dải IP của Everflow, hoặc kiểm tra payload bằng shared secret nếu có cấu hình; https://developers.everflow.io/user-guide/security; Everflow; unknown; 2026-11-25; trung bình (trích SERP; chưa rõ shared secret có áp cho postback hay không); security
9. Partnerize API dùng HTTP Basic Auth (username = application_key, password = user_key). Chưa thấy tài liệu chính thức về cách xác thực riêng cho endpoint conversion S2S; https://api-docs.partnerize.com/brand; Partnerize; unknown; 2026-11-25; trung bình (trích SERP); security
10. Theo Hightouch, conversion gửi tới Partnerize nhận 200 OK rồi vào trạng thái pending để duyệt sau; https://hightouch.com/docs/destinations/partnerize; Hightouch; unknown; 2026-11-25; thấp–trung bình (bên thứ ba); tracking-pattern
11. Postback của Admitad có tham số `postback_key` (khóa bí mật). URL mẫu gồm campaign_code, postback=1, postback_key, action_code, uid, order_id; https://admitad.useresponse.com/knowledge-base/article/integration-via-postback-request_2; Admitad; unknown; 2026-11-25; trung bình (trích SERP); security
12. Auto-verification (revision) của Admitad/Mitgo ký bằng HMAC-SHA1. `revision_sign` = hex digest HMAC-SHA1(key = `revision_secret_key`, msg = campaign_code + order_id). Các tài liệu ghi khác nhau về tên khóa và độ dài: 40 ký tự `revision_secret_key` ở Mitgo, 32 ký tự `revision_key` ở KB Admitad; https://support.mitgo.com/hc/en-us/articles/4405920526353; Mitgo (công ty mẹ của Admitad, theo hiểu biết sẵn có, chưa kiểm chứng trong lượt này); unknown; 2026-11-25; trung bình (trích SERP); security
13. Yandex mô tả `postback_key` của Admitad là khóa bí mật để kiểm tra tính xác thực của request; https://yandex.ru/support/kit/ru/integration/affiliate-network/admitad; Yandex; unknown; 2026-11-25; trung bình; security

### Cookie window & attribution

14. Awin coi 30 ngày là chuẩn ngành, nhưng mỗi chương trình có thể khác. Thời hạn do merchant đặt; https://help.awin.com/docs/understanding-cookies-in-affiliate-marketing; Awin; unknown; 2026-11-25; trung bình (trích SERP); attribution
15. Commission Factory cũng ghi chuẩn ngành là 30 ngày, nhưng phần lớn đơn phát sinh trong khoảng 24 giờ tới 7 ngày sau click; https://help.commissionfactory.com/cookie-length; Commission Factory; unknown; 2026-11-25; trung bình (trích SERP; không có số liệu đi kèm); attribution
16. Awin mặc định "last contact wins" kết hợp thứ bậc cookie: cookie post-click gần nhất được hưởng hoa hồng. Publisher có browser extension phải khai báo và có thể bị xếp vào trạng thái "Soft Click"; https://help.awin.com/docs/awin-cookie-types-and-attribution-hierarchy; Awin; unknown; 2026-11-25; trung bình (trích SERP); attribution
17. Impact mô tả các mô hình first-click, last-click (mặc định của đa số chương trình), linear và position-based 40/20/40. Đây là bài blog, không phải tài liệu cấu hình nền tảng; https://impact.com/partnerships/choose-marketing-attribution-model/; impact.com; unknown; 2026-11-25; thấp–trung bình (nội dung marketing); attribution
18. Everflow mặc định cửa sổ tối đa 90 ngày giữa click và Base Conversion đầu tiên; https://helpdesk.everflow.io/customer/how-to-enable-click-to-conversion-time; Everflow; unknown; 2026-11-25; trung bình (trích SERP); attribution

### Fraud

19. Everflow lấy click-to-conversion (CTC) dưới 5 giây làm cờ đỏ cho coupon poaching (chèn click ngay trước checkout). Mức nền thường thấy của e-commerce là 10–30 phút. Biện pháp: đặt ngưỡng CTC min/max trong Offers > Tracking & Controls để tự từ chối, và bật alert "Click to Conversion Time High"; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; cao (đã đọc trang); fraud
20. Everflow coi conversion đến hơn 24 giờ sau click là dấu hiệu click stuffing (bắn click nền, chờ trùng một đơn thật). Theo dõi thêm alert Invalid Click Rate; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; cao; fraud
21. Everflow khuyên rà các offer có hơn 30% conversion đến sau 24 giờ. Tài liệu tổng quan ghi gian lận kiểu này thường có CTC dưới 15 giây và gợi ý đặt min 15 giây để chặn conversion của bot; https://helpdesk.everflow.io/customer/fraud-prevention-detection; Everflow; unknown; 2026-11-25; trung bình (trích SERP); fraud
22. Theo Everflow, cờ proxy cũng bắt cả trình duyệt riêng tư và mạng doanh nghiệp, nên một mình nó không chứng minh gian lận. Ví dụ: một đối tác email có hơn nửa traffic bị gắn cờ nhưng đơn vẫn hợp lệ. Quy trình: để ở "Fail Traffic" (cho đi qua nhưng đánh dấu fail), sau 1–2 tuần xem lại rồi mới chuyển sang Block; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; cao; fraud
23. Tín hiệu bot hoặc traffic kém của Everflow: nhiều add-to-cart nhưng 0 checkout, hoặc có conversion mà không có sự kiện funnel phía trước. So sánh funnel theo partner và bật alert EVR Drop; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; cao; fraud
24. Everflow nêu CVR điển hình theo kênh để đặt alert CVR Spike: Meta/Social 1–3%, Influencer/Coupon 5–15%, Email/Retargeting 10–25%, Search/SEO 3–8%; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; trung bình–cao (chuẩn do nhà cung cấp tự nêu, không công bố phương pháp); fraud
25. Everflow không có alert tự động cho tỉ lệ hoàn tiền. Phải xem thủ công hằng tuần ở Reporting > Refunds, so sánh giữa các partner, nhất là sau đợt khuyến mãi; https://helpdesk.everflow.io/customer/fraud-detection-for-ecommerce; Everflow; unknown; 2026-11-25; cao; fraud
26. Awin có đội Partner Compliance (khoảng 15 chuyên viên) quét mạng lưới bằng công cụ nội bộ. Publisher được kiểm tra gian lận tự động ngay khi đăng ký. Awin không công bố chi tiết cách phát hiện; https://help.awin.com/docs/fraud-prevention-measures-at-awin; Awin; unknown; 2026-11-25; trung bình (trích SERP); fraud
27. Vụ eBay: năm 2008 eBay kiện Shawn Hogan cùng Brian và Todd Dunning về cookie stuffing. Hogan nhận tổng cộng hơn 28 triệu USD hoa hồng (con số tổng, không phải toàn bộ là tiền gian lận). Ngày 2014-05-02, Hogan bị kết án 5 tháng tù, phạt 25.000 USD và 3 năm quản chế, sau khi nhận tội một tội danh wire fraud; https://martech.org/top-ebay-affiliate-sentenced-5-months-prison-wire-fraud; MarTech (Search Engine Land); 2014-05; 2026-11-25; trung bình–cao (báo chí, khớp với Wikipedia); fraud
28. Brian Dunning bị kết án 15 tháng tù. Theo DOJ, khoản hoa hồng gian lận Dunning nhận từ eBay là 200.000–400.000 USD; https://www.justice.gov/usao-ndca/pr/laguna-niguel-man-receives-fifteen-month-prison-term-defrauding-ebay; U.S. DOJ, USAO N.D. Cal.; 2014-08 (niềm tin chưa kiểm chứng về tháng); 2026-11-25; cao (nguồn chính phủ, trích SERP); fraud

### Locking / auto-approve (tracking-pattern)

29. Impact có hai kiểu locking: (a) theo số ngày, tối đa 90 ngày; (b) tháng + ngày tính từ cuối tháng, ví dụ "0 tháng 47 ngày sau cuối tháng" thì action tháng 1 khóa ngày 19/3. Đã khóa thì không sửa được nữa. Trang không ghi giá trị mặc định và không nói action pending có tự duyệt hay không; https://help.impact.com/brand/what-would-you-like-to-learn-about/readme/set-action-locking-and-payment-scheduling-periods; impact.com; unknown; 2026-11-25; cao (đã đọc trang); tracking-pattern
30. Awin gọi đây là Auto-Validation Period (AVP): quá hạn mà advertiser chưa xử lý thì đơn tự chuyển sang approved, kể cả đơn sau đó bị trả hàng. Gói Awin Access tối đa 67 ngày; Accelerate/Advanced tùy ngành và hợp đồng. Awin khuyên AVP = thời hạn trả hàng + 7 ngày (ví dụ trả hàng 30 ngày thì AVP 37 ngày); https://help.awin.com/docs/auto-validation; Awin; unknown; 2026-11-25; trung bình–cao (trích SERP, trang chính thức); tracking-pattern
31. Bảng cũ trên Awin wiki quy đổi thời hạn trả hàng 7/14/21/30/45/60 ngày thành AVP 14/21/28/37/52/67 ngày. Một bài support khác của Awin lại ghi tự duyệt sau 60 ngày; https://wiki.awin.com/index.php/Returns_period; Awin; unknown (cũ); 2026-11-25; trung bình (nguồn cũ, có mâu thuẫn); tracking-pattern
32. Webgains có "flexible recall" theo lock date. Commission Factory có trang transaction validations (chưa đọc chi tiết); https://knowledgehub.webgains.com/home/flexible-recall; Webgains; unknown; 2026-11-25; thấp (chỉ thấy tiêu đề); tracking-pattern
33. Một blog cũ cho rằng CJ khóa mặc định vào ngày 10 hằng tháng (ngày 20 với chương trình SaS). Trang không có ngày đăng nên coi là niềm tin chưa kiểm chứng; https://www.amnavigator.com/?p=2989; AM Navigator (blog); unknown; 2026-11-25; thấp; tracking-pattern

## 2. Bảng: kiểu gian lận × tín hiệu × biện pháp × nguồn

| Kiểu gian lận | Tín hiệu phát hiện (có bằng chứng) | Biện pháp | Nguồn |
|---|---|---|---|
| Coupon poaching / chèn click trước checkout | CTC < 5 giây (mức nền e-com 10–30 phút) | Ngưỡng CTC min để tự từ chối; alert CTC | Everflow e-com (claim 19) |
| Bot / conversion tự động | CTC < 15 giây; có conversion mà thiếu sự kiện funnel; nhiều ATC mà 0 checkout | CTC min 15 giây; so sánh funnel theo partner; alert EVR Drop | Everflow (claims 21, 23) |
| Click stuffing / cookie stuffing | Conversion > 24 giờ sau click; hơn 30% conversion của offer đến sau 24 giờ; Invalid Click Rate tăng | Ngưỡng CTC max; alert Invalid Click Rate | Everflow (claims 20, 21) |
| Cookie stuffing (vụ thật) | Không có bằng chứng tín hiệu kỹ thuật trong lượt này (iframe, referrer rỗng, click không hiển thị: chưa kiểm chứng) | Truy tố hình sự (wire fraud) | MarTech, DOJ (claims 27, 28) |
| Proxy / IP ẩn danh, trung tâm dữ liệu | Tỉ lệ click gắn cờ proxy cao; cờ có dương tính giả (private browser, mạng công ty) | Fail Traffic trước, 1–2 tuần sau mới Block | Everflow (claim 22) |
| Đơn ảo / spike | CVR vượt chuẩn kênh (vd Social > 3%, Coupon > 15%); tổng conversion tăng đột biến | Alert CVR Spike theo từng loại traffic | Everflow (claim 24) |
| Tự mua / hoàn hủy cao | Tỉ lệ refund dồn vào vài partner, nhất là sau khuyến mãi | Rà thủ công hằng tuần; đặt locking/AVP dài hơn thời hạn trả hàng | Everflow (claim 25); Awin AVP (claim 30) |
| Postback giả mạo | Postback từ IP lạ hoặc thiếu token | IP/domain allowlist; security token; ký HMAC | TUNE, Everflow, Admitad (claims 3–5, 11–12) |
| Browser extension cướp attribution | Chưa có tín hiệu cụ thể | Bắt khai báo extension; trạng thái "Soft Click" | Awin (claim 16) |
| Brand bidding | Không tìm thấy trong lượt này | – | – |
| Typosquatting | Không tìm thấy trong lượt này | – | – |
| Coupon leak (lộ mã độc quyền) | Không tìm thấy nguồn riêng; CTC ngắn chỉ là tín hiệu gián tiếp | – | – |

## 3. Đầu mối (gợi ý cho thiết kế, suy luận từ bằng chứng trên)

- **Xác thực postback:** các mạng lớn đã kiểm chứng đều dùng secret dùng chung hoặc IP allowlist, không ai dùng OAuth cho postback. Cụ thể: TUNE dùng token trong URL hoặc IP whitelist; Everflow dùng IP/domain whitelist; Admitad dùng `postback_key` cộng HMAC-SHA1 cho revision. Với conversion API thì Impact và Partnerize dùng Basic Auth. Gợi ý khởi điểm: token bí mật theo advertiser (tham số hoặc header), cộng allowlist IP tùy chọn bật theo offer (mặc định tắt như Everflow), cộng chữ ký HMAC-SHA256 trên các trường then chốt (order_id, amount, click_id) để chống sửa giá trị. Trong các nguồn đã kiểm chứng, chỉ Admitad dùng HMAC, và dùng SHA1.
- **Allowlist IP:** cần có phương án dự phòng cho advertiser có IP động. TUNE khuyên chuyển sang token trong trường hợp này.
- **Cookie window mặc định:** 30 ngày là mức mà Awin và Commission Factory đều gọi là chuẩn ngành. Chưa có số liệu theo ngành.
- **Attribution mặc định:** last click (Awin, Impact), kèm thứ bậc cookie (post-click thắng).
- **Locking / auto-approve:** Awin khuyên AVP = thời hạn trả hàng + 7 ngày, trần 67 ngày ở gói thấp; Impact cho tối đa 90 ngày. Gợi ý khởi điểm: thời hạn trả hàng của merchant + 7 ngày, trần 90 ngày.
- **Quy tắc gian lận khởi điểm** (lấy từ Everflow): CTC < 5–15 giây thì từ chối hoặc gắn cờ; theo dõi tỉ lệ conversion > 24 giờ (ngưỡng 30%); alert CVR theo kênh; proxy chỉ gắn cờ fail, không chặn ngay; báo cáo refund theo partner hằng tuần.
- **Cần đọc thêm:** toàn văn trang TUNE (bị 403, thử lại qua developers.tune.com); trang security của developers.everflow.io (shared secret); Impact "Protect"/fraud; Awin Code of Conduct (brand bidding, PPC); trang DOJ về vụ Hogan.

## 4. Không thấy

- CJ (S2S/Evergreen): không tìm được tài liệu xác thực chính thức. Tìm kiếm chỉ trả về CJ Dropshipping, không liên quan.
- PartnerStack: chưa tìm vì hết ngân sách.
- Impact "Protect" / FraudProtect: chưa tìm vì hết ngân sách.
- Cookie window theo ngành (bán lẻ, du lịch, SaaS, tài chính): không tìm thấy số liệu từ nguồn chính thức. Trang Awin wiki "What Should my Cookie Length be" đã chuyển hướng về trang chủ.
- Tài liệu chính thức của nền tảng về cấu hình multi-touch, split hay first-click (trang cài đặt, không phải blog): không thấy.
- Tín hiệu kỹ thuật của cookie stuffing (iframe, referrer rỗng, click không có impression): không có nguồn chính thức trong lượt này.
- Brand bidding, typosquatting, coupon leak, tự mua (cùng thiết bị hoặc cùng địa chỉ với publisher): không có nguồn trong lượt này.
- Tỉ lệ click/conversion làm ngưỡng bot, danh sách IP trung tâm dữ liệu: không thấy ngưỡng cụ thể.
- Impact: chưa thấy tài liệu nói action pending có tự duyệt tại locking date hay không.

## 5. Mâu thuẫn

- **Awin AVP:** tài liệu auto-validation ghi tối đa 67 ngày ở gói Access và khuyên công thức +7 ngày; một bài support ghi tự duyệt sau 60 ngày; transaction query của publisher lại ghi 75 ngày. Có thể khác theo gói, theo thời điểm, hoặc theo loại giao dịch.
- **Admitad:** tên và độ dài khóa ký khác nhau giữa nguồn Mitgo (`revision_secret_key`, 40 ký tự) và KB Admitad (`revision_key`, 32 ký tự).
- **Ngưỡng CTC của Everflow:** trang e-com dùng < 5 giây, trang tổng quan dùng < 15 giây, một playbook dùng 3 phút. Ngưỡng phụ thuộc loại traffic và offer.
- **"Chuẩn 30 ngày" và hành vi thực tế:** Commission Factory ghi phần lớn đơn phát sinh trong 24 giờ tới 7 ngày, nhưng không đưa số liệu.
