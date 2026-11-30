# Digest D3: Tracking chuyển đổi và chống gian lận affiliate (vòng 1, lượt 1)

- Ngày truy cập mọi nguồn: 2026-11-25
- Ngân sách: khoảng 19 lần gọi công cụ, đọc thực tế 9 trang (2 trang lỗi: một trang 404 của Everflow, một trang DOJ trả về rỗng).
- Phạm vi: chỉ tìm kiếm web và đọc trang web. Không dùng file nào trong máy.
- Nhãn: **[BẰNG CHỨNG]** là đã đọc trực tiếp ở nguồn gốc. **[THỨ CẤP]** là chỉ thấy qua đoạn trích kết quả tìm kiếm hoặc bài tổng hợp. **[CHƯA KIỂM CHỨNG]** là niềm tin có sẵn, chưa có bằng chứng trong lượt này.

## Tóm tắt điều hành

1. **Chrome không bỏ cookie bên thứ ba.** Bài của Google ngày 2025-10-17 nhắc lại rằng Chrome "will maintain our current approach to offering users third-party cookie choice". Google cũng cho nghỉ hưu nhiều API Privacy Sandbox, trong đó có Attribution Reporting API, vì ít người dùng. [BẰNG CHỨNG]
2. **Safari ITP là ràng buộc chính với pixel và cookie JS.**
   - Cookie tạo bằng JavaScript bị xoá sau 7 ngày nếu người dùng không tương tác với site.
   - Nếu trang đích nhận URL có "link decoration" (click ID trong tham số), cookie JS trên trang đó bị giới hạn còn 24 giờ.
   - Cookie set qua HTTP response bị cap 7 ngày chỉ khi phát hiện CNAME/IP cloaking kiểu bên thứ ba. Kịch bản first-party không bị cap. [BẰNG CHỨNG, webkit.org]
3. **Hệ quả thiết kế.** `click_id` nên được lưu bằng cookie first-party **do server của nhà quảng cáo set qua header HTTP**, không set bằng JS. Awin bắt buộc đúng điều này: cookie phải "set via an HTTP response header and not in a client-side script", kèm cờ HttpOnly và Secure. [BẰNG CHỨNG]
4. **Các nền tảng đều khuyến nghị S2S.**
   - Everflow: "we recommend using Server To Server Postback for the most amount of reliability". JS SDK có độ tin cậy tương đương; HTML pixel thì không được khuyến khích.
   - Awin: S2S để "circumvent Tracking restrictions placed by a customer's browser". [BẰNG CHỨNG]
   - Chưa tìm được số liệu định lượng về độ chính xác của pixel so với S2S.
5. **Dedup giữa các mạng (mẫu Awin).** Nhà quảng cáo lưu tham số `source` vào cookie first-party. Trên trang xác nhận, họ gửi `ch`, là kênh last-click. Nếu không có thông tin nguồn thì gửi `aw`. Mạng có 4 chế độ xử lý theo `ch`. [BẰNG CHỨNG, tài liệu cập nhật 2026-04-02]
6. **Cập nhật trạng thái và trả hàng (mẫu Impact).**
   - Chỉ được sửa hoặc đảo (reverse) action trước "locking date". Sau ngày đó, việc bù trừ phải đi qua chuyển tiền riêng (make-good).
   - Khi trả hàng hoặc huỷ, nhà quảng cáo sửa action để giá trị đơn và payout phản ánh số lượng cuối.
   - Tối đa 1.000 lần sửa mỗi action. [BẰNG CHỨNG]
7. **Gian lận: bằng chứng lượt này còn mỏng.** Chỉ có:
   - tín hiệu CTIT (thời gian click → install) theo phân phối, từ AppsFlyer, thuộc bối cảnh app [THỨ CẤP];
   - vụ cookie stuffing eBay (Hogan, 2014) [THỨ CẤP].

   Chưa có nguồn gốc nào cho brand bidding, lạm dụng coupon, tự mua hoặc đơn ảo trên web.

## Đề xuất thông số mặc định (có nguồn, kèm mức chắc chắn)

| Thông số | Đề xuất | Căn cứ | Mức chắc chắn |
|---|---|---|---|
| Phương thức chính | S2S postback/API là mặc định. Plugin nền tảng gọi S2S. Pixel JS chỉ là dự phòng hoặc lai (hybrid) | Everflow, Awin | Cao về hướng; chưa có số liệu chênh lệch |
| Lưu click_id | Cookie first-party set bằng header HTTP từ server nhà quảng cáo, cờ HttpOnly + Secure | Awin direct-s2s; WebKit (cookie JS bị cap 7 ngày / 24 giờ) | Cao |
| Cookie window | 30 ngày là ví dụ mặc định trong tài liệu Awin (ví dụ code, không phải chuẩn ngành) | Awin channel-parameter | Trung bình–thấp. **Chưa có dữ liệu chuẩn ngành** |
| Attribution | Last click giữa các kênh trả phí. Nhà quảng cáo gửi tham số kênh (`ch`/`source`) để dedup; fallback về mạng mình khi không có thông tin | Awin channel-parameter | Cao (cho mẫu Awin) |
| Dedup đơn | Mã đơn duy nhất (`ref`, tối đa 50 ký tự ở Awin) | Awin direct-s2s | Trung bình: tài liệu yêu cầu `ref` duy nhất nhưng không mô tả rõ thuật toán dedup |
| Cửa sổ ưu tiên S2S và client | Awin bỏ qua S2S đến muộn hơn 3 phút sau request phía client khi ưu tiên phương thức; khuyến nghị gửi trong 2 phút đầu | Awin direct-s2s | Cao |
| Trạng thái đơn | pending → approved/reversed, khoá sau "locking date" do hợp đồng quy định; trả hàng xử lý bằng sửa giá trị | Impact | Cao (cho mẫu Impact) |
| Bảo mật postback | Dùng API có xác thực. Awin "highly recommend" Conversion API có xác thực thay cho `sread.php`, vốn không có tham số xác thực | Awin direct-s2s | Cao về khuyến nghị; HMAC/IP allowlist **chưa có nguồn** |

## Claims

Định dạng: claim | URL | nhà xuất bản | ngày xuất bản | ngày truy cập | độ tin cậy | lớp

**browser-policy**
- C1. Chrome giữ cách tiếp cận hiện tại là cho người dùng lựa chọn cookie bên thứ ba; bài 2025-10-17 không công bố thay đổi cookie mới | https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies | Google (Privacy Sandbox) | 2025-10 | 2026-11-25 | cao | browser-policy
- C2. Google cho nghỉ hưu Attribution Reporting API (Chrome và Android), Topics, Protected Audience, IP Protection, Related Website Sets và một số API khác, với lý do "low levels of adoption"; vẫn duy trì CHIPS, FedCM, Private State Tokens; ủng hộ một chuẩn Attribution liên thông qua quy trình chuẩn web | https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies | Google | 2025-10 | 2026-11-25 | cao | browser-policy
- C3. Tháng 4/2025 Google quyết định không hiển thị lời nhắc riêng về cookie bên thứ ba; Incognito vẫn chặn cookie bên thứ ba mặc định (chỉ thấy qua đoạn trích tìm kiếm của bài "Next steps…") | https://privacysandbox.google.com/blog/privacy-sandbox-next-steps | Google | 2025-04 | 2026-11-25 | trung bình (chưa đọc trực tiếp) | browser-policy
- C4. ITP xoá mọi cookie tạo bằng JavaScript, cùng LocalStorage, IndexedDB và các bộ nhớ ghi được bằng script khác, sau 7 ngày không có tương tác người dùng | https://webkit.org/tracking-prevention/ | Apple WebKit | unknown | 2026-11-25 | cao | browser-policy
- C5. Khi phát hiện link decoration (click ID trong tham số URL, được đọc bằng JS ở trang đích), ITP giới hạn hạn dùng cookie tạo bằng JS trên trang đích còn 24 giờ | https://webkit.org/tracking-prevention/ | Apple WebKit | unknown | 2026-11-25 | cao | browser-policy
- C6. Khi phát hiện CNAME cloaking hoặc IP cloaking kiểu bên thứ ba, ITP cap cookie set trong HTTP response còn 7 ngày; kịch bản first-party thì không cap | https://webkit.org/tracking-prevention/ | Apple WebKit | unknown | 2026-11-25 | cao | browser-policy
- C7. Safari 26 (iOS 26) bật Advanced Fingerprinting Protection cho mọi chế độ duyệt, không chỉ Private | https://9to5mac.com/2025/07/29/with-ios-26-safari-will-counter-one-of-the-webs-most-invasive-tracking-methods/ (đoạn trích tìm kiếm) | 9to5Mac | 2025-07 | 2026-11-25 | trung bình (thứ cấp, chưa đọc nguồn Apple) | browser-policy
- C8. Apple mới xác nhận việc gỡ tham số theo dõi (ví dụ gclid, fbclid) trong Private Browsing, Mail và Messages; tham số UTM có lẽ không bị ảnh hưởng | https://stape.io/news/safari-ios26-advanced-fingerprinting-protection | Stape (nhà bán server-side tagging, có lợi ích thương mại) | 2025-08 | 2026-11-25 | thấp–trung bình (không dẫn nguồn Apple) | browser-policy

**tracking-pattern**
- C9. Everflow liệt kê ba phương thức chuyển đổi (S2S Postback, JavaScript SDK, HTML Pixel), khuyến nghị S2S "for the most amount of reliability" và không khuyến khích HTML pixel | https://helpdesk.everflow.io/customer/introduction-to-conversion-tracking-methods | Everflow | unknown | 2026-11-25 | cao | tracking-pattern
- C10. Ở Everflow, postback đi từ nền tảng nơi chuyển đổi xảy ra (phía nhà quảng cáo) và mang thông tin offer, affiliate, nhà quảng cáo để attribution | https://helpdesk.everflow.io/customer/introduction-to-conversion-tracking-methods | Everflow | unknown | 2026-11-25 | cao | tracking-pattern
- C11. Awin S2S: nhà quảng cáo phải ghi lại `awc` (click checksum) mà Awin gắn vào URL trang đích; nếu dùng cookie thì cookie phải set qua header HTTP response, không set bằng script phía client, kèm cờ HttpOnly và Secure | https://help.awin.com/developers/docs/direct-s2s | Awin | 2024-09 (cập nhật 2026-04) | 2026-11-25 | cao | tracking-pattern
- C12. Các trường postback S2S của Awin: `merchant`, `amount` (giá trị ròng của hàng), `ch` (kênh), `parts` (nhóm hoa hồng:số tiền), `ref` (mã đơn duy nhất, tối đa 50 ký tự), `cr` (ISO 4217), `vc` (mã giảm giá), `cks` (awc), `testmode`; tuỳ chọn thêm `bd[n]` (sản phẩm) và `p1..pn` | https://help.awin.com/developers/docs/direct-s2s | Awin | 2024-09 (cập nhật 2026-04) | 2026-11-25 | cao | tracking-pattern
- C13. Awin không tính các S2S call đến muộn hơn 3 phút sau request phía client khi ưu tiên phương thức tracking; khuyến nghị gửi trong 2 phút đầu | https://help.awin.com/developers/docs/direct-s2s | Awin | 2024-09 (cập nhật 2026-04) | 2026-11-25 | cao | tracking-pattern
- C14. Endpoint `sread.php` của Awin không có tham số xác thực; Awin "highly recommend[s]" dùng Conversion API có xác thực | https://help.awin.com/developers/docs/direct-s2s | Awin | 2024-09 (cập nhật 2026-04) | 2026-11-25 | cao | tracking-pattern
- C15. Awin Conversion API nhận lô đơn từ server tới server qua kết nối có xác thực (đoạn trích tìm kiếm) | https://help.awin.com/apidocs/conversion-api | Awin | unknown | 2026-11-25 | trung bình | tracking-pattern
- C16. Impact: action chỉ sửa hoặc đảo được trước locking date; sau đó phải bù qua Partner Funds Transfer (make-good) | https://help.impact.com/brand/what-would-you-like-to-learn-about/platform-features/submit-and-modify-conversion-data/batch-modify-conversion-data/batch-modifications-and-reversals-overview | impact.com | unknown | 2026-11-25 | cao | tracking-pattern
- C17. Impact: hàng trả hoặc huỷ được xử lý bằng cách sửa action để giá trị đơn và payout phản ánh số lượng cuối; reversal là loại thao tác riêng, dùng cho gian lận attribution hoặc vượt ngân sách; partner thấy được lý do sửa | (cùng URL Impact ở C16) | impact.com | unknown | 2026-11-25 | cao | tracking-pattern
- C18. Impact: sửa action thì hoa hồng được tính lại theo điều khoản hợp đồng đang hiệu lực tại thời điểm sửa; tối đa 1.000 lần sửa mỗi action | (cùng URL Impact ở C16) | impact.com | unknown | 2026-11-25 | cao | tracking-pattern
- C19. Impact: duyệt (approve) sớm không khoá action; nộp dữ liệu muộn quá locking date thì locking/clearing date được dời theo ngày nộp (chỉ thấy qua đoạn trích tìm kiếm) | https://help.impact.com/partner/what-would-you-like-to-learn-about/platform-features/action-management/reversed-actions-explained-for-partners | impact.com | unknown | 2026-11-25 | trung bình | tracking-pattern

**attribution**
- C20. Awin `ch` là kênh "deemed as last-click referrer"; với chuyển đổi do Awin giới thiệu, giá trị luôn là `aw`; thường chỉ kênh trả phí tham gia dedup; "If source info is not available, `aw` should always be the fallback value" | https://help.awin.com/developers/docs/channel-parameter | Awin | 2026-04 | 2026-11-25 | cao | attribution
- C21. Mẫu dedup của Awin: nhà quảng cáo set cookie first-party tên `source` từ tham số query `source` mà "networks and other marketing channels" dùng để báo nguồn; trang xác nhận đọc cookie này và gửi làm `ch` | https://help.awin.com/developers/docs/channel-parameter | Awin | 2026-04 | 2026-11-25 | cao | attribution
- C22. Bốn chế độ xử lý theo `ch` của Awin: không xử lý / xử lý nếu có bất kỳ cookie Awin / chỉ khi có click cookie / chỉ khi có post-view cookie. Mặc định vẫn báo chuyển đổi cho partner bất kể kênh thắng; Awin khuyến nghị luôn hiển thị tag tracking và để `ch` điều khiển hành vi | https://help.awin.com/developers/docs/channel-parameter | Awin | 2026-04 | 2026-11-25 | cao | attribution
- C23. Ví dụ code của Awin đặt cookie `source` 30 ngày ("to be matched with programs' cookie length") và cookie `awc` 365 ngày. Đây là ví dụ, không phải chuẩn bắt buộc | https://help.awin.com/developers/docs/channel-parameter | Awin | 2026-04 | 2026-11-25 | trung bình | attribution

**fraud**
- C24. AppsFlyer định nghĩa CTIT (click-to-install time) và dùng nó để phát hiện install hijacking và click flooding; nhấn mạnh không thể dựa vào một tham số duy nhất; khoảng 75% lượt cài diễn ra trong giờ đầu sau click (bối cảnh app, đoạn trích tìm kiếm) | https://www.appsflyer.com/glossary/ctit | AppsFlyer | unknown | 2026-11-25 | trung bình | fraud
- C25. Click injection cách click thật khoảng 30 giây làm phân phối CTIT lệch phải và bị thuật toán MLE của Protect360 bắt được; click chèn sát hơn (khoảng 10 giây) khó phát hiện hơn; AppsFlyer bổ sung chỉ số CTCT (click-to-click time) | https://www.appsflyer.com/blog/mobile-fraud/under-the-radar-fraud/ | AppsFlyer | unknown | 2026-11-25 | trung bình (thứ cấp, có lợi ích sản phẩm) | fraud
- C26. Vụ cookie stuffing eBay: Shawn Hogan nhận hơn 28 triệu USD hoa hồng, bị kết án 5 tháng tù (2014) về tội wire fraud; Brian Dunning bị 15 tháng tù | https://martech.org/top-ebay-affiliate-sentenced-5-months-prison-wire-fraud ; https://www.justice.gov/usao-ndca/pr/laguna-niguel-man-receives-fifteen-month-prison-term-defrauding-ebay (trang DOJ không tải được nội dung) | MarTech; US DOJ | 2014 | 2026-11-25 | trung bình | fraud

## Đầu mối đáng theo tiếp

1. **Awin Conversion API** (https://help.awin.com/apidocs/conversion-api). Cần xem cơ chế xác thực (API key/OAuth), lô đơn, cập nhật trạng thái, và "Transaction Management API" cho approve/decline. Đây là mẫu cho biện pháp bảo mật postback.
2. **Awin de-duplication** (https://help.awin.com/docs/de-duplication) và **click appends / dynamic parameters** (https://help.awin.com/developers/docs/click-appends-dyn-params). Cần quy tắc last-click chi tiết và cách tham số `source` được tự gắn.
3. **Everflow developer docs** (https://helpdesk.everflow.io/customer/for-developers-tracking-technical-implementation, https://helpdesk.everflow.io/customer/understanding-tracking-with-server-to-server-postbacks, https://helpdesk.everflow.io/llms.txt). Cần `transaction_id`, dedup theo `order_id`/`adv_event`, IP whitelist, và Everflow Fraud (Shield).
4. **Impact**: Universal Tracking Tag (UTT), Conversion API, cookie window và mặc định "referral window", và tài liệu "disposition codes"; cùng Action lifecycle (pending/approved/reversed).
5. **CJ**: tài liệu Evergreen/Advanced Tracking, Conversion API (S2S), cookie first-party "cjevent".
6. **Partnerize, PartnerStack, TUNE/HasOffers**: tài liệu postback (TUNE có `security token` / IP whitelist cho postback, theo niềm tin chưa kiểm chứng).
7. **Trang chính thức của WebKit về Safari 26** (webkit.org/blog, bài "WebKit Features in Safari 26.0" và bài về Link Tracking Protection / "Private Browsing 2.0", https://webkit.org/?p=15697). Cần xác nhận phạm vi gỡ tham số URL.
8. **Báo cáo gian lận có dữ liệu thật**: Awin/Impact/CJ "network quality", báo cáo của các bên chống gian lận (ví dụ CHEQ, Fraudlogix, TrafficGuard; cần thận trọng vì có lợi ích bán hàng), các vụ FTC/DOJ về coupon extension (ví dụ vụ kiện Honey/PayPal 2024–2025, liên quan "cookie overwriting").
9. **Hướng dẫn chính sách brand bidding (PPC trademark)** trong điều khoản chương trình của các mạng (ví dụ trang "merchant-profile-terms" của Awin có mục PPC).

## Đã tìm nhưng không thấy

- Số liệu định lượng về tỉ lệ mất chuyển đổi của pixel so với S2S do ITP hoặc trình chặn quảng cáo. Everflow và Awin chỉ nêu định tính.
- Chuẩn ngành về cookie window theo ngành hàng (ví dụ thời trang, điện tử, du lịch). Chỉ có ví dụ code 30 ngày / 365 ngày của Awin.
- Tài liệu chính thức về chữ ký HMAC hoặc IP allowlist cho postback của bất kỳ mạng nào trong lượt này. Mới chỉ biết Awin khuyến nghị API có xác thực.
- First-click và các mô hình attribution khác ngoài last-click: chưa có nguồn gốc.
- Tín hiệu phát hiện cho từng kiểu gian lận trên web (cookie stuffing, đơn ảo, tự mua, brand bidding, giả mạo nguồn traffic, lạm dụng coupon): chưa có tài liệu chính thức của mạng affiliate. Chỉ có CTIT của AppsFlyer (app) và một vụ án.
- Trang Everflow "choosing a conversion method" bị 404. Trang DOJ trả về rỗng.
- Tài liệu chính thức của Impact, CJ, Partnerize, PartnerStack, TUNE về S2S: chưa đọc vì hết ngân sách.

## Mâu thuẫn giữa các nguồn

1. **Phạm vi Link Tracking Protection trong Safari 26.**
   - Một số bài tổng hợp cho rằng Apple mở rộng việc gỡ tham số ra ngoài Private Browsing.
   - Stape (2025-08) nói Apple mới chỉ xác nhận cho Private, Mail và Messages.
   - Một nguồn thứ cấp khác nói thay đổi về fingerprinting không ảnh hưởng tới Link Tracking Protection.
   - Chưa đối chiếu được với tài liệu của WebKit. Cần theo tiếp đầu mối 7.
2. **Thời hạn cookie trong ví dụ của Awin.** Cookie `awc` trong ví dụ là 30 ngày (C#, Python) ở trang direct-s2s nhưng 365 ngày (PHP, Java, Ruby) ở cùng trang và ở trang channel-parameter. Awin không nêu giá trị khuyến nghị.
3. **Định hướng của Google về đo lường.** Google cho nghỉ hưu Attribution Reporting API nhưng lại nói sẽ ủng hộ một chuẩn Attribution liên thông. Hiện chưa rõ API đo chuyển đổi nào sẽ được thay thế trong Chrome. Hệ quả thực tế: không nên phụ thuộc vào API trình duyệt cho attribution.
4. **Tham số `tt=ss`.** Một bản tổng hợp kết quả tìm kiếm cho rằng tài liệu mới của Awin không còn `tt=ss` như wiki cũ. Thực tế trang direct-s2s hiện hành vẫn dùng `tt=ss&tv=2`, nên đây không phải mâu thuẫn thật mà là lỗi của bản tổng hợp.
