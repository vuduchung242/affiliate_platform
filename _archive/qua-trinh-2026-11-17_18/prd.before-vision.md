---
title: Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
status: final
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

Người mua sắm online ở Việt Nam đang chia thời gian giữa bốn sàn: Shopee, TikTok Shop, Lazada và Tiki. Lúc ra mắt, nền tảng có ba sàn đầu; Tiki chỉ được thêm khi có Chương trình affiliate (§9.1). Người mua thấy sản phẩm ở một nơi nhưng không biết sàn khác có rẻ hơn không. Họ bỏ lỡ flash sale. Và họ không nhận lại được gì từ khoản hoa hồng affiliate mà người giới thiệu sản phẩm vẫn được trả. Nền tảng này gộp ba giá trị vào một chỗ:
- **Dán link nhận hoàn tiền:** biết ngay mua qua link này sẽ được hoàn bao nhiêu.
- **Săn deal "Deal chồng Deal":** Giá deal của Nhà bán trừ thêm tiền hoàn.
- **So sánh giá đa Nhà bán:** tìm nơi bán có Giá sau hoàn thấp nhất.

Trụ cột thứ tư, **Social Publisher**, kéo traffic từ mạng xã hội về. Biên tập viên được hệ thống gợi ý Sản phẩm xu hướng trong ngành mình phụ trách, viết review với AI hỗ trợ, rồi đăng lên Fan Page và Instagram sau khi được duyệt.

Nền tảng **không gắn cứng vào lĩnh vực nào**. Lĩnh vực là dữ liệu khai báo trong CMS, không phải code; TMĐT chỉ là Lĩnh vực được khai báo đầu tiên. Khi một ngành bất kỳ có chương trình affiliate, đội vận hành làm bốn việc trong CMS:
1. Khai báo Lĩnh vực bằng một Hồ sơ Lĩnh vực: thuộc tính Sản phẩm, tham số giá, Hành động chuyển đổi, vòng đời đơn, ràng buộc pháp lý.
2. Khai báo Nhà bán.
3. Khai báo Chương trình (Nhà bán đi qua kênh affiliate nào, điều khoản ra sao) và trỏ nó tới một Bộ kết nối.
4. Chạy checklist mở và kiểm thử attribution, rồi bật.

Nếu Nhà bán đi qua một Mạng affiliate đã có Bộ kết nối, hoặc dùng cơ chế chuẩn mà Bộ kết nối chung đọc được (link mẫu, postback, file đối soát, datafeed), toàn bộ việc này không cần phát hành phiên bản mới. Chỉ khi Nhà bán có hệ thống riêng chưa có Bộ kết nối mới phải viết thêm một Bộ kết nối theo giao diện chuẩn, và luồng lõi vẫn không đổi (§5.16, NFR-11). Cả bốn trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.

Doanh thu đến từ hoa hồng affiliate mà Chủ hệ thống nhận được qua các tài khoản affiliate của mình. Một phần hoa hồng, xác định theo Chính sách có hiệu lực, được ghi vào Sổ hoàn tiền của Thành viên. Chủ hệ thống chuyển khoản trực tiếp số tiền đó tới Tài khoản nhận tiền của Thành viên, hằng tháng theo Kỳ chi trả. Nền tảng **không phải ví điện tử**: Thành viên không nạp tiền, không chuyển tiền cho nhau, không thanh toán qua nền tảng.

Ngay từ đầu, đây là một hệ thống vận hành bởi nhiều người. Có CMS đa vai trò cho nội dung, deal, bài mạng xã hội, đối soát và chi trả. Có Dịch vụ chính sách riêng để thay đổi tỉ lệ hoàn tiền và thưởng giới thiệu theo từng kỳ mà không phải sửa code. Mọi thao tác chạm tới tiền hoặc nội dung công khai đều cần người duyệt và được ghi vào Nhật ký kiểm toán.

## 2. Người dùng mục tiêu

### 2.1 Jobs To Be Done

- **Người mua có sẵn sản phẩm cần mua:**
  - Trước khi bấm "Mua", tôi muốn biết mua qua đâu thì tốn ít tiền nhất, đã tính tiền hoàn.
  - Tôi muốn có nhiều tiền hoàn nhất mà không phải đổi thói quen mua trên app sàn.
- **Người săn deal:**
  - Mỗi ngày tôi muốn lướt nhanh một trang các deal thật sự rẻ, có cộng tiền hoàn, ở các ngành tôi quan tâm, trước khi hết giờ flash sale.
- **Người cẩn trọng:**
  - Tôi muốn biết giá hiện tại có thật sự tốt không, hay Shop vừa nâng giá rồi mới giảm.
  - Tôi muốn được báo khi giá chạm mức tôi chờ.
- **Người giới thiệu:**
  - Tôi muốn được thưởng khi rủ bạn bè dùng nền tảng, theo luật rõ ràng tôi đọc được.
- **Đội vận hành (Chủ hệ thống và các vai trò CMS):**
  - Chúng tôi muốn nhiều người cùng vận hành nội dung, deal, bài mạng xã hội, đối soát và chi trả mà không giẫm chân nhau.
  - Chúng tôi muốn mọi đồng tiền đi ra đều có người xác minh, người phê duyệt và vết kiểm toán.
  - Chúng tôi muốn đổi chính sách hoàn tiền và giới thiệu theo từng kỳ mà không cần lập trình viên.

### 2.2 Không phải người dùng (bản phát hành đầu)

- Người bán hoặc Shop trên sàn muốn đăng sản phẩm lên nền tảng. Nền tảng không có cổng cho người bán.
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
  - **Cao trào:** Lan bấm vào gợi ý Lazada. Thẻ tóm tắt của sản phẩm bên Lazada hiện ra (FR-10). Lan bấm nút mua, app Lazada mở thẳng tới sản phẩm, Lan đặt hàng.
  - **Kết thúc:**
    - Vài giờ sau, Lan nhận thông báo: "Đơn đã được ghi nhận, Hoàn tiền dự kiến 16.000đ, trạng thái Chờ duyệt, thường mất 1–4 tháng".
    - Khoản này xuất hiện trong lịch sử hoàn tiền theo từng đơn của Sổ hoàn tiền, kèm trạng thái và ngày dự kiến được chi (FR-27).
  - **Ngoại lệ:** Lan dán link khi chưa đăng nhập. Hệ thống vẫn hiện Hoàn tiền dự kiến, nhưng nút mua chuyển thành "Đăng nhập để nhận 18.000đ hoàn tiền".

- **UJ-2. Minh lướt Deal chồng Deal lúc 12h trưa.**
  - **Bối cảnh:** Minh là sinh viên, mỗi ngày dành 5 phút giờ nghỉ trưa để lướt deal.
  - **Diễn biến:**
    - Minh mở trang Deal và lọc Ngành hàng "Công nghệ".
    - Mỗi thẻ Deal có huy hiệu Nhà bán, đồng hồ đếm ngược 01:12:40 và thanh "Đã bán 85% – Sắp cháy hàng", nếu Nguồn dữ liệu hoặc Deal nhập tay có các dữ liệu này (FR-12).
    - Mỗi thẻ hiện ba con số: Giá deal kèm mức giảm của Nhà bán so với Giá gốc (ví dụ -40%), Hoàn tiền dự kiến, và Giá sau hoàn.
    - Thẻ Deal của TikTok Shop có thể không có đồng hồ và thanh đã bán, vì chưa Nguồn dữ liệu nào cung cấp dữ liệu flash sale của TikTok Shop.
  - **Cao trào:** Minh bấm vào một tai nghe, app TikTok Shop mở đúng sản phẩm, Minh đặt hàng.
  - **Ngoại lệ:** deal hết giờ hoặc hết hàng trong lúc Minh đang xem. Thẻ chuyển xám, ghi "Đã kết thúc lúc 12:04", không cho bấm mua.

- **UJ-3. Tuấn so sánh giá một mẫu điện thoại và đặt cảnh báo giá.**
  - **Bối cảnh:** Tuấn định mua "Galaxy A56 8/256" nhưng chưa vội.
  - **Diễn biến:**
    - Tuấn gõ tên mẫu máy. Bảng kết quả từ ba Sàn TMĐT đang mở (Shopee, TikTok Shop, Lazada) được sắp theo Giá sau hoàn, mỗi dòng có cả Giá bán và Giá sau hoàn.
    - Trong Nhóm sản phẩm tương đương "Galaxy A56 8/256", dòng có Giá sau hoàn thấp nhất mang nhãn "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32" (FR-18).
    - Sản phẩm đã được hệ thống theo dõi đủ lâu, nên Tuấn mở được biểu đồ Lịch sử giá 90 ngày và thấy giá hiện tại cao hơn đáy cũ 400.000đ (FR-42).
    - Tuấn đặt Cảnh báo giá ở mức 7.500.000đ, nhận qua Telegram.
  - **Kết thúc:** 9 ngày sau, bot Telegram nhắn rằng giá đã chạm ngưỡng, kèm link mua có hoàn tiền.

- **UJ-4. Hoa giới thiệu bạn bè theo chính sách tháng 12.**
  - **Bối cảnh:** Hoa đã là Thành viên lâu năm.
  - **Diễn biến:**
    - Hoa mở trang "Giới thiệu bạn bè" và đọc Chính sách giới thiệu đang có hiệu lực: "Từ 01/12 đến 31/12: nhận 5% hoa hồng affiliate từ mọi đơn của bạn bè trong 90 ngày kể từ khi bạn bè đăng ký".
    - Hoa gửi Mã giới thiệu qua Zalo.
    - Hai người bạn của Hoa đăng ký và mua hàng.
  - **Cao trào:** khi đơn của bạn bè được ghi nhận, Sổ hoàn tiền của Hoa có thêm các dòng "Thưởng giới thiệu" ở trạng thái chờ duyệt, ghi rõ đơn nguồn và phiên bản Chính sách giới thiệu áp dụng theo Thời điểm đặt đơn. Các dòng này khả dụng cùng lúc với Bút toán Hoàn tiền đơn của bạn bè (FR-39).

- **UJ-5. Ngọc viết bài review, Khoa duyệt và đăng lên Fan Page.**
  - **Bối cảnh:** Ngọc là Biên tập viên, phụ trách Ngành hàng Gia dụng.
  - **Diễn biến:**
    - Ngọc đăng nhập CMS. Trang đầu hiện ngay 20 Sản phẩm xu hướng của Ngành hàng Gia dụng.
    - Ngọc chọn một máy hút bụi Shopee có lý do gợi ý "lượng bán +240% trong 7 ngày · Hoa hồng ước tính 25.000đ/đơn · có video của Shop", rồi bấm "Tạo bài".
    - Hệ thống tự điền tên, giá, Giá sau hoàn, ảnh gốc và video của Shop.
    - Ngọc viết bài review rồi dùng "AI làm mượt" để có bản caption cho Facebook.
    - "AI kiểm tra rủi ro" cảnh báo cụm "rẻ nhất thị trường" chưa có tài liệu chứng minh. Ngọc sửa câu đó và gửi duyệt.
    - Khoa (Admin vận hành) xem trước bài đúng như sẽ hiển thị trên Facebook, kèm Nhãn bắt buộc, rồi duyệt và lên lịch 20:00.
  - **Kết thúc:** bài được đăng đúng giờ. Báo cáo cho thấy click, đơn và hoa hồng của riêng bài này.

- **UJ-6. Hà xác minh và Phong phê duyệt một Yêu cầu chi trả của Kỳ chi trả tháng 12.**
  - **Bối cảnh:** tới hết ngày chốt 15/12, Lan có 215.000đ Số dư khả dụng. Lan không bấm gì: hệ thống tự tạo Yêu cầu chi trả của kỳ cho Lan (FR-28). Lan nhận thông báo "Ngày 20/12 bạn sẽ nhận 215.000đ về tài khoản •••• 6789" (FR-58).
  - **Diễn biến:**
    - Hà (Kế toán/Đối soát) mở hàng đợi chi trả của kỳ và đối chiếu các Đơn ghi nhận cấu thành số dư. Không có cờ gian lận, Hà bấm "Xác minh".
    - Phong (Chủ hệ thống) xem Lô chi trả của kỳ đã xác minh và phê duyệt.
    - Hà nhập thông tin người nhận vào app ngân hàng của Chủ hệ thống. Ngân hàng trả về tên chủ tài khoản "NGUYEN THI LAN". Hà nhập tên này vào CMS, hệ thống báo khớp với tên chủ tài khoản Lan đã khai (FR-29).
    - Ngày 20/12, Hà chuyển khoản, nhập mã giao dịch và đánh dấu "Đã chuyển".
    - Hà và Phong có thể là cùng một người giữ hai Tài khoản quản trị riêng (§4.2).
  - **Kết thúc:**
    - Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi "Đã chi 215.000đ", và các đơn cấu thành số tiền này chuyển sang trạng thái "đã chi ở Kỳ chi trả tháng 12" (FR-27).
    - Khi Hà nhập sao kê của kỳ, giao dịch khớp và yêu cầu chuyển sang *Hoàn tất* (FR-90).
  - **Ngoại lệ 1:** ngân hàng trả về tên "NGUYEN VAN NAM", không khớp tên Lan đã khai. Hà không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do "Tên chủ tài khoản không khớp". Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau. Lan nhận email cùng thông báo kèm lý do, yêu cầu sửa Tài khoản nhận tiền (FR-29, FR-58).
  - **Ngoại lệ 2:** ngân hàng báo lỗi khi chuyển. Hà đính kèm ảnh lỗi và chuyển yêu cầu sang *Chuyển thất bại*. Phong xác nhận. Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau. Lan được yêu cầu kiểm tra Tài khoản nhận tiền.
  - **Ngoại lệ 3:** ngày 17/12 Lan đổi Tài khoản nhận tiền. Yêu cầu của kỳ tháng 12 chuyển sang *Đã hủy* với lý do "Tài khoản nhận tiền đã thay đổi". Số tiền quay về Số dư khả dụng và được chi ở Kỳ chi trả tháng 1 tới tài khoản mới (FR-3).

- **UJ-7. Quân lập Chính sách hoàn tiền cho đợt 12.12.**
  - **Bối cảnh:** Quân giữ vai trò Quản lý chính sách.
  - **Diễn biến:**
    - Quân tạo một phiên bản Chính sách hoàn tiền mới thuộc lớp theo kỳ: Tỉ lệ chia 80% cho Ngành hàng Thời trang trên Shopee, Kỳ hiệu lực từ 00:00 12/12 đến trước 00:00 13/12.
    - Quân chạy mô phỏng trên 3 đơn mẫu, xem tác động lên phần giữ lại của Chủ hệ thống, rồi gửi duyệt.
    - Phong phê duyệt.
  - **Kết thúc:**
    - Đúng 00:00 ngày 12/12, Hoàn tiền dự kiến trên mọi thẻ sản phẩm thời trang Shopee đổi theo tỉ lệ mới.
    - 00:00 ngày 13/12, hệ thống tự quay về phiên bản trước.
    - Đơn đặt trong ngày 12/12 giữ Tỉ lệ chia 80% dù được duyệt nhiều tuần sau.

- **UJ-8. Bảo đặt khách sạn Đà Lạt và một khóa tiếng Anh qua nền tảng.**
  - **Bối cảnh:** Bảo đã là Thành viên, chuẩn bị đi Đà Lạt 2 đêm cuối tuần.
  - **Phụ thuộc:** hành trình này cần Lĩnh vực Du lịch và Giáo dục đã mở qua FR-88, §13 Q18 và Q20 đã có lời giải, và ràng buộc xếp hạng của từng Chương trình du lịch đã được khai (FR-85). Lúc ra mắt, khung chỉ cần được chứng minh bằng dữ liệu thử, không chạy dữ liệu thật (§9.1).
  - **Diễn biến:**
    - Bảo chọn Lĩnh vực Du lịch, nhập điểm đến, ngày nhận và trả phòng, số khách.
    - Bảng so sánh hiện cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.
    - Khi Bảo bấm mua từ bảng so sánh, cảnh báo của Chương trình hiện ngay trước khi đi tới Nhà bán, ví dụ "đặt và thanh toán bằng tên của chính bạn" (FR-8).
    - Bảo bấm mua ở Nhà bán có Giá sau hoàn thấp hơn và đặt phòng.
    - Tối đó Bảo mở Cửa hàng hoàn tiền của một nền tảng e-learning, thấy "Hoàn 40.000đ mỗi khóa học", bấm đi tới và đăng ký khóa tiếng Anh.
  - **Kết thúc:** Sổ hoàn tiền có hai Bút toán chờ duyệt: một cho đặt phòng (ghi rõ chỉ duyệt sau ngày trả phòng), một cho khóa học.
  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán được đảo kèm lý do (FR-24).

## 3. Thuật ngữ

*Mọi phần sau dùng đúng các thuật ngữ này. Không dùng từ đồng nghĩa.*

**Nhà bán và link**
- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng, tham số giá và vòng đời đơn. Lĩnh vực được **khai báo** trong CMS bằng Hồ sơ Lĩnh vực (FR-84). Không có Lĩnh vực nào viết cứng trong code. Ví dụ: TMĐT, Du lịch, Giáo dục, Phần mềm, và mọi ngành khai báo sau này. Một Lĩnh vực có nhiều Ngành hàng.
- **Hồ sơ Lĩnh vực** — bộ khai báo của một Lĩnh vực: lược đồ thuộc tính Sản phẩm, tham số tìm kiếm và giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị và Chính sách hoàn tiền mặc định (FR-84).
- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc, nhãn hoặc thông tin bắt buộc trên quảng cáo, và quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép* (FR-64, FR-84). Hồ sơ pháp lý khai ở cấp Lĩnh vực và ghi đè được ở cấp Ngành hàng.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một hoặc nhiều Lĩnh vực và có một hoặc nhiều Chương trình. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).
- **Chương trình** — một Nhà bán đi qua một kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình. Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85). Mọi cấu hình gắn với kênh affiliate (quy tắc hoa hồng, Trần hoa hồng, ánh xạ trạng thái, Tỉ giá quy đổi, thời hạn thu hồi) nằm ở Chương trình.
- **kênh affiliate** — Mạng affiliate, hoặc chương trình affiliate trực tiếp của một Nhà bán, nơi Chủ hệ thống có tài khoản publisher và nhận Hoa hồng. kênh affiliate không mang cấu hình riêng; mọi cấu hình nằm ở Chương trình.
- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép* hoặc *Cấm*, kèm bằng chứng nếu có. Chương trình mới tạo mặc định *Cho phép*: đăng ký được làm affiliate của Chương trình là bật được hoàn tiền, không cần văn bản cho phép cashback. Admin vận hành đặt *Cấm* khi điều khoản của Chương trình cấm rõ. Chỉ *Cho phép* mới bật hoàn tiền (FR-85).
- **Bộ kết nối** — phần tích hợp với hệ thống của một kênh affiliate hoặc Nhà bán, theo giao diện chuẩn (FR-86). Có ba loại: Bộ kết nối Mạng affiliate (dùng chung cho mọi Nhà bán trên mạng đó), Bộ kết nối riêng của Nhà bán, và Bộ kết nối chung (chỉ cấu hình, không cần code).
- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều Shop bán trên đó. Dữ liệu khởi tạo lúc ra mắt có ba Sàn TMĐT: Shopee, TikTok Shop, Lazada. Tiki là Nhà bán ứng viên: chỉ được cấu hình khi có Chương trình (§13 Q5).
- **Shop** — người bán trên một Sàn TMĐT. Mỗi Shop có mã của Nhà bán, thuộc đúng một Nhà bán, có trạng thái gỡ (FR-65) và giấy tờ nếu đã thu (FR-80).
- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, giá thời gian thực, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, deeplink tới trang cụ thể, postback… Năng lực được xác định ở cấp Chương trình, từ thao tác Bộ kết nối hỗ trợ và điều khoản cho phép. Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).
- **Cửa hàng hoàn tiền** — trang riêng của mỗi Nhà bán, ghi mức hoàn tiền, điều kiện và thời gian duyệt, kèm nút đi tới Nhà bán qua Link hoàn tiền (FR-82).
- **Sản phẩm** — một mặt hàng hoặc dịch vụ cụ thể mà Nhà bán cung cấp: món hàng TMĐT, phòng khách sạn, tour, vé, khóa học… Sản phẩm được định danh bằng Nhà bán và mã của Nhà bán, kèm mã Shop nếu Nhà bán là Sàn TMĐT.
- **Ngành hàng** — nhóm phân loại Sản phẩm trong một Lĩnh vực, do CMS quản lý. Ví dụ: Công nghệ, Thời trang, Gia dụng (TMĐT); Khách sạn, Vé máy bay, Tour (Du lịch); Ngoại ngữ, Lập trình (Giáo dục). Ngành hàng có ánh xạ tới danh mục riêng của từng Nhà bán.
- **Link gốc** — URL Sản phẩm do người dùng dán vào, dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`). Link gốc cũng có thể là trang chủ hoặc một trang bất kỳ của Nhà bán.
- **Link hoàn tiền** — link affiliate do hệ thống sinh qua tài khoản affiliate của Chủ hệ thống. Link gắn Sub_id và mở được app Nhà bán nếu thiết bị đã cài app.
- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền để quy một đơn hàng về đúng Thành viên hoặc Bài đăng. Sub_id không chứa dữ liệu cá nhân. Có ba loại Sub_id: Thành viên, Bài đăng, và khách (link của Khách, FR-8).
- **Lượt chuyển đổi** — một lần hệ thống sinh Link hoàn tiền. Mỗi Lượt chuyển đổi lưu: ai, Sản phẩm nào, Chương trình nào, lúc nào, kênh truy cập nào, và Bài đăng nguồn nếu người dùng đến từ một Bài đăng (FR-8). Lượt chuyển đổi không phải đơn hàng; đơn hàng là Đơn ghi nhận.
- **Mạng affiliate** — bên trung gian cung cấp API sản phẩm, sinh link và báo cáo đơn cho một hoặc nhiều Nhà bán, thường ở nhiều Lĩnh vực. Ví dụ: AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads. Shopee Affiliate Open API và chương trình riêng của Nhà bán (ví dụ Agoda) được coi là kênh affiliate trực tiếp.
- **Nguồn dữ liệu** — một nguồn cấu hình được để lấy thông tin Sản phẩm, giá, Deal hoặc Voucher cho một Nhà bán. Mỗi Nguồn dữ liệu có trạng thái sức khỏe, loại (API chính thức / feed / không chính thức) và trạng thái điều khoản kèm bằng chứng (NFR-12).

**Hoa hồng và hoàn tiền**
- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.
- **Hoa hồng thực tế** — số Hoa hồng mà kênh affiliate báo cho một Đơn ghi nhận, theo tiền tệ gốc và quy đổi VND (FR-21). Bút toán Hoàn tiền đơn tính từ con số này (FR-24).
- **Hoa hồng ước tính** — số Hoa hồng hệ thống ước tính cho một Sản phẩm trước khi có đơn, từ quy tắc hoa hồng của Chương trình (FR-7, FR-87).
- **Hành động chuyển đổi** — hành động được Nhà bán trả Hoa hồng: đơn hàng, đặt chỗ hoàn tất, đăng ký khóa học, mở tài khoản…
- **Mô hình hoa hồng** — cách một Chương trình tính Hoa hồng, gồm một hoặc nhiều quy tắc. Mỗi quy tắc là một mẫu chọn từ Thư viện mẫu hoa hồng kèm tham số. Quy tắc có thể khác nhau theo Ngành hàng, Hành động chuyển đổi hoặc loại khách.
- **Thư viện mẫu hoa hồng** — tập mẫu tính Hoa hồng mà hệ thống hỗ trợ: % cố định, % theo Ngành hàng, theo bậc sản lượng, chỉ khách mới, chỉ kỳ thuê bao đầu, số tiền cố định mỗi hành động, tạm giữ rồi duyệt, duyệt sau ngày dùng dịch vụ… (FR-87).
- **Trần hoa hồng** — mức Hoa hồng tối đa mà Chương trình áp dụng, theo cấp dòng đơn hoặc cấp đơn do Chương trình khai (FR-85).
- **Giá trị thuần** — cơ sở tính Hoa hồng do Chương trình khai báo (mẫu M1, FR-87). Ví dụ: với Sàn TMĐT là giá trị sau voucher, không gồm phí ship; với khách sạn là giá phòng trước thuế và phí.
- **Tỉ lệ chia** — phần trăm Hoa hồng ghi cho Thành viên. Tỉ lệ chia do Chính sách hoàn tiền quy định.
- **Hoàn tiền dự kiến** — số tiền hệ thống ước tính Thành viên sẽ nhận nếu mua qua Link hoàn tiền. Đây là ước tính, chưa phải cam kết. Số tiền thật được tính theo Chính sách hoàn tiền tại Thời điểm đặt đơn (FR-24).
- **Giá sau hoàn** — Giá bán (hoặc Giá deal khi Sản phẩm đang là Deal) trừ Hoàn tiền dự kiến. Đây là thuật ngữ nghiệp vụ. Nhãn hiển thị do UX chọn, nhưng không dùng từ tuyệt đối như "kịch sàn" hay "nhất" (§7).
- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên hoặc Bài đăng qua Sub_id.
- **Đơn chưa quy được** — dòng đơn kênh affiliate báo về mà hệ thống không quy được cho Thành viên hay Bài đăng nào, hoặc có Hành động chuyển đổi ngoài tập Chương trình trả (FR-21, FR-85). Đơn chưa quy được nằm trong danh sách để Kế toán xem.
- **Thời điểm đặt đơn** — thời điểm phát sinh Hành động chuyển đổi do kênh affiliate báo về, quy về múi giờ Asia/Ho_Chi_Minh theo múi giờ khai cho Chương trình (FR-85). Kênh không báo thì dùng thời điểm của Lượt chuyển đổi gốc. Thời điểm đặt đơn là mốc chọn phiên bản Chính sách hoàn tiền, Chính sách giới thiệu, Thưởng khuyến mại và Quyền hoàn tiền áp cho đơn.
- **Trạng thái đơn** — vòng đời của Đơn ghi nhận, gồm *Chờ duyệt*, *Bị gắn cờ*, *Đã duyệt*, *Đã hủy* và *Bị thu hồi*. Các chuyển trạng thái hợp lệ, kể cả chiều đi ngược, nằm ở FR-22.
- **Thu hồi toàn phần** và **điều chỉnh một phần** — hai cách kênh affiliate thay đổi Hoa hồng thực tế sau khi đơn Đã duyệt: lấy lại toàn bộ (đơn sang *Bị thu hồi*), hoặc đổi số tiền (đơn vẫn *Đã duyệt*). Mỗi cách sinh Bút toán riêng (FR-26).
- **Thời gian duyệt dự kiến** — khoảng thời gian thường gặp từ một mốc ngày của Mẫu vòng đời đơn tới khi kênh affiliate duyệt đơn, do Chương trình khai (FR-85).
- **Mẫu vòng đời đơn** — phần của Hồ sơ Lĩnh vực cho biết Đơn ghi nhận dùng những mốc ngày nào (ngày đặt, ngày bắt đầu dùng dịch vụ, ngày kết thúc dùng dịch vụ, ngày duyệt, ngày kênh trả tiền) và Thời gian duyệt dự kiến tính từ mốc nào. Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng. Mẫu vòng đời đơn cũng chỉ định mốc ngày dùng để chọn Chính sách, mặc định là ngày đặt. Chương trình ghi đè được Mẫu vòng đời đơn của Lĩnh vực (FR-85).

**Sổ hoàn tiền và chi trả**
- **Sổ hoàn tiền** — sổ ghi nhận các Bút toán của một Thành viên. Sổ hoàn tiền **không phải ví điện tử**: không nạp tiền, không chuyển giữa Thành viên, không thanh toán.
- **Bút toán** — một dòng trong Sổ hoàn tiền. Bút toán không bao giờ bị sửa hay xóa (NFR-4). Mỗi Bút toán tham chiếu nguồn của nó (Đơn ghi nhận, Chính sách, Yêu cầu chi trả, Bút toán gốc).
  - **Loại Bút toán ghi có (số dương):** Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương.
  - **Loại Bút toán ghi nợ (số âm):** Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản. *Xóa nợ* là Bút toán dương bù một số dư âm (FR-26).
  - **Khóa chi** — Bút toán âm sinh khi hệ thống tạo Yêu cầu chi trả ở thời điểm chốt của Kỳ chi trả, để số tiền yêu cầu ra khỏi Số dư khả dụng (FR-28). Kiến trúc được chọn cách biểu diễn tương đương.
  - **Bút toán đảo** — Bút toán cùng số tiền, ngược dấu, tham chiếu một Bút toán gốc. Hủy, tính lại, thu hồi, mở khóa chi đều dùng Bút toán đảo (FR-24).
  - **Trạng thái của Bút toán ghi có:** *chờ duyệt* hoặc *khả dụng*. Bút toán ghi nợ luôn ở trạng thái khả dụng.
- **Số dư chờ duyệt** — tổng các Bút toán ở trạng thái chờ duyệt.
- **Số dư khả dụng** — tổng có dấu của mọi Bút toán ở trạng thái khả dụng, gồm cả các Bút toán ghi nợ. Số dư khả dụng có thể âm sau thu hồi (FR-26).
- **Phải thu Thành viên** — phần âm của Số dư khả dụng, tức số tiền Thành viên đang nợ Chủ hệ thống sau thu hồi.
- **Đã chi** — tổng giá trị tuyệt đối của các Bút toán Chi trả, Khấu trừ thuế và Phí chuyển khoản của một Thành viên, đã trừ các Bút toán đảo của chúng. Đã chi bằng tổng số tiền các Yêu cầu chi trả đã chuyển.
- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Chỉ có một mốc: Chủ hệ thống đã nhận tiền của kênh affiliate cho chính Đơn ghi nhận nguồn, tức Kế toán đã đánh dấu đơn đó là đã được trả khi đối soát (FR-23, FR-25). Bút toán không có Đơn ghi nhận nguồn (ví dụ Điều chỉnh) khả dụng khi được duyệt.
- **Kỳ đối soát** — một đợt kênh affiliate thanh toán cho một Chương trình: danh sách Đơn ghi nhận, đơn nào đã được kênh trả, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết và chênh lệch còn lại. Kế toán đối soát hằng tháng với báo cáo đơn của kênh (FR-23).
- **Tỉ giá quy đổi** — tỉ giá dùng để quy Hoa hồng bằng ngoại tệ sang VND. Tỉ giá có phiên bản, có nguồn cấu hình theo Chương trình, và do Kế toán quản lý (FR-24).
- **Sổ cái Chủ hệ thống** — sổ kép của Chủ hệ thống, đối ứng với mọi Bút toán của Thành viên, có các tài khoản Phải thu kênh, Phải trả Thành viên, Phải thu Thành viên, Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4).
- **Tài khoản nhận tiền** — thông tin ngân hàng Thành viên khai báo: tên ngân hàng, số tài khoản, tên chủ tài khoản. Đây là dữ liệu cá nhân nhạy cảm.
- **Kỳ chi trả** — chu kỳ chi tiền cho Thành viên, cấu hình được; mặc định hằng tháng, **ngày chốt** là ngày 15 và **ngày chi** là ngày 20. **Thời điểm chốt** là cuối ngày chốt. Kỳ chi ngày 20 gồm các Bút toán đã khả dụng tính tới thời điểm chốt (FR-28).
- **Yêu cầu chi trả** — yêu cầu chi toàn bộ Số dư khả dụng của một Thành viên về Tài khoản nhận tiền trong một Kỳ chi trả. Hệ thống tự tạo Yêu cầu chi trả ở thời điểm chốt cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Thành viên không tạo Yêu cầu chi trả (FR-28).
- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh của cùng một Kỳ chi trả, gom lại để phê duyệt và chuyển khoản cùng lúc.
- **Hoàn tất** — trạng thái cuối của một Yêu cầu chi trả, khi giao dịch đã khớp sao kê ngân hàng (FR-90).
- **Bị hoàn trả** — trạng thái của một Yêu cầu chi trả đã chuyển mà ngân hàng trả tiền về sau đó (FR-29).
- **Sự cố chi trả** — bản ghi một lỗi chuyển khoản do vận hành (sai người nhận, sai số tiền), có người chịu trách nhiệm và số tổn thất (FR-29).

**Chính sách và giới thiệu**
- **Chính sách** — bộ quy tắc có phiên bản, có Kỳ hiệu lực, quyết định tiền ghi cho Thành viên. Có hai loại: **Chính sách hoàn tiền** và **Chính sách giới thiệu**.
- **Kỳ hiệu lực** — khoảng thời gian `[bắt đầu, kết thúc)` mà một phiên bản Chính sách được áp dụng.
- **Lớp nền** và **lớp theo kỳ** — hai lớp của một Chính sách. Phiên bản thuộc lớp nền không có thời điểm kết thúc, và có hiệu lực cho tới khi có phiên bản nền mới. Phiên bản thuộc lớp theo kỳ có Kỳ hiệu lực đóng. Lớp theo kỳ chỉ đè lên các quy tắc có cùng bộ chọn, và luôn thắng lớp nền khi có quy tắc khớp. Khi lớp theo kỳ hết hạn, hệ thống dùng lớp nền đang hiệu lực tại thời điểm đó (FR-31, FR-34).
- **Dịch vụ chính sách** — năng lực của hệ thống để soạn, mô phỏng, duyệt, lên lịch và áp dụng Chính sách.
- **Người giới thiệu** — Thành viên có Mã giới thiệu được người khác dùng khi đăng ký.
- **Người được giới thiệu** — Thành viên đăng ký bằng Mã giới thiệu của người khác.
- **Quan hệ giới thiệu** — liên kết một cấp giữa Người giới thiệu và Người được giới thiệu. Quan hệ có thời hạn theo Chính sách giới thiệu.
- **Mã giới thiệu** và **link giới thiệu** — mã riêng của mỗi Thành viên, và link đăng ký chứa mã đó (FR-38). Link giới thiệu không phải Link hoàn tiền.
- **Thưởng giới thiệu** — Bút toán ghi cho Người giới thiệu theo Chính sách giới thiệu.
- **Thưởng khuyến mại** — Bút toán ghi cho Thành viên theo một quy tắc khuyến mại của FR-32: một số tiền cố định cho mỗi Đơn ghi nhận khớp quy tắc (ví dụ +5.000đ), cộng thêm ngoài phần Tỉ lệ chia. Đây là tiền trợ giá của Chủ hệ thống, nên không bị giới hạn bởi Hoa hồng của đơn (FR-24).
- **Trần tiền ghi mỗi đơn** — quy tắc: với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn. Thưởng khuyến mại nằm ngoài trần này (FR-24).

**Deal và giá**
- **Deal** — Sản phẩm đang giảm giá (flash sale, deal sốc, bán chạy) kèm thời gian kết thúc nếu có. Deal được thu thập từ Nguồn dữ liệu hoặc do CMS nhập.
- **Deal chồng Deal** — cách hiển thị Deal với Giá sau hoàn = Giá deal − Hoàn tiền dự kiến.
- **Giá bán** — giá hiện tại Nhà bán hiển thị cho một Sản phẩm.
- **Giá gốc** — giá trước giảm mà Nhà bán hiển thị cạnh Giá bán hoặc Giá deal.
- **Giá deal** — Giá bán của Sản phẩm trong lúc là Deal (flash sale, deal sốc…). % giảm của một Deal là mức giảm của Giá deal so với Giá gốc, không gộp tiền hoàn (FR-12).
- **Sản phẩm nổi bật** — Sản phẩm do Admin vận hành chọn để giới thiệu ở trang chủ, kèm khung giờ hiển thị (FR-93).
- **Nhóm sản phẩm tương đương** — tập các Sản phẩm trên các Nhà bán khác nhau mà hệ thống đánh giá là cùng một mặt hàng. Mỗi nhóm có độ tin cậy.
- **Lịch sử giá** — chuỗi các mốc giá của một Sản phẩm theo thời gian.
- **Cảnh báo giá** — ngưỡng giá do Thành viên đặt cho một Sản phẩm, kèm kênh thông báo.
- **Voucher** — mã giảm giá hoặc freeship của Nhà bán, có điều kiện và thời hạn.

**Nội dung và vận hành**
- **Bài đăng** — bài review sản phẩm soạn trong CMS để đăng lên một Kênh MXH. Bài đăng đi qua luồng duyệt.
- **Ngành phụ trách** — Ngành hàng (có thể giới hạn theo Nhà bán) được giao cho một Biên tập viên để soạn Bài đăng.
- **Điểm xu hướng** — điểm hệ thống tính cho một Sản phẩm trong Ngành hàng của nó, từ tín hiệu bán hàng của Nhà bán và hiệu quả trên nền tảng.
- **Sản phẩm xu hướng** — Sản phẩm có Điểm xu hướng cao trong một Ngành hàng, được gợi ý cho Biên tập viên.
- **Thời gian nghỉ đăng lại** — số ngày sau một Bài đăng mà cùng Sản phẩm không được tự gợi ý lại cho cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79).
- **Kênh MXH** — một Fan Page Facebook, tài khoản Instagram Business hoặc tài khoản TikTok đã kết nối với CMS.
- **Nhãn bắt buộc** — nhãn hệ thống tự gắn vào Bài đăng, không xóa được: nhãn quảng cáo và tiếp thị liên kết, và nhãn AI khi có AI tham gia viết (FR-52).
- **Trang link Instagram** — trang trên web gom link của các Bài đăng Instagram đang chạy, đặt ở bio của Kênh MXH Instagram. Mỗi mục mang mã Bài đăng và Sub_id riêng (FR-53).
- **kênh thông báo** — Zalo, Telegram, Web Push, email hoặc SMS mà Thành viên dùng để nhận thông báo (FR-57).
- **kênh truy cập** — web hoặc PWA mà người dùng sử dụng để vào nền tảng.
- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền, đơn bị hủy sai, bị gắn cờ sai hoặc chi trả có vấn đề (FR-66).
- **Cờ gian lận** — đánh dấu trên một Thành viên hoặc một Đơn ghi nhận, do kênh affiliate, quy tắc của hệ thống (FR-70, FR-71) hoặc Kiểm soát rủi ro gắn. Cờ chặn chi hay chỉ chấm điểm rủi ro tùy mức (FR-70).
- **Yêu cầu gỡ** — yêu cầu gỡ một Sản phẩm, Deal, link hoặc Bài đăng, đến từ cơ quan chức năng, Nhà bán hoặc chủ quyền.
- **Vai trò** — tập Quyền gán cho một Tài khoản quản trị.
- **Quyền** — một hành động cụ thể trong CMS.
- **Tài khoản quản trị** — tài khoản đăng nhập CMS. Tài khoản quản trị tách riêng khỏi tài khoản Thành viên. Tách quyền tính theo Tài khoản quản trị: một người được giữ nhiều Tài khoản quản trị, mỗi tài khoản đăng nhập riêng và có xác thực hai lớp riêng (§4.2).
- **Chủ hệ thống** — cá nhân hoặc tổ chức sở hữu các tài khoản affiliate và tài khoản ngân hàng chi trả, và là chủ thể pháp lý vận hành nền tảng. Trong CMS, *Owner* là tên ngắn của Vai trò Chủ hệ thống (§4.2).
- **Quyền tài chính** — các Quyền xác minh, phê duyệt và ghi nhận chi trả, duyệt Bút toán Điều chỉnh, duyệt thay đổi cấu hình tài chính, và xem Tài khoản nhận tiền đầy đủ (FR-59).
- **Thay đổi cấu hình tài chính** — thay đổi một cấu hình quyết định tiền, liệt kê ở §4.2. Mỗi thay đổi cần Owner duyệt và không áp ngược cho Bút toán đã khả dụng.
- **Thành viên liên quan** — tài khoản Thành viên mà một Tài khoản quản trị khai là của mình hoặc người nhà, hoặc hệ thống phát hiện có liên kết với người giữ Tài khoản quản trị đó (FR-59, FR-70).
- **Công tắc tính năng** — cấu hình bật hoặc tắt một tính năng trên toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán (FR-91).
- **Điều kiện ra mắt** — điều kiện phải đạt trước khi một phần của hệ thống được bật cho người dùng. Điều kiện chưa đạt thì riêng phần đó ra mắt ở trạng thái tắt (§9.3).
- **Nhật ký kiểm toán** — bản ghi bất biến của mọi thao tác nhạy cảm: ai làm, lúc nào, trước và sau thế nào.

## 4. Tác nhân & vai trò

Hệ thống có ba nhóm tác nhân:
- **Người dùng cuối** dùng web và PWA.
- **Tài khoản quản trị** làm việc trong CMS, mỗi tài khoản giữ một hoặc nhiều Vai trò.
- **Hệ thống bên ngoài**, gồm hệ thống cung cấp dữ liệu, sinh link, báo cáo đơn, nhận thông báo và nhận bài đăng.

### 4.1 Người dùng cuối

| Tác nhân | Mô tả | Làm được | Không làm được |
|---|---|---|---|
| **Khách** | Người truy cập chưa đăng nhập | Dán Link gốc và xem Hoàn tiền dự kiến; xem Deal, kết quả So sánh giá, Lịch sử giá, Voucher; đọc trang tĩnh | Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền `[ASSUMPTION: link Khách bấm mang Sub_id loại khách, không gắn với Thành viên nào, nên Khách không được hoàn tiền (FR-8)]` |
| **Thành viên** | Người đã đăng ký và xác thực. Tài khoản nhận tiền được khai lúc đăng ký hoặc trước Yêu cầu chi trả đầu tiên, theo cấu hình (FR-2) | Mọi quyền của Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền, lịch sử hoàn tiền theo từng đơn và Đơn ghi nhận; nhận chi trả tự động theo Kỳ chi trả; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền cho Thành viên khác; tự tạo Yêu cầu chi trả (hệ thống tự tạo theo Kỳ chi trả, FR-28) |
| **Người giới thiệu** | Thành viên có ít nhất một Người được giới thiệu. Đây là trạng thái của Thành viên, không phải loại tài khoản riêng | Xem danh sách Người được giới thiệu (ẩn danh một phần), Thưởng giới thiệu, và Chính sách giới thiệu đang áp dụng | Xem đơn chi tiết hoặc dữ liệu cá nhân của Người được giới thiệu |
| **Khán giả MXH** | Người xem Bài đăng trên Facebook, Instagram hoặc TikTok mà không vào web | Bấm link trong Bài đăng (đi thẳng sang Nhà bán, hoặc về trang Sản phẩm trên web) | — (không có tài khoản) |

### 4.2 Vai trò CMS

CMS hỗ trợ nhiều Tài khoản quản trị làm việc cùng lúc. Một người có thể giữ nhiều Vai trò. Super Admin có thể tạo Vai trò tùy chỉnh từ danh mục Quyền, trừ Vai trò chứa Quyền tài chính (FR-61). Dưới đây là các Vai trò mặc định.

| Vai trò | Trách nhiệm chính | Ghi chú |
|---|---|---|
| **Chủ hệ thống (Owner)** | Sở hữu các tài khoản affiliate và tài khoản ngân hàng chi trả. Phê duyệt Lô chi trả, phê duyệt Chính sách, xem toàn bộ báo cáo tài chính | Luôn có ít nhất một Tài khoản quản trị giữ Vai trò này. Không thể tự xóa Vai trò này của chính mình. Chỉ Owner hiện tại gán hoặc gỡ được Vai trò này (FR-59) |
| **Super Admin** | Cấu hình hệ thống, quản lý Tài khoản quản trị và Vai trò (trừ Vai trò Owner và Vai trò có Quyền tài chính, FR-59), quản lý tích hợp và khóa API, Kênh MXH | `[ASSUMPTION: Super Admin không có quyền phê duyệt chi trả, để tách quyền cấu hình khỏi quyền chi tiền]` |
| **Admin vận hành** | Duyệt Bài đăng; quản lý Nhà bán, Lĩnh vực, Ngành hàng; quản lý Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh; gỡ bài; xử lý Yêu cầu gỡ; khóa hoặc mở Thành viên khi có cờ gian lận | Plan cũng giao cho vai trò này "duyệt rút tiền". PRD chuyển quyền đó sang luồng Kế toán xác minh → Chủ hệ thống phê duyệt (FR-29) `[ASSUMPTION]` |
| **Biên tập viên** | Xem Sản phẩm xu hướng của Ngành phụ trách; soạn và sửa Bài đăng; đề xuất Deal và Sản phẩm nổi bật; soạn nội dung trang tĩnh | Không tự đăng và không tự duyệt bài của mình. Có thể là cộng tác viên bên ngoài với phạm vi giới hạn (xem §13 Q14) |
| **Kế toán / Đối soát** | Xem đối soát Đơn ghi nhận theo Sub_id; xác minh Yêu cầu chi trả; thực hiện chuyển khoản và ghi mã giao dịch; đề xuất Bút toán Điều chỉnh; xuất báo cáo tài chính và thuế | Tài khoản đã xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó (nguyên tắc tách quyền bên dưới) |
| **Quản lý chính sách** `[ASSUMPTION: vai trò mới, không có trong plan]` | Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền và Chính sách giới thiệu | Chính sách chỉ có hiệu lực sau khi Chủ hệ thống phê duyệt |
| **Chăm sóc khách hàng (CSKH)** `[ASSUMPTION: vai trò mới]` | Tra cứu Thành viên (Tài khoản nhận tiền bị che), xử lý Khiếu nại, đề xuất ghi nhận đơn thủ công, trả lời Thành viên | Không sửa Sổ hoàn tiền trực tiếp; mọi đề xuất đi qua Kế toán |
| **Kiểm soát rủi ro** `[ASSUMPTION: vai trò mới]` | Xem cảnh báo gian lận, gắn hoặc gỡ cờ, tạm khóa Thành viên, đề xuất khóa vĩnh viễn (cần Owner duyệt, FR-72), cấu hình quy tắc phát hiện | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ. Khi đó tài khoản đã gỡ cờ một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72) |
| **Người xem báo cáo** | Chỉ xem dashboard và báo cáo, đã ẩn dữ liệu cá nhân | Dành cho cố vấn hoặc nhà đầu tư |

**Ma trận Quyền mặc định** (✔ = có quyền; ◐ = có quyền với điều kiện ghi trong ô; trống = không có quyền):

| Quyền | Owner | Super Admin | Admin VH | Biên tập | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC |
|---|---|---|---|---|---|---|---|---|---|
| Quản lý Tài khoản quản trị & Vai trò (FR-59) | ✔ | ◐ trừ Vai trò Owner và Vai trò có Quyền tài chính | | | | | | | |
| Gán, gỡ Vai trò Owner; tạo, sửa Vai trò có Quyền tài chính (FR-59, FR-61) | ✔ | | | | | | | | |
| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng (FR-80, FR-84, FR-85; trừ Quyền hoàn tiền và các trường là thay đổi cấu hình tài chính) | ✔ | ✔ | ✔ | | | | | | |
| Đặt Quyền hoàn tiền của Chương trình sang *Cấm* hoặc trở lại *Cho phép* (FR-85) | ✔ | | ✔ | | | | | | |
| Chạy checklist mở và kiểm thử attribution; chỉ định Thành viên thấy bản Thử nghiệm nội bộ (FR-9, FR-88) | ✔ | | ✔ | | | | | | |
| Duyệt chuyển sang Đang mở, kể cả Tạm dừng → Đang mở (FR-88) | ✔ | | | | | | | | |
| Quản lý tích hợp, khóa API, Nguồn dữ liệu (FR-68) | | ✔ | | | | | | | |
| Bật Nguồn dữ liệu không chính thức (NFR-12) | ✔ | | | | | | | | |
| Đề xuất thay đổi cấu hình tài chính (§4.2) | | | ◐ ánh xạ trạng thái | | ◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế, ngưỡng chi trả và Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi | ◐ quy tắc hoa hồng | | | |
| Duyệt thay đổi cấu hình tài chính (§4.2) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | | |
| Bật, tắt Công tắc tính năng (FR-91) | ✔ | ✔ | | | | | | | |
| Cấu hình thời điểm khai Tài khoản nhận tiền (FR-2) | ✔ | | | | | | | | |
| Kết nối Kênh MXH | ✔ | ✔ | | | | | | | |
| Phân công Ngành phụ trách; chỉnh trọng số Điểm xu hướng | ✔ | | ✔ | | | | | | |
| Xem Sản phẩm xu hướng | ✔ | | ✔ | ◐ Ngành phụ trách | | | | | |
| Soạn Bài đăng | | | ✔ | ◐ Ngành phụ trách | | | | | |
| Duyệt / đăng / gỡ Bài đăng; bật A/B chế độ link (FR-53) | ✔ | | ◐ không duyệt bài mình đã sửa | | | | | | |
| Quản lý Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh | | | ✔ | ◐ đề xuất | | | | | |
| Cấu hình ngưỡng hiển thị và đăng bài (FR-12, FR-14, FR-43, FR-55, FR-79) | | | ✔ | | | | | | |
| Xác nhận, tách, gộp Nhóm sản phẩm tương đương (FR-19) | | | ✔ | | | | | | |
| Quản lý danh sách từ cấm và danh sách chặn (FR-64) | ✔ | | ◐ thêm mục; gỡ mục cần Owner duyệt | | | | | | |
| Xử lý Yêu cầu gỡ | ✔ | | ✔ | | | | | | |
| Soạn Chính sách | ✔ | | | | | ✔ | | | |
| Phê duyệt Chính sách; Dừng khẩn cấp, Hủy lịch (FR-34) | ✔ | | | | | | | | |
| Xem Đơn ghi nhận & đối soát | ✔ | | | | ✔ | | ◐ theo Thành viên | ✔ | |
| Chạy lại đồng bộ đơn (FR-20) | | ✔ | | | ✔ | | | | |
| Tải lên hoặc duyệt file đối soát (FR-86) | ◐ duyệt | | | | ◐ tải lên; duyệt file do tài khoản khác tải | | | | |
| Ghi nhận tiền kênh đã trả cho Kỳ đối soát và đánh dấu đơn đã được trả (FR-23) | ◐ xác nhận | | | | ◐ nhập | | | | |
| Xác minh Yêu cầu chi trả | | | | | ✔ | | | | |
| Phê duyệt Lô chi trả | ✔ | | | | | | | | |
| Ghi nhận đã chuyển khoản; tải file chuyển khoản và mã QR (FR-30) | ✔ | | | | ✔ | | | | |
| Xác nhận Chuyển thất bại, Bị hoàn trả, Sự cố chi trả (FR-29) | ✔ | | | | ◐ không phải tài khoản đã ghi bước trước | | | | |
| Nhập sao kê và xử lý đối chiếu chi trả (FR-90) | ✔ | | | | ✔ | | | | |
| Đề xuất Bút toán Điều chỉnh / ghi nhận thủ công | | | | | ✔ | | ✔ | ✔ | |
| Duyệt Bút toán Điều chỉnh | ✔ | | | | ◐ dưới ngưỡng tự duyệt, không phải người đề xuất | | | | |
| Đề xuất / duyệt Xóa nợ (FR-26) | ◐ duyệt | | | | ◐ đề xuất | | | | |
| Xem Tài khoản nhận tiền đầy đủ | ✔ | | | | ◐ khi xử lý chi trả | | | | |
| Xử lý Khiếu nại | | | | | ✔ | | ✔ | | |
| Cấu hình quy tắc phát hiện gian lận (FR-71) | | | | | | | | ✔ | |
| Gắn / gỡ cờ, tạm khóa Thành viên | ✔ | | ✔ | | | | | ✔ | |
| Khóa vĩnh viễn và quyết định Số dư khi khóa vĩnh viễn (FR-72) | ✔ | | ◐ đề xuất | | | | | ◐ đề xuất | |
| Xem dashboard & báo cáo | ✔ | ✔ | ✔ | ◐ bài của mình | ✔ | ✔ | | ✔ | ✔ |
| Xuất báo cáo tài chính và thuế (FR-74) | ✔ | | | | ✔ | | | | |
| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |

**Nguyên tắc tách quyền (áp dụng cho cả Vai trò tùy chỉnh):**
- Tách quyền tính theo **Tài khoản quản trị**, không theo người. Một người được giữ nhiều Tài khoản quản trị, ví dụ một tài khoản Kế toán và một tài khoản Chủ hệ thống. Mỗi tài khoản đăng nhập riêng và có xác thực hai lớp riêng (FR-59).
- Một Tài khoản quản trị không thực hiện hai bước liên tiếp của cùng một Yêu cầu chi trả. Các bước theo thứ tự: xác minh → phê duyệt → ghi Đã chuyển → xác nhận Chuyển thất bại hoặc Bị hoàn trả (FR-29). Vì vậy tài khoản xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó.
- Một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống tự hoàn tất được một Yêu cầu chi trả. Khi đó tách quyền chỉ là tự kiểm, không phải kiểm soát của người thứ hai. Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90).
- Người soạn một Bài đăng không được duyệt chính Bài đăng đó. Người soạn là mọi Tài khoản quản trị đã sửa nội dung kể từ lần duyệt trước (FR-54).
- Người đề xuất một Bút toán Điều chỉnh không được duyệt chính đề xuất đó.
- Người soạn một phiên bản Chính sách không được phê duyệt chính phiên bản đó, trừ khi người đó là Owner duy nhất và hệ thống đang bật "chế độ đội nhỏ". Mỗi lần tự duyệt trong chế độ này được ghi rõ vào Nhật ký kiểm toán `[ASSUMPTION]`.
  - Chỉ Owner bật hoặc tắt được chế độ đội nhỏ. Mỗi lần bật hoặc tắt được ghi Nhật ký kiểm toán.
  - Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính.
- **Thay đổi cấu hình tài chính** gồm: bảng ánh xạ trạng thái (FR-22), quy tắc hoa hồng và tỉ lệ nhập tay (FR-69, FR-87), Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế (FR-89), ngưỡng chi trả và lịch Kỳ chi trả (FR-28) `[ASSUMPTION]`, ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85).
  - Mỗi thay đổi do một Tài khoản quản trị đề xuất và một tài khoản Owner khác duyệt.
  - Thay đổi có hiệu lực từ lúc duyệt và không áp ngược cho Bút toán đã khả dụng.
- Không Tài khoản quản trị nào thực hiện thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình (FR-59).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72).
- Ngưỡng tự duyệt Điều chỉnh của Kế toán là 200.000đ mỗi Bút toán và 500.000đ cộng dồn cho một Thành viên trong 30 ngày, tính riêng cho Điều chỉnh dương và Điều chỉnh âm `[ASSUMPTION]`. Vượt ngưỡng thì cần Owner duyệt.

**Cấu hình đội tối thiểu lúc ra mắt:** một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả. Các Vai trò khác được giao thêm khi đội lớn lên `[ASSUMPTION]`.

### 4.3 Hệ thống bên ngoài

Danh mục API bên ngoài theo từng luồng nghiệp vụ nằm ở addendum §J.

| Hệ thống | Loại | Trao đổi với nền tảng | Ràng buộc đã biết (nguồn research) |
|---|---|---|---|
| **Shopee Affiliate Open API** | Kênh affiliate trực tiếp | Tìm Sản phẩm theo từ khóa hoặc ID (tên, ảnh, giá, % giảm, lượng bán, tỉ lệ Hoa hồng); sinh short link có tối đa 5 Sub_id; báo cáo chuyển đổi và báo cáo đã duyệt | Cấp theo tài khoản, có thể không được cấp, bị đóng băng hoặc blacklist (R-21); không có webhook nên phải polling; không có dữ liệu flash sale; cookie 7 ngày [1][24][28][30] |
| **AccessTrade VN** | Mạng affiliate | Datafeed Lazada (không tìm theo từ khóa); feed TikTok Shop (có tìm theo từ khóa); sinh link sub1–sub4; API giao dịch (chờ/duyệt/hủy); postback (chưa xác nhận cho VN, nên đồng bộ định kỳ là đường chính); thông tin chiến dịch và coupon | 10 request/phút; đối soát 2–4 tháng; chỉ trả khoản đã duyệt, tối thiểu 200.000đ, trả ngày 18 và 25 [12][13][25][29] |
| **Ecomobi** | Mạng affiliate (dự phòng cho TikTok Shop) | Sinh link TikTok Shop không cần tài khoản creator; báo cáo đơn | Hoa hồng 5–20%; cấm cookie dropping và spam [20] |
| **Involve Asia** | Mạng affiliate (dự phòng) | Postback có aff_sub1–5 | Chưa đánh giá độ phủ Nhà bán VN [27] |
| **Tiki** (Nhà bán ứng viên) | Chưa cấu hình | Không có trao đổi nào lúc ra mắt. Tiki chỉ được cấu hình khi có Chương trình | Chưa xác nhận kênh affiliate cho Tiki; chỉ có API không chính thức [3]. Không có trong dữ liệu khởi tạo (§9.1, §13 Q5) |
| **Nhà bán ngoài TMĐT** (du lịch, giáo dục…) và chương trình affiliate riêng của họ | Nhà bán / kênh affiliate | Link affiliate, dữ liệu Sản phẩm và giá (nếu có), báo cáo chuyển đổi, Voucher | Research chưa khảo sát. Điều khoản cashback, thời gian duyệt và dữ liệu khác nhau theo từng Nhà bán (§13 Q18) |
| **Nguồn Deal bổ sung** | Nguồn dữ liệu | Danh sách flash sale, deal sốc, bán chạy | Không Sàn TMĐT nào có API flash sale chính thức. Mọi nguồn đều best-effort, có thể gãy bất cứ lúc nào [5][9][14] |
| **App và web của các Nhà bán** | Đích điều hướng | Nhận người dùng từ Link hoàn tiền; mở app nếu đã cài | Attribution chỉ được giữ khi đi qua link do hệ thống affiliate sinh [46][53] |
| **Ngân hàng của Chủ hệ thống** | Thanh toán (thao tác tay) | Kế toán chuyển khoản ngoài hệ thống. Nền tảng cung cấp thông tin chuyển khoản, file lô và mã QR; nhận lại tên chủ tài khoản ngân hàng trả về và mã giao dịch do Kế toán nhập (FR-29); nhận sao kê tài khoản chi để đối chiếu (FR-90) | `[ASSUMPTION: bản đầu không tích hợp API ngân hàng]` |
| **Google** | Định danh | Đăng nhập bằng Google | — |
| **Nhà cung cấp SMS/OTP** | Định danh | Gửi OTP xác thực số điện thoại, xác nhận đổi Tài khoản nhận tiền, và thông báo bảo mật (FR-57) | `[ASSUMPTION]` |
| **Nhà cung cấp email** | Thông báo | Email xác thực, thông báo đơn và chi trả | `[ASSUMPTION]` |
| **Zalo (OA / ZNS)** | Thông báo | Cảnh báo giá, thông báo đơn và chi trả | Thông báo chủ động có thể phải dùng tin mẫu trả phí `[ASSUMPTION]` |
| **Telegram Bot** | Thông báo | Cảnh báo giá, thông báo đơn | — |
| **Web Push (trình duyệt)** | Thông báo | Cảnh báo giá, thông báo đơn | iOS chỉ nhận khi PWA đã được thêm ra màn hình chính |
| **Meta Graph API (Facebook Page)** | Kênh MXH | Đăng và lên lịch Bài đăng lên Fan Page; đọc tương tác | Chỉ đăng lên Fan Page, không dùng trang cá nhân; cấm đăng tự động tần suất cao [16][59][60][68] |
| **Instagram Content Publishing** | Kênh MXH | Đăng ảnh, carousel, Reels, Story | Khoảng 50 bài/24h; link trong caption không bấm được; API không đặt được link vào bio hay Story [61][62] |
| **TikTok** | Kênh MXH (đăng tay) | Tải gói Bài đăng đã duyệt về để đăng tay | Mỗi bài cần người xác nhận; chưa đăng qua API ở bản đầu [64][65] |
| **Nhà cung cấp LLM** | Dịch vụ AI | AI làm mượt, AI kiểm tra rủi ro, gợi ý bản nháp | Không gửi dữ liệu cá nhân Thành viên sang nhà cung cấp LLM |
| **MMP** (đo cài app và sự kiện trong app) | Đo lường | Chưa tích hợp ở bản đầu | Mẫu M9 chỉ dùng được khi kênh affiliate tự báo sự kiện (FR-87) `[ASSUMPTION]` |

## 5. Tính năng

**Chỉ mục FR theo mục.** Số FR là số toàn cục, không theo thứ tự mục.

| Mục | FR |
|---|---|
| §5.1 Tài khoản Thành viên & Tài khoản nhận tiền | FR-1 đến FR-4 |
| §5.2 Chuyển đổi link nhận hoàn tiền | FR-5 đến FR-10, FR-82 |
| §5.3 Săn Deal | FR-11 đến FR-15, FR-93 |
| §5.4 Tìm kiếm & So sánh giá | FR-16 đến FR-19, FR-83 |
| §5.5 Social Publisher | FR-76, FR-77, FR-49, FR-78, FR-79, FR-50 đến FR-56 |
| §5.6 Ghi nhận đơn & đối soát | FR-20 đến FR-23 |
| §5.7 Sổ hoàn tiền & chi trả | FR-24 đến FR-30, FR-89, FR-90 |
| §5.8 Dịch vụ chính sách | FR-31 đến FR-37 |
| §5.9 Giới thiệu bạn bè | FR-38 đến FR-40 |
| §5.10 Lịch sử giá & Cảnh báo giá | FR-41 đến FR-45 |
| §5.11 Kho Voucher | FR-46 đến FR-48 |
| §5.12 Thông báo cho Thành viên | FR-57, FR-58 |
| §5.13 CMS — Quản trị tài khoản, Vai trò & Quyền | FR-59 đến FR-61 |
| §5.14 CMS — Nội dung | FR-62 đến FR-65 |
| §5.15 CMS — Khiếu nại & hỗ trợ Thành viên | FR-66, FR-67 |
| §5.16 Khung Lĩnh vực động | FR-84, FR-80, FR-85, FR-86, FR-87, FR-81, FR-88, FR-92, FR-91, FR-68, FR-69 |
| §5.17 Chống gian lận | FR-70 đến FR-72 |
| §5.18 Báo cáo & Nhật ký kiểm toán | FR-73 đến FR-75 |

### 5.1 Tài khoản Thành viên & Tài khoản nhận tiền

**Mô tả:**
- Thành viên đăng ký bằng số điện thoại, email hoặc Google.
- Thành viên khai Tài khoản nhận tiền: ngân hàng, số tài khoản, tên chủ tài khoản. Mặc định phải khai ngay khi tạo tài khoản; cấu hình đổi được sang "trước Yêu cầu chi trả đầu tiên" (FR-2).
- Chủ hệ thống chỉ chuyển khoản khi tên chủ tài khoản mà ngân hàng trả về khớp với tên Thành viên đã khai (FR-29).
- Đổi Tài khoản nhận tiền là thao tác nhạy cảm: phải xác thực lại và có thời gian chờ để chống chiếm đoạt tài khoản.

Phục vụ UJ-1, UJ-6.

**Yêu cầu chức năng:**

#### FR-1: Đăng ký và đăng nhập

Khách đăng ký và đăng nhập bằng số điện thoại (có OTP), email (có xác thực) hoặc Google.

**Hệ quả (kiểm thử được):**
- Một số điện thoại hoặc một email chỉ gắn với một Thành viên.
- Thành viên đăng nhập bằng email hoặc Google mà chưa có số điện thoại phải bổ sung và xác thực số điện thoại trước khi khai Tài khoản nhận tiền `[ASSUMPTION]`. Số điện thoại này nhận OTP và thông báo bảo mật qua SMS (FR-3, FR-57).
- Thành viên phải đồng ý Điều khoản sử dụng và Chính sách xử lý dữ liệu cá nhân trước khi tài khoản được tạo. Hệ thống lưu phiên bản điều khoản và thời điểm đồng ý.
- Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn [94]. Các mục đích gồm tối thiểu: cung cấp dịch vụ hoàn tiền và chi trả, thông báo, tin khuyến mại, và chống gian lận (thu dấu vết thiết bị và mạng cho FR-70).
- Khách xác nhận mình từ 18 tuổi trở lên khi đăng ký `[ASSUMPTION]`. Quy trình đồng ý của người giám hộ nằm ngoài phạm vi bản đầu (§9.2).
- Đăng ký không yêu cầu định danh điện tử (eKYC). Đây là quyết định của anh ngày 2026-11-18, xem §7 về Luật 122/2025 Điều 25.

#### FR-2: Khai Tài khoản nhận tiền

Thành viên khai Tài khoản nhận tiền: chọn ngân hàng từ danh sách, nhập số tài khoản và tên chủ tài khoản. Thời điểm bắt buộc khai là một cấu hình có hai giá trị: "lúc đăng ký" (mặc định) và "trước Yêu cầu chi trả đầu tiên".

**Hệ quả (kiểm thử được):**
- Với cấu hình "lúc đăng ký", khai Tài khoản nhận tiền là bước cuối của đăng ký. Chưa khai đủ ba trường thì không hoàn tất được đăng ký.
- Với cấu hình "trước Yêu cầu chi trả đầu tiên", Thành viên chưa khai vẫn dùng được mọi tính năng khác. Khi Số dư khả dụng lần đầu đạt ngưỡng tối thiểu, Thành viên nhận thông báo nhắc khai Tài khoản nhận tiền, kèm ngày chốt của Kỳ chi trả tới. Tới thời điểm chốt mà chưa khai thì hệ thống không tạo Yêu cầu chi trả, và số dư được cộng dồn sang kỳ sau (FR-28).
- Đổi cấu hình không cần phát hành phiên bản mới, cần Owner thực hiện, và được ghi Nhật ký kiểm toán. Thành viên đã khai giữ nguyên dữ liệu.
- Màn hình khai làm nổi bật ba trường ngân hàng, số tài khoản và tên chủ tài khoản, kèm cảnh báo: "Khai sai thì bạn sẽ không nhận được tiền." Thành viên phải xác nhận đã kiểm tra trước khi lưu.
- Tên chủ tài khoản được chuẩn hóa: chữ in hoa, không dấu.
- Sau khi lưu, mọi màn hình hiển thị số tài khoản ở dạng che (ví dụ `•••• 6789`).
- Hệ thống không so tên chủ tài khoản với thông tin khác do Thành viên tự khai. Tên chủ tài khoản được kiểm với tên mà ngân hàng trả về lúc Kế toán chuyển khoản (FR-29). Đây là biện pháp bù cho việc chưa eKYC (§7).
- Thành viên tự chịu trách nhiệm về tính đúng của Tài khoản nhận tiền. Màn hình khai báo ghi rõ điều này.
- Tên chủ tài khoản do ngân hàng trả về không khớp thì Yêu cầu chi trả bị từ chối và số tiền trả về Số dư khả dụng (FR-29). Chuyển khoản thất bại thì đi theo nhánh *Chuyển thất bại* của FR-29. Nếu chuyển khoản đã thành công tới đúng tài khoản Thành viên khai, với tên khớp, nền tảng không chi lại, kể cả khi Thành viên khai nhầm.

#### FR-3: Đổi Tài khoản nhận tiền

Thành viên đổi Tài khoản nhận tiền sau khi xác thực lại bằng OTP.

**Hệ quả (kiểm thử được):**
- OTP gửi qua SMS tới số điện thoại đã xác thực (FR-1).
- Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt `[ASSUMPTION]` thì Kỳ chi trả đó chưa chi tới tài khoản mới: hệ thống không tạo Yêu cầu chi trả cho Thành viên ở kỳ đó, và Số dư khả dụng được cộng dồn sang kỳ sau (FR-28). Ví dụ: với ngày chốt 15, tài khoản đổi lúc 10:00 ngày 14 thì kỳ ngày 20 không chi.
- Đổi Tài khoản nhận tiền sau thời điểm chốt nhưng trước khi yêu cầu của kỳ sang *Đã chuyển* thì yêu cầu đó chuyển sang *Đã hủy* với lý do "Tài khoản nhận tiền đã thay đổi". Số tiền trả về Số dư khả dụng và đi vào kỳ sau. File hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-29, FR-30).
- Yêu cầu chi trả đầu tiên tới một Tài khoản nhận tiền mới mang nhãn "tài khoản mới" trong hàng đợi xác minh của Kế toán.
- Hệ thống gửi thông báo tới mọi kênh thông báo đã xác thực của Thành viên, gồm SMS.
- Lịch sử thay đổi được lưu vào Nhật ký kiểm toán. Bản ghi chỉ chứa dữ liệu đã che.

#### FR-4: Hồ sơ và quyền dữ liệu

Thành viên xem và sửa hồ sơ, tải dữ liệu cá nhân của mình, và yêu cầu xóa tài khoản.

**Hệ quả (kiểm thử được):**
- Tài khoản có Số dư khả dụng âm không xóa được. Trong lúc số dư âm, Mã giới thiệu của Thành viên đó không nhận thêm Người được giới thiệu mới. Hệ thống giải thích lý do.
- Tài khoản có Yêu cầu chi trả đang mở không xóa được cho tới khi yêu cầu đó kết thúc.
- Khi yêu cầu xóa mà còn Số dư khả dụng dương, Thành viên chọn một trong hai cách:
  - nhận chi số dư đó: hệ thống tạo Yêu cầu chi trả cuối ở thời điểm chốt của Kỳ chi trả kế tiếp, không áp ngưỡng tối thiểu của FR-28;
  - xác nhận hai lần việc từ bỏ số dư. Hệ thống sinh Bút toán Điều chỉnh âm tương ứng.
- Số dư chờ duyệt không chặn xóa. Thành viên chọn nhận chi khi các Bút toán đó khả dụng, ở Kỳ chi trả kế tiếp và không áp ngưỡng tối thiểu, hoặc từ bỏ. Nếu chọn nhận chi, tài khoản ở trạng thái chờ xóa: chỉ giữ Tài khoản nhận tiền và kênh thông báo cho tới khi chi xong.
- Khi xóa, dữ liệu cá nhân được ẩn danh. Bút toán được giữ lại cho mục đích kế toán và thuế.
- Dữ liệu phục vụ thuế và kế toán (tên chủ tài khoản, số tiền, ngày chi, số khấu trừ) được giữ theo thời hạn luật định (§13 Q2), tách khỏi luồng ẩn danh.
- Số điện thoại và Tài khoản nhận tiền của tài khoản đã xóa mà còn nợ, hoặc của tài khoản đã bị khóa vĩnh viễn, được giữ ở dạng băm để chặn đăng ký lại (FR-72).

### 5.2 Chuyển đổi link nhận hoàn tiền (Trụ cột 1)

**Mô tả:**
- Người dùng dán Link gốc của bất kỳ Nhà bán nào đang bật.
- Hệ thống giải mã link rút gọn, nhận diện Nhà bán và Sản phẩm, rồi lấy tên, ảnh, giá, Shop và rating từ Nguồn dữ liệu.
- Nếu link không trỏ tới một Sản phẩm cụ thể, hoặc Nhà bán không cung cấp thông tin Sản phẩm, hệ thống hiện Cửa hàng hoàn tiền của Nhà bán đó.
- Hệ thống tính Hoàn tiền dự kiến theo quy tắc hoa hồng và Trần hoa hồng của Chương trình, và Tỉ lệ chia của Chính sách hoàn tiền đang có hiệu lực.
- Thẻ tóm tắt hiện: Giá bán → Hoàn tiền dự kiến → Giá sau hoàn.
- Nút mua dẫn tới Link hoàn tiền và mở app Nhà bán nếu có.
- Nếu Sản phẩm có Nhóm sản phẩm tương đương trên Nhà bán khác với Giá sau hoàn thấp hơn, hệ thống gợi ý thêm.

Phục vụ UJ-1.

**Yêu cầu chức năng:**

#### FR-5: Nhận diện Link gốc

Khách hoặc Thành viên dán Link gốc của bất kỳ Nhà bán nào đang bật. Hệ thống nhận diện Nhà bán theo mẫu link cấu hình cho từng Nhà bán (FR-80), và trả về mã Sản phẩm nếu link trỏ tới một Sản phẩm cụ thể.

**Hệ quả (kiểm thử được):**
- Nhận diện đúng link rút gọn và URL sản phẩm đầy đủ của từng Nhà bán đang mở, ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`.
- Link của Nhà bán đang bật nhưng không phải trang Sản phẩm thì dẫn tới Cửa hàng hoàn tiền của Nhà bán đó (FR-82).
- Nhà bán không có hoàn tiền và không có thông tin Sản phẩm thì hiện "Nhà bán này chưa có hoàn tiền", kèm link thường nếu Chương trình cho phép (FR-85).
- Link trỏ tới Sản phẩm của một Chương trình không có năng lực deeplink tới trang cụ thể (FR-81) thì Link hoàn tiền dẫn về trang chủ Nhà bán, và thẻ ghi rõ điều này.
- Link của Nhà bán chưa cấu hình (ví dụ Tiki khi chưa có Chương trình), hoặc link hết hạn, thì hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link. Tên miền chưa cấu hình được ghi lại để Admin vận hành xem xét bổ sung Nhà bán.
- Link gốc có sẵn tham số tracking của bên thứ ba (ví dụ link affiliate của một KOC): hệ thống bỏ các tham số đó rồi sinh Link hoàn tiền như với link thường. Việc bỏ tham số là cấu hình theo Chương trình, mặc định bật (quyết định của anh ngày 2026-11-18). Admin vận hành tắt được cho từng Chương trình (FR-85).
- Khi cấu hình tắt mà Link gốc có tham số tracking của bên thứ ba, hệ thống không sinh Link hoàn tiền từ link đó và hướng người dùng lấy link sản phẩm không có tham số `[ASSUMPTION]`. Rủi ro kênh coi việc bỏ tham số là chiếm link ghi ở §13 Q1 và R-1.

#### FR-6: Hiển thị thông tin Sản phẩm

Hệ thống hiển thị tên, ảnh gốc, giá hiện tại (và Giá gốc nếu đang giảm), tên Shop, rating của Sản phẩm, kèm thời điểm lấy dữ liệu.

**Hệ quả (kiểm thử được):**
- Ảnh hiển thị là ảnh gốc từ Nguồn dữ liệu, không bị chỉnh sửa.
- Nếu Nguồn dữ liệu không trả được giá, thẻ vẫn hiện được, ghi "Chưa lấy được giá", và không hiện Giá sau hoàn.

#### FR-7: Tính Hoàn tiền dự kiến

Hệ thống tính Hoàn tiền dự kiến theo công thức: `min(Hoa hồng ước tính, Trần hoa hồng) × Tỉ lệ chia`. Hoa hồng ước tính được tính từ quy tắc hoa hồng của Chương trình sẽ dùng cho Lượt chuyển đổi (FR-85, FR-87). Ví dụ: với mẫu %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mẫu số tiền cố định, đó là số tiền cho mỗi Hành động chuyển đổi. Trong đó:
- Tỉ lệ Hoa hồng áp dụng lấy từ quy tắc hoa hồng của Chương trình (FR-87).
- Trần hoa hồng áp theo cấp mà Chương trình khai: dòng đơn hoặc đơn (FR-85).
- Tỉ lệ chia lấy từ Chính sách hoàn tiền đang có hiệu lực tại thời điểm tính, theo quy tắc có bộ chọn khớp với Sản phẩm (FR-31).

**Hệ quả (kiểm thử được):**
- Kết quả làm tròn xuống tới 100đ `[ASSUMPTION]`.
- Chương trình có Quyền hoàn tiền *Cấm* thì không hiện Hoàn tiền dự kiến (FR-85).
- Khi một quy tắc loại trừ của Chương trình khớp với Sản phẩm (FR-87), thẻ hiện "Không có hoàn tiền cho loại hàng này".
- Với mẫu theo bậc (M4) hoặc mẫu chỉ khách mới (M6), Hoàn tiền dự kiến dùng mức thấp nhất để không hứa quá `[ASSUMPTION]`.
- Với Chương trình trả bằng ngoại tệ, Hoàn tiền dự kiến quy đổi sang VND theo Tỉ giá quy đổi hiện hành của Chương trình.
- Hiển thị ở dạng "Hoàn tiền dự kiến", có chú thích:
  - Tiền hoàn tính theo Chính sách tại thời điểm đặt đơn. Con số thật có thể khác con số đang hiện nếu Chính sách đổi trước lúc đặt (FR-24).
  - Tiền hoàn tính theo điều kiện của Nhà bán (với Sàn TMĐT: trên Giá trị thuần sau voucher, không gồm phí ship).
  - Mỗi dòng đơn hoặc mỗi đơn bị giới hạn bởi Trần hoa hồng, theo cấp của Chương trình.
  - Đơn hủy hoặc trả hàng thì mất tiền hoàn.
  - Thời gian chờ dự kiến theo cấu hình của Chương trình (với Sàn TMĐT thường là 1–4 tháng).
- Khi Kỳ hiệu lực của phiên bản Chính sách đang áp cho Sản phẩm còn dưới 2 giờ, thẻ ghi giờ kết thúc của mức hoàn đó `[ASSUMPTION]`.
- Khi Trần hoa hồng đang giới hạn mức hoàn, thẻ ghi "Đã đạt mức hoàn tối đa mỗi đơn".
- Với cùng đầu vào và cùng phiên bản Chính sách, kết quả luôn giống nhau.
- Thay đổi tỉ lệ Hoa hồng hoặc Chính sách thì áp dụng cho các lần tính sau, không sửa các Lượt chuyển đổi đã có.

#### FR-8: Sinh Link hoàn tiền

Thành viên bấm nút mua thì nhận một Link hoàn tiền gắn Sub_id của mình, sinh qua kênh affiliate của Nhà bán đó.

**Hệ quả (kiểm thử được):**
- Sub_id không chứa số điện thoại, email hay họ tên. Từ Sub_id, hệ thống truy ngược được về Thành viên và Lượt chuyển đổi.
- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, Chương trình, kênh truy cập (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách dùng để tính Hoàn tiền dự kiến, và Bài đăng nguồn nếu người dùng đến từ trang Sản phẩm mở từ một Bài đăng (FR-53).
- Phiên bản Chính sách lưu trên Lượt chuyển đổi chỉ dùng để hiển thị. Bút toán dùng phiên bản có hiệu lực tại Thời điểm đặt đơn (FR-24).
- Với Chương trình cho phép dựng link theo mẫu, Link hoàn tiền được dựng từ mẫu, không gọi API của kênh affiliate mỗi lần (FR-86).
- Cảnh báo của Chương trình (FR-82) hiện ngay trước khi người dùng đi tới Nhà bán, ở mọi bề mặt sinh Link hoàn tiền: thẻ tóm tắt, thẻ Deal, bảng so sánh, Cửa hàng hoàn tiền, Sản phẩm nổi bật, thông báo Cảnh báo giá.
- Khi kênh affiliate của Nhà bán đang lỗi, hệ thống không tạo link thiếu tracking. Hệ thống báo "Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]".
- Khách bấm nút mua thì nhận lời mời đăng nhập. Nếu Khách bỏ qua, link đi tới Nhà bán mang Sub_id loại khách kèm mã Lượt chuyển đổi, không gắn với Thành viên nào `[ASSUMPTION]`.
- Thành viên chưa khai Tài khoản nhận tiền (khi FR-2 cấu hình "trước Yêu cầu chi trả đầu tiên") vẫn nhận Link hoàn tiền như thường.

#### FR-9: Mở thẳng app Nhà bán

Trên điện thoại đã cài app Nhà bán, bấm Link hoàn tiền thì mở thẳng trang Sản phẩm trong app mà vẫn giữ attribution. Nếu chưa cài app, link mở trang web của Nhà bán.

**Hệ quả (kiểm thử được):**
- Bộ kiểm thử attribution phải đạt cho từng Nhà bán trước khi Nhà bán đó mở (FR-88, §9.3). Bộ này gồm đơn thử thật trên: Safari iOS, Chrome Android, PWA ở chế độ standalone trên iOS và Android, và trình duyệt trong các app Zalo, Facebook, Telegram, Instagram, TikTok. Đạt khi Sub_id xuất hiện trong báo cáo đơn của kênh affiliate.
- Bộ kiểm thử được chạy lại định kỳ (mặc định hằng tháng `[ASSUMPTION]`) và sau mỗi lần đổi Bộ kết nối. Kết quả theo Nhà bán và trình duyệt là số liệu của SM-3. Tỉ lệ đạt tụt dưới ngưỡng của SM-3 thì Admin vận hành nhận cảnh báo.
- Cách đặt đơn thử hợp lệ theo điều khoản của từng kênh affiliate là câu hỏi §13 Q25.
- Không dùng trang trung gian hiển thị nội dung, chuyển hướng bằng script, hay pop-up. Chuyển hướng 302 phía máy chủ để đếm click được phép, nếu bộ kiểm thử attribution vẫn đạt với chuyển hướng đó (FR-53).

**Ghi chú:** research không tìm thấy bằng chứng rằng custom scheme (`shopee://`) giữ được attribution [46][53]. Cơ chế cụ thể ghi trong addendum.

#### FR-10: Gợi ý Nhà bán khác rẻ hơn (Upsell Checker)

Khi Sản phẩm thuộc một Nhóm sản phẩm tương đương có độ tin cậy từ ngưỡng cấu hình trở lên, hệ thống hiện các Nhà bán khác có Giá sau hoàn thấp hơn, kèm chênh lệch.

**Hệ quả (kiểm thử được):**
- Dưới ngưỡng độ tin cậy thì không hiện gợi ý.
- Gợi ý ghi thời điểm lấy giá. Gợi ý không dùng từ "rẻ nhất" (§7).
- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).
- Với Chương trình có ràng buộc xếp hạng (FR-85), gợi ý tuân theo luật đã khai. Luật không thực hiện được thì không hiện gợi ý liên quan tới Chương trình đó `[ASSUMPTION]`.

#### FR-82: Cửa hàng hoàn tiền

Mỗi Nhà bán đang bật có một Cửa hàng hoàn tiền. Trang này ghi:
- mức hoàn theo Ngành hàng (tỉ lệ hoặc số tiền cố định);
- Hành động chuyển đổi được tính;
- điều kiện hoàn tiền;
- Thời gian duyệt dự kiến;
- Voucher đang có.

Nút "Đi tới [Nhà bán]" dẫn tới Link hoàn tiền trỏ về trang chủ hoặc trang người dùng chọn của Nhà bán.

**Hệ quả (kiểm thử được):**
- Người dùng duyệt danh sách Cửa hàng hoàn tiền theo Lĩnh vực và Ngành hàng, và tìm được theo tên Nhà bán.
- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực. Khi mức khác nhau theo Ngành hàng hoặc theo bậc, mức hoàn hiện dạng khoảng, ví dụ "Hoàn từ 1,5% tới 4,2%"; mức cố định hiện dạng "Hoàn 40.000đ mỗi khóa học". Mức thấp của khoảng dùng cùng nguyên tắc thận trọng như FR-7.
- Cửa hàng hoàn tiền ghi rõ các Ngành hàng không được hoàn: Ngành hàng bị chặn (FR-64) và loại hàng bị loại trừ theo quy tắc của Chương trình (FR-87).
- Cảnh báo cho Thành viên gắn được từ ba nguồn: giới hạn điều khoản của Chương trình (FR-85), Mẫu vòng đời đơn (FR-84), và đặc điểm tracking của Chương trình. Cảnh báo hiện trên Cửa hàng hoàn tiền và ở mọi đường đi tới Nhà bán (FR-8). Ví dụ với du lịch:
  - đặt và thanh toán bằng tên của chính mình (theo cách đọc điều 4.1.7 về Reselling của Agoda; đây là suy luận) [D-18];
  - không đặt qua đại lý hoặc bên thứ ba (Trip.com, theo điều khoản ShopBack) [D-30];
  - hoàn tất trên cùng thiết bị [D-23];
  - tiền hoàn duyệt sau ngày trả phòng [D-18][D-23].
- Chương trình không có năng lực deeplink tới trang cụ thể (FR-81) thì nút "Đi tới [Nhà bán]" chỉ dẫn về trang chủ Nhà bán.
- Khách bấm nút đi tới thì áp dụng cùng quy tắc như FR-8.

### 5.3 Săn Deal — "Deal chồng Deal" (Trụ cột 2)

**Mô tả:**
- Trang Deal là nơi người dùng quay lại hằng ngày.
- Hệ thống liên tục thu thập Deal (flash sale, deal sốc, bán chạy) từ các Nguồn dữ liệu được phép (NFR-12) của mọi Nhà bán có Năng lực Deal. Ngoài TMĐT, Deal có thể là phòng giờ chót, vé khuyến mại, khóa học giảm giá.
- Admin vận hành có thể thêm Deal thủ công, ghim, sắp xếp hoặc ẩn Deal.
- Mỗi thẻ Deal hiện ba con số: Giá deal kèm % giảm của Nhà bán, Hoàn tiền dự kiến, và Giá sau hoàn.

Phục vụ UJ-2.

**Yêu cầu chức năng:**

#### FR-11: Thu thập Deal

Hệ thống thu thập Deal định kỳ từ mọi Nguồn dữ liệu đang bật và được phép theo NFR-12. Mỗi Deal gồm: Nhà bán, Sản phẩm, Giá gốc, Giá deal, % giảm, thời điểm bắt đầu và kết thúc (nếu có), tỉ lệ đã bán (nếu có), Ngành hàng.

**Hệ quả (kiểm thử được):**
- Mỗi Deal lưu Nguồn dữ liệu và thời điểm cập nhật gần nhất.
- Khi một Nguồn dữ liệu lỗi, Deal từ các nguồn khác vẫn hiện bình thường. Admin vận hành nhận cảnh báo sức khỏe nguồn (FR-68).
- Một Sản phẩm xuất hiện ở nhiều nguồn chỉ hiện thành một thẻ Deal. Khi các nguồn cho Giá deal hoặc giờ kết thúc khác nhau, hệ thống lấy theo thứ tự ưu tiên của Nguồn dữ liệu; cùng ưu tiên thì lấy dữ liệu mới nhất.
- Khi một Nhà bán chưa có Nguồn dữ liệu Deal nào được phép (§13 Q8), Deal của Nhà bán đó chỉ gồm Deal nhập tay (FR-15) và Sản phẩm có % giảm lấy từ feed chính thức.

#### FR-12: Thẻ Deal chồng Deal

Mỗi thẻ Deal hiện:
- huy hiệu Nhà bán (logo hoặc tên chữ, theo cờ "được phép dùng logo" của FR-80);
- Giá deal, kèm tag % giảm của Nhà bán so với Giá gốc. % giảm tính trên giá của Nhà bán, không gộp Hoàn tiền dự kiến;
- Hoàn tiền dự kiến;
- Giá sau hoàn, tức giá cuối sau khi Thành viên nhận tiền hoàn;
- đồng hồ đếm ngược tới khi Deal kết thúc;
- thanh tiến trình đã bán, kèm nhãn "Sắp cháy hàng" khi tỉ lệ đã bán vượt ngưỡng cấu hình (mặc định 80% `[ASSUMPTION]`).

**Hệ quả (kiểm thử được):**
- Ba con số Giá deal, Hoàn tiền dự kiến và Giá sau hoàn luôn hiện cùng nhau. Chương trình không có hoàn tiền thì thẻ hiện Giá deal kèm nhãn "chưa có hoàn tiền", không hiện hai con số còn lại.
- Thẻ và mọi nhãn trên trang Deal không dùng các từ "kịch sàn", "nhất" hay "rẻ nhất" (§7).
- Deal không có thời điểm kết thúc thì không hiện đồng hồ.
- Deal không có tỉ lệ đã bán thì không hiện thanh tiến trình.
- Khi Deal hết giờ, thẻ chuyển trạng thái "Đã kết thúc lúc HH:MM" và nút mua bị tắt, không cần tải lại trang.

#### FR-13: Lọc và sắp xếp Deal

Người dùng lọc Deal theo Lĩnh vực, theo Ngành hàng (ví dụ Công nghệ, Thời trang, Nhà cửa đời sống, Mỹ phẩm, Mẹ & Bé với TMĐT; Khách sạn, Tour với Du lịch; cùng các Ngành hàng khác cấu hình trong CMS), theo Nhà bán, theo khoảng giá. Người dùng sắp xếp theo % giảm, sắp kết thúc, hoặc mới nhất.

**Hệ quả (kiểm thử được):**
- Bộ lọc được giữ trên URL để chia sẻ được.
- Kết quả lọc rỗng thì hiện gợi ý bỏ bớt điều kiện lọc.

#### FR-14: Tự ẩn Deal không còn đúng

Hệ thống tự ẩn Deal khi Deal đã hết giờ, Sản phẩm hết hàng, hoặc giá thực tế lệch quá ngưỡng cấu hình so với Giá deal ở lần kiểm tra gần nhất (mặc định lệch quá 5% `[ASSUMPTION]`).

**Hệ quả (kiểm thử được):**
- Với Nhà bán có năng lực giá thời gian thực (FR-81), trước khi sinh Link hoàn tiền từ thẻ Deal, hệ thống kiểm tra lại giá Sản phẩm. Nếu giá đã thay đổi, hệ thống hiện giá mới trước khi chuyển người dùng sang Nhà bán.
- Nhà bán không có năng lực giá thời gian thực thì thẻ ghi "giá lúc HH:MM, có thể đã đổi" thay vì kiểm tra lại.

#### FR-15: Quản lý Deal trong CMS

Admin vận hành thêm Deal thủ công, ghim Deal lên đầu, sắp thứ tự, đặt khung thời gian hiển thị, và ẩn hoặc hiện Deal. Biên tập viên đề xuất Deal để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Deal ghim vẫn tự ẩn theo FR-14. Admin vận hành nhận thông báo khi điều đó xảy ra.
- Mọi thao tác ghim, ẩn, sắp xếp đều ghi vào Nhật ký kiểm toán.

#### FR-93: Sản phẩm nổi bật

Admin vận hành chọn Sản phẩm nổi bật để hiện ở trang chủ: chọn, ghim, sắp thứ tự và đặt khung giờ hiển thị. Biên tập viên đề xuất Sản phẩm nổi bật để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Mỗi Sản phẩm nổi bật hiện Giá bán, Hoàn tiền dự kiến và Giá sau hoàn như thẻ tóm tắt (FR-6, FR-7).
- Sản phẩm nổi bật tự ẩn khi hết hàng, khi hết khung giờ hiển thị, hoặc khi giá lệch quá ngưỡng như FR-14. Admin vận hành nhận thông báo khi điều đó xảy ra.
- Sản phẩm thuộc Ngành hàng bị chặn (FR-64), hoặc của Nhà bán không ở trạng thái Đang mở (FR-88), thì không chọn được.
- Mọi thao tác chọn, ghim, sắp xếp, ẩn đều ghi vào Nhật ký kiểm toán.

### 5.4 Tìm kiếm & So sánh giá đa Nhà bán (Trụ cột 3)

**Mô tả:**
- Người dùng gõ tên, model hoặc mã sản phẩm.
- Người dùng chọn Lĩnh vực (mặc định TMĐT). Mỗi Lĩnh vực có tham số tìm kiếm riêng (FR-83), ví dụ Du lịch cần điểm đến, ngày và số khách.
- Hệ thống tìm song song trên mọi Nhà bán của Lĩnh vực đó có Năng lực tìm kiếm, rồi gộp kết quả vào một bảng sắp theo Giá sau hoàn.
- Bảng hiện cả Giá bán và Giá sau hoàn.
- Kết quả về tới đâu hiện tới đó. Nhà bán nào chậm hoặc lỗi thì được ghi rõ.

Phục vụ UJ-3.

**Yêu cầu chức năng:**

#### FR-16: Tìm kiếm đa Nhà bán

Người dùng chọn Lĩnh vực, nhập từ khóa và các tham số tìm kiếm của Lĩnh vực đó. Hệ thống trả danh sách Sản phẩm liên quan từ các Nhà bán của Lĩnh vực, mỗi Sản phẩm có: tên, ảnh, Nhà bán, Shop, Giá bán, Hoàn tiền dự kiến, Giá sau hoàn, rating, lượng bán (nếu có).

**Hệ quả (kiểm thử được):**
- Kết quả của Nhà bán trả về trước được hiện trước, không chờ Nhà bán chậm nhất.
- Nhà bán nào lỗi hoặc quá thời gian chờ thì hiện dòng "Chưa lấy được kết quả từ [Nhà bán]".
- Với Nhà bán mà Nguồn dữ liệu không tìm được theo từ khóa, hoặc có hạn mức gọi API thấp, hệ thống tìm trên chỉ mục do hệ thống tự lưu và ghi thời điểm cập nhật của chỉ mục. Chỉ mục tự lưu chỉ được dùng khi điều khoản của Chương trình không cấm lưu (FR-85, NFR-12).

#### FR-17: Bảng đối sánh

Bảng kết quả sắp mặc định theo Giá sau hoàn tăng dần. Mỗi dòng có hai cột: Giá bán của Nhà bán và Giá sau hoàn. Mỗi dòng có nút mua dẫn tới Link hoàn tiền.

**Hệ quả (kiểm thử được):**
- Người dùng đổi được cách sắp xếp: theo Giá bán, rating hoặc lượng bán.
- Kết quả cùng một Nhóm sản phẩm tương đương được nhóm lại. Người dùng bật hoặc tắt được chế độ nhóm.
- Sản phẩm của Chương trình có ràng buộc xếp hạng (FR-85) được sắp theo luật đã khai. Nếu bảng không thực hiện được luật đó, Sản phẩm của Chương trình không vào bảng so sánh `[ASSUMPTION]`.

#### FR-18: Nhãn giá thấp nhất

Trong mỗi Nhóm sản phẩm tương đương đủ điều kiện ở FR-19, dòng có Giá sau hoàn thấp nhất mang nhãn nổi bật, ghi rõ phạm vi và thời điểm. Ví dụ: "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32 — tại Shopee".

**Hệ quả (kiểm thử được):**
- Kết quả không thuộc Nhóm sản phẩm tương đương nào, hoặc khi chế độ nhóm đang tắt, không có nhãn.
- Ca kiểm thử: tìm "Galaxy A56 8/256" ở chế độ không nhóm thì ốp lưng 50.000đ trong kết quả không nhận nhãn.
- Dòng mang nhãn có nút mua nổi bật. Lời trên nút không dùng chữ "rẻ nhất".
- Nhóm có Sản phẩm của Chương trình có ràng buộc xếp hạng (FR-85) chỉ gắn nhãn khi luật đã khai cho phép `[ASSUMPTION]`.
- Không hiển thị nhãn "RẺ NHẤT" hay "rẻ nhất" khi không có căn cứ (§7) `[ASSUMPTION: thay huy hiệu "RẺ NHẤT TẠI…" trong plan bằng câu có phạm vi và thời điểm]`.

#### FR-19: Ghép Nhóm sản phẩm tương đương

Hệ thống ghép các Sản phẩm trên các Nhà bán thành Nhóm sản phẩm tương đương, mỗi nhóm có độ tin cậy. Admin vận hành xác nhận, tách hoặc gộp nhóm thủ công.

**Hệ quả (kiểm thử được):**
- Nhóm do Admin vận hành xác nhận được ưu tiên hơn nhóm hệ thống tự ghép.
- Chỉ những nhóm có độ tin cậy từ ngưỡng cấu hình trở lên (mặc định 0,90 `[ASSUMPTION: chỉnh sau khi đo SM-8]`), hoặc đã được Admin vận hành xác nhận, mới được dùng ở so sánh giá (FR-17), nhãn giá thấp nhất (FR-18) và gợi ý Nhà bán khác (FR-10).
- Nhóm ứng viên của Sản phẩm nhiều traffic (mặc định từ 50 lượt xem trong 7 ngày `[ASSUMPTION]`) được đưa vào hàng chờ để Admin vận hành duyệt.
- Admin vận hành bật ghép nhóm theo từng Ngành hàng. Bản đầu ưu tiên các Ngành hàng có thương hiệu và model rõ ràng.
- Độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8 trước khi ghép nhóm được bật cho một Ngành hàng. Chưa đạt thì ghép nhóm của Ngành hàng đó ra mắt ở trạng thái tắt (§9.3): FR-17 chạy chế độ không nhóm, FR-10 và nhãn FR-18 không hiện.
- Bộ mẫu kiểm thử có tối thiểu 300 cặp Sản phẩm cho mỗi Ngành hàng bật ghép nhóm `[ASSUMPTION]`, lấy ngẫu nhiên từ Sản phẩm có lượt xem, và gồm cả ca khó (cùng model khác dung lượng, phụ kiện). Người lập bộ mẫu do Chủ hệ thống giao (§13 Q4).
- Sau khi chạy thật, Admin vận hành lấy mẫu kiểm 50 nhóm đang hiển thị mỗi tuần `[ASSUMPTION]`. Precision của mẫu tụt dưới ngưỡng SM-8 thì Admin vận hành nhận cảnh báo.

**Ghi chú:** không Nguồn dữ liệu nào trả mã vạch hay model; tiêu đề tiếng Việt do seller tự viết; chưa có benchmark tiếng Việt [100][103][104][105]. Cách làm gợi ý nằm ở addendum §B.

#### FR-83: Tham số và thuộc tính theo Lĩnh vực

Mỗi Lĩnh vực định nghĩa hai thứ trong Hồ sơ Lĩnh vực (FR-84):
- **Tham số tìm kiếm.** Ví dụ: Du lịch có điểm đến, ngày nhận và trả phòng, số khách; Giáo dục có chủ đề, trình độ, hình thức học.
- **Thuộc tính dùng để so sánh và ghép Nhóm sản phẩm tương đương.** Ví dụ: Du lịch có khách sạn, hạng phòng, chính sách hủy; TMĐT có thương hiệu, model, dung lượng.

**Hệ quả (kiểm thử được):**
- Ô tìm kiếm và bộ lọc đổi theo Lĩnh vực đang chọn.
- Với Lĩnh vực có giá phụ thuộc tham số, Giá sau hoàn, Lịch sử giá và Cảnh báo giá đều gắn với bộ tham số người dùng đã nhập.
- Thêm Lĩnh vực mới không cần phát hành phiên bản mới, nếu các Nhà bán của Lĩnh vực đó dùng Bộ kết nối có sẵn hoặc Bộ kết nối chung (FR-86).

### 5.5 Social Publisher — viết review & đăng mạng xã hội (Trụ cột 4)

**Mô tả:**
- Social Publisher là trụ cột thu hút traffic từ ngoài web và mang về Hoa hồng trực tiếp qua Bài đăng.
- Mỗi Biên tập viên được phân công một hoặc nhiều Ngành phụ trách.
- Khi vào CMS, Biên tập viên thấy ngay danh sách Sản phẩm xu hướng thuộc các Ngành phụ trách của mình. Mỗi Sản phẩm kèm lý do được gợi ý, Hoa hồng ước tính, và cho biết đã có ảnh hoặc video của Shop dùng được hay chưa.
- Biên tập viên chọn Sản phẩm, dùng lại ảnh và video gốc của Shop, rồi viết bài review với AI hỗ trợ làm mượt câu chữ và cảnh báo rủi ro.
- Admin vận hành duyệt bài trên bản xem trước đúng như sẽ hiển thị.
- Chỉ bài đã duyệt mới được đăng ngay hoặc lên lịch đăng lên Fan Page Facebook và Instagram Business. Với TikTok, bài đã duyệt được tải về để đăng tay.
- **Không có đường nào để một Bài đăng lên mạng xã hội mà chưa được duyệt.**

Phục vụ UJ-5. Giữ quy trình 5 bước của plan §II.6, với hai thay đổi theo quyết định ngày 2026-11-18:
- được dùng lại video của Shop;
- có gợi ý Sản phẩm xu hướng theo Ngành phụ trách.

**Yêu cầu chức năng:**

#### FR-76: Phân công Ngành phụ trách

Admin vận hành gán cho mỗi Biên tập viên một hoặc nhiều Ngành phụ trách, có thể giới hạn theo Nhà bán. Ví dụ: "Gia dụng – mọi Nhà bán", "Thời trang nữ – chỉ TikTok Shop".

**Hệ quả (kiểm thử được):**
- Một Ngành hàng có thể giao cho nhiều Biên tập viên. Mỗi Biên tập viên thấy những Sản phẩm mà người khác đang soạn hoặc đã đăng trong Ngành hàng đó, để tránh trùng bài.
- Biên tập viên chỉ tạo được Bài đăng cho Sản phẩm thuộc Ngành phụ trách của mình `[ASSUMPTION]`. Admin vận hành tắt được giới hạn này cho từng người.
- Thay đổi phân công được ghi vào Nhật ký kiểm toán. Bài đang soạn vẫn giữ nguyên khi người viết bị bỏ phân công Ngành phụ trách.

#### FR-77: Gợi ý Sản phẩm xu hướng theo Ngành hàng

Hệ thống tính Điểm xu hướng cho Sản phẩm trong từng Ngành hàng và hiện danh sách Sản phẩm xu hướng trên trang đầu CMS của Biên tập viên, lọc sẵn theo Ngành phụ trách.

Điểm xu hướng kết hợp các tín hiệu sau:
- từ Nguồn dữ liệu: lượng bán, tốc độ tăng lượng bán, mức giảm giá, có đang là Deal hay không, tỉ lệ Hoa hồng;
- từ dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận và Hoa hồng của Sản phẩm trên nền tảng và trên các Bài đăng trước.

Mỗi tín hiệu được chuẩn hóa theo phân vị trong Ngành hàng. Điểm xu hướng là tổng có trọng số của các tín hiệu đã chuẩn hóa; Admin vận hành chỉnh trọng số theo Ngành hàng.

**Hệ quả (kiểm thử được):**
- Mỗi Sản phẩm xu hướng hiển thị:
  - ảnh;
  - tên;
  - Nhà bán;
  - Giá bán và Giá sau hoàn;
  - Hoa hồng ước tính mỗi đơn;
  - **lý do được gợi ý** (ví dụ "lượng bán +240% trong 7 ngày", "đang flash sale", "Hoa hồng 12%");
  - Shop có video dùng được hay không;
  - lịch sử đăng của Sản phẩm: Kênh MXH, ngày, số đơn của bài trước.
- Danh sách tự loại các Sản phẩm sau:
  - thuộc Ngành hàng bị chặn (FR-64);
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
- Lazada: chỉ có giá, % giảm và Ngành hàng; không có lượng bán.
- Nhà bán khác (ví dụ Tiki khi đã có Chương trình): tùy Nguồn dữ liệu của Chương trình.

Vì vậy bản đầu, Điểm xu hướng đầy đủ chỉ có cho Shopee và TikTok Shop. Lazada dựa vào Deal, giá và dữ liệu nội bộ. Chi tiết ở addendum §E.

#### FR-49: Chọn Sản phẩm cho Bài đăng

Biên tập viên chọn Sản phẩm theo một trong ba cách:
- từ danh sách Sản phẩm xu hướng (FR-77);
- tìm theo từ khóa;
- dán Link gốc.

Hệ thống tự điền tên, giá, % giảm, Giá sau hoàn, ảnh gốc và video của Shop (nếu có) từ Nguồn dữ liệu có loại API chính thức hoặc feed (NFR-12).

**Hệ quả (kiểm thử được):**
- Thư viện media lưu nguồn gốc của từng ảnh và video: lấy từ Nhà bán nào, Sản phẩm nào, Shop nào, lúc nào.
- Social Publisher không có danh sách chặn riêng. Mọi Ngành hàng đang có trên nền tảng đều chọn được cho Bài đăng, kể cả mỹ phẩm, thực phẩm và các nhóm sản phẩm đặc biệt của NĐ 342/2025.
- Sản phẩm thuộc Ngành hàng bị chặn toàn nền tảng (FR-64) không có trên nền tảng, nên không chọn được.
- Với Ngành hàng có quy định quảng cáo riêng (Hồ sơ pháp lý ghi giấy tờ, cảnh báo hoặc nhãn bổ sung, FR-84), AI kiểm tra rủi ro (FR-51) cảnh báo người viết, và người duyệt thấy cảnh báo đó cùng danh sách giấy tờ cần có. Cảnh báo không chặn việc soạn, duyệt hay đăng. Đây là rủi ro được chấp nhận (R-24).

#### FR-78: Dùng lại video và ảnh của Shop

Hệ thống lấy video và ảnh gốc của Shop vào thư viện media của Sản phẩm. Khi soạn Bài đăng, Biên tập viên tích chọn có dùng media của Shop hay không, hoặc tự dựng review bằng media riêng.

**Hệ quả (kiểm thử được):**
- Hệ thống giữ nguyên nội dung video và ảnh: không cắt ghép, không phủ chữ hay logo, không xóa watermark gốc của Shop hoặc Nhà bán. Các thông tin tiếp thị (giá, Nhãn bắt buộc, link) chỉ đặt trong caption.
- Các phép biến đổi được phép là chuyển mã, đổi độ phân giải, và thêm viền để đổi tỉ lệ khung hình (ví dụ đưa video ngang vào khung 9:16 của Reels). Mọi phép biến đổi khác là chỉnh sửa và bị chặn.
- Khi Bài đăng dùng media của Shop, hệ thống tự gắn một dòng ghi nguồn vào caption, ví dụ "Video: shop X trên [Nhà bán]", giống Nhãn bắt buộc. Mỗi Nhà bán cấu hình được bật hay tắt dòng này.
- Bản xem trước và Nhật ký kiểm toán ghi rõ Bài đăng dùng video hay ảnh của Shop nào.
- Lúc ra mắt, việc lấy và dùng lại media của Shop bật cho mọi Nhà bán, kể cả Lazada. Admin vận hành vẫn tắt được việc này cho từng Nhà bán hoặc từng Kênh MXH khi cần (§13 Q16).
- Nhà bán có điều khoản đã biết là cấm dùng nội dung của bên thứ ba khi chưa được phép mang cờ cảnh báo trong CMS. Hiện có Lazada, khoản 43(6) [16]. Biên tập viên và người duyệt thấy cờ này khi đính kèm media của Shop. Cờ chỉ để thông tin, không chặn.
- Shop hoặc chủ quyền yêu cầu gỡ thì đi theo luồng Yêu cầu gỡ (FR-65). Mọi Bài đăng dùng media đó được liệt kê để gỡ.
- Video vượt giới hạn định dạng hoặc dung lượng của Kênh MXH đích thì bị cảnh báo ngay lúc soạn.

#### FR-79: Đăng lại Sản phẩm

Sản phẩm đã có Bài đăng vẫn có thể được đăng lại. Hệ thống áp dụng Thời gian nghỉ đăng lại cho từng cặp (Sản phẩm, Kênh MXH). Mặc định là 14 ngày; Admin vận hành chỉnh được theo Kênh MXH hoặc Ngành hàng `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Bài đăng trên một Kênh MXH không làm Sản phẩm bị loại khỏi gợi ý cho Kênh MXH khác.
- Trong Thời gian nghỉ đăng lại, Sản phẩm vẫn quay lại danh sách Sản phẩm xu hướng khi có một trong các lý do gợi ý lại sau:
  - Sản phẩm vào một Deal mới;
  - giá giảm thêm từ ngưỡng cấu hình trở lên (mặc định 10% `[ASSUMPTION]`);
  - lượng bán tăng đột biến theo ngưỡng cấu hình (mặc định tăng từ 100% trong 7 ngày `[ASSUMPTION]`);
  - Bài đăng trước của Sản phẩm thuộc nhóm 10% Bài đăng có Hoa hồng cao nhất của Ngành hàng trong 30 ngày `[ASSUMPTION]`.
- Lý do gợi ý lại được ghi rõ, ví dụ "Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%".
- Biên tập viên vẫn tạo được Bài đăng cho Sản phẩm đang trong Thời gian nghỉ đăng lại. Hệ thống cảnh báo "Sản phẩm này đã đăng trên Kênh MXH này X ngày trước" nhưng không chặn. Bài vẫn qua luồng duyệt (FR-54) và vẫn bị giới hạn số bài mỗi ngày (FR-55).
- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình (mặc định 80% `[ASSUMPTION]`), hệ thống cảnh báo Biên tập viên và người duyệt.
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
- Trình soạn có mẫu gợi ý cho bài review: cảm nhận, điểm mạnh và điểm yếu, phù hợp với ai, so sánh giá.
- Không gửi duyệt được bản nháp do AI gợi ý khi người viết chưa chỉnh sửa gì.
- Khi caption trùng mô tả của Shop quá ngưỡng cấu hình (mặc định 50% `[ASSUMPTION]`), hệ thống cảnh báo người viết và người duyệt.
- Khi gửi duyệt, người viết xác nhận "đã dùng hoặc đã tìm hiểu Sản phẩm và chịu trách nhiệm nội dung". Xác nhận được ghi Nhật ký kiểm toán. Mỗi Bài đăng có cờ "Biên tập viên đã dùng Sản phẩm", bật hoặc tắt.

#### FR-51: AI kiểm tra rủi ro

Trước khi gửi duyệt, hệ thống chạy kiểm tra rủi ro và cảnh báo:
- các từ "nhất", "rẻ nhất", "tốt nhất" khi tuyên bố đó chưa có tài liệu đính kèm;
- các từ "review", "đã dùng" khi cờ "Biên tập viên đã dùng Sản phẩm" chưa bật (FR-50);
- nội dung nói về công dụng chữa bệnh;
- nội dung cần lưu ý theo Hồ sơ pháp lý của Ngành hàng, kèm giấy tờ và nhãn bắt buộc (FR-49, FR-84);
- tên bị cấm theo Kênh MXH trong Hồ sơ pháp lý, ví dụ tên Sàn TMĐT khác trong bài TikTok;
- các từ và cụm từ trong danh sách cấm của CMS.

**Hệ quả (kiểm thử được):**
- Cảnh báo không tự xóa câu. Biên tập viên phải sửa từng cảnh báo hoặc ghi lý do giữ nguyên.
- Người duyệt thấy được các lý do giữ nguyên đó.
- Mỗi tuyên bố có trường đính kèm tài liệu chứng minh. Bài giữ từ "nhất" thì phải đính kèm tài liệu, và hệ thống tự chèn tên, số hiệu, ngày của tài liệu vào caption. Không có tài liệu thì bài không được duyệt.

#### FR-52: Nhãn bắt buộc

Hệ thống tự gắn "Quảng cáo · Bài viết có link tiếp thị liên kết" vào mọi Bài đăng, và gắn "Nội dung có hỗ trợ của AI" khi có AI tham gia viết.

**Hệ quả (kiểm thử được):**
- "Có AI tham gia viết" nghĩa là Bài đăng có ít nhất một đoạn do AI đề xuất được người viết chấp nhận (dữ liệu của FR-50).
- Không vai trò nào xóa hay sửa được Nhãn bắt buộc.
- Nhãn có mặt trong bản xem trước và trong nội dung thực tế được đăng lên.

#### FR-53: Gắn link vào Bài đăng

Hệ thống sinh link cho Bài đăng qua kênh affiliate chính thức, với Sub_id ghi Kênh MXH (fb, ig hoặc tt), mã Bài đăng và mã Sản phẩm. Có hai chế độ link:
- (a) link thẳng sang Nhà bán: toàn bộ Hoa hồng về Chủ hệ thống;
- (b) link về trang Sản phẩm trên web, kèm lời mời "Đăng nhập để được hoàn X đồng".

**Hệ quả (kiểm thử được):**
- Admin vận hành bật được chế độ A/B giữa (a) và (b) cho một nhóm Bài đăng. Báo cáo tách riêng hai nhánh.
- Ở chế độ (a), link đi qua một chuyển hướng 302 phía máy chủ để hệ thống đếm click, nếu bộ kiểm thử attribution đạt với chuyển hướng đó (FR-9).
- Ở chế độ (b), link về trang Sản phẩm mang mã Bài đăng. Lượt chuyển đổi sinh từ trang đó lưu Bài đăng nguồn (FR-8). Đơn vẫn ghi cho Thành viên như thường, và được quy về Bài đăng qua Lượt chuyển đổi gốc (FR-56).
- Vị trí đặt link theo đặc thù từng Kênh MXH:
  - Facebook: link nằm trong bài.
  - Instagram: link nằm trên Trang link Instagram đặt ở bio. Trang này tự cập nhật khi một Bài đăng Instagram được đăng; mỗi mục mang mã Bài đăng và Sub_id riêng. Story có link được đăng tay từ gói tải về.
  - Instagram, Sản phẩm Shopee: Admin vận hành chọn được cách gắn Sản phẩm bằng công cụ affiliate Shopee trên Instagram. Khi đó Hoa hồng đi qua tài khoản của Chủ hệ thống trên công cụ đó, và số liệu chỉ đo được ở mức Kênh MXH `[ASSUMPTION]`.
  - TikTok: ưu tiên Sản phẩm TikTok Shop gắn giỏ hàng. Hoa hồng giỏ hàng đi qua tài khoản creator, không qua Sub_id của hệ thống (FR-56).

#### FR-54: Duyệt Bài đăng

Bài đăng có các trạng thái *Nháp*, *Chờ duyệt*, *Bị trả lại*, *Đã duyệt*, *Đã lên lịch*, *Đang đăng*, *Đăng lỗi*, *Đã đăng*, *Đã gỡ*. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Ai hoặc khi nào |
|---|---|---|
| Nháp | Chờ duyệt | Người viết gửi duyệt (FR-50, FR-51) |
| Chờ duyệt | Đã duyệt | Người duyệt, không phải người soạn |
| Chờ duyệt | Bị trả lại | Người duyệt, kèm góp ý |
| Bị trả lại | Nháp | Người viết mở lại để sửa |
| Đã duyệt | Đã lên lịch | Admin vận hành đặt giờ đăng |
| Đã duyệt | Đang đăng | Admin vận hành bấm "Đăng ngay"; không qua Đã lên lịch |
| Đã lên lịch | Đang đăng | Tới giờ đăng |
| Đang đăng | Đã đăng | Kênh MXH xác nhận đăng thành công. Với TikTok đăng tay: người đăng nhập URL bài |
| Đang đăng | Đăng lỗi | Kênh MXH trả lỗi. Hệ thống tự thử lại tối đa 3 lần `[ASSUMPTION]`, rồi giữ bài ở Đăng lỗi kèm nội dung lỗi |
| Đăng lỗi | Đã lên lịch | Admin vận hành đặt lại giờ đăng |
| Đã duyệt, Đã lên lịch, Đăng lỗi | Chờ duyệt | Nội dung bị sửa |
| Đã đăng | Đã gỡ | Admin vận hành gỡ từ CMS; hoặc hệ thống phát hiện Kênh MXH đã tự gỡ bài (ghi lý do "nền tảng gỡ") |

**Hệ quả (kiểm thử được):**
- Người duyệt xem trước bài đúng như sẽ hiển thị trên từng Kênh MXH: ảnh, caption, link, Nhãn bắt buộc.
- Người soạn là mọi Tài khoản quản trị đã sửa nội dung kể từ lần duyệt trước. Người soạn không duyệt bài đó (§4.2).
- Mọi thao tác viết, sửa, duyệt, đăng, gỡ đều ghi vào Nhật ký kiểm toán.
- API đăng bài từ chối mọi Bài đăng chưa ở trạng thái Đã duyệt hoặc Đã lên lịch.

#### FR-55: Đăng, lên lịch và gỡ Bài đăng

Admin vận hành đăng ngay hoặc lên lịch Bài đăng đã duyệt:
- lên Fan Page Facebook và Instagram Business đã kết nối;
- với TikTok, tải gói bài về (ảnh hoặc video gốc, caption, Nhãn bắt buộc) để đăng tay.

Admin vận hành gỡ được Bài đăng đã đăng, trực tiếp từ CMS.

**Hệ quả (kiểm thử được):**
- Chỉ đăng được lên Kênh MXH đã được đánh dấu "đã khai báo" với Chương trình của Sản phẩm trong bài (FR-62).
- Hệ thống chặn đăng vượt giới hạn số bài mỗi ngày cấu hình cho từng Kênh MXH (trong giới hạn của nền tảng MXH). Mặc định là 5 bài mỗi ngày cho mỗi Fan Page và mỗi tài khoản Instagram, 3 bài mỗi ngày cho mỗi tài khoản TikTok `[ASSUMPTION]`.
- Khi Sản phẩm của một Bài đã đăng hết hàng hoặc đổi giá vượt ngưỡng, Admin vận hành nhận đề xuất gỡ bài.
- Khi đăng thất bại, hệ thống hiện lỗi và xử lý theo bảng chuyển trạng thái của FR-54.
- Gói tải về cho TikTok có checklist cho người đăng: bật nhãn "nội dung quảng bá"; bật nhãn nội dung AI khi Bài đăng có AI tham gia viết (FR-52). Người đăng xác nhận từng mục trước khi nhập URL bài. Chính sách của TikTok Shop VN về nội dung không nguyên bản là câu hỏi §13 Q26.
- Với Bài đăng được đăng tay, Yêu cầu gỡ tạo một nhiệm vụ gỡ tay có theo dõi trạng thái (FR-65).

#### FR-56: Báo cáo hiệu quả Bài đăng

Hệ thống thống kê click, Đơn ghi nhận và Hoa hồng theo Bài đăng, Kênh MXH, Sản phẩm, và Biên tập viên. Hệ thống xếp hạng Sản phẩm và khung giờ đăng theo Hoa hồng trung bình mỗi Bài đăng trong 30 ngày gần nhất.

**Hệ quả (kiểm thử được):**
- Hoa hồng của một Bài đăng gồm: Đơn ghi nhận có Sub_id của Bài đăng đó (chế độ (a)), và Đơn ghi nhận của Thành viên có Lượt chuyển đổi gốc mang Bài đăng nguồn đó (chế độ (b), FR-8). Đơn của chế độ (b) vẫn sinh Bút toán cho Thành viên như thường.
- Số click ghi rõ nguồn: chuyển hướng phía máy chủ (chế độ (a)), lượt mở trang Sản phẩm (chế độ (b)), hoặc số liệu của Kênh MXH.
- Với TikTok giỏ hàng và công cụ affiliate Shopee trên Instagram, số liệu lấy từ báo cáo của creator hoặc của công cụ, nhập tay hoặc nhập file, và chỉ đo ở mức Kênh MXH. Báo cáo ghi rõ mức đo này.
- Bảng xếp hạng khung giờ dùng khung một giờ và chỉ tính khung có từ 5 Bài đăng trở lên `[ASSUMPTION]`.

### 5.6 Ghi nhận đơn & đối soát

**Mô tả:**
- Hệ thống định kỳ kéo báo cáo đơn từ mọi kênh affiliate, và nhận postback đã xác thực ở Chương trình nào có hỗ trợ (FR-86).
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
- Với Chương trình có postback, postback đã xác thực (FR-86) được xử lý ngay, và chỉ tạo hoặc cập nhật trạng thái Chờ duyệt (FR-22). Đồng bộ định kỳ vẫn chạy để bắt đơn bị sót.
- Với Chương trình mà postback chưa được xác nhận hoạt động (ví dụ AccessTrade ở VN), đồng bộ định kỳ là đường chính (NFR-2).
- Lời gọi đồng bộ đơn dùng hạn mức riêng, tách khỏi lời gọi của người dùng và lời gọi nền (NFR-10).
- Super Admin hoặc Kế toán chạy lại được việc đồng bộ cho một khoảng thời gian chọn trước. Mỗi lần chạy lại được ghi Nhật ký kiểm toán.

#### FR-21: Quy đơn về Thành viên

Hệ thống quy mỗi dòng đơn về đúng Thành viên (hoặc Bài đăng) qua Sub_id, rồi tạo Đơn ghi nhận gồm: mã đơn của Nhà bán, mã dòng, Chương trình, Sản phẩm, Ngành hàng, Hành động chuyển đổi, Giá trị thuần, Hoa hồng thực tế (tiền tệ gốc và quy đổi VND), Trạng thái đơn, Thời điểm đặt đơn, các mốc ngày theo Mẫu vòng đời đơn của Chương trình (mặc định lấy từ Lĩnh vực của Ngành hàng của Đơn ghi nhận, FR-85), Lượt chuyển đổi gốc.

**Hệ quả (kiểm thử được):**
- Khóa duy nhất của Đơn ghi nhận là (Nhà bán, mã đơn của Nhà bán, mã dòng). Đồng bộ lại hay nhập lại không tạo Đơn ghi nhận thứ hai với cùng khóa.
- Hai Chương trình cùng báo một đơn thì hệ thống giữ đơn có Lượt chuyển đổi muộn hơn. Đơn còn lại vào hàng đợi của Kế toán và không sinh Bút toán.
- Mỗi Đơn ghi nhận được ánh xạ về một Ngành hàng qua bảng ánh xạ danh mục của Nhà bán (FR-80).
- Đơn có Sub_id không hợp lệ hoặc không có Sub_id được đưa vào danh sách Đơn chưa quy được để Kế toán xem.
- Đơn có Sub_id loại khách được ghi doanh thu cho Chủ hệ thống, không vào danh sách Đơn chưa quy được.
- Đơn có Hành động chuyển đổi ngoài tập "Hành động chuyển đổi được trả" của Chương trình (FR-85) vào danh sách Đơn chưa quy được.
- Đơn của Bài đăng ở chế độ link (a) (FR-53) được ghi doanh thu cho Bài đăng, không tạo Bút toán cho Thành viên.
- Đơn mà kênh affiliate gắn cờ gian lận ở trạng thái *Bị gắn cờ*, không sinh Bút toán Hoàn tiền đơn, và được chuyển sang Kiểm soát rủi ro. Kênh gỡ cờ thì đơn quay về luồng thường sau khi Kiểm soát rủi ro xác nhận (FR-22).
- Đơn có số tiền hoàn bằng 0 (ví dụ Hoa hồng thực tế bằng 0) vẫn hiện cho Thành viên kèm lý do, nhưng không sinh Bút toán.

#### FR-22: Cập nhật Trạng thái đơn

Hệ thống ánh xạ trạng thái riêng của từng kênh affiliate sang Trạng thái đơn chung, và lưu lịch sử chuyển trạng thái. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Khi nào |
|---|---|---|
| (đơn mới) | Chờ duyệt | Kênh affiliate báo đơn, kể cả đơn có trạng thái lạ chưa có trong bảng ánh xạ (kèm cờ cảnh báo) |
| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận |
| Bị gắn cờ | trạng thái theo kênh | Kiểm soát rủi ro xác nhận gỡ cờ sau khi kênh gỡ cờ |
| Bị gắn cờ | Đã hủy | Kiểm soát rủi ro xác nhận gian lận, hoặc kênh hủy đơn |
| Chờ duyệt | Đã duyệt | Kênh affiliate duyệt. Với Chương trình có API báo cáo, trạng thái Đã duyệt phải được xác nhận bằng báo cáo kéo từ kênh; postback chỉ tạo hoặc cập nhật Chờ duyệt (FR-86) |
| Chờ duyệt | Đã hủy | Kênh affiliate hủy |
| Đã hủy | Chờ duyệt hoặc Đã duyệt | Kênh affiliate mở lại đơn |
| Đã duyệt | Đã duyệt | Kênh affiliate điều chỉnh một phần Hoa hồng thực tế (FR-26) |
| Đã duyệt | Bị thu hồi | Kênh affiliate thu hồi toàn phần (FR-26) |

**Hệ quả (kiểm thử được):**
- Bảng ánh xạ trạng thái của từng Chương trình cấu hình được trong CMS (FR-85). Sửa bảng ánh xạ là thay đổi cấu hình tài chính (§4.2).
- Mỗi chuyển trạng thái sinh Bút toán theo FR-24 và FR-26. Chuyển trạng thái không có trong bảng trên bị từ chối và ghi log.
- Sự kiện có thời điểm cập nhật cũ hơn trạng thái đang lưu thì bị bỏ qua và ghi log.
- Trạng thái lạ chưa có trong bảng ánh xạ làm Super Admin nhận cảnh báo. Đơn mới có trạng thái lạ được tạo ở Chờ duyệt kèm cờ. Đơn đã có thì giữ nguyên trạng thái đang lưu.
- Thời gian duyệt dự kiến hiển thị cho Thành viên tính từ mốc ngày mà Mẫu vòng đời đơn quy định, ví dụ từ ngày trả phòng chứ không từ ngày đặt.

#### FR-23: Bảng đối soát và Kỳ đối soát

Kế toán xem bảng đối soát lọc theo Nhà bán, Chương trình, Trạng thái đơn, khoảng thời gian, Thành viên và Sub_id. Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại.

Mỗi lần kênh affiliate thanh toán cho một Chương trình được ghi thành một Kỳ đối soát, gồm: danh sách Đơn ghi nhận, đơn nào đã được kênh trả, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí của kênh), và chênh lệch còn lại. Kế toán đối soát hằng tháng với báo cáo đơn của kênh, và đánh dấu từng đơn đã được trả.

**Hệ quả (kiểm thử được):**
- Xuất được CSV hoặc Excel.
- Kế toán nhập số tiền kênh affiliate thực trả cho một Kỳ đối soát (hoặc lấy từ API), theo tiền tệ gốc. Hệ thống hiện chênh lệch giữa tổng phải thu và số thực nhận, cùng chênh lệch quy đổi tỉ giá.
- Kế toán phân bổ số thực nhận cho từng Đơn ghi nhận theo báo cáo đơn của kênh, và đánh dấu đơn nào đã được trả. Ghi nhận này cần Kế toán nhập và một tài khoản Owner xác nhận. Đơn được đánh dấu đã trả là sự kiện làm Bút toán của đơn đó đạt Điều kiện khả dụng (FR-25).
- Đơn Đã duyệt đã khớp với khoản kênh trả thì khả dụng, kể cả khi kênh trả thiếu cho các đơn khác trong cùng Kỳ đối soát. Đơn chưa xác nhận được là đã trả giữ ở chờ duyệt, chuyển sang Kỳ đối soát sau, và vì vậy chờ Kỳ chi trả sau (FR-28).
- Ba ngày trước ngày chốt của Kỳ chi trả, Kế toán nhận nhắc việc về các Kỳ đối soát đã nhận tiền mà chưa phân bổ xong `[ASSUMPTION]`.
- Chênh lệch có mã đơn được xử lý như thu hồi theo đơn (FR-26).
- Chênh lệch không có mã đơn mặc định do Chủ hệ thống chịu và ghi vào tài khoản Tổn thất của Sổ cái Chủ hệ thống. Phần này chỉ được phân bổ cho Thành viên khi Owner duyệt và có căn cứ.
- Chênh lệch vượt ngưỡng phần trăm cấu hình (mặc định 2% `[ASSUMPTION]`) gửi cảnh báo tới Owner và Kế toán.

### 5.7 Sổ hoàn tiền & chi trả

**Mô tả:**
- Mỗi Thành viên có một Sổ hoàn tiền gồm các Bút toán, và thấy ba con số: Số dư chờ duyệt, Số dư khả dụng, Đã chi.
- Chi trả chạy tự động theo Kỳ chi trả hằng tháng (mặc định chốt ngày 15, chi ngày 20). Ở thời điểm chốt, hệ thống tự tạo Yêu cầu chi trả cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Thành viên không bấm rút tiền.
- Thành viên xem lịch sử hoàn tiền theo từng đơn: đơn nào chờ duyệt, chờ kênh trả, đã khả dụng, đã chi ở Kỳ chi trả nào, hay bị hủy.
- Chủ hệ thống chuyển khoản thủ công từ tài khoản của mình, theo luồng hai bước: Kế toán xác minh → Chủ hệ thống phê duyệt. Lúc chuyển, Kế toán kiểm tên chủ tài khoản ngân hàng trả về. Sau khi chuyển, Kế toán đối chiếu sao kê (FR-90).
- Nền tảng không giữ tiền thật và không có chức năng nạp hay chuyển tiền giữa Thành viên.

Phục vụ UJ-1, UJ-4, UJ-6.

**Yêu cầu chức năng:**

#### FR-24: Sinh Bút toán từ Đơn ghi nhận

Khi một Đơn ghi nhận của Thành viên được tạo, hệ thống sinh Bút toán Hoàn tiền đơn ở trạng thái chờ duyệt, với số tiền = Hoa hồng thực tế × Tỉ lệ chia. Tỉ lệ chia lấy từ phiên bản Chính sách hoàn tiền có hiệu lực tại Thời điểm đặt đơn.

**Hệ quả (kiểm thử được):**
- Bút toán lưu phiên bản Chính sách đã áp dụng và Thời điểm đặt đơn đã dùng để chọn phiên bản đó.
- Số tiền Bút toán lấy từ Hoa hồng thực tế do kênh affiliate báo. Quy tắc hoa hồng của Chương trình (FR-87) chỉ dùng cho Hoàn tiền dự kiến, và cho Chương trình mà kênh không báo số tiền (ví dụ Bộ kết nối chung nhập file không có cột Hoa hồng). Chênh lệch giữa Hoa hồng ước tính và Hoa hồng thực tế được báo cáo riêng (FR-74).
- Phê duyệt một phiên bản Chính sách mới sau đó không làm thay đổi Bút toán đã sinh.
- Tính lại, hủy và thu hồi đều thể hiện bằng Bút toán đảo tham chiếu Bút toán gốc, rồi thêm Bút toán mới nếu cần. Không Bút toán nào bị sửa (NFR-4).
  - Hoa hồng thực tế thay đổi trước Điều kiện khả dụng: Bút toán đảo, rồi Bút toán mới theo số tiền mới.
  - Đơn ghi nhận chuyển sang Đã hủy: Bút toán đảo. Thành viên thấy lý do nếu kênh affiliate có cung cấp.
- Đơn thuộc Ngành hàng bị chặn (FR-64) không sinh Bút toán Hoàn tiền đơn và được đưa vào danh sách để Kế toán xem.
- Với Chương trình trả bằng ngoại tệ:
  - Số tiền VND của Bút toán chốt theo Tỉ giá quy đổi tại ngày kênh duyệt đơn `[ASSUMPTION]`, từ nguồn tỉ giá cấu hình cho Chương trình. Trước ngày đó, Bút toán chờ duyệt dùng tỉ giá ngày tạo và được tính lại khi chốt.
  - Bút toán lưu tỉ giá, nguồn và thời điểm. Sau khi chốt, biến động tỉ giá không đổi Bút toán; chênh lệch tới ngày nhận tiền thuộc Chủ hệ thống. Thu hồi trừ đúng số VND đã ghi.
  - Tỉ giá quy đổi là dữ liệu có phiên bản do Kế toán quản lý. Đổi tỉ giá là thay đổi cấu hình tài chính (§4.2).
- **Trần tiền ghi mỗi đơn:** với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn. Phần vượt bị cắt vào Thưởng giới thiệu trước, rồi mới tới Hoàn tiền đơn. Việc cắt được ghi lại trên Bút toán. Thưởng khuyến mại nằm ngoài trần này (FR-32).
  - Ví dụ: Hoa hồng thực tế 20.000đ, Tỉ lệ chia 80%, Thưởng giới thiệu theo Chính sách 6.000đ, Thưởng khuyến mại 5.000đ. Hoàn tiền đơn 16.000đ; Thưởng giới thiệu bị cắt còn 4.000đ; Thưởng khuyến mại giữ 5.000đ. Tổng tiền ghi là 25.000đ, trong đó 5.000đ là trợ giá của Chủ hệ thống.

#### FR-25: Điều kiện khả dụng

Bút toán có Đơn ghi nhận nguồn chuyển từ chờ duyệt sang khả dụng khi Chủ hệ thống đã nhận tiền của kênh cho chính đơn đó, tức Kế toán đã đánh dấu đơn là đã được trả trong một Kỳ đối soát (FR-23). Đây là Điều kiện khả dụng duy nhất, áp cho mọi Chương trình.

**Hệ quả (kiểm thử được):**
- Bút toán chỉ khả dụng khi đơn nguồn ở Đã duyệt và đã được đánh dấu là đã được trả. Kênh trả thiếu cho một Kỳ đối soát không giữ lại Bút toán của các đơn đã khớp trong kỳ đó (FR-23).
- Bút toán khả dụng sau thời điểm chốt được chi ở Kỳ chi trả sau (FR-28).
- Bút toán Thưởng giới thiệu và Thưởng khuyến mại khả dụng cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn (FR-32, FR-39).
- Bút toán không có Đơn ghi nhận nguồn (ví dụ Điều chỉnh) khả dụng khi được duyệt.
- Không có cấu hình nào cho Bút toán khả dụng trước khi Chủ hệ thống nhận tiền.
- Đơn ghi nhận tạo từ file đối soát tải lên mang nhãn nguồn. Nhãn này hiện khi Kế toán xác minh Yêu cầu chi trả (FR-29, FR-86).

#### FR-26: Xử lý thu hồi và điều chỉnh sau khi khả dụng

Khi Hoa hồng thực tế của một đơn đã có Bút toán khả dụng thay đổi, hệ thống sinh Bút toán riêng cho mỗi lần thay đổi, và lưu giá trị trước và sau:
- **Thu hồi toàn phần:** Bút toán đảo của Bút toán Hoàn tiền đơn.
- **Điều chỉnh một phần:** Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng. Số này có thể âm hoặc dương.

**Hệ quả (kiểm thử được):**
- Bút toán âm được trừ vào Số dư khả dụng. Khi thu hồi đến sau khi đơn đã được chi, Bút toán Điều chỉnh âm hoặc Bút toán đảo trừ vào Yêu cầu chi trả của Kỳ chi trả sau (FR-28).
- Nếu Số dư khả dụng chưa đủ để trừ, Số dư khả dụng được phép âm. Phần âm được bù dần vào các Bút toán khả dụng sau đó, kể cả Thưởng giới thiệu `[ASSUMPTION]`. Số dư chờ duyệt không bị trừ.
- Bút toán Thưởng giới thiệu và Thưởng khuyến mại của đơn bị thu hồi được đảo theo đơn nguồn (FR-32, FR-39).
- Mỗi Chương trình khai thời hạn thu hồi tối đa (FR-85). Thu hồi đến sau hạn này vẫn được ghi ở Sổ cái Chủ hệ thống, nhưng chỉ trừ vào Thành viên khi Owner duyệt.
- Số dư khả dụng âm quá 180 ngày mà không được bù `[ASSUMPTION]` thì vào hàng đợi Xóa nợ. Kế toán đề xuất, Owner duyệt. Bút toán Xóa nợ đưa Số dư khả dụng về 0, và số tiền được ghi vào tài khoản Tổn thất của Sổ cái Chủ hệ thống.
- Thành viên nhận thông báo kèm đơn liên quan.

#### FR-27: Trang Sổ hoàn tiền

Thành viên xem ba con số tổng (Số dư chờ duyệt, Số dư khả dụng, Đã chi) và danh sách Bút toán, lọc theo loại và trạng thái. Mỗi Bút toán liên kết tới Đơn ghi nhận hoặc Chính sách nguồn.

Trang Sổ hoàn tiền có **lịch sử hoàn tiền theo từng đơn**. Mỗi Đơn ghi nhận hiển thị:
- trạng thái hoàn tiền, một trong năm trạng thái:
  - *chờ duyệt*: Trạng thái đơn là Chờ duyệt hoặc Bị gắn cờ;
  - *đã duyệt, chờ kênh trả*: Trạng thái đơn là Đã duyệt, chưa đạt Điều kiện khả dụng;
  - *đã khả dụng*: đã đạt Điều kiện khả dụng, chờ Kỳ chi trả;
  - *đã chi ở Kỳ chi trả [tháng]*: số tiền đã nằm trong một Yêu cầu chi trả Đã chuyển hoặc Hoàn tất;
  - *bị hủy*: Trạng thái đơn là Đã hủy hoặc Bị thu hồi, kèm lý do nếu kênh affiliate cung cấp;
- số tiền, tách Hoàn tiền đơn và Thưởng khuyến mại nếu có;
- ngày dự kiến được chi.

Nhãn hiển thị do UX chọn, ví dụ "chờ sàn duyệt" cho Sàn TMĐT.

**Hệ quả (kiểm thử được):**
- Thành viên thấy ngày chốt và ngày chi của Kỳ chi trả tới, số tiền dự kiến của kỳ đó, và Số dư khả dụng hiện có đã đạt ngưỡng tối thiểu chưa (FR-28).
- Ngày dự kiến được chi là ngày chi của Kỳ chi trả đầu tiên có thời điểm chốt sau ngày dự kiến khả dụng. Với đơn đã khả dụng, đó là ngày chi của kỳ tới. Trang ghi rõ đây là ước tính, và Số dư khả dụng dưới ngưỡng thì được cộng dồn sang kỳ sau.
- Thưởng giới thiệu mà Thành viên nhận từ đơn của Người được giới thiệu hiện thành dòng riêng trong lịch sử, cùng trạng thái và ngày dự kiến được chi, nhưng không hiện chi tiết đơn hay giá trị đơn (FR-40) `[ASSUMPTION]`.
- Một Bút toán Điều chỉnh âm trừ vào kỳ sau (FR-26) hiện trên dòng của đơn liên quan và trên Yêu cầu chi trả của kỳ bị trừ.
- Với Bút toán đang chờ duyệt, hệ thống hiện thời gian dự kiến khả dụng, tính theo Chương trình: Thời gian duyệt dự kiến, chu kỳ và ngưỡng thanh toán của kênh affiliate (FR-85).
- Đã chi hiện kèm phần tách: số đã chuyển, số Khấu trừ thuế, số Phí chuyển khoản.
- Mọi số tiền hiện bằng đồng, không có số lẻ.
- Thành viên xem được danh sách Lượt chuyển đổi và Đơn ghi nhận của mình. Lượt chuyển đổi chưa có Đơn ghi nhận nào mang trạng thái "chưa thấy đơn", kèm thời gian đồng bộ dự kiến.

#### FR-28: Tự tạo Yêu cầu chi trả theo Kỳ chi trả

Ở thời điểm chốt của mỗi Kỳ chi trả, hệ thống tự tạo một Yêu cầu chi trả cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu cấu hình trở lên (mặc định 50.000đ `[ASSUMPTION]`). Số tiền yêu cầu là toàn bộ Số dư khả dụng tại thời điểm chốt. Thành viên không tạo Yêu cầu chi trả và không bấm rút tiền.

Kỳ chi trả cấu hình được. Mặc định hằng tháng: ngày chốt là ngày 15, ngày chi là ngày 20.

**Hệ quả (kiểm thử được):**
- Thời điểm chốt là 23:59:59 ngày chốt, giờ Asia/Ho_Chi_Minh `[ASSUMPTION]`. Yêu cầu chi trả của kỳ gồm các Bút toán đã khả dụng tính tới thời điểm chốt. Bút toán khả dụng sau thời điểm chốt đi vào kỳ sau.
- Số dư khả dụng dưới ngưỡng tối thiểu thì kỳ đó không có Yêu cầu chi trả. Số dư được cộng dồn sang kỳ sau.
- Mỗi Thành viên có tối đa một Yêu cầu chi trả cho mỗi Kỳ chi trả, và tối đa một Yêu cầu chi trả đang mở. Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới cho Thành viên đó; số dư được cộng dồn sang kỳ sau `[ASSUMPTION]`.
- Tác vụ chốt idempotent theo cặp (Thành viên, Kỳ chi trả): chạy lại không tạo yêu cầu thứ hai. Kiểm tra điều kiện và khóa số tiền là một thao tác nguyên tử.
- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo, bằng Bút toán Khóa chi.
- Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt. File chuyển khoản, mã QR (FR-30) và việc kiểm tên (FR-29) dùng bản sao này. Thành viên đổi Tài khoản nhận tiền sau thời điểm chốt nhưng trước khi yêu cầu sang Đã chuyển thì yêu cầu bị hủy; số tiền trả về Số dư khả dụng và đi vào kỳ sau (FR-3, FR-29).
- Hệ thống không tạo yêu cầu cho Thành viên trong các trường hợp sau. Số dư được cộng dồn sang kỳ sau, và Thành viên nhận thông báo kèm lý do (FR-58):
  - Thành viên chưa khai Tài khoản nhận tiền (FR-2);
  - Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt (FR-3);
  - Tài khoản nhận tiền đang mang nhãn "cần kiểm tra" (FR-29);
  - Thành viên đang bị gắn cờ gian lận ở mức chặn chi (FR-70);
  - Thành viên đang bị khóa (FR-72);
  - Công tắc Yêu cầu chi trả đang tắt (FR-91).
- Lô chi trả là lô của Kỳ chi trả: mỗi Lô chi trả thuộc đúng một Kỳ chi trả (FR-29).
- Ngày chi là ngày Kế toán chuyển khoản các yêu cầu Đã phê duyệt của kỳ. Ngày chi rơi vào ngày nghỉ thì lùi sang ngày làm việc kế tiếp `[ASSUMPTION]`.
- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại, cùng số tiền thực chuyển, Khấu trừ thuế và Phí chuyển khoản nếu có (FR-29, FR-89).
- Bút toán âm sinh sau khi đã chi (thu hồi, Điều chỉnh âm) trừ vào Số dư khả dụng, nên trừ vào Yêu cầu chi trả của kỳ sau (FR-26).
- Ngưỡng tối thiểu và lịch Kỳ chi trả là thay đổi cấu hình tài chính (§4.2). Lịch mới chỉ áp từ kỳ chưa tới thời điểm chốt.

#### FR-29: Luồng xử lý Yêu cầu chi trả và Lô chi trả

Yêu cầu chi trả có các trạng thái *Mới*, *Đã xác minh*, *Đã phê duyệt*, *Đã chuyển*, *Hoàn tất*, *Bị từ chối*, *Chuyển thất bại*, *Cần xác minh lại*, *Bị hoàn trả* và *Đã hủy*. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Ai thực hiện | Bút toán sinh ra | Thông báo |
|---|---|---|---|---|
| — | Mới | Hệ thống, ở thời điểm chốt của Kỳ chi trả (FR-28) | Khóa chi | Thành viên, kèm số tiền, Tài khoản nhận tiền dạng che và ngày chi |
| Mới, Đã xác minh, Cần xác minh lại, Đã phê duyệt | Đã hủy | Hệ thống, khi Thành viên đổi Tài khoản nhận tiền sau thời điểm chốt (FR-3), lý do "Tài khoản nhận tiền đã thay đổi" | Bút toán đảo của Khóa chi | Thành viên |
| Mới, Cần xác minh lại | Đã xác minh | Kế toán | — | Thành viên |
| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc | Bút toán đảo của Khóa chi | Thành viên, kèm lý do |
| Đã xác minh | Đã phê duyệt | Owner, theo Lô chi trả | — | Thành viên |
| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm "Tên chủ tài khoản không khớp" | Bút toán đảo của Khóa chi | Thành viên, kèm lý do, qua email (nếu có) và kênh thông báo |
| Đã phê duyệt | Đã chuyển | Kế toán, sau khi tên chủ tài khoản do ngân hàng trả về khớp và đã nhập mã giao dịch | Bút toán đảo của Khóa chi; Chi trả; Khấu trừ thuế và Phí chuyển khoản nếu có | Thành viên, kèm mã giao dịch |
| Đã phê duyệt | Chuyển thất bại | Kế toán ghi kèm bằng chứng; một Tài khoản quản trị khác xác nhận | Bút toán đảo của Khóa chi | Thành viên, kèm yêu cầu kiểm tra Tài khoản nhận tiền |
| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống, khi Thành viên có thu hồi, cờ gian lận hoặc bị khóa | — | Kế toán |
| Đã chuyển | Hoàn tất | Hệ thống, khi giao dịch khớp sao kê (FR-90) | — | — |
| Đã chuyển | Bị hoàn trả | Kế toán ghi khi sao kê cho thấy tiền bị trả về (FR-90); một tài khoản khác (không phải tài khoản đã ghi Đã chuyển) duyệt | Bút toán đảo của Chi trả, Khấu trừ thuế và Phí chuyển khoản | Thành viên |

Lô chi trả có các trạng thái *Đang soạn*, *Chờ phê duyệt*, *Đã phê duyệt* và *Bị trả lại*. Mỗi Lô chi trả thuộc đúng một Kỳ chi trả; một kỳ có một hoặc nhiều lô. Kế toán gom các yêu cầu Đã xác minh của kỳ vào Lô chi trả của kỳ rồi gửi phê duyệt `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Áp dụng nguyên tắc tách quyền ở §4.2: một Tài khoản quản trị không thực hiện hai bước liên tiếp của cùng một Yêu cầu chi trả.
- **Kiểm tên chủ tài khoản lúc chuyển.** Kế toán nhập tên chủ tài khoản mà ngân hàng trả về khi tạo lệnh chuyển. Hệ thống so tên này, sau khi chuẩn hóa như FR-2, với tên trong bản sao Tài khoản nhận tiền của yêu cầu (FR-28).
  - Khớp thì Kế toán mới đánh dấu được Đã chuyển. Tên chủ tài khoản do ngân hàng trả về được lưu cùng yêu cầu.
  - Không khớp thì Kế toán không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do "Tên chủ tài khoản không khớp", số tiền trả về Số dư khả dụng, và Thành viên nhận email (nếu đã xác thực email) cùng thông báo yêu cầu sửa Tài khoản nhận tiền.
  - Tài khoản nhận tiền bị từ chối vì tên không khớp, hoặc có yêu cầu *Chuyển thất bại*, mang nhãn "cần kiểm tra". Hệ thống không tạo Yêu cầu chi trả cho Thành viên cho tới khi Thành viên sửa hoặc xác nhận lại Tài khoản nhận tiền (FR-28) `[ASSUMPTION]`.
  - Đây là biện pháp bù cho việc chưa eKYC (§7).
- Ngay trước khi cho đánh dấu Đã chuyển, hệ thống kiểm tra lại: Số dư khả dụng sau khi trừ yêu cầu không âm, Thành viên không có cờ chặn chi, không bị khóa.
- Mỗi Yêu cầu chi trả sinh tối đa một Bút toán Chi trả. Mã giao dịch ngân hàng là duy nhất trong toàn hệ thống. Đánh dấu lại hoặc nhập trùng trả về kết quả cũ, không sinh Bút toán mới.
- Đánh dấu Chuyển thất bại cần đính kèm bằng chứng (thông báo lỗi hoặc thông báo hoàn tiền của ngân hàng) và cần một Tài khoản quản trị khác (không phải tài khoản đã ghi) xác nhận.
- Yêu cầu chỉ sang *Hoàn tất* khi giao dịch đã khớp sao kê (FR-90). Không chuyển được một yêu cầu Đã chuyển sang trạng thái thất bại khi chưa đối chiếu sao kê.
- Lỗi chuyển do vận hành (sai người nhận, sai số tiền) được ghi thành Sự cố chi trả, có người chịu trách nhiệm và số tổn thất. Thành viên vẫn được chi đúng số tiền đã yêu cầu. Tiền chi thừa được thu hồi bằng Bút toán Điều chỉnh âm có người duyệt.
- Phí chuyển khoản: nếu Thành viên chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện cho Thành viên trên trang Sổ hoàn tiền trước thời điểm chốt (FR-27); nếu Chủ hệ thống chịu, phí được ghi chi phí ở Sổ cái Chủ hệ thống. Mặc định Chủ hệ thống chịu `[ASSUMPTION]` (§13 Q10).
- Khi yêu cầu chuyển sang Cần xác minh lại, yêu cầu bị gỡ khỏi Lô chi trả, và file hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-30).
- Owner phê duyệt từng yêu cầu hoặc cả Lô chi trả, và thấy tổng tiền, số yêu cầu và các cờ của lô. Yêu cầu bị gỡ khỏi lô quay về Đã xác minh. Lô Bị trả lại thì mọi yêu cầu trong lô quay về Đã xác minh.
- Khi yêu cầu Bị từ chối, Đã hủy, Chuyển thất bại hoặc Bị hoàn trả, số tiền trở về Số dư khả dụng. Số tiền đó đi vào Kỳ chi trả sau (FR-28).
- Cuối ngày chi, yêu cầu nào của kỳ chưa *Đã chuyển* làm Owner và Kế toán nhận cảnh báo. Đây là số liệu của SM-4.
- Khi xác minh, Kế toán thấy danh sách Bút toán cấu thành số tiền, các cờ rủi ro liên quan, nhãn "tài khoản mới" (FR-3) và nhãn nguồn file đối soát (FR-86).
- Tài khoản quản trị không xác minh, phê duyệt hay ghi chuyển khoản cho Thành viên liên quan tới mình (FR-59).
- Mỗi lần đổi trạng thái gửi thông báo tới Thành viên như cột Thông báo.

#### FR-30: Hỗ trợ chuyển khoản thủ công

Với Lô chi trả đã phê duyệt, hệ thống cung cấp:
- file danh sách chuyển khoản, gồm ngân hàng, số tài khoản, tên chủ tài khoản, số tiền thực chuyển, nội dung chuyển khoản có mã yêu cầu;
- mã QR chuyển khoản cho từng yêu cầu.

**Hệ quả (kiểm thử được):**
- File và mã QR lấy Tài khoản nhận tiền từ bản sao lưu trong Yêu cầu chi trả (FR-28), không lấy tài khoản hiện tại của Thành viên.
- Nội dung chuyển khoản chứa mã Yêu cầu chi trả để đối chiếu sao kê (FR-90).
- File và mã QR có mã phiên bản. Khi một yêu cầu trong đó đổi trạng thái, phiên bản đó hết hiệu lực và hệ thống báo Kế toán tải lại.
- Mỗi lần tải file được ghi vào Nhật ký kiểm toán, vì file chứa dữ liệu nhạy cảm.
- Kế toán đánh dấu Đã chuyển hoặc Chuyển thất bại cho từng yêu cầu, hoặc nhập hàng loạt từ file kết quả của ngân hàng. Nhập hàng loạt cần cột tên người nhận do ngân hàng trả về; dòng thiếu tên hoặc tên không khớp không được đánh dấu Đã chuyển (FR-29).
- Nhập lại cùng file kết quả không sinh Bút toán mới (FR-29).

#### FR-89: Khấu trừ thuế TNCN khi chi trả

Kế toán cấu hình quy tắc khấu trừ thuế cho Yêu cầu chi trả: bật hoặc tắt, ngưỡng mỗi lần chi (mặc định 5.000.000đ), tỉ lệ (mặc định 10%), Kỳ hiệu lực và căn cứ. Các giá trị mặc định lấy theo NĐ 253/2026 [44][98].

**Hệ quả (kiểm thử được):**
- Quy tắc mặc định **tắt**, cho tới khi kế toán hoặc luật sư xác nhận tiền hoàn là khoản thu nhập phải khấu trừ (§13 Q2). Bật, tắt hay đổi quy tắc đều cần Owner duyệt và được ghi Nhật ký kiểm toán.
- Khi quy tắc bật, khấu trừ tính trên mỗi Yêu cầu chi trả của kỳ. Với yêu cầu từ ngưỡng trở lên, hệ thống tính số tiền khấu trừ và số tiền thực chuyển lúc tạo yêu cầu. Thành viên thấy cả hai con số từ lúc yêu cầu được tạo (FR-27, FR-58).
- Yêu cầu chi trả lưu số khấu trừ và phiên bản quy tắc đã áp dụng. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Khi có khấu trừ, lúc yêu cầu sang Đã chuyển hệ thống sinh hai Bút toán: Chi trả (số thực chuyển) và Khấu trừ thuế. Tổng hai Bút toán bằng số tiền yêu cầu.
- Quy tắc thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu, yêu cầu bị gỡ khỏi lô, hệ thống tính lại, yêu cầu chuyển sang Cần xác minh lại, và Thành viên nhận thông báo số mới. Thành viên không phải xác nhận.
- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Mỗi Thành viên có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28), nên không có nhiều yêu cầu trong cùng một kỳ để gộp.
- Thuế đã khấu trừ không hoàn lại khi thu hồi. Thu hồi trừ theo số tiền gộp đã ghi.
- FR-74 xuất được danh sách khấu trừ theo tháng và theo năm, phục vụ kê khai và quyết toán.

#### FR-90: Đối chiếu chi trả

Kế toán nhập sao kê của tài khoản ngân hàng chi trả theo Kỳ chi trả. Hệ thống khớp từng dòng ghi nợ với Yêu cầu chi trả qua mã yêu cầu trong nội dung chuyển khoản (FR-30), rồi báo các trường hợp:
- dòng chuyển tiền không có Yêu cầu chi trả tương ứng;
- một yêu cầu được chuyển hai lần;
- số tiền trên sao kê lệch số tiền thực chuyển của yêu cầu;
- yêu cầu Đã chuyển mà không thấy trên sao kê;
- dòng ghi có trả tiền về cho một yêu cầu đã chuyển.

**Hệ quả (kiểm thử được):**
- Yêu cầu Đã chuyển khớp đúng một dòng sao kê, đúng số tiền, thì tự sang *Hoàn tất*.
- Mỗi trường hợp lệch tạo một mục trong hàng đợi của Kế toán và gửi cảnh báo tới Owner. Mục chỉ đóng khi có kết luận: ghi Sự cố chi trả, ghi Bị hoàn trả, hoặc ghi chú giải thích (FR-29).
- Dòng ghi có trả tiền về là căn cứ duy nhất để ghi *Bị hoàn trả*.
- Yêu cầu Đã chuyển quá 7 ngày mà chưa khớp sao kê thì Owner nhận cảnh báo `[ASSUMPTION]`.
- Nhập lại cùng một sao kê không tạo khớp trùng.
- Đây là lớp kiểm soát chính của luồng chi trả khi một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống (§4.2).

### 5.8 Dịch vụ chính sách

**Mô tả:**
- Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách, không viết cứng trong code, gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu.
- Mỗi Chính sách có phiên bản và Kỳ hiệu lực.
- Quản lý chính sách soạn, mô phỏng rồi gửi duyệt. Chủ hệ thống phê duyệt.
- Phiên bản đã phê duyệt tự có hiệu lực và tự hết hiệu lực đúng giờ.
- Đơn luôn áp dụng phiên bản có hiệu lực tại Thời điểm đặt đơn (§3). Mốc này dùng chung cho Chính sách hoàn tiền, Chính sách giới thiệu và Thưởng khuyến mại.

Phục vụ UJ-4, UJ-7.

**Yêu cầu chức năng:**

#### FR-31: Chính sách hoàn tiền

Quản lý chính sách định nghĩa Tỉ lệ chia bằng các quy tắc. Mỗi quy tắc có một bộ chọn trên các chiều Lĩnh vực, Nhà bán, Chương trình, Ngành hàng, Sản phẩm và Hành động chuyển đổi. Chính sách có một quy tắc mặc định, áp dụng khi không có quy tắc nào khớp.

**Hệ quả (kiểm thử được):**
- Khi nhiều quy tắc cùng khớp, quy tắc cụ thể hơn thắng theo thứ tự: Sản phẩm > Chương trình + Ngành hàng > Chương trình > Nhà bán + Ngành hàng > Ngành hàng > Nhà bán > Lĩnh vực > mặc định.
- Hành động chuyển đổi là chiều lọc bổ sung ở mọi cấp. Ở cùng một cấp, quy tắc có lọc Hành động chuyển đổi thắng quy tắc không lọc `[ASSUMPTION]`.
- Hai quy tắc cùng cấp, cùng lọc và cùng khớp một đơn thì phiên bản chứa chúng không phê duyệt được.
- Lớp theo kỳ luôn thắng lớp nền khi có quy tắc khớp, kể cả khi lớp nền có quy tắc cụ thể hơn (§3).
- Tỉ lệ chia nằm trong khoảng 0–100%.
- Hệ thống cảnh báo, nhưng không chặn, khi Tỉ lệ chia nằm ngoài dải tham chiếu cấu hình được (mặc định 60–80%, theo plan).
- Ví dụ có lời giải:
  1. **UJ-7.** Lớp nền có quy tắc "Ngành hàng Thời trang" 70% và "Nhà bán Shopee" 65%. Lớp theo kỳ 12/12 có quy tắc "Nhà bán Shopee + Ngành hàng Thời trang" 80%. Đơn Thời trang trên Shopee đặt ngày 12/12 nhận 80%. Đơn đặt ngày 13/12 nhận 70%, vì "Ngành hàng" đứng trước "Nhà bán".
  2. **Hai Chương trình của cùng Nhà bán.** Lớp nền có "Nhà bán Trip.com" 70% và "Chương trình Trip.com qua Awin" 0%. Đơn qua Awin nhận 0%; đơn qua chương trình trực tiếp nhận 70%. Đây là cách tắt hoàn tiền của riêng một Chương trình bằng Chính sách (§7).
  3. **Lớp theo kỳ và quy tắc Sản phẩm.** Lớp nền có quy tắc "Sản phẩm X" 50%, với Sản phẩm X thuộc Ngành hàng Thời trang trên Shopee. Trong ngày 12/12, Sản phẩm X nhận 80% theo lớp theo kỳ ở ví dụ 1. Muốn giữ 50% cho Sản phẩm X trong kỳ thì lớp theo kỳ phải có quy tắc "Sản phẩm X" riêng.

#### FR-32: Thưởng khuyến mại cho người mua

Quản lý chính sách định nghĩa các quy tắc Thưởng khuyến mại theo đợt. Mỗi quy tắc cho một **số tiền cố định cho mỗi Đơn ghi nhận** khớp quy tắc, trong một Kỳ hiệu lực. Phạm vi áp dụng theo Lĩnh vực, Nhà bán, Ngành hàng hoặc Sản phẩm.

Thưởng khuyến mại nằm ngoài Tỉ lệ chia. Khoản này được cộng thêm, bên cạnh việc tăng Tỉ lệ chia trong cùng đợt; tăng Tỉ lệ chia là việc của lớp theo kỳ ở FR-31 và FR-34. Ví dụ đợt 12.12: Tỉ lệ chia của Thời trang trên Shopee tăng từ 70% lên 80%, và mỗi đơn khớp được thêm 5.000đ Thưởng khuyến mại.

Thưởng khuyến mại là tiền trợ giá của Chủ hệ thống, nên **không bị giới hạn** bởi Hoa hồng của đơn và nằm ngoài Trần tiền ghi mỗi đơn của FR-24.

**Hệ quả (kiểm thử được):**
- Mỗi quy tắc có: số tiền mỗi đơn; Kỳ hiệu lực; phạm vi (Lĩnh vực, Nhà bán, Ngành hàng hoặc Sản phẩm); điều kiện tùy chọn (chỉ đơn Đã duyệt đầu tiên của Thành viên mới, giá trị đơn tối thiểu); trần thưởng mỗi Thành viên; và tổng ngân sách. Không phê duyệt được quy tắc chưa có tổng ngân sách.
- Mỗi Đơn ghi nhận được tối đa một Thưởng khuyến mại. Khi nhiều quy tắc cùng khớp, quy tắc có phạm vi cụ thể hơn thắng theo thứ tự ở FR-31. Hai quy tắc cùng cấp cùng khớp một đơn thì phiên bản chứa chúng không phê duyệt được `[ASSUMPTION]`.
- Quy tắc áp theo Thời điểm đặt đơn. "Đơn Đã duyệt đầu tiên" hiểu như ở FR-33.
- Đơn không sinh Bút toán Hoàn tiền đơn (ví dụ Hoa hồng thực tế bằng 0, Ngành hàng bị chặn, Quyền hoàn tiền *Cấm*) thì không nhận Thưởng khuyến mại `[ASSUMPTION]`.
- Ngân sách được giữ chỗ khi sinh Bút toán, và trả lại khi Bút toán bị đảo. Việc kiểm tra và giữ chỗ là nguyên tử, nên nhiều đơn đến cùng lúc không làm vượt ngân sách.
- Khi tổng ngân sách hết, quy tắc tự dừng. Quản lý chính sách nhận thông báo.
- Thưởng khuyến mại sinh Bút toán Thưởng khuyến mại riêng, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt.
- Bút toán Thưởng khuyến mại chỉ khả dụng cùng lúc với Bút toán Hoàn tiền đơn của đơn đó (FR-25). Đơn bị hủy hoặc bị thu hồi thì Bút toán Thưởng khuyến mại bị đảo theo (FR-24, FR-26). Điều chỉnh một phần Hoa hồng thực tế không đổi Thưởng khuyến mại `[ASSUMPTION]`.
- Hoàn tiền dự kiến có cộng Thưởng khuyến mại đang áp dụng, và hiện phần này thành một dòng riêng.
- Thứ tự cộng dồn: Bút toán Hoàn tiền đơn tính theo Tỉ lệ chia của FR-31, rồi Thưởng khuyến mại cộng thêm. Chỉ Hoàn tiền đơn và Thưởng giới thiệu chịu Trần tiền ghi mỗi đơn của FR-24.
- Bút toán Thưởng khuyến mại có bút toán đối ứng ở tài khoản Chi phí thưởng của Sổ cái Chủ hệ thống (NFR-4).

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
  - điều kiện tùy chọn: đơn của Người được giới thiệu là đơn của khách mới của Nhà bán, nếu kênh affiliate báo được thông tin này.
- "Đơn Đã duyệt đầu tiên" là đơn có Thời điểm đặt đơn sớm nhất của Người được giới thiệu mà đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi của Chương trình. Mỗi Quan hệ giới thiệu nhận thưởng của quy tắc (a) và (b) tối đa một lần. Đơn đó bị thu hồi thì thưởng bị đảo, và đơn kế tiếp đủ điều kiện được xét.
- Quy tắc áp theo Thời điểm đặt đơn của Người được giới thiệu. Hạn của Quan hệ giới thiệu và trần thưởng mỗi tháng cũng xét theo Thời điểm đặt đơn.
- Thời hạn Quan hệ giới thiệu lấy từ phiên bản Chính sách giới thiệu có hiệu lực lúc Người được giới thiệu đăng ký `[ASSUMPTION]`.
- Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu `[ASSUMPTION]`. Khi phần giữ lại của đơn không đủ, Trần tiền ghi mỗi đơn của FR-24 áp dụng: Thưởng giới thiệu bị cắt trước.
- Quan hệ giới thiệu chỉ có **một cấp**: Người giới thiệu không nhận gì từ người do Người được giới thiệu giới thiệu tiếp `[ASSUMPTION: để tránh dấu hiệu đa cấp theo NĐ 40/2018, xem §7]`. Rủi ro các quy tắc thưởng theo % vẫn bị coi là đa cấp được ghi ở R-20.
- Không có quy tắc nào thu phí của Thành viên để được giới thiệu hoặc nâng hạng.

#### FR-34: Phiên bản và Kỳ hiệu lực

Mỗi Chính sách có nhiều phiên bản. Mỗi phiên bản có trạng thái *Nháp → Chờ duyệt → Đã phê duyệt (Đã lên lịch / Đang hiệu lực / Hết hiệu lực) / Bị trả lại*, và một Kỳ hiệu lực.

**Hệ quả (kiểm thử được):**
- Phiên bản đã phê duyệt không sửa được. Muốn thay đổi thì tạo phiên bản mới.
- Mỗi phiên bản thuộc lớp nền hoặc lớp theo kỳ (§3). Tại mọi thời điểm, với mỗi bộ chọn, mỗi lớp chỉ có một quy tắc đang hiệu lực. Hệ thống chặn phê duyệt các phiên bản cùng lớp có Kỳ hiệu lực chồng lấn trên cùng bộ chọn.
- Khi một phiên bản theo kỳ hết hiệu lực, hệ thống dùng lớp nền đang hiệu lực tại thời điểm đó.
- Không phê duyệt được phiên bản có thời điểm bắt đầu ở quá khứ (không hồi tố). Phiên bản đang chờ duyệt mà đã quá thời điểm bắt đầu thì người soạn phải dời thời điểm bắt đầu rồi gửi duyệt lại.
- **Dừng khẩn cấp:** Owner kết thúc ngay Kỳ hiệu lực của một phiên bản đang chạy. Với phiên bản theo kỳ, hệ thống quay về lớp nền; với phiên bản nền, hệ thống quay về phiên bản nền trước đó. Thao tác được ghi Nhật ký kiểm toán và báo cho Quản lý chính sách.
- **Hủy lịch:** Owner hủy một phiên bản Đã lên lịch chưa có hiệu lực.
- Đơn có Thời điểm đặt đơn rơi vào lúc một phiên bản sai đang có hiệu lực vẫn giữ Bút toán theo phiên bản đó. Mọi điều chỉnh đi qua Bút toán Điều chỉnh có duyệt.
- Thời gian tính theo múi giờ Asia/Ho_Chi_Minh.

#### FR-35: Mô phỏng Chính sách

Trước khi gửi duyệt, Quản lý chính sách chạy mô phỏng một phiên bản trên các đơn mẫu hoặc trên đơn thật của một kỳ đã qua. Kết quả mô phỏng cho thấy tổng tiền ghi cho Thành viên, Thưởng giới thiệu, và phần Chủ hệ thống giữ lại, so với phiên bản đang hiệu lực.

**Hệ quả (kiểm thử được):**
- Mô phỏng không sinh Bút toán thật.
- Mô phỏng báo mọi tổ hợp quy tắc có Hoàn tiền đơn cộng Thưởng giới thiệu lớn hơn Hoa hồng, tức phần sẽ bị cắt theo Trần tiền ghi mỗi đơn (FR-24).
- Thưởng khuyến mại hiện thành dòng chi phí trợ giá riêng, kèm tổng ngân sách của quy tắc (FR-32).
- Kết quả mô phỏng được đính vào yêu cầu duyệt để Chủ hệ thống xem.

#### FR-36: Phê duyệt Chính sách

Chủ hệ thống phê duyệt hoặc trả lại (kèm góp ý) phiên bản Chính sách đang chờ duyệt.

**Hệ quả (kiểm thử được):**
- Áp dụng nguyên tắc tách quyền ở §4.2.
- Phê duyệt, trả lại, và thời điểm có hiệu lực thực tế đều được ghi vào Nhật ký kiểm toán.
- Khi chưa tính Thưởng khuyến mại, phần Chủ hệ thống giữ lại của một đơn không âm, vì Trần tiền ghi mỗi đơn của FR-24. Thưởng khuyến mại có thể làm phần giữ lại của một đơn âm. Khoản này bị giới hạn bởi tổng ngân sách của quy tắc (FR-32), và người duyệt thấy tổng ngân sách trước khi phê duyệt.

#### FR-37: Công khai Chính sách cho Thành viên

Hệ thống tự hiển thị cho Thành viên phần mô tả dễ hiểu của Chính sách hoàn tiền và Chính sách giới thiệu đang hiệu lực, cùng các kỳ đã lên lịch nếu Quản lý chính sách chọn công khai.

**Hệ quả (kiểm thử được):**
- Mỗi Bút toán liên kết tới bản mô tả của phiên bản Chính sách đã áp dụng cho nó.

### 5.9 Giới thiệu bạn bè

**Mô tả:**
- Mỗi Thành viên có Mã giới thiệu và link giới thiệu.
- Người mới đăng ký bằng mã hoặc link đó trở thành Người được giới thiệu.
- Thưởng giới thiệu được ghi theo Chính sách giới thiệu đang hiệu lực tại Thời điểm đặt đơn của Người được giới thiệu (§3).

Phục vụ UJ-4.

**Yêu cầu chức năng:**

#### FR-38: Mã và link giới thiệu

Thành viên xem, sao chép và chia sẻ Mã giới thiệu và link giới thiệu của mình, qua Zalo, Facebook, Messenger hoặc sao chép thủ công.

**Hệ quả (kiểm thử được):**
- Link giới thiệu được ghi nhớ trên thiết bị trong số ngày cấu hình (mặc định 7) cho tới khi người nhận đăng ký `[ASSUMPTION]`.
- Người dùng cũng nhập được mã tay trong lúc đăng ký.
- Mã giới thiệu chỉ gắn được ở bước đăng ký. Sau khi đăng ký xong, không gắn thêm được.

#### FR-39: Ghi Thưởng giới thiệu

Khi đơn của Người được giới thiệu thỏa một quy tắc của Chính sách giới thiệu, hệ thống sinh Bút toán Thưởng giới thiệu cho Người giới thiệu, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt. Bút toán này khả dụng cùng Bút toán nguồn (FR-25).

**Hệ quả (kiểm thử được):**
- Đơn nguồn bị hủy hoặc thu hồi thì Bút toán Thưởng giới thiệu bị đảo hoặc điều chỉnh tương ứng (FR-26).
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
- Với Lĩnh vực có giá phụ thuộc tham số (ví dụ giá phòng theo ngày ở), Lịch sử giá được ghi theo từng bộ tham số (FR-83). Mỗi Sản phẩm có tối đa 10 bộ tham số được theo dõi cùng lúc `[ASSUMPTION]`.
- Chu kỳ lấy giá đặt theo loại Sản phẩm và theo Năng lực của Nguồn dữ liệu. Mặc định: Sản phẩm có Cảnh báo giá mỗi 1 giờ; Sản phẩm đang là Deal theo NFR-2; Sản phẩm chỉ được xem mỗi 24 giờ `[ASSUMPTION]`.
- Sản phẩm chỉ được xem mà không có lượt xem mới trong 30 ngày thì ngừng được theo dõi `[ASSUMPTION]`.
- Lịch sử giá chỉ được ghi cho Chương trình mà điều khoản không cấm lưu giá (FR-81, FR-85).

#### FR-42: Biểu đồ Lịch sử giá

Người dùng xem biểu đồ giá 30 ngày và 90 ngày của một Sản phẩm, kèm giá thấp nhất, cao nhất và trung bình của kỳ.

**Hệ quả (kiểm thử được):**
- Khi dữ liệu chưa đủ kỳ, biểu đồ ghi "Hệ thống bắt đầu theo dõi từ [ngày]".

#### FR-43: Nhận định giá

Hệ thống hiện nhận định dựa trên số liệu. Ví dụ:
- "Giá hiện tại thấp nhất trong 90 ngày theo dữ liệu hệ thống ghi nhận";
- "Giá đã tăng 35% trong 7 ngày trước đợt giảm này".

**Hệ quả (kiểm thử được):**
- Nhận định chỉ mô tả dữ liệu giá. Nhận định không gán động cơ hay đánh giá cho Shop, không dùng các cụm như "bóc phốt", "sale ảo", "lừa đảo" `[ASSUMPTION: thay cách gọi "Bóc phốt sale ảo" trong plan; xem §13 Q12]`.
- Ngưỡng tạo nhận định cấu hình được trong CMS.

#### FR-44: Đặt Cảnh báo giá

Thành viên đặt Cảnh báo giá cho một Sản phẩm, gồm ngưỡng giá (theo Giá bán hoặc Giá sau hoàn) và một hoặc nhiều kênh thông báo.

**Hệ quả (kiểm thử được):**
- Mỗi Thành viên có tối đa 20 Cảnh báo giá đang hoạt động `[ASSUMPTION]`.
- Mỗi cảnh báo tự hết hạn sau 90 ngày, trừ khi Thành viên gia hạn `[ASSUMPTION]`.
- Thành viên phải liên kết kênh thông báo trước khi chọn kênh đó (FR-57).
- Với Lĩnh vực có giá phụ thuộc tham số, Cảnh báo giá lưu kèm bộ tham số đó.
- Cảnh báo có tham số ngày (ví dụ ngày nhận phòng) tự hết hạn khi ngày đó đã qua.

#### FR-45: Gửi Cảnh báo giá

Khi giá ghi nhận chạm hoặc thấp hơn ngưỡng, hệ thống gửi thông báo qua các kênh thông báo đã chọn. Thông báo gồm giá mới, Hoàn tiền dự kiến, và link mở thẻ tóm tắt Sản phẩm để sinh Link hoàn tiền.

**Hệ quả (kiểm thử được):**
- Thông báo được gửi trong vòng 30 phút kể từ khi hệ thống ghi nhận được giá chạm ngưỡng `[ASSUMPTION]`.
- Một cảnh báo không gửi lại quá một lần mỗi 24 giờ, trừ khi giá giảm thêm vượt ngưỡng cấu hình.

### 5.11 Kho Voucher

**Mô tả:**
- Hệ thống tổng hợp Voucher và mã giảm giá của mọi Nhà bán có Năng lực Voucher, từ Nguồn dữ liệu và từ nhập tay trong CMS.
- Kho được làm mới theo các khung giờ vàng: 0h, 9h, 12h, 21h.

**Yêu cầu chức năng:**

#### FR-46: Thu thập Voucher

Hệ thống thu thập Voucher theo lịch cấu hình (mặc định 0h, 9h, 12h, 21h, và thêm 15 phút trước mỗi mốc). Mỗi Voucher gồm: Nhà bán, mã hoặc cách nhận, mức giảm, điều kiện, thời gian hiệu lực, Ngành hàng áp dụng.

**Hệ quả (kiểm thử được):**
- Voucher hết hạn tự ẩn.
- Mỗi Voucher lưu Nguồn dữ liệu và thời điểm cập nhật.

#### FR-47: Quản lý Voucher trong CMS

Admin vận hành thêm, sửa, ghim và ẩn Voucher. Biên tập viên đề xuất Voucher để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Voucher nhập tay bắt buộc có thời gian hết hạn.

#### FR-48: Trang Voucher

Người dùng xem Voucher, lọc theo Nhà bán và Ngành hàng, và sao chép mã bằng một chạm.

**Hệ quả (kiểm thử được):**
- Mỗi Voucher hiện đủ điều kiện áp dụng và thời gian còn lại.

### 5.12 Thông báo cho Thành viên

**Yêu cầu chức năng:**

#### FR-57: Kênh thông báo và tùy chọn

Thành viên liên kết các kênh thông báo (Zalo, Telegram, Web Push, email) và chọn loại thông báo muốn nhận trên từng kênh. SMS là kênh thông báo bắt buộc cho OTP và thông báo bảo mật, tới số điện thoại đã xác thực (FR-1). Các loại thông báo:
- Đơn ghi nhận mới;
- Trạng thái đơn đổi;
- Bút toán khả dụng;
- Yêu cầu chi trả được tạo ở thời điểm chốt, hoặc không được tạo kèm lý do;
- Yêu cầu chi trả đổi trạng thái;
- Cảnh báo giá;
- Thưởng giới thiệu;
- tin khuyến mại.

**Hệ quả (kiểm thử được):**
- Thông báo bảo mật (đổi Tài khoản nhận tiền, đổi số điện thoại) luôn gửi qua SMS, cùng các kênh thông báo đã xác thực khác. Thông báo về chi trả luôn gửi tới ít nhất một kênh thông báo đã xác thực, và qua email khi Yêu cầu chi trả bị từ chối nếu Thành viên đã xác thực email (FR-29). Thành viên không tắt được hai loại này.
- Tin khuyến mại mặc định tắt. Thành viên phải chủ động bật.

#### FR-58: Thông báo đơn và chi trả

Hệ thống gửi thông báo khi Đơn ghi nhận mới xuất hiện, khi Trạng thái đơn đổi, và theo các mốc của Kỳ chi trả. Thông báo có số tiền và link tới chi tiết.

**Hệ quả (kiểm thử được):**
- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn `[ASSUMPTION]`.
- **Báo trước ngày chi:** khi Yêu cầu chi trả được tạo ở thời điểm chốt, Thành viên nhận thông báo kèm số tiền thực chuyển, Tài khoản nhận tiền dạng che và ngày chi. Thông báo nhắc Thành viên rằng đổi Tài khoản nhận tiền trước ngày chi sẽ làm yêu cầu kỳ này bị hủy (FR-3).
- **Báo khi đã chuyển:** khi yêu cầu sang Đã chuyển, Thành viên nhận thông báo kèm số tiền thực chuyển và mã giao dịch.
- **Báo khi bị từ chối:** khi yêu cầu sang Bị từ chối, Chuyển thất bại hoặc Đã hủy, Thành viên nhận thông báo kèm lý do (ví dụ "Tên chủ tài khoản không khớp"), việc cần làm, và Kỳ chi trả mà số tiền sẽ đi vào.
- Thành viên có Số dư khả dụng đạt ngưỡng mà không được tạo yêu cầu ở thời điểm chốt (FR-28) nhận thông báo kèm lý do.

### 5.13 CMS — Quản trị tài khoản, Vai trò & Quyền

**Yêu cầu chức năng:**

#### FR-59: Tài khoản quản trị

Super Admin tạo, khóa và mở Tài khoản quản trị, và gán một hoặc nhiều Vai trò, trừ các Vai trò nêu ở hệ quả dưới đây.

**Hệ quả (kiểm thử được):**
- Tài khoản quản trị bắt buộc xác thực hai lớp. Mỗi Tài khoản quản trị có đăng nhập và yếu tố xác thực hai lớp riêng, kể cả khi một người giữ nhiều tài khoản (§4.2).
- Tài khoản quản trị tách riêng khỏi tài khoản Thành viên, dù cùng một người.
- Chỉ Owner hiện tại gán hoặc gỡ được Vai trò Owner. Không Tài khoản quản trị nào tự gán Vai trò cho chính mình.
- Gán, gỡ hoặc sửa một Vai trò có Quyền tài chính cần Owner duyệt, có hiệu lực sau thời gian chờ cấu hình được (mặc định 24 giờ `[ASSUMPTION]`), và gửi thông báo tới mọi tài khoản Owner.
- Mỗi Tài khoản quản trị khai các Thành viên liên quan tới mình. Hệ thống còn tự phát hiện Thành viên liên quan bằng các dấu hiệu của FR-70 so với số điện thoại và thiết bị của Tài khoản quản trị. Tài khoản quản trị không thực hiện được thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình.
- Khóa một Tài khoản quản trị thì mọi phiên đăng nhập của tài khoản đó kết thúc ngay.

#### FR-60: Phân quyền theo Vai trò

Mọi chức năng CMS kiểm tra Quyền ở phía máy chủ theo ma trận ở §4.2.

**Hệ quả (kiểm thử được):**
- Gọi trực tiếp API cho một chức năng mà tài khoản không có Quyền thì bị từ chối, và lần từ chối được ghi log.
- Menu chỉ hiện các chức năng mà tài khoản có Quyền.
- Mỗi FR có thao tác CMS phải có ít nhất một dòng trong ma trận Quyền ở §4.2.

#### FR-61: Vai trò tùy chỉnh

Super Admin tạo Vai trò mới bằng cách chọn Quyền từ danh mục.

**Hệ quả (kiểm thử được):**
- Hệ thống chặn tạo Vai trò vi phạm nguyên tắc tách quyền, ví dụ một Vai trò vừa xác minh vừa phê duyệt chi trả.
- Hai Quyền "Phê duyệt Lô chi trả" và "Phê duyệt Chính sách" chỉ gán được cho Vai trò Chủ hệ thống `[ASSUMPTION]`.
- Super Admin không tạo được Vai trò tùy chỉnh chứa Quyền tài chính. Chỉ Owner tạo hoặc sửa được Vai trò đó (FR-59).

### 5.14 CMS — Nội dung

**Yêu cầu chức năng:**

#### FR-62: Quản lý Kênh MXH

Super Admin kết nối Fan Page Facebook, Instagram Business và TikTok. Hệ thống hiện trạng thái kết nối, hạn token, và hạn mức đăng còn lại trong ngày.

**Hệ quả (kiểm thử được):**
- Admin vận hành đánh dấu mỗi Kênh MXH đã được khai báo với những Chương trình nào. Bài đăng chỉ đăng được lên Kênh MXH đã khai báo với Chương trình của Sản phẩm trong bài.
- Token sắp hết hạn: Super Admin nhận cảnh báo trước 7 ngày `[ASSUMPTION]`.

#### FR-63: Banner, trang tĩnh, FAQ

Admin vận hành quản lý banner (có khung giờ hiển thị), các trang tĩnh (giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu), và câu hỏi thường gặp. Biên tập viên soạn nháp để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Trang điều khoản và trang chính sách dữ liệu có phiên bản.
- Khi đăng phiên bản mới, Thành viên được yêu cầu đồng ý lại ở lần truy cập kế tiếp (FR-1). Thành viên từ chối điều khoản mới thì tài khoản chuyển sang chế độ chỉ xem. Số dư khả dụng vẫn được chi bằng Yêu cầu chi trả cuối như FR-4.
- Điều khoản sử dụng có tối thiểu: nghĩa vụ hoàn trả khoản bị thu hồi sau khi đã chi (FR-26); hệ quả với Bút toán khi một Chương trình đổi Quyền hoàn tiền, Tạm dừng hoặc Đóng (FR-92); trách nhiệm của Thành viên với Tài khoản nhận tiền đã khai (FR-2).
- Có trang thông tin chủ thể vận hành: tên, hình thức pháp lý, địa chỉ và liên hệ của Chủ hệ thống, cùng đầu mối bảo vệ dữ liệu cá nhân (§7).

#### FR-64: Danh mục cấm và Ngành hàng bị chặn

Admin vận hành quản lý danh sách từ và cụm từ cấm, cùng danh sách Lĩnh vực và Ngành hàng bị chặn. Danh sách chặn là một phần Hồ sơ pháp lý (FR-84), nên áp dụng cho mọi Lĩnh vực khai báo sau này. Danh sách chặn áp cho toàn nền tảng; Social Publisher không có danh sách chặn riêng (FR-49). AI kiểm tra rủi ro (FR-51) dùng danh sách từ cấm.

**Hệ quả (kiểm thử được):**
- Chặn áp theo ba tầng:
  - Lĩnh vực bị chặn: không bật được Nhà bán hay Chương trình nào trong Lĩnh vực đó.
  - Ngành hàng bị chặn trong một Nhà bán đa ngành (ví dụ thực phẩm chức năng trên Shopee): Nhà bán vẫn bật được, nhưng Ngành hàng đó bị loại khỏi mọi bề mặt hiển thị *và* khỏi hoàn tiền (FR-24).
  - Chương trình của Nhà bán đa ngành có danh sách loại trừ (mẫu M2, FR-87) sinh tự động từ danh sách chặn.
- Có hai mức chặn: *Chặn* (ví dụ hàng bị cấm kinh doanh) và *Chặn cho tới khi rà soát*. Mức thứ hai ghi điều kiện gỡ, ví dụ có ý kiến luật sư.
- Mỗi mục khởi tạo ghi căn cứ và độ tin cậy của căn cứ: có nguồn, suy luận, hoặc niềm tin chưa kiểm chứng.
- Gỡ một mục khỏi danh sách chặn cần Owner duyệt và có ghi chú căn cứ pháp lý.

**Danh sách khởi tạo** theo research domain D5 và K7 [D-40][D-41][D-42][D-43][D-44][D-45][D-48][D-49]. Các nguồn [D-40], [D-43], [D-44], [D-47], [D-49] cần kiểm lại. `[ASSUMPTION: tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn]`

| Nhóm | Mức | Căn cứ và độ tin cậy |
|---|---|---|
| Thuốc lá điện tử | Chặn | Nghị quyết 173/2024/QH15; có nguồn [D-42] |
| Rượu từ 15°, cờ bạc | Chặn | Niềm tin chưa kiểm chứng |
| Thuốc, thiết bị và dịch vụ y tế, thực phẩm chức năng, dinh dưỡng trẻ em | Chặn cho tới khi rà soát | Luật Quảng cáo Điều 20(4), NĐ 342/2025; có nguồn [D-40][D-41] |
| Ngân hàng và thẻ | Chặn cho tới khi rà soát | Suy luận; không có nguồn trực tiếp |
| Cho vay P2P | Chặn cho tới khi rà soát | NĐ 94/2025; có nguồn [D-44] |
| Bảo hiểm | Chặn cho tới khi rà soát | Luật Kinh doanh bảo hiểm; có nguồn một phần [D-45] |
| Crypto, tài sản số | Chặn cho tới khi rà soát | Nghị quyết 05/2025/NQ-CP; có nguồn [D-43] |
| Chứng khoán | Chặn cho tới khi rà soát | Chưa nghiên cứu |
| Bất động sản | Chặn cho tới khi rà soát | Luật Kinh doanh BĐS 2023; có nguồn [D-48] |
| Tour trọn gói | Chặn cho tới khi rà soát; chờ ý kiến luật sư về Điều 40 Luật Du lịch (§13 Q22) | Có nguồn [D-49] |
| Mỹ phẩm, thực phẩm thường, và các nhóm sản phẩm đặc biệt khác của NĐ 342/2025 (hóa chất gia dụng, thuốc BVTV và thú y, phân bón, giống cây trồng, đồ uống có cồn dưới 15°) | Cho phép kèm kiểm tra giấy tờ công bố | NĐ 342/2025; có nguồn [D-41] |
| Game online | Cho phép kèm kiểm tra; chỉ game có phép; quảng cáo phải hiện phân loại độ tuổi | NĐ 147/2024; có nguồn [D-47] |
| Viễn thông, SIM | Cho phép kèm kiểm tra; chỉ kênh chính thức của nhà mạng | Chưa nghiên cứu |
| Khách sạn, vé máy bay | Cho phép kèm kiểm tra | Suy luận [D-49][D-50] |
| Giáo dục, đào tạo | Cho phép kèm kiểm tra | Có nguồn [D-41][D-52] |

#### FR-65: Yêu cầu gỡ

Admin vận hành ghi nhận một Yêu cầu gỡ (người yêu cầu, căn cứ, đối tượng cần gỡ) rồi gỡ Sản phẩm, Deal, Voucher, link hoặc Bài đăng liên quan khỏi mọi bề mặt hiển thị.

**Hệ quả (kiểm thử được):**
- Đối tượng đã gỡ không xuất hiện lại qua thu thập tự động cho tới khi được mở lại thủ công.
- Mỗi Yêu cầu gỡ lưu thời điểm nhận và thời điểm hoàn tất xử lý.
- Với Bài đăng được đăng tay (TikTok, Story Instagram), hệ thống tạo nhiệm vụ gỡ tay giao cho Admin vận hành, có theo dõi trạng thái tới khi người gỡ nhập xác nhận.

### 5.15 CMS — Khiếu nại & hỗ trợ Thành viên

**Yêu cầu chức năng:**

#### FR-66: Gửi Khiếu nại

Thành viên gửi Khiếu nại, chọn một trong các loại: "đơn không được ghi nhận", "số tiền sai", "đơn bị hủy sai", "bị gắn cờ sai", "chi trả chưa nhận". Thành viên đính kèm mã đơn của Nhà bán, ảnh chụp, và chọn Lượt chuyển đổi liên quan từ lịch sử.

Khiếu nại có các trạng thái *Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối*. Từ *Chờ Thành viên*, Khiếu nại quay về *Đang xử lý* khi Thành viên trả lời.

**Hệ quả (kiểm thử được):**
- Chỉ gửi được Khiếu nại "đơn không được ghi nhận" sau một khoảng thời gian chờ cấu hình kể từ ngày đặt đơn (mặc định 3 ngày). Hệ thống giải thích độ trễ đồng bộ để Thành viên hiểu vì sao phải chờ `[ASSUMPTION]`.
- Không gửi được Khiếu nại về một đơn quá 120 ngày kể từ ngày đặt đơn `[ASSUMPTION]`.
- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.

#### FR-67: Xử lý Khiếu nại

CSKH tiếp nhận và phân loại Khiếu nại, tra cứu Lượt chuyển đổi và danh sách Đơn chưa quy được. Khi cần, CSKH đề xuất ghi nhận đơn thủ công. Kế toán duyệt đề xuất đó, rồi hệ thống tạo Đơn ghi nhận và Bút toán.

**Hệ quả (kiểm thử được):**
- Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate.
- Chỉ ghép được một đơn cho Thành viên khi có Lượt chuyển đổi của chính Thành viên đó, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước Thời điểm đặt đơn, và giá trị đơn khớp.
- Đơn đã ghép tay mà sau đó được đồng bộ về với Sub_id khác thì bị gắn cờ xung đột cho Kế toán, không tạo Bút toán thứ hai.
- Đơn ghép muộn dùng Chính sách theo Thời điểm đặt đơn, và nhận Trạng thái đơn hiện tại của đơn.
- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được, mặc định 3 ngày làm việc `[ASSUMPTION]`. Khiếu nại sắp quá hạn được báo cho CSKH.

### 5.16 Khung Lĩnh vực động: Lĩnh vực, Nhà bán, Chương trình & Bộ kết nối

**Mô tả:**
- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình (NFR-11). TMĐT và ba Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.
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
- **Lược đồ thuộc tính Sản phẩm:** danh sách thuộc tính và kiểu dữ liệu. Mỗi thuộc tính ghi rõ có dùng để lọc, so sánh, ghép Nhóm sản phẩm tương đương hay hiện trên thẻ Sản phẩm không.
- **Tham số tìm kiếm và giá** (FR-83): tham số nào bắt buộc để có giá, ví dụ ngày, số khách, gói thuê bao; giá trị mặc định.
- **Hành động chuyển đổi** dùng trong Lĩnh vực: đơn hàng, đặt chỗ, đăng ký khóa học, thuê bao, lead, cài app…
- **Mẫu vòng đời đơn:** mốc ngày nào có nghĩa, Thời gian duyệt dự kiến tính từ mốc nào, mốc nào dùng để chọn Chính sách (mặc định ngày đặt), có cho điều chỉnh sau khi duyệt không. Chương trình ghi đè được (FR-85).
- **Hồ sơ pháp lý:** mức rủi ro, căn cứ, giấy tờ Nhà bán phải có trước khi quảng cáo, cảnh báo bắt buộc cho Thành viên, nhãn hoặc thông tin bắt buộc trên quảng cáo và trên Bài đăng, danh sách tên cấm theo Kênh MXH (FR-51), và quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép* (FR-64). Mỗi trường khai được ở cấp Ngành hàng và ghi đè cấp Lĩnh vực.
- **Mẫu hiển thị:** thuộc tính nào lên thẻ Sản phẩm, Cửa hàng hoàn tiền, trang Deal; câu mô tả điều kiện hoàn tiền mặc định.
- **Chính sách hoàn tiền mặc định** của Lĩnh vực: tham chiếu tới một phiên bản Chính sách hoàn tiền đã được phê duyệt (FR-31, FR-36). Hồ sơ Lĩnh vực không chứa Tỉ lệ chia riêng.

Tập kiểu dữ liệu thuộc tính là tập đóng: văn bản, số nguyên, số thập phân, tiền (kèm tiền tệ), ngày, khoảng ngày, đúng/sai, danh sách chọn một, danh sách chọn nhiều, URL, ảnh, video `[ASSUMPTION]`.

Tập loại tham số tìm kiếm và giá là tập đóng: ngày, khoảng ngày, số nguyên có giới hạn (ví dụ số khách, số phòng), danh sách chọn, điểm đến hoặc vị trí, văn bản tự do `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Mọi bề mặt người dùng (danh sách Lĩnh vực, ô tìm kiếm, bộ lọc, thẻ Sản phẩm, Cửa hàng hoàn tiền, Deal, Lịch sử giá) dựng từ Hồ sơ Lĩnh vực. Thêm một Lĩnh vực không cần phát hành phiên bản web mới.
- Hồ sơ Lĩnh vực có phiên bản. Bỏ một thuộc tính khỏi lược đồ thì thuộc tính đó bị ẩn, dữ liệu Sản phẩm đã có không bị xóa.
- Đơn ghi nhận đang chờ giữ phiên bản Hồ sơ Lĩnh vực có hiệu lực lúc tạo đơn. Đổi Mẫu vòng đời đơn chỉ áp cho đơn mới.
- Lĩnh vực cần kiểu dữ liệu hoặc loại tham số ngoài hai tập trên thì phải phát hành phiên bản mới.
- *Cho phép kèm kiểm tra* nghĩa là Ngành hàng hiện trên mọi bề mặt, kể cả Social Publisher. Hồ sơ pháp lý ghi giấy tờ cần có và cảnh báo; Bài đăng thuộc Ngành hàng này nhận cảnh báo ở FR-51, và người duyệt thấy danh sách giấy tờ cần kiểm.
- Lĩnh vực có Hồ sơ pháp lý ở mức *Chặn* hoặc *Chặn cho tới khi rà soát* không bật được Nhà bán nào.
- Thay đổi Hồ sơ pháp lý và Mẫu vòng đời đơn được ghi vào Nhật ký kiểm toán.

#### FR-80: Quản lý Nhà bán

Super Admin và Admin vận hành thêm và sửa Nhà bán trong CMS. Trạng thái của Nhà bán chỉ đổi qua vòng đời ở FR-88. Mỗi Nhà bán có:
- tên, logo, cờ "được phép dùng logo", các Lĩnh vực và Ngành hàng, bảng ánh xạ danh mục riêng của Nhà bán sang Ngành hàng;
- mẫu link để nhận diện Link gốc (tên miền, link rút gọn);
- điều kiện hoàn tiền hiển thị cho Thành viên, ví dụ "chỉ tính đơn thanh toán online", "duyệt sau ngày trả phòng";
- giấy tờ pháp lý của Nhà bán (giấy đăng ký kinh doanh, giấy chứng nhận cho sản phẩm đặc biệt) kèm ngày kiểm (§7);
- một hoặc nhiều Chương trình (FR-85), kèm thứ tự ưu tiên giữa các Chương trình.

**Hệ quả (kiểm thử được):**
- Thêm một Nhà bán dùng Bộ kết nối đã có (ví dụ một chiến dịch mới trên AccessTrade) chỉ cần cấu hình, không cần phát hành phiên bản mới.
- Nhà bán chỉ hiện với người dùng khi đã qua quy trình mở (FR-88), có ít nhất một Chương trình đang mở và đã đạt bộ kiểm thử attribution (FR-9).
- Không có loại Nhà bán "chỉ tham khảo giá". Nhà bán chưa có Chương trình nào (ví dụ Tiki, §13 Q5) không hiện ở bất kỳ bề mặt nào, kể cả so sánh giá và Deal.
- Cờ "được phép dùng logo" tắt thì mọi bề mặt chỉ dùng tên chữ, hoặc logo do Nhà bán cấp. Lazada mặc định tắt theo khoản 59 [16] `[ASSUMPTION]`.
- Nhà bán chuyển sang Tạm dừng hoặc Đã đóng thì bị ẩn khỏi mọi bề mặt hiển thị và ngừng sinh Link hoàn tiền mới. Việc đồng bộ chuyển đổi cho các Lượt chuyển đổi đã có vẫn tiếp tục. Các hệ quả khác ở FR-92.

#### FR-85: Chương trình và Quyền hoàn tiền

Mỗi Chương trình gắn một Nhà bán với một kênh affiliate và trỏ tới một Bộ kết nối. Mỗi Chương trình có:
- **Quyền hoàn tiền:** *Cho phép* (mặc định khi Chương trình được tạo) hoặc *Cấm*. Bằng chứng là tùy chọn: đoạn điều khoản, cờ "promotion method" hoặc "traffic type" của mạng, email xác nhận, kèm ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền làm cashback đặt theo từng offer, không theo cả mạng [D-6][D-9]; Admin vận hành đặt *Cấm* khi điều khoản của Chương trình hoặc offer cấm rõ. Quyền hoàn tiền có lịch sử với thời điểm hiệu lực.
- **Lịch sử yêu cầu xác nhận:** mỗi lần hỏi kênh affiliate về Quyền hoàn tiền hay điều khoản: gửi ngày nào, cho ai, đang chờ hay đã trả lời.
- **Quyền truy cập API của tài khoản publisher:** đã được cấp chưa, phạm vi, kèm bằng chứng (§9.3).
- **Giới hạn điều khoản khác:** brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt phải là người trả tiền, cấm lưu hoặc sao chép nội dung và giá, cấm cào, ràng buộc xếp hạng hoặc vị trí hiển thị trong so sánh giá (kèm tham số), cấm kênh affiliate cấp 2, cấm lạm dụng cashback, cấm sao chép logo và nhận diện thương hiệu… Mỗi giới hạn có thể gắn cảnh báo hiển thị cho Thành viên. Ví dụ Lazada: khoản 43(6), 43(11), 50, 50A, 56, 59 [16].
- **Mô hình hoa hồng** (FR-87); Trần hoa hồng, kèm cấp áp dụng (dòng đơn hoặc đơn), quy tắc phân bổ trần giữa các dòng, hạng đối tác và ngày hiệu lực; tiền tệ mà kênh trả; nguồn Tỉ giá quy đổi.
- cookie và quy tắc attribution;
- cấu hình bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5), mặc định bật;
- mẫu link, nếu kênh cho dựng Link hoàn tiền theo mẫu (FR-8);
- **Mẫu vòng đời đơn (ghi đè):** mốc tính Thời gian duyệt dự kiến, số ngày tạm giữ, Thời gian duyệt dự kiến theo loại giao dịch, có cho điều chỉnh sau khi duyệt không. Không khai thì lấy từ Lĩnh vực của Ngành hàng của đơn;
- **Hành động chuyển đổi được trả:** tập con của các Hành động chuyển đổi của Lĩnh vực, mỗi hành động kèm tên sự kiện phía kênh affiliate hoặc MMP;
- múi giờ của dữ liệu kênh, dùng để quy Thời điểm đặt đơn về Asia/Ho_Chi_Minh;
- Thời gian duyệt dự kiến; ngưỡng, phí và chu kỳ thanh toán của kênh (mẫu M12); thời hạn thu hồi tối đa;
- tham số Sub_id; bảng ánh xạ trạng thái của kênh sang Trạng thái đơn và mốc ngày (FR-22); cơ chế xác thực postback (FR-86);
- Năng lực (FR-81).

**Hệ quả (kiểm thử được):**
- Chương trình mới tạo có Quyền hoàn tiền *Cho phép*. Đăng ký được làm affiliate của Chương trình là đủ để bật hoàn tiền: không cần văn bản cho phép cashback, không cần bằng chứng và không cần Owner duyệt (quyết định của anh ngày 2026-11-18). Rủi ro bị thu hồi Hoa hồng ghi ở R-1.
- Chương trình có Quyền hoàn tiền *Cấm* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền.
- Chương trình có Quyền hoàn tiền *Cấm* chỉ mở được ở dạng không hoàn tiền khi có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, nội dung, so sánh giá) được kênh cho phép. Khi đó Nhà bán hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền" `[ASSUMPTION]`.
- Đơn được xét theo Quyền hoàn tiền có hiệu lực tại Thời điểm đặt đơn.
- Admin vận hành hoặc Owner đổi Quyền hoàn tiền sang *Cấm* hoặc trở lại *Cho phép*. Bằng chứng là tùy chọn. Trở lại *Cho phép* không cần Owner duyệt. Mọi lần đổi, theo chiều nào, đều được ghi vào Nhật ký kiểm toán.
- Chuyển Quyền hoàn tiền sang *Cấm* có hiệu lực ngay. Owner nhận thông báo, và trong 7 ngày `[ASSUMPTION]` chọn một trong hai cách cho Bút toán của đơn có Thời điểm đặt đơn trước thời điểm hiệu lực: giữ, hoặc hủy nếu điều khoản kênh yêu cầu. Hủy thì hệ thống sinh Bút toán đảo kèm lý do và thông báo cho Thành viên. Các hệ quả khác ở FR-92.
- Yêu cầu xác nhận quá 14 ngày chưa có trả lời thì người gửi nhận nhắc việc `[ASSUMPTION]`.
- Bằng chứng đã đính kèm mà cũ hơn 180 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.
- Khi một Nhà bán có nhiều Chương trình đang bật, hệ thống chọn Chương trình theo thứ tự ưu tiên của Nhà bán `[ASSUMPTION: phương án khác là chọn Chương trình cho Hoàn tiền dự kiến cao nhất]`. Mỗi Lượt chuyển đổi đi qua đúng một Chương trình và lưu Chương trình đó.
- Tắt hoàn tiền của một Chương trình không ảnh hưởng tới Chương trình khác của cùng Nhà bán.
- Các trường Trần hoa hồng, nguồn tỉ giá, thời hạn thu hồi và bảng ánh xạ trạng thái là thay đổi cấu hình tài chính (§4.2). Quyền hoàn tiền không phải thay đổi cấu hình tài chính; quyền đổi nó ghi ở ma trận §4.2.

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
- Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo: chữ ký, token bí mật, hoặc danh sách IP cho phép (addendum §J). Postback không xác thực bị từ chối và ghi log.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.
- Mỗi file đối soát tải lên ở trạng thái Chờ duyệt. Người duyệt là một Tài khoản quản trị khác người tải lên. Đơn ghi nhận tạo từ file mang nhãn nguồn, và nhãn này hiện khi xác minh chi trả (FR-29).

#### FR-87: Thư viện mẫu hoa hồng

Quản lý chính sách hoặc Kế toán đề xuất quy tắc hoa hồng cho Chương trình bằng cách chọn mẫu và điền tham số; Owner duyệt, vì đây là thay đổi cấu hình tài chính (§4.2). Thư viện có tối thiểu các mẫu M1–M13 của research domain [D-18][D-31][D-32][D-38][D-39]. Tham số bắt buộc của các mẫu tính tiền:

| Mẫu | Mô tả | Tham số bắt buộc |
|---|---|---|
| M1 | % cố định | tỉ lệ; cơ sở tính (Giá trị thuần, đã trừ thuế hay phí chưa); tiền tệ |
| M2 | % theo Ngành hàng hoặc Sản phẩm | bảng tỉ lệ theo Ngành hàng hoặc mã Sản phẩm; danh sách loại trừ |
| M3 | % theo loại publisher | tỉ lệ theo loại (coupon, nội dung, cashback); loại mà nền tảng được xếp |
| M4 | Bậc theo sản lượng | các ngưỡng; kỳ tính bậc; có áp ngược cho cả kỳ không |
| M5 | Chỉ kỳ thuê bao đầu | cờ thuê bao; kỳ được tính |
| M6 | Chỉ khách mới | cờ khách mới; bên xác định (kênh affiliate hoặc Nhà bán) |
| M7 | Số tiền cố định mỗi hành động | số tiền; Hành động chuyển đổi |
| M8 | Kết hợp nhiều quy tắc | danh sách quy tắc con; cách kết hợp |
| M9 | Cài app hoặc sự kiện trong app | tên sự kiện; MMP; chính sách cài lại |
| M10 | Tạm giữ rồi duyệt | số ngày tạm giữ; cửa sổ hoàn tiền; có cho đảo ngược sau duyệt không |
| M11 | Duyệt sau ngày dùng dịch vụ | mốc ngày dịch vụ; cách xác nhận |

M12 (ngưỡng và chu kỳ thanh toán của kênh) và M13 (giới hạn nguồn traffic) không phải quy tắc tính tiền. Hai mẫu này là trường của Chương trình (FR-85).

Thư viện còn có kiểu quy tắc **loại trừ**: loại hàng (ví dụ hàng Choice/Retail của Lazada), kênh bán (ví dụ đơn livestream), nhóm Shop. Quy tắc loại trừ khớp thì Hoa hồng ước tính bằng 0 [17].

**Hệ quả (kiểm thử được):**
- Hoàn tiền dự kiến (FR-7) dùng quy tắc hoa hồng của Chương trình. Bút toán Hoàn tiền đơn (FR-24) dùng Hoa hồng thực tế do kênh báo; quy tắc chỉ dùng khi kênh không báo số tiền.
- Một Chương trình có nhiều quy tắc. Quy tắc cụ thể hơn thắng, theo thứ tự như FR-31.
- M8 kết hợp theo một trong ba cách khai sẵn: khớp đầu tiên theo thứ tự, lấy mức lớn nhất, hoặc cộng dồn. Không khai cách kết hợp thì không lưu được quy tắc.
- M9 chưa hỗ trợ ở bản đầu khi cần MMP; chỉ dùng được khi kênh affiliate tự báo sự kiện (§4.3).
- M4 và M6 không biết được mức áp dụng lúc ước tính, nên Hoàn tiền dự kiến dùng mức thấp nhất (FR-7).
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
- giá thời gian thực;
- tìm kiếm và so sánh giá;
- Deal;
- Lịch sử giá và Cảnh báo giá;
- Voucher;
- Sản phẩm xu hướng và media cho Bài đăng;
- mở app;
- deeplink tới trang cụ thể;
- postback.

Mọi tính năng ở §5.2–§5.5 và §5.10–§5.11 áp dụng cho mọi Lĩnh vực. Một tính năng hiện cho một Nhà bán khi Nhà bán đó có năng lực tương ứng.

**Hệ quả (kiểm thử được):**
- Admin vận hành tắt bớt được từng năng lực.
- Nhà bán thiếu một năng lực thì tính năng đó không hiện cho Nhà bán, thay vì hiện rỗng hoặc báo lỗi. Ví dụ: Nhà bán không có thông tin Sản phẩm thì Link gốc dẫn tới Cửa hàng hoàn tiền (FR-82).
- Mọi Nhà bán đang bật có Quyền hoàn tiền *Cho phép* đều có tối thiểu Cửa hàng hoàn tiền và Link hoàn tiền.
- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).
- Lịch sử giá, Cảnh báo giá và chỉ mục tự lưu (FR-16) chỉ bật khi điều khoản của Chương trình không cấm lưu nội dung và giá (FR-85).
- Chương trình không có năng lực deeplink tới trang cụ thể chỉ dẫn được về trang chủ Nhà bán (FR-5, FR-82).

#### FR-88: Quy trình mở Lĩnh vực, Nhà bán và Chương trình

Lĩnh vực, Nhà bán và Chương trình có vòng đời: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*; Tạm dừng quay lại được Đang mở. Checklist sẵn sàng theo research domain (Sản phẩm 3) tách theo loại bản ghi; phần in nghiêng cuối mỗi mục ghi loại bản ghi phải đạt mục đó:
1. Pháp lý Lĩnh vực (Hồ sơ pháp lý, giấy tờ Nhà bán). *Lĩnh vực, Nhà bán.*
2. Chương trình và kênh affiliate, gồm quyền truy cập API của tài khoản publisher. *Chương trình.*
3. Quyền hoàn tiền: mặc định *Cho phép*; rà điều khoản và đặt *Cấm* nếu điều khoản cấm rõ (FR-85). *Chương trình.*
4. Giới hạn điều khoản khác. *Chương trình.*
5. Mô hình hoa hồng. *Chương trình.*
6. Vòng đời và thời gian duyệt. *Lĩnh vực, Chương trình.*
7. Năng lực dữ liệu. *Chương trình.*
8. Tracking (Sub_id, postback, MMP). *Chương trình.*
9. Kiểm thử attribution. *Nhà bán, theo từng Chương trình.*
10. Nội dung hiển thị và nhãn. *Lĩnh vực, Nhà bán.*
11. Duyệt mở. *Mọi loại.*

**Hệ quả (kiểm thử được):**
- Một bản ghi chỉ cần đạt các mục áp cho loại của nó. Lĩnh vực và Nhà bán không chuyển sang *Đang mở* khi chưa đạt mục 1; Nhà bán không chuyển sang *Đang mở* khi chưa đạt mục 9.
- Chương trình chưa có quyền truy cập API (mục 2) thì không mở (§9.3 ĐK-1). Mục 3 không đòi văn bản cho phép cashback: đăng ký được làm affiliate của Chương trình là đạt. Chương trình có Quyền hoàn tiền *Cấm* thì hoàn tiền tắt, và Chương trình chỉ mở được ở dạng không hoàn tiền khi đạt điều kiện ở FR-85.
- Ở *Thử nghiệm nội bộ*, chỉ Tài khoản quản trị và các Thành viên được chỉ định thấy Lĩnh vực hoặc Nhà bán đó.
- Chuyển sang *Đang mở*, kể cả từ *Tạm dừng*, cần Owner duyệt. Mọi lần chuyển trạng thái được ghi vào Nhật ký kiểm toán, kèm bằng chứng của checklist.
- CMS có bảng so sánh các Lĩnh vực và Nhà bán ứng viên theo cùng một bộ tiêu chí: T1 rủi ro pháp lý; T2 Quyền hoàn tiền; T3 đã có Bộ kết nối chưa; T4 năng lực dữ liệu; T5 thời gian duyệt, tạm giữ, ngưỡng thanh toán và tiền tệ; T6 đối thủ đã có chưa và mức hoàn hiển thị có hấp dẫn không. Ứng viên không qua T1 không được chấm tiếp. Bảng này hỗ trợ Owner chọn thứ tự mở. Hệ thống không cố định thứ tự đó.

#### FR-92: Hệ quả khi Chương trình hoặc Nhà bán đổi trạng thái

Khi một Chương trình chuyển sang *Tạm dừng* hoặc *Đã đóng*, hoặc Quyền hoàn tiền của nó chuyển sang *Cấm*, hệ thống áp các hệ quả trong bảng dưới. Khi một Nhà bán đổi trạng thái, mọi Chương trình của Nhà bán đó chịu cùng hệ quả.

| Đối tượng | Tạm dừng | Đã đóng | Quyền hoàn tiền sang *Cấm* |
|---|---|---|---|
| Bút toán đang chờ duyệt | Giữ nguyên, tiếp tục đồng bộ | Giữ nguyên, tiếp tục đồng bộ tới hết thời hạn thu hồi | Owner chọn giữ hoặc hủy (FR-85) |
| Lượt chuyển đổi mới | Không sinh | Không sinh | Chỉ sinh link không hoàn tiền nếu đạt điều kiện ở FR-85 |
| Bài đăng đã đăng | Đề xuất gỡ cho Admin vận hành | Đề xuất gỡ cho Admin vận hành | Giữ; link vẫn chạy nếu Chương trình còn mở |
| Cảnh báo giá | Tạm dừng; Thành viên nhận thông báo | Hết hạn; Thành viên nhận thông báo | Tiếp tục, không còn Hoàn tiền dự kiến; Thành viên nhận thông báo |
| Deal, Sản phẩm nổi bật | Ẩn | Ẩn | Hiện kèm nhãn "chưa có hoàn tiền" nếu Chương trình còn mở ở dạng không hoàn tiền; ngược lại ẩn |
| Cửa hàng hoàn tiền | Ẩn | Ẩn | Ẩn |

**Hệ quả (kiểm thử được):**
- Mỗi lần đổi trạng thái được ghi Nhật ký kiểm toán, kèm số đối tượng bị ảnh hưởng ở mỗi dòng của bảng.
- Thành viên có Bút toán đang chờ của Chương trình đó nhận thông báo kèm hệ quả với tiền của mình.
- Điều khoản sử dụng có điều tương ứng (FR-63).

#### FR-91: Công tắc tính năng

Owner hoặc Super Admin bật, tắt từng tính năng trên toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán. Danh sách tối thiểu: Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép Nhóm sản phẩm tương đương, Deal, Lịch sử giá, Kho Voucher, Sản phẩm nổi bật.

**Hệ quả (kiểm thử được):**
- Mọi thay đổi ghi Nhật ký kiểm toán.
- Khi công tắc Yêu cầu chi trả tắt, hệ thống không tạo Yêu cầu chi trả ở thời điểm chốt, và Số dư khả dụng được cộng dồn sang kỳ sau (FR-28). Việc ghi Bút toán không bị ảnh hưởng. Thành viên thấy thông báo "tạm ngưng chi trả".
- Tính năng bị tắt không hiện, thay vì hiện rỗng hoặc báo lỗi (như FR-81).
- Công tắc là cơ chế để một phần chưa đạt Điều kiện ra mắt được ra mắt ở trạng thái tắt (§9.3).
- Giới thiệu bạn bè không có công tắc riêng ở bản đầu (quyết định ngày 2026-11-18, §13 Q21).

#### FR-68: Cấu hình tích hợp

Super Admin quản lý khóa API và thông tin xác thực của mọi Bộ kết nối (ví dụ Shopee Affiliate Open API, AccessTrade, Ecomobi, Involve Asia), các Nguồn dữ liệu, kênh thông báo và nhà cung cấp LLM. Super Admin bật hoặc tắt từng tích hợp.

**Hệ quả (kiểm thử được):**
- Thông tin xác thực được mã hóa khi lưu. Sau khi lưu, không hiển thị lại toàn bộ giá trị.
- Mỗi tích hợp có bảng sức khỏe: lần gọi thành công gần nhất, tỉ lệ lỗi 24 giờ, hạn mức còn lại.
- Khi một tích hợp lỗi liên tục quá ngưỡng (mặc định 5 lần lỗi liên tiếp, hoặc tỉ lệ lỗi trên 20% trong 15 phút `[ASSUMPTION]`), hệ thống gửi cảnh báo tới Super Admin và Admin vận hành.

#### FR-69: Giá trị tham số của quy tắc hoa hồng

Hệ thống lưu giá trị tham số của các quy tắc hoa hồng thuộc Chương trình (FR-87), như tỉ lệ Hoa hồng theo Ngành hàng và Sản phẩm, cùng Trần hoa hồng (FR-85). Dữ liệu lấy tự động từ kênh affiliate khi có. Kế toán đề xuất nhập hoặc sửa tay; đây là thay đổi cấu hình tài chính (§4.2).

**Hệ quả (kiểm thử được):**
- Mỗi giá trị lưu nguồn (API hoặc nhập tay), người cập nhật và thời điểm.
- Các giá trị được nhập tay quá 30 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.

### 5.17 Chống gian lận

**Mô tả:** plan.md chưa có quy tắc chống gian lận nào. Phần này bổ sung các năng lực tối thiểu cho một hệ thống chi tiền thật `[ASSUMPTION: toàn bộ §5.17 do em đề xuất]`.

**Yêu cầu chức năng:**

#### FR-70: Phát hiện tài khoản liên kết

Hệ thống phát hiện và gắn cờ các nhóm Thành viên dùng chung Tài khoản nhận tiền, số điện thoại, hoặc dấu vết thiết bị và mạng.

**Hệ quả (kiểm thử được):**
- Cờ có hai mức:
  - **Chặn chi:** trùng Tài khoản nhận tiền hoặc số điện thoại. Hệ thống không tạo Yêu cầu chi trả cho Thành viên đó cho tới khi Kiểm soát rủi ro xem xét (FR-28).
  - **Chấm điểm rủi ro:** trùng thiết bị, cùng dải IP, tên chủ tài khoản gần giống, cùng địa chỉ giao hàng nếu kênh affiliate báo. Mức này không chặn chi; chỉ cộng điểm rủi ro và bỏ Thưởng giới thiệu giữa các tài khoản liên quan (FR-39).
- Khi hai Thành viên trùng Tài khoản nhận tiền, chỉ tài khoản khai sau bị chặn chi. Tài khoản khai trước giữ quyền chi trong lúc Kiểm soát rủi ro xem xét.
- Kiểm soát rủi ro xử lý cờ chặn chi trong 3 ngày làm việc `[ASSUMPTION]`. Cờ quá hạn được báo cho Owner.
- Thành viên bị gắn cờ sai gửi được Khiếu nại loại "bị gắn cờ sai" (FR-66).
- Quan hệ giới thiệu giữa các tài khoản liên kết không sinh Thưởng giới thiệu (FR-39).
- Đăng ký mới, hoặc khai Tài khoản nhận tiền, trùng danh sách chặn dạng băm (FR-72) thì bị gắn cờ chặn chi.

#### FR-71: Quy tắc bất thường

Kiểm soát rủi ro cấu hình các quy tắc phát hiện bất thường. Bộ quy tắc khởi tạo, với ngưỡng mặc định `[ASSUMPTION]`:
- hơn 10 Đơn ghi nhận trong một ngày của một Thành viên;
- tỉ lệ hủy trên 50%, với từ 10 đơn trong 30 ngày;
- từ 3 đơn cùng một Sản phẩm, mỗi đơn từ 5.000.000đ, trong 7 ngày (dấu hiệu mua để bán lại);
- Thưởng giới thiệu trong tháng gấp 3 lần trung bình của 3 tháng trước;
- Hoa hồng thực tế của một đơn vượt ngưỡng cấu hình của Chương trình (mặc định 500.000đ), hoặc vượt Trần hoa hồng đã khai;
- từ 3 Người được giới thiệu của cùng một Người giới thiệu có cùng dấu vết thiết bị hoặc mạng.

**Hệ quả (kiểm thử được):**
- Mỗi lần quy tắc kích hoạt tạo một cảnh báo trong hàng đợi của Kiểm soát rủi ro, kèm bằng chứng.
- Cảnh báo không tự khóa tài khoản, trừ các quy tắc được đánh dấu "tự khóa".
- Quy tắc về Hoa hồng vượt ngưỡng gắn cờ đơn cho Kiểm soát rủi ro trước khi Bút toán của đơn khả dụng.

#### FR-72: Khóa Thành viên

Kiểm soát rủi ro, Admin vận hành hoặc Chủ hệ thống tạm khóa một Thành viên, kèm lý do. Khóa vĩnh viễn do Kiểm soát rủi ro hoặc Admin vận hành đề xuất, và Owner duyệt.

**Hệ quả (kiểm thử được):**
- Thành viên bị khóa không tạo được Link hoàn tiền mới, và hệ thống không tạo Yêu cầu chi trả cho Thành viên đó (FR-28). Thành viên vẫn xem được Sổ hoàn tiền và gửi được Khiếu nại.
- Khi Thành viên bị khóa, mọi Yêu cầu chi trả chưa Đã chuyển của Thành viên đó chuyển sang Cần xác minh lại (FR-29).
- Khóa vĩnh viễn kèm quyết định xử lý Số dư: giữ để chi, hoặc hủy theo điều khoản. Lựa chọn "hủy" chỉ có khi Điều khoản sử dụng đã có điều tương ứng (§13 Q15).
- Tài khoản nhận tiền và số điện thoại của Thành viên bị khóa vĩnh viễn vào danh sách chặn ở dạng băm (FR-70).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (§4.2).

### 5.18 Báo cáo & Nhật ký kiểm toán

**Yêu cầu chức năng:**

#### FR-73: Dashboard vận hành

Các vai trò có Quyền xem dashboard với các chỉ số sau, lọc theo Nhà bán, Chương trình, Ngành hàng, kênh truy cập và khoảng thời gian:
- Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo trạng thái;
- tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại;
- **Phải trả Thành viên:** tổng phần dương của Số dư chờ duyệt, Số dư khả dụng và số đang khóa chi của mọi Thành viên;
- **Phải thu Thành viên:** tổng các Số dư khả dụng âm, hiện riêng;
- **Phải thu kênh:** tổng Hoa hồng Đã duyệt mà Chủ hệ thống chưa nhận tiền, theo Chương trình;
- số tiền đã chi;
- Khiếu nại đang mở;
- sức khỏe tích hợp.

**Hệ quả (kiểm thử được):**
- Dashboard tự cập nhật ít nhất mỗi giờ.
- Người xem báo cáo không thấy dữ liệu cá nhân trên dashboard.

#### FR-74: Báo cáo tài chính và thuế

Kế toán xuất được:
- báo cáo chi trả theo Thành viên, theo Kỳ chi trả và theo năm (tên chủ tài khoản, số tiền, ngày chi);
- báo cáo Hoa hồng theo Chương trình, kèm chênh lệch giữa Hoa hồng ước tính và Hoa hồng thực tế (FR-24);
- báo cáo Bút toán Điều chỉnh và Xóa nợ;
- báo cáo luân chuyển Phải trả Thành viên theo kỳ: đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ;
- tuổi nợ của các Số dư khả dụng âm;
- Phải thu kênh theo Kỳ đối soát (FR-23);
- giá trị Đơn chưa quy được;
- tổn thất: chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả.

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
- xuất file có dữ liệu cá nhân;
- tải lên và duyệt file đối soát; ghi nhận tiền kênh đã trả cho Kỳ đối soát;
- đổi Quyền hoàn tiền;
- đổi Tỉ giá quy đổi, bảng ánh xạ trạng thái, quy tắc hoa hồng và các thay đổi cấu hình tài chính khác;
- chạy lại đồng bộ đơn;
- duyệt Xóa nợ; ghi Sự cố chi trả, Chuyển thất bại, Bị hoàn trả; xử lý đối chiếu chi trả (FR-90);
- bật hoặc tắt Công tắc tính năng và chế độ đội nhỏ; Dừng khẩn cấp hoặc Hủy lịch một phiên bản Chính sách.

**Hệ quả (kiểm thử được):**
- Mỗi bản ghi gồm người thực hiện, Vai trò, thời điểm, đối tượng, giá trị trước và sau (dữ liệu nhạy cảm được che), và địa chỉ IP.
- Không vai trò nào sửa hay xóa được Nhật ký kiểm toán.
- Nhật ký được lưu ít nhất 5 năm `[ASSUMPTION]`.

## 6. Yêu cầu phi chức năng xuyên suốt

- **NFR-1 Hiệu năng:**
  - Chuyển đổi link (FR-5 đến FR-8): p95 ≤ 3 giây từ lúc dán link tới lúc thẻ tóm tắt hiển thị đủ `[ASSUMPTION]`. Link rút gọn phải dùng trình duyệt headless để giải mã thì có thể cần ngoại lệ cho ngưỡng này (§13 Q27).
  - Tìm kiếm đa Nhà bán: kết quả đầu tiên p95 ≤ 2 giây; toàn bộ trong ≤ 6 giây hoặc báo quá thời gian cho từng Nhà bán `[ASSUMPTION]`.
  - Trang Deal: tải lần đầu ≤ 2,5 giây trên mạng 4G (tải xuống 10 Mbps, độ trễ 50 ms) `[ASSUMPTION]`.
  - Chuyển giữa các tab chính của web cho Thành viên dưới 300 ms, không tải lại trang `[ASSUMPTION]`.
  - Khi một kênh affiliate hết hạn mức gọi API, lời gọi của người dùng thất bại nhanh trong các ngưỡng trên và hiện "đang bận", không xếp hàng chờ (NFR-10).
- **NFR-2 Độ tươi dữ liệu:**
  - Giá deal đang hiển thị được kiểm tra lại theo chu kỳ đặt theo Năng lực của Nguồn dữ liệu, mặc định mỗi 15 phút khi hạn mức của nguồn cho phép `[ASSUMPTION]`. Nguồn không đủ hạn mức thì thẻ Deal ghi rõ thời điểm cập nhật (FR-14).
  - Đơn được đồng bộ ít nhất mỗi 2 giờ cho mỗi Chương trình, trong giới hạn tần suất của kênh `[ASSUMPTION]`. Với Chương trình chưa xác nhận postback, đồng bộ định kỳ là đường chính (FR-20).
  - Mọi giá hiển thị đều kèm thời điểm cập nhật.
- **NFR-3 Sẵn sàng:**
  - Web cho Thành viên đạt 99,5% mỗi tháng `[ASSUMPTION]`.
  - Một Nhà bán hoặc một Nguồn dữ liệu lỗi không làm hỏng chức năng của các Nhà bán khác.
- **NFR-4 Chính xác tiền:**
  - Mọi số tiền tính bằng số nguyên đồng.
  - Mọi phép tính tiền cho Thành viên làm tròn xuống tới đồng ở bước cuối của từng Bút toán. Quy đổi ngoại tệ giữ độ chính xác đầy đủ tới bước cuối. Thuế khấu trừ làm tròn theo quy định thuế. Phần dư do làm tròn thuộc Chủ hệ thống.
  - Mọi thay đổi Sổ hoàn tiền là Bút toán thêm vào; không sửa hay xóa Bút toán cũ. Hủy, tính lại và thu hồi dùng Bút toán đảo (FR-24).
  - Xử lý lặp cùng một sự kiện đồng bộ, cùng một postback, cùng một file hay cùng một thao tác CMS không làm đổi số dư.
  - **Sổ cái Chủ hệ thống:** mỗi Bút toán của Thành viên có bút toán đối ứng trong sổ cái, với tối thiểu các tài khoản: Phải thu kênh (theo Chương trình), Phải trả Thành viên (chờ duyệt, khả dụng, đang khóa chi), Phải thu Thành viên (số dư âm), Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất.
  - Mỗi ngày có tác vụ đối chiếu, gồm:
    - trong Sổ cái Chủ hệ thống, tổng nợ bằng tổng có;
    - tổng phần đã chia của các Đơn ghi nhận khớp tổng Bút toán Hoàn tiền đơn;
    - tổng Bút toán theo từng Thành viên khớp số dư lưu sẵn (nếu có), và khớp tài khoản Phải trả Thành viên của sổ cái;
    - Bút toán Chi trả khớp sao kê đã nhập (FR-90);
    - Phải thu kênh khớp các Kỳ đối soát (FR-23).
- **NFR-5 Bảo mật:**
  - Tài khoản nhận tiền, số điện thoại và thông tin xác thực tích hợp được mã hóa khi lưu.
  - Mọi kết nối dùng HTTPS.
  - Tài khoản quản trị bắt buộc xác thực hai lớp.
  - Mặc định hiển thị dữ liệu nhạy cảm ở dạng che. Chỉ vai trò có Quyền mới xem được bản đầy đủ, và mỗi lần xem được ghi Nhật ký kiểm toán.
  - Mọi postback được xác thực, và mọi file đối soát tải lên phải được một Tài khoản quản trị khác duyệt (FR-86).
- **NFR-6 Quan sát hệ thống:**
  - Mọi lần gọi hệ thống bên ngoài được ghi log, có mã tương quan.
  - Có cảnh báo khi tích hợp lỗi, khi đồng bộ đơn trễ quá 2 chu kỳ, hoặc khi đối chiếu số dư lệch.
- **NFR-7 Quy mô:**
  - Thiết kế cho 100.000 Thành viên và 50.000 Đơn ghi nhận mỗi tháng trong năm đầu mà không phải thiết kế lại `[ASSUMPTION]`.
  - Tải mục tiêu: 50 yêu cầu mỗi giây trung bình, 300 yêu cầu mỗi giây lúc đỉnh flash sale, 5.000 người dùng đồng thời `[ASSUMPTION]`.
- **NFR-8 Khả dụng trên thiết bị:**
  - Web cho Thành viên ưu tiên giao diện di động, cài được dạng PWA, có chế độ sáng và tối.
  - Đáp ứng WCAG 2.1 mức AA cho các luồng chính: chuyển đổi link, Sổ hoàn tiền (gồm lịch sử hoàn tiền theo từng đơn và Yêu cầu chi trả).
- **NFR-9 Ngôn ngữ và thời gian:**
  - Giao diện tiếng Việt.
  - Tiền hiển thị theo định dạng VND.
  - Múi giờ Asia/Ho_Chi_Minh cho mọi mốc thời gian và Kỳ hiệu lực.
  - Giao diện và nội dung truyền thông không gọi Sổ hoàn tiền là ví, và không dùng các từ "ví", "nạp", "số dư ví". Dùng "chi trả" và "Yêu cầu chi trả" thay cho "rút tiền"; Thành viên không có thao tác rút tiền (FR-28, §7).
- **NFR-10 Tuân thủ giới hạn bên ngoài:**
  - Hệ thống không bao giờ vượt hạn mức gọi API hay hạn mức đăng bài của hệ thống bên ngoài.
  - Lời gọi tới mỗi kênh affiliate được chia ba loại, mỗi loại có hạn mức riêng: lời gọi của người dùng, lời gọi đồng bộ đơn, lời gọi nền. Thứ tự ưu tiên: sinh link > đồng bộ đơn > làm mới giá > tìm kiếm nền.
  - Chỉ lời gọi nền và lời gọi đồng bộ được xếp hàng khi chạm hạn mức. Lời gọi của người dùng khi hết hạn mức thất bại nhanh trong ngưỡng NFR-1 và hiện "đang bận".
  - Ví dụ: AccessTrade giới hạn 10 request mỗi phút cho mọi loại lời gọi (§4.3). Với kênh cho dựng link theo mẫu, việc sinh link không tốn hạn mức (FR-8).
- **NFR-11 Mở rộng theo Lĩnh vực:**
  - Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình. Tên của chúng chỉ xuất hiện trong Bộ kết nối và trong dữ liệu khởi tạo.
  - Thêm Lĩnh vực, Nhà bán hoặc Chương trình mới chỉ cần cấu hình, khi Nhà bán đi qua Bộ kết nối đã có hoặc Bộ kết nối chung. Trường hợp cần code đúng như bảng ranh giới ở §5.16.
  - Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) không phải sửa khi thêm Lĩnh vực, Nhà bán, Chương trình hoặc Bộ kết nối.
  - Hệ thống chạy ổn với ít nhất 200 Nhà bán đang bật `[ASSUMPTION]`.
- **NFR-12 Nguồn dữ liệu tuân thủ điều khoản:**
  - Mỗi Nguồn dữ liệu khai loại (API chính thức / feed / không chính thức) và trạng thái điều khoản, kèm bằng chứng.
  - Không cào dữ liệu và không dùng endpoint không chính thức với Nhà bán có điều khoản cấm, ví dụ Shopee và Lazada.
  - Nguồn không chính thức chỉ bật khi Owner duyệt, mang nhãn best-effort, và tắt được ngay bằng Công tắc tính năng (FR-91).
  - Dữ liệu chỉ được lưu lại (chỉ mục tự lưu, Lịch sử giá) khi điều khoản của Chương trình không cấm lưu (FR-85).
- **NFR-13 Toàn vẹn tài chính:**
  - RPO ≤ 15 phút và RTO ≤ 4 giờ cho Sổ hoàn tiền, Sổ cái Chủ hệ thống và Nhật ký kiểm toán `[ASSUMPTION]`.
  - Có sao lưu ở vùng địa lý khác, và diễn tập khôi phục ít nhất một lần trước ra mắt.
  - Mọi thao tác thay đổi số dư là giao dịch nguyên tử, có khóa idempotent.
  - Lệch đối chiếu (NFR-4) được báo trong vòng 1 giờ sau tác vụ đối chiếu.
  - Thời hạn lưu Bút toán, Yêu cầu chi trả và chứng từ chi theo kết luận của §13 Q2.
- **NFR-14 Xử lý sự cố dữ liệu cá nhân:**
  - Có quy trình phát hiện, đánh giá và xử lý sự cố lộ dữ liệu cá nhân, có người chịu trách nhiệm.
  - Sự cố được thông báo cho cơ quan chức năng trong 72 giờ kể từ khi phát hiện, và cho Thành viên bị ảnh hưởng khi luật yêu cầu (§7).
  - Truy cập bất thường vào dữ liệu nhạy cảm (ví dụ xuất Tài khoản nhận tiền hàng loạt) tạo cảnh báo cho Owner.
- **NFR-15 Làm việc đồng thời trong CMS:**
  - Hàng đợi Yêu cầu chi trả, Khiếu nại và Bài đăng có thao tác nhận việc. Mục đang được một Tài khoản quản trị nhận thì người khác thấy và không nhận trùng.
  - Hai người sửa cùng một bản ghi thì người lưu sau được báo xung đột và không ghi đè.

## 7. Tuân thủ & ràng buộc pháp lý

Nền tảng chi tiền thật cho người dùng công khai, nên các ràng buộc sau là yêu cầu chứ không phải khuyến nghị. Căn cứ chi tiết nằm ở research D4, D6. Mục này không phải tư vấn pháp lý.

- **Không phải ví điện tử.** Theo quyết định của anh, nền tảng chỉ có Sổ hoàn tiền: không nạp tiền, không chuyển tiền giữa Thành viên, không thanh toán. Chủ hệ thống chi tiền bằng chuyển khoản ngân hàng. Thiết kế này giảm rủi ro bị coi là ví điện tử theo NĐ 52/2024 [37]. Giao diện và truyền thông không gọi Sổ hoàn tiền là ví (NFR-9). `[NOTE FOR PM: research vẫn khuyên hỏi luật sư về việc giữ "số dư phải trả" cho người dùng trước khi chi tiền thật; xem §13 Q2.]`
- **Dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025, hiệu lực 2026-01-01).** Số tài khoản ngân hàng có phải dữ liệu nhạy cảm hay không đang có nguồn mâu thuẫn: danh mục trong văn bản không nêu tên "số tài khoản" [93], nhưng nguồn thứ cấp gộp nó vào "thông tin tài khoản" [40][96]. PRD xử lý theo hướng thận trọng, coi đây là dữ liệu nhạy cảm. Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ [40]. Yêu cầu kéo theo:
  - có văn bản đồng ý xử lý dữ liệu (FR-1);
  - mã hóa và che dữ liệu (NFR-5);
  - ghi nhật ký mỗi lần xem dữ liệu (FR-75);
  - Thành viên tải được và yêu cầu xóa được dữ liệu của mình (FR-4);
  - đồng ý tách theo từng mục đích, không đánh dấu sẵn (FR-1) [94];
  - thông báo vi phạm dữ liệu trong 72 giờ [94] (NFR-14);
  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`;
  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A);
  - các bên xử lý dữ liệu ở nước ngoài nhận dữ liệu gắn với Thành viên gồm: nhà cung cấp email, Telegram, dịch vụ Web Push của trình duyệt, nhà cung cấp LLM (chỉ nội dung Bài đăng, không có dữ liệu cá nhân Thành viên, FR-50), và nhà cung cấp cloud nếu đặt ở nước ngoài. Mỗi bên được liệt kê trong Chính sách xử lý dữ liệu cá nhân;
  - thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1).
- **Luật TMĐT 122/2025 (hiệu lực 01/07/2026) và NĐ 248/2026.**
  - Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh (FR-63).
  - Có quy trình gỡ link và nội dung vi phạm khi có yêu cầu (FR-65).
  - Không quảng bá kinh doanh đa cấp không phép.
  - Việc nền tảng có phải đăng ký và có pháp nhân hay không còn chưa rõ (§13 Q3) [34][35].
  - **Điều 25 (định danh điện tử).** Bên tạo link hoặc mã giới thiệu cho người tiếp thị liên kết phải xác thực điện tử danh tính người đó trước khi cấp link [89][33]. Cục TMĐT coi đây là điều kiện bắt buộc [91]. Nếu Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu cho người khác (FR-8, FR-38, FR-53), nền tảng có thể bị coi là bên cung cấp dịch vụ và phải eKYC Thành viên. Đây là suy luận, chưa nguồn nào bàn tới. Anh đã quyết định chưa làm eKYC (2026-11-18): Thành viên đăng ký bằng số điện thoại hoặc email như bình thường (FR-1). Anh cũng quyết định để ngỏ các biện pháp bù (eKYC, công tắc tắt Giới thiệu, phát hiện chia sẻ link). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm là Chủ hệ thống (R-18, §13 Q21). Biện pháp bù đang có là kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển khoản (FR-29).
- **Đa cấp (NĐ 40/2018, sửa bởi NĐ 18/2023).** Quan hệ giới thiệu chỉ một cấp, không thu phí, không dùng điểm hay token (FR-33) [38][39]. Các quy tắc thưởng theo % của FR-33 vẫn có thể bị lập luận là hai tầng; anh chấp nhận rủi ro này (R-20).
- **Quảng cáo.**
  - Không dùng "nhất" hay "rẻ nhất" khi không có tài liệu chứng minh (FR-18, FR-51) [41]. Giao diện không dùng "kịch sàn" hay "nhất" cho Giá sau hoàn. % giảm trên thẻ Deal tính trên giá của Nhà bán, không gộp tiền hoàn (FR-12).
  - Mọi Bài đăng có Nhãn bắt buộc (FR-52) [71].
  - Social Publisher không có danh sách chặn riêng. Mọi Ngành hàng đang có trên nền tảng đều đăng được, kể cả mỹ phẩm, thực phẩm và các nhóm sản phẩm đặc biệt của NĐ 342/2025. Với Ngành hàng có quy định quảng cáo riêng, AI kiểm tra rủi ro và người duyệt nhận cảnh báo, không chặn (FR-49, FR-51) [72]. Anh chấp nhận rủi ro quảng cáo sản phẩm đặc biệt theo Luật Quảng cáo Điều 20 và NĐ 342/2025 (R-24). Ngành hàng bị chặn toàn nền tảng (FR-64) thì không có trên nền tảng, nên cũng không đăng được.
  - Page affiliate có thể bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a: phải kiểm tra advertiser và giấy tờ sản phẩm, và không giới thiệu sản phẩm chưa dùng hoặc chưa hiểu [D-40]. Giảm thiểu bằng mẫu bài review, xác nhận của người viết và cờ "đã dùng Sản phẩm" (FR-50, FR-51); xem R-23, §13 Q11.
  - Video và ảnh của Shop được dùng lại nguyên bản, và caption có dòng ghi nguồn media (FR-78). Research làm mới (2026-11-18) xác nhận rủi ro:
    - Lazada cấm dùng nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) và chỉ cho dùng tài liệu do Lazada cung cấp, không được chỉnh sửa (khoản 56) [16].
    - Ảnh chụp được bảo hộ bản quyền tự động [88][77].
    - Meta giảm phân phối toàn trang với tài khoản đăng lại nhiều lần nội dung của người khác; TikTok không đưa nội dung không nguyên bản lên For You [69][86].

    Anh giữ quyết định dùng lại (2026-11-18), kể cả với Lazada. Biên tập viên tích chọn có dùng media của Shop cho từng Bài đăng hay tự dựng review. Cờ cảnh báo với Nhà bán đã biết là cấm chỉ để thông tin. Hệ thống vẫn tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH (FR-78, §13 Q16).
- **AI (Luật 134/2025, NĐ 142/2026).** Nội dung có AI tham gia phải gắn nhãn (FR-52) [74][75].
- **Lĩnh vực có quy định riêng.** Mỗi Lĩnh vực mới phải có Hồ sơ pháp lý trước khi mở (FR-84, FR-88). Danh sách Lĩnh vực và Ngành hàng bị chặn mặc định lấy theo research domain (FR-64). Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung. Điều 20 có hai vế: mọi quảng cáo hoạt động kinh doanh phải có giấy đăng ký kinh doanh của Nhà bán, và sản phẩm đặc biệt phải có giấy chứng nhận (FR-80) [D-40][D-41]. Nguồn [D-40] cần kiểm lại.
- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. NĐ 253/2026 (hiệu lực 2026-07-01) yêu cầu khấu trừ 10% với khoản chi cho cá nhân từ 5 triệu đồng/lần trở lên [44][98]. Chưa có hướng dẫn nào nói tiền hoàn là thu nhập hay là chiết khấu (§13 Q2). Hệ thống làm sẵn năng lực khấu trừ, mặc định tắt (FR-89), và không chia nhỏ lệnh chi để né ngưỡng. Hệ thống phải xuất được dữ liệu phục vụ thuế (FR-74).
- **Điều khoản chương trình affiliate.**
  - Lazada yêu cầu cashback phải được duyệt rõ ràng (khoản 50) [16]. Anh chấp nhận rủi ro này: hoàn tiền bật ngay khi được làm affiliate của Chương trình, không chờ văn bản cho phép (R-1). Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].
  - Lazada còn cấm kênh affiliate cấp 2 (khoản 43(11)), cấm lạm dụng cashback (khoản 50A), và cấm sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59) [16]. Các khoản này nằm trong giới hạn điều khoản của Chương trình Lazada (FR-85).
  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình. Theo quyết định của anh (2026-11-18), Quyền hoàn tiền mặc định *Cho phép*, và Admin vận hành đặt *Cấm* khi điều khoản cấm rõ (FR-85).
  - Hệ thống phải tắt được hoàn tiền cho từng Chương trình mà không ảnh hưởng tới các Chương trình khác. Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 cho Chương trình đó qua Chính sách (FR-31, ví dụ 2).

## 8. Nền tảng

- **Web cho Thành viên:** ưu tiên giao diện di động, cài được dạng PWA ("Thêm vào màn hình chính"), dùng được trên trình duyệt máy tính.
- **CMS:** ứng dụng web riêng, tách khỏi web cho Thành viên, ưu tiên màn hình máy tính.
- **App gốc iOS và Android:** không có trong bản phát hành đầu `[ASSUMPTION: plan chỉ nói mã nguồn "sẵn sàng đóng gói"]`.
- **Khung điều hướng chính của web cho Thành viên** (đầu vào cho `bmad-ux`): các tab Dán link, Deal, So sánh, Voucher và Sổ hoàn tiền; trang chủ có banner (FR-63) và Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`. Định hướng cảm giác và phong cách lấy từ plan nằm ở addendum §A.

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
- Dữ liệu khởi tạo lúc ra mắt: Lĩnh vực TMĐT với ba Sàn TMĐT (Shopee, TikTok Shop, Lazada). Tiki là Nhà bán ứng viên, chỉ được cấu hình khi có Chương trình (§13 Q5). Các Lĩnh vực và Nhà bán khác được mở dần qua quy trình FR-88, không cần phát hành phiên bản mới. Mở cái nào trước là quyết định vận hành (§13 Q19).
- Lĩnh vực ngoài TMĐT: lúc ra mắt, khung Lĩnh vực động chỉ cần được chứng minh bằng một Lĩnh vực giả lập và dữ liệu thử trong kiểm thử, không mở thật (R-16, UJ-8).
- **Điều kiện tiên quyết theo Chương trình:** quyền truy cập API của tài khoản publisher là điều kiện để mở từng Chương trình (FR-88, §9.3 ĐK-1). Hoàn tiền không cần văn bản cho phép cashback; Quyền hoàn tiền mặc định *Cho phép* (FR-85). Khung Lĩnh vực động, luồng lõi và Bộ kết nối chung được xây song song, không chờ điều kiện này.

**Bộ kết nối trong bản phát hành đầu:**

| Bộ kết nối | Loại | Thao tác FR-86 hỗ trợ | Chương trình dùng |
|---|---|---|---|
| Shopee Affiliate Open API | Riêng | Nhận diện link và lấy thông tin Sản phẩm, tìm kiếm, sinh link, lấy tỉ lệ Hoa hồng, tín hiệu xu hướng, lấy Đơn ghi nhận (kéo theo lịch), kiểm tra sức khỏe và hạn mức | Shopee trực tiếp |
| AccessTrade | Mạng affiliate | Datafeed và feed Sản phẩm, sinh link sub1–sub4, lấy Đơn ghi nhận (kéo theo lịch; postback khi đã xác nhận), coupon, kiểm tra sức khỏe và hạn mức | Lazada và TikTok Shop qua AccessTrade |
| Ecomobi | Mạng affiliate | Sinh link TikTok Shop, lấy Đơn ghi nhận | TikTok Shop qua Ecomobi (dự phòng) |
| Bộ kết nối chung | Chung | Link mẫu, postback có ánh xạ trường, nhập file đối soát, datafeed CSV hoặc XML | Nhà bán nhỏ; Lĩnh vực giả lập trong kiểm thử |
| Involve Asia | Mạng affiliate | Postback có aff_sub1–5 | Dự phòng; xây khi cần thay AccessTrade hoặc Ecomobi `[ASSUMPTION]` |

API của từng Bộ kết nối theo luồng nghiệp vụ nằm ở addendum §J.

**Thứ tự phụ thuộc kỹ thuật** (không phải thứ tự phát hành; tài liệu chia epic có thể dùng):
1. Tài khoản, Vai trò và Nhật ký kiểm toán.
2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối ở bảng trên, Dịch vụ chính sách.
3. Chuyển đổi link, đồng bộ đơn, Sổ hoàn tiền.
4. Các tính năng còn lại.

`[NOTE FOR PM: research khuyên chỉ làm Trụ cột 1 trước (R1) và lùi so sánh giá, flash sale, Tiki, Social Publisher. Anh đã chọn làm tất cả. Các rủi ro liên quan nằm ở §10. Phần nào chưa đạt điều kiện thì ra mắt ở trạng thái tắt theo §9.3, không lùi cả bản phát hành.]`

### 9.2 Ngoài phạm vi bản phát hành đầu

- App gốc iOS và Android (§8).
- Tích hợp API ngân hàng hay cổng chi hộ để chi tiền tự động. Bản đầu chuyển khoản thủ công.
- Đăng bài TikTok qua API. Bản đầu tải về để đăng tay, chờ xác minh Content Posting API cho tài khoản VN.
- Chi trả qua MoMo hoặc ví điện tử khác `[ASSUMPTION: anh chỉ nhắc tài khoản ngân hàng; plan có nhắc MoMo]`.
- Tiện ích trình duyệt (browser extension) tự chèn hoàn tiền.
- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).
- Quy trình đồng ý của người giám hộ cho người dùng chưa thành niên. Bản đầu chỉ nhận người từ 18 tuổi (FR-1).

### 9.3 Điều kiện ra mắt

Mọi tính năng vẫn được xây đủ; không tách MVP. Mỗi Điều kiện ra mắt dưới đây gắn với một phạm vi. Điều kiện chưa đạt thì riêng phạm vi đó ra mắt ở trạng thái tắt, bằng Công tắc tính năng (FR-91) hoặc trạng thái của Chương trình và Nhà bán (FR-88). Phần còn lại vẫn ra mắt.

| # | Điều kiện | Phạm vi bị chặn | Người chịu trách nhiệm | Hệ quả khi chưa đạt |
|---|---|---|---|---|
| ĐK-1 | Quyền truy cập API của tài khoản publisher cho Chương trình (Shopee Affiliate Open API, AccessTrade, Ecomobi; R-21) | Từng Chương trình | Chủ hệ thống | Chương trình không mở. Nhà bán không còn Chương trình nào mở thì không hiện (FR-80) |
| ĐK-3 | Bộ kiểm thử attribution đạt (FR-9) | Từng Nhà bán | Admin vận hành | Nhà bán không mở (FR-80, FR-88) |
| ĐK-4 | Tính chất pháp lý và thuế của khoản chi hoàn tiền (§13 Q2), hình thức pháp lý của Chủ hệ thống (§13 Q3) | Chi tiền thật | Chủ hệ thống, với luật sư và kế toán | Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; công tắc Yêu cầu chi trả tắt, nên không tạo Yêu cầu chi trả ở thời điểm chốt và Số dư khả dụng cộng dồn (FR-28, FR-91) |
| ĐK-5 | Kết luận của kế toán về khấu trừ thuế (§13 Q2) | Khấu trừ thuế (FR-89) | Kế toán | FR-89 giữ trạng thái tắt mặc định |
| ĐK-6 | Phân loại nền tảng theo Luật 122/2025 và đăng ký nếu cần (§13 Q3) | Ra mắt công khai | Chủ hệ thống, với luật sư | Mọi Nhà bán giữ ở Thử nghiệm nội bộ; chỉ Thành viên được chỉ định thấy (FR-88) |
| ĐK-7 | Bộ mẫu kiểm thử ghép nhóm có và SM-8 đạt (§13 Q4) | Ghép nhóm của từng Ngành hàng | Chủ hệ thống giao người lập bộ mẫu | FR-17 chạy chế độ không nhóm; FR-10 và nhãn FR-18 không hiện (FR-19) |
| ĐK-8 | Kết luận về "người có ảnh hưởng" theo Luật Quảng cáo (§13 Q11) | Social Publisher đăng công khai | Chủ hệ thống, với luật sư | Social Publisher chỉ chạy nội bộ: soạn và duyệt, không đăng công khai (FR-91) |
| ĐK-9 | Nguồn Deal được phép (§13 Q8, NFR-12) | Deal tự thu thập của từng Nhà bán | Chủ hệ thống | Deal của Nhà bán đó chỉ gồm Deal nhập tay và % giảm từ feed chính thức (FR-11) |
| ĐK-10 | Diễn tập khôi phục dữ liệu tài chính (NFR-13) `[ASSUMPTION]` | Chi tiền thật | Chủ hệ thống | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |
| ĐK-11 | Đối chiếu sao kê chạy được với ngân hàng chi trả (FR-90) `[ASSUMPTION]` | Chi tiền thật | Kế toán | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |

ĐK-2 (văn bản cho phép cashback) đã bỏ theo quyết định của anh ngày 2026-11-18: Quyền hoàn tiền mặc định *Cho phép* (FR-85). Các số ĐK khác giữ nguyên.

Không thuộc bảng này:
- §13 Q21 (Luật 122/2025 Điều 25): theo quyết định của anh, không chặn ra mắt. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).
- §13 Q16 (quyền dùng lại media của Shop): không chặn ra mắt. Lúc ra mắt, dùng lại media bật cho mọi Nhà bán (FR-78).

## 10. Rủi ro & giảm thiểu

| # | Rủi ro | Mức | Giảm thiểu trong PRD |
|---|---|---|---|
| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, hoặc thu hồi Hoa hồng. Hoàn tiền bật ngay khi được làm affiliate của Chương trình, không chờ văn bản cho phép (FR-85). Điều khoản Lazada khoản 50 yêu cầu cashback phải được duyệt rõ ràng [16], nên Hoa hồng của Chương trình Lazada có thể bị thu hồi. Bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5) cũng có thể bị kênh coi là chiếm link | Cao | Anh chấp nhận rủi ro này (quyết định 2026-11-18). Giảm thiểu: Admin vận hành đặt Quyền hoàn tiền *Cấm* khi điều khoản cấm rõ, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách (FR-31, FR-85, §7); tắt bỏ tham số tracking theo Chương trình (FR-5); hỏi kênh về cashback mà không chặn mở (§13 Q1); xử lý thu hồi (FR-26); Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền (FR-25). Rủi ro không được cấp quyền API Shopee tách thành R-21 |
| R-2 | Mức hoàn mỗi đơn nhỏ vì Trần hoa hồng (Shopee khoảng 30k, Lazada 30–60k), làm thông điệp kém hấp dẫn | Cao | Hiển thị trung thực Hoàn tiền dự kiến và trần (FR-7); dùng Dịch vụ chính sách để khuyến mại theo Ngành hàng có Hoa hồng cao (FR-32) |
| R-3 | Không có nguồn flash sale chính thức; Nguồn dữ liệu dễ gãy; Shopee chặn cào | Cao | Nhiều Nguồn dữ liệu cùng theo dõi sức khỏe (FR-11, FR-68); nhập Deal thủ công (FR-15); Deal tự ẩn khi sai (FR-14) |
| R-4 | Mất attribution khi mở app Nhà bán | Cao | Bộ kiểm thử attribution là điều kiện phát hành (FR-9) |
| R-5 | Ghép Nhóm sản phẩm tương đương sai, làm so sánh giá gây hiểu lầm | Cao | Ngưỡng độ tin cậy và xác nhận thủ công (FR-19); có chỉ số chất lượng (SM-8) |
| R-6 | Tiki không có kênh affiliate, nên nền tảng không có Tiki lúc ra mắt: không hoàn tiền, không so sánh giá, không Deal cho Tiki | Trung bình | Tiki không có trong dữ liệu khởi tạo. Khi có Chương trình cho Tiki, Tiki được thêm bằng cấu hình qua FR-88, không cần phát hành phiên bản mới (§13 Q5). Không dùng API không chính thức của Tiki (NFR-12) |
| R-7 | Gian lận: tài khoản ảo, tự giới thiệu, mua để bán lại | Cao | §5.17 |
| R-8 | Rò rỉ dữ liệu Tài khoản nhận tiền | Cao | NFR-5, FR-75, che dữ liệu, Quyền tối thiểu |
| R-9 | Dòng tiền: bị thu hồi sau khi đã chi, hoặc kênh affiliate trả thiếu cho một Kỳ đối soát | Trung bình | Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền của kênh cho chính đơn đó; Kế toán phân bổ theo từng đơn, đơn chưa xác nhận đã trả chờ Kỳ chi trả sau (FR-23, FR-25, FR-28); thu hồi sau khi đã chi trừ vào kỳ sau (FR-26, FR-28); chênh lệch Kỳ đối soát và Xóa nợ ghi vào Tổn thất (FR-23, FR-26); Số dư âm được bù dần (FR-26); dashboard Phải trả và Phải thu (FR-73) |
| R-10 | Phạm vi lớn ngay từ đầu, kéo dài thời gian ra mắt | Cao | Thứ tự phụ thuộc ở §9.1; Điều kiện ra mắt theo phạm vi (§9.3); Công tắc tính năng (FR-91) |
| R-11 | Tài khoản MXH bị hạ hiển thị hoặc khóa vì đăng tự động | Trung bình | Bắt buộc duyệt bài (FR-54); giới hạn số bài mỗi ngày (FR-55) |
| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18). Các claim sắp đến hạn: [1], [21], [24], [71], [99] | Trung bình | Chạy Refresh trước 2026-12-01, trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |
| R-13 | Dùng lại video của Shop bị Nhà bán, Shop hoặc nền tảng MXH coi là vi phạm (bản quyền, điều khoản affiliate, nội dung không nguyên bản bị giảm phân phối). Research làm mới xác nhận Lazada cấm rõ ràng [16]. Hậu quả lớn nhất là bị đình chỉ cả Chương trình, kéo theo Bút toán chờ duyệt của mọi Thành viên mua qua Chương trình đó | Cao | Không chỉnh sửa media, dòng ghi nguồn trong caption (FR-78); Biên tập viên tích chọn dùng media cho từng Bài đăng; tắt được theo từng Nhà bán hoặc Kênh MXH; gỡ hàng loạt theo media (FR-65); hệ quả khi Chương trình bị Tạm dừng hoặc Đóng (FR-92); hỏi điều khoản (§13 Q16). Lúc ra mắt, dùng lại media bật cả với Lazada theo quyết định của anh |
| R-14 | Gợi ý Sản phẩm xu hướng kém chính xác vì tín hiệu bán hàng của một số Nhà bán không đầy đủ (Lazada không có lượng bán) [100] | Trung bình | Hiển thị lý do gợi ý và nhãn "tín hiệu hạn chế" (FR-77); tự lưu ảnh chụp lượng bán; Admin vận hành chỉnh trọng số, ghim hoặc loại Sản phẩm |
| R-15 | Lĩnh vực mới có điều khoản cashback, tracking, thời gian duyệt và dữ liệu giá khác nhau theo từng Chương trình; nhiều điều khoản phải đăng nhập mới đọc được | Trung bình | Admin vận hành rà điều khoản và đặt Quyền hoàn tiền *Cấm* khi điều khoản cấm rõ (FR-85); checklist và người duyệt trước khi mở (FR-88); Năng lực chỉ bật khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-9) |
| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Bộ kết nối chung và lược đồ Lĩnh vực chỉ làm đủ cho TMĐT lúc ra mắt; tính tổng quát được kiểm chứng bằng một Lĩnh vực giả lập trong kiểm thử, không mở thật (§9.1). Không thu hẹp tính năng, chỉ thu hẹp phần kiểm thử lúc ra mắt |
| R-17 | Lược đồ khai báo không đủ cho một Lĩnh vực mới (kiểu dữ liệu, loại tham số hoặc mẫu hoa hồng chưa có) | Thấp | Ranh giới cấu hình và code ghi rõ ở §5.16; bổ sung kiểu hoặc mẫu là một lần phát hành nhỏ, không đụng luồng lõi |
| R-18 | Nền tảng bị coi là bên cung cấp dịch vụ tiếp thị liên kết theo Luật 122/2025 Điều 25 vì Thành viên chia sẻ link hoặc mã, trong khi chưa eKYC Thành viên | Trung bình | Anh chấp nhận rủi ro ở bản đầu và để ngỏ biện pháp bù (§7). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm: Chủ hệ thống (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89]. Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản |
| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải | Trung bình | FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi; mỗi Thành viên có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28, §13 Q2) |
| R-20 | Quy tắc thưởng giới thiệu theo % (FR-33 quy tắc (b), (c)) bị coi là dấu hiệu đa cấp theo NĐ 40/2018, vì tiền hoàn của người mua cộng thưởng của Người giới thiệu có thể bị lập luận là hai tầng | Trung bình | Anh chấp nhận rủi ro: giữ quy tắc cấu hình theo kỳ, một cấp, không thêm trần, không gửi luật sư (quyết định 2026-11-18). Quan hệ giới thiệu chỉ một cấp, không thu phí (FR-33, §7) |
| R-21 | Shopee không cấp quyền Affiliate Open API cho tài khoản của Chủ hệ thống, hoặc đóng băng hay đưa tài khoản vào blacklist (mã lỗi 10031–10035) | Cao | Quyền API là điều kiện mở Chương trình Shopee (§9.3 ĐK-1); khung và luồng lõi xây song song, không phụ thuộc Shopee (§9.1); phương án dự phòng là Shopee qua Mạng affiliate nếu có; không có đường thay thế bằng cào dữ liệu (NFR-12). Danh mục API ở addendum §J |
| R-22 | Kẻ gian chiếm tài khoản Thành viên rồi đổi Tài khoản nhận tiền để nhận tiền | Cao | OTP qua SMS và thời gian chờ 48 giờ (FR-3); Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt và bị hủy khi tài khoản đổi trước lúc chuyển; tài khoản đổi trong 48 giờ trước thời điểm chốt thì kỳ đó chưa chi tới tài khoản mới (FR-3, FR-28); thông báo lúc tạo yêu cầu hiện tài khoản nhận dạng che (FR-58); kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển (FR-29); thông báo bảo mật qua SMS (FR-57) |
| R-23 | Page affiliate bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a, phải chịu thêm nghĩa vụ kiểm tra và không được giới thiệu sản phẩm chưa dùng | Trung bình | Mẫu bài review, xác nhận của người viết, cờ "đã dùng Sản phẩm", cảnh báo của AI kiểm tra rủi ro (FR-50, FR-51); Social Publisher đăng công khai là một Điều kiện ra mắt (§9.3 ĐK-8, §13 Q11) |
| R-24 | Quảng cáo sản phẩm đặc biệt (mỹ phẩm, thực phẩm, các nhóm của NĐ 342/2025) qua Social Publisher khi chưa kiểm giấy tờ của Nhà bán, vi phạm Luật Quảng cáo Điều 20 | Trung bình | Anh chấp nhận rủi ro: Social Publisher không có danh sách chặn riêng (quyết định 2026-11-18). Cảnh báo của AI kiểm tra rủi ro và cảnh báo cho người duyệt (FR-49, FR-51); giấy tờ của Nhà bán lưu ở FR-80; danh sách chặn toàn nền tảng vẫn áp (FR-64) |

## 11. Chỉ số thành công

*Các mục tiêu số dưới đây đều là `[ASSUMPTION]`, cần anh chốt.*

**Chính**
- **SM-1: Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên.** Mục tiêu 1.000 đơn/tháng ở tháng thứ 6 sau ra mắt. Đo FR-8, FR-20, FR-21.
- **SM-2: Doanh thu giữ lại ròng.** Định nghĩa: Hoa hồng đã duyệt − phần chia cho Thành viên − Thưởng giới thiệu và khuyến mại. Mục tiêu: dương và vượt chi phí vận hành từ tháng thứ 6. Đo FR-24, FR-31 đến FR-33.

**Phụ**
- **SM-3: Tỉ lệ attribution.** Định nghĩa: tỉ lệ đơn thử định kỳ của bộ kiểm thử attribution (FR-9) có Sub_id xuất hiện đúng trong báo cáo của kênh affiliate, theo Nhà bán và trình duyệt. Mục tiêu ≥ 95% cho mỗi Nhà bán. Tỉ lệ Khiếu nại "đơn không được ghi nhận" được theo dõi riêng ở SM-6. Đo FR-9, FR-21.
- **SM-4: Tỉ lệ chi đúng ngày.** Tỉ lệ Yêu cầu chi trả của một Kỳ chi trả được chuyển (Đã chuyển) đúng ngày chi của kỳ, trên tổng Yêu cầu chi trả của kỳ trừ các yêu cầu Bị từ chối hoặc Đã hủy. Mục tiêu ≥ 95% `[ASSUMPTION]`. Đo FR-28, FR-29.
- **SM-5: Thành viên quay lại hằng tuần.** Tỉ lệ WAU/MAU ≥ 25%. Đo §5.3, §5.10.
- **SM-6: Tỉ lệ Khiếu nại "đơn không được ghi nhận" hợp lệ** trên tổng Đơn ghi nhận ≤ 2%. Đo FR-20, FR-21.
- **SM-7: Hoa hồng trung bình mỗi Bài đăng** theo Kênh MXH. Theo dõi xu hướng, chưa đặt mục tiêu. Đo FR-56.
- **SM-8: Độ chính xác của Nhóm sản phẩm tương đương được hiển thị** (vượt ngưỡng tin cậy hoặc đã có người duyệt) ≥ 95% precision trên bộ mẫu kiểm thử. Độ phủ, tức tỉ lệ Sản phẩm có ít nhất một nhóm được hiển thị, được theo dõi nhưng chưa đặt mục tiêu. Đo FR-19. Research ghi nhận kết quả benchmark thay đổi tùy biến thể [104]; GPT-4o đạt 81,6–87,1 F1 [103]. Vì vậy mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp. Bộ mẫu kiểm thử, người lập và cách lấy mẫu sau khi chạy thật ghi ở FR-19.
- **SM-9: Tỉ lệ Deal sai khi bấm.** Định nghĩa: Deal đã hết hoặc giá lệch quá ngưỡng ở thời điểm người dùng bấm. Mục tiêu ≤ 5%. Đo FR-14.
- **SM-10: Tỉ lệ Lượt chuyển đổi theo bề mặt nguồn:** dán link, Deal, so sánh giá, gợi ý Nhà bán khác, Sản phẩm nổi bật, Bài đăng. Chỉ số này cho biết người dùng có dùng nhiều trụ cột hay không, tức luận đề ở §1. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8.
- **SM-11: Tỉ lệ Lượt chuyển đổi → Đơn ghi nhận** theo Nhà bán và trình duyệt. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8, FR-21.

**Chỉ số đối trọng (không tối ưu các chỉ số này)**
- **SM-C1: Tỉ lệ chia trung bình.** Tăng Tỉ lệ chia để kéo đăng ký sẽ ăn vào SM-2. Đối trọng của SM-1.
- **SM-C2: Số Bài đăng mỗi ngày mỗi Kênh MXH.** Tối ưu số lượng bài dẫn tới bị coi là spam và bị khóa Kênh MXH. Đối trọng của SM-7.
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
- khuyến nghị cắt phạm vi của research mà anh không chọn;
- danh mục API bên ngoài theo luồng nghiệp vụ (§J);
- định hướng cảm giác và phong cách giao diện lấy từ plan (§A);
- bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD, và bảng quyết định của anh sau review ngày 2026-11-18 (§G).

## 13. Câu hỏi còn mở

1. **Điều khoản cashback và quyền API của Shopee, Lazada, AccessTrade và Ecomobi.** Các chương trình có cho phép chia Hoa hồng cho người mua không? Tài khoản publisher có được cấp quyền API không? Gộp thêm: danh sách "Hành Vi Bị Cấm" của Shopee affiliate (vị trí đặt link, loại trang), và việc bỏ tham số tracking của publisher khác trong Link gốc (FR-5) có bị coi là chiếm link không. *(quyền API là điều kiện mở từng Chương trình, §9.3 ĐK-1; câu trả lời về cashback không chặn mở, vì Quyền hoàn tiền mặc định là Cho phép (FR-85); không chặn xây khung và luồng lõi)* Người chịu trách nhiệm: Chủ hệ thống, hỏi Shopee và từng Mạng affiliate. Xem lại khi có tài khoản publisher. Kênh cấm cashback rõ thì Admin vận hành đặt *Cấm*; kênh coi việc bỏ tham số tracking là chiếm link thì Admin vận hành tắt việc bỏ tham số ở Chương trình đó (FR-5).
2. **Thuế và tính chất pháp lý của khoản chi hoàn tiền.** Tiền hoàn có phải là thu nhập phải khấu trừ 10% khi chi từ 5 triệu/lần theo NĐ 253/2026 không [44][98]? Nếu có, tính ngưỡng trên mỗi Yêu cầu chi trả của Kỳ chi trả (mỗi Thành viên một yêu cầu mỗi kỳ, FR-89) có đủ không, hay phải gộp theo năm? "Số dư phải trả" có bị coi là ví không (research chưa thấy văn bản sửa NĐ 52/2024 [97])? Gộp thêm: cần thông tin định danh nào của người nhận (mã số thuế, CCCD) để kê khai; thời hạn lưu Bút toán, Yêu cầu chi trả và chứng từ chi (dự kiến 10 năm theo luật kế toán; NFR-13). Cần luật sư hoặc kế toán. *(chặn bật FR-89 và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-5)* Người chịu trách nhiệm: kế toán, với luật sư. Xem lại trước khi bật FR-89 và trước khi chốt NFR-13.
3. **Phân loại nền tảng và hình thức pháp lý của Chủ hệ thống.** Nền tảng có cần pháp nhân và đăng ký theo Luật 122/2025 và NĐ 248/2026 không? Research D6 suy luận rằng nền tảng nhiều khả năng không phải "nền tảng tích hợp" theo Điều 3(6). Chủ hệ thống nên là hộ kinh doanh hay công ty, và ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43] áp thế nào? *(chặn ra mắt công khai và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-6)* Người chịu trách nhiệm: luật sư và kế toán. Xem lại trước lần chi tiền thật đầu tiên.
4. **Cách ghép Nhóm sản phẩm tương đương** giữa các Nhà bán. Research làm mới đã gợi ý cách làm (D6f, addendum §B). Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn bật ghép nhóm, §9.3 ĐK-7)* Người chịu trách nhiệm: Chủ hệ thống giao người lập bộ mẫu (FR-19). Xem lại trước khi bật ghép nhóm cho Ngành hàng đầu tiên.
5. **Kênh affiliate cho Tiki năm 2026** (AccessTrade? CityAds?), tỉ lệ Hoa hồng của Tiki. Tiki chỉ được cấu hình khi có Chương trình (§9.1, R-6). *(Người phụ trách: Chủ hệ thống · xem lại khi AccessTrade hoặc mạng khác mở chiến dịch Tiki)*
6. **Cơ chế mở app Nhà bán mà giữ được attribution.** Cần kiểm thử bằng đơn thật (FR-9). *(Người phụ trách: Chủ hệ thống · xem lại khi chạy bộ kiểm thử attribution (§9.3))*
7. **Trần hoa hồng Shopee hiện hành** và bảng tỉ lệ theo ngành. Cần xem dashboard affiliate. *(Người phụ trách: Kế toán · xem lại khi có tài khoản Shopee Affiliate)*
8. **Nguồn Deal flash sale** chấp nhận được về rủi ro kỹ thuật và điều khoản. *(Người phụ trách: Chủ hệ thống · xem lại khi có nguồn Deal chính thức; hiện nhập tay trong CMS)*
9. **Tài khoản nhận tiền bắt buộc ngay khi đăng ký** có làm giảm tỉ lệ hoàn tất đăng ký không? Việc bắt buộc này có làm việc đồng ý xử lý dữ liệu nhạy cảm không còn tự nguyện không (FR-1)? *(đã xử lý bằng cấu hình ở FR-2: mặc định bắt buộc lúc đăng ký, đổi được sang "trước Yêu cầu chi trả đầu tiên" mà không cần phát hành phiên bản mới)*
10. **Ngưỡng chi trả tối thiểu và phí chuyển khoản** (ai chịu). Tần suất chi đã chốt: Kỳ chi trả hằng tháng, chốt ngày 15, chi ngày 20, hệ thống tự tạo Yêu cầu chi trả (quyết định ngày 2026-11-18, FR-28). Cách ghi sổ phí đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Sổ hoàn tiền.
11. **Page affiliate có bị coi là "người có ảnh hưởng"** theo Luật Quảng cáo 75/2025 không. *(chặn Social Publisher đăng công khai, §9.3 ĐK-8; R-23)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư.
12. **Rủi ro pháp lý khi đưa ra nhận định giá** gắn với một Shop cụ thể (FR-43). *(Người phụ trách: Chủ hệ thống, luật sư · xem lại trước khi bật Nhận định giá (FR-43) công khai)*
13. **TikTok Content Posting API** có mở cho tài khoản VN không. *(Người phụ trách: Admin vận hành · xem lại khi TikTok xác nhận Content Posting API cho tài khoản VN)*
14. **Biên tập viên là cộng tác viên bên ngoài** có được trả thù lao theo hiệu quả Bài đăng không? Nếu có, cần thêm năng lực tính thù lao. *(Người phụ trách: Chủ hệ thống · xem lại khi tuyển Biên tập viên bên ngoài)*
15. **Xử lý Số dư khi khóa vĩnh viễn hoặc khi Thành viên không hoạt động lâu.** Có thời hạn hết hiệu lực của Số dư không? Gộp thêm: nội dung điều khoản "hủy số dư khi gian lận" và căn cứ của nó; FR-72 chỉ cho chọn "hủy" khi điều khoản đã có. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi công bố Điều khoản sử dụng.
16. **Quyền dùng lại video và ảnh của Shop.** Lazada: đã rõ là cấm khi chưa được phép (khoản 43(6)) [16]. Shopee, TikTok Shop, AccessTrade, Ecomobi: chưa đọc được toàn văn điều khoản; không tìm thấy điều khoản nào cấp quyền này. Có cần xin phép Shop không? *(anh đã quyết định vẫn bật FR-78 cho mọi Nhà bán, kể cả Lazada; không chặn ra mắt)* *(Người phụ trách: Chủ hệ thống · xem lại khi đọc được điều khoản đầy đủ của từng Chương trình)*
17. **Tín hiệu xu hướng theo Nhà bán.** Đã trả lời một phần: Lazada qua AccessTrade không có lượng bán, Tiki chưa có Chương trình và Nguồn dữ liệu [100]. Còn mở: căn cứ xếp hạng của `/v1/top_products` (AccessTrade) [101], và có nguồn chính thức nào cho bảng xếp hạng ngành trên sàn không. *(Người phụ trách: Admin vận hành · xem lại khi có tài khoản AccessTrade)*
18. **Điều khoản của từng Chương trình ngoài TMĐT.** Research domain (2026-11-18) đã dựng khung và khảo sát ví dụ. Còn thiếu điều khoản cashback, Sub_id và postback của các chương trình phải đăng nhập mới đọc được (Klook, Trip.com, Booking.com qua CJ, các chương trình trên Impact, chiến dịch AccessTrade). Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. Gộp thêm: Agoda có thỏa thuận mới hơn bản v.2023 và kênh riêng cho cashback (Rocket Travel) không; Sổ hoàn tiền có bị Agoda coi là e-money theo điều 6.1 không; hoa hồng và quyền cashback của e-learning Việt Nam trên AccessTrade; quy định niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo 2026). *(chặn mở từng Chương trình, không chặn xây khung)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Lĩnh vực Du lịch hoặc Giáo dục (FR-88).
19. **Lĩnh vực và Nhà bán nào mở sau TMĐT, theo thứ tự nào.** Đây là quyết định vận hành, dùng bảng so sánh ở FR-88. Research domain gợi ý một thứ tự ví dụ (Sản phẩm 4), không ràng buộc PRD. *(Người phụ trách: Chủ hệ thống · xem lại mỗi quý bằng bảng so sánh FR-88)*
20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API, và phải xếp Agoda ít nhất ngang đối thủ có tỉ lệ chuyển đổi tốt nhất [D-18][D-19]. Tài liệu [D-18] là bản v.2023; [D-18] và [D-19] là nguồn cần kiểm lại. Ràng buộc này khai ở FR-85 và áp ở FR-10, FR-17, FR-18. Các Nhà bán du lịch khác chưa rõ. *(Người phụ trách: Chủ hệ thống · xem lại trước khi mở Lĩnh vực Du lịch)*
21. **Luật 122/2025 Điều 25.** Khi Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu, nền tảng có phải là "bên cung cấp dịch vụ tiếp thị liên kết" và phải eKYC Thành viên không? Gộp thêm: Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản. Cần luật sư. *(không chặn ra mắt; anh để ngỏ các biện pháp bù như eKYC, tắt Giới thiệu, phát hiện chia sẻ link)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).
22. **Tour trọn gói và Điều 40 Luật Du lịch.** Quảng bá tour trọn gói bằng link hoàn tiền có bị coi là "đại lý lữ hành", phải đăng ký kinh doanh và có hợp đồng đại lý không [D-49] (nguồn cần kiểm lại)? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)* *(Người phụ trách: Chủ hệ thống, luật sư · xem lại trước khi mở Ngành hàng tour trọn gói)*
23. **Mô hình kinh tế đơn vị.** Hoa hồng trung bình mỗi đơn theo Ngành hàng × (1 − Tỉ lệ chia) − thưởng − thuế 5% − tỉ lệ hủy, so với chi phí vận hành (đội, LLM, ZNS, SMS, hạ tầng). Từ đó suy ra SM-1 tối thiểu để SM-2 đạt. Ví dụ: trần khoảng 30.000đ/đơn × 30% giữ lại × 1.000 đơn là dưới 9 triệu đồng mỗi tháng. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt SM-2, và trước khi chốt số người trong đội (§4.2).
24. **Chốt mục tiêu SM và các giả định mà plan đang ghi như đã chốt.** Ít nhất SM-2 và SM-4; cùng các giá trị 48 giờ (FR-3), 50.000đ (FR-28), 14 ngày và 10% (FR-79), một cấp (FR-33), ba vai trò mới (§4.2), chặn nhóm tài chính (FR-64). Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi viết tiêu chí chấp nhận cho epic tương ứng.
25. **Đặt đơn thử cho bộ kiểm thử attribution (FR-9) thế nào cho hợp lệ,** khi AccessTrade cấm mua hộ và mua để bán lại [19], và đơn thử có thể bị gắn cờ gian lận. Người chịu trách nhiệm: Chủ hệ thống, hỏi từng Mạng affiliate. Xem lại trước khi chạy bộ kiểm thử FR-9 lần đầu.
26. **TikTok Shop VN có chính sách đóng băng hoa hồng với nội dung không nguyên bản** như ở Mỹ (6 lần trong 90 ngày) không [87]. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi đăng Bài đăng TikTok dùng media của Shop (FR-78).
27. **Link rút gọn chuyển hướng thế nào.** `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng ra sao; `vt.tiktok.com` có cần trình duyệt headless không, và nếu cần thì NFR-1 có cần ngoại lệ không. Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi chốt NFR-1 cho FR-5.
28. **Kênh TikTok Shop trực tiếp và đơn của creator khác.** Có làm kênh TikTok Shop Partner không, và lý do nếu bỏ; đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không; Shopee có là Nhà bán ưu tiên khi kiểm thử attribution và khi chọn Ngành hàng bật ghép nhóm không. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi lập kế hoạch Bộ kết nối (§9.1); không chặn khung.

## 14. Chỉ mục giả định

- §2.3: Các hành trình UJ-1 đến UJ-8 do em soạn từ plan, chưa được kể lại từ phiên thật.
- UJ-8: Hoàn tiền đặt phòng được duyệt sau ngày trả phòng (ví dụ minh họa).
- §4.1, FR-8: Link Khách bấm mang Sub_id loại khách, không gắn với Thành viên nào, nên Khách không được hoàn tiền.
- §4.2: Super Admin không có quyền phê duyệt chi trả.
- §4.2, FR-29: Quyền mà plan gọi là "duyệt rút tiền" chuyển từ Admin vận hành sang luồng Kế toán xác minh → Chủ hệ thống phê duyệt.
- §4.2: Thêm ba vai trò mới: Quản lý chính sách, CSKH, Kiểm soát rủi ro.
- §4.2: Có "chế độ đội nhỏ" cho phép Owner duy nhất tự duyệt Chính sách, mỗi lần đều ghi Nhật ký kiểm toán.
- §4.3: Không tích hợp API ngân hàng; có nhà cung cấp SMS/OTP và email; Zalo có thể dùng tin mẫu trả phí.
- FR-1: Thành viên đăng nhập bằng email hoặc Google phải bổ sung số điện thoại trước khi khai Tài khoản nhận tiền.
- FR-1: Khách xác nhận từ 18 tuổi trở lên khi đăng ký.
- FR-3: Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt thì Kỳ chi trả đó chưa chi tới tài khoản mới.
- FR-7: Làm tròn xuống tới 100đ.
- FR-7: Mẫu theo bậc (M4) và mẫu chỉ khách mới (M6) dùng mức thấp nhất khi ước tính Hoàn tiền dự kiến.
- FR-18: Thay huy hiệu "RẺ NHẤT TẠI…" bằng câu có phạm vi và thời điểm.
- FR-26: Số dư khả dụng được phép âm và được bù dần.
- FR-28: Ngưỡng chi trả tối thiểu 50.000đ.
- FR-33: Thưởng giới thiệu trích từ phần Chủ hệ thống giữ lại.
- FR-33: Quan hệ giới thiệu chỉ một cấp.
- FR-38: Link giới thiệu được ghi nhớ 7 ngày.
- FR-41: Lịch sử giá giữ ít nhất 180 ngày.
- FR-43: Bỏ cách gọi "Bóc phốt sale ảo".
- FR-44: Tối đa 20 Cảnh báo giá đang hoạt động; tự hết hạn sau 90 ngày.
- FR-45: Gửi Cảnh báo giá trong 30 phút.
- FR-61: Chỉ Vai trò Chủ hệ thống có hai quyền phê duyệt (chi trả, Chính sách).
- FR-64: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn.
- FR-66: Chờ 3 ngày trước khi gửi được Khiếu nại "đơn không được ghi nhận".
- §5.17: Toàn bộ phần chống gian lận do em đề xuất.
- FR-75: Lưu Nhật ký kiểm toán 5 năm.
- FR-76: Biên tập viên chỉ tạo được Bài đăng trong Ngành phụ trách; Admin vận hành tắt được giới hạn này cho từng người.
- FR-77: Danh sách Sản phẩm xu hướng làm mới ít nhất mỗi 6 giờ.
- FR-79: Thời gian nghỉ đăng lại mặc định 14 ngày; ngưỡng giảm giá để gợi ý lại là 10%; lượng bán tăng từ 100% trong 7 ngày; nhóm 10% Bài đăng có Hoa hồng cao nhất trong 30 ngày; ngưỡng giống caption 80%.
- FR-85: Chương trình có Quyền hoàn tiền *Cấm* vẫn mở được ở dạng không hoàn tiền: hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền", khi có bằng chứng nguồn traffic của nền tảng được kênh cho phép. Research domain (bước 11) đòi mục 3 của checklist đạt; PRD lệch so với research ở điểm này.
- FR-85: Bằng chứng Quyền hoàn tiền cũ hơn 180 ngày cần kiểm tra lại.
- FR-85: Khi Nhà bán có nhiều Chương trình, chọn theo thứ tự ưu tiên do Admin vận hành đặt.
- §8: Không có app gốc trong bản phát hành đầu.
- §9.2: Không chi trả qua MoMo.
- §11: Mọi mục tiêu số của chỉ số thành công.
- NFR-1: Trang Deal tải ≤ 2,5 giây trên 4G.
- NFR-2: Đồng bộ đơn ít nhất mỗi 2 giờ.
- NFR-7: Quy mô 100.000 Thành viên và 50.000 đơn mỗi tháng.
- NFR-11: Ít nhất 200 Nhà bán đang bật.

*Bổ sung ngày 2026-11-18, khi sửa theo review:*
- §4.2: Ngưỡng tự duyệt Điều chỉnh là 200.000đ mỗi Bút toán và 500.000đ cộng dồn 30 ngày, tính riêng cho Điều chỉnh dương và âm.
- §4.2: Cấu hình đội tối thiểu lúc ra mắt là một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống).
- §4.3, FR-87: Chưa tích hợp MMP; mẫu M9 chỉ dùng khi kênh affiliate tự báo sự kiện.
- FR-5: Khi Admin vận hành tắt việc bỏ tham số tracking của bên thứ ba ở một Chương trình, hệ thống không sinh Link hoàn tiền từ Link gốc có tham số đó.
- FR-7: Thẻ ghi giờ kết thúc mức hoàn khi Kỳ hiệu lực còn dưới 2 giờ.
- FR-9: Chạy lại bộ kiểm thử attribution hằng tháng.
- FR-10, FR-17, FR-18: Cách xử lý Chương trình có ràng buộc xếp hạng khi luật không thực hiện được.
- FR-12: Ngưỡng "Sắp cháy hàng" là 80%.
- FR-14: Ngưỡng lệch giá để ẩn Deal là 5%.
- FR-19: Ngưỡng độ tin cậy 0,90; Sản phẩm nhiều traffic từ 50 lượt xem trong 7 ngày; bộ mẫu tối thiểu 300 cặp mỗi Ngành hàng; lấy mẫu kiểm 50 nhóm mỗi tuần.
- FR-23: Ngưỡng cảnh báo chênh lệch Kỳ đối soát là 2%.
- FR-24: Bút toán của Chương trình trả bằng ngoại tệ chốt tỉ giá tại ngày kênh duyệt đơn.
- FR-26: Số dư âm được bù cả vào Thưởng giới thiệu; số dư âm quá 180 ngày vào hàng đợi Xóa nợ.
- FR-29: Kế toán gom Lô chi trả của từng Kỳ chi trả; Chủ hệ thống chịu phí chuyển khoản.
- FR-31: Ở cùng một cấp, quy tắc có lọc Hành động chuyển đổi thắng quy tắc không lọc.
- FR-33: Thời hạn Quan hệ giới thiệu lấy từ phiên bản Chính sách giới thiệu có hiệu lực lúc Người được giới thiệu đăng ký.
- FR-41: Chu kỳ lấy giá 1 giờ (có Cảnh báo giá), theo NFR-2 (Deal), 24 giờ (chỉ được xem); ngừng theo dõi sau 30 ngày không có lượt xem; tối đa 10 bộ tham số mỗi Sản phẩm.
- FR-50: Ngưỡng caption trùng mô tả của Shop là 50%.
- FR-53, FR-56: Công cụ affiliate Shopee trên Instagram chỉ đo được ở mức Kênh MXH.
- FR-54: Đăng lỗi được thử lại tối đa 3 lần.
- FR-55: Giới hạn 5 bài mỗi ngày cho Facebook và Instagram, 3 bài cho TikTok.
- FR-56: Bảng xếp hạng khung giờ dùng khung một giờ, chỉ tính khung có từ 5 Bài đăng.
- FR-58: Thông báo Đơn ghi nhận trong 15 phút.
- FR-59: Thời gian chờ khi gán, gỡ hoặc sửa Vai trò có Quyền tài chính là 24 giờ.
- FR-62: Cảnh báo token sắp hết hạn trước 7 ngày.
- FR-66: Hạn gửi Khiếu nại là 120 ngày kể từ ngày đặt đơn.
- FR-67: SLA Khiếu nại 3 ngày làm việc.
- FR-68: Ngưỡng lỗi tích hợp là 5 lần liên tiếp, hoặc tỉ lệ lỗi trên 20% trong 15 phút.
- FR-69: Giá trị nhập tay quá 30 ngày cần kiểm tra lại.
- FR-70: Kiểm soát rủi ro xử lý cờ chặn chi trong 3 ngày làm việc.
- FR-71: Bộ quy tắc khởi tạo và các ngưỡng của nó.
- FR-80: Lazada mặc định tắt cờ "được phép dùng logo".
- FR-84: Tập kiểu dữ liệu thuộc tính và tập loại tham số tìm kiếm và giá.
- FR-85: Owner có 7 ngày để chọn giữ hay hủy Bút toán khi Quyền hoàn tiền sang *Cấm*; nhắc việc khi yêu cầu xác nhận quá 14 ngày.
- FR-90: Cảnh báo khi yêu cầu Đã chuyển quá 7 ngày mà chưa khớp sao kê.
- §8: Khung điều hướng chính gồm các tab Dán link, Deal, So sánh, Voucher, Sổ hoàn tiền.
- §9.1: Bộ kết nối Involve Asia chỉ xây khi cần dự phòng.
- §9.3: ĐK-10 (diễn tập khôi phục) và ĐK-11 (đối chiếu sao kê) là Điều kiện ra mắt của chi tiền thật.
- NFR-1: Các ngưỡng 3 giây, 2 giây, 6 giây; mạng 4G là 10 Mbps tải xuống, độ trễ 50 ms; chuyển tab dưới 300 ms.
- NFR-2: Kiểm giá Deal mỗi 15 phút khi hạn mức cho phép.
- NFR-3: Sẵn sàng 99,5% mỗi tháng.
- NFR-7: Tải mục tiêu 50 yêu cầu mỗi giây trung bình, 300 lúc đỉnh, 5.000 người dùng đồng thời.
- NFR-13: RPO ≤ 15 phút, RTO ≤ 4 giờ.

*Bổ sung ngày 2026-11-18, theo bốn quyết định mới của anh (Quyền hoàn tiền, FR-5, Thưởng khuyến mại, Kỳ chi trả):*
- §4.2, FR-28: Đổi lịch Kỳ chi trả là thay đổi cấu hình tài chính, cần Owner duyệt.
- FR-23: Kế toán nhận nhắc việc ba ngày trước ngày chốt về các Kỳ đối soát đã nhận tiền mà chưa phân bổ xong.
- FR-27: Thưởng giới thiệu hiện thành dòng riêng trong lịch sử hoàn tiền theo từng đơn, không hiện chi tiết đơn của Người được giới thiệu.
- FR-28: Thời điểm chốt là 23:59:59 ngày chốt. Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới. Ngày chi rơi vào ngày nghỉ thì lùi sang ngày làm việc kế tiếp.
- FR-29: Tài khoản nhận tiền bị từ chối vì tên không khớp, hoặc có yêu cầu Chuyển thất bại, mang nhãn "cần kiểm tra"; hệ thống không tạo Yêu cầu chi trả tới khi Thành viên sửa hoặc xác nhận lại.
- FR-32: Mỗi đơn nhận tối đa một Thưởng khuyến mại, quy tắc có phạm vi cụ thể hơn thắng. Đơn không sinh Bút toán Hoàn tiền đơn thì không nhận Thưởng khuyến mại. Điều chỉnh một phần Hoa hồng thực tế không đổi Thưởng khuyến mại.
- SM-4: Mục tiêu ≥ 95% Yêu cầu chi trả được chuyển đúng ngày chi; mẫu số trừ các yêu cầu Bị từ chối hoặc Đã hủy.
