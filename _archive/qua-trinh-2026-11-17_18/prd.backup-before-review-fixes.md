---
title: Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
status: draft
created: 2026-11-17
updated: 2026-11-18
---

# PRD: Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
*Tên làm việc — cần xác nhận.*

## 0. Mục đích tài liệu

Tài liệu này dành cho chủ dự án, những người sẽ vận hành CMS, và các bước tiếp theo trong chuỗi BMad: thiết kế UX (`bmad-ux`), kiến trúc (`bmad-architecture`), chia epic và story (`bmad-create-epics-and-stories`). PRD mô tả **năng lực** hệ thống cần có. PRD không chọn công nghệ: ngăn xếp công nghệ, cơ chế deeplink và tuyến dữ liệu theo từng sàn nằm trong [addendum.md](addendum.md).

Mọi thuật ngữ nghiệp vụ được định nghĩa một lần ở §3 Thuật ngữ, và cả tài liệu dùng đúng những từ đó. Tính năng được nhóm ở §5. Yêu cầu chức năng (FR) đánh số toàn cục để các tài liệu sau tham chiếu ổn định. Chỗ nào được suy luận mà chưa có xác nhận thì gắn tag `[ASSUMPTION]` và gom lại ở §14.

Đầu vào:
- [plan.md](../../../../plan.md): kế hoạch sản phẩm gốc.
- [research.md](../../research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md): nghiên cứu khả thi kỹ thuật và pháp lý, ngày 2026-11-17, làm mới ngày 2026-11-18.
- [research domain](../../research/domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18/research.md): khung mở rộng ra mọi Lĩnh vực, ngày 2026-11-18. Tham chiếu tới tài liệu này ghi dạng `[D-n]`.

Các số tham chiếu nguồn dạng `[n]` trong tài liệu này trỏ tới phụ lục nguồn của research.md.

## 1. Tầm nhìn

Người mua sắm online ở Việt Nam đang chia thời gian giữa bốn sàn: Shopee, TikTok Shop, Lazada và Tiki. Họ thấy sản phẩm ở một nơi nhưng không biết sàn khác có rẻ hơn không. Họ bỏ lỡ flash sale. Và họ không nhận lại được gì từ khoản hoa hồng affiliate mà người giới thiệu sản phẩm vẫn được trả. Nền tảng này gộp ba giá trị vào một chỗ:
- **Dán link nhận hoàn tiền:** biết ngay mua qua link này sẽ được hoàn bao nhiêu.
- **Săn deal "Deal chồng Deal":** giá flash sale trừ thêm tiền hoàn.
- **So sánh giá đa sàn:** tìm nơi bán có Giá sau hoàn thấp nhất.

Trụ cột thứ tư, **Social Publisher**, kéo traffic từ mạng xã hội về. Biên tập viên được hệ thống gợi ý Sản phẩm xu hướng trong ngành mình phụ trách, viết review với AI hỗ trợ, rồi đăng lên Fan Page và Instagram sau khi được duyệt.

Nền tảng **không gắn cứng vào lĩnh vực nào**. Lĩnh vực là dữ liệu khai báo trong CMS, không phải code; TMĐT chỉ là Lĩnh vực được khai báo đầu tiên. Khi một ngành bất kỳ có chương trình affiliate, đội vận hành làm bốn việc trong CMS:
1. Khai báo Lĩnh vực bằng một Hồ sơ Lĩnh vực: thuộc tính Sản phẩm, tham số giá, Hành động chuyển đổi, vòng đời đơn, ràng buộc pháp lý.
2. Khai báo Nhà bán.
3. Khai báo Chương trình (Nhà bán đi qua kênh affiliate nào, điều khoản ra sao) và trỏ nó tới một Bộ kết nối.
4. Chạy checklist mở và kiểm thử attribution, rồi bật.

Nếu Nhà bán đi qua một Mạng affiliate đã có Bộ kết nối, hoặc dùng cơ chế chuẩn mà Bộ kết nối chung đọc được (link mẫu, postback, file đối soát, datafeed), toàn bộ việc này không cần phát hành phiên bản mới. Chỉ khi Nhà bán có hệ thống riêng chưa có Bộ kết nối mới phải viết thêm một Bộ kết nối theo giao diện chuẩn, và luồng lõi vẫn không đổi (§5.16, NFR-11). Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.

Doanh thu đến từ hoa hồng affiliate mà Chủ hệ thống nhận được qua các tài khoản affiliate của mình. Một phần hoa hồng, xác định theo Chính sách có hiệu lực, được ghi vào Sổ hoàn tiền của Thành viên. Chủ hệ thống chuyển khoản trực tiếp số tiền đó tới Tài khoản nhận tiền của Thành viên. Nền tảng **không phải ví điện tử**: Thành viên không nạp tiền, không chuyển tiền cho nhau, không thanh toán qua nền tảng.

Ngay từ đầu, đây là một hệ thống vận hành bởi nhiều người. Có CMS đa vai trò cho nội dung, deal, bài mạng xã hội, đối soát và chi trả. Có Dịch vụ chính sách riêng để thay đổi tỉ lệ hoàn tiền và thưởng giới thiệu theo từng kỳ mà không phải sửa code. Mọi thao tác chạm tới tiền hoặc nội dung công khai đều cần người duyệt và được ghi vào Nhật ký kiểm toán.

## 2. Người dùng mục tiêu

### 2.1 Jobs To Be Done

- **Người mua có sẵn sản phẩm cần mua:**
  - Trước khi bấm "Mua", tôi muốn biết mua qua đâu thì tốn ít tiền nhất, đã tính tiền hoàn.
  - Tôi muốn có nhiều tiền hoàn nhất mà không phải đổi thói quen mua trên app sàn.
- **Người săn deal:**
  - Mỗi ngày tôi muốn lướt nhanh một trang các deal thật sự rẻ, có cộng tiền hoàn, ở các ngành tôi quan tâm, trước khi hết giờ flash sale.
- **Người cẩn trọng:**
  - Tôi muốn biết giá hiện tại có thật sự tốt không, hay shop vừa nâng giá rồi mới giảm.
  - Tôi muốn được báo khi giá chạm mức tôi chờ.
- **Người giới thiệu:**
  - Tôi muốn được thưởng khi rủ bạn bè dùng nền tảng, theo luật rõ ràng tôi đọc được.
- **Đội vận hành (Chủ hệ thống và các vai trò CMS):**
  - Chúng tôi muốn nhiều người cùng vận hành nội dung, deal, bài mạng xã hội, đối soát và chi trả mà không giẫm chân nhau.
  - Chúng tôi muốn mọi đồng tiền đi ra đều có người xác minh, người phê duyệt và vết kiểm toán.
  - Chúng tôi muốn đổi chính sách hoàn tiền và giới thiệu theo từng kỳ mà không cần lập trình viên.

### 2.2 Không phải người dùng (bản phát hành đầu)

- Người bán hoặc shop trên sàn muốn đăng sản phẩm lên nền tảng. Nền tảng không có cổng cho người bán.
- Người muốn dùng nền tảng như ví hoặc kênh thanh toán: nạp tiền, chuyển tiền cho người khác, thanh toán đơn.
- Affiliate/KOL bên ngoài muốn tạo link affiliate **dưới tài khoản của chính họ**. Mọi link đều mang mã tracking của Chủ hệ thống.
- Người mua ngoài Việt Nam, hoặc mua ở Nhà bán chưa được cấu hình trên nền tảng.

### 2.3 Hành trình người dùng chính

*Các hành trình dưới đây do em soạn từ plan.md theo Fast path `[ASSUMPTION: cần anh kể lại một phiên thật để xác nhận]`.*

- **UJ-1. Lan dán link Shopee và biết ngay được hoàn bao nhiêu.**
  - **Bối cảnh:** Lan là nhân viên văn phòng. Lan đang xem một nồi chiên không dầu 1.290.000đ trên app Shopee.
  - **Trạng thái ban đầu:** Lan đã đăng nhập nền tảng trên điện thoại (PWA đã thêm ra màn hình chính).
  - **Diễn biến:**
    - Lan bấm "Chia sẻ → Sao chép liên kết" trên Shopee. Link nhận được là `shp.ee/...`.
    - Lan mở nền tảng và dán link vào ô chuyển đổi.
    - Thẻ tóm tắt hiện ra: giá 1.290.000đ, **Hoàn tiền dự kiến 18.000đ**, Giá sau hoàn 1.272.000đ, kèm dòng "Lazada đang có sản phẩm tương đương, Giá sau hoàn 1.245.000đ".
  - **Cao trào:** Lan bấm nút mua. App Lazada mở thẳng tới sản phẩm, Lan đặt hàng.
  - **Kết thúc:**
    - Vài giờ sau, Lan nhận thông báo: "Đơn đã được ghi nhận, Hoàn tiền dự kiến 16.000đ, trạng thái Chờ duyệt, thường mất 1–4 tháng".
    - Khoản này xuất hiện trong Sổ hoàn tiền.
  - **Ngoại lệ:** Lan dán link khi chưa đăng nhập. Hệ thống vẫn hiện Hoàn tiền dự kiến, nhưng nút mua chuyển thành "Đăng nhập để nhận 18.000đ hoàn tiền".

- **UJ-2. Minh lướt Deal chồng Deal lúc 12h trưa.**
  - **Bối cảnh:** Minh là sinh viên, mỗi ngày dành 5 phút giờ nghỉ trưa để lướt deal.
  - **Diễn biến:**
    - Minh mở trang Deal và lọc ngành "Công nghệ".
    - Mỗi thẻ deal có huy hiệu sàn, mức giảm (ví dụ -52%), đồng hồ đếm ngược 01:12:40, và thanh "Đã bán 85% – Sắp cháy hàng".
    - Mỗi thẻ hiện hai giá: Giá flash sale và Giá sau hoàn.
  - **Cao trào:** Minh bấm vào một tai nghe, app TikTok Shop mở đúng sản phẩm, Minh đặt hàng.
  - **Ngoại lệ:** deal hết giờ hoặc hết hàng trong lúc Minh đang xem. Thẻ chuyển xám, ghi "Đã kết thúc lúc 12:04", không cho bấm mua.

- **UJ-3. Tuấn so sánh giá một mẫu điện thoại và đặt cảnh báo giá.**
  - **Bối cảnh:** Tuấn định mua "Galaxy A56 8/256" nhưng chưa vội.
  - **Diễn biến:**
    - Tuấn gõ tên mẫu máy. Bảng kết quả từ bốn sàn được sắp theo Giá sau hoàn, mỗi dòng có cả Giá bán và Giá sau hoàn.
    - Dòng đầu bảng có nhãn "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32".
    - Tuấn mở biểu đồ Lịch sử giá 90 ngày, thấy giá hiện tại cao hơn đáy cũ 400.000đ.
    - Tuấn đặt Cảnh báo giá ở mức 7.500.000đ, nhận qua Telegram.
  - **Kết thúc:** 9 ngày sau, bot Telegram nhắn rằng giá đã chạm ngưỡng, kèm link mua có hoàn tiền.

- **UJ-4. Hoa giới thiệu bạn bè theo chính sách tháng 12.**
  - **Bối cảnh:** Hoa đã là Thành viên lâu năm.
  - **Diễn biến:**
    - Hoa mở trang "Giới thiệu bạn bè" và đọc Chính sách giới thiệu đang có hiệu lực: "Từ 01/12 đến 31/12: nhận 5% hoa hồng affiliate từ mọi đơn của bạn bè trong 90 ngày kể từ khi bạn bè đăng ký".
    - Hoa gửi Mã giới thiệu qua Zalo.
    - Hai người bạn của Hoa đăng ký và mua hàng.
  - **Cao trào:** khi đơn của bạn bè chuyển sang Đã duyệt, Sổ hoàn tiền của Hoa có thêm các dòng "Thưởng giới thiệu", ghi rõ đơn nguồn và phiên bản chính sách áp dụng.

- **UJ-5. Ngọc viết bài review, Khoa duyệt và đăng lên Fan Page.**
  - **Bối cảnh:** Ngọc là Biên tập viên, phụ trách ngành Gia dụng.
  - **Diễn biến:**
    - Ngọc đăng nhập CMS. Trang đầu hiện ngay 20 Sản phẩm xu hướng của ngành Gia dụng.
    - Ngọc chọn một máy hút bụi Shopee có lý do gợi ý "lượng bán +240% trong 7 ngày · Hoa hồng ước tính 25.000đ/đơn · có video của shop", rồi bấm "Tạo bài".
    - Hệ thống tự điền tên, giá, Giá sau hoàn, ảnh gốc và video của shop.
    - Ngọc viết bài review rồi dùng "AI làm mượt" để có bản caption cho Facebook.
    - "AI kiểm tra rủi ro" cảnh báo cụm "rẻ nhất thị trường" chưa có tài liệu chứng minh. Ngọc sửa câu đó và gửi duyệt.
    - Khoa (Admin vận hành) xem trước bài đúng như sẽ hiển thị trên Facebook, kèm Nhãn bắt buộc, rồi duyệt và lên lịch 20:00.
  - **Kết thúc:** bài được đăng đúng giờ. Báo cáo cho thấy click, đơn và hoa hồng của riêng bài này.

- **UJ-6. Hà xác minh và Phong phê duyệt một Yêu cầu chi trả.**
  - **Bối cảnh:** Lan có 215.000đ Số dư khả dụng và bấm "Yêu cầu chi trả".
  - **Diễn biến:**
    - Hà (Kế toán/Đối soát) mở hàng đợi chi trả và đối chiếu các Đơn ghi nhận cấu thành số dư. Không có cờ gian lận, Hà bấm "Xác minh".
    - Phong (Chủ hệ thống) xem lô yêu cầu đã xác minh và phê duyệt.
    - Hà chuyển khoản từ tài khoản ngân hàng của Chủ hệ thống, nhập mã giao dịch và đánh dấu "Đã chuyển".
  - **Kết thúc:** Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi "Đã chi 215.000đ".
  - **Ngoại lệ:** ngân hàng báo sai số tài khoản. Hà chuyển yêu cầu sang "Chuyển thất bại", số tiền quay về Số dư khả dụng, và Lan được yêu cầu cập nhật Tài khoản nhận tiền.

- **UJ-7. Quân lập Chính sách hoàn tiền cho đợt 12.12.**
  - **Bối cảnh:** Quân giữ vai trò Quản lý chính sách.
  - **Diễn biến:**
    - Quân tạo một phiên bản Chính sách hoàn tiền mới: Tỉ lệ chia 80% cho ngành Thời trang trên Shopee, Kỳ hiệu lực từ 00:00 12/12 đến 23:59 12/12.
    - Quân chạy mô phỏng trên 3 đơn mẫu, xem tác động lên phần giữ lại của Chủ hệ thống, rồi gửi duyệt.
    - Phong phê duyệt.
  - **Kết thúc:**
    - Đúng 00:00 ngày 12/12, Hoàn tiền dự kiến trên mọi thẻ sản phẩm thời trang Shopee đổi theo tỉ lệ mới.
    - 00:00 ngày 13/12, hệ thống tự quay về phiên bản trước.
    - Đơn đặt trong ngày 12/12 giữ Tỉ lệ chia 80% dù được duyệt nhiều tuần sau.

- **UJ-8. Bảo đặt khách sạn Đà Lạt và một khóa tiếng Anh qua nền tảng.**
  - **Bối cảnh:** Bảo đã là Thành viên, chuẩn bị đi Đà Lạt 2 đêm cuối tuần.
  - **Diễn biến:**
    - Bảo chọn Lĩnh vực Du lịch, nhập điểm đến, ngày nhận và trả phòng, số khách.
    - Bảng so sánh hiện cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.
    - Bảo bấm mua ở Nhà bán có Giá sau hoàn thấp hơn và đặt phòng.
    - Tối đó Bảo mở Cửa hàng hoàn tiền của một nền tảng e-learning, thấy "Hoàn 40.000đ mỗi khóa học", bấm đi tới và đăng ký khóa tiếng Anh.
  - **Kết thúc:** Sổ hoàn tiền có hai Bút toán chờ duyệt: một cho đặt phòng (ghi rõ chỉ duyệt sau ngày trả phòng), một cho khóa học.
  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán bị hủy kèm lý do.

## 3. Thuật ngữ

*Mọi phần sau dùng đúng các thuật ngữ này. Không dùng từ đồng nghĩa.*

**Nhà bán và link**
- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng, tham số giá và vòng đời đơn. Lĩnh vực được **khai báo** trong CMS bằng Hồ sơ Lĩnh vực (FR-84). Không có Lĩnh vực nào viết cứng trong code. Ví dụ: TMĐT, Du lịch, Giáo dục, Phần mềm, và mọi ngành khai báo sau này. Một Lĩnh vực có nhiều Ngành hàng.
- **Hồ sơ Lĩnh vực** — bộ khai báo của một Lĩnh vực: lược đồ thuộc tính Sản phẩm, tham số tìm kiếm và giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị và Chính sách hoàn tiền mặc định (FR-84).
- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc và quyết định Chặn / Cho phép kèm kiểm tra / Cho phép.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một hoặc nhiều Lĩnh vực và có một hoặc nhiều Chương trình. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).
- **Chương trình** — một Nhà bán đi qua một kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình. Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85).
- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép*, *Cấm* hoặc *Chưa rõ*, kèm bằng chứng. Chỉ *Cho phép* mới bật hoàn tiền.
- **Bộ kết nối** — phần tích hợp với hệ thống của một kênh affiliate hoặc Nhà bán, theo giao diện chuẩn (FR-86). Có ba loại: Bộ kết nối Mạng affiliate (dùng chung cho mọi Nhà bán trên mạng đó), Bộ kết nối riêng của Nhà bán, và Bộ kết nối chung (chỉ cấu hình, không cần code).
- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều shop bán trên đó. Lúc ra mắt có bốn Sàn TMĐT: Shopee, TikTok Shop, Lazada, Tiki.
- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, postback… Năng lực được xác định ở cấp Chương trình, từ thao tác Bộ kết nối hỗ trợ và điều khoản cho phép. Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).
- **Cửa hàng hoàn tiền** — trang riêng của mỗi Nhà bán, ghi mức hoàn tiền, điều kiện và thời gian duyệt, kèm nút đi tới Nhà bán qua Link hoàn tiền (FR-82).
- **Sản phẩm** — một mặt hàng hoặc dịch vụ cụ thể mà Nhà bán bán: món hàng TMĐT, phòng khách sạn, tour, vé, khóa học… Sản phẩm được định danh bằng Nhà bán và mã của Nhà bán, kèm mã shop nếu Nhà bán là Sàn TMĐT.
- **Ngành hàng** — nhóm phân loại Sản phẩm trong một Lĩnh vực, do CMS quản lý. Ví dụ: Công nghệ, Thời trang, Gia dụng (TMĐT); Khách sạn, Vé máy bay, Tour (Du lịch); Ngoại ngữ, Lập trình (Giáo dục). Ngành hàng có ánh xạ tới danh mục riêng của từng Nhà bán.
- **Link gốc** — URL Sản phẩm do người dùng dán vào, dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`). Link gốc cũng có thể là trang chủ hoặc một trang bất kỳ của Nhà bán.
- **Link hoàn tiền** — link affiliate do hệ thống sinh qua tài khoản affiliate của Chủ hệ thống. Link gắn Sub_id và mở được app Nhà bán nếu thiết bị đã cài app.
- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền để quy một đơn hàng về đúng Thành viên hoặc Bài đăng. Sub_id không chứa dữ liệu cá nhân.
- **Lượt chuyển đổi** — một lần hệ thống sinh Link hoàn tiền. Mỗi Lượt chuyển đổi lưu: ai, Sản phẩm nào, lúc nào, kênh nào.
- **Mạng affiliate** — bên trung gian cung cấp API sản phẩm, sinh link và báo cáo đơn cho một hoặc nhiều Nhà bán, thường ở nhiều Lĩnh vực. Ví dụ: AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads. Shopee Affiliate Open API và chương trình riêng của Nhà bán (ví dụ Agoda) được coi là kênh affiliate trực tiếp.
- **Nguồn dữ liệu** — một kênh cấu hình được để lấy thông tin Sản phẩm, giá, Deal hoặc Voucher cho một Nhà bán. Mỗi Nguồn dữ liệu có trạng thái sức khỏe riêng.

**Hoa hồng và hoàn tiền**
- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.
- **Hành động chuyển đổi** — hành động được Nhà bán trả Hoa hồng: đơn hàng, đặt chỗ hoàn tất, đăng ký khóa học, mở tài khoản…
- **Mô hình hoa hồng** — cách một Chương trình tính Hoa hồng, gồm một hoặc nhiều quy tắc. Mỗi quy tắc là một mẫu chọn từ Thư viện mẫu hoa hồng kèm tham số. Quy tắc có thể khác nhau theo Ngành hàng, Hành động chuyển đổi hoặc loại khách.
- **Thư viện mẫu hoa hồng** — tập mẫu tính Hoa hồng mà hệ thống hỗ trợ: % cố định, % theo ngành, theo bậc sản lượng, chỉ khách mới, chỉ kỳ thuê bao đầu, số tiền cố định mỗi hành động, tạm giữ rồi duyệt, duyệt sau ngày dùng dịch vụ… (FR-87).
- **Trần hoa hồng** — mức Hoa hồng tối đa mỗi đơn mà Nhà bán áp dụng.
- **Giá trị thuần** — giá trị đơn mà Nhà bán dùng để tính Hoa hồng: sau voucher, không gồm phí ship.
- **Tỉ lệ chia** — phần trăm Hoa hồng ghi cho Thành viên. Tỉ lệ chia do Chính sách hoàn tiền quy định.
- **Hoàn tiền dự kiến** — số tiền hệ thống ước tính Thành viên sẽ nhận nếu mua qua Link hoàn tiền. Đây là ước tính, chưa phải cam kết.
- **Giá sau hoàn** — giá bán hiện tại trừ Hoàn tiền dự kiến.
- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên hoặc Bài đăng qua Sub_id.
- **Trạng thái đơn** — vòng đời của Đơn ghi nhận: *Chờ duyệt → Đã duyệt / Đã hủy*. Sau Đã duyệt, đơn có thể chuyển sang *Bị thu hồi*.
- **Mẫu vòng đời đơn** — phần của Hồ sơ Lĩnh vực cho biết Đơn ghi nhận dùng những mốc ngày nào (ngày đặt, ngày bắt đầu dùng dịch vụ, ngày kết thúc dùng dịch vụ, ngày duyệt, ngày kênh trả tiền) và Thời gian duyệt dự kiến tính từ mốc nào. Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng.

**Sổ hoàn tiền và chi trả**
- **Sổ hoàn tiền** — sổ ghi nhận các Bút toán của một Thành viên. Sổ hoàn tiền **không phải ví điện tử**: không nạp tiền, không chuyển giữa Thành viên, không thanh toán.
- **Bút toán** — một dòng trong Sổ hoàn tiền. Có các loại: Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh, Chi trả. Mỗi Bút toán tham chiếu nguồn của nó (Đơn ghi nhận, Chính sách, Yêu cầu chi trả).
- **Số dư chờ duyệt** — tổng các Bút toán mà nguồn chưa đạt Điều kiện khả dụng.
- **Số dư khả dụng** — tổng các Bút toán đã đạt Điều kiện khả dụng, trừ đi các khoản đã chi hoặc đang chờ chi.
- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Mốc này cấu hình được cho từng kênh affiliate, ví dụ "Nhà bán đã duyệt" hoặc "Chủ hệ thống đã nhận tiền".
- **Tài khoản nhận tiền** — thông tin ngân hàng Thành viên khai báo: tên ngân hàng, số tài khoản, tên chủ tài khoản. Đây là dữ liệu cá nhân nhạy cảm.
- **Yêu cầu chi trả** — yêu cầu của Thành viên rút toàn bộ hoặc một phần Số dư khả dụng về Tài khoản nhận tiền.
- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh, gom lại để phê duyệt và chuyển khoản cùng lúc.

**Chính sách và giới thiệu**
- **Chính sách** — bộ quy tắc có phiên bản, có Kỳ hiệu lực, quyết định tiền ghi cho Thành viên. Có hai loại: **Chính sách hoàn tiền** và **Chính sách giới thiệu**.
- **Kỳ hiệu lực** — khoảng thời gian `[bắt đầu, kết thúc)` mà một phiên bản Chính sách được áp dụng.
- **Dịch vụ chính sách** — năng lực của hệ thống để soạn, mô phỏng, duyệt, lên lịch và áp dụng Chính sách.
- **Người giới thiệu** — Thành viên có Mã giới thiệu được người khác dùng khi đăng ký.
- **Người được giới thiệu** — Thành viên đăng ký bằng Mã giới thiệu của người khác.
- **Quan hệ giới thiệu** — liên kết một cấp giữa Người giới thiệu và Người được giới thiệu. Quan hệ có thời hạn theo Chính sách giới thiệu.
- **Thưởng giới thiệu** — Bút toán ghi cho Người giới thiệu theo Chính sách giới thiệu.

**Deal và giá**
- **Deal** — Sản phẩm đang giảm giá (flash sale, deal sốc, bán chạy) kèm thời gian kết thúc nếu có. Deal được thu thập từ Nguồn dữ liệu hoặc do CMS nhập.
- **Deal chồng Deal** — cách hiển thị Deal với Giá sau hoàn = Giá flash sale − Hoàn tiền dự kiến.
- **Nhóm sản phẩm tương đương** — tập các Sản phẩm trên các Nhà bán khác nhau mà hệ thống đánh giá là cùng một mặt hàng. Mỗi nhóm có độ tin cậy.
- **Lịch sử giá** — chuỗi các mốc giá của một Sản phẩm theo thời gian.
- **Cảnh báo giá** — ngưỡng giá do Thành viên đặt cho một Sản phẩm, kèm kênh nhận thông báo.
- **Voucher** — mã giảm giá hoặc freeship của Nhà bán, có điều kiện và thời hạn.

**Nội dung và vận hành**
- **Bài đăng** — bài review sản phẩm soạn trong CMS để đăng lên một Kênh MXH. Bài đăng đi qua luồng duyệt.
- **Ngành phụ trách** — Ngành hàng (có thể giới hạn theo Nhà bán) được giao cho một Biên tập viên để soạn Bài đăng.
- **Điểm xu hướng** — điểm hệ thống tính cho một Sản phẩm trong Ngành hàng của nó, từ tín hiệu bán hàng của Nhà bán và hiệu quả trên nền tảng.
- **Sản phẩm xu hướng** — Sản phẩm có Điểm xu hướng cao trong một Ngành hàng, được gợi ý cho Biên tập viên.
- **Thời gian nghỉ đăng lại** — số ngày sau một Bài đăng mà cùng Sản phẩm không được tự gợi ý lại cho cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79).
- **Kênh MXH** — một Fan Page Facebook, tài khoản Instagram Business hoặc tài khoản TikTok đã kết nối với CMS.
- **Nhãn bắt buộc** — nhãn hệ thống tự gắn vào Bài đăng, không xóa được: nhãn quảng cáo và tiếp thị liên kết, và nhãn AI khi có AI tham gia viết.
- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền hoặc chi trả có vấn đề.
- **Yêu cầu gỡ** — yêu cầu gỡ một Sản phẩm, Deal, link hoặc Bài đăng, đến từ cơ quan chức năng, Nhà bán hoặc chủ quyền.
- **Vai trò** — tập Quyền gán cho một Tài khoản quản trị.
- **Quyền** — một hành động cụ thể trong CMS.
- **Tài khoản quản trị** — tài khoản đăng nhập CMS. Tài khoản quản trị tách riêng khỏi tài khoản Thành viên.
- **Nhật ký kiểm toán** — bản ghi bất biến của mọi thao tác nhạy cảm: ai làm, lúc nào, trước và sau thế nào.

## 4. Tác nhân & vai trò

Hệ thống có ba nhóm tác nhân:
- **Người dùng cuối** dùng web và PWA.
- **Tài khoản quản trị** làm việc trong CMS, mỗi tài khoản giữ một hoặc nhiều Vai trò.
- **Hệ thống bên ngoài**, gồm hệ thống cung cấp dữ liệu, sinh link, báo cáo đơn, nhận thông báo và nhận bài đăng.

### 4.1 Người dùng cuối

| Tác nhân | Mô tả | Làm được | Không làm được |
|---|---|---|---|
| **Khách** | Người truy cập chưa đăng nhập | Dán Link gốc và xem Hoàn tiền dự kiến; xem Deal, kết quả So sánh giá, Lịch sử giá, Voucher; đọc trang tĩnh | Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền `[ASSUMPTION: link Khách bấm mang mã của Chủ hệ thống, không có Sub_id Thành viên, nên Khách không được hoàn tiền]` |
| **Thành viên** | Người đã đăng ký và xác thực, đã khai Tài khoản nhận tiền | Mọi quyền của Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền và Đơn ghi nhận; tạo Yêu cầu chi trả; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền cho Thành viên khác |
| **Người giới thiệu** | Thành viên có ít nhất một Người được giới thiệu. Đây là trạng thái của Thành viên, không phải loại tài khoản riêng | Xem danh sách Người được giới thiệu (ẩn danh một phần), Thưởng giới thiệu, và Chính sách giới thiệu đang áp dụng | Xem đơn chi tiết hoặc dữ liệu cá nhân của Người được giới thiệu |
| **Khán giả MXH** | Người xem Bài đăng trên Facebook, Instagram hoặc TikTok mà không vào web | Bấm link trong Bài đăng (đi thẳng sang Nhà bán, hoặc về trang Sản phẩm trên web) | — (không có tài khoản) |

### 4.2 Vai trò CMS

CMS hỗ trợ nhiều Tài khoản quản trị làm việc cùng lúc. Một người có thể giữ nhiều Vai trò. Super Admin có thể tạo Vai trò tùy chỉnh từ danh mục Quyền (FR-61). Dưới đây là các Vai trò mặc định.

| Vai trò | Trách nhiệm chính | Ghi chú |
|---|---|---|
| **Chủ hệ thống (Owner)** | Sở hữu các tài khoản affiliate và tài khoản ngân hàng chi trả. Phê duyệt Lô chi trả, phê duyệt Chính sách, xem toàn bộ báo cáo tài chính | Luôn có ít nhất một Tài khoản quản trị giữ Vai trò này. Không thể tự xóa Vai trò này của chính mình |
| **Super Admin** | Cấu hình hệ thống, quản lý Tài khoản quản trị và Vai trò, quản lý tích hợp và khóa API, Kênh MXH | `[ASSUMPTION: Super Admin không có quyền phê duyệt chi trả, để tách quyền cấu hình khỏi quyền chi tiền]` |
| **Admin vận hành** | Duyệt Bài đăng; quản lý Nhà bán, Lĩnh vực, Ngành hàng; quản lý Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh; gỡ bài; xử lý Yêu cầu gỡ; khóa hoặc mở Thành viên khi có cờ gian lận | Plan cũng giao cho vai trò này "duyệt rút tiền". PRD chuyển quyền đó sang luồng Kế toán xác minh → Chủ hệ thống phê duyệt (FR-29) `[ASSUMPTION]` |
| **Biên tập viên** | Xem Sản phẩm xu hướng của Ngành phụ trách; soạn và sửa Bài đăng; đề xuất Deal và Sản phẩm nổi bật; soạn nội dung trang tĩnh | Không tự đăng và không tự duyệt bài của mình. Có thể là cộng tác viên bên ngoài với phạm vi giới hạn (xem §13 Q14) |
| **Kế toán / Đối soát** | Xem đối soát Đơn ghi nhận theo Sub_id; xác minh Yêu cầu chi trả; thực hiện chuyển khoản và ghi mã giao dịch; đề xuất Bút toán Điều chỉnh; xuất báo cáo tài chính và thuế | Không phê duyệt Lô chi trả do chính mình xác minh |
| **Quản lý chính sách** `[ASSUMPTION: vai trò mới, không có trong plan]` | Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền và Chính sách giới thiệu | Chính sách chỉ có hiệu lực sau khi Chủ hệ thống phê duyệt |
| **Chăm sóc khách hàng (CSKH)** `[ASSUMPTION: vai trò mới]` | Tra cứu Thành viên (Tài khoản nhận tiền bị che), xử lý Khiếu nại, đề xuất ghi nhận đơn thủ công, trả lời Thành viên | Không sửa Sổ hoàn tiền trực tiếp; mọi đề xuất đi qua Kế toán |
| **Kiểm soát rủi ro** `[ASSUMPTION: vai trò mới]` | Xem cảnh báo gian lận, gắn hoặc gỡ cờ, đề xuất khóa Thành viên, cấu hình quy tắc phát hiện | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ |
| **Người xem báo cáo** | Chỉ xem dashboard và báo cáo, đã ẩn dữ liệu cá nhân | Dành cho cố vấn hoặc nhà đầu tư |

**Ma trận Quyền mặc định** (✔ = có quyền; ◐ = có quyền với điều kiện ghi trong ô; trống = không có quyền):

| Quyền | Owner | Super Admin | Admin VH | Biên tập | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC |
|---|---|---|---|---|---|---|---|---|---|
| Quản lý Tài khoản quản trị & Vai trò | ✔ | ✔ | | | | | | | |
| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng | ✔ | ✔ | ✔ | | | | | | |
| Quản lý tích hợp, khóa API, Nguồn dữ liệu | | ✔ | | | | | | | |
| Kết nối Kênh MXH | ✔ | ✔ | | | | | | | |
| Phân công Ngành phụ trách; chỉnh trọng số Điểm xu hướng | ✔ | | ✔ | | | | | | |
| Xem Sản phẩm xu hướng | ✔ | | ✔ | ◐ Ngành phụ trách | | | | | |
| Soạn Bài đăng | | | ✔ | ◐ Ngành phụ trách | | | | | |
| Duyệt / đăng / gỡ Bài đăng | ✔ | | ✔ (không duyệt bài mình viết) | | | | | | |
| Quản lý Deal, Voucher, banner, trang tĩnh | | | ✔ | ◐ đề xuất | | | | | |
| Xử lý Yêu cầu gỡ | ✔ | | ✔ | | | | | | |
| Soạn Chính sách | ✔ | | | | | ✔ | | | |
| Phê duyệt Chính sách | ✔ | | | | | | | | |
| Xem Đơn ghi nhận & đối soát | ✔ | | | | ✔ | | ◐ theo Thành viên | ✔ | |
| Xác minh Yêu cầu chi trả | | | | | ✔ | | | | |
| Phê duyệt Lô chi trả | ✔ | | | | | | | | |
| Ghi nhận đã chuyển khoản | ✔ | | | | ✔ | | | | |
| Đề xuất Bút toán Điều chỉnh / ghi nhận thủ công | | | | | ✔ | | ✔ | ✔ | |
| Duyệt Bút toán Điều chỉnh | ✔ | | | | ◐ dưới ngưỡng, không phải người đề xuất | | | | |
| Xem Tài khoản nhận tiền đầy đủ | ✔ | | | | ◐ khi xử lý chi trả | | | | |
| Xử lý Khiếu nại | | | | | ✔ | | ✔ | | |
| Gắn cờ / khóa Thành viên | ✔ | | ✔ | | | | | ✔ | |
| Xem dashboard & báo cáo | ✔ | ✔ | ✔ | ◐ bài của mình | ✔ | ✔ | | ✔ | ✔ |
| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |

**Nguyên tắc tách quyền (áp dụng cho cả Vai trò tùy chỉnh):**
- Người xác minh một Yêu cầu chi trả không được phê duyệt Lô chi trả chứa yêu cầu đó.
- Người soạn một Bài đăng không được duyệt chính Bài đăng đó.
- Người đề xuất một Bút toán Điều chỉnh không được duyệt chính đề xuất đó.
- Người soạn một phiên bản Chính sách không được phê duyệt chính phiên bản đó, trừ khi người đó là Owner duy nhất và hệ thống đang bật "chế độ đội nhỏ". Mỗi lần tự duyệt trong chế độ này được ghi rõ vào Nhật ký kiểm toán `[ASSUMPTION]`.

### 4.3 Hệ thống bên ngoài

| Hệ thống | Loại | Trao đổi với nền tảng | Ràng buộc đã biết (nguồn research) |
|---|---|---|---|
| **Shopee Affiliate Open API** | Kênh affiliate trực tiếp | Tìm Sản phẩm theo từ khóa hoặc ID (tên, ảnh, giá, % giảm, lượng bán, tỉ lệ Hoa hồng); sinh short link có tối đa 5 Sub_id; báo cáo chuyển đổi và báo cáo đã duyệt | Cấp theo tài khoản, có thể bị đóng băng hoặc blacklist; không có webhook nên phải polling; không có dữ liệu flash sale; cookie 7 ngày [1][24][28][30] |
| **AccessTrade VN** | Mạng affiliate | Datafeed Lazada (không tìm theo từ khóa); feed TikTok Shop (có tìm theo từ khóa); sinh link sub1–sub4; API giao dịch (chờ/duyệt/hủy); postback; thông tin chiến dịch và coupon | 10 request/phút; đối soát 2–4 tháng; chỉ trả khoản đã duyệt, tối thiểu 200.000đ, trả ngày 18 và 25 [12][13][25][29] |
| **Ecomobi** | Mạng affiliate (dự phòng cho TikTok Shop) | Sinh link TikTok Shop không cần tài khoản creator; báo cáo đơn | Hoa hồng 5–20%; cấm cookie dropping và spam [20] |
| **Involve Asia** | Mạng affiliate (dự phòng) | Postback có aff_sub1–5 | Chưa đánh giá độ phủ Nhà bán VN [27] |
| **Kênh dữ liệu Tiki** | Nguồn dữ liệu | Sản phẩm, giá, Deal | Chưa xác nhận kênh affiliate cho Tiki; chỉ có API không chính thức (§13 Q5) [3] |
| **Nhà bán ngoài TMĐT** (du lịch, giáo dục…) và chương trình affiliate riêng của họ | Nhà bán / kênh affiliate | Link affiliate, dữ liệu Sản phẩm và giá (nếu có), báo cáo chuyển đổi, Voucher | Research chưa khảo sát. Điều khoản cashback, thời gian duyệt và dữ liệu khác nhau theo từng Nhà bán (§13 Q18) |
| **Nguồn Deal bổ sung** | Nguồn dữ liệu | Danh sách flash sale, deal sốc, bán chạy | Không Sàn TMĐT nào có API flash sale chính thức. Mọi nguồn đều best-effort, có thể gãy bất cứ lúc nào [5][9][14] |
| **App và web của các Nhà bán** | Đích điều hướng | Nhận người dùng từ Link hoàn tiền; mở app nếu đã cài | Attribution chỉ được giữ khi đi qua link do hệ thống affiliate sinh [46][53] |
| **Ngân hàng của Chủ hệ thống** | Thanh toán (thao tác tay) | Kế toán chuyển khoản ngoài hệ thống. Nền tảng cung cấp thông tin chuyển khoản, file lô và mã QR; nhận lại mã giao dịch do Kế toán nhập | `[ASSUMPTION: bản đầu không tích hợp API ngân hàng]` |
| **Google** | Định danh | Đăng nhập bằng Google | — |
| **Nhà cung cấp SMS/OTP** | Định danh | Gửi OTP xác thực số điện thoại và xác nhận đổi Tài khoản nhận tiền | `[ASSUMPTION]` |
| **Nhà cung cấp email** | Thông báo | Email xác thực, thông báo đơn và chi trả | `[ASSUMPTION]` |
| **Zalo (OA / ZNS)** | Thông báo | Cảnh báo giá, thông báo đơn và chi trả | Thông báo chủ động có thể phải dùng tin mẫu trả phí `[ASSUMPTION]` |
| **Telegram Bot** | Thông báo | Cảnh báo giá, thông báo đơn | — |
| **Web Push (trình duyệt)** | Thông báo | Cảnh báo giá, thông báo đơn | iOS chỉ nhận khi PWA đã được thêm ra màn hình chính |
| **Meta Graph API (Facebook Page)** | Kênh MXH | Đăng và lên lịch Bài đăng lên Fan Page; đọc tương tác | Chỉ đăng lên Fan Page, không dùng trang cá nhân; cấm đăng tự động tần suất cao [16][59][60] |
| **Instagram Content Publishing** | Kênh MXH | Đăng ảnh, carousel, Reels, Story | Khoảng 50 bài/24h; link trong caption không bấm được [61][62] |
| **TikTok** | Kênh MXH (đăng tay) | Tải gói Bài đăng đã duyệt về để đăng tay | Mỗi bài cần người xác nhận; chưa đăng qua API ở bản đầu [64][65] |
| **Nhà cung cấp LLM** | Dịch vụ AI | AI làm mượt, AI kiểm tra rủi ro, gợi ý bản nháp | Không gửi dữ liệu cá nhân Thành viên sang nhà cung cấp LLM |

## 5. Tính năng

### 5.1 Tài khoản Thành viên & Tài khoản nhận tiền

**Mô tả:**
- Thành viên đăng ký bằng số điện thoại, email hoặc Google.
- Ngay khi tạo tài khoản, Thành viên phải khai Tài khoản nhận tiền: ngân hàng, số tài khoản, tên chủ tài khoản. Chủ hệ thống sẽ chuyển khoản tới đúng tài khoản này.
- Đổi Tài khoản nhận tiền là thao tác nhạy cảm: phải xác thực lại và có thời gian chờ để chống chiếm đoạt tài khoản.

Phục vụ UJ-1, UJ-6.

**Yêu cầu chức năng:**

#### FR-1: Đăng ký và đăng nhập

Khách đăng ký và đăng nhập bằng số điện thoại (có OTP), email (có xác thực) hoặc Google.

**Hệ quả (kiểm thử được):**
- Một số điện thoại hoặc một email chỉ gắn với một Thành viên.
- Đăng nhập Google không có số điện thoại thì phải bổ sung và xác thực số điện thoại trước khi khai Tài khoản nhận tiền `[ASSUMPTION]`.
- Thành viên phải đồng ý Điều khoản sử dụng và Chính sách xử lý dữ liệu cá nhân trước khi tài khoản được tạo. Hệ thống lưu phiên bản điều khoản và thời điểm đồng ý.
- Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn [94].
- Đăng ký không yêu cầu định danh điện tử (eKYC). Đây là quyết định của anh ngày 2026-11-18, xem §7 về Luật 122/2025 Điều 25.

#### FR-2: Khai Tài khoản nhận tiền khi đăng ký

Thành viên phải khai Tài khoản nhận tiền ở bước cuối của đăng ký: chọn ngân hàng từ danh sách, nhập số tài khoản và tên chủ tài khoản.

**Hệ quả (kiểm thử được):**
- Chưa khai đủ ba trường thì không hoàn tất được đăng ký.
- Tên chủ tài khoản được chuẩn hóa: chữ in hoa, không dấu.
- Sau khi lưu, mọi màn hình hiển thị số tài khoản ở dạng che (ví dụ `•••• 6789`).
- Tên chủ tài khoản phải khớp với họ tên Thành viên đã khai. Nếu không khớp, hệ thống cảnh báo, và Yêu cầu chi trả đầu tiên tự chuyển sang Kế toán xác minh thủ công `[ASSUMPTION]`.
- Thành viên tự chịu trách nhiệm về tính đúng của Tài khoản nhận tiền. Màn hình khai báo ghi rõ điều này, và Thành viên phải xác nhận trước khi lưu.
- Chuyển khoản thất bại thì đi theo nhánh *Chuyển thất bại* của FR-29: số tiền trả về Số dư khả dụng. Nếu chuyển khoản đã thành công tới đúng tài khoản Thành viên khai, nền tảng không chi lại, kể cả khi Thành viên khai nhầm.

#### FR-3: Đổi Tài khoản nhận tiền

Thành viên đổi Tài khoản nhận tiền sau khi xác thực lại bằng OTP.

**Hệ quả (kiểm thử được):**
- Sau khi đổi, hệ thống không tạo được Yêu cầu chi trả tới tài khoản mới trong 48 giờ `[ASSUMPTION]`.
- Hệ thống gửi thông báo tới mọi kênh đã xác thực của Thành viên.
- Lịch sử thay đổi được lưu vào Nhật ký kiểm toán. Bản ghi chỉ chứa dữ liệu đã che.

#### FR-4: Hồ sơ và quyền dữ liệu

Thành viên xem và sửa hồ sơ, tải dữ liệu cá nhân của mình, và yêu cầu xóa tài khoản.

**Hệ quả (kiểm thử được):**
- Không xóa được tài khoản khi còn Số dư khả dụng, Số dư chờ duyệt hoặc Yêu cầu chi trả đang mở. Hệ thống phải giải thích lý do.
- Khi xóa, dữ liệu cá nhân được ẩn danh. Bút toán được giữ lại cho mục đích kế toán và thuế.

### 5.2 Chuyển đổi link nhận hoàn tiền (Trụ cột 1)

**Mô tả:**
- Người dùng dán Link gốc của bất kỳ Nhà bán nào đang bật.
- Hệ thống giải mã link rút gọn, nhận diện Nhà bán và Sản phẩm, rồi lấy tên, ảnh, giá, shop và rating từ Nguồn dữ liệu.
- Nếu link không trỏ tới một Sản phẩm cụ thể, hoặc Nhà bán không cung cấp thông tin Sản phẩm, hệ thống hiện Cửa hàng hoàn tiền của Nhà bán đó.
- Hệ thống tính Hoàn tiền dự kiến theo tỉ lệ Hoa hồng của Sản phẩm hoặc ngành, Trần hoa hồng của Nhà bán, và Tỉ lệ chia của Chính sách hoàn tiền đang có hiệu lực.
- Thẻ tóm tắt hiện: Giá bán → Hoàn tiền dự kiến → Giá sau hoàn.
- Nút mua dẫn tới Link hoàn tiền và mở app Nhà bán nếu có.
- Nếu Sản phẩm có Nhóm sản phẩm tương đương trên Nhà bán khác với Giá sau hoàn thấp hơn, hệ thống gợi ý thêm.

Phục vụ UJ-1.

**Yêu cầu chức năng:**

#### FR-5: Nhận diện Link gốc

Khách hoặc Thành viên dán Link gốc của bất kỳ Nhà bán nào đang bật. Hệ thống nhận diện Nhà bán theo mẫu link cấu hình cho từng Nhà bán (FR-80), và trả về mã Sản phẩm nếu link trỏ tới một Sản phẩm cụ thể.

**Hệ quả (kiểm thử được):**
- Nhận diện đúng các dạng `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` và URL sản phẩm đầy đủ của từng Nhà bán.
- Link của Nhà bán đang bật nhưng không phải trang Sản phẩm thì dẫn tới Cửa hàng hoàn tiền của Nhà bán đó (FR-82).
- Link của Nhà bán chưa cấu hình, hoặc link hết hạn, thì hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link. Tên miền chưa cấu hình được ghi lại để Admin vận hành xem xét bổ sung Nhà bán.
- Hệ thống tự bỏ các tham số tracking của bên thứ ba có sẵn trong Link gốc.

#### FR-6: Hiển thị thông tin Sản phẩm

Hệ thống hiển thị tên, ảnh gốc, giá hiện tại (và giá gốc nếu đang giảm), tên shop, rating của Sản phẩm, kèm thời điểm lấy dữ liệu.

**Hệ quả (kiểm thử được):**
- Ảnh hiển thị là ảnh gốc từ Nguồn dữ liệu, không bị chỉnh sửa.
- Nếu Nguồn dữ liệu không trả được giá, thẻ vẫn hiện được, ghi "Chưa lấy được giá", và không hiện Giá sau hoàn.

#### FR-7: Tính Hoàn tiền dự kiến

Hệ thống tính Hoàn tiền dự kiến theo công thức: `min(Hoa hồng ước tính, Trần hoa hồng) × Tỉ lệ chia`. Hoa hồng ước tính được tính từ quy tắc hoa hồng của Chương trình sẽ dùng cho Lượt chuyển đổi (FR-85, FR-87). Ví dụ: với mẫu %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mẫu số tiền cố định, đó là số tiền cho mỗi Hành động chuyển đổi. Trong đó:
- Tỉ lệ Hoa hồng áp dụng lấy theo thứ tự ưu tiên: tỉ lệ riêng của Sản phẩm, rồi tỉ lệ ngành, rồi tỉ lệ mặc định của Nhà bán.
- Tỉ lệ chia lấy từ Chính sách hoàn tiền đang có hiệu lực cho (Nhà bán, ngành) tại thời điểm tính.

**Hệ quả (kiểm thử được):**
- Kết quả làm tròn xuống tới 100đ `[ASSUMPTION]`.
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến (FR-85).
- Với mẫu theo bậc, Hoàn tiền dự kiến dùng bậc thấp nhất để không hứa quá `[ASSUMPTION]`. Với Chương trình trả bằng ngoại tệ, Hoàn tiền dự kiến quy đổi sang VND theo tỉ giá cấu hình.
- Hiển thị ở dạng "Hoàn tiền dự kiến", có chú thích:
  - Tiền hoàn tính theo điều kiện của Nhà bán (với Sàn TMĐT: trên Giá trị thuần sau voucher, không gồm phí ship).
  - Mỗi đơn bị giới hạn bởi Trần hoa hồng.
  - Đơn hủy hoặc trả hàng thì mất tiền hoàn.
  - Thời gian chờ dự kiến theo cấu hình của Nhà bán (với Sàn TMĐT thường là 1–4 tháng).
- Khi Trần hoa hồng đang giới hạn mức hoàn, thẻ ghi "Đã đạt mức hoàn tối đa mỗi đơn".
- Với cùng đầu vào và cùng phiên bản Chính sách, kết quả luôn giống nhau.
- Thay đổi tỉ lệ Hoa hồng hoặc Chính sách thì áp dụng cho các lần tính sau, không sửa các Lượt chuyển đổi đã có.

#### FR-8: Sinh Link hoàn tiền

Thành viên bấm nút mua thì nhận một Link hoàn tiền gắn Sub_id của mình, sinh qua kênh affiliate của Nhà bán đó.

**Hệ quả (kiểm thử được):**
- Sub_id không chứa số điện thoại, email hay họ tên. Từ Sub_id, hệ thống truy ngược được về Thành viên và Lượt chuyển đổi.
- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, Chương trình, kênh (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách.
- Khi kênh affiliate của Nhà bán đang lỗi, hệ thống không tạo link thiếu tracking. Hệ thống báo "Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]".
- Khách bấm nút mua thì nhận lời mời đăng nhập. Nếu Khách bỏ qua, link đi tới Nhà bán với mã của Chủ hệ thống và không có Sub_id Thành viên `[ASSUMPTION]`.

#### FR-9: Mở thẳng app Nhà bán

Trên điện thoại đã cài app Nhà bán, bấm Link hoàn tiền thì mở thẳng trang Sản phẩm trong app mà vẫn giữ attribution. Nếu chưa cài app, link mở trang web của Nhà bán.

**Hệ quả (kiểm thử được):**
- Bộ kiểm thử attribution phải đạt trước khi phát hành. Bộ này gồm đơn thử thật trên Safari iOS, Chrome Android, trình duyệt trong Zalo và trình duyệt trong Facebook, cho từng Nhà bán. Đạt khi Sub_id xuất hiện trong báo cáo đơn của kênh affiliate.
- Không dùng trang trung gian tự chuyển hướng hoặc pop-up.

**Ghi chú:** research không tìm thấy bằng chứng rằng custom scheme (`shopee://`) giữ được attribution [46][53]. Cơ chế cụ thể ghi trong addendum.

#### FR-10: Gợi ý Nhà bán khác rẻ hơn (Upsell Checker)

Khi Sản phẩm thuộc một Nhóm sản phẩm tương đương có độ tin cậy từ ngưỡng cấu hình trở lên, hệ thống hiện các Nhà bán khác có Giá sau hoàn thấp hơn, kèm chênh lệch.

**Hệ quả (kiểm thử được):**
- Dưới ngưỡng độ tin cậy thì không hiện gợi ý.
- Gợi ý ghi thời điểm lấy giá. Gợi ý không dùng từ "rẻ nhất" (§7).
- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).

#### FR-82: Cửa hàng hoàn tiền

Mỗi Nhà bán đang bật có một Cửa hàng hoàn tiền. Trang này ghi:
- mức hoàn theo Ngành hàng (tỉ lệ hoặc số tiền cố định);
- Hành động chuyển đổi được tính;
- điều kiện hoàn tiền;
- thời gian duyệt dự kiến;
- Voucher đang có.

Nút "Đi tới [Nhà bán]" dẫn tới Link hoàn tiền trỏ về trang chủ hoặc trang người dùng chọn của Nhà bán.

**Hệ quả (kiểm thử được):**
- Người dùng duyệt danh sách Cửa hàng hoàn tiền theo Lĩnh vực và Ngành hàng, và tìm được theo tên Nhà bán.
- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực, ví dụ "Hoàn tới 4,2%" hoặc "Hoàn 40.000đ mỗi khóa học".
- Các cảnh báo gắn với giới hạn điều khoản của Chương trình (FR-85) hiện trên Cửa hàng hoàn tiền và ngay trước khi đi tới Nhà bán. Ví dụ với khách sạn: đặt và thanh toán bằng tên của chính mình (quy tắc Reselling của Agoda), hoàn tất trên cùng thiết bị, tiền hoàn duyệt sau ngày trả phòng [D-18][D-23].
- Khách bấm nút đi tới thì áp dụng cùng quy tắc như FR-8.

### 5.3 Săn Deal — "Deal chồng Deal" (Trụ cột 2)

**Mô tả:**
- Trang Deal là nơi người dùng quay lại hằng ngày.
- Hệ thống liên tục thu thập Deal (flash sale, deal sốc, bán chạy) từ các Nguồn dữ liệu của mọi Nhà bán có Năng lực Deal. Ngoài TMĐT, Deal có thể là phòng giờ chót, vé khuyến mại, khóa học giảm giá.
- Admin vận hành có thể thêm Deal thủ công, ghim, sắp xếp hoặc ẩn Deal.
- Mỗi thẻ Deal hiện Giá flash sale và Giá sau hoàn.

Phục vụ UJ-2.

**Yêu cầu chức năng:**

#### FR-11: Thu thập Deal

Hệ thống thu thập Deal định kỳ từ mọi Nguồn dữ liệu đang bật. Mỗi Deal gồm: Nhà bán, Sản phẩm, giá gốc, giá deal, % giảm, thời điểm bắt đầu và kết thúc (nếu có), tỉ lệ đã bán (nếu có), ngành hàng.

**Hệ quả (kiểm thử được):**
- Mỗi Deal lưu Nguồn dữ liệu và thời điểm cập nhật gần nhất.
- Khi một Nguồn dữ liệu lỗi, Deal từ các nguồn khác vẫn hiện bình thường. Admin vận hành nhận cảnh báo sức khỏe nguồn (FR-68).
- Một Sản phẩm xuất hiện ở nhiều nguồn chỉ hiện thành một thẻ Deal.

#### FR-12: Thẻ Deal chồng Deal

Mỗi thẻ Deal hiện:
- huy hiệu Nhà bán;
- tag % giảm, tính trên Giá sau hoàn so với giá gốc;
- đồng hồ đếm ngược tới khi Deal kết thúc;
- thanh tiến trình đã bán, kèm nhãn "Sắp cháy hàng" khi tỉ lệ đã bán vượt ngưỡng cấu hình (mặc định 80%);
- Giá deal và Giá sau hoàn.

**Hệ quả (kiểm thử được):**
- Deal không có thời điểm kết thúc thì không hiện đồng hồ.
- Deal không có tỉ lệ đã bán thì không hiện thanh tiến trình.
- Khi Deal hết giờ, thẻ chuyển trạng thái "Đã kết thúc lúc HH:MM" và nút mua bị tắt, không cần tải lại trang.

#### FR-13: Lọc và sắp xếp Deal

Người dùng lọc Deal theo Lĩnh vực, theo Ngành hàng (ví dụ Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé với TMĐT; Khách sạn, Tour với Du lịch; cùng các ngành khác cấu hình trong CMS), theo Nhà bán, theo khoảng giá. Người dùng sắp xếp theo % giảm, sắp kết thúc, hoặc mới nhất.

**Hệ quả (kiểm thử được):**
- Bộ lọc được giữ trên URL để chia sẻ được.
- Kết quả lọc rỗng thì hiện gợi ý bỏ bớt điều kiện lọc.

#### FR-14: Tự ẩn Deal không còn đúng

Hệ thống tự ẩn Deal khi Deal đã hết giờ, Sản phẩm hết hàng, hoặc giá thực tế lệch quá ngưỡng cấu hình so với giá deal ở lần kiểm tra gần nhất.

**Hệ quả (kiểm thử được):**
- Trước khi sinh Link hoàn tiền từ thẻ Deal, hệ thống kiểm tra lại giá Sản phẩm. Nếu giá đã thay đổi, hệ thống hiện giá mới trước khi chuyển người dùng sang Nhà bán.

#### FR-15: Quản lý Deal trong CMS

Admin vận hành thêm Deal thủ công, ghim Deal lên đầu, sắp thứ tự, đặt khung thời gian hiển thị, và ẩn hoặc hiện Deal. Biên tập viên đề xuất Deal để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Deal ghim vẫn tự ẩn theo FR-14. Admin vận hành nhận thông báo khi điều đó xảy ra.
- Mọi thao tác ghim, ẩn, sắp xếp đều ghi vào Nhật ký kiểm toán.

### 5.4 Tìm kiếm & So sánh giá đa sàn (Trụ cột 3)

**Mô tả:**
- Người dùng gõ tên, model hoặc mã sản phẩm.
- Người dùng chọn Lĩnh vực (mặc định TMĐT). Mỗi Lĩnh vực có tham số tìm kiếm riêng (FR-83), ví dụ Du lịch cần điểm đến, ngày và số khách.
- Hệ thống tìm song song trên mọi Nhà bán của Lĩnh vực đó có Năng lực tìm kiếm, rồi gộp kết quả vào một bảng sắp theo Giá sau hoàn.
- Bảng hiện cả Giá bán và Giá sau hoàn.
- Kết quả về tới đâu hiện tới đó. Nhà bán nào chậm hoặc lỗi thì được ghi rõ.

Phục vụ UJ-3.

**Yêu cầu chức năng:**

#### FR-16: Tìm kiếm đa sàn

Người dùng chọn Lĩnh vực, nhập từ khóa và các tham số tìm kiếm của Lĩnh vực đó. Hệ thống trả danh sách Sản phẩm liên quan từ các Nhà bán của Lĩnh vực, mỗi Sản phẩm có: tên, ảnh, Nhà bán, shop, giá bán, Hoàn tiền dự kiến, Giá sau hoàn, rating, lượng bán (nếu có).

**Hệ quả (kiểm thử được):**
- Kết quả của Nhà bán trả về trước được hiện trước, không chờ Nhà bán chậm nhất.
- Nhà bán nào lỗi hoặc quá thời gian chờ thì hiện dòng "Chưa lấy được kết quả từ [Nhà bán]".
- Với Nhà bán mà Nguồn dữ liệu không tìm được theo từ khóa, hệ thống tìm trên chỉ mục do hệ thống tự lưu và ghi thời điểm cập nhật của chỉ mục.

#### FR-17: Bảng đối sánh

Bảng kết quả sắp mặc định theo Giá sau hoàn tăng dần. Mỗi dòng có hai cột: Giá bán của Nhà bán và Giá sau hoàn. Mỗi dòng có nút mua dẫn tới Link hoàn tiền.

**Hệ quả (kiểm thử được):**
- Người dùng đổi được cách sắp xếp: theo giá bán, rating hoặc lượng bán.
- Kết quả cùng một Nhóm sản phẩm tương đương được nhóm lại. Người dùng bật hoặc tắt được chế độ nhóm.

#### FR-18: Nhãn giá thấp nhất

Dòng có Giá sau hoàn thấp nhất mang nhãn nổi bật, ghi rõ phạm vi và thời điểm. Ví dụ: "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32 — tại Shopee".

**Hệ quả (kiểm thử được):**
- Không hiển thị nhãn "RẺ NHẤT" hay "rẻ nhất" khi không có căn cứ (§7) `[ASSUMPTION: thay huy hiệu "RẺ NHẤT TẠI…" trong plan bằng câu có phạm vi và thời điểm]`.

#### FR-19: Ghép Nhóm sản phẩm tương đương

Hệ thống ghép các Sản phẩm trên các Nhà bán thành Nhóm sản phẩm tương đương, mỗi nhóm có độ tin cậy. Admin vận hành xác nhận, tách hoặc gộp nhóm thủ công.

**Hệ quả (kiểm thử được):**
- Nhóm do Admin vận hành xác nhận được ưu tiên hơn nhóm hệ thống tự ghép.
- Chỉ những nhóm có độ tin cậy từ ngưỡng cấu hình trở lên, hoặc đã được Admin vận hành xác nhận, mới được dùng ở so sánh giá (FR-17), nhãn giá thấp nhất (FR-18) và gợi ý Nhà bán khác (FR-10).
- Nhóm ứng viên của Sản phẩm nhiều traffic được đưa vào hàng chờ để Admin vận hành duyệt.
- Admin vận hành bật ghép nhóm theo từng Ngành hàng. Bản đầu ưu tiên các ngành có thương hiệu và model rõ ràng.
- Trước khi phát hành, độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8.

**Ghi chú:** không Nguồn dữ liệu nào trả mã vạch hay model; tiêu đề tiếng Việt do seller tự viết; chưa có benchmark tiếng Việt [100][103][104][105]. Cách làm gợi ý nằm ở addendum §B.

#### FR-83: Tham số và thuộc tính theo Lĩnh vực

Mỗi Lĩnh vực định nghĩa hai thứ trong Hồ sơ Lĩnh vực (FR-84):
- **Tham số tìm kiếm.** Ví dụ: Du lịch có điểm đến, ngày nhận và trả phòng, số khách; Giáo dục có chủ đề, trình độ, hình thức học.
- **Thuộc tính dùng để so sánh và ghép Nhóm sản phẩm tương đương.** Ví dụ: Du lịch có khách sạn, hạng phòng, chính sách hủy; TMĐT có thương hiệu, model, dung lượng.

**Hệ quả (kiểm thử được):**
- Ô tìm kiếm và bộ lọc đổi theo Lĩnh vực đang chọn.
- Với Lĩnh vực có giá phụ thuộc tham số, Giá sau hoàn, Lịch sử giá và Cảnh báo giá đều gắn với bộ tham số người dùng đã nhập.
- Thêm Lĩnh vực mới không cần phát hành phiên bản mới, nếu các Nhà bán của Lĩnh vực đó dùng Bộ kết nối có sẵn hoặc Bộ kết nối chung (FR-86).

### 5.5 Social Publisher — Trụ cột 4 (viết review & đăng mạng xã hội)

**Mô tả:**
- Social Publisher là trụ cột thu hút traffic từ ngoài web và mang về Hoa hồng trực tiếp qua Bài đăng.
- Mỗi Biên tập viên được phân công một hoặc nhiều Ngành phụ trách.
- Khi vào CMS, Biên tập viên thấy ngay danh sách Sản phẩm xu hướng của các ngành mình phụ trách. Mỗi Sản phẩm kèm lý do được gợi ý, Hoa hồng ước tính, và cho biết đã có ảnh hoặc video của shop dùng được hay chưa.
- Biên tập viên chọn Sản phẩm, dùng lại ảnh và video gốc của shop, rồi viết bài review với AI hỗ trợ làm mượt câu chữ và cảnh báo rủi ro.
- Admin vận hành duyệt bài trên bản xem trước đúng như sẽ hiển thị.
- Bài đã duyệt mới được đăng ngay hoặc lên lịch lên Fan Page Facebook và Instagram Business. Với TikTok, bài đã duyệt được tải về để đăng tay.
- **Không có đường nào để một Bài đăng lên mạng xã hội mà chưa được duyệt.**

Phục vụ UJ-5. Giữ quy trình 5 bước của plan §II.6, với hai thay đổi theo quyết định ngày 2026-11-18:
- được dùng lại video của shop;
- có gợi ý Sản phẩm xu hướng theo Ngành phụ trách.

**Yêu cầu chức năng:**

#### FR-76: Phân công Ngành phụ trách

Admin vận hành gán cho mỗi Biên tập viên một hoặc nhiều Ngành phụ trách, có thể giới hạn theo Nhà bán. Ví dụ: "Gia dụng – mọi Nhà bán", "Thời trang nữ – chỉ TikTok Shop".

**Hệ quả (kiểm thử được):**
- Một Ngành hàng có thể giao cho nhiều Biên tập viên. Mỗi Biên tập viên thấy những Sản phẩm mà người khác đang soạn hoặc đã đăng trong ngành đó, để tránh trùng bài.
- Biên tập viên chỉ tạo được Bài đăng cho Sản phẩm thuộc Ngành phụ trách của mình `[ASSUMPTION]`. Admin vận hành tắt được giới hạn này cho từng người.
- Thay đổi phân công được ghi vào Nhật ký kiểm toán. Bài đang soạn vẫn giữ nguyên khi người viết bị bỏ phân công ngành.

#### FR-77: Gợi ý Sản phẩm xu hướng theo ngành

Hệ thống tính Điểm xu hướng cho Sản phẩm trong từng Ngành hàng và hiện danh sách Sản phẩm xu hướng trên trang đầu CMS của Biên tập viên, lọc sẵn theo Ngành phụ trách.

Điểm xu hướng kết hợp các tín hiệu sau:
- từ Nguồn dữ liệu: lượng bán, tốc độ tăng lượng bán, mức giảm giá, có đang là Deal hay không, tỉ lệ Hoa hồng;
- từ dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận và Hoa hồng của Sản phẩm trên nền tảng và trên các Bài đăng trước.

**Hệ quả (kiểm thử được):**
- Mỗi Sản phẩm xu hướng hiển thị:
  - ảnh;
  - tên;
  - Nhà bán;
  - giá và Giá sau hoàn;
  - Hoa hồng ước tính mỗi đơn;
  - **lý do được gợi ý** (ví dụ "lượng bán +240% trong 7 ngày", "đang flash sale", "Hoa hồng 12%");
  - shop có video dùng được hay không;
  - lịch sử đăng của Sản phẩm: kênh, ngày, số đơn của bài trước.
- Danh sách tự loại các Sản phẩm sau:
  - thuộc ngành bị chặn (FR-64);
  - đang trong Thời gian nghỉ đăng lại trên cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79);
  - hết hàng;
  - không sinh được link affiliate.
- Biên tập viên lọc được theo Nhà bán, Kênh MXH đích, khoảng giá và tỉ lệ Hoa hồng. Biên tập viên sắp xếp được theo Điểm xu hướng, Hoa hồng ước tính hoặc tốc độ tăng.
- Từ một Sản phẩm xu hướng, Biên tập viên bấm "Tạo bài" để mở trình soạn thảo với dữ liệu đã điền sẵn (FR-49).
- Danh sách được làm mới ít nhất mỗi 6 giờ `[ASSUMPTION]` và ghi thời điểm cập nhật.
- Admin vận hành chỉnh được trọng số các tín hiệu cho từng Ngành hàng.
- Admin vận hành ghim hoặc loại thủ công một Sản phẩm khỏi danh sách gợi ý.

- Hệ thống lưu ảnh chụp lượng bán định kỳ để tự tính tốc độ tăng, vì Nguồn dữ liệu chỉ trả lượng bán tích lũy [99].
- Khi một Nhà bán thiếu tín hiệu, Điểm xu hướng tính từ các tín hiệu còn lại. Sản phẩm của Nhà bán đó mang nhãn "tín hiệu hạn chế", và lý do gợi ý không nêu tín hiệu bị thiếu.

**Ghi chú:** tín hiệu có được khác nhau theo Nhà bán [79][99][100][101]:
- Shopee: lượng bán tích lũy, rating, % giảm.
- TikTok Shop: lượng bán (có thể bị ẩn), không có rating.
- Lazada: chỉ có giá, % giảm và ngành; không có lượng bán.
- Tiki: chưa có Nguồn dữ liệu.

Vì vậy bản đầu, Điểm xu hướng đầy đủ chỉ có cho Shopee và TikTok Shop. Lazada dựa vào Deal, giá và dữ liệu nội bộ. Chi tiết ở addendum §E.

#### FR-49: Chọn Sản phẩm cho Bài đăng

Biên tập viên chọn Sản phẩm theo một trong ba cách:
- từ danh sách Sản phẩm xu hướng (FR-77);
- tìm theo từ khóa;
- dán Link gốc.

Hệ thống tự điền tên, giá, % giảm, Giá sau hoàn, ảnh gốc và video của shop (nếu có) từ kênh affiliate chính thức hoặc Nguồn dữ liệu.

**Hệ quả (kiểm thử được):**
- Thư viện media lưu nguồn gốc của từng ảnh và video: lấy từ Nhà bán nào, Sản phẩm nào, shop nào, lúc nào.
- Sản phẩm thuộc ngành bị chặn (mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc, cùng các ngành khác cấu hình trong CMS) không chọn được cho Bài đăng.

#### FR-78: Dùng lại video và ảnh của shop

Biên tập viên đính kèm vào Bài đăng các video và ảnh gốc của shop trong thư viện media của Sản phẩm.

**Hệ quả (kiểm thử được):**
- Hệ thống giữ nguyên nội dung video và ảnh: không cắt ghép, không phủ chữ hay logo, không xóa watermark gốc của shop hoặc Nhà bán. Các thông tin tiếp thị (giá, Nhãn bắt buộc, link) chỉ đặt trong caption.
- Bản xem trước và Nhật ký kiểm toán ghi rõ Bài đăng dùng video hay ảnh của shop nào.
- Admin vận hành tắt được việc dùng lại video của shop cho từng Nhà bán hoặc từng Kênh MXH, nếu điều khoản của Nhà bán hoặc nền tảng MXH không cho phép (§13 Q16).
- Nhà bán có điều khoản đã biết là cấm dùng nội dung của bên thứ ba khi chưa được phép mang cờ cảnh báo trong CMS. Hiện có Lazada, khoản 43(6) [16]. Biên tập viên và người duyệt thấy cờ này khi đính kèm media của shop.
- Shop hoặc chủ quyền yêu cầu gỡ thì đi theo luồng Yêu cầu gỡ (FR-65). Mọi Bài đăng dùng media đó được liệt kê để gỡ.
- Video vượt giới hạn định dạng hoặc dung lượng của Kênh MXH đích thì bị cảnh báo ngay lúc soạn.

#### FR-79: Đăng lại Sản phẩm

Sản phẩm đã có Bài đăng vẫn có thể được đăng lại. Hệ thống áp dụng Thời gian nghỉ đăng lại cho từng cặp (Sản phẩm, Kênh MXH). Mặc định là 14 ngày; Admin vận hành chỉnh được theo Kênh MXH hoặc Ngành hàng `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Bài đăng trên một Kênh MXH không làm Sản phẩm bị loại khỏi gợi ý cho Kênh MXH khác.
- Trong Thời gian nghỉ đăng lại, Sản phẩm vẫn quay lại danh sách Sản phẩm xu hướng khi có một trong các lý do gợi ý lại sau:
  - Sản phẩm vào một Deal mới;
  - giá giảm thêm từ ngưỡng cấu hình trở lên (mặc định 10%);
  - lượng bán tăng đột biến theo ngưỡng cấu hình;
  - Bài đăng trước của Sản phẩm thuộc nhóm Hoa hồng cao nhất của Ngành hàng.
- Lý do gợi ý lại được ghi rõ, ví dụ "Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%".
- Biên tập viên vẫn tạo được Bài đăng cho Sản phẩm đang trong Thời gian nghỉ đăng lại. Hệ thống cảnh báo "Sản phẩm này đã đăng trên kênh này X ngày trước" nhưng không chặn. Bài vẫn qua luồng duyệt (FR-54) và vẫn bị giới hạn số bài mỗi ngày (FR-55).
- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình, hệ thống cảnh báo Biên tập viên và người duyệt.
- Khi Bài đăng lại dùng lại đúng video hoặc ảnh của Bài đăng trước trên cùng Kênh MXH, hệ thống cũng cảnh báo. Meta hạ phân phối bản sao trùng lặp, và TikTok không đưa nội dung không nguyên bản lên For You [69][86].
- Báo cáo hiệu quả (FR-56) tách riêng số liệu của lần đăng đầu và các lần đăng lại.

#### FR-50: Soạn Bài đăng với AI hỗ trợ

Biên tập viên viết Bài đăng và dùng các công cụ AI:
- **AI làm mượt:** sửa câu, đổi giọng, rút gọn, viết lại theo từng Kênh MXH (caption Facebook dài, caption Instagram ngắn có hashtag, kịch bản TikTok).
- **Gợi ý bản nháp đầu tiên.**

**Hệ quả (kiểm thử được):**
- Bài có dùng AI tự gắn Nhãn bắt buộc về AI.
- Hệ thống lưu lịch sử phiên bản, ghi rõ đoạn nào do AI đề xuất và Biên tập viên đã chấp nhận.
- Không gửi dữ liệu cá nhân của Thành viên sang nhà cung cấp LLM.

#### FR-51: AI kiểm tra rủi ro

Trước khi gửi duyệt, hệ thống chạy kiểm tra rủi ro và cảnh báo:
- các từ "nhất", "rẻ nhất", "tốt nhất" khi chưa có tài liệu chứng minh;
- nội dung nói về công dụng chữa bệnh;
- tên Sàn TMĐT khác trong bài TikTok;
- các từ và cụm từ trong danh sách cấm của CMS.

**Hệ quả (kiểm thử được):**
- Cảnh báo không tự xóa câu. Biên tập viên phải sửa từng cảnh báo hoặc ghi lý do giữ nguyên.
- Người duyệt thấy được các lý do giữ nguyên đó.

#### FR-52: Nhãn bắt buộc

Hệ thống tự gắn "Quảng cáo · Bài viết có link tiếp thị liên kết" vào mọi Bài đăng, và gắn "Nội dung có hỗ trợ của AI" khi có AI tham gia viết.

**Hệ quả (kiểm thử được):**
- Không vai trò nào xóa hay sửa được Nhãn bắt buộc.
- Nhãn có mặt trong bản xem trước và trong nội dung thực tế được đăng lên.

#### FR-53: Gắn link vào Bài đăng

Hệ thống sinh link cho Bài đăng qua kênh affiliate chính thức, với Sub_id ghi kênh (fb, ig hoặc tt), mã Bài đăng và mã Sản phẩm. Có hai chế độ link:
- (a) link thẳng sang Nhà bán: toàn bộ Hoa hồng về Chủ hệ thống;
- (b) link về trang Sản phẩm trên web, kèm lời mời "Đăng nhập để được hoàn X đồng".

**Hệ quả (kiểm thử được):**
- Admin vận hành bật được chế độ A/B giữa (a) và (b) cho một nhóm Bài đăng. Báo cáo tách riêng hai nhánh.
- Vị trí đặt link theo đặc thù từng Kênh MXH:
  - Facebook: link nằm trong bài.
  - Instagram: link ở bio hoặc Story.
  - TikTok: ưu tiên Sản phẩm TikTok Shop gắn giỏ hàng.

#### FR-54: Duyệt Bài đăng

Bài đăng đi qua các trạng thái: *Nháp → Chờ duyệt → Đã duyệt / Bị trả lại (kèm góp ý) → Đã lên lịch → Đã đăng → Đã gỡ*.

**Hệ quả (kiểm thử được):**
- Người duyệt xem trước bài đúng như sẽ hiển thị trên từng Kênh MXH: ảnh, caption, link, Nhãn bắt buộc.
- Bài đã duyệt mà bị sửa thì tự quay về Chờ duyệt.
- Mọi thao tác viết, sửa, duyệt, đăng, gỡ đều ghi vào Nhật ký kiểm toán.
- API đăng bài từ chối mọi Bài đăng chưa ở trạng thái Đã duyệt hoặc Đã lên lịch.

#### FR-55: Đăng, lên lịch và gỡ Bài đăng

Admin vận hành đăng ngay hoặc lên lịch Bài đăng đã duyệt:
- lên Fan Page Facebook và Instagram Business đã kết nối;
- với TikTok, tải gói bài về (ảnh hoặc video gốc, caption, Nhãn bắt buộc) để đăng tay.

Admin vận hành gỡ được Bài đăng đã đăng ngay từ CMS.

**Hệ quả (kiểm thử được):**
- Chỉ đăng được lên Kênh MXH đã được đánh dấu "đã khai báo" với chương trình affiliate tương ứng (FR-62).
- Hệ thống chặn đăng vượt giới hạn số bài mỗi ngày cấu hình cho từng Kênh MXH (trong giới hạn của nền tảng MXH).
- Khi Sản phẩm của một Bài đã đăng hết hàng hoặc đổi giá vượt ngưỡng, Admin vận hành nhận đề xuất gỡ bài.
- Khi đăng thất bại, hệ thống hiện lỗi và giữ bài ở trạng thái Đã lên lịch kèm cờ lỗi.

#### FR-56: Báo cáo hiệu quả Bài đăng

Hệ thống thống kê click, Đơn ghi nhận và Hoa hồng theo Bài đăng, Kênh MXH, Sản phẩm, và Biên tập viên. Hệ thống gợi ý Sản phẩm và khung giờ đăng hiệu quả.

**Hệ quả (kiểm thử được):**
- Số liệu Hoa hồng của Bài đăng khớp với Đơn ghi nhận có Sub_id của Bài đăng đó.

### 5.6 Ghi nhận đơn & đối soát

**Mô tả:**
- Hệ thống định kỳ kéo báo cáo đơn từ mọi kênh affiliate, và nhận postback ở kênh nào có hỗ trợ.
- Đơn được quy về Thành viên hoặc Bài đăng qua Sub_id.
- Hệ thống cập nhật Trạng thái đơn theo dữ liệu của kênh affiliate.
- Khi Trạng thái đơn thay đổi, hệ thống sinh hoặc cập nhật Bút toán tương ứng trong Sổ hoàn tiền.

Phục vụ UJ-1, UJ-6.

**Yêu cầu chức năng:**

#### FR-20: Đồng bộ đơn từ kênh affiliate

Hệ thống đồng bộ đơn từ Shopee Affiliate Open API, AccessTrade và các Mạng affiliate khác đang bật, theo chu kỳ cấu hình được và trong giới hạn tần suất của từng kênh.

**Hệ quả (kiểm thử được):**
- Đồng bộ tăng dần theo thời điểm cập nhật.
- Đồng bộ lại cùng một khoảng thời gian không tạo Đơn ghi nhận trùng.
- Mỗi lần đồng bộ ghi log: số đơn mới, số đơn cập nhật, số lỗi.
- Với kênh có postback, postback được xử lý ngay. Đồng bộ định kỳ vẫn chạy để bắt đơn bị sót.
- Super Admin hoặc Kế toán chạy lại được việc đồng bộ cho một khoảng thời gian chọn trước.

#### FR-21: Quy đơn về Thành viên

Hệ thống quy mỗi dòng đơn về đúng Thành viên (hoặc Bài đăng) qua Sub_id, rồi tạo Đơn ghi nhận gồm: mã đơn của Nhà bán, Chương trình, Sản phẩm, Hành động chuyển đổi, Giá trị thuần, Hoa hồng thực tế (tiền tệ gốc và quy đổi VND), Trạng thái đơn, các mốc ngày theo Mẫu vòng đời đơn của Lĩnh vực, Lượt chuyển đổi gốc.

**Hệ quả (kiểm thử được):**
- Đơn có Sub_id không hợp lệ hoặc không có Sub_id được đưa vào danh sách "Đơn chưa quy được" để Kế toán xem.
- Đơn của Bài đăng (FR-53) được ghi doanh thu cho Bài đăng, không tạo Bút toán cho Thành viên.
- Đơn mà kênh affiliate gắn cờ gian lận thì không sinh Bút toán Hoàn tiền đơn và được chuyển sang Kiểm soát rủi ro.

#### FR-22: Cập nhật Trạng thái đơn

Hệ thống ánh xạ trạng thái riêng của từng kênh affiliate sang Trạng thái đơn chung (Chờ duyệt, Đã duyệt, Đã hủy, Bị thu hồi), và lưu lịch sử chuyển trạng thái.

**Hệ quả (kiểm thử được):**
- Bảng ánh xạ trạng thái của từng Chương trình cấu hình được trong CMS (FR-85).
- Thời gian duyệt dự kiến hiển thị cho Thành viên tính từ mốc ngày mà Mẫu vòng đời đơn quy định, ví dụ từ ngày trả phòng chứ không từ ngày đặt.
- Đơn đã Đã duyệt vẫn nhận được điều chỉnh âm từ kênh affiliate (FR-26).
- Trạng thái lạ chưa có trong bảng ánh xạ làm Super Admin nhận cảnh báo. Đơn có trạng thái lạ giữ nguyên trạng thái cũ.

#### FR-23: Bảng đối soát

Kế toán xem bảng đối soát lọc theo Nhà bán, kênh affiliate, Trạng thái đơn, khoảng thời gian, Thành viên và Sub_id. Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại.

**Hệ quả (kiểm thử được):**
- Xuất được CSV hoặc Excel.
- Hệ thống đối chiếu tổng Hoa hồng đã duyệt với số tiền kênh affiliate thực trả (Kế toán nhập vào hoặc lấy từ API) và hiện chênh lệch.

### 5.7 Sổ hoàn tiền & chi trả

**Mô tả:**
- Mỗi Thành viên có một Sổ hoàn tiền gồm các Bút toán, và thấy ba con số: Số dư chờ duyệt, Số dư khả dụng, Đã chi.
- Khi Số dư khả dụng đạt ngưỡng tối thiểu, Thành viên tạo được Yêu cầu chi trả về Tài khoản nhận tiền.
- Chủ hệ thống chuyển khoản thủ công từ tài khoản của mình, theo luồng hai bước: Kế toán xác minh → Chủ hệ thống phê duyệt.
- Nền tảng không giữ tiền thật và không có chức năng nạp hay chuyển tiền giữa Thành viên.

Phục vụ UJ-1, UJ-4, UJ-6.

**Yêu cầu chức năng:**

#### FR-24: Sinh Bút toán từ Đơn ghi nhận

Khi một Đơn ghi nhận của Thành viên được tạo, hệ thống sinh Bút toán Hoàn tiền đơn với số tiền = Hoa hồng thực tế × Tỉ lệ chia, trong đó Tỉ lệ chia lấy từ phiên bản Chính sách hoàn tiền có hiệu lực tại thời điểm đặt đơn.

**Hệ quả (kiểm thử được):**
- Bút toán lưu phiên bản Chính sách đã áp dụng.
- Phê duyệt một phiên bản Chính sách mới sau đó không làm thay đổi Bút toán đã sinh.
- Khi Hoa hồng thực tế thay đổi trước Điều kiện khả dụng, số tiền Bút toán được tính lại. Hệ thống lưu cả giá trị cũ.
- Đơn ghi nhận chuyển sang Đã hủy thì Bút toán tương ứng bị hủy. Thành viên thấy lý do nếu kênh affiliate có cung cấp.

#### FR-25: Điều kiện khả dụng

Bút toán chuyển từ chờ duyệt sang khả dụng khi đạt Điều kiện khả dụng cấu hình cho kênh affiliate tương ứng. Có hai lựa chọn: "kênh affiliate đã duyệt", hoặc "Chủ hệ thống đã nhận tiền cho kỳ đối soát chứa đơn đó".

**Hệ quả (kiểm thử được):**
- Mặc định là "kênh affiliate đã duyệt" `[ASSUMPTION]`.
- Super Admin đổi được lựa chọn. Thay đổi được ghi vào Nhật ký kiểm toán.
- Thay đổi chỉ áp dụng cho Bút toán chưa khả dụng.

#### FR-26: Xử lý thu hồi

Khi đơn đã Đã duyệt bị kênh affiliate thu hồi Hoa hồng, hệ thống sinh Bút toán Điều chỉnh âm bằng phần đã chia của đơn đó.

**Hệ quả (kiểm thử được):**
- Bút toán Điều chỉnh âm được trừ vào Số dư khả dụng.
- Nếu Số dư khả dụng chưa đủ để trừ, Số dư khả dụng được phép âm. Phần âm được bù dần vào các Bút toán khả dụng sau đó `[ASSUMPTION]`.
- Thành viên nhận thông báo kèm đơn liên quan.

#### FR-27: Trang Sổ hoàn tiền

Thành viên xem ba con số tổng (Số dư chờ duyệt, Số dư khả dụng, Đã chi) và danh sách Bút toán, lọc theo loại và trạng thái. Mỗi Bút toán liên kết tới Đơn ghi nhận hoặc Chính sách nguồn.

**Hệ quả (kiểm thử được):**
- Với Bút toán đang chờ duyệt, hệ thống hiện thời gian dự kiến đạt Điều kiện khả dụng, theo kênh affiliate.
- Mọi số tiền hiện bằng đồng, không có số lẻ.

#### FR-28: Tạo Yêu cầu chi trả

Thành viên tạo Yêu cầu chi trả cho toàn bộ hoặc một phần Số dư khả dụng, khi số tiền từ ngưỡng tối thiểu cấu hình trở lên (mặc định 50.000đ `[ASSUMPTION]`).

**Hệ quả (kiểm thử được):**
- Mỗi Thành viên có tối đa một Yêu cầu chi trả đang mở.
- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo.
- Hệ thống chặn tạo yêu cầu trong các trường hợp:
  - Tài khoản nhận tiền đang trong thời gian chờ ở FR-3;
  - Thành viên đang bị gắn cờ gian lận;
  - Thành viên đang bị khóa.
- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại.

#### FR-29: Luồng xử lý Yêu cầu chi trả

Yêu cầu chi trả đi qua các trạng thái: *Mới → Đã xác minh (Kế toán) → Đã phê duyệt (Chủ hệ thống, theo Lô chi trả) → Đã chuyển (Kế toán nhập mã giao dịch) → Hoàn tất*. Có hai nhánh rẽ:
- *Bị từ chối*: bắt buộc có lý do, số tiền trả về Số dư khả dụng.
- *Chuyển thất bại*: số tiền trả về Số dư khả dụng, Thành viên được yêu cầu kiểm tra Tài khoản nhận tiền.

**Hệ quả (kiểm thử được):**
- Áp dụng nguyên tắc tách quyền ở §4.2.
- Mỗi lần đổi trạng thái gửi thông báo tới Thành viên.
- Khi chuyển sang Đã chuyển, hệ thống sinh Bút toán Chi trả.
- Khi xác minh, Kế toán thấy danh sách Bút toán cấu thành số tiền và các cờ rủi ro liên quan.

#### FR-30: Hỗ trợ chuyển khoản thủ công

Với Lô chi trả đã phê duyệt, hệ thống cung cấp:
- file danh sách chuyển khoản, gồm ngân hàng, số tài khoản, tên, số tiền, nội dung chuyển khoản có mã yêu cầu;
- mã QR chuyển khoản cho từng yêu cầu.

**Hệ quả (kiểm thử được):**
- Nội dung chuyển khoản chứa mã Yêu cầu chi trả để đối chiếu về sau.
- Mỗi lần tải file được ghi vào Nhật ký kiểm toán, vì file chứa dữ liệu nhạy cảm.
- Kế toán đánh dấu được Đã chuyển hoặc Chuyển thất bại cho từng yêu cầu, hoặc nhập hàng loạt từ file kết quả.

#### FR-89: Khấu trừ thuế TNCN khi chi trả

Kế toán cấu hình quy tắc khấu trừ thuế cho Yêu cầu chi trả: bật hoặc tắt, ngưỡng mỗi lần chi (mặc định 5.000.000đ), tỉ lệ (mặc định 10%), Kỳ hiệu lực và căn cứ. Mặc định của NĐ 253/2026 [44][98].

**Hệ quả (kiểm thử được):**
- Quy tắc mặc định **tắt**, cho tới khi kế toán hoặc luật sư xác nhận tiền hoàn là khoản thu nhập phải khấu trừ (§13 Q2). Bật, tắt hay đổi quy tắc đều cần Owner duyệt và được ghi Nhật ký kiểm toán.
- Khi quy tắc bật, với Yêu cầu chi trả từ ngưỡng trở lên, hệ thống tính số tiền khấu trừ và số tiền thực chuyển. Thành viên thấy cả hai con số trước khi gửi yêu cầu.
- Yêu cầu chi trả lưu số khấu trừ và phiên bản quy tắc đã áp dụng. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng từ ngưỡng trở lên, Kế toán và Kiểm soát rủi ro nhận cảnh báo `[ASSUMPTION: cách gộp cần kế toán xác nhận]`.
- FR-74 xuất được danh sách khấu trừ theo tháng và theo năm, phục vụ kê khai và quyết toán.

### 5.8 Dịch vụ chính sách

**Mô tả:**
- Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách, không viết cứng trong code. Gồm: Tỉ lệ chia, thưởng khuyến mại, Thưởng giới thiệu.
- Mỗi Chính sách có phiên bản và Kỳ hiệu lực.
- Quản lý chính sách soạn, mô phỏng rồi gửi duyệt. Chủ hệ thống phê duyệt.
- Phiên bản đã phê duyệt tự có hiệu lực và tự hết hiệu lực đúng giờ.
- Đơn luôn áp dụng phiên bản có hiệu lực tại thời điểm đặt đơn.

Phục vụ UJ-4, UJ-7.

**Yêu cầu chức năng:**

#### FR-31: Chính sách hoàn tiền

Quản lý chính sách định nghĩa Tỉ lệ chia theo các chiều Lĩnh vực, Nhà bán, Ngành hàng và (tùy chọn) Sản phẩm cụ thể, kèm một phiên bản mặc định áp dụng khi không có quy tắc nào khớp.

**Hệ quả (kiểm thử được):**
- Khi nhiều quy tắc cùng khớp, quy tắc cụ thể hơn thắng theo thứ tự: Sản phẩm > Ngành hàng > Nhà bán > Lĩnh vực > mặc định.
- Tỉ lệ chia nằm trong khoảng 0–100%.
- Hệ thống cảnh báo, nhưng không chặn, khi Tỉ lệ chia nằm ngoài dải tham chiếu cấu hình được (mặc định 60–80%, theo plan).

#### FR-32: Thưởng khuyến mại cho người mua

Quản lý chính sách định nghĩa các quy tắc thưởng khuyến mại theo kỳ. Ví dụ:
- thưởng cố định cho đơn Đã duyệt đầu tiên của Thành viên mới;
- tăng Tỉ lệ chia cho một ngành trong một khung giờ.

**Hệ quả (kiểm thử được):**
- Mỗi quy tắc có điều kiện áp dụng (Thành viên mới, Nhà bán, ngành, giá trị đơn tối thiểu), trần thưởng mỗi Thành viên, và tổng ngân sách.
- Khi tổng ngân sách hết, quy tắc tự dừng. Quản lý chính sách nhận thông báo.
- Thưởng khuyến mại sinh Bút toán Thưởng khuyến mại riêng. Bút toán này theo Trạng thái của đơn nguồn.

#### FR-33: Chính sách giới thiệu

Quản lý chính sách định nghĩa Chính sách giới thiệu từ các loại quy tắc sau, kết hợp được:
- (a) Thưởng cố định khi Người được giới thiệu có đơn Đã duyệt đầu tiên.
- (b) Thưởng bằng toàn bộ hoặc một tỉ lệ của phần Hoa hồng Chủ hệ thống giữ lại từ đơn Đã duyệt đầu tiên của Người được giới thiệu.
- (c) Thưởng bằng X% Hoa hồng affiliate mà Chủ hệ thống nhận được từ mọi đơn Đã duyệt của Người được giới thiệu, trong thời hạn Quan hệ giới thiệu.

**Hệ quả (kiểm thử được):**
- Mỗi Chính sách giới thiệu có các tham số:
  - thời hạn Quan hệ giới thiệu (số ngày kể từ khi Người được giới thiệu đăng ký);
  - trần thưởng mỗi Quan hệ giới thiệu;
  - trần thưởng mỗi Người giới thiệu mỗi tháng;
  - điều kiện Người được giới thiệu phải là Thành viên mới.
- Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu `[ASSUMPTION]`.
- Quan hệ giới thiệu chỉ có **một cấp**: Người giới thiệu không nhận gì từ người do Người được giới thiệu giới thiệu tiếp `[ASSUMPTION: để tránh dấu hiệu đa cấp theo NĐ 40/2018, xem §7]`.
- Không có quy tắc nào thu phí của Thành viên để được giới thiệu hoặc nâng hạng.

#### FR-34: Phiên bản và Kỳ hiệu lực

Mỗi Chính sách có nhiều phiên bản. Mỗi phiên bản có trạng thái *Nháp → Chờ duyệt → Đã phê duyệt (Đã lên lịch / Đang hiệu lực / Hết hiệu lực) / Bị trả lại*, và một Kỳ hiệu lực.

**Hệ quả (kiểm thử được):**
- Phiên bản đã phê duyệt không sửa được. Muốn thay đổi thì tạo phiên bản mới.
- Tại mọi thời điểm, với mỗi tổ hợp quy tắc, chỉ có một phiên bản đang hiệu lực. Hệ thống chặn phê duyệt các phiên bản có Kỳ hiệu lực chồng lấn mà không có thứ tự ưu tiên rõ ràng.
- Khi một phiên bản theo kỳ hết hiệu lực, phiên bản nền trước đó tự áp dụng lại.
- Thời gian tính theo múi giờ Asia/Ho_Chi_Minh.

#### FR-35: Mô phỏng Chính sách

Trước khi gửi duyệt, Quản lý chính sách chạy mô phỏng một phiên bản trên các đơn mẫu hoặc trên đơn thật của một kỳ đã qua. Kết quả mô phỏng cho thấy tổng tiền ghi cho Thành viên, Thưởng giới thiệu, và phần Chủ hệ thống giữ lại, so với phiên bản đang hiệu lực.

**Hệ quả (kiểm thử được):**
- Mô phỏng không sinh Bút toán thật.
- Kết quả mô phỏng được đính vào yêu cầu duyệt để Chủ hệ thống xem.

#### FR-36: Phê duyệt Chính sách

Chủ hệ thống phê duyệt hoặc trả lại (kèm góp ý) phiên bản Chính sách đang chờ duyệt.

**Hệ quả (kiểm thử được):**
- Áp dụng nguyên tắc tách quyền ở §4.2.
- Phê duyệt, trả lại, và thời điểm có hiệu lực thực tế đều được ghi vào Nhật ký kiểm toán.

#### FR-37: Công khai Chính sách cho Thành viên

Hệ thống tự hiển thị cho Thành viên phần mô tả dễ hiểu của Chính sách hoàn tiền và Chính sách giới thiệu đang hiệu lực, cùng các kỳ đã lên lịch nếu Quản lý chính sách chọn công khai.

**Hệ quả (kiểm thử được):**
- Mỗi Bút toán liên kết tới bản mô tả của phiên bản Chính sách đã áp dụng cho nó.

### 5.9 Giới thiệu bạn bè

**Mô tả:**
- Mỗi Thành viên có Mã giới thiệu và link giới thiệu.
- Người mới đăng ký bằng mã hoặc link đó trở thành Người được giới thiệu.
- Thưởng giới thiệu được ghi theo Chính sách giới thiệu đang hiệu lực tại thời điểm phát sinh đơn của Người được giới thiệu.

Phục vụ UJ-4.

**Yêu cầu chức năng:**

#### FR-38: Mã và link giới thiệu

Thành viên xem, sao chép và chia sẻ Mã giới thiệu và link giới thiệu của mình, qua Zalo, Facebook, Messenger hoặc sao chép thủ công.

**Hệ quả (kiểm thử được):**
- Link giới thiệu được ghi nhớ trên thiết bị trong số ngày cấu hình (mặc định 7) cho tới khi người nhận đăng ký `[ASSUMPTION]`.
- Người dùng cũng nhập được mã tay trong lúc đăng ký.
- Mã giới thiệu chỉ gắn được ở bước đăng ký. Sau khi đăng ký xong, không gắn thêm được.

#### FR-39: Ghi Thưởng giới thiệu

Khi đơn của Người được giới thiệu thỏa một quy tắc của Chính sách giới thiệu, hệ thống sinh Bút toán Thưởng giới thiệu cho Người giới thiệu. Bút toán này theo Trạng thái của đơn nguồn.

**Hệ quả (kiểm thử được):**
- Đơn nguồn bị hủy hoặc thu hồi thì Bút toán Thưởng giới thiệu bị hủy hoặc điều chỉnh tương ứng.
- Thưởng không phát sinh khi:
  - Người giới thiệu và Người được giới thiệu trùng Tài khoản nhận tiền, số điện thoại hoặc thiết bị (FR-70);
  - Quan hệ giới thiệu đã hết thời hạn.

#### FR-40: Trang giới thiệu

Người giới thiệu xem:
- số Người được giới thiệu, hiển thị ẩn danh một phần (ví dụ "Ng***n, đăng ký 03/12");
- trạng thái của từng Quan hệ giới thiệu (còn hạn hoặc hết hạn);
- tổng Thưởng giới thiệu theo trạng thái;
- Chính sách giới thiệu đang áp dụng.

**Hệ quả (kiểm thử được):**
- Không hiện chi tiết đơn hay giá trị đơn của Người được giới thiệu.

### 5.10 Lịch sử giá & Cảnh báo giá

**Mô tả:**
- Hệ thống lưu Lịch sử giá cho các Sản phẩm từng được xem, chuyển đổi, đặt cảnh báo, hoặc nằm trong Deal.
- Người dùng xem biểu đồ 30 và 90 ngày, kèm các nhận định có căn cứ số liệu.
- Thành viên đặt Cảnh báo giá và nhận thông báo qua Zalo, Telegram hoặc Web Push khi giá chạm ngưỡng.

Phục vụ UJ-3.

**Yêu cầu chức năng:**

#### FR-41: Ghi Lịch sử giá

Hệ thống ghi mốc giá định kỳ cho các Sản phẩm được theo dõi, và ghi thêm mỗi khi giá được lấy mới trong FR-6, FR-11 và FR-16.

**Hệ quả (kiểm thử được):**
- Lịch sử giá được giữ ít nhất 180 ngày `[ASSUMPTION]`.
- Mỗi mốc giá lưu Nguồn dữ liệu đã cung cấp nó.
- Với Lĩnh vực có giá phụ thuộc tham số (ví dụ giá phòng theo ngày ở), Lịch sử giá được ghi theo từng bộ tham số (FR-83).

#### FR-42: Biểu đồ Lịch sử giá

Người dùng xem biểu đồ giá 30 ngày và 90 ngày của một Sản phẩm, kèm giá thấp nhất, cao nhất và trung bình của kỳ.

**Hệ quả (kiểm thử được):**
- Khi dữ liệu chưa đủ kỳ, biểu đồ ghi "Hệ thống bắt đầu theo dõi từ [ngày]".

#### FR-43: Nhận định giá

Hệ thống hiện nhận định dựa trên số liệu. Ví dụ:
- "Giá hiện tại thấp nhất trong 90 ngày theo dữ liệu hệ thống ghi nhận";
- "Giá đã tăng 35% trong 7 ngày trước đợt giảm này".

**Hệ quả (kiểm thử được):**
- Nhận định chỉ mô tả dữ liệu giá. Nhận định không gán động cơ hay đánh giá cho shop, không dùng các cụm như "bóc phốt", "sale ảo", "lừa đảo" `[ASSUMPTION: thay cách gọi "Bóc phốt sale ảo" trong plan; xem §13 Q12]`.
- Ngưỡng tạo nhận định cấu hình được trong CMS.

#### FR-44: Đặt Cảnh báo giá

Thành viên đặt Cảnh báo giá cho một Sản phẩm, gồm ngưỡng giá (theo giá bán hoặc Giá sau hoàn) và một hoặc nhiều kênh nhận thông báo.

**Hệ quả (kiểm thử được):**
- Mỗi Thành viên có tối đa 20 Cảnh báo giá đang hoạt động `[ASSUMPTION]`.
- Mỗi cảnh báo tự hết hạn sau 90 ngày, trừ khi Thành viên gia hạn `[ASSUMPTION]`.
- Thành viên phải liên kết kênh trước khi chọn kênh đó (FR-57).
- Với Lĩnh vực có giá phụ thuộc tham số, Cảnh báo giá lưu kèm bộ tham số đó.

#### FR-45: Gửi Cảnh báo giá

Khi giá ghi nhận chạm hoặc thấp hơn ngưỡng, hệ thống gửi thông báo qua các kênh đã chọn. Thông báo gồm giá mới, Hoàn tiền dự kiến, và link mở thẻ tóm tắt Sản phẩm để sinh Link hoàn tiền.

**Hệ quả (kiểm thử được):**
- Thông báo được gửi trong vòng 30 phút kể từ khi hệ thống ghi nhận được giá chạm ngưỡng `[ASSUMPTION]`.
- Một cảnh báo không gửi lại quá một lần mỗi 24 giờ, trừ khi giá giảm thêm vượt ngưỡng cấu hình.

### 5.11 Kho Voucher

**Mô tả:**
- Hệ thống tổng hợp Voucher và mã giảm giá của mọi Nhà bán có Năng lực Voucher, từ Nguồn dữ liệu và từ nhập tay trong CMS.
- Kho được làm mới theo các khung giờ vàng: 0h, 9h, 12h, 21h.

**Yêu cầu chức năng:**

#### FR-46: Thu thập Voucher

Hệ thống thu thập Voucher theo lịch cấu hình (mặc định 0h, 9h, 12h, 21h, và thêm 15 phút trước mỗi mốc). Mỗi Voucher gồm: Nhà bán, mã hoặc cách nhận, mức giảm, điều kiện, thời gian hiệu lực, ngành áp dụng.

**Hệ quả (kiểm thử được):**
- Voucher hết hạn tự ẩn.
- Mỗi Voucher lưu Nguồn dữ liệu và thời điểm cập nhật.

#### FR-47: Quản lý Voucher trong CMS

Admin vận hành thêm, sửa, ghim và ẩn Voucher. Biên tập viên đề xuất Voucher để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Voucher nhập tay bắt buộc có thời gian hết hạn.

#### FR-48: Trang Voucher

Người dùng xem Voucher, lọc theo Nhà bán và ngành, và sao chép mã bằng một chạm.

**Hệ quả (kiểm thử được):**
- Mỗi Voucher hiện đủ điều kiện áp dụng và thời gian còn lại.

### 5.12 Thông báo cho Thành viên

**Yêu cầu chức năng:**

#### FR-57: Kênh thông báo và tùy chọn

Thành viên liên kết các kênh thông báo (Zalo, Telegram, Web Push, email) và chọn loại thông báo nhận trên từng kênh:
- Đơn ghi nhận mới;
- Trạng thái đơn đổi;
- Bút toán khả dụng;
- Yêu cầu chi trả đổi trạng thái;
- Cảnh báo giá;
- Thưởng giới thiệu;
- tin khuyến mại.

**Hệ quả (kiểm thử được):**
- Thông báo về tiền và bảo mật (đổi Tài khoản nhận tiền, chi trả) luôn được gửi tới ít nhất một kênh đã xác thực. Thành viên không tắt được loại này.
- Tin khuyến mại mặc định tắt. Thành viên phải chủ động bật.

#### FR-58: Thông báo đơn và chi trả

Hệ thống gửi thông báo khi Đơn ghi nhận mới xuất hiện, khi Trạng thái đơn đổi, và khi Yêu cầu chi trả đổi trạng thái. Thông báo có số tiền và link tới chi tiết.

**Hệ quả (kiểm thử được):**
- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn.

### 5.13 CMS — Quản trị tài khoản, Vai trò & Quyền

**Yêu cầu chức năng:**

#### FR-59: Tài khoản quản trị

Super Admin tạo, khóa và mở Tài khoản quản trị, và gán một hoặc nhiều Vai trò.

**Hệ quả (kiểm thử được):**
- Tài khoản quản trị bắt buộc xác thực hai lớp.
- Tài khoản quản trị tách riêng khỏi tài khoản Thành viên, dù cùng một người.
- Khóa một Tài khoản quản trị thì mọi phiên đăng nhập của tài khoản đó kết thúc ngay.

#### FR-60: Phân quyền theo Vai trò

Mọi chức năng CMS kiểm tra Quyền ở phía máy chủ theo ma trận ở §4.2.

**Hệ quả (kiểm thử được):**
- Gọi trực tiếp API cho một chức năng mà tài khoản không có Quyền thì bị từ chối, và lần từ chối được ghi log.
- Menu chỉ hiện các chức năng mà tài khoản có Quyền.

#### FR-61: Vai trò tùy chỉnh

Super Admin tạo Vai trò mới bằng cách chọn Quyền từ danh mục.

**Hệ quả (kiểm thử được):**
- Hệ thống chặn tạo Vai trò vi phạm nguyên tắc tách quyền, ví dụ một Vai trò vừa xác minh vừa phê duyệt chi trả.
- Hai Quyền "Phê duyệt Lô chi trả" và "Phê duyệt Chính sách" chỉ gán được cho Vai trò Chủ hệ thống `[ASSUMPTION]`.

### 5.14 CMS — Nội dung

**Yêu cầu chức năng:**

#### FR-62: Quản lý Kênh MXH

Super Admin kết nối Fan Page Facebook, Instagram Business và TikTok. Hệ thống hiện trạng thái kết nối, hạn token, và hạn mức đăng còn lại trong ngày.

**Hệ quả (kiểm thử được):**
- Admin vận hành đánh dấu kênh nào đã khai báo với Shopee, Lazada hoặc AccessTrade. Kênh chưa khai báo thì không đăng được.
- Token sắp hết hạn: Super Admin nhận cảnh báo trước 7 ngày.

#### FR-63: Banner, trang tĩnh, FAQ

Admin vận hành quản lý banner (có khung giờ hiển thị), các trang tĩnh (giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu), và câu hỏi thường gặp. Biên tập viên soạn nháp để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Trang điều khoản và trang chính sách dữ liệu có phiên bản.
- Khi đăng phiên bản mới, Thành viên được yêu cầu đồng ý lại ở lần đăng nhập kế tiếp (FR-1).

#### FR-64: Danh mục cấm và ngành bị chặn

Admin vận hành quản lý danh sách từ và cụm từ cấm, cùng danh sách Lĩnh vực và Ngành hàng bị chặn. Danh sách chặn là một phần Hồ sơ pháp lý (FR-84), nên áp dụng cho mọi Lĩnh vực khai báo sau này. AI kiểm tra rủi ro (FR-51) và việc chọn Sản phẩm cho Bài đăng (FR-49) dùng các danh sách này.

**Hệ quả (kiểm thử được):**
- Lĩnh vực hoặc Ngành hàng bị chặn không bật được Nhà bán hay Chương trình nào, và Sản phẩm thuộc đó không hiện ở bất kỳ bề mặt nào.
- Danh sách khởi tạo theo research domain K7 [D-40][D-41][D-42][D-43][D-44][D-45][D-48][D-49]: ngân hàng và thẻ, P2P và cho vay, bảo hiểm, crypto, chứng khoán, bất động sản, thuốc, thiết bị và dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ em, rượu từ 15°, thuốc lá điện tử, cờ bạc, tour trọn gói (chờ ý kiến luật sư về Điều 40 Luật Du lịch). Mỹ phẩm và thực phẩm thường: Cho phép kèm kiểm tra giấy tờ công bố.
- Gỡ một mục khỏi danh sách chặn cần Owner duyệt và có ghi chú căn cứ pháp lý.

#### FR-65: Yêu cầu gỡ

Admin vận hành ghi nhận một Yêu cầu gỡ (người yêu cầu, căn cứ, đối tượng cần gỡ) rồi gỡ Sản phẩm, Deal, Voucher, link hoặc Bài đăng liên quan khỏi mọi bề mặt hiển thị.

**Hệ quả (kiểm thử được):**
- Đối tượng đã gỡ không xuất hiện lại qua thu thập tự động cho tới khi được mở lại thủ công.
- Mỗi Yêu cầu gỡ lưu thời điểm nhận và thời điểm hoàn tất xử lý.

### 5.15 CMS — Khiếu nại & hỗ trợ Thành viên

**Yêu cầu chức năng:**

#### FR-66: Gửi Khiếu nại

Thành viên gửi Khiếu nại, chọn một trong các loại: "đơn không được ghi nhận", "số tiền sai", "chi trả chưa nhận". Thành viên đính kèm mã đơn của Nhà bán, ảnh chụp, và chọn Lượt chuyển đổi liên quan từ lịch sử.

**Hệ quả (kiểm thử được):**
- Chỉ gửi được Khiếu nại "đơn không được ghi nhận" sau một khoảng thời gian chờ cấu hình kể từ ngày đặt đơn (mặc định 3 ngày). Hệ thống giải thích độ trễ đồng bộ để Thành viên hiểu vì sao phải chờ `[ASSUMPTION]`.
- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.

#### FR-67: Xử lý Khiếu nại

CSKH tiếp nhận và phân loại Khiếu nại, tra cứu Lượt chuyển đổi và danh sách Đơn chưa quy được. Khi cần, CSKH đề xuất ghi nhận đơn thủ công. Kế toán duyệt đề xuất đó, rồi hệ thống tạo Đơn ghi nhận và Bút toán.

**Hệ quả (kiểm thử được):**
- Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate.
- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được. Khiếu nại sắp quá hạn được báo cho CSKH.

### 5.16 Khung Lĩnh vực động: Lĩnh vực, Nhà bán, Chương trình & Bộ kết nối

**Mô tả:**
- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Code không chứa tên Lĩnh vực hay Nhà bán nào. TMĐT và bốn Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.
- Mỗi Chương trình nối với hệ thống bên ngoài qua một Bộ kết nối theo giao diện chuẩn. Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) chỉ làm việc với giao diện chuẩn đó.
- Mở một Lĩnh vực hay Nhà bán mới đi qua một quy trình có checklist và người duyệt (FR-88). Thứ tự mở Lĩnh vực là quyết định vận hành, không cố định trong PRD.

**Ranh giới giữa cấu hình và code:**

| Việc | Cấu hình trong CMS | Cần phát hành phiên bản mới |
|---|---|---|
| Thêm Lĩnh vực, Ngành hàng, thuộc tính, tham số | ✔ | Chỉ khi cần kiểu dữ liệu hoặc loại tham số mới mà hệ thống chưa hỗ trợ |
| Thêm Nhà bán, Chương trình trên Mạng affiliate đã có Bộ kết nối | ✔ | |
| Thêm Nhà bán dùng link mẫu, postback, file đối soát hoặc datafeed chuẩn | ✔ (Bộ kết nối chung) | |
| Thêm Nhà bán hoặc Mạng affiliate chỉ có API riêng | | ✔ một Bộ kết nối mới; luồng lõi không đổi |
| Quy tắc hoa hồng theo mẫu có trong thư viện | ✔ | |
| Mẫu hoa hồng hoàn toàn mới | | ✔ thêm mẫu vào thư viện |

Phục vụ UJ-8 và mọi Lĩnh vực mở sau này.

**Yêu cầu chức năng:**

#### FR-84: Hồ sơ Lĩnh vực

Super Admin và Admin vận hành tạo và sửa Lĩnh vực trong CMS bằng cách điền Hồ sơ Lĩnh vực:
- **Định danh:** tên, mô tả, biểu tượng, thứ tự hiển thị, các Ngành hàng.
- **Lược đồ thuộc tính Sản phẩm:** danh sách thuộc tính và kiểu dữ liệu (văn bản, số, tiền, ngày, khoảng ngày, danh sách chọn, ảnh, video…). Mỗi thuộc tính ghi rõ có dùng để lọc, so sánh, ghép Nhóm sản phẩm tương đương hay hiện trên thẻ Sản phẩm không.
- **Tham số tìm kiếm và giá** (FR-83): tham số nào bắt buộc để có giá, ví dụ ngày, số khách, gói thuê bao; giá trị mặc định.
- **Hành động chuyển đổi** dùng trong Lĩnh vực: đơn hàng, đặt chỗ, đăng ký khóa học, thuê bao, lead, cài app…
- **Mẫu vòng đời đơn:** mốc ngày nào có nghĩa, Thời gian duyệt dự kiến tính từ mốc nào, có cho điều chỉnh sau khi duyệt không.
- **Hồ sơ pháp lý:** mức rủi ro, căn cứ, giấy tờ Nhà bán phải có trước khi quảng cáo, cảnh báo bắt buộc cho Thành viên, nhãn bổ sung cho Bài đăng, có cho dùng Social Publisher không, và quyết định Chặn / Cho phép kèm kiểm tra / Cho phép (FR-64).
- **Mẫu hiển thị:** thuộc tính nào lên thẻ Sản phẩm, Cửa hàng hoàn tiền, trang Deal; câu mô tả điều kiện hoàn tiền mặc định.
- **Chính sách hoàn tiền mặc định** của Lĩnh vực (FR-31).

**Hệ quả (kiểm thử được):**
- Mọi bề mặt người dùng (danh sách Lĩnh vực, ô tìm kiếm, bộ lọc, thẻ Sản phẩm, Cửa hàng hoàn tiền, Deal, Lịch sử giá) dựng từ Hồ sơ Lĩnh vực. Thêm một Lĩnh vực không cần phát hành phiên bản web mới.
- Hồ sơ Lĩnh vực có phiên bản. Bỏ một thuộc tính khỏi lược đồ thì thuộc tính đó bị ẩn, dữ liệu Sản phẩm đã có không bị xóa.
- Kiểu dữ liệu thuộc tính và loại tham số là một tập do hệ thống hỗ trợ. Lĩnh vực cần kiểu mới thì phải phát hành phiên bản mới.
- Lĩnh vực có Hồ sơ pháp lý ở mức Chặn không bật được Nhà bán nào.
- Thay đổi Hồ sơ pháp lý và Mẫu vòng đời đơn được ghi vào Nhật ký kiểm toán.

#### FR-80: Quản lý Nhà bán

Super Admin và Admin vận hành thêm, sửa, bật và tắt Nhà bán trong CMS. Mỗi Nhà bán có:
- tên, logo, các Lĩnh vực và Ngành hàng, bảng ánh xạ danh mục riêng của Nhà bán sang Ngành hàng;
- mẫu link để nhận diện Link gốc (tên miền, link rút gọn);
- điều kiện hoàn tiền hiển thị cho Thành viên, ví dụ "chỉ tính đơn thanh toán online", "duyệt sau ngày trả phòng";
- một hoặc nhiều Chương trình (FR-85), kèm thứ tự ưu tiên giữa các Chương trình.

**Hệ quả (kiểm thử được):**
- Thêm một Nhà bán dùng Bộ kết nối đã có (ví dụ một chiến dịch mới trên AccessTrade) chỉ cần cấu hình, không cần phát hành phiên bản mới.
- Nhà bán chỉ hiện với người dùng khi đã qua quy trình mở (FR-88), có ít nhất một Chương trình đang bật và đã đạt bộ kiểm thử attribution (FR-9).
- Tắt một Nhà bán thì Nhà bán đó bị ẩn khỏi mọi bề mặt hiển thị và ngừng sinh Link hoàn tiền mới. Việc đồng bộ chuyển đổi cho các Lượt chuyển đổi đã có vẫn tiếp tục.

#### FR-85: Chương trình và Quyền hoàn tiền

Mỗi Chương trình gắn một Nhà bán với một kênh affiliate và trỏ tới một Bộ kết nối. Mỗi Chương trình có:
- **Quyền hoàn tiền:** Cho phép, Cấm hoặc Chưa rõ, kèm bằng chứng (đoạn điều khoản, cờ "promotion method" hoặc "traffic type" của mạng, email xác nhận), ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền này đặt theo từng offer, không theo cả mạng [D-6][D-9].
- **Giới hạn điều khoản khác:** brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt phải là người trả tiền… Mỗi giới hạn có thể gắn cảnh báo hiển thị cho Thành viên.
- **Mô hình hoa hồng** (FR-87), Trần hoa hồng, tiền tệ mà kênh trả.
- cookie và quy tắc attribution;
- thời gian duyệt dự kiến, Điều kiện khả dụng (FR-25), ngưỡng và chu kỳ thanh toán của kênh;
- tham số Sub_id; bảng ánh xạ trạng thái của kênh sang Trạng thái đơn và mốc ngày (FR-22);
- Năng lực (FR-81).

**Hệ quả (kiểm thử được):**
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền. Nếu điều khoản cho phép, Nhà bán vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền" `[ASSUMPTION]`.
- Chuyển Quyền hoàn tiền sang *Cho phép* cần đính kèm bằng chứng và cần Owner duyệt. Thay đổi được ghi vào Nhật ký kiểm toán.
- Bằng chứng cũ hơn 180 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.
- Khi một Nhà bán có nhiều Chương trình đang bật, hệ thống chọn Chương trình theo thứ tự ưu tiên của Nhà bán `[ASSUMPTION: phương án khác là chọn Chương trình cho Hoàn tiền dự kiến cao nhất]`. Mỗi Lượt chuyển đổi đi qua đúng một Chương trình và lưu Chương trình đó.
- Tắt hoàn tiền của một Chương trình không ảnh hưởng tới Chương trình khác của cùng Nhà bán.

#### FR-86: Bộ kết nối theo giao diện chuẩn

Mọi trao đổi với hệ thống bên ngoài của kênh affiliate hoặc Nhà bán đi qua Bộ kết nối. Giao diện chuẩn gồm các thao tác:
- nhận diện Link gốc và lấy thông tin Sản phẩm;
- sinh Link hoàn tiền có Sub_id, kể cả link mở app;
- tìm kiếm Sản phẩm và lấy giá theo bộ tham số;
- lấy Deal, Voucher, tín hiệu xu hướng và media;
- lấy tỉ lệ Hoa hồng;
- lấy Đơn ghi nhận: kéo theo lịch, nhận postback, hoặc nhập file;
- kiểm tra sức khỏe và hạn mức.

Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Có ba loại:
- **Bộ kết nối Mạng affiliate:** làm một lần cho mỗi mạng (AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…). Mọi Nhà bán và mọi Lĩnh vực trên mạng đó dùng chung.
- **Bộ kết nối riêng:** cho Nhà bán có API riêng, ví dụ Shopee Affiliate Open API, Agoda.
- **Bộ kết nối chung:** chỉ cấu hình, không cần code. Gồm: link mẫu có chỗ chèn Sub_id; URL nhận postback chung với bảng ánh xạ trường; nhập file đối soát CSV hoặc Excel theo bảng ánh xạ cột; đọc datafeed Sản phẩm CSV hoặc XML theo bảng ánh xạ sang lược đồ thuộc tính của Lĩnh vực.

**Hệ quả (kiểm thử được):**
- Dữ liệu từ mọi Bộ kết nối được chuẩn hóa về thuật ngữ của PRD: Sản phẩm theo lược đồ Lĩnh vực, Trạng thái đơn chung, tiền tệ gốc kèm quy đổi VND.
- Thêm một Bộ kết nối mới không làm thay đổi luồng lõi.
- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng. Bộ kết nối chưa đạt thì không gắn được vào Chương trình đang bật.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.

#### FR-87: Thư viện mẫu hoa hồng

Quản lý chính sách hoặc Kế toán tạo quy tắc hoa hồng cho Chương trình bằng cách chọn mẫu và điền tham số. Thư viện có tối thiểu các mẫu M1–M13 của research domain [D-18][D-31][D-32][D-38][D-39]:
- M1 % cố định; M2 % theo Ngành hàng hoặc Sản phẩm; M3 % theo loại publisher; M4 bậc theo sản lượng;
- M5 chỉ kỳ thuê bao đầu; M6 chỉ khách mới; M7 số tiền cố định mỗi hành động; M8 kết hợp nhiều quy tắc;
- M9 cài app hoặc sự kiện trong app; M10 tạm giữ rồi duyệt; M11 duyệt sau ngày dùng dịch vụ;
- M12 ngưỡng và chu kỳ thanh toán của kênh; M13 giới hạn nguồn traffic.

**Hệ quả (kiểm thử được):**
- Hoàn tiền dự kiến (FR-7) và Bút toán Hoàn tiền đơn (FR-24) dùng cùng một quy tắc.
- Một Chương trình có nhiều quy tắc. Quy tắc cụ thể hơn thắng, theo thứ tự như FR-31.
- Mỗi quy tắc có phiên bản và ngày hiệu lực. Đổi quy tắc không sửa Lượt chuyển đổi đã có.
- Thêm một mẫu mới ngoài thư viện là thay đổi code.

#### FR-81: Năng lực Nhà bán

Năng lực được xác định cho từng Chương trình, là phần giao của ba điều kiện:
1. Bộ kết nối hỗ trợ thao tác tương ứng (FR-86).
2. Điều khoản Chương trình cho phép, ví dụ so sánh giá chỉ khi điều khoản không cấm [D-18].
3. Admin vận hành bật năng lực đó.

Năng lực Nhà bán là hợp của Năng lực các Chương trình đang bật. Danh sách năng lực:
- hoàn tiền (chỉ khi Quyền hoàn tiền là *Cho phép*);
- thông tin Sản phẩm;
- tìm kiếm và so sánh giá;
- Deal;
- Lịch sử giá và Cảnh báo giá;
- Voucher;
- Sản phẩm xu hướng và media cho Bài đăng;
- mở app;
- postback.

Mọi tính năng ở §5.2–§5.5 và §5.10–§5.11 áp dụng cho mọi Lĩnh vực. Một tính năng hiện cho một Nhà bán khi Nhà bán đó có năng lực tương ứng.

**Hệ quả (kiểm thử được):**
- Admin vận hành tắt bớt được từng năng lực.
- Nhà bán thiếu một năng lực thì tính năng đó không hiện cho Nhà bán, thay vì hiện rỗng hoặc báo lỗi. Ví dụ: Nhà bán không có thông tin Sản phẩm thì Link gốc dẫn tới Cửa hàng hoàn tiền (FR-82).
- Mọi Nhà bán đang bật có Quyền hoàn tiền *Cho phép* đều có tối thiểu Cửa hàng hoàn tiền và Link hoàn tiền.
- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).

#### FR-88: Quy trình mở Lĩnh vực, Nhà bán và Chương trình

Lĩnh vực, Nhà bán và Chương trình có vòng đời: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*. Mỗi bản ghi có một checklist sẵn sàng theo research domain (Sản phẩm 3):
1. Pháp lý Lĩnh vực (Hồ sơ pháp lý, giấy tờ Nhà bán).
2. Chương trình và kênh.
3. Quyền hoàn tiền và bằng chứng.
4. Giới hạn điều khoản khác.
5. Mô hình hoa hồng.
6. Vòng đời và thời gian duyệt.
7. Năng lực dữ liệu.
8. Tracking (Sub_id, postback, MMP).
9. Kiểm thử attribution.
10. Nội dung hiển thị và nhãn.
11. Duyệt mở.

**Hệ quả (kiểm thử được):**
- Không chuyển sang *Đang mở* khi chưa đạt mục 1 và mục 9. Mục 3 chưa có kết quả *Cho phép* thì Chương trình chỉ mở được ở dạng không hoàn tiền (FR-85).
- Ở *Thử nghiệm nội bộ*, chỉ Tài khoản quản trị và các Thành viên được chỉ định thấy Lĩnh vực hoặc Nhà bán đó.
- Chuyển sang *Đang mở* cần Owner duyệt. Mọi lần chuyển trạng thái được ghi vào Nhật ký kiểm toán, kèm bằng chứng của checklist.
- CMS có bảng so sánh các Lĩnh vực và Nhà bán ứng viên theo cùng một bộ tiêu chí: rủi ro pháp lý, Quyền hoàn tiền, đã có Bộ kết nối chưa, năng lực dữ liệu, thời gian duyệt và tiền tệ, đối thủ đã có chưa. Bảng này hỗ trợ Owner chọn thứ tự mở. Hệ thống không cố định thứ tự đó.

#### FR-68: Cấu hình tích hợp

Super Admin quản lý khóa API và thông tin xác thực của mọi Bộ kết nối (ví dụ Shopee Affiliate Open API, AccessTrade, Ecomobi, Involve Asia), các Nguồn dữ liệu, kênh thông báo và nhà cung cấp LLM. Super Admin bật hoặc tắt từng tích hợp.

**Hệ quả (kiểm thử được):**
- Thông tin xác thực được mã hóa khi lưu. Sau khi lưu, không hiển thị lại toàn bộ giá trị.
- Mỗi tích hợp có bảng sức khỏe: lần gọi thành công gần nhất, tỉ lệ lỗi 24 giờ, hạn mức còn lại.
- Khi một tích hợp lỗi liên tục quá ngưỡng, hệ thống gửi cảnh báo tới Super Admin và Admin vận hành.

#### FR-69: Tỉ lệ Hoa hồng và Trần hoa hồng

Hệ thống lưu tỉ lệ Hoa hồng theo Nhà bán, ngành và Sản phẩm, cùng Trần hoa hồng của từng Nhà bán. Dữ liệu lấy tự động từ kênh affiliate khi có, và Kế toán nhập hoặc sửa tay được.

**Hệ quả (kiểm thử được):**
- Mỗi giá trị lưu nguồn (API hoặc nhập tay), người cập nhật và thời điểm.
- Các giá trị được nhập tay quá 30 ngày được gắn nhãn "cần kiểm tra lại".

### 5.17 Chống gian lận

**Mô tả:** plan.md chưa có quy tắc chống gian lận nào. Phần này bổ sung các năng lực tối thiểu cho một hệ thống chi tiền thật `[ASSUMPTION: toàn bộ §5.17 do em đề xuất]`.

**Yêu cầu chức năng:**

#### FR-70: Phát hiện tài khoản liên kết

Hệ thống phát hiện và gắn cờ các nhóm Thành viên dùng chung Tài khoản nhận tiền, số điện thoại, hoặc dấu vết thiết bị và mạng.

**Hệ quả (kiểm thử được):**
- Hai Thành viên dùng chung một số tài khoản ngân hàng thì cả hai bị gắn cờ, và Yêu cầu chi trả của họ bị chặn cho tới khi Kiểm soát rủi ro xem xét.
- Quan hệ giới thiệu giữa các tài khoản liên kết không sinh Thưởng giới thiệu (FR-39).

#### FR-71: Quy tắc bất thường

Kiểm soát rủi ro cấu hình các quy tắc phát hiện bất thường. Ví dụ:
- số đơn mỗi ngày của một Thành viên vượt ngưỡng;
- tỉ lệ hủy cao;
- nhiều đơn giá trị lớn cùng một Sản phẩm (dấu hiệu mua để bán lại);
- Thưởng giới thiệu tăng đột biến.

**Hệ quả (kiểm thử được):**
- Mỗi lần quy tắc kích hoạt tạo một cảnh báo trong hàng đợi của Kiểm soát rủi ro, kèm bằng chứng.
- Cảnh báo không tự khóa tài khoản, trừ các quy tắc được đánh dấu "tự khóa".

#### FR-72: Khóa Thành viên

Kiểm soát rủi ro, Admin vận hành hoặc Chủ hệ thống tạm khóa hoặc khóa vĩnh viễn một Thành viên, kèm lý do.

**Hệ quả (kiểm thử được):**
- Thành viên bị khóa không tạo được Link hoàn tiền mới và không tạo được Yêu cầu chi trả. Thành viên vẫn xem được Sổ hoàn tiền và gửi được Khiếu nại.
- Khóa vĩnh viễn kèm quyết định xử lý Số dư (giữ để chi, hoặc hủy theo điều khoản) phải được Chủ hệ thống duyệt.

### 5.18 Báo cáo & Nhật ký kiểm toán

**Yêu cầu chức năng:**

#### FR-73: Dashboard vận hành

Các vai trò có Quyền xem dashboard với các chỉ số sau, lọc theo Nhà bán, ngành, kênh và khoảng thời gian:
- Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo trạng thái;
- tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại;
- **tổng nghĩa vụ chi trả** (Số dư chờ duyệt + Số dư khả dụng của mọi Thành viên);
- số tiền đã chi;
- Khiếu nại đang mở;
- sức khỏe tích hợp.

**Hệ quả (kiểm thử được):**
- Dashboard tự cập nhật ít nhất mỗi giờ.
- Người xem báo cáo không thấy dữ liệu cá nhân trên dashboard.

#### FR-74: Báo cáo tài chính và thuế

Kế toán xuất được:
- báo cáo chi trả theo Thành viên, theo tháng và theo năm (họ tên, số tiền, ngày chi);
- báo cáo Hoa hồng theo kênh affiliate;
- báo cáo Bút toán Điều chỉnh.

**Hệ quả (kiểm thử được):**
- Báo cáo chi trả theo năm đủ để tính nghĩa vụ thuế, nếu luật sư hoặc kế toán xác nhận có nghĩa vụ đó (§13 Q2).
- Báo cáo khấu trừ thuế theo tháng và theo năm khi FR-89 đang bật: Thành viên, số tiền chi, số đã khấu trừ, ngày chi.

#### FR-75: Nhật ký kiểm toán

Hệ thống ghi Nhật ký kiểm toán cho mọi thao tác sau:
- duyệt bài, đăng bài, gỡ bài;
- xác minh, phê duyệt và ghi nhận chi trả;
- tạo hoặc duyệt Bút toán Điều chỉnh;
- soạn, duyệt hoặc trả lại Chính sách;
- thay đổi cấu hình, tích hợp, Vai trò hoặc Quyền;
- khóa hoặc mở Thành viên;
- xem Tài khoản nhận tiền đầy đủ;
- xuất file có dữ liệu cá nhân.

**Hệ quả (kiểm thử được):**
- Mỗi bản ghi gồm người thực hiện, Vai trò, thời điểm, đối tượng, giá trị trước và sau (dữ liệu nhạy cảm được che), và địa chỉ IP.
- Không vai trò nào sửa hay xóa được Nhật ký kiểm toán.
- Nhật ký được lưu ít nhất 5 năm `[ASSUMPTION]`.

## 6. Yêu cầu phi chức năng xuyên suốt

- **NFR-1 Hiệu năng:**
  - Chuyển đổi link (FR-5 đến FR-8): p95 ≤ 3 giây từ lúc dán link tới lúc thẻ tóm tắt hiển thị đủ.
  - Tìm kiếm đa sàn: kết quả đầu tiên p95 ≤ 2 giây; toàn bộ trong ≤ 6 giây hoặc báo quá thời gian cho từng Nhà bán.
  - Trang Deal: tải lần đầu ≤ 2,5 giây trên mạng 4G `[ASSUMPTION]`.
- **NFR-2 Độ tươi dữ liệu:**
  - Giá Deal đang hiển thị được kiểm tra lại ít nhất mỗi 15 phút.
  - Đơn được đồng bộ ít nhất mỗi 2 giờ cho mỗi kênh affiliate, trong giới hạn tần suất của kênh `[ASSUMPTION]`.
  - Mọi giá hiển thị đều kèm thời điểm cập nhật.
- **NFR-3 Sẵn sàng:**
  - Web cho Thành viên đạt 99,5% mỗi tháng.
  - Một Nhà bán hoặc một Nguồn dữ liệu lỗi không làm hỏng chức năng của các Nhà bán khác.
- **NFR-4 Chính xác tiền:**
  - Mọi số tiền tính bằng số nguyên đồng.
  - Mọi thay đổi Sổ hoàn tiền là Bút toán thêm vào; không sửa hay xóa Bút toán cũ.
  - Xử lý lặp cùng một sự kiện đồng bộ không làm đổi số dư.
  - Mỗi ngày có tác vụ đối chiếu: tổng Bút toán phải khớp tổng số dư.
- **NFR-5 Bảo mật:**
  - Tài khoản nhận tiền, số điện thoại và thông tin xác thực tích hợp được mã hóa khi lưu.
  - Mọi kết nối dùng HTTPS.
  - Tài khoản quản trị bắt buộc xác thực hai lớp.
  - Mặc định hiển thị dữ liệu nhạy cảm ở dạng che. Chỉ vai trò có Quyền mới xem được bản đầy đủ, và mỗi lần xem được ghi Nhật ký kiểm toán.
- **NFR-6 Quan sát hệ thống:**
  - Mọi lần gọi hệ thống bên ngoài được ghi log, có mã tương quan.
  - Có cảnh báo khi tích hợp lỗi, khi đồng bộ đơn trễ quá 2 chu kỳ, hoặc khi đối chiếu số dư lệch.
- **NFR-7 Quy mô:**
  - Thiết kế cho 100.000 Thành viên và 50.000 Đơn ghi nhận mỗi tháng trong năm đầu mà không phải thiết kế lại `[ASSUMPTION]`.
- **NFR-8 Khả dụng trên thiết bị:**
  - Web cho Thành viên ưu tiên giao diện di động, cài được dạng PWA, có chế độ sáng và tối.
  - Đáp ứng WCAG 2.1 mức AA cho các luồng chính: chuyển đổi link, Sổ hoàn tiền, Yêu cầu chi trả.
- **NFR-9 Ngôn ngữ và thời gian:**
  - Giao diện tiếng Việt.
  - Tiền hiển thị theo định dạng VND.
  - Múi giờ Asia/Ho_Chi_Minh cho mọi mốc thời gian và Kỳ hiệu lực.
- **NFR-10 Tuân thủ giới hạn bên ngoài:**
  - Hệ thống không bao giờ vượt hạn mức gọi API hay hạn mức đăng bài của hệ thống bên ngoài. Khi chạm hạn mức, việc gọi được xếp hàng chờ, không bị bỏ.
- **NFR-11 Mở rộng theo Lĩnh vực:**
  - Code không chứa tên Lĩnh vực, Nhà bán hay Chương trình nào. Mọi thứ đó là dữ liệu khai báo.
  - Thêm Lĩnh vực, Nhà bán hoặc Chương trình mới chỉ cần cấu hình, khi Nhà bán đi qua Bộ kết nối đã có hoặc Bộ kết nối chung. Trường hợp cần code đúng như bảng ranh giới ở §5.16.
  - Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) không phải sửa khi thêm Lĩnh vực, Nhà bán, Chương trình hoặc Bộ kết nối.
  - Hệ thống chạy ổn với ít nhất 200 Nhà bán đang bật `[ASSUMPTION]`.

## 7. Tuân thủ & ràng buộc pháp lý

Nền tảng chi tiền thật cho người dùng công khai, nên các ràng buộc sau là yêu cầu chứ không phải khuyến nghị. Căn cứ chi tiết nằm ở research §4. Mục này không phải tư vấn pháp lý.

- **Không phải ví điện tử.** Theo quyết định của anh, nền tảng chỉ có Sổ hoàn tiền: không nạp tiền, không chuyển tiền giữa Thành viên, không thanh toán. Chủ hệ thống chi tiền bằng chuyển khoản ngân hàng. Thiết kế này giảm rủi ro bị coi là ví điện tử theo NĐ 52/2024 [37]. `[NOTE FOR PM: research vẫn khuyên hỏi luật sư về việc giữ "số dư phải trả" cho người dùng trước khi chi tiền thật; xem §13 Q2.]`
- **Dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025, hiệu lực 2026-01-01).** Số tài khoản ngân hàng có phải dữ liệu nhạy cảm hay không đang có nguồn mâu thuẫn: danh mục trong văn bản không nêu tên "số tài khoản" [93], nhưng nguồn thứ cấp gộp nó vào "thông tin tài khoản" [40][96]. PRD xử lý theo hướng thận trọng, coi đây là dữ liệu nhạy cảm. Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ [40]. Yêu cầu kéo theo:
  - có văn bản đồng ý xử lý dữ liệu (FR-1);
  - mã hóa và che dữ liệu (NFR-5);
  - ghi nhật ký mỗi lần xem dữ liệu (FR-75);
  - Thành viên tải được và yêu cầu xóa được dữ liệu của mình (FR-4);
  - đồng ý tách theo từng mục đích, không đánh dấu sẵn (FR-1) [94];
  - thông báo vi phạm dữ liệu trong 72 giờ [95];
  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`;
  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A).
- **Luật TMĐT 122/2025 (hiệu lực 01/07/2026) và NĐ 248/2026.**
  - Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh.
  - Có quy trình gỡ link và nội dung vi phạm khi có yêu cầu (FR-65).
  - Không quảng bá kinh doanh đa cấp không phép.
  - Việc nền tảng có phải đăng ký và có pháp nhân hay không còn chưa rõ (§13 Q3) [34][35].
  - **Điều 25 (định danh điện tử).** Bên tạo link hoặc mã giới thiệu cho người tiếp thị liên kết phải xác thực điện tử danh tính người đó trước khi cấp link [89][33]. Cục TMĐT coi đây là điều kiện bắt buộc [91]. Nếu Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu cho người khác (FR-8, FR-38, FR-53), nền tảng có thể bị coi là bên cung cấp dịch vụ và phải eKYC Thành viên. Đây là suy luận, chưa nguồn nào bàn tới. Anh đã quyết định chưa làm eKYC (2026-11-18): Thành viên đăng ký bằng số điện thoại hoặc email như bình thường (FR-1). `[NOTE FOR PM: rủi ro R-18; xem lại trước khi ra mắt công khai, §13 Q21.]`
- **Đa cấp (NĐ 40/2018, sửa bởi NĐ 18/2023).** Quan hệ giới thiệu chỉ một cấp, không thu phí, không dùng điểm hay token (FR-33) [38][39].
- **Quảng cáo.**
  - Không dùng "nhất" hay "rẻ nhất" khi không có tài liệu chứng minh (FR-18, FR-51) [41].
  - Mọi Bài đăng có Nhãn bắt buộc (FR-52) [71].
  - Loại các ngành có quy định quảng cáo riêng khỏi Social Publisher (FR-49) [72].
  - Video và ảnh của shop được dùng lại nguyên bản và ghi nguồn (FR-78). Research làm mới (2026-11-18) xác nhận rủi ro:
    - Lazada cấm dùng nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) và chỉ cho dùng tài liệu do Lazada cung cấp, không được chỉnh sửa (khoản 56) [16].
    - Ảnh chụp được bảo hộ bản quyền tự động [88][77].
    - Meta giảm phân phối toàn trang với tài khoản đăng lại nhiều lần nội dung của người khác; TikTok không đưa nội dung không nguyên bản lên For You [69][86].

    Anh giữ quyết định dùng lại (2026-11-18). Hệ thống phải tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH, và gắn cờ cảnh báo với Nhà bán đã biết là cấm (FR-78, §13 Q16).
- **AI (Luật 134/2025, NĐ 142/2026).** Nội dung có AI tham gia phải gắn nhãn (FR-52) [74][75].
- **Lĩnh vực có quy định riêng.** Mỗi Lĩnh vực mới phải có Hồ sơ pháp lý trước khi mở (FR-84, FR-88). Danh sách Lĩnh vực và Ngành hàng bị chặn mặc định lấy theo research domain (FR-64). Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung, và Điều 20 yêu cầu giấy tờ của Nhà bán với sản phẩm đặc biệt [D-40][D-41].
- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. NĐ 253/2026 (hiệu lực 2026-07-01) yêu cầu khấu trừ 10% với khoản chi cho cá nhân từ 5 triệu đồng/lần trở lên [44][98]. Chưa có hướng dẫn nào nói tiền hoàn là thu nhập hay là chiết khấu (§13 Q2). Hệ thống làm sẵn năng lực khấu trừ, mặc định tắt (FR-89), và không chia nhỏ lệnh chi để né ngưỡng. Hệ thống phải xuất được dữ liệu phục vụ thuế (FR-74).
- **Điều khoản chương trình affiliate.**
  - Lazada yêu cầu cashback phải được duyệt rõ ràng [16]. Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].
  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình, mặc định *Chưa rõ* (FR-85).
  - Hệ thống phải tắt được hoàn tiền cho từng Chương trình mà không ảnh hưởng tới các Chương trình khác. Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách.

## 8. Nền tảng

- **Web cho Thành viên:** ưu tiên giao diện di động, cài được dạng PWA ("Thêm vào màn hình chính"), dùng được trên trình duyệt máy tính.
- **CMS:** ứng dụng web riêng, tách khỏi web cho Thành viên, ưu tiên màn hình máy tính.
- **App gốc iOS và Android:** không có trong bản phát hành đầu `[ASSUMPTION: plan chỉ nói mã nguồn "sẵn sàng đóng gói"]`.

## 9. Phạm vi phát hành

### 9.1 Trong phạm vi

Theo quyết định của anh, **mọi tính năng trong plan.md đều thuộc bản phát hành đầu**. Không tách MVP.
- Trụ cột 1: §5.2.
- Trụ cột 2: §5.3.
- Trụ cột 3: §5.4.
- Trụ cột 4 — Social Publisher: §5.5.
- Tài khoản và Sổ hoàn tiền: §5.1, §5.6, §5.7.
- Dịch vụ chính sách và Giới thiệu: §5.8, §5.9.
- Lịch sử giá, Cảnh báo giá, Voucher: §5.10, §5.11.
- Thông báo: §5.12.
- CMS đầy đủ: §5.13–§5.18.
- Khung Lĩnh vực động: Hồ sơ Lĩnh vực, Nhà bán, Chương trình, Bộ kết nối, Thư viện mẫu hoa hồng, Năng lực Nhà bán, Cửa hàng hoàn tiền, quy trình mở (FR-80 đến FR-88). Mọi trụ cột áp dụng cho mọi Lĩnh vực, theo Năng lực Nhà bán.
- Dữ liệu khởi tạo lúc ra mắt: Lĩnh vực TMĐT với bốn Sàn TMĐT (Shopee, TikTok Shop, Lazada, Tiki). Các Lĩnh vực và Nhà bán khác được mở dần qua quy trình FR-88, không cần phát hành phiên bản mới. Mở cái nào trước là quyết định vận hành (§13 Q19).

**Thứ tự phụ thuộc kỹ thuật** (không phải thứ tự phát hành; tài liệu chia epic có thể dùng):
1. Tài khoản, Vai trò và Nhật ký kiểm toán.
2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối đầu tiên, Dịch vụ chính sách.
3. Chuyển đổi link, đồng bộ đơn, Sổ hoàn tiền.
4. Các tính năng còn lại.

`[NOTE FOR PM: research khuyên chỉ làm Trụ cột 1 trước (R1) và lùi so sánh giá, flash sale, Tiki, Social Publisher. Anh đã chọn làm tất cả. Các rủi ro liên quan nằm ở §10, và sẽ quay lại nếu tiến độ hoặc kết quả kiểm thử attribution không đạt.]`

### 9.2 Ngoài phạm vi bản phát hành đầu

- App gốc iOS và Android (§8).
- Tích hợp API ngân hàng hay cổng chi hộ để chi tiền tự động. Bản đầu chuyển khoản thủ công.
- Đăng bài TikTok qua API. Bản đầu tải về để đăng tay, chờ xác minh Content Posting API cho tài khoản VN.
- Chi trả qua MoMo hoặc ví điện tử khác `[ASSUMPTION: anh chỉ nhắc tài khoản ngân hàng; plan có nhắc MoMo]`.
- Tiện ích trình duyệt (browser extension) tự chèn hoàn tiền.
- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).

## 10. Rủi ro & giảm thiểu

| # | Rủi ro | Mức | Giảm thiểu trong PRD |
|---|---|---|---|
| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, thu hồi Hoa hồng hoặc khóa tài khoản API | Cao | Hỏi bằng văn bản từng chương trình trước khi ra mắt (§13 Q1); tắt hoàn tiền theo từng Nhà bán qua Chính sách (§7); xử lý thu hồi (FR-26) |
| R-2 | Mức hoàn mỗi đơn nhỏ vì Trần hoa hồng (Shopee khoảng 30k, Lazada 30–60k), làm thông điệp kém hấp dẫn | Cao | Hiển thị trung thực Hoàn tiền dự kiến và trần (FR-7); dùng Dịch vụ chính sách để khuyến mại theo ngành có Hoa hồng cao (FR-32) |
| R-3 | Không có nguồn flash sale chính thức; Nguồn dữ liệu dễ gãy; Shopee chặn cào | Cao | Nhiều Nguồn dữ liệu cùng theo dõi sức khỏe (FR-11, FR-68); nhập Deal thủ công (FR-15); Deal tự ẩn khi sai (FR-14) |
| R-4 | Mất attribution khi mở app Nhà bán | Cao | Bộ kiểm thử attribution là điều kiện phát hành (FR-9) |
| R-5 | Ghép Nhóm sản phẩm tương đương sai, làm so sánh giá gây hiểu lầm | Cao | Ngưỡng độ tin cậy và xác nhận thủ công (FR-19); có chỉ số chất lượng (SM-8) |
| R-6 | Tiki không có kênh affiliate, nên không hoàn tiền được cho đơn Tiki | Trung bình | Tiki vẫn có trong so sánh giá và Deal. Hoàn tiền Tiki bằng 0 cho tới khi có kênh (§13 Q5) |
| R-7 | Gian lận: tài khoản ảo, tự giới thiệu, mua để bán lại | Cao | §5.17 |
| R-8 | Rò rỉ dữ liệu Tài khoản nhận tiền | Cao | NFR-5, FR-75, che dữ liệu, Quyền tối thiểu |
| R-9 | Dòng tiền: Chủ hệ thống chi trước khi kênh affiliate trả, hoặc bị thu hồi sau khi đã chi | Trung bình | Điều kiện khả dụng cấu hình được (FR-25); Số dư âm được bù dần (FR-26); dashboard nghĩa vụ chi trả (FR-73) |
| R-10 | Phạm vi lớn ngay từ đầu, kéo dài thời gian ra mắt | Cao | Thứ tự phụ thuộc ở §9.1; tắt được từng tính năng theo cấu hình `[ASSUMPTION]` |
| R-11 | Tài khoản MXH bị hạ hiển thị hoặc khóa vì đăng tự động | Trung bình | Bắt buộc duyệt bài (FR-54); giới hạn số bài mỗi ngày (FR-55) |
| R-13 | Dùng lại video của shop bị Nhà bán, shop hoặc nền tảng MXH coi là vi phạm (bản quyền, điều khoản affiliate, nội dung không nguyên bản bị giảm phân phối). Research làm mới xác nhận Lazada cấm rõ ràng [16] | Cao | Không chỉnh sửa media, ghi nguồn (FR-78); tắt được theo từng Nhà bán hoặc kênh; gỡ hàng loạt theo media (FR-65); hỏi điều khoản (§13 Q16) |
| R-14 | Gợi ý Sản phẩm xu hướng kém chính xác vì tín hiệu bán hàng của một số Nhà bán không đầy đủ (Lazada không có lượng bán, Tiki chưa có nguồn) [100] | Trung bình | Hiển thị lý do gợi ý và nhãn "tín hiệu hạn chế" (FR-77); tự lưu ảnh chụp lượng bán; Admin vận hành chỉnh trọng số, ghim hoặc loại Sản phẩm |
| R-15 | Lĩnh vực mới có điều khoản cashback, tracking, thời gian duyệt và dữ liệu giá khác nhau theo từng Chương trình; nhiều điều khoản phải đăng nhập mới đọc được | Trung bình | Quyền hoàn tiền mặc định *Chưa rõ* (FR-85); checklist và người duyệt trước khi mở (FR-88); Năng lực chỉ bật khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-9) |
| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Thứ tự phụ thuộc ở §9.1: dựng khung trước, rồi cắm bốn Sàn TMĐT vào như dữ liệu khởi tạo đầu tiên; Bộ kết nối chung giảm số Bộ kết nối phải viết (FR-86) |
| R-17 | Lược đồ khai báo không đủ cho một Lĩnh vực mới (kiểu dữ liệu, loại tham số hoặc mẫu hoa hồng chưa có) | Thấp | Ranh giới cấu hình và code ghi rõ ở §5.16; bổ sung kiểu hoặc mẫu là một lần phát hành nhỏ, không đụng luồng lõi |
| R-18 | Nền tảng bị coi là bên cung cấp dịch vụ tiếp thị liên kết theo Luật 122/2025 Điều 25 vì Thành viên chia sẻ link hoặc mã, trong khi chưa eKYC Thành viên | Trung bình | Anh chấp nhận rủi ro ở bản đầu (§7). Hỏi luật sư (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89] |
| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải | Trung bình | FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi (§13 Q2) |
| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18) | Trung bình | Chạy Refresh trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |

## 11. Chỉ số thành công

*Các mục tiêu số dưới đây đều là `[ASSUMPTION]`, cần anh chốt.*

**Chính**
- **SM-1: Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên.** Mục tiêu 1.000 đơn/tháng ở tháng thứ 6 sau ra mắt. Đo FR-8, FR-20, FR-21.
- **SM-2: Doanh thu giữ lại ròng.** Định nghĩa: Hoa hồng đã duyệt − phần chia cho Thành viên − Thưởng giới thiệu và khuyến mại. Mục tiêu: dương và vượt chi phí vận hành từ tháng thứ 6. Đo FR-24, FR-31 đến FR-33.

**Phụ**
- **SM-3: Tỉ lệ attribution.** Định nghĩa: số đơn có Sub_id Thành viên chia cho số đơn mà Thành viên tự báo (qua Khiếu nại cộng đơn ghi nhận). Mục tiêu ≥ 95%. Đo FR-9, FR-21.
- **SM-4: Thời gian xử lý Yêu cầu chi trả.** Đo từ Mới tới Đã chuyển. Mục tiêu p90 ≤ 3 ngày làm việc. Đo FR-29.
- **SM-5: Thành viên quay lại hằng tuần.** Tỉ lệ WAU/MAU ≥ 25%. Đo §5.3, §5.10.
- **SM-6: Tỉ lệ Khiếu nại "đơn không được ghi nhận" hợp lệ** trên tổng Đơn ghi nhận ≤ 2%. Đo FR-20, FR-21.
- **SM-7: Hoa hồng trung bình mỗi Bài đăng** theo Kênh MXH. Theo dõi xu hướng, chưa đặt mục tiêu. Đo FR-56.
- **SM-8: Độ chính xác của Nhóm sản phẩm tương đương được hiển thị** (vượt ngưỡng tin cậy hoặc đã có người duyệt) ≥ 95% precision trên bộ mẫu kiểm thử. Độ phủ, tức tỉ lệ Sản phẩm có ít nhất một nhóm được hiển thị, được theo dõi nhưng chưa đặt mục tiêu. Đo FR-19. Research ghi nhận mô hình tốt nhất trên benchmark chỉ đạt 0,64–0,89 F1 trên toàn bộ cặp [104], nên mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp.
- **SM-9: Tỉ lệ Deal sai khi bấm.** Định nghĩa: Deal đã hết hoặc giá lệch quá ngưỡng ở thời điểm người dùng bấm. Mục tiêu ≤ 5%. Đo FR-14.

**Chỉ số đối trọng (không tối ưu các chỉ số này)**
- **SM-C1: Tỉ lệ chia trung bình.** Tăng Tỉ lệ chia để kéo đăng ký sẽ ăn vào SM-2. Đối trọng của SM-1.
- **SM-C2: Số Bài đăng mỗi ngày mỗi kênh.** Tối ưu số lượng bài dẫn tới bị coi là spam và bị khóa kênh. Đối trọng của SM-7.
- **SM-C3: Tỉ lệ đơn bị hủy hoặc bị kênh affiliate gắn cờ gian lận.** Tăng trưởng nhờ gian lận làm hỏng quan hệ với Nhà bán. Đối trọng của SM-1.
- **SM-C4: Số lượt giới thiệu.** Một chiến dịch giới thiệu làm phình số tài khoản ảo. Đối trọng của SM-1, SM-5.
- **SM-C5: Số Deal hiển thị.** Nhiều Deal nhưng sai thì phản tác dụng. Đối trọng của SM-5, đi kèm SM-9.
- **SM-C6: Độ phủ ghép nhóm.** Hạ ngưỡng tin cậy để tăng độ phủ sẽ làm giảm precision. Đối trọng của SM-8.

## 12. Ghi chú về addendum

Các phần sau nằm trong [addendum.md](addendum.md):
- ngăn xếp công nghệ trong plan;
- tuyến dữ liệu theo từng Nhà bán;
- cơ chế deeplink;
- cách mã hóa Sub_id;
- giới hạn API cụ thể;
- khuyến nghị cắt phạm vi của research mà anh không chọn.

## 13. Câu hỏi còn mở

1. **Điều khoản cashback của Shopee, Lazada, AccessTrade và Ecomobi.** Các chương trình có cho phép chia Hoa hồng cho người mua không? Cần văn bản trước khi ra mắt. *(chặn ra mắt)*
2. **Thuế và tính chất pháp lý của khoản chi hoàn tiền.** Tiền hoàn có phải là thu nhập phải khấu trừ 10% khi chi từ 5 triệu/lần theo NĐ 253/2026 không [44][98]? Nếu có, nhiều Yêu cầu chi trả trong cùng ngày có phải gộp lại để tính ngưỡng không? "Số dư phải trả" có bị coi là ví không (research chưa thấy văn bản sửa NĐ 52/2024 [97])? Cần luật sư hoặc kế toán. *(chặn bật FR-89 và chặn chi tiền thật)*
3. **Phân loại nền tảng theo Luật 122/2025 và NĐ 248/2026.** Nền tảng có cần pháp nhân và đăng ký không? *(chặn ra mắt)*
4. **Cách ghép Nhóm sản phẩm tương đương** giữa các Nhà bán. Research làm mới đã gợi ý cách làm (D6f, addendum §B). Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn chất lượng Trụ cột 3)*
5. **Kênh affiliate cho Tiki năm 2026** (AccessTrade? CityAds?), tỉ lệ Hoa hồng của Tiki.
6. **Cơ chế mở app Nhà bán mà giữ được attribution.** Cần kiểm thử bằng đơn thật (FR-9).
7. **Trần hoa hồng Shopee hiện hành** và bảng tỉ lệ theo ngành. Cần xem dashboard affiliate.
8. **Nguồn Deal flash sale** chấp nhận được về rủi ro kỹ thuật và điều khoản.
9. **Tài khoản nhận tiền bắt buộc ngay khi đăng ký** có làm giảm tỉ lệ hoàn tất đăng ký không? Phương án khác: bắt buộc trước Yêu cầu chi trả đầu tiên. *(quyết định của anh đang là bắt buộc ngay khi đăng ký)*
10. **Ngưỡng chi trả tối thiểu, phí chuyển khoản** (ai chịu), tần suất chi (theo yêu cầu hay theo lịch cố định).
11. **Page affiliate có bị coi là "người có ảnh hưởng"** theo Luật Quảng cáo 75/2025 không.
12. **Rủi ro pháp lý khi đưa ra nhận định giá** gắn với một shop cụ thể (FR-43).
13. **TikTok Content Posting API** có mở cho tài khoản VN không.
14. **Biên tập viên là cộng tác viên bên ngoài** có được trả thù lao theo hiệu quả Bài đăng không? Nếu có, cần thêm năng lực tính thù lao.
15. **Xử lý Số dư khi khóa vĩnh viễn hoặc khi Thành viên không hoạt động lâu.** Có thời hạn hết hiệu lực của Số dư không?
16. **Quyền dùng lại video và ảnh của shop.** Lazada: đã rõ là cấm khi chưa được phép (khoản 43(6)) [16]. Shopee, TikTok Shop, AccessTrade, Ecomobi: chưa đọc được toàn văn điều khoản; không tìm thấy điều khoản nào cấp quyền này. Có cần xin phép shop không? *(anh đã quyết định vẫn bật FR-78; câu trả lời quyết định có tắt theo từng Nhà bán không)*
17. **Tín hiệu xu hướng theo Nhà bán.** Đã trả lời một phần: Lazada qua AccessTrade không có lượng bán, Tiki chưa có Nguồn dữ liệu [100]. Còn mở: căn cứ xếp hạng của `/v1/top_products` (AccessTrade) [101], và có nguồn chính thức nào cho bảng xếp hạng ngành trên sàn không.
18. **Điều khoản của từng Chương trình ngoài TMĐT.** Research domain (2026-11-18) đã dựng khung và khảo sát ví dụ. Còn thiếu điều khoản cashback, Sub_id và postback của các chương trình phải đăng nhập mới đọc được (Klook, Trip.com, Booking.com qua CJ, các chương trình trên Impact, chiến dịch AccessTrade). Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. *(chặn mở từng Chương trình, không chặn xây khung)*
19. **Lĩnh vực và Nhà bán nào mở sau TMĐT, theo thứ tự nào.** Đây là quyết định vận hành, dùng bảng so sánh ở FR-88. Research domain gợi ý một thứ tự ví dụ (Sản phẩm 4), không ràng buộc PRD.
20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API và phải giữ nguyên thứ hạng [D-18][D-19]. Các Nhà bán du lịch khác chưa rõ.
21. **Luật 122/2025 Điều 25.** Khi Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu, nền tảng có phải là "bên cung cấp dịch vụ tiếp thị liên kết" và phải eKYC Thành viên không? Cần luật sư. *(không chặn xây dựng; xem lại trước khi ra mắt công khai)*
22. **Tour trọn gói và Điều 40 Luật Du lịch.** Quảng bá tour trọn gói bằng link hoàn tiền có bị coi là "đại lý lữ hành", phải đăng ký kinh doanh và có hợp đồng đại lý không [D-49]? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)*

## 14. Chỉ mục giả định

- §2.3: Các hành trình UJ-1 đến UJ-7 do em soạn từ plan, chưa được kể lại từ phiên thật.
- §4.1, FR-8: Link Khách bấm mang mã Chủ hệ thống, không có Sub_id, nên Khách không được hoàn tiền.
- §4.2: Super Admin không có quyền phê duyệt chi trả.
- §4.2, FR-29: Quyền "duyệt rút tiền" chuyển từ Admin vận hành sang luồng Kế toán xác minh → Chủ hệ thống phê duyệt.
- §4.2: Thêm ba vai trò mới: Quản lý chính sách, CSKH, Kiểm soát rủi ro.
- §4.2: Có "chế độ đội nhỏ" cho phép Owner duy nhất tự duyệt Chính sách, mỗi lần đều ghi Nhật ký kiểm toán.
- §4.3: Không tích hợp API ngân hàng; có nhà cung cấp SMS/OTP và email; Zalo có thể dùng tin mẫu trả phí.
- FR-1: Đăng nhập Google phải bổ sung số điện thoại trước khi khai Tài khoản nhận tiền.
- FR-2: Tên chủ tài khoản không khớp họ tên thì Yêu cầu chi trả đầu tiên sang xác minh thủ công.
- FR-3: Thời gian chờ 48 giờ sau khi đổi Tài khoản nhận tiền.
- FR-7: Làm tròn xuống tới 100đ.
- FR-18: Thay huy hiệu "RẺ NHẤT TẠI…" bằng câu có phạm vi và thời điểm.
- FR-25: Điều kiện khả dụng mặc định là "kênh affiliate đã duyệt".
- FR-26: Số dư khả dụng được phép âm và được bù dần.
- FR-28: Ngưỡng chi trả tối thiểu 50.000đ.
- FR-33: Thưởng giới thiệu trích từ phần Chủ hệ thống giữ lại.
- FR-33: Quan hệ giới thiệu chỉ một cấp.
- FR-38: Link giới thiệu được ghi nhớ 7 ngày.
- FR-41: Lịch sử giá giữ ít nhất 180 ngày.
- FR-76: Biên tập viên chỉ tạo được Bài đăng trong Ngành phụ trách; Admin vận hành tắt được giới hạn này cho từng người.
- FR-77: Danh sách Sản phẩm xu hướng làm mới ít nhất mỗi 6 giờ.
- FR-79: Thời gian nghỉ đăng lại mặc định 14 ngày; ngưỡng giảm giá để gợi ý lại là 10%.
- UJ-8: Hoàn tiền đặt phòng được duyệt sau ngày trả phòng (ví dụ minh họa).
- §7: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn.
- NFR-11: Ít nhất 200 Nhà bán đang bật.
- FR-43: Bỏ cách gọi "Bóc phốt sale ảo".
- FR-44: Tối đa 20 Cảnh báo giá đang hoạt động; tự hết hạn sau 90 ngày.
- FR-45: Gửi Cảnh báo giá trong 30 phút.
- FR-61: Chỉ Vai trò Chủ hệ thống có hai quyền phê duyệt (chi trả, Chính sách).
- FR-66: Chờ 3 ngày trước khi gửi được Khiếu nại "đơn không được ghi nhận".
- §5.17: Toàn bộ phần chống gian lận do em đề xuất.
- FR-75: Lưu Nhật ký kiểm toán 5 năm.
- NFR-1: Trang Deal tải ≤ 2,5 giây trên 4G.
- NFR-2: Đồng bộ đơn ít nhất mỗi 2 giờ.
- NFR-7: Quy mô 100.000 Thành viên và 50.000 đơn mỗi tháng.
- §8: Không có app gốc trong bản phát hành đầu.
- §9.2: Không chi trả qua MoMo.
- §10 R-10: Tắt được từng tính năng theo cấu hình.
- §11: Mọi mục tiêu số của chỉ số thành công.
- FR-7: Mẫu hoa hồng theo bậc dùng bậc thấp nhất khi ước tính Hoàn tiền dự kiến.
- FR-85: Chương trình chưa có Quyền hoàn tiền *Cho phép* vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền".
- FR-85: Bằng chứng Quyền hoàn tiền cũ hơn 180 ngày cần kiểm tra lại.
- FR-85: Khi Nhà bán có nhiều Chương trình, chọn theo thứ tự ưu tiên do Admin vận hành đặt.
- FR-89: Cảnh báo khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng vượt ngưỡng khấu trừ.
