---
title: 'technical research: Tính khả thi nền tảng săn deal, so sánh giá & cashback affiliate đa sàn tại Việt Nam'
type: 'technical'
topic: 'Tính khả thi nền tảng săn deal, so sánh giá & cashback affiliate đa sàn tại Việt Nam'
decision: 'Các giả định cốt lõi của plan.md (truy cập dữ liệu, điều khoản cashback, đối soát sub_id, pháp lý) có đứng vững để chuyển sang PRD không, và phạm vi MVP cần điều chỉnh gì?'
source: 'native run'
status: complete
preset: 'standard'
validation: 'normal'
created: '2026-11-17'
updated: '2026-11-18'
claims_verified: 30
claims_unverified: 16
claims_disputed: 2
---

# Nghiên cứu kỹ thuật: Tính khả thi nền tảng săn deal, so sánh giá & cashback affiliate đa sàn tại Việt Nam

**Quyết định mà nghiên cứu này phục vụ:** Các giả định cốt lõi của plan.md (truy cập dữ liệu, điều khoản cashback, đối soát sub_id, pháp lý) có đứng vững để chuyển sang PRD không, và phạm vi MVP cần điều chỉnh gì?

> Đây là nghiên cứu, không phải tư vấn pháp lý. Mọi kết luận pháp lý cần luật sư Việt Nam xác nhận trước khi vận hành tiền thật.

## Tóm tắt điều hành

> **Cập nhật 2026-11-18 (Refresh + Deepen D6).** Lượt này làm mới 23 claim và nghiên cứu thêm 6 câu hỏi phát sinh từ PRD. **Không claim nào bị lật ngược.** Có 1 claim thay đổi ([12]), 2 claim đang có nguồn mâu thuẫn ([29], [40]); chi tiết ở mục *Báo cáo delta*. Có ba phát hiện làm thay đổi quyết định:
>
> 1. **Dùng lại video và ảnh của shop là rủi ro cao.**
>    - Không tìm thấy chương trình affiliate nào cấp quyền dùng media do shop sở hữu *(điều khoản Shopee, AccessTrade, Ecomobi chưa đọc được toàn văn)*.
>    - Lazada cấm dùng, sao chép hay đăng lại nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) [16].
>    - Meta cắt kiếm tiền và hạ phân phối với tài khoản đăng lại nhiều lần nội dung của người khác khi chưa được phép [69]. TikTok không đưa nội dung dùng lại mà không thêm gì mới lên For You [86].
>    - Ảnh sản phẩm có thể được bảo hộ bản quyền mà không cần đăng ký [88] *(bình luận pháp lý thứ cấp)*.
>
>    (→ R13, R14)
> 2. **Luật TMĐT 122/2025, Điều 25.** Bên tạo link hoặc mã giới thiệu ("tổ chức, cá nhân cung cấp dịch vụ tiếp thị liên kết") phải **xác thực định danh điện tử** người tiếp thị liên kết trước khi cấp link [89][33]. Cục trưởng Cục TMĐT nói đây là điều kiện bắt buộc [91]. Nếu Thành viên được chia sẻ link hoặc mã cho người khác, nền tảng có thể bị coi là bên cung cấp dịch vụ, và khi đó phải eKYC Thành viên. Điểm này mới là *suy luận, chưa nguồn nào bàn tới*. (→ R15)
> 3. **Ghép sản phẩm giữa các sàn không có mã định danh.** Trong các feed đã xem, không feed nào trả GTIN, mã vạch hay model [100][102]. Với Shopee, thông tin này lấy từ một wrapper bên thứ ba [99]. Ghép bằng LLM chỉ đạt khoảng 82–87 F1 trên các ca khó [103]. Mục tiêu precision cao chỉ đạt được khi đặt ngưỡng tin cậy chặt, có người duyệt, và chấp nhận độ phủ thấp *(suy luận tổng hợp, độ tin cậy trung bình)*. (→ R19)
>
> Các điểm khác:
> - **Số tài khoản ngân hàng:** danh mục dữ liệu nhạy cảm của NĐ 356/2025 không nêu tên "số tài khoản". Nguồn thứ cấp lại gộp nó vào "thông tin tài khoản" [93][96]. Hai nguồn mâu thuẫn, nên đọc theo hướng thận trọng và coi là nhạy cảm. (→ R16)
> - **Thuế:** NĐ 253/2026 (không phải 252) khấu trừ 10% với khoản chi từ 5 triệu đồng/lần trở lên [44][98]. Không tìm thấy hướng dẫn nào nói tiền hoàn có phải là thu nhập hay không. (→ R17)
> - **Sổ hoàn tiền:** một sổ không cho nạp tiền nằm ngoài định nghĩa tiền điện tử (tiền điện tử là giá trị phát hành từ khoản tiền khách trả trước) [97]. *Điểm này là suy luận.*
> - **Giới thiệu 1 cấp, không thu phí, tính trên đơn của người được giới thiệu:** nhiều khả năng nằm ngoài định nghĩa đa cấp "nhiều cấp, nhiều nhánh" [39]. *Điểm này cũng là suy luận*, và còn rủi ro vì luật không định nghĩa "cấp".
> - **Xu hướng:** tính được với Shopee [99] và TikTok Shop qua AccessTrade v2 [79]; yếu với Lazada [100]; không có dữ liệu cho Tiki. (→ R18)
> - **Đối soát AccessTrade:** vẫn nên tính 2–4 tháng [29].

**Kết luận: Có thể sang PRD, nhưng phải sửa plan.md ở 5 điểm. Ba điểm đầu là giả định sai hoặc chưa được chứng minh, hai điểm sau là rủi ro pháp lý.** Lõi kỹ thuật (dán link → hiển thị sản phẩm → sinh link affiliate có sub_id → đối soát đơn) khả thi với Shopee, Lazada và TikTok Shop, thông qua API affiliate chính thức hoặc API của mạng affiliate.

**Phạm vi MVP:** ưu tiên Trụ cột 1 (dán link → hoàn tiền). Shopee đi qua Affiliate Open API, còn Lazada và TikTok đi qua AccessTrade. Lùi so sánh giá đa sàn và trang flash sale sang giai đoạn sau (→ R1).

1. **"So sánh giá đa sàn" và "Săn deal" không thể dựa vào cào dữ liệu Shopee.** Gọi API web Shopee khi chưa đăng nhập bị chặn ngay ở request đầu tiên [4][7]. Đường chính thống là Shopee Affiliate Open API [1][2], nhưng **không tìm thấy API flash sale chính thức nào** [1][14]. Dữ liệu flash sale chỉ lấy được qua endpoint không chính thức, rất dễ gãy [5][9]. (→ R1, R2)
2. **Số tiền hoàn trên mỗi đơn nhỏ hơn nhiều so với kỳ vọng "Deal chồng Deal".** Hoa hồng tính trên giá trị thuần của đơn (sau khi trừ voucher và phí ship) [51] và bị **chặn trần theo đơn**: Shopee khoảng 30.000đ/đơn (nguồn thứ cấp, chưa xác minh) [18], Lazada 30.000–60.000đ/đơn [17]. Với tỉ lệ chia 70% cho người dùng như trong plan.md, một chiếc điện thoại 30 triệu cũng chỉ được hoàn khoảng 21.000đ. (→ R10)
3. **Chưa sàn nào cho phép cashback một cách tường minh.** Lazada yêu cầu phải được *duyệt rõ ràng* trước khi quảng bá cashback [16]. Trong các trích đoạn đọc được, không có điều khoản Shopee nào cho phép hay cấm cashback. Shopee loại người mua là bot hoặc "không chân thật" [24][51] và giữ quyền thu hồi hoa hồng đã trả (theo bản điều khoản 2023) [52]. Dù vậy, MoMo và nhiều web hoàn tiền vẫn đang vận hành công khai năm 2026 [21][22][23]. (→ R3)
4. **Ví rút được tiền có nguy cơ bị coi là ví điện tử.** Loại dịch vụ này cần giấy phép của Ngân hàng Nhà nước và vốn 50 tỷ [37]. (→ R6)
5. **Thưởng giới thiệu "% trọn đời" có rủi ro đa cấp.** Đây là lợi ích hưởng từ kết quả của người khác, một yếu tố trong định nghĩa đa cấp [39]. Bộ Công Thương từng cảnh báo các app hoàn tiền có dấu hiệu đa cấp (2020) [38]. Việc xếp thưởng một cấp vào nhóm này mới chỉ là suy luận *(chưa xác minh)*. (→ R7)

Ngoài ra, Luật TMĐT 122/2025 có hiệu lực từ 01/07/2026 và đặt nghĩa vụ riêng cho người làm tiếp thị liên kết [32][35] (→ R9).

**Social Publisher (D5, bổ sung 2026-11-17):** khả thi nếu làm theo kiểu *soạn sẵn rồi người duyệt*, không tự động hoàn toàn. Facebook Page đăng qua API được. TikTok bắt buộc có người xác nhận từng bài và cấm app chèn thương hiệu hay watermark, nhiều khả năng cấm cả link hay chữ quảng bá [64]. Mỗi bài phải gắn nhãn quảng cáo [71]. Nếu caption do AI viết thì nhiều khả năng cần thêm nhãn nội dung AI [75] *(độ tin cậy trung bình)*. Mỹ phẩm và thực phẩm chức năng nên loại khỏi bản đầu [72]. (→ R11, R12)

**Độ mới của nguồn:** 13/25 nhận định có nguồn đã quá hạn, trong đó có schema Shopee Open API, Điều 50 của Lazada và các mức trần hoa hồng. Cần kiểm tra lại khi có tài khoản affiliate và chạy lại bước Refresh của Deep Recon trước 2026-12-01.

## D1. Truy cập dữ liệu sản phẩm, giá và flash sale

**Shopee.** Affiliate (không cần là người bán) được cấp Shopee Affiliate Open API dạng GraphQL tại `open-api.affiliate.shopee.vn`. Query `productOfferV2` hỗ trợ tìm theo từ khóa, `shopId` hoặc `itemId`, và trả về tên, ảnh, giá min/max, % giảm, lượng bán, tỉ lệ hoa hồng, tên shop cùng `offerLink` [1][2]. Mỗi lần tìm trả tối đa khoảng 50 kết quả [2]. Quyền truy cập được cấp theo từng tài khoản: tài khoản có thể bị từ chối, đóng băng hoặc đưa vào blacklist (mã lỗi 10031/10033/10034/10035) [1]. Tài liệu chính thức nằm sau trang đăng nhập, nên các chi tiết trên đến từ hai nguồn bên thứ ba độc lập nhưng thống nhất với nhau *(độ tin cậy trung bình)*. Không tìm thấy trường hay query nào cho flash sale [1][14].

Cào web Shopee hiện không khả thi nếu không có phiên đăng nhập. Chỉ một request tới `search_items` hoặc `pdp/get_pc` cũng đã nhận 403 với mã `90309999` [4]. Mã này khiến nhiều scraper gãy đột ngột [7]. Các nhà cung cấp dịch vụ cào dữ liệu mô tả thêm: header mã hóa `x-sap-sec`/`af-ac-enc-dat` [54], bắt buộc đăng nhập kèm captcha và fingerprinting [8], chặn IP datacenter [55]. Riêng endpoint danh sách flash sale lại trả dữ liệu (itemid, shopid, % giảm, giá gốc) khi không đăng nhập tại thời điểm thử [5], và một nhà cung cấp xác nhận flash sale VN lấy được qua tầng SEO/SSR [9]. Đây là đường không chính thức, có thể bị chặn bất cứ lúc nào.

**Lazada.** Chưa tìm thấy API affiliate gốc của Lazada. AccessTrade cung cấp datafeed Lazada (giá, giá khuyến mãi, link affiliate) nhưng **không có tham số từ khóa**, nên chỉ dùng để index sẵn chứ không tìm trực tiếp được [13]. Endpoint JSON tìm kiếm của Lazada (`catalog/?ajax=true`) trả về giá khi gọi một lần [6]. Các nhà cung cấp cho biết khi gọi nhiều sẽ bị đẩy sang captcha x5sec và cần IP dân dụng trong nước [10] *(chưa xác minh, nguồn cũ)*. Điều khoản Sponsored Services của Lazada VN (hiệu lực 08/2026) cấm cào dữ liệu tự động nếu không được phép [11]. Đây là điều khoản dành cho nhà quảng cáo, không phải điều khoản người mua.

**TikTok Shop.** TikTok có Affiliate API chính thức (tìm sản phẩm, sinh link, tra đơn), nhưng không nguồn nào xác nhận API này mở cho Việt Nam [15]. Đường thực tế hơn là đi qua **AccessTrade VN**: endpoint `tiktokshop_product_feeds` hỗ trợ tìm theo từ khóa và trả về giá gốc, giá bán, hoa hồng. AccessTrade cũng có API tạo link [12]. Một lựa chọn khác là Ecomobi "LinkShare / Non-account", cho phép website tham gia mà không cần tài khoản TikTok [20].

**Tiki.** Không có API affiliate hay datafeed nào được xác nhận. API không chính thức `tiki.vn/api/v2/products` vẫn trả sản phẩm và giá khi không xác thực, với lưu lượng thấp [3].

**Link rút gọn (short link).** Không nguồn nào ghi lại cách `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng (30x hay JS). Với Shopee TH, link rút gọn chuyển qua `an_redir?origin_link=<URL đích>`, còn URL sản phẩm kết thúc bằng `-i.<shopid>.<itemid>` [45]. Metric.vn phải mở link `vt.tiktok.com` trong trình duyệt mới lấy được link gốc [50]. Phần này chưa xác minh.

## D2. Điều khoản affiliate và mô hình cashback

**Lazada là sàn duy nhất có quy định tường minh.** Điều 50 trong điều khoản affiliate Lazada VN (bản 24/04/2023) ghi: affiliate *chỉ được quảng bá voucher, cashback hoặc ưu đãi khác mà Lazada đã duyệt rõ ràng* [16]. Lazada còn giữ quyền chargeback với giao dịch "bất thường" và cấm dùng sub-affiliate khi chưa có chấp thuận bằng văn bản [16]. Chưa xác nhận được đây có còn là bản hiện hành hay không *(chưa xác minh)*.

**Shopee.** Không đọc được toàn văn điều khoản. Trang này trả lỗi 503 với công cụ fetch, và khi mở bằng trình duyệt thật thì hiện trang chặn [24]. Các trích đoạn tìm được cho thấy ba điều. Hoa hồng tính trên "Giá Trị Mua Thuần Hoàn Tất" [51]. Shopee loại người mua là bot hoặc "không chân thật" [24][51]. Shopee được quyền bù trừ hoặc thu hồi hoa hồng đã trả, theo bản điều khoản 2023 (đã cũ hơn 12 tháng) [52]. Không có trích đoạn nào nhắc tới cashback. Kết luận: **chưa có căn cứ** cho rằng mô hình này được phép, nhưng cũng chưa thấy điều khoản cấm.

**TikTok Shop.** Theo các nguồn thứ cấp, chương trình mặc định dành cho creator [57]. Website vẫn có thể tham gia qua Ecomobi LinkShare, với hoa hồng 5–20% tùy sản phẩm. LinkShare cấm bán lại, spam và cookie dropping, nhưng không nói gì về cashback [20].

**Tiki.** Không tìm thấy điều khoản hay tỉ lệ hoa hồng affiliate nào cho giai đoạn 2025–2026.

**AccessTrade.** Không khuyến khích tự mua qua link của chính mình. Cấm mua hộ, mua để bán lại và gian lận. Mỗi chiến dịch có danh sách "lý do hủy" riêng. Phần câu hỏi thường gặp không đề cập cashback [19].

**Mức hoa hồng.**
- Lazada: hoa hồng gốc 3–6%, trần 30.000–60.000đ/đơn, không tính đơn livestream và hàng Choice/Retail (bản 03/2025, đã cũ hơn 12 tháng) [17].
- Shopee: trần 30.000đ/đơn theo blog GHN (10/2025) *(chưa xác minh)* [18].

**Đối thủ.** Mô hình cashback đang chạy công khai tại VN. MoMo "Hoàn Tiền Mua Sắm" (2026) quảng cáo Shopee tới 30%, Lazada tới 35,64%, cộng thêm TikTok Shop [21]. Các web và app độc lập như hoantienapp và tikke cũng đang hoạt động. hoantienapp ghi thời gian đối soát 30–75 ngày, còn tikke giải thích rằng tiền hoàn sẽ mất nếu đơn bị hủy hoặc trả hàng [22][23]. Mức 30–35% của MoMo cao hơn hẳn hoa hồng gốc, nên nhiều khả năng đến từ thỏa thuận riêng hoặc trợ giá. Đây là suy luận, chưa xác minh.

## D3. Đối soát đơn theo sub_id và thời gian đối soát

**Shopee.**
- **Sinh link:** mutation `generateShortLink` nhận tối đa 5 `subIds`.
- **Tra đơn:** `conversionReport` trả về sub_id trong `utmContent`, kèm `orderStatus` (UNPAID/PENDING/COMPLETED/CANCELLED), `fraudStatus` và hoa hồng. Mỗi dòng ứng với một cặp đơn + sản phẩm [1][30].
- **Đã quyết toán:** `validatedReport` liệt kê các dòng đã được duyệt để trả tiền [1].
- **Không thấy webhook,** nên chỉ đối soát được bằng polling [1][28].
- **Còn bỏ ngỏ:** giới hạn độ dài và ký tự của sub_id chưa rõ. Vì vậy, nên mã hóa `user_id` thành chuỗi ngắn, chỉ gồm chữ và số.

**AccessTrade VN** có tài liệu chính thức đầy đủ nhất.
- **Tra giao dịch:** `/v1/transactions` lọc được theo `utm_*`, `status` (0 chờ, 1 duyệt, 2 hủy) và `update_time` để đồng bộ tăng dần. Giới hạn 10 request/phút [25].
- **Sinh link:** link tracking nhận `sub1`–`sub4` *(độ tin cậy trung bình)* [56].
- **Postback:** gửi khi phát sinh hoặc khi duyệt/hủy, thử lại 3 lần. Trang mô tả postback là trang toàn cầu, chưa xác nhận áp dụng cho VN [26].
- **Involve Asia:** có postback với `{aff_sub}`–`{aff_sub5}` [27].

**Thời gian đối soát** cho biết số dư "chờ duyệt" bị treo bao lâu.
- **AccessTrade:** theo trang chính sách đối soát, chiến dịch Shopee, Lazada và Tiki mất **2–4 tháng** [29]. Trang FAQ, cũng của AccessTrade, lại ghi 2–3 tháng [19]. Chỉ trả khoản "được duyệt", tối thiểu 200.000đ, vào ngày 18 và 25 hàng tháng [29].
- **TikTok Shop:** khoảng 21–30 ngày sau đơn, gồm thời gian giao hàng và 14 ngày đổi trả (nguồn thứ cấp) [31].
- **Shopee:** cookie 7 ngày cho cả app lẫn web, theo trích đoạn điều khoản 12/2025 [24]. Lịch trả tiền hàng tháng chỉ có nguồn blog.

**Smart Deeplink.** **Không có bằng chứng** nào cho thấy mở thẳng `shopee://` hay `lazada://` vẫn giữ được attribution affiliate. Shopee chỉ trả hoa hồng cho link do hệ thống affiliate sinh ra, link sản phẩm thường không được tính [53]. Shopee dùng hạ tầng deep link riêng để đưa người dùng từ link vào app [46]. Vì vậy, nhiều khả năng phải đi qua link rút gọn affiliate (→ R4).

## D4. Pháp lý Việt Nam

**Luật Thương mại điện tử 122/2025/QH15** có hiệu lực từ 01/07/2026, kèm Nghị định hướng dẫn 248/2026 [32][36]. Luật định nghĩa "người tiếp thị liên kết" và "đơn vị cung cấp dịch vụ tiếp thị liên kết" [33].
- **Điều 26** buộc người tiếp thị liên kết cung cấp thông tin để định danh, gỡ link vi phạm và từ chối quảng bá đa cấp không có giấy phép [35].
- **Điều 14:** nền tảng bán trực tiếp phải thông báo. Nền tảng trung gian và nền tảng "tích hợp" phải là pháp nhân và phải đăng ký [34].
- **Phân loại web hoàn tiền/so sánh giá:** chưa có nguồn nào kết luận. Rủi ro là bị xếp vào nền tảng "tích hợp", khi đó cần pháp nhân và đăng ký *(chưa xác minh)* [34].

**Ví tiền.** NĐ 52/2024 định nghĩa ví điện tử là dịch vụ nạp, rút và thanh toán, và chỉ ngân hàng hoặc tổ chức trung gian được NHNN cấp phép (vốn tối thiểu 50 tỷ) mới được cung cấp [37]. Việc áp quy định này lên "số dư hoàn tiền rút được" là suy luận, không có hướng dẫn chính thức *(chưa xác minh)*. Hướng thiết kế ví xem ở phần Kết hợp và R6.

**Đa cấp.** NĐ 40/2018 (sửa bởi NĐ 18/2023) định nghĩa đa cấp là mạng lưới nhiều cấp, trong đó người tham gia hưởng lợi từ kết quả của người khác [39]. Năm 2020, Bộ Công Thương cảnh báo các app hoàn tiền có dấu hiệu đa cấp: hoa hồng theo tầng, phí nâng cấp tài khoản, hoàn 80–100% bằng điểm [38][47]. Thưởng "% trọn đời" từ tiền hoàn của bạn bè có thể bị coi là lợi ích từ kết quả của người khác (→ R7).

**Dữ liệu cá nhân.** Luật Bảo vệ dữ liệu cá nhân (BVDLCN) 91/2025 và NĐ 356/2025 có hiệu lực từ 01/01/2026. Số tài khoản ngân hàng là **dữ liệu nhạy cảm**. Doanh nghiệp nhỏ và startup được miễn lập hồ sơ đánh giá tác động (DPIA) và miễn bổ nhiệm người phụ trách bảo vệ dữ liệu (DPO). Nếu trực tiếp xử lý dữ liệu nhạy cảm, doanh nghiệp sẽ **mất quyền miễn này** [40] *(một nguồn)*.

**Quảng cáo.** Muốn dùng các từ "nhất" hay "rẻ nhất" thì phải có tài liệu chứng minh hợp pháp, và quảng cáo phải ghi rõ tên, số hiệu, ngày của tài liệu đó (Luật Quảng cáo Đ.8 khoản 11, Thông tư 12/2026) [41]. Huy hiệu "RẺ NHẤT TẠI…" trong plan vướng quy định này (→ R8). Chưa có nguồn nào về rủi ro khi gắn nhãn "sale ảo" cho một shop cụ thể.

**Thuế.**
- **Thuế suất:** thu nhập affiliate là thu nhập kinh doanh, chịu thuế TNCN 5% (Công văn 7403/CT-TMĐT) [42].
- **Ngưỡng miễn thuế:** cá nhân hoặc hộ kinh doanh có doanh thu ≤ 1 tỷ đồng/năm được miễn GTGT và TNCN (NĐ 141/2026) [43][49].
- **Khấu trừ tại nguồn:** NĐ 117/2025 buộc các sàn có chức năng thanh toán khấu trừ thuế thay người bán [48]. NĐ 253/2026 nâng ngưỡng khấu trừ 10% khi chi trả cho cá nhân lên 5 triệu đồng/lần [44]. Một nguồn khác lại gắn quy định khấu trừ với NĐ 252/2026, nên số hiệu này cần kiểm tra lại *(chưa xác minh)*.
- **Còn mở:** chưa có nguồn nào nói việc chi tiền hoàn cho người dùng có phát sinh nghĩa vụ khấu trừ hay không.

## D5. Social Publisher: đăng bài quảng bá lên Facebook, Instagram, TikTok

*Bổ sung bằng Deepen ngày 2026-11-17. Các hướng D1–D4 giữ nguyên.*

**Kết luận của hướng này:** Facebook Page tự động đăng được. Instagram đăng được nhưng link không bấm được. TikTok **không thể đăng tự động hoàn toàn**. Về mặt pháp lý, từ 2026 mỗi bài phải gắn nhãn quảng cáo. Nếu caption do AI viết và có thể gây nhầm lẫn thì nhiều khả năng cần thêm nhãn nội dung AI. Các ngành hàng "đặc biệt" như mỹ phẩm, thực phẩm chức năng thì có thêm quy định riêng.

**Facebook Page.** Graph API (bản v27.0, ra ngày 04/11/2026 [58]) cho đăng bài kèm link, bài ảnh và đặt lịch trước từ 10 phút đến 30 ngày lên Page mà người dùng quản lý. Cần các quyền `pages_manage_posts`, `pages_read_engagement`, `pages_manage_engagement`, `pages_read_user_engagement` (thêm `publish_video` nếu đăng video). Người cấp token phải có quyền tạo nội dung, quản lý và kiểm duyệt trên Page [59]. Quyền mức Standard Access được cấp tự động cho người có vai trò trong app mà không cần App Review [60]. Từ đó suy ra khi chỉ đăng lên Page của chính chủ web thì có thể không cần App Review hay xác minh doanh nghiệp *(chưa xác minh, tài liệu không nói thẳng)*.

**Instagram.** Cần tài khoản Business hoặc Creator. Chỉ nhận ảnh JPEG, carousel tối đa 20 mục, ngoài ra có Reels và Story. Tài liệu ghi lúc 100, lúc 50 bài/24 giờ, nên tính theo mức 50 [61]. Link trong caption không bấm được, phải dùng link ở bio, sticker trong Story hoặc tin nhắn [62] *(chỉ có nguồn bên thứ ba)*. Từ 07/2026, Shopee và Meta đã mở công cụ affiliate ngay trên Instagram ở VN, cho phép nhận hoa hồng qua Reels và bài Feed. Đây có thể là kênh gắn link chính thống [76] *(một nguồn)*.

**TikTok.**
- **Chưa kiểm duyệt thì chỉ đăng riêng tư.** App chưa qua audit chỉ đăng được bài `SELF_ONLY` lên tài khoản đang để riêng tư, tối đa 5 người dùng mỗi 24 giờ [64][65].
- **Hạn mức:** mỗi creator khoảng 15 bài/ngày, mỗi token 6 request/phút [65].
- **Định dạng:** API đăng được cả video lẫn bài ảnh, nhưng ảnh phải đến từ domain đã xác minh [63].
- **Phải có người bấm xác nhận.** Trước mỗi bài, người dùng phải xem trước, tự chọn chế độ hiển thị (không có giá trị mặc định) và đồng ý gửi nội dung [64]. Vì vậy **không đăng tự động hoàn toàn được**.
- **App không được tự chèn thương hiệu, logo hay watermark** vào nội dung [64]. Quy định này nhiều khả năng áp dụng cả với link và chữ quảng bá do app thêm vào *(độ tin cậy trung bình)*. Vì vậy, video slideshow có phủ chữ tên và giá sản phẩm do app dựng ra có nguy cơ vi phạm.
- **Nhãn:** API có cờ gắn nhãn "nội dung quảng bá" và cờ `is_aigc` cho nội dung AI [65].
- **Link:** link trong caption không bấm được. Link ở bio cần 1.000 follower hoặc tài khoản doanh nghiệp đã đăng ký [66].
- **Nhắc tên sàn khác:** blog của người bán VN cho biết nhắc tới Shopee hay Lazada, hoặc kéo người xem ra ngoài, có thể bị giảm hiển thị hoặc ẩn video [67] *(chưa xác minh, không có quy định chính thức)*.
- **Còn mở:** chưa xác nhận Content Posting API có mở cho tài khoản VN hay không.

**Chính sách nội dung của nền tảng.**
- **Meta:** cấm đăng tự động với tần suất rất cao, cấm link gây hiểu lầm và chuyển hướng ngầm [68]. Tài khoản liên tục dùng lại ảnh hoặc video của người khác mà không thêm giá trị sẽ bị giảm phân phối và mất kiếm tiền [69].
- **TikTok:** cấm công cụ tự động "để lách hệ thống". Nội dung không nguyên bản không được lên trang Dành cho bạn [70].

Vì vậy, đăng nguyên ảnh của người bán hàng loạt sẽ có hiệu quả thấp.

**Pháp luật VN.**
- **Gắn nhãn quảng cáo:** Luật Quảng cáo sửa đổi 75/2025 có hiệu lực từ 01/01/2026. Theo Điều 23, người dùng mạng xã hội đăng nội dung quảng cáo hoặc được tài trợ phải **có dấu hiệu phân biệt** với nội dung khác. Luật không quy định hashtag cụ thể [71].
- **Trách nhiệm người đăng:** Điều 15a buộc người chuyển tải quảng cáo chịu trách nhiệm về nội dung. Người có ảnh hưởng còn phải kiểm tra giấy tờ sản phẩm và **không quảng cáo sản phẩm mình chưa dùng** [71]. Nếu một Page affiliate bị xếp vào nhóm "người có ảnh hưởng" thì quy định này xung đột trực tiếp với việc đăng tự động hàng loạt *(chưa xác minh, mới là suy luận)*.
- **Ngành hàng đặc biệt:** NĐ 342/2025 (hiệu lực 15/02/2026) quy định thêm cho mỹ phẩm, thực phẩm bảo vệ sức khỏe, thiết bị y tế, thuốc và một số nhóm khác [72]. Thực phẩm bảo vệ sức khỏe phải có câu cảnh báo "Thực phẩm này không phải là thuốc…" và phải khớp nội dung quảng cáo đã được xác nhận. Từ 01/07/2026, việc xác nhận nội dung chuyển về UBND tỉnh, và giấy xác nhận do chủ sản phẩm giữ [72][73].
- **Nội dung AI:** Luật Trí tuệ nhân tạo 134/2025 (hiệu lực 01/03/2026) và NĐ 142/2026 Điều 18 (hiệu lực 01/05/2026) yêu cầu bên dùng AI cho mục đích thương mại phải **thông báo nội dung do AI tạo ra** nếu nội dung đó có thể gây nhầm lẫn. Nhãn có thể đặt trong caption [74][75]. Caption do AI viết về sản phẩm thật nhiều khả năng cần nhãn này. Ảnh sản phẩm do AI tạo hoặc chỉnh sửa thì rủi ro cao hơn.

**Ảnh của người bán và điều khoản affiliate.**
- **Bản quyền:** ảnh sản phẩm có thể được bảo hộ như tác phẩm nhiếp ảnh. Ảnh đăng công khai trên sàn không có nghĩa là ai cũng được dùng lại [77] *(nguồn yếu)*.
- **Lazada:** điều khoản affiliate VN chỉ cấp quyền sử dụng có giới hạn và **cấm chỉnh sửa tài liệu quảng bá** (khoản 13). Lazada yêu cầu dùng **Fan Page chứ không dùng trang cá nhân** (khoản 14) và cấm pop-up (khoản 48) [16].
- **Shopee:** loại các đơn đến từ "Hành Vi Bị Cấm", nhưng không đọc được danh sách đầy đủ [24].

## D6. Đào sâu 2026-11-18: các quyết định mới của PRD

Phần này trả lời 6 câu hỏi phát sinh từ các quyết định PRD ngày 2026-11-18. Bối cảnh dự án chỉ dùng để đặt câu hỏi; mọi kết luận đều dựa trên nguồn đã đọc trong lượt này.

### D6a. Quyền dùng lại video và ảnh của shop

- **Lazada.**
  - Quyền sử dụng chỉ áp dụng cho *tài liệu do Lazada cung cấp*, và với điều kiện không chỉnh sửa (khoản 56).
  - Affiliate cam kết không "use, copy, publish, re-distribute or modify any third party's content … without their prior authorization" (khoản 43(6)).
  - Không được sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59).

  Đây là bản điều khoản VN (Recess) ngày 24/04/2023, vẫn là bản đang đăng tại URL; không tìm thấy bản mới hơn [16].
- **Các chương trình khác.**
  - Không tìm thấy điều khoản nào của Shopee, TikTok Shop, AccessTrade hay Ecomobi cấp quyền đăng lại media *do shop sở hữu*. *Lưu ý: điều khoản Shopee, AccessTrade và Ecomobi chưa đọc được toàn văn, nên đây là thiếu bằng chứng, không phải bằng chứng phủ định.*
  - Điều khoản Shopee vẫn không đọc được (HTTP 503) [24].
  - TikTok yêu cầu chỉ đăng nội dung do mình tạo ra hoặc có quyền chia sẻ [86].
- **Bản quyền tại VN.** Ảnh chụp là tác phẩm được bảo hộ tự động, không cần đăng ký. Việc ảnh được đăng công khai trên sàn không có nghĩa là ai cũng được dùng lại [88][77]. *Độ tin cậy trung bình: đây là bình luận pháp lý thứ cấp, em chưa đọc toàn văn luật.*

**Kết luận:** dùng lại video và ảnh do shop sở hữu mà chưa được phép là rủi ro **cao** về điều khoản (với Lazada là rõ ràng) và **trung bình** về bản quyền. Có ba cách an toàn:
- chỉ dùng creative do chính chương trình affiliate cung cấp;
- có văn bản đồng ý của shop;
- tự quay, tự chụp.

### D6b. Đăng lại nội dung và đăng lặp trên mạng xã hội

- **Meta (2025-07).**
  - Tài khoản đăng lại nhiều lần nội dung của người khác sẽ tạm mất quyền kiếm tiền, và **mọi bài** của tài khoản đó bị giảm phân phối.
  - Bản sao trùng lặp bị hạ phân phối.
  - Ghép clip hay thêm watermark không được tính là "cải biên có ý nghĩa".
  - Được phép đăng cùng một nội dung lên nhiều Page do mình sở hữu [69].
- **TikTok.**
  - Hướng dẫn cộng đồng (hiệu lực 2026-09-24): nội dung không nguyên bản, dùng lại mà không thêm gì mới sẽ không được lên For You [86].
  - Chính sách xử lý creator của TikTok Shop **tại Mỹ**: cùng một vi phạm "nội dung không nguyên bản" lặp lại 6 lần trong 90 ngày có thể bị đóng băng hoa hồng [87]. *Chưa xác minh được chính sách tương đương ở VN.*
- **Ngưỡng tần suất:** không tìm thấy con số cụ thể nào cho Facebook hay Instagram.

**Kết luận:** thiết kế "thời gian nghỉ đăng lại + chỉ gợi ý lại khi có lý do mới" là phù hợp. Rủi ro lớn nằm ở chỗ kết hợp **đăng lại cùng video của shop**: vừa vướng D6a, vừa bị hạ phân phối theo D6b.

### D6c. Tín hiệu xu hướng theo từng sàn

| Sàn / kênh | Tín hiệu lấy được qua kênh chính thức | Thiếu | Nguồn |
|---|---|---|---|
| Shopee (`productOfferV2`) | Tổng lượt bán tích lũy, rating, % giảm, `categoryIds`; sắp xếp theo lượt bán (`sortType=2`) hoặc hoa hồng (`5`); tối đa 500 kết quả | Tốc độ bán (phải tự lưu snapshot rồi tính chênh lệch); bảng xếp hạng ngành | [99][1] *(trung bình: nguồn wrapper thứ ba, endpoint Brazil)* |
| TikTok Shop (AccessTrade v2) | `units_sold` (bị ẩn nếu creator không cho chia sẻ dữ liệu), sắp xếp BEST_SELLERS hoặc HIGH_COMMISSION_RATE, `category_chains` 3 cấp | Rating; lọc theo ngành (chỉ tìm được theo từ khóa) | [79] |
| Lazada (AccessTrade `/v1/datafeeds`) | Giá, giá khuyến mại, % giảm, ngành, `update_time` | Lượt bán, rating, thương hiệu | [100] |
| Mọi merchant AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm "bán chạy" theo merchant và khoảng ngày | Không rõ căn cứ xếp hạng (nhiều khả năng là đơn trong mạng AccessTrade) | [101] |
| Tiki | Không thấy feed nào trong tài liệu AccessTrade | — | [100] |

Bảng xếp hạng ngay trên sàn (top tìm kiếm, nhãn bán chạy) không có kênh chính thức nào; muốn lấy phải cào, mà cào thì không được phép.

### D6d. Số tài khoản ngân hàng, "số dư phải trả" và thuế

- **Dữ liệu cá nhân.**
  - Luật 91/2025 và NĐ 356/2025 có hiệu lực từ 2026-01-01 [94].
  - Danh mục dữ liệu nhạy cảm (bản đăng trên cổng thông tin chính quyền) nêu: tên đăng nhập và mật khẩu tài khoản ngân hàng; thông tin thẻ; lịch sử giao dịch tài khoản; thông tin tài chính và tín dụng *của khách hàng tại tổ chức tín dụng*. **Danh mục không nêu tên "số tài khoản"** [93].
  - Nguồn thứ cấp (EY, Tạp chí Ngân hàng) lại gộp nó vào "thông tin tài khoản" [40][96]. Hai bên mâu thuẫn, nên claim này ở trạng thái *disputed*.
- **Nếu coi là dữ liệu nhạy cảm,** các nghĩa vụ sau áp dụng:
  - mất quyền lựa chọn 5 năm dành cho doanh nghiệp nhỏ và startup *(chỉ từ trích đoạn nguồn thứ cấp, chưa đọc điều luật)*;
  - phải lập hồ sơ đánh giá tác động (DPIA, Mẫu 10) gửi A05;
  - thông báo vi phạm trong 72 giờ [94][95].

  Riêng quy định xin đồng ý cho từng mục đích cụ thể, không đánh dấu sẵn, áp dụng cho **mọi** dữ liệu cá nhân, không chỉ dữ liệu nhạy cảm [94].

  Nếu dữ liệu nằm trên cloud ở nước ngoài thì thêm thủ tục chuyển dữ liệu xuyên biên giới [95].
- **Có phải ví điện tử không.**
  - Tiền điện tử là giá trị phát hành từ khoản tiền khách hàng trả trước [97][37]. Lượt tìm kiếm ngày 2026-11-18 không thấy văn bản sửa NĐ 52/2024, cũng không thấy hướng dẫn nào của Ngân hàng Nhà nước về cashback hay điểm thưởng. Không tìm thấy không có nghĩa là không có.
  - Sổ không cho nạp, không cho chuyển, không cho thanh toán thì thiếu yếu tố cốt lõi của tiền điện tử. *Đây là suy luận, độ tin cậy thấp.*
- **Thuế.**
  - NĐ **253/2026** (hiệu lực 2026-07-01) khấu trừ 10% với khoản chi cho cá nhân không có hợp đồng lao động (hoặc hợp đồng dưới 3 tháng), khi khoản chi **từ 5 triệu đồng/lần** trở lên [44][98].
  - **Không tìm thấy hướng dẫn nào** nói tiền hoàn cho người tiêu dùng là thu nhập ("tiền chi khác") hay là chiết khấu. Bài hướng dẫn khấu trừ [98] không nhắc tới tiền hoàn.

### D6e. Thưởng giới thiệu 1 cấp tính theo %

- **Định nghĩa đa cấp trong NĐ 40/2018, Điều 3(1):** mạng lưới "nhiều cấp, nhiều nhánh", người tham gia hưởng lợi từ kết quả của mình *và của người khác*. Luật không định nghĩa thế nào là "cấp".
- **Điều 5(1)(c)** cấm trả tiền cho việc giới thiệu người khác nếu khoản đó **không** đến từ việc người được giới thiệu mua bán hàng hóa [39].
- **Áp vào thiết kế:** thưởng 1 cấp, không thu phí, không bắt mua, tính trên hoa hồng từ đơn thật của người được giới thiệu. Theo các yếu tố cấu thành, thiết kế này nhiều khả năng nằm ngoài định nghĩa đa cấp. *Đây là suy luận, độ tin cậy thấp:* chưa có hướng dẫn chính thức nào, và cơ quan quản lý vẫn có thể lập luận rằng tiền hoàn của người mua cộng với thưởng của người giới thiệu tạo thành hai tầng.
- **Cảnh báo gần nhất tìm thấy** của Bộ Công Thương (năm 2020) là về các app hoàn 80–100% bằng điểm và thu phí nâng cấp [38].
- **Luật 122** buộc cả bên cung cấp dịch vụ và người tiếp thị liên kết từ chối quảng bá đa cấp chưa đăng ký [89][35].

### D6f. Ghép sản phẩm giữa các sàn (product matching)

- **Không có mã định danh.**
  - Không feed chính thức nào trả GTIN, mã vạch hay model.
  - `product_detail` của AccessTrade có trường `brand`, nhưng trong ví dụ của tài liệu trường này để trống [100][102][99].
- **Độ chính xác.**
  - Trên benchmark WDC Products, các mô hình tốt nhất đạt 0,64–0,89 F1 tùy biến thể [104].
  - GPT-4o đạt 81,6 F1 khi không huấn luyện thêm (zero-shot) và 87,1 khi fine-tune, trên bộ có 80% ca khó [103].
- **Tiếng Việt.**
  - Cốc Cốc (2022) xử lý khoảng 2 triệu listing cào từ Tiki, Shopee, Lazada bằng từ điển, regex và MinHash/LSH. Bài viết **không công bố độ chính xác**.
  - Khó khăn chính là tiêu đề do seller tự viết, nhồi từ thừa, mã viết tắt, combo [105].
  - Chưa có benchmark nào cho tiếng Việt.

**Hàm ý:** cách làm thực tế gồm các bước sau:
1. Chặn ứng viên theo ngành và khoảng giá.
2. Dùng LLM hoặc cross-encoder để xác minh từng cặp.
3. Có người duyệt cho những sản phẩm nhiều traffic.
4. Ưu tiên các ngành có thương hiệu và model rõ ràng.

Muốn precision rất cao thì phải đặt ngưỡng chặt và chấp nhận độ phủ thấp. *Độ tin cậy trung bình (tổng hợp).*

### Phát hiện ngoài câu hỏi: Luật 122, Điều 25 về định danh điện tử

- **Định nghĩa.** Điều 3(13): bên cung cấp dịch vụ tiếp thị liên kết là tổ chức, cá nhân "tạo ra đường dẫn truy cập, mã giới thiệu … để liên kết với nền tảng thương mại điện tử". Điều 3(14): người tiếp thị liên kết là người giới thiệu hàng hóa bằng đường dẫn do bên cung cấp dịch vụ tạo ra [33].
- **Nghĩa vụ.**
  - Điều 25(1): bên cung cấp dịch vụ phải xác thực điện tử danh tính người tiếp thị liên kết *trước khi* cho tạo link.
  - Điều 25(2): gỡ link vi phạm, cung cấp thông tin cho cơ quan quản lý khi được yêu cầu [89].
- **Phát biểu của Cục TMĐT.** Cục trưởng Cục TMĐT và Kinh tế số nói định danh là điều kiện bắt buộc với KOL, KOC và affiliate [91].
- **NĐ 248/2026** (ban hành 2026-06-30) áp định danh điện tử cho *người bán và người livestream bán hàng* từ 2027-01-01. Chưa tìm thấy mốc thời gian riêng cho affiliate [92].
- **Áp vào nền tảng** *(suy luận, chưa nguồn nào bàn tới)*:
  - Với AccessTrade và các sàn, nền tảng là *người tiếp thị liên kết*.
  - Nếu Thành viên chỉ mua cho chính mình, họ không "giới thiệu" gì cả.
  - Nếu Thành viên chia sẻ link hoặc mã giới thiệu cho người khác, nền tảng giống một *bên cung cấp dịch vụ* (mạng cấp 2) và có thể phải eKYC Thành viên.
  - Nền tảng nhiều khả năng **không** phải "nền tảng tích hợp" theo Điều 3(6) [33].

## Báo cáo delta (Refresh 2026-11-18)

**Không claim nào bị lật ngược.** Các claim không thuộc danh sách làm mới giữ nguyên trạng thái.

| Ref | Trước | Sau khi làm mới | Kết quả |
|---|---|---|---|
| #1 | Schema Shopee Open API; khoảng 50 kết quả mỗi lần tìm | Schema khớp. Thêm chi tiết: `conversionReport` tối đa 500 dòng mỗi trang, `scrollId` hết hạn sau 30 giây và chỉ dùng được một lần, mã 10030 là lỗi giới hạn tần suất, không có webhook. Con số "~50 kết quả" **không được xác nhận**: mặc định 10, chưa có mức tối đa chính thức [1]; một wrapper bên thứ ba (endpoint Brazil) ghi giới hạn 500 kết quả [99] | Xác nhận, có điều chỉnh |
| #10 | Lazada chặn bằng captcha x5sec | Vendor năm 2026 vẫn báo bị chặn bằng chuyển hướng 302 x5sec; một vendor nói ngược lại [85] | Xác nhận (độ tin cậy thấp) |
| #12 | TikTok Shop qua AccessTrade | **AccessTrade có API v2**: tìm theo từ khóa, sắp xếp BEST_SELLERS hoặc hoa hồng, sinh link với sub1–sub4 [79][80] | **Thay đổi** |
| #14 | Không có API flash sale | Mục lục tài liệu AccessTrade không có endpoint flash sale [81]. Đầu mối mới: tham số `listType` của Shopee | Xác nhận |
| #16 | Lazada khoản 50, 13, 14, 48 | Bản 2023-04-24 vẫn là bản đang đăng; không tìm thấy bản mới hơn. Thêm khoản 43(6) (nội dung bên thứ ba), 43(11) (kênh affiliate cấp 2), 50A (lạm dụng cashback), 59 [16] | Xác nhận, bổ sung |
| #17 | Lazada 3–6%, trần 30–60k | Nguồn chính thức mới nhất vẫn là 2025-03: 60k (đối tác chiến lược) / 30k. Năm 2024 trần là 100k (đối tác chiến lược) / 30k (đối tác khác) [82][83] | Chưa kiểm chứng được cho 2026 |
| #18 | Shopee trần khoảng 30k/đơn | Thêm một nguồn thứ cấp thứ hai (Ecomobi, ghi "cập nhật 2026") [84] | Chưa kiểm chứng (không có nguồn chính thức) |
| #21 | Đối thủ đang hoạt động | MoMo vẫn chạy: Shopee tới 30%, Lazada tới 35,64%, bài mới nhất 2026-06 [21] | Xác nhận |
| #24 | Điều khoản Shopee | Mọi lần truy cập đều trả về HTTP 503 | Chưa kiểm chứng được |
| #25 | AccessTrade `/v1/transactions`, postback | Có `update_time_start/end` để đồng bộ tăng dần. Postback cho VN vẫn chưa có tài liệu [25][81] | Xác nhận (postback cho VN: chưa) |
| #29 | Đối soát 2–4 tháng | Trang chính sách ghi 2–4 tháng, FAQ ghi 2–3 tháng, cả hai không ghi ngày [29][19] | **Mâu thuẫn** (dùng 2–4 tháng) |
| #32 | Luật 122/2025 | NĐ 248/2026 ban hành 2026-06-30 [90]. Điều 25 áp cho bên cung cấp dịch vụ, Điều 26 áp cho người tiếp thị liên kết [89][35] | Xác nhận, bổ sung |
| #34 | Phân loại web hoàn tiền | Đã có định nghĩa theo luật [33][89], nhưng chưa nguồn nào áp vào web hoàn tiền | Chưa kiểm chứng được |
| #37 | NĐ 52/2024 và ví điện tử | Không tìm thấy văn bản sửa đổi; định nghĩa tiền điện tử gắn với khoản tiền trả trước [97] | Xác nhận |
| #38, #39 | Đa cấp | Chưa có nghị định mới; đã đọc lại định nghĩa và Điều 5 [39] | Xác nhận |
| #40 | Số tài khoản ngân hàng là dữ liệu nhạy cảm | Danh mục trong văn bản không nêu tên "số tài khoản" [93]; nguồn thứ cấp gộp vào "thông tin tài khoản" [96] | **Mâu thuẫn** |
| #44 | NĐ 253 hay 252/2026 | **NĐ 253/2026**, khấu trừ 10% khi chi từ 5 triệu/lần, kiểm chứng qua 2 bài của Tạp chí Kinh tế Tài chính [44][98] | Xác nhận |
| #46 | Deeplink giữ attribution | Không có bằng chứng mới | Chưa kiểm chứng được |
| #62, #67 | Link Instagram; TikTok nhắc tên sàn khác | Không tìm được nguồn sơ cấp | Chưa kiểm chứng được |
| #69 | Meta và TikTok với nội dung không nguyên bản | Bổ sung chi tiết: mất kiếm tiền, giảm phân phối toàn trang; hướng dẫn cộng đồng TikTok bản 2026-09 [69][86] | Xác nhận, mạnh hơn |
| #71 | Luật Quảng cáo 75/2025 | Điều 15a về "người chuyển tải sản phẩm quảng cáo" [71]; NĐ 342/2025 hướng dẫn luật này [72] | Xác nhận một phần |

**Cảnh báo cho tài liệu phía sau.** Không claim nào bị lật ngược. Tuy vậy, kết quả đào sâu đi ngược một số quyết định đang có trong PRD (`prds/prd-Affiliate-2026-11-17/prd.md`), addendum và plan.md:
- **FR-78** (dùng lại video và ảnh của shop): mâu thuẫn với D6a.
- **FR-1, FR-8, FR-38, FR-53** (cấp link và mã giới thiệu cho Thành viên): có thể vướng nghĩa vụ eKYC của Điều 25.
- **SM-8** (precision ghép sản phẩm ≥ 95%): chưa có bằng chứng là đạt được.
- **FR-77** với Lazada và Tiki: thiếu tín hiệu xu hướng.

## Kết hợp các hướng

- **Doanh thu và trải nghiệm:** trần hoa hồng theo đơn (D2), thời gian đối soát 2–4 tháng (D3) và thuế 5% (D4) cùng làm số tiền hoàn trên mỗi đơn nhỏ và đến chậm. Ví dụ, đơn 30 triệu nhận tối đa khoảng 21.000đ sau 2–4 tháng. Thông điệp "Giá thực chi sau hoàn tiền" chỉ có sức hút với ngành hàng có tỉ lệ hoa hồng cao và đơn giá vừa phải, như thời trang hay mỹ phẩm. Với hàng công nghệ đắt tiền, khoản hoàn gần như không đáng kể.
- **Thiết kế ví:** từ D3 và D4, ví nên có *ít chức năng* nhất có thể. Chỉ ghi nhận số dư sau khi sàn đã duyệt (`validatedReport` hoặc AccessTrade status=1). Không cho nạp tiền và không cho chuyển giữa người dùng. Ưu tiên chi qua MoMo hoặc một bên chi hộ để giảm việc tự lưu số tài khoản ngân hàng. Cách này giảm cả rủi ro ví điện tử lẫn nghĩa vụ với dữ liệu nhạy cảm. Hướng "chi hộ" vẫn chỉ là suy luận.
- **Nguồn dữ liệu:** mỗi sàn đi một đường khác nhau. Shopee dùng API affiliate, TikTok đi qua AccessTrade, Lazada dùng datafeed hoặc web JSON, Tiki dùng API không chính thức. Vì vậy chất lượng so sánh giá sẽ không đồng đều. Bài toán **ghép cùng một sản phẩm giữa các sàn** (product matching) cũng chưa được nghiên cứu, trong khi đây mới là phần khó nhất của Trụ cột 3 (so sánh giá) trong plan.md.
- **Social Publisher và plan.md:** gộp D5 với D2 và D4 cho thấy bản Social Publisher trong plan.md cần sửa ở 3 chỗ.
  - *Dựng slideshow phủ chữ giá* có nguy cơ vướng quy định TikTok cấm app chèn nội dung quảng bá [64] *(độ tin cậy trung bình)* và điều khoản Lazada cấm chỉnh sửa tài liệu [16].
  - *Đăng tự động* vướng yêu cầu xác nhận từng bài của TikTok [64], chính sách spam và nội dung không nguyên bản [68][69][70], và nghĩa vụ của người chuyển tải quảng cáo [71].
  - *Kênh TikTok:* link Shopee/Lazada trong bài không bấm được [66], và theo blog người bán thì có thể bị giảm hiển thị [67] *(chưa xác minh)*. Vì vậy, TikTok nhiều khả năng chỉ hợp với sản phẩm TikTok Shop gắn qua giỏ hàng [78] *(độ tin cậy thấp)*.

  Hướng khả thi là **"trợ lý soạn bài"**: hệ thống soạn bản nháp (caption, ảnh gốc không chỉnh sửa, link có sub_id, nhãn), người duyệt rồi đăng. Facebook đăng qua API. Instagram ưu tiên công cụ affiliate gốc của Shopee [76]. Với TikTok, luồng gửi bản nháp để người tự hoàn tất trong app còn đang là hướng cần kiểm tra *(chưa xác minh)*.
- **Phụ thuộc mạng affiliate:** đi qua mạng affiliate như AccessTrade giúp gom được 3/4 sàn vào một API đối soát duy nhất. Đổi lại, toàn bộ hệ thống phụ thuộc vào điều khoản của từng chiến dịch, trong khi các điều khoản này chỉ xem được khi đã đăng nhập.

**Bổ sung 2026-11-18:**
- **D6a × D6b × D5.** Hai quyết định "dùng lại video của shop" và "đăng lại sản phẩm" cộng dồn rủi ro. Một bài đăng lại cùng video của shop vừa có thể vi phạm điều khoản và bản quyền, vừa bị Meta hạ phân phối toàn trang [69] và bị TikTok loại khỏi For You [86]. Đăng lại chỉ an toàn khi mỗi lần đăng là nội dung mới.
- **D6 (Điều 25) × D6e.** *(Suy luận, chưa nguồn nào bàn tới.)* Mã giới thiệu có thể khiến Thành viên trở thành người "giới thiệu" theo Luật 122. Chính tính năng giới thiệu, chứ không phải bản thân cashback, là thứ có thể kéo nền tảng vào vai bên cung cấp dịch vụ, kèm nghĩa vụ eKYC. Cùng tính năng đó cũng là nơi phát sinh rủi ro đa cấp.
- **D6c × D6f × D1.** Shopee và TikTok Shop có tín hiệu xu hướng nhưng không có mã định danh. Lazada thiếu cả hai. Vì vậy gợi ý xu hướng và so sánh giá sẽ mạnh ở Shopee và TikTok, yếu ở Lazada, và gần như không có ở Tiki.

## Khuyến nghị

Các dòng được xếp theo thời điểm phải làm.

| # | Khuyến nghị | Thời điểm | Đưa vào | Độ tin cậy | Nguồn |
|---|---|---|---|---|---|
| R3 | **Xin quyền truy cập và hỏi về cashback.** Đăng ký Shopee Affiliate Open API, AccessTrade, Ecomobi. Hỏi bằng văn bản từng chương trình xem cashback có được phép không, và xin văn bản duyệt cashback của Lazada. | Trước khi viết code | PRD: giả định và rủi ro | Trung bình | [16][19][24] |
| R10 | **Tính lại mô hình tài chính.** Tính đủ trần hoa hồng theo đơn, hoa hồng trên giá trị thuần, thuế 5% và tỉ lệ hủy/trả hàng. | Trước khi viết code | Brief hoặc PRD: mô hình kinh doanh | Trung bình | [17][18][51][42] |
| R1 | **Ưu tiên Trụ cột 1 cho MVP.** Dán link → hoàn tiền: Shopee qua Affiliate Open API, Lazada và TikTok qua AccessTrade. So sánh giá đa sàn và trang flash sale để giai đoạn sau. | MVP | PRD: phạm vi MVP | Trung bình | [1][2][4][12][13][14][16] |
| R2 | **Không dựa vào cào dữ liệu Shopee.** Mọi dữ liệu Shopee lấy qua API affiliate. Nếu làm flash sale thì coi là nguồn "best-effort", có thể ngừng bất cứ lúc nào. | MVP | Architecture: tầng dữ liệu | Cao (Shopee); trung bình (flash sale) | [4][7]; [5][9] |
| R4 | **Không mở app bằng custom scheme.** Triển khai "Smart Deeplink" đơn giản là link rút gọn affiliate, để Universal Link / App Link tự mở app. Thử bằng vài đơn nhỏ trên Safari, Chrome, Zalo, Facebook. | MVP | Architecture: deeplink | Thấp, chưa có bằng chứng | [53][46] |
| R5 | **Đối soát bằng polling (gọi API định kỳ), chỉ ghi "khả dụng" khi sàn đã duyệt.** Gọi định kỳ `conversionReport`/`validatedReport` và `/v1/transactions`, cộng thêm postback nếu có. Trạng thái "chờ duyệt" hiển thị thời gian dự kiến 1–4 tháng. | MVP | Architecture và UX: ví | Trung bình | [1][25][29][31] |
| R8 | **Bỏ chữ "RẺ NHẤT".** Thay bằng mô tả có mốc thời gian, ví dụ "Giá thấp nhất trong các kết quả tìm thấy lúc HH:MM". Cân nhắc kỹ trước khi gắn nhãn "sale ảo" cho một shop cụ thể. | MVP | UX copy | Cao | [41] |
| R6 | **Thiết kế ví như sổ ghi nhận khuyến mãi.** Không cho nạp tiền, không cho chuyển P2P. Hỏi luật sư về NĐ 52/2024. | Trước khi chi tiền thật | PRD: yêu cầu phi chức năng và pháp lý | Thấp, mới chỉ là suy luận | [37] |
| R9 | **Đăng ký hộ kinh doanh hoặc công ty.** Lý do: định danh affiliate theo Luật 122/2025, khả năng phải đăng ký nền tảng, và thuế. | Trước khi chi tiền thật | PRD: điều kiện tiên quyết | Trung bình | [34][35][42][43] |
| R11 | **Làm Social Publisher theo kiểu "trợ lý soạn bài", không đăng tự động hoàn toàn.** Bản đầu chỉ đăng lên Facebook Fan Page qua Graph API, mọi bài phải được duyệt tay. Instagram ưu tiên công cụ affiliate Shopee trên Instagram. TikTok để sau: chỉ làm khi đã xác minh được luồng bản nháp hoặc qua audit, và ưu tiên sản phẩm TikTok Shop. | Giai đoạn 2 | PRD: tính năng Growth; Architecture: Social Publisher | Trung bình | [59][60][61][64][65][76] |
| R12 | **Quy tắc nội dung bắt buộc cho mỗi bài.** Gắn nhãn quảng cáo và nhãn "có link tiếp thị liên kết", nhãn nội dung AI trong caption. Dùng ảnh gốc, không chỉnh sửa và không phủ chữ lên ảnh. Bản đầu loại mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc. Giới hạn tần suất đăng. | Giai đoạn 2 | PRD: yêu cầu phi chức năng; UX copy | Trung bình | [16][64][68][71][72][75] |
| R7 | **Thưởng giới thiệu chỉ một cấp.** Có thời hạn, không thu phí, không dùng điểm hay token. Bỏ "% trọn đời" hoặc để luật sư rà soát trước. | Giai đoạn sau | PRD: tính năng Growth | Trung bình | [38][39] |
| R13 | **Không dùng lại video và ảnh do shop sở hữu khi chưa được phép.** Chỉ dùng creative do chương trình affiliate cung cấp, hoặc có văn bản đồng ý của shop. Ưu tiên nội dung tự quay, tự chụp. | Trước khi bật tính năng | PRD: FR-78, §7 | Cao (Lazada); trung bình (bản quyền) | [16][86][88][69] |
| R14 | **Mỗi lần đăng lại phải là nội dung mới.** Giữ thời gian nghỉ đăng lại. Không đăng lại cùng video hay caption; mỗi lần đăng lại phải có góc review hoặc thông tin mới. | Giai đoạn 2 | PRD: FR-79 | Trung bình | [69][86][87] |
| R15 | **Hỏi luật sư về Điều 25 Luật 122.** Nếu Thành viên được chia sẻ link hoặc mã giới thiệu, nền tảng có thể phải eKYC Thành viên trước khi cấp link. Các phương án: chỉ cấp Link hoàn tiền cho chính người mua; tách mã giới thiệu khỏi link affiliate; hoặc tích hợp định danh điện tử. | Trước khi chi tiền thật | PRD: FR-1, FR-38, FR-53, §7 | Thấp (suy luận từ văn bản luật) | [89][33][91] |
| R16 | **Xử lý số tài khoản ngân hàng như dữ liệu nhạy cảm** (theo hướng thận trọng): lập DPIA nộp A05, xin đồng ý riêng, thông báo vi phạm trong 72 giờ. Nên mã hóa dữ liệu (thực hành tốt, không phải yêu cầu có trong nguồn) và cân nhắc lưu trong nước để tránh thủ tục chuyển dữ liệu xuyên biên giới [95]. Phương án thay thế: chi qua đối tác chi hộ để không phải tự lưu. | Trước khi ra mắt | PRD: FR-2, NFR-5, §7 | Trung bình (nguồn mâu thuẫn) | [93][94][95][40] |
| R17 | **Chuẩn bị nghĩa vụ khấu trừ thuế.** Hỏi kế toán hoặc cơ quan thuế xem tiền hoàn có phải thu nhập không. Nếu có, khấu trừ 10% với lệnh chi từ 5 triệu đồng/lần, và lập danh sách hoặc quyết toán cuối năm theo hướng dẫn [98]. Khuyến nghị thêm: không chia nhỏ lệnh chi để né ngưỡng. | Trước khi chi tiền thật | PRD: FR-74, §13 Q2 | Trung bình | [44][98] |
| R18 | **Tính điểm xu hướng cho Shopee và TikTok Shop trước.** Lưu snapshot lượt bán để tính tốc độ. Lazada chỉ dựa vào Deal, giá và dữ liệu nội bộ. Tiki chưa có nguồn dữ liệu. | Khi làm FR-77 | PRD: FR-77; Architecture: dữ liệu | Trung bình | [99][79][100][101] |
| R19 | **Ghép sản phẩm theo kiểu có người duyệt.** Chặn ứng viên theo ngành và khoảng giá, dùng LLM xác minh, có người duyệt cho sản phẩm nhiều traffic. Ưu tiên các ngành có thương hiệu và model rõ ràng; bản đầu có thể chỉ làm ở các ngành này (đây là lựa chọn thiết kế). Đặt mục tiêu precision bằng ngưỡng tin cậy, chấp nhận độ phủ thấp. | Khi làm FR-19 | PRD: FR-19, SM-8 | Trung bình | [103][104][105] |

## Câu hỏi còn mở

Ba câu hỏi đầu chặn PRD. Các câu còn lại có thể trả lời song song với thiết kế.

- **Điều khoản Shopee VN về cashback.** Cần đăng nhập tài khoản affiliate để đọc toàn văn, hoặc hỏi Shopee Affiliate support bằng văn bản.
- **Chi tiền hoàn cho người dùng: thuế và ví.** Có phải khấu trừ thuế không, và có bị coi là ví điện tử không? Cần ý kiến luật sư hoặc kế toán.
- **Phân loại web hoàn tiền theo Luật 122/2025 và NĐ 248/2026.** Đọc toàn văn NĐ 248, hoặc hỏi luật sư hay Cục TMĐT (Bộ Công Thương).
- **Trần hoa hồng Shopee hiện hành và bảng tỉ lệ theo ngành.** Xem trong dashboard sau khi đăng ký.
- **Mức hoa hồng affiliate Tiki năm 2026 và kênh tham gia** (AccessTrade, CityAds?). Hỏi trực tiếp các mạng affiliate.
- **Deeplink có giữ attribution không** (custom scheme so với universal link, webview Zalo/FB). Thử bằng đơn thật rồi kiểm tra `utmContent` trong `conversionReport`.
- **Link rút gọn chuyển hướng bằng 30x hay JS.** Chạy `curl -IL` trên link thật lấy từ dashboard.
- **Page affiliate có bị coi là "người có ảnh hưởng" theo Luật Quảng cáo 75/2025 không** (ngưỡng follower? nghĩa vụ "đã dùng sản phẩm"?). Đọc toàn văn Điều 15a và NĐ 342/2025, hoặc hỏi luật sư.
- **TikTok Content Posting API có mở cho tài khoản VN không**, và luồng gửi bản nháp (`video.upload`) có tránh được yêu cầu audit không. Thử đăng ký app trên TikTok for Developers.
- **Danh sách "Hành Vi Bị Cấm" của Shopee affiliate** và quyền dùng ảnh sản phẩm. Xem sau khi đăng nhập tài khoản affiliate.
- **Ghép sản phẩm giữa các sàn (product matching).** *Đã đào sâu ở D6f.* Vẫn chưa có benchmark nào cho tiếng Việt. Muốn biết độ chính xác thật, cần tự gán nhãn một bộ mẫu.
- **Rủi ro pháp lý khi nêu tên shop "sale ảo"** (Luật Cạnh tranh, Bộ luật Dân sự). Chưa tìm thấy nguồn nào.

- **(2026-11-18) Nền tảng hoàn tiền là affiliate hay là bên cung cấp dịch vụ theo Luật 122 / NĐ 248?** Cần đọc toàn văn điều khoản của NĐ 248 về tiếp thị liên kết, nhất là phương thức và thời điểm định danh. Có thể hỏi luật sư hoặc Cục TMĐT.
- **(2026-11-18) Số tài khoản ngân hàng có thuộc dữ liệu nhạy cảm theo NĐ 356/2025 không?** Cần đọc bản gốc trên vbpl.vn hoặc Công báo, hoặc hỏi luật sư.
- **(2026-11-18) Tiền hoàn trả cho người tiêu dùng có phải thu nhập chịu thuế không?** Cần công văn của Tổng cục Thuế hoặc ý kiến kế toán.
- **(2026-11-18) Quyền dùng creative và media trong điều khoản Shopee, TikTok Shop, AccessTrade, Ecomobi.** Cần đăng nhập tài khoản affiliate để đọc.
- **(2026-11-18) `listType` 0–5 của Shopee `productOfferV2` và căn cứ xếp hạng của `/v1/top_products` (AccessTrade).** Cần kiểm tra bằng token thật.
- **(2026-11-18) TikTok Shop VN có chính sách xử lý "nội dung không nguyên bản" tương tự Mỹ không?** Cần đọc Seller Center và các chính sách affiliate của TikTok Shop VN.

## Phụ lục nguồn

| [n] | Hỗ trợ cho | Nhà xuất bản | Ngày xuất bản | Truy cập | Độ tin cậy |
|---|---|---|---|---|---|
| [1] | Schema Shopee Affiliate Open API: productOfferV2, generateShortLink subIds, conversionReport/validatedReport, mã lỗi | [bcat95 (GitHub)](https://github.com/bcat95/shopee-aff) | 2024-11 | 2026-11-17 | trung bình |
| [2] | Cách lấy quyền Shopee Open API, tối đa 50 kết quả mỗi lần tìm | [KeywordRush](https://ce-docs.keywordrush.com/modules/affiliate/shopee) | unknown | 2026-11-17 | trung bình |
| [3] | API Tiki không chính thức trả sản phẩm và giá khi không xác thực | [Quan sát trực tiếp (tiki.vn)](https://tiki.vn/api/v2/products) | 2026-11 | 2026-11-17 | cao (lưu lượng thấp) |
| [4] | Shopee search/pdp trả 403, mã 90309999 | [Quan sát trực tiếp (shopee.vn)](https://shopee.vn/api/v4/search/search_items) | 2026-11 | 2026-11-17 | cao |
| [5] | Endpoint flash sale Shopee trả dữ liệu khi không đăng nhập | [Quan sát trực tiếp (shopee.vn)](https://shopee.vn/api/v4/flash_sale/flash_sale_get_items) | 2026-11 | 2026-11-17 | trung bình |
| [6] | JSON tìm kiếm Lazada trả giá với một request | [Quan sát trực tiếp (lazada.vn)](https://www.lazada.vn/catalog/?ajax=true&q=iphone) | 2026-11 | 2026-11-17 | trung bình |
| [7] | Mã 90309999 là cơ chế chống bot, scraper bị gãy | [Apify community](https://apify.com/marc_plouhinec/shopee-api-scraper/issues/crawler-fails-to-fet-gK0VbmtiGOREGzbZs) | unknown | 2026-11-17 | trung bình |
| [8] | Shopee: đăng nhập bắt buộc, captcha, fingerprinting | [ScrapeOps](https://scrapeops.io/websites/shopee/) | 2026 | 2026-11-17 | trung bình |
| [9] | Flash sale Shopee VN lấy được qua tầng SEO, không cần đăng nhập | [Apify (xtracto)](https://apify.com/xtracto/shopee-flash-sale) | unknown | 2026-11-17 | trung bình |
| [10] | Lazada: captcha x5sec, cần proxy dân dụng | [Apify (khadinakbar)](https://apify.com/khadinakbar/lazada-scraper) | 2024-01? | 2026-11-17 | thấp |
| [11] | Điều khoản Lazada VN cấm cào dữ liệu (Sponsored Services) | [Lazada VN (Recess)](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_other/suit_bu1_other202002261512_91278.html) | 2026-08 | 2026-11-17 | cao |
| [12] | API tìm sản phẩm TikTok Shop của AccessTrade VN | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md) | unknown | 2026-11-17 | trung bình |
| [13] | Datafeed Lazada của AccessTrade, không có tham số từ khóa | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md) | unknown | 2026-11-17 | cao |
| [14] | offers_informations chỉ ở cấp chiến dịch/coupon, không có flash sale | [AccessTrade VN](https://developers.accesstrade.vn/api-accesstrade-tai-lieu-tich-hop/get-promotional-information) | 2021? | 2026-11-17 | cao |
| [15] | TikTok Shop Affiliate API (không nêu thị trường VN) | [TikTok for Developers](https://developers.tiktok.com/blog/2024-tiktok-shop-affiliate-apis-launch-developer-opportunity) | 2024 | 2026-11-17 | trung bình |
| [16] | Lazada VN Điều 50: cashback phải được duyệt rõ ràng; chargeback | [Lazada VN (Recess)](https://terms.alicdn.com/legal-agreement/terms/platform_service/20230406232923811/20230406232923811.html) | 2023-04 | 2026-11-17 | cao (văn bản), trung bình (hiệu lực) |
| [17] | Hoa hồng gốc Lazada 3–6%, trần 30k–60k/đơn | [Lazada VN blog](https://www.lazada.vn/blog/lazada-affiliate-hoa-hong-goc-2025/) | 2025-03 | 2026-11-17 | cao (đã cũ) |
| [18] | Shopee trần 30.000đ/đơn, đặt hàng trong 7 ngày | [GHN blog](https://ghn.vn/blogs/tip-ban-hang/muc-hoa-hong-tiep-thi-lien-ket-shopee) | 2025-10 | 2026-11-17 | trung bình |
| [19] | AccessTrade: không khuyến khích tự mua, cấm gian lận, không nhắc cashback | [AccessTrade VN](https://help.accesstrade.vn/faq-publisher/) | unknown | 2026-11-17 | cao |
| [20] | TikTok LinkShare/Non-account cho website, 5–20% | [Ecomobi](https://ecomobi.com/vi/tiktok-linkshare-non-account-kiem-tien-sieu-de-khong-can-tai-khoan-tiktok/) | 2025-07 | 2026-11-17 | trung bình |
| [21] | MoMo hoàn tiền Shopee tới 30%, Lazada tới 35,64% | [MoMo](https://www.momo.vn/hoan-tien-mua-sam) | 2026 | 2026-11-17 | cao (nội dung trang) |
| [22] | hoantienapp đối soát 30–75 ngày | [hoantienapp](https://hoantienapp.com/page/dieu-khoan-dich-vu) | unknown | 2026-11-17 | trung bình |
| [23] | tikke: tiền hoàn là phần chia từ hoa hồng, mất nếu hủy hoặc trả hàng | [tikke](https://tikke.app/tin-tuc/app-hoan-tien-shopee-la-gi) | unknown | 2026-11-17 | trung bình |
| [24] | Điều khoản Shopee VN 12/2025: giá trị thuần, loại người mua không chân thật, thu hồi, cookie 7 ngày; trang bị chặn | [Shopee VN](https://shopee.vn/affiliate/kol-dieu-khoan-tham-gia-update-01-12-2025/) | 2025-12 | 2026-11-17 | trung bình (chỉ có trích đoạn) |
| [25] | AccessTrade /v1/transactions, status, sub1–sub4 | [AccessTrade VN](https://developers.accesstrade.vn/api-accesstrade-tai-lieu-tich-hop/get-the-list-of-transaction) | 2022? | 2026-11-17 | cao |
| [26] | Postback AccessTrade, thử lại 3 lần | [ACCESSTRADE Global](https://support.accesstrade.global/system-integration/what-is-postback-and-how-to-use.html) | unknown | 2026-11-17 | trung bình |
| [27] | Postback Involve Asia aff_sub | [Involve Asia](https://helpcentre.involve.asia/portal/en/kb/articles/what-is-postback-how-to-setup) | unknown | 2026-11-17 | trung bình |
| [28] | Shopee API có Conversion & Validated Reports | [Shopee SG Help](https://help.shopee.sg/10/article/191702-API-Access) | unknown | 2026-11-17 | cao |
| [29] | Đối soát 2–4 tháng; chỉ trả khoản "được duyệt"; tối thiểu 200k; ngày 18 và 25 | [AccessTrade VN](https://help.accesstrade.vn/knowledgebase/chinh-sach-doi-soat-va-thanh-toan/) | 2021? | 2026-11-17 | cao (có thể đã cũ) |
| [30] | conversionReport: mỗi dòng ứng với đơn + sản phẩm, itemTotalCommission | [Affise](https://help-center.affise.com/en/articles/9730106-shopee) | 2026-03 | 2026-11-17 | trung bình |
| [31] | TikTok: hoa hồng xác nhận sau khoảng 21–30 ngày | [Ecomobi](https://ecomobi.com/vi/tiktok-shop-affiliate-cach-kiem-20-trieu-vnd-thang-tu-dang-video) | unknown | 2026-11-17 | thấp |
| [32] | Luật TMĐT 122/2025 hiệu lực 01/07/2026 | [LuatVietnam](https://luatvietnam.vn/tin-van-ban-moi/da-co-luat-thuong-mai-dien-tu-2025-so-122-2025-qh15-186-106402-article.html) | 2025-12 | 2026-11-17 | cao |
| [33] | Luật 122/2025 Điều 3: định nghĩa nền tảng và tiếp thị liên kết | [hethongphapluat](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-3) | unknown | 2026-11-17 | trung bình |
| [34] | Luật 122/2025 Điều 14: thông báo hoặc đăng ký, pháp nhân | [hethongphapluat](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-14) | unknown | 2026-11-17 | trung bình |
| [35] | Luật 122/2025 Điều 26: nghĩa vụ người tiếp thị liên kết | [hethongphapluat](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-26) | unknown | 2026-11-17 | trung bình |
| [36] | Nghị định 248/2026 hướng dẫn Luật TMĐT | [Tạp chí Công Thương](https://tapchicongthuong.vn/bo-cong-thuong-pho-bien-luat-thuong-mai-dien-tu-va-nghi-dinh-so-248-2026-nd-cp-531199.htm) | 2026-07 | 2026-11-17 | cao |
| [37] | NĐ 52/2024: ví điện tử cần giấy phép NHNN, vốn 50 tỷ | [hethongphapluat](https://hethongphapluat.com/nghi-dinh-52-2024-nd-cp-quy-dinh-ve-thanh-toan-khong-dung-tien-mat.html) | 2024-05 | 2026-11-17 | cao (văn bản), thấp (áp dụng cho ví cashback) |
| [38] | Bộ Công Thương cảnh báo app hoàn tiền có dấu hiệu đa cấp | [Znews](https://znews.vn/co-dau-hieu-kinh-doanh-da-cap-trai-phep-o-ung-dung-hoan-tien-mua-sam-post1120456.html) | 2020-08 | 2026-11-17 | cao |
| [39] | Định nghĩa kinh doanh đa cấp, NĐ 40/2018 | [VCCI](https://vanban.vcci.com.vn/nghi-dinh-402018nd-cp-ve-quan-ly-hoat-dong-kinh-doanh-theo-phuong-thuc-da-cap) | 2018 | 2026-11-17 | trung bình-cao |
| [40] | NĐ 356/2025: số tài khoản ngân hàng là dữ liệu nhạy cảm; điều kiện miễn trừ | [EY Vietnam](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan) | 2026-03 | 2026-11-17 | trung bình |
| [41] | Quảng cáo dùng từ "nhất" cần tài liệu chứng minh (TT 12/2026) | [Tạp chí Luật sư VN](https://lsvn.vn/quy-dinh-ve-tai-lieu-chung-minh-khi-quang-cao-su-dung-tu-nhat-duy-nhat-tot-nhat-so-mot-a173667.html) | 2026-06 | 2026-11-17 | cao |
| [42] | Thu nhập affiliate là thu nhập kinh doanh, thuế TNCN 5% (CV 7403) | [Tạp chí Luật sư VN](https://lsvn.vn/huong-dan-xac-dinh-nghia-vu-thue-doi-voi-thu-nhap-tu-hoat-dong-tiep-thi-lien-ket-sang-tao-noi-dung-so-a180742.html) | 2026-10 | 2026-11-17 | trung bình |
| [43] | Ngưỡng 1 tỷ/năm miễn GTGT và TNCN (NĐ 141/2026) | [Tạp chí Luật sư VN](https://lsvn.vn/nhung-thay-doi-quan-trong-ve-thue-ho-ca-nhan-kinh-doanh-can-biet-a178824.html) | 2026-09 | 2026-11-17 | cao |
| [44] | NĐ 253/2026: ngưỡng khấu trừ 10% nâng lên 5 triệu/lần | [Tạp chí Kinh tế – Tài chính](https://thuehaiquan.tapchikinhtetaichinh.vn/chi-tra-tu-5-trieu-dong-lan-moi-phai-khau-tru-thue-thu-nhap-ca-nhan-10-163891.html) | 2026-08 | 2026-11-17 | trung bình-cao |
| [45] | Short link Shopee dạng an_redir, URL kết thúc bằng -i.shopid.itemid | [Shopee TH Help](https://help.shopee.co.th/10/article/172214) | unknown | 2026-11-17 | thấp-trung bình |
| [46] | Shopee dùng deep link đưa người dùng vào app, 90% chuyển đổi diễn ra trong app | [Think with Google](https://thinkwithgoogle.com/marketing-strategies/app-and-mobile/shopee-deep-link-case-study) | unknown (cũ) | 2026-11-17 | thấp |
| [47] | Bộ Công Thương cảnh báo app hoàn tiền kiểu đa cấp (nguồn độc lập thứ hai) | [VOV](https://vov.vn/cong-nghe/canh-bao-ve-ung-dung-hoan-tien-kieu-da-cap-tu-co-quan-chuc-nang-1087855.vov) | unknown | 2026-11-17 | trung bình |
| [48] | NĐ 117/2025: sàn có chức năng thanh toán khấu trừ thuế thay người bán | [Nhân Dân](https://nhandan.vn/quan-ly-thue-voi-kinh-doanh-online-khong-that-thu-khong-thu-chong-thu-post888124.html) | 2025-06 | 2026-11-17 | cao |
| [49] | Ngưỡng 1 tỷ theo NĐ 141/2026 (nguồn độc lập thứ hai) | [Techcombank](https://techcombank.com/thong-tin/blog/affiliate) | 2026 | 2026-11-17 | thấp-trung bình |
| [50] | Link vt.tiktok.com phải mở bằng trình duyệt mới lấy được link gốc | [Metric.vn](https://hotro.metric.vn/ho-tro/cau-hoi-thuong-gap/tinh-nang/lay-link-shop-link-san-pham-de-phan-tich) | unknown | 2026-11-17 | trung bình |
| [51] | Shopee PPP: hoa hồng tính trên Giá Trị Mua Thuần Hoàn Tất; loại người mua không chân thật | [Shopee VN (PPP)](https://shopee.vn/affiliate/chuong-trinh-ppp/) | unknown | 2026-11-17 | trung bình (chỉ có trích đoạn) |
| [52] | Điều khoản Shopee 2023: không trả hoa hồng cho giao dịch không hợp lệ, được bù trừ hoặc thu hồi | [Shopee VN (affiliate blog)](https://affiliate-blog.shopee.vn/dieu-kien-hop-tac-chuong-trinh-tiep-thi-lien-ket-cua-shopee-viet-nam-update-18-08-2023/) | 2023-08 | 2026-11-17 | trung bình (đã cũ) |
| [53] | Phải dùng link do hệ thống affiliate Shopee sinh ra, link thường không được tính | [Shopee VN blog](https://shopee.vn/blog/?p=188301) | unknown | 2026-11-17 | trung bình |
| [54] | Header mã hóa x-sap-sec/af-ac-enc-dat của Shopee | [Apify (makework36)](https://apify.com/makework36/shopee-scraper-api) | 2026 | 2026-11-17 | trung bình (chỉ có trích đoạn) |
| [55] | Scraper Shopee cần đăng nhập; IP datacenter bị chặn | [Apify (dtrungtin)](https://apify.com/dtrungtin/shopee-scraper-login-required) | unknown | 2026-11-17 | trung bình |
| [56] | Link tracking AccessTrade nhận sub1–sub4 | [AccessTrade VN](https://developers.accesstrade.vn/api-accesstrade-tai-lieu-tich-hop/create-tracking-link) | unknown | 2026-11-17 | trung bình |
| [57] | TikTok Shop affiliate VN mặc định dành cho creator | [Brands Vietnam](https://www.brandsvietnam.com/congdong/topic/346606-quyen-loi-va-chinh-sach-tiep-thi-lien-ket-tiktok) | unknown | 2026-11-17 | thấp |
| [58] | Graph API v27.0 ra ngày 04/11/2026 | [Meta for Developers](https://developers.facebook.com/docs/graph-api/changelog) | 2026-11 | 2026-11-17 | cao |
| [59] | Pages API: quyền đăng bài, bài link/ảnh, đặt lịch 10 phút–30 ngày | [Meta for Developers](https://developers.facebook.com/docs/pages-api/posts) | 2026-11 | 2026-11-17 | cao |
| [60] | Standard Access cho người có vai trò trong app, không cần App Review | [Meta for Developers](https://developers.facebook.com/docs/graph-api/overview/access-levels) | unknown | 2026-11-17 | trung bình |
| [61] | Instagram Content Publishing: tài khoản Business/Creator, JPEG, carousel 20, 50–100 bài/24h | [Meta for Developers](https://developers.facebook.com/docs/instagram-platform/content-publishing) | unknown | 2026-11-17 | trung bình-cao |
| [62] | Link trong caption Instagram không bấm được | [Kliken Help](https://help.kliken.com/en/articles/16415091-why-aren-t-the-links-in-my-instagram-posts-clickable) | unknown | 2026-11-17 | trung bình |
| [63] | TikTok Direct Post, hỗ trợ bài ảnh, domain ảnh phải được xác minh | [TikTok for Developers](https://developers.tiktok.com/doc/content-posting-api-get-started) | 2026-08 | 2026-11-17 | cao |
| [64] | TikTok: app chưa audit chỉ đăng riêng tư; bắt buộc xem trước và xác nhận; cấm chèn thương hiệu/watermark (và có thể cả link, chữ quảng bá) | [TikTok for Developers](https://developers.tiktok.com/doc/content-sharing-guidelines) | 2026-08 | 2026-11-17 | cao (audit, xác nhận); trung bình (link, chữ quảng bá) |
| [65] | TikTok: khoảng 15 bài/creator/ngày, 6 request/phút, cờ nhãn quảng bá và is_aigc | [TikTok for Developers](https://developers.tiktok.com/doc/content-posting-api-reference-direct-post) | 2026-10 | 2026-11-17 | cao |
| [66] | Link bio TikTok cần 1.000 follower hoặc tài khoản doanh nghiệp; link caption không bấm được | [RocketLink](https://rocketlink.io/blog/tiktok-link-in-bio-requirements) | unknown | 2026-11-17 | trung bình |
| [67] | Nhắc tên Shopee/Lazada trên TikTok có thể bị giảm hiển thị | [Sapo blog](https://www.sapo.vn/blog/nhung-tu-bi-cam-tren-tiktok) | unknown | 2026-11-17 | thấp |
| [68] | Meta cấm đăng tự động tần suất rất cao, cấm link gây hiểu lầm | [Meta Transparency Center](https://transparency.meta.com/policies/community-standards/spam/) | 2024-06 | 2026-11-17 | cao |
| [69] | Meta giảm phân phối nội dung không nguyên bản | [Facebook Creators](https://creators.facebook.com/blog/combating-unoriginal-content) | 2025-07 | 2026-11-17 | trung bình |
| [70] | TikTok cấm công cụ tự động lách hệ thống; nội dung không nguyên bản không lên trang Dành cho bạn | [TikTok Community Guidelines](https://www.tiktok.com/community-guidelines/en/integrity-authenticity) | 2026-08 | 2026-11-17 | cao |
| [71] | Luật Quảng cáo sửa đổi 75/2025: gắn nhãn quảng cáo trên mạng xã hội, Điều 15a về người có ảnh hưởng | [LuatVietnam](https://luatvietnam.vn/linh-vuc-khac/diem-moi-cua-luat-quang-cao-sua-doi-2025-883-102813-article.html) | 2025-07 | 2026-11-17 | trung bình |
| [72] | NĐ 342/2025: quy định riêng cho sản phẩm đặc biệt, cảnh báo bắt buộc với thực phẩm bảo vệ sức khỏe | [Tạp chí Luật sư VN](https://lsvn.vn/quang-cao-san-pham-dac-biet-nhung-rui-ro-phap-ly-doanh-nghiep-de-bo-qua-a181926.html) | 2026-11 | 2026-11-17 | trung bình-cao |
| [73] | Xác nhận nội dung quảng cáo thực phẩm bảo vệ sức khỏe chuyển về UBND tỉnh từ 01/07/2026 | [Tạp chí Luật sư VN](https://lsvn.vn/chu-tich-ubnd-cap-tinh-duoc-quyen-cap-phep-quang-cao-thuc-pham-bao-ve-suc-khoe-a174137.html) | 2026-07 | 2026-11-17 | cao |
| [74] | Luật Trí tuệ nhân tạo 134/2025: bên dùng AI cho mục đích thương mại phải thông báo nội dung AI | [Thư Viện Pháp Luật](https://thuvienphapluat.vn/phap-luat/khong-gan-nhan-video-hinh-anh-ai-co-bi-xu-ly-hinh-su-khong-869794-283655.html) | 2026 | 2026-11-17 | trung bình |
| [75] | NĐ 142/2026 Điều 18: cách thông báo và gắn nhãn nội dung AI, nhãn có thể đặt trong caption | [Tạp chí Luật sư VN](https://lsvn.vn/thong-bao-va-gan-nhan-nhan-biet-noi-dung-do-ai-tao-ra-the-nao-a172678.html) | 2026-05 | 2026-11-17 | trung bình-cao |
| [76] | Shopee và Meta mở công cụ affiliate trên Instagram tại VN (07/2026) | [Vietstock](https://en.vietstock.vn/2026/07/shopee-meta-expand-affiliate-partnership-to-instagram-in-viet-nam-974-637068.htm) | 2026-07 | 2026-11-17 | trung bình |
| [77] | Ảnh sản phẩm có thể được bảo hộ bản quyền, đăng công khai không đồng nghĩa được dùng lại | [Blog luật](https://xn--luts-tib7365b.net/bai-viet/lay-hinh-anh-san-pham-cua-shop-khac-dang-shopee-co-vi-pham-ban-quyen) | unknown | 2026-11-17 | thấp-trung bình |
| [78] | TikTok Shop gắn link sản phẩm trực tiếp vào video, không cần link ngoài | [CellphoneS Sforum](https://cellphones.com.vn/sforum/cach-lien-ket-shopee-voi-tiktok) | unknown | 2026-11-17 | thấp |
| [79] | AccessTrade TikTok Shop product search v2: sắp xếp BEST_SELLERS, units_sold có điều kiện | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/tiktok-product-search-v2.md) | unknown | 2026-11-18 | cao |
| [80] | AccessTrade TikTok Shop create link v2 với sub1–sub4 | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/tich-hop-api-publisher-at-cho-chien-dich-tiktok-shop/version-2-updated-version/create-link-v2.md) | unknown | 2026-11-18 | cao |
| [81] | Mục lục tài liệu AccessTrade VN: không có postback, flash sale, Shopee | [AccessTrade VN](https://developers.accesstrade.vn/llms.txt) | unknown | 2026-11-18 | cao |
| [82] | Hoa hồng gốc Lazada 60k/30k (chiến dịch 13/03/2025) | [Lazada VN blog](https://www.lazada.vn/blog/sale-giua-thang-03-tai-lazada/) | 2025-03 | 2026-11-18 | trung bình (đã cũ) |
| [83] | Chính sách hoa hồng gốc Lazada 2024: trần 100k với đối tác chiến lược | [Lazada VN blog](https://www.lazada.vn/blog/cap-nhat-hoa-hong-goc-lazada-affiliates/) | 2024-07 | 2026-11-18 | cao (lịch sử) |
| [84] | Shopee trần 30.000đ/đơn (ghi "cập nhật 2026") | [Ecomobi](https://ecomobi.com/vi/cach-lam-shopee-affiliate/) | 2026? | 2026-11-18 | thấp-trung bình |
| [85] | Lazada chặn bằng chuyển hướng 302 x5sec (2026) | [Apify (subimpact)](https://apify.com/subimpact/lazada-scraper) | 2026-10 | 2026-11-18 | thấp |
| [86] | Hướng dẫn cộng đồng TikTok: nội dung không nguyên bản không lên For You; chỉ đăng nội dung có quyền | [TikTok](https://www.tiktok.com/community-guidelines/en/integrity-authenticity) | 2026-08 | 2026-11-18 | cao |
| [87] | TikTok Shop (Mỹ): xử lý creator, 6 vi phạm trong 90 ngày → đóng băng hoa hồng | [PPC Land](https://ppc.land/tiktok-shop-creator-enforcement-bans-frozen-pay-and-a-90-day-violation/) | 2026-06 | 2026-11-18 | trung bình |
| [88] | Ảnh là tác phẩm được bảo hộ; sử dụng hợp lý rất hẹp | [LuatVietnam](https://luatvietnam.vn/doanh-nghiep/su-dung-hop-ly-tac-pham-hay-xam-pham-quyen-tac-gia-561-94817-article.html) | unknown | 2026-11-18 | trung bình |
| [89] | Luật 122/2025 Điều 25: bên cung cấp dịch vụ phải xác thực định danh điện tử affiliate trước khi cấp link | [hethongphapluat](https://hethongphapluat.com/luat-thuong-mai-dien-tu-2025/dieu-25) | 2025-12 | 2026-11-18 | cao (văn bản luật) |
| [90] | Bộ Công Thương phổ biến Luật 122 và NĐ 248/2026; minh bạch vai trò, link, mã giới thiệu | [Tạp chí Công Thương](https://tapchicongthuong.vn/bo-cong-thuong-pho-bien-luat-thuong-mai-dien-tu-va-nghi-dinh-so-248-2026-nd-cp-531199.htm) | 2026-07 | 2026-11-18 | cao |
| [91] | Cục trưởng Cục TMĐT: định danh affiliate là bắt buộc | [VOV](https://vov.vn/kinh-te/kol-koc-bi-siet-trach-nhiem-khong-dinh-danh-khong-duoc-ban-hang-post1315827.vov) | 2026-07 | 2026-11-18 | trung bình |
| [92] | NĐ 248/2026: định danh điện tử người bán và người livestream từ 2027-01-01 | [Tilleke & Gibbins](https://www.tilleke.com/insights/vietnam-issues-new-requirements-for-e-commerce-platforms/2/) | 2026-07 | 2026-11-18 | cao |
| [93] | NĐ 356/2025: danh mục dữ liệu nhạy cảm (mục tài chính, không nêu tên số tài khoản) | [Cổng PBGDPL Cần Thơ](https://pbgdpl.cantho.gov.vn/quy-dinh-ve-danh-muc-du-lieu-ca-nhan-co-ban-va-danh-muc-du-lieu-ca-nhan-nhay-cam) | 2026-03 | 2026-11-18 | cao |
| [94] | Luật 91/2025 và NĐ 356/2025: đồng ý cụ thể, thông báo vi phạm 72 giờ, mất miễn trừ khi xử lý dữ liệu nhạy cảm | [Tạp chí Luật sư VN](https://lsvn.vn/mot-so-thay-doi-can-luu-y-trong-xu-ly-du-lieu-ca-nhan-tu-01-01-2026-a167892.html) | 2026-01 | 2026-11-18 | trung bình |
| [95] | NĐ 356/2025: DPIA Mẫu 10 gửi A05, điều kiện DPO, chuyển dữ liệu xuyên biên giới | [Luật Việt An](https://luatvietan.vn/diem-moi-cua-nghi-dinh-356-2025-so-voi-nghi-dinh-13-2023-ve-huong-dan-bao-ve-du-lieu-ca-nhan.html) | 2026-01 | 2026-11-18 | trung bình |
| [96] | NĐ 356 xếp "thông tin tài khoản" vào nhóm nhạy cảm (tóm tắt) | [Tạp chí Ngân hàng](https://tapchinganhang.gov.vn/bao-ve-quyen-loi-khach-hang-trong-ngan-hang-so-goc-nhin-tu-phap-luat-bao-ve-du-lieu-ca-nhan-17259.html) | 2026 | 2026-11-18 | thấp-trung bình |
| [97] | Định nghĩa tiền điện tử theo NĐ 52/2024: phát hành từ khoản tiền trả trước | [VietnamFinance](https://vietnamfinance.vn/hoan-thien-khung-phap-ly-tien-dien-tu-loai-tru-cac-phuong-tien-thanh-toan-khong-hop-phap-d111157.html) | 2024-05 | 2026-11-18 | cao (định nghĩa) |
| [98] | Hướng dẫn khấu trừ 10% với khoản chi từ 5 triệu/lần (NĐ 253/2026) | [Thuế – Hải quan (Tạp chí Kinh tế Tài chính)](https://thuehaiquan.tapchikinhtetaichinh.vn/huong-dan-khau-tru-10-thue-tncn-voi-khoan-chi-tu-5-trieu-dong-lan-168499.html) | 2026-10 | 2026-11-18 | cao |
| [99] | Shopee productOfferV2: lượt bán, rating, % giảm, sortType, giới hạn 500 kết quả | [Apify (viralanalyzer)](https://apify.com/viralanalyzer/shopee-affiliate-products) | 2026-06 | 2026-11-18 | trung bình |
| [100] | AccessTrade /v1/datafeeds (Lazada): giá, % giảm, ngành; không có lượt bán, thương hiệu, GTIN | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-datafeeds.md) | unknown | 2026-11-18 | cao |
| [101] | AccessTrade /v1/top_products: khoảng 50 sản phẩm bán chạy, không rõ căn cứ xếp hạng | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/top-cac-san-pham-ban-chay-nhat.md) | unknown | 2026-11-18 | cao |
| [102] | AccessTrade product_detail: có trường brand, không có GTIN hay model | [AccessTrade VN](https://developers.accesstrade.vn/api-publisher-vietnamese/lay-thong-tin-chi-tiet-san-pham.md) | unknown | 2026-11-18 | cao |
| [103] | Ghép sản phẩm bằng LLM: GPT-4o 81,6 F1 zero-shot, 87,1 khi fine-tune trên WDC Products | [Steiner, Peeters, Bizer (arXiv)](https://arxiv.org/html/2409.08185v2) | 2025-05 | 2026-11-18 | cao |
| [104] | Benchmark WDC Products: mô hình tốt nhất đạt 0,64–0,89 F1 | [Peeters, Der, Bizer (arXiv)](https://arxiv.org/pdf/2301.09521.pdf) | 2023-01 | 2026-11-18 | trung bình-cao |
| [105] | Cốc Cốc: trích xuất thuộc tính trên khoảng 2 triệu listing (MinHash/LSH), không công bố độ chính xác | [Cốc Cốc engineering blog](https://careers.coccoc.com/blogs/attribution-extraction-of-e-commerce-product-listing-part-1) | 2022-11 | 2026-11-18 | cao (mô tả phương pháp) |

## Bản đồ lỗi thời (staleness)

*Tính lại ngày 2026-11-18 bằng `recon_kit staleness`, từ ledger claim (lấy trạng thái cuối cùng theo từng ref và class).* Ngưỡng theo pack technical: API, tracking, đối soát và tín hiệu dữ liệu 6 tháng; chống bot 3 tháng; điều khoản, pháp lý và chính sách nội dung 12 tháng; hoa hồng và thuế 6 tháng; đa cấp, phương pháp và độ chính xác ghép sản phẩm 24 tháng.

| Claim | Class | Ngày nguồn | Kiểm tra lại | Trạng thái |
|---|---|---|---|---|
| [39] Decree 40/2018 Art.3(1) MLM = network of many levels/branches earning from own and others' | mlm | 2018-03 | 2020-03-01 | **lỗi thời** |
| [38] MOIT/MPS warnings on cashback apps (80-100% rebate as points, paid upgrades, downline) sti | mlm | 2020-08 | 2022-08-01 | **lỗi thời** |
| [16] Lazada affiliate GTC v2023-04-24 still live, no newer version found: cl.50 only Lazada-app | program-terms | 2023-04 | 2024-04-01 | **lỗi thời** |
| [16] Lazada cl.43(6): affiliate must not use/copy/publish/redistribute/modify any third party's | copyright | 2023-04 | 2024-04-01 | **lỗi thời** |
| [82] NEW: Lazada cl.43(6) affiliate must not use/copy/publish/redistribute/modify any third par | copyright | 2023-04 | 2024-04-01 | **lỗi thời** |
| [1] Shopee generateShortLink accepts up to 5 subIds returned in conversionReport utmContent; v | tracking | 2024-11 | 2025-05-01 | **lỗi thời** |
| [37] Decree 52/2024 e-money = VND value issued against customer prepayment; no amendment found; | payments | 2024-05 | 2025-05-01 | **lỗi thời** |
| [17] Lazada VN base commission 60k (strategic >300 orders/mo) / 30k VND per product, 'up to 6%' | commission-rate | 2025-03 | 2025-09-01 | **lỗi thời** |
| [82] Lazada VN official blog (campaign 13/03/2025): base commission 60,000 VND/product for stra | commission-rate | 2025-03 | 2025-09-01 | **lỗi thời** |
| [18] Shopee VN cap 30,000 VND/order now in two third-party sources (GHN 2025-10, Ecomobi 'updat | commission-rate | 2026-01 | 2026-07-01 | **lỗi thời** |
| [62] Instagram caption links not clickable: still third-party only | link-policy | 2026-01 | 2026-07-01 | **lỗi thời** |
| [67] TikTok penalizes Shopee/Lazada mentions: still unverified | link-policy | 2026-01 | 2026-07-01 | **lỗi thời** |
| [1] Shopee Affiliate Open API GraphQL shape (productOfferV2, generateShortLink max 5 subIds, c | api-capability | 2026-06 | 2026-12-01 | sắp đến hạn |
| [21] MoMo Hoàn tiền mua sắm live (Shopee up to 30%, Lazada up to 35.64%, TikTok Shop, TGDĐ, Bea | competitor | 2026-06 | 2026-12-01 | sắp đến hạn |
| [24] Shopee VN affiliate terms still unreadable (HTTP 503 on all fetches); cashback clause and  | program-terms | 2025-12 | 2026-12-01 | sắp đến hạn |
| [71] Advertising Law 75/2025 Art.15a 'người chuyển tải sản phẩm quảng cáo' must announce ads be | disclosure | 2025-12 | 2026-12-01 | sắp đến hạn |
| [99] Shopee productOfferV2 exposes cumulative sales, rating, discount, categoryIds, sortType 2= | data-signal | 2026-06 | 2026-12-01 | sắp đến hạn |
| [10] Lazada x5sec 302 blocking reported by 2026 Apify vendors (one contradicts); low confidence | anti-bot | 2026-10 | 2027-01-01 | còn mới |
| [94] PDP Law 91/2025 + Decree 356/2025 in force 2026-01-01; small-firm/startup 5-year option an | data-protection | 2026-01 | 2027-01-01 | còn mới |
| [4] Unauthenticated Shopee web search/product-detail API returns 403 error 90309999 (direct pr | anti-bot | 2026-11 | 2027-02-01 | còn mới |
| [64] TikTok unaudited Content Posting API clients can only post SELF_ONLY to private accounts,  | access-requirement | 2026-08 | 2027-02-01 | còn mới |
| [44] Decree 253/2026/NĐ-CP (not 252): 10% PIT withholding for payments >=5m VND per payment to  | tax | 2026-08 | 2027-02-01 | còn mới |
| [40] Decree 356/2025 sensitive list (gov portal text) names bank login/password, card info, acc | data-protection | 2026-03 | 2027-03-01 | còn mới |
| [43] Individual/household business annual revenue <=1bn VND exempt from VAT and PIT (Decree 141 | tax | 2026-09 | 2027-03-01 | còn mới |
| [42] Affiliate income 5% PIT (OL 7403) not rechecked this run | tax | 2026-10 | 2027-04-01 | còn mới |
| [98] No guidance whether consumer cashback is taxable 'tiền chi khác' or a discount; if income, | tax | 2026-10 | 2027-04-01 | còn mới |
| [3] Unofficial tiki.vn/api/v2/products returns product+price JSON without auth at low volume ( | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [5] Shopee flash-sale listing readable without login via unofficial endpoint/SSR layer (direct | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [12] CHANGED: AccessTrade VN v2 /v2/tiktokshop_product_feeds (title_keywords, sort BEST_SELLERS | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [14] AccessTrade VN docs index has no flash-sale endpoint (vouchers/deals/promotions/datafeeds/ | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [25] AccessTrade VN /v1/transactions: since/until + update_time_start/end incremental, status 0 | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [29] AccessTrade VN reconciliation: policy page 2-4 months vs FAQ 2-3 months, both undated; pla | settlement | 2026-11 | 2027-05-01 | còn mới |
| [46] No 2025-2026 evidence on attribution via custom scheme or in-app browsers; still route via | deeplink | 2026-11 | 2027-05-01 | còn mới |
| [59] Facebook Pages API publishes link/photo posts and schedules (10 min-30 days) to Pages the  | api-capability | 2026-11 | 2027-05-01 | còn mới |
| [60] Posting to developer's own Page/IG under Standard Access needs no App Review or Business V | access-requirement | 2026-11 | 2027-05-01 | còn mới |
| [61] Instagram Content Publishing needs Business/Creator account, JPEG only, carousel up to 20; | rate-limit | 2026-11 | 2027-05-01 | còn mới |
| [75] AI Law 134/2025 (eff. 2026-03-01) + Decree 142/2026 Art.18 (eff. 2026-05-01): commercial d | ai-labelling | 2026-05 | 2027-05-01 | còn mới |
| [79] TikTok Shop via AccessTrade v2: units_sold (withheld without data-sharing permission), BES | data-signal | 2026-11 | 2027-05-01 | còn mới |
| [100] AccessTrade /v1/datafeeds (Lazada): price, discount, cate, update_time only; no sales/rat | data-signal | 2026-11 | 2027-05-01 | còn mới |
| [103] LLM entity matching on WDC Products (80% corner cases): GPT-4o 81.6 F1 zero-shot, 87.1 fi | matching-accuracy | 2025-05 | 2027-05-01 | còn mới |
| [41] Superlative claims (nhất/rẻ nhất) require legal proof shown in the ad (Advertising Law Art | advertising | 2026-06 | 2027-06-01 | còn mới |
| [87] TikTok Shop US creator enforcement: unoriginal content violation, 6 same violations in 90  | content-policy | 2026-06 | 2027-06-01 | còn mới |
| [32] Law 122/2025 + Decree 248/2026 (issued 2026-06-30) in force 2026-07-01; Art.25 binds affil | regulatory | 2026-07 | 2027-07-01 | còn mới |
| [76] Shopee and Meta expanded affiliate tools to Instagram in VN (Reels/Feed commission) in Jul | program-terms | 2026-07 | 2027-07-01 | còn mới |
| [89] NEW: Art.3(13) service provider = creates links/referral codes linked to e-commerce platfo | regulatory | 2026-07 | 2027-07-01 | còn mới |
| [11] Lazada VN Sponsored Services T&C prohibit automated scraping without explicit Lazada permi | tos | 2026-08 | 2027-08-01 | còn mới |
| [64] TikTok requires manual privacy selection, preview and explicit consent per post; apps must | content-policy | 2026-08 | 2027-08-01 | còn mới |
| [69] Meta (2025-07): repeated reposting of others' content -> loss of monetization + reduced di | content-policy | 2026-08 | 2027-08-01 | còn mới |
| [86] TikTok Community Guidelines (eff. 2026-09-24): unoriginal or reused material without anyth | content-policy | 2026-08 | 2027-08-01 | còn mới |
| [34] Cashback site classification unresolved; inference: affiliate (Art.3(14)) vis-a-vis networ | regulatory | 2026-11 | 2027-11-01 | còn mới |
| [72] Decree 342/2025 (eff. 2026-02-15) special products (cosmetics, health supplements, medical | advertising | 2026-11 | 2027-11-01 | còn mới |
| [88] VN commentary: product photos are protected works (IP Law Art.14) without registration; pu | copyright | 2026-11 | 2027-11-01 | còn mới |

**12/52 claim đang lỗi thời.** Nguyên nhân chủ yếu là tài liệu chính thức của sàn và mạng affiliate không ghi ngày (được tính là `unknown`) hoặc nằm sau trang đăng nhập. Ngày kiểm tra lại sớm nhất là **2020-03-01**. Phần lớn claim lỗi thời chỉ kiểm tra lại được khi đã có tài khoản affiliate (Shopee, AccessTrade) để đọc tài liệu và dashboard.
