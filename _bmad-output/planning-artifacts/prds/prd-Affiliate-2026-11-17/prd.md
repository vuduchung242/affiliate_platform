---
title: Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
status: final
created: 2026-11-17
updated: 2026-11-30
---

# PRD: Nền tảng Săn Deal, So sánh giá & Hoàn tiền Affiliate
*Tên sản phẩm: **Mualavui** ("mua là vui"; tên tắt "Vui"). Khẩu hiệu tạm: "Mua là được hoàn". Chưa đăng ký tên miền và nhãn hiệu.*

## 0. Mục đích tài liệu

Tài liệu này dành cho chủ dự án, những người sẽ vận hành CMS, và các bước tiếp theo trong chuỗi BMad: thiết kế UX (`bmad-ux`), kiến trúc (`bmad-architecture`), chia epic và story (`bmad-create-epics-and-stories`). PRD mô tả **năng lực** hệ thống cần có. PRD không chọn công nghệ: ngăn xếp công nghệ, cơ chế deeplink và tuyến dữ liệu theo từng sàn nằm trong [addendum.md](addendum.md).

Mọi thuật ngữ nghiệp vụ được định nghĩa một lần ở §3 Thuật ngữ, và cả tài liệu dùng đúng những từ đó. Tính năng được nhóm ở §5. Yêu cầu chức năng (FR) đánh số toàn cục để các tài liệu sau tham chiếu ổn định. Chỗ nào được suy luận mà chưa có xác nhận thì gắn tag `[ASSUMPTION]` và gom lại ở §14.

Đầu vào:
- [plan.md](../../../../plan.md): kế hoạch sản phẩm gốc.
- [research.md](../../research/technical-affiliate-cashback-feasibility-vn-2026-11-17/research.md): nghiên cứu khả thi kỹ thuật và pháp lý, ngày 2026-11-17, làm mới ngày 2026-11-18.
- [research domain](../../research/domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18/research.md): khung mở rộng ra mọi Lĩnh vực, ngày 2026-11-18. Tham chiếu tới tài liệu này ghi dạng `[D-n]`.
- [research mạng affiliate trực tiếp](../../research/market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25/research.md): thị trường, tích hợp nền tảng web, tracking, pháp lý và thuế của Mạng trực tiếp, ngày 2026-11-25. Tham chiếu tới tài liệu này ghi dạng `[M-n]`.

Quy ước trích nguồn:
- `[n]` trỏ tới phụ lục nguồn của research.md (research kỹ thuật).
- `[D-n]` trỏ tới phụ lục nguồn của research domain.
- `[M-n]` trỏ tới phụ lục nguồn của research mạng affiliate trực tiếp.

## 1. Tầm nhìn

**Một nền tảng nối ba bên: người mua được hoàn tiền và biết nơi mua có lợi nhất; Nhà bán có website riêng có ngay một kênh affiliate mà không phải tự xây; Sale có thêm nguồn hoa hồng được bảo đảm chi trả.**

Mỗi bên đang gặp một vấn đề:
- **Người mua** chọn giữa nhiều nơi bán: Shopee, TikTok Shop, Lazada, rồi các trang đặt phòng, khóa học, phần mềm. Họ không biết nơi khác có rẻ hơn không, hay bỏ lỡ flash sale, và không nhận lại đồng nào từ khoản hoa hồng affiliate mà mỗi đơn hàng sinh ra.
- **Nhà bán có website riêng** muốn có người bán hộ theo hoa hồng, nhưng chưa có chương trình affiliate. Tự xây việc ghi nhận đơn và trả hoa hồng thì quá sức với họ.
- **Sale** (người bán hàng online) muốn kiếm hoa hồng từ sản phẩm của các Nhà bán đó, nhưng không có chỗ lấy link và không có ai bảo đảm trả tiền.

Nền tảng giải quyết bằng năm trụ cột.

*Cho người mua:*
- **Dán link, nhận hoàn tiền:** dán link sản phẩm, biết ngay mua qua link này được hoàn bao nhiêu.
- **Săn deal "Deal chồng Deal":** Giá deal của Nhà bán, trừ thêm tiền hoàn.
- **So sánh giá:** tìm nơi bán có Giá sau hoàn thấp nhất.

*Kéo người mua về:*
- **Social Publisher:** Biên tập viên được gợi ý Sản phẩm xu hướng trong ngành mình phụ trách, viết review với AI hỗ trợ, rồi đăng lên Fan Page và Instagram sau khi được duyệt.

*Cho Nhà bán và Sale:*
- **Mạng affiliate trực tiếp:** Nhà bán đăng ký thẳng với nền tảng, báo đơn qua plugin hoặc API, rồi chọn nạp tiền trước hay đối soát hằng tháng. Sale lấy link để bán hàng và nhận hoa hồng sau khi Nhà bán đã thanh toán. Sản phẩm của Nhà bán cũng hiện trong app để người mua được hoàn tiền (§5.19).

Lúc ra mắt, nền tảng bắt đầu với TMĐT: Shopee, TikTok Shop và Lazada (§9.1). Nhưng nền tảng **không gắn cứng vào lĩnh vực nào**. Lĩnh vực, Nhà bán và Chương trình đều là dữ liệu khai báo trong CMS. Khi một ngành mới có chương trình affiliate, đội vận hành khai báo ngành đó rồi nối với hệ thống của Nhà bán qua một Bộ kết nối là đưa lên được. Nếu Nhà bán đi qua một Mạng affiliate đã có Bộ kết nối, việc này không cần phát hành phiên bản mới (§5.16, NFR-11). Cả năm trụ cột áp dụng cho mọi Lĩnh vực, trong phạm vi Năng lực Nhà bán cho phép.

Doanh thu đến từ hai nguồn: hoa hồng affiliate mà Chủ hệ thống nhận qua các tài khoản affiliate của mình, và Phí của Mạng trực tiếp (FR-94). Một phần hoa hồng, xác định theo Chính sách có hiệu lực, được ghi vào Sổ hoàn tiền của Thành viên; hoa hồng của Sale được ghi vào Sổ hoa hồng sale. Chủ hệ thống chuyển khoản hằng tháng theo Kỳ chi trả. Nền tảng **không phải ví điện tử**: Thành viên và Sale không nạp tiền, không chuyển tiền cho nhau, không thanh toán qua nền tảng. Số dư Tài khoản trả trước của Nhà bán trực tiếp chỉ dùng để trả cho đơn đi qua nền tảng, không rút và không chuyển được (FR-109).

Ngay từ đầu, đây là một hệ thống vận hành bởi nhiều người. Có CMS đa vai trò cho nội dung, deal, bài mạng xã hội, đối soát và chi trả. Có Dịch vụ chính sách riêng để thay đổi tỉ lệ hoàn tiền, thưởng giới thiệu, Phí và quy tắc thuế theo từng kỳ mà không phải sửa code. Mọi thao tác chạm tới tiền hoặc nội dung công khai đều cần người duyệt và được ghi vào Nhật ký kiểm toán.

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
- **Nhà bán trực tiếp (shop có website riêng):**
  - Tôi muốn có Sale bán hàng cho mình và chỉ trả tiền khi có đơn thật, mà không phải tự xây hệ thống affiliate.
  - Tôi muốn biết mỗi đơn tốn bao nhiêu, chọn trả trước hay trả theo tháng, và có hóa đơn.
- **Sale:**
  - Tôi muốn lấy link Sản phẩm để bán, thấy đơn của mình, và biết chắc mỗi đơn tôi nhận bao nhiêu, ngày nào được chi.
- **Đội vận hành (Chủ hệ thống và các vai trò CMS):**
  - Chúng tôi muốn nhiều người cùng vận hành nội dung, deal, bài mạng xã hội, đối soát và chi trả mà không giẫm chân nhau.
  - Chúng tôi muốn mọi đồng tiền đi ra đều có người xác minh, người phê duyệt và vết kiểm toán.
  - Chúng tôi muốn đổi chính sách hoàn tiền và giới thiệu theo từng kỳ mà không cần lập trình viên.

### 2.2 Không phải người dùng (bản phát hành đầu)

- Shop trên Sàn TMĐT muốn đăng sản phẩm lên nền tảng. Cổng Nhà bán chỉ dành cho Nhà bán trực tiếp có website riêng (§5.19).
- Người muốn dùng nền tảng như ví hoặc kênh thanh toán: nạp tiền, chuyển tiền cho người khác, thanh toán đơn.
- Affiliate/KOL bên ngoài muốn tạo link affiliate **dưới tài khoản của chính họ**. Mọi link đều mang mã tracking của Chủ hệ thống. Sale lấy Link sale dưới Mạng trực tiếp của nền tảng (§5.19), không dưới tài khoản riêng.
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

- **UJ-9. Chị Mai mở Mạng trực tiếp cho shop trà trên Haravan.**
  - **Bối cảnh:** chị Mai bán trà trên website riêng chạy Haravan, chưa có chương trình affiliate.
  - **Phụ thuộc:** ứng dụng Haravan của nền tảng đã phát hành (FR-104, §9.3 ĐK-15). Công tắc Tài khoản trả trước bật từ ngày ra mắt, và chỉ tắt khi có ý kiến pháp lý bất lợi (FR-91, FR-109, §9.3 ĐK-12). Cookie window chị Mai thấy là cookie window thực tế của ứng dụng Haravan, theo kết quả spike ở §13 Q33 (FR-102, FR-104).
  - **Diễn biến:**
    - Chị Mai đăng ký Cổng Nhà bán, khai website, giấy đăng ký kinh doanh và Ngành hàng. Quản lý Nhà bán trực tiếp sàng lọc, rồi Owner duyệt mở (FR-97).
    - Chị cài ứng dụng của nền tảng trên Haravan và chạy Kiểm tra tích hợp: click thử, đơn thử, hủy đơn thử. Mọi bước đều đạt (FR-107).
    - Chị tạo Chiến dịch: hoa hồng 10% Giá trị thuần, cookie window 30 ngày, thời hạn trả hàng 7 ngày nên Thời hạn khóa đơn là 14 ngày, bật tự duyệt (FR-99, FR-108).
    - Chị đã chọn Tài khoản trả trước lúc đăng ký. Sau khi Owner duyệt mở, chị quét VietQR nạp 5.000.000đ. Số dư trả trước cập nhật khi khoản nạp được khớp theo Mã nạp, và Cổng Nhà bán có chứng từ của lần nạp (FR-109, FR-111).
  - **Cao trào:** một đơn 500.000đ đến qua Link sale. Cổng Nhà bán hiện "Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ". Số tiền này được tạm giữ (FR-95, FR-109).
  - **Kết thúc:** hết 14 ngày không có hủy, đơn tự duyệt, và 60.000đ cùng thuế GTGT trên phí dịch vụ được trừ khỏi Số dư trả trước. Cuối tháng, hóa đơn GTGT của chị chỉ ghi phí dịch vụ; 50.000đ hoa hồng là khoản nền tảng thu để chuyển cho Sale (FR-95, FR-111).
  - **Ngoại lệ:** Số dư trả trước xuống dưới ngưỡng cảnh báo, chị Mai nhận cảnh báo. Chị chưa nạp thêm, phần còn dùng được không đủ tạm giữ cho một đơn mới, và Chiến dịch tự dừng. Link sale vẫn đưa người mua tới shop, nhưng click mới không được tính hoa hồng cho tới khi chị nạp tiền (FR-99, FR-109).

- **UJ-10. Vy làm Sale cho shop trà của chị Mai.**
  - **Bối cảnh:** Vy đã là Thành viên, có kênh TikTok review đồ uống.
  - **Diễn biến:**
    - Vy bấm "Đăng ký làm Sale" và khai Hồ sơ Sale: họ tên, kênh bán hàng là kênh TikTok, loại Sale cá nhân, Tài khoản nhận tiền dùng lại tài khoản đã khai. Vy đồng ý Điều khoản Sale (FR-100).
    - Trong Cổng Sale, Vy chọn một hộp trà 500.000đ và thấy "Bạn nhận 50.000đ mỗi đơn". Vy lấy Link sale và gắn vào video (FR-101).
    - Người xem bấm link, đi qua Điểm nhận click tới website của shop, rồi đặt hàng (FR-102).
  - **Cao trào:** Vy thấy đơn mới trong Cổng Sale ở trạng thái chờ duyệt, kèm ngày khóa đơn (FR-101, FR-113).
  - **Kết thúc:** đơn tự duyệt và được trừ vào Số dư trả trước của shop, nên Hoa hồng sale của Vy khả dụng ngay. Sau nhiều đơn trong tháng, tới thời điểm chốt của Kỳ chi trả, Sổ hoa hồng sale của Vy có 260.000đ Số dư khả dụng, từ ngưỡng 200.000đ trở lên. Vy đã khai số CCCD khi được nhắc trước Yêu cầu chi trả đầu tiên, nên hệ thống tự tạo Yêu cầu chi trả (FR-28, FR-100, FR-113).
  - **Ngoại lệ:**
    - Nếu shop dùng Hợp đồng đối soát và chưa trả hóa đơn tháng, Hoa hồng sale của Vy hiện *Chờ nhãn hàng thanh toán* và chưa vào Kỳ chi trả nào (FR-110, FR-113).
    - Vy tự mua một hộp trà qua Link sale của mình. Đơn không tính Hoa hồng sale. Đơn được tính như Vy mua qua app hoàn tiền, và Vy nhận Hoàn tiền đơn theo Chính sách hoàn tiền. Cổng Sale ghi lý do trên đơn (FR-112, FR-116).

- **UJ-11. Anh Tú xử lý một đơn bị hủy sai.**
  - **Bối cảnh:** anh Tú giữ Vai trò Quản lý Nhà bán trực tiếp. Shop trà của chị Mai hủy một đơn của Vy với lý do "trả hàng", nhưng người mua nói với Vy là đã nhận hàng.
  - **Diễn biến:**
    - Vy gửi Khiếu nại "đơn bị hủy sai" từ Cổng Sale. Khiếu nại về đơn của Mạng trực tiếp được chuyển cho Quản lý Nhà bán trực tiếp (FR-66, FR-67, FR-106).
    - Anh Tú xem lượt click theo `click_id`, postback lưu nguyên bản của đơn và lịch sử Trạng thái đơn (FR-103).
    - Anh Tú yêu cầu shop gửi bằng chứng trả hàng qua Cổng Nhà bán.
  - **Cao trào:** shop không gửi được bằng chứng. Anh Tú kết luận "Sale đúng" và đề xuất ghi lại đơn. Chị Mai nhận thông báo và có 7 ngày để phản đối kèm bằng chứng (FR-67).
  - **Kết thúc:** hết 7 ngày không có phản đối, Owner duyệt. Đơn được ghi lại, Tổng Nhà bán trả được trừ vào Số dư trả trước của shop, và Hoa hồng sale của Vy được ghi lại. Vy thấy kết luận trong luồng Khiếu nại (FR-67, FR-108).
  - **Ngoại lệ:** shop gửi được bằng chứng trả hàng. Anh Tú kết luận "Nhà bán đúng", Khiếu nại sang *Từ chối*, và Vy thấy lý do (FR-66).

## 3. Thuật ngữ

*Mọi phần sau dùng đúng các thuật ngữ này. Không dùng từ đồng nghĩa.*

**Nhà bán và link**
- **Lĩnh vực** — nhóm lớn của Nhà bán, có đặc thù riêng về Sản phẩm, Mô hình hoa hồng, tham số giá và vòng đời đơn. Lĩnh vực được **khai báo** trong CMS bằng Hồ sơ Lĩnh vực (FR-84). Không có Lĩnh vực nào viết cứng trong code. Ví dụ: TMĐT, Du lịch, Giáo dục, Phần mềm, và mọi ngành khai báo sau này. Một Lĩnh vực có nhiều Ngành hàng.
- **Hồ sơ Lĩnh vực** — bộ khai báo của một Lĩnh vực: lược đồ thuộc tính Sản phẩm, tham số tìm kiếm và giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị và Chính sách hoàn tiền mặc định (FR-84).
- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc, nhãn hoặc thông tin bắt buộc trên quảng cáo, và quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép* (FR-64, FR-84). Hồ sơ pháp lý khai ở cấp Lĩnh vực và ghi đè được ở cấp Ngành hàng.
- **Nhà bán** — doanh nghiệp bán Sản phẩm mà nền tảng có kênh affiliate để hoàn tiền. Mỗi Nhà bán thuộc một hoặc nhiều Lĩnh vực và có một hoặc nhiều Chương trình. Ví dụ: Shopee (TMĐT), Agoda (Du lịch), một nền tảng e-learning (Giáo dục). Nhà bán được thêm bằng cấu hình (FR-80).
- **Chương trình** — một Nhà bán đi qua một kênh affiliate cụ thể. Ví dụ: Trip.com trực tiếp và Trip.com qua Awin là hai Chương trình. Chương trình của Nhà bán trực tiếp thuộc Mạng trực tiếp và có thêm Chiến dịch (FR-99). Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85). Mọi cấu hình gắn với kênh affiliate (quy tắc hoa hồng, Trần hoa hồng, ánh xạ trạng thái, Tỉ giá quy đổi, thời hạn thu hồi) nằm ở Chương trình.
- **kênh affiliate** — Mạng affiliate, hoặc chương trình affiliate trực tiếp của một Nhà bán, nơi Chủ hệ thống có tài khoản publisher và nhận Hoa hồng. Mạng trực tiếp cũng là một kênh affiliate; ở đó chính Chủ hệ thống vận hành mạng (§5.19). Bản thân kênh affiliate không mang cấu hình riêng; mọi cấu hình nằm ở Chương trình.
- **Quyền hoàn tiền** — trạng thái của một Chương trình về việc được chia Hoa hồng cho người mua: *Cho phép* hoặc *Cấm*, kèm bằng chứng nếu có. Chương trình mới tạo mặc định *Cho phép*: đăng ký được làm affiliate của Chương trình là bật được hoàn tiền, không cần văn bản cho phép cashback. Admin vận hành đặt *Cấm* khi điều khoản của Chương trình cấm rõ. Chỉ *Cho phép* mới bật hoàn tiền (FR-85).
- **Bộ kết nối** — phần tích hợp với hệ thống của một kênh affiliate hoặc Nhà bán, theo giao diện chuẩn (FR-86). Có ba loại: Bộ kết nối Mạng affiliate (dùng chung cho mọi Nhà bán trên mạng đó), Bộ kết nối riêng của Nhà bán, và Bộ kết nối chung (chỉ cấu hình, không cần code). Mạng trực tiếp có thêm bốn loại Bộ kết nối, mỗi loại là một cách ghi nhận đơn: Postback S2S, plugin nền tảng web, Mã nhúng JavaScript, và xác nhận trong Cổng Nhà bán hoặc tải file (FR-86).
- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều Shop bán trên đó. Dữ liệu khởi tạo lúc ra mắt có ba Sàn TMĐT: Shopee, TikTok Shop, Lazada. Tiki là Nhà bán ứng viên: chỉ được cấu hình khi có Chương trình (§13 Q5).
- **Shop** — người bán trên một Sàn TMĐT. Mỗi Shop có mã của Nhà bán, thuộc đúng một Nhà bán, có trạng thái gỡ (FR-65) và giấy tờ nếu đã thu (FR-80).
- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, giá thời gian thực, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, deeplink tới trang cụ thể, postback… Năng lực được xác định ở cấp Chương trình, từ thao tác Bộ kết nối hỗ trợ và điều khoản cho phép. Năng lực Nhà bán quyết định tính năng nào hiện cho Nhà bán đó (FR-81).
- **Cửa hàng hoàn tiền** — trang riêng của mỗi Nhà bán, ghi mức hoàn tiền, điều kiện và thời gian duyệt, kèm nút đi tới Nhà bán qua Link hoàn tiền (FR-82).
- **Sản phẩm** — một mặt hàng hoặc dịch vụ cụ thể mà Nhà bán cung cấp: món hàng TMĐT, phòng khách sạn, tour, vé, khóa học… Sản phẩm được định danh bằng Nhà bán và mã của Nhà bán, kèm mã Shop nếu Nhà bán là Sàn TMĐT.
- **Ngành hàng** — nhóm phân loại Sản phẩm trong một Lĩnh vực, do CMS quản lý. Ví dụ: Công nghệ, Thời trang, Gia dụng (TMĐT); Khách sạn, Vé máy bay, Tour (Du lịch); Ngoại ngữ, Lập trình (Giáo dục). Ngành hàng có ánh xạ tới danh mục riêng của từng Nhà bán.
- **Link gốc** — URL Sản phẩm do người dùng dán vào, dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`). Link gốc cũng có thể là trang chủ hoặc một trang bất kỳ của Nhà bán.
- **Link hoàn tiền** — link affiliate do hệ thống sinh qua tài khoản affiliate của Chủ hệ thống. Link gắn Sub_id và mở được app Nhà bán nếu thiết bị đã cài app.
- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền hoặc Link sale để quy một đơn hàng về đúng Thành viên hoặc Bài đăng. Sub_id không chứa dữ liệu cá nhân. Có bốn loại Sub_id: Thành viên, Bài đăng, Khách (link của Khách, FR-8), và Sale (Link sale, FR-101).
- **Lượt chuyển đổi** — một lần hệ thống sinh Link hoàn tiền. Mỗi Lượt chuyển đổi lưu: ai, Sản phẩm nào, Chương trình nào, lúc nào, kênh truy cập nào, và Bài đăng nguồn nếu người dùng đến từ một Bài đăng (FR-8). Lượt chuyển đổi không phải đơn hàng; đơn hàng là Đơn ghi nhận.
- **Mạng affiliate** — bên trung gian cung cấp API sản phẩm, sinh link và báo cáo đơn cho một hoặc nhiều Nhà bán, thường ở nhiều Lĩnh vực. Ví dụ: AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads. Shopee Affiliate Open API và chương trình riêng của Nhà bán (ví dụ Agoda) được coi là kênh affiliate trực tiếp. Kênh affiliate trực tiếp khác Mạng trực tiếp: Mạng trực tiếp là mạng do chính nền tảng vận hành (§5.19).
- **Nguồn dữ liệu** — một nguồn cấu hình được để lấy thông tin Sản phẩm, giá, Deal hoặc Voucher cho một Nhà bán. Mỗi Nguồn dữ liệu có trạng thái sức khỏe, loại (API chính thức / feed / không chính thức) và trạng thái điều khoản kèm bằng chứng (NFR-12).

**Hoa hồng và hoàn tiền**
- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả Chủ hệ thống cho một Đơn ghi nhận. Với Nhà bán trực tiếp, Hoa hồng là Hoa hồng gốc, không gồm Phí (FR-95).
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
- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên, Bài đăng hoặc Sale qua Sub_id. Với Mạng trực tiếp, Sub_id đi qua `click_id` hoặc Mã sale (FR-112).
- **Đơn chưa quy được** — dòng đơn kênh affiliate báo về mà hệ thống không quy được cho Thành viên, Sale hay Bài đăng nào, hoặc có Hành động chuyển đổi không nằm trong tập Chương trình trả Hoa hồng (FR-21, FR-85). Đơn chưa quy được nằm trong danh sách để Kế toán xem.
- **Thời điểm đặt đơn** — thời điểm phát sinh Hành động chuyển đổi do kênh affiliate báo về, quy từ múi giờ khai cho Chương trình về múi giờ Asia/Ho_Chi_Minh (FR-85). Kênh không báo thì dùng thời điểm của Lượt chuyển đổi gốc. Thời điểm đặt đơn là mốc chọn phiên bản Chính sách hoàn tiền, Chính sách giới thiệu, Thưởng khuyến mại và Quyền hoàn tiền áp cho đơn.
- **Trạng thái đơn** — vòng đời của Đơn ghi nhận, gồm *Chờ duyệt*, *Bị gắn cờ*, *Đã duyệt*, *Đã hủy* và *Bị thu hồi*. Các chuyển trạng thái hợp lệ, kể cả chiều đi ngược, nằm ở FR-22.
- **Thu hồi toàn phần** và **điều chỉnh một phần** — hai cách kênh affiliate thay đổi Hoa hồng thực tế sau khi đơn Đã duyệt: lấy lại toàn bộ (đơn sang *Bị thu hồi*), hoặc đổi số tiền (đơn vẫn *Đã duyệt*). Mỗi cách sinh Bút toán riêng (FR-26).
- **Thời gian duyệt dự kiến** — khoảng thời gian thường gặp từ một mốc ngày của Mẫu vòng đời đơn tới khi kênh affiliate duyệt đơn, do Chương trình khai (FR-85).
- **Mẫu vòng đời đơn** — phần của Hồ sơ Lĩnh vực cho biết Đơn ghi nhận dùng những mốc ngày nào (ngày đặt, ngày bắt đầu dùng dịch vụ, ngày kết thúc dùng dịch vụ, ngày duyệt, ngày kênh trả tiền) và Thời gian duyệt dự kiến tính từ mốc nào. Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng. Mẫu vòng đời đơn cũng chỉ định mốc ngày dùng để chọn Chính sách, mặc định là ngày đặt. Chương trình ghi đè được Mẫu vòng đời đơn của Lĩnh vực (FR-85).

**Sổ hoàn tiền và chi trả**
- **Sổ hoàn tiền** — sổ ghi nhận các Bút toán của một Thành viên. Sổ hoàn tiền **không phải ví điện tử**: không nạp tiền, không chuyển giữa Thành viên, không thanh toán.
- **Sổ** — tên chung của Sổ hoàn tiền và Sổ hoa hồng sale. Thành viên có Hồ sơ Sale thì có hai Sổ. Mỗi Sổ có Số dư, Yêu cầu chi trả và Kỳ chi trả riêng (FR-28, FR-100).
- **Bút toán** — một dòng trong Sổ hoàn tiền. Bút toán không bao giờ bị sửa hay xóa (NFR-4). Mỗi Bút toán tham chiếu nguồn của nó (Đơn ghi nhận, Chính sách, Yêu cầu chi trả, Bút toán gốc).
  - **Loại Bút toán ghi có (số dương):** Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương; Hoa hồng sale, chỉ ở Sổ hoa hồng sale (FR-113). *Xóa nợ* là Bút toán dương bù một số dư âm (FR-26).
  - **Loại Bút toán ghi nợ (số âm):** Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản; Phí Sale, chỉ ở Sổ hoa hồng sale, dùng cho Phí phía Sale không trừ thẳng vào Hoa hồng sale của một đơn, ví dụ phí gói nâng cấp (FR-94).
  - **Khóa chi** — Bút toán âm sinh khi hệ thống tạo Yêu cầu chi trả ở thời điểm chốt của Kỳ chi trả, để số tiền yêu cầu ra khỏi Số dư khả dụng (FR-28). Bước kiến trúc được phép chọn cách biểu diễn tương đương.
  - **Bút toán đảo** — Bút toán cùng số tiền, ngược dấu, tham chiếu một Bút toán gốc. Hủy, tính lại, thu hồi, mở khóa chi đều dùng Bút toán đảo (FR-24).
  - **Trạng thái của Bút toán ghi có:** *chờ duyệt* hoặc *khả dụng*. Bút toán ghi nợ luôn ở trạng thái khả dụng.
- **Số dư chờ duyệt** — tổng các Bút toán ở trạng thái chờ duyệt.
- **Số dư khả dụng** — tổng có dấu của mọi Bút toán ở trạng thái khả dụng, gồm cả các Bút toán ghi nợ. Số dư khả dụng có thể âm sau thu hồi (FR-26).
- **Phải thu Thành viên** — phần âm của Số dư khả dụng, tức số tiền Thành viên đang nợ Chủ hệ thống sau thu hồi.
- **Đã chi** — tổng giá trị tuyệt đối của các Bút toán Chi trả, Khấu trừ thuế và Phí chuyển khoản của một Thành viên, đã trừ các Bút toán đảo của chúng. Đã chi bằng tổng số tiền các Yêu cầu chi trả đã chuyển.
- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Chỉ có một mốc: Chủ hệ thống đã nhận tiền của kênh affiliate cho chính Đơn ghi nhận nguồn, tức Kế toán đã đánh dấu đơn đó là đã được trả khi đối soát (FR-23, FR-25). Bút toán không có Đơn ghi nhận nguồn (ví dụ Điều chỉnh) khả dụng khi được duyệt.
- **Kỳ đối soát** — một đợt kênh affiliate thanh toán cho một Chương trình: danh sách Đơn ghi nhận, đơn nào đã được kênh trả, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết và chênh lệch còn lại. Kế toán đối soát hằng tháng với báo cáo đơn của kênh (FR-23).
- **Tỉ giá quy đổi** — tỉ giá dùng để quy Hoa hồng bằng ngoại tệ sang VND. Tỉ giá có phiên bản, có nguồn cấu hình theo Chương trình, và do Kế toán quản lý (FR-24).
- **Sổ cái Chủ hệ thống** — sổ kép của Chủ hệ thống, đối ứng với mọi Bút toán của Thành viên, có các tài khoản Phải thu kênh, Phải trả Thành viên, Phải thu Thành viên, Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4). Mạng trực tiếp thêm các tài khoản Tiền trả trước của Nhà bán trực tiếp, Phải thu Nhà bán trực tiếp, Phải trả Sale, Doanh thu Phí, Thuế GTGT đầu ra phải nộp, Tiền chưa xác định, Phải trả Nhà bán trực tiếp và Tiền Nhà bán trả thừa.
- **Tài khoản nhận tiền** — thông tin ngân hàng Thành viên khai báo: tên ngân hàng, số tài khoản, tên chủ tài khoản. Đây là dữ liệu cá nhân nhạy cảm. Sale khai Tài khoản nhận tiền riêng trong Hồ sơ Sale, mặc định dùng lại tài khoản của Thành viên (FR-100).
- **Kỳ chi trả** — chu kỳ chi tiền cho Thành viên và Sale, cấu hình được; mặc định hằng tháng, **ngày chốt** là ngày 15 và **ngày chi** là ngày 20. **Thời điểm chốt** là cuối ngày chốt. Kỳ chi ngày 20 gồm các Bút toán đã khả dụng tính tới thời điểm chốt (FR-28).
- **Yêu cầu chi trả** — yêu cầu chi toàn bộ Số dư khả dụng của một Thành viên về Tài khoản nhận tiền trong một Kỳ chi trả. Hệ thống tự tạo Yêu cầu chi trả ở thời điểm chốt cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Thành viên không tạo Yêu cầu chi trả (FR-28).
- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh của cùng một Kỳ chi trả, gom lại để phê duyệt và chuyển khoản cùng lúc.
- **Hoàn tất** — trạng thái cuối của một Yêu cầu chi trả, khi giao dịch đã khớp sao kê ngân hàng (FR-90).
- **Bị hoàn trả** — trạng thái của một Yêu cầu chi trả đã chuyển mà ngân hàng trả tiền về sau đó (FR-29).
- **Sự cố chi trả** — bản ghi một lỗi chuyển khoản do vận hành (sai người nhận, sai số tiền), có người chịu trách nhiệm và số tổn thất (FR-29).

**Chính sách và giới thiệu**
- **Chính sách** — bộ quy tắc có phiên bản, có Kỳ hiệu lực, quyết định tiền ghi cho Thành viên và Sale, Phí thu của Nhà bán trực tiếp và Sale, và thuế khấu trừ khi chi trả. Dịch vụ chính sách quản lý năm loại: **Chính sách hoàn tiền**, **Thưởng khuyến mại** (FR-32), **Chính sách giới thiệu**, **Chính sách phí** và **Chính sách thuế**. Cả năm loại dùng chung phiên bản, Kỳ hiệu lực, mô phỏng và phê duyệt (FR-34 đến FR-36).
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
- **Chính sách phí** — loại Chính sách quy định Phí mà nền tảng thu của Nhà bán trực tiếp và của Sale, cùng tham số chi trả và Phí chuyển khoản của mọi Yêu cầu chi trả. Mỗi quy tắc phí khai bên chịu phí, sự kiện tính phí, cách tính, cơ sở tính, giới hạn, phạm vi và cờ "hoàn được" (FR-94).
- **Phí** — một khoản tiền tính theo một quy tắc của Chính sách phí. *Phí phía Nhà bán* cộng vào số Nhà bán trực tiếp trả. *Phí phía Sale* trừ vào Hoa hồng gốc khi tính Hoa hồng sale, hoặc ghi bằng Bút toán Phí Sale. Phí chuyển khoản là Phí của sự kiện chi trả (FR-29, FR-94).
- **Phí không gắn đơn** — Phí phía Nhà bán không tính trên một đơn cụ thể: Phí thuê bao, Phí mở tài khoản hoặc tích hợp, Phí hiển thị nổi bật, Phí tối thiểu tháng, Phí trả chậm, và Phí theo bậc tính theo sản lượng của kỳ (FR-94, FR-109, FR-111).
- **Tham số chi trả** — phần của Chính sách phí giữ ngưỡng chi trả cho Thành viên và cho Sale. Tham số chi trả không phải quy tắc phí (FR-28, FR-94).
- **Chính sách thuế** — loại Chính sách quy định khấu trừ thuế khi chi trả, theo Loại người nhận, loại thuế, tỉ lệ, ngưỡng, cơ sở tính và Kỳ hiệu lực. Mặc định không khấu trừ (FR-96).
- **Loại người nhận** — phân loại người nhận tiền dùng trong Chính sách thuế: Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp (FR-96). Loại người nhận của Sale lấy từ loại Sale trong Hồ sơ Sale; loại hộ kinh doanh và doanh nghiệp chỉ áp sau khi Kế toán kiểm mã số thuế (FR-100).

**Mạng affiliate trực tiếp**
- **Mạng trực tiếp** — kênh affiliate do chính nền tảng vận hành, tên đầy đủ là "Mạng trực tiếp của nền tảng". Nhà bán trực tiếp trả Hoa hồng gốc và Phí cho Chủ hệ thống. Chủ hệ thống chi Hoa hồng sale cho Sale, hoặc chia tiền hoàn cho Thành viên theo Chính sách hoàn tiền (§5.19). Mạng trực tiếp khác kênh affiliate trực tiếp: kênh affiliate trực tiếp là chương trình affiliate riêng của một Nhà bán bên ngoài, ví dụ Shopee Affiliate Open API.
- **Doanh thu của nền tảng** (trên một đơn của Mạng trực tiếp) — Tổng Nhà bán trả trừ Hoa hồng sale. Với đơn có Sale, đó là Phí phía Nhà bán cộng Phí phía Sale. Với đơn không có Sale, đó là Hoa hồng gốc cộng Phí phía Nhà bán `[ASSUMPTION]`. Nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên phần này; Hoa hồng sale là khoản thu để chuyển cho Sale, ghi vào Phải trả Sale (FR-95, FR-111).
- **Nhà bán trực tiếp** — Nhà bán có website riêng, chưa có chương trình affiliate, đăng ký thẳng với nền tảng qua Cổng Nhà bán. Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80) và có một Chương trình thuộc Mạng trực tiếp (FR-97). Nhà bán trực tiếp không phải Shop. Nhà bán sau này tham gia mạng khác vẫn là Nhà bán trực tiếp; trùng lặp giữa các mạng được xử lý bằng tham số `channel` (FR-102).
  - Trạng thái hợp đồng của Nhà bán trực tiếp có thêm *Đang chuyển*, khi đổi hình thức thu tiền (FR-119), và *Đang chấm dứt*, từ ngày chấm dứt tới Ngày quyết toán (FR-120).
- **Cổng Nhà bán** — ứng dụng web để người dùng của Nhà bán trực tiếp quản lý tích hợp, Chiến dịch, đơn, Tài khoản trả trước hoặc Hợp đồng đối soát, hóa đơn (FR-98).
- **Tài khoản Cổng Nhà bán** — tài khoản đăng nhập Cổng Nhà bán, thuộc đúng một Nhà bán trực tiếp, tách khỏi tài khoản Thành viên và Tài khoản quản trị (§4.4, FR-98).
- **Kế toán, Kế toán công nợ và Kế toán Nhà bán** — ba vai trò khác nhau. Kế toán và Kế toán công nợ là Vai trò CMS của Chủ hệ thống (§4.2). Kế toán Nhà bán là người dùng Cổng Nhà bán của một Nhà bán trực tiếp (§4.4).
- **Chiến dịch** — phần đang chạy trong Chương trình của một Nhà bán trực tiếp: Sản phẩm hoặc Ngành hàng tham gia, quy tắc hoa hồng, cookie window, thời hạn trả hàng, Kỳ hiệu lực, Sale được tham gia. Một Chương trình có một hoặc nhiều Chiến dịch (FR-99).
- **Sale** — Thành viên có Hồ sơ Sale đã được duyệt, quảng bá Sản phẩm của Nhà bán trực tiếp bằng Link sale hoặc Mã sale để nhận Hoa hồng sale. Sale là trạng thái của Thành viên và dùng chung tài khoản Thành viên, không phải loại tài khoản riêng `[ASSUMPTION]` (FR-100).
- **Hồ sơ Sale** — thông tin Thành viên khai để làm Sale: họ tên, liên hệ, Tên hiển thị của Sale, loại Sale (cá nhân, hộ kinh doanh, doanh nghiệp), Số định danh của Sale, kênh bán hàng, Tài khoản nhận tiền của Sale, đồng ý Điều khoản Sale. Hồ sơ Sale có các trạng thái *Chờ duyệt*, *Đã duyệt*, *Bị từ chối*, *Tạm khóa*, *Khóa vĩnh viễn* và *Đã đóng*, và có sẵn trường trạng thái eKYC, mặc định không dùng (FR-100).
- **Tên hiển thị của Sale** — tên Sale chọn để Nhà bán trực tiếp thấy, không phải họ tên (FR-98, FR-100).
- **Số định danh của Sale** — số CCCD hoặc mã số thuế cá nhân do Sale cá nhân tự khai, hoặc mã số thuế của Sale hộ kinh doanh và Sale doanh nghiệp. Đây là khai số, không phải eKYC. Số định danh dùng để lập bảng kê thuế và tính ngưỡng năm theo người. Đây là dữ liệu nhạy cảm (FR-96, FR-100, NFR-5).
- **Hạng sale** — nhóm Sale do Quản lý Nhà bán trực tiếp gán, dùng làm phạm vi của Chính sách phí và của Chiến dịch (FR-94, FR-99, FR-100).
- **Cổng Sale** — khu vực dành cho Sale trong web cho Thành viên: lấy Link sale và Mã sale, xem lượt click và đơn, xem Sổ hoa hồng sale (FR-101).
- **Link sale** — link hệ thống sinh cho một Sale tới một Sản phẩm hoặc trang của Nhà bán trực tiếp, hoặc tới Sản phẩm của một Chương trình có cờ "Cho Sale lấy link" (FR-85). Link sale mang Sub_id loại Sale (FR-101).
- **Mã sale** — mã giảm giá do Nhà bán trực tiếp tạo trên website của mình và gán cho đúng một Sale trong Cổng Nhà bán. Đơn dùng Mã sale được quy về Sale đó (FR-101, FR-102).
- **Đơn tự mua** — đơn qua Link sale hoặc Mã sale của một Sale mà người mua là chính Sale đó, nhận diện bằng cùng tài khoản, cùng số điện thoại hoặc cùng Tài khoản nhận tiền. Đơn tự mua không tính Hoa hồng sale mà được tính như đơn Thành viên mua qua app hoàn tiền (FR-112, FR-116).
- **Điểm nhận click** — địa chỉ của nền tảng mà mọi Link sale và Link hoàn tiền tới Nhà bán trực tiếp đi qua. Điểm nhận click ghi lượt click, cấp `click_id`, rồi chuyển hướng 302 tới trang của Nhà bán (FR-102).
- **`click_id`** — mã duy nhất của một lượt click qua Điểm nhận click, gắn vào URL trang đích. Từ `click_id`, hệ thống truy ra Sub_id, Chiến dịch, Sản phẩm và thời điểm click. `click_id` không chứa dữ liệu cá nhân (FR-102).
- **Cookie window** — số ngày tối đa từ lượt click tới Thời điểm đặt đơn để đơn được tính Hoa hồng gốc. Cookie window khai theo Chiến dịch; mặc định 30 ngày, trần 90 ngày (FR-99, FR-102).
- **Postback** — lời gọi từ máy chủ tới máy chủ, báo một Hành động chuyển đổi hoặc một thay đổi của đơn, kèm mã đơn và `click_id` hoặc Sub_id. Mọi postback phải được xác thực (FR-86, FR-103).
- **Kiểm tra tích hợp** — công cụ trong Cổng Nhà bán chạy lượt click thử, đơn thử và đổi trạng thái thử qua đúng cách ghi nhận đơn đang dùng, rồi báo từng bước đạt hay không (FR-107).
- **Thời hạn khóa đơn** — số ngày từ Thời điểm đặt đơn tới khi một Đơn ghi nhận của Mạng trực tiếp bị khóa. Mặc định bằng thời hạn trả hàng của Chiến dịch cộng 7 ngày, trần 90 ngày. Trước khi khóa, Nhà bán trực tiếp hủy hoặc sửa được đơn; sau khi khóa, chỉ điều chỉnh bằng Giao dịch bù trừ (FR-108). Mốc 90 ngày là mốc khóa cứng, kể cả khi cờ tự duyệt tắt; ngoại lệ là đơn *Bị gắn cờ* và đơn từ Mã nhúng (FR-105, FR-108).
- **Giao dịch bù trừ** — khoản điều chỉnh riêng cho một đơn đã khóa, có người duyệt. Giao dịch bù trừ đổi số Nhà bán trực tiếp phải trả, và khi cần thì sinh Bút toán Điều chỉnh cho Sale hoặc Thành viên (FR-108). *Giao dịch bù trừ do nền tảng khởi tạo* là Giao dịch bù trừ do Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp đề xuất, không do Nhà bán yêu cầu, ví dụ khi đơn bị xác nhận gian lận (FR-108, FR-112).
- **Đang tranh chấp** — nhãn của một đơn đã khóa khi có đề xuất Giao dịch bù trừ chưa kết luận. Bút toán bị ảnh hưởng chưa chi thì không vào Kỳ chi trả (FR-108).
- **Hoa hồng gốc** — số tiền Nhà bán trực tiếp trả cho một Đơn ghi nhận theo quy tắc hoa hồng của Chiến dịch, chưa gồm Phí. Hoa hồng gốc là Hoa hồng thực tế của đơn Mạng trực tiếp (FR-95).
- **Tổng Nhà bán trả** — Hoa hồng gốc cộng Phí phía Nhà bán của một đơn. Đây là "tổng chi phí mỗi đơn" mà Nhà bán trực tiếp thấy (FR-95).
- **Hoa hồng sale** — Hoa hồng gốc trừ Phí phía Sale, tức số Sale nhận ròng cho một đơn. Hoa hồng sale không bao giờ âm và được ghi thành Bút toán Hoa hồng sale (FR-95, FR-113).
- **Sổ hoa hồng sale** — sổ Bút toán của một Sale, tách khỏi Sổ hoàn tiền của cùng Thành viên vì khác loại thu nhập và khác Chính sách thuế `[ASSUMPTION]`. Sổ hoa hồng sale theo đúng quy tắc của Sổ hoàn tiền: Bút toán, Số dư chờ duyệt, Số dư khả dụng, Khóa chi, Yêu cầu chi trả, Kỳ chi trả. Ở §5.7, các quy tắc viết cho Thành viên và Sổ hoàn tiền cũng áp cho Sale và Sổ hoa hồng sale, trừ khi ghi khác (FR-113).
- ***Chờ nhãn hàng thanh toán*** — trạng thái hiển thị của Bút toán Hoa hồng sale khi đơn đã sang *Đã duyệt* nhưng Chủ hệ thống chưa nhận tiền của Nhà bán trực tiếp cho đơn đó. Tên trạng thái giữ theo quyết định ngày 2026-11-26; "nhãn hàng" ở đây là Nhà bán trực tiếp (FR-113).
- **Tài khoản trả trước** — tiền Nhà bán trực tiếp nạp trước để trả cho các đơn của mình, nạp bằng chuyển khoản hoặc VietQR có Mã nạp. Mỗi lần nạp có chứng từ nạp tiền; hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng (FR-111). Tiền này không rút được, không chuyển được cho bên khác, chỉ được hoàn khi chấm dứt hợp đồng hoặc khi chuyển sang Hợp đồng đối soát (FR-119, FR-120). Không gọi là "ví" (FR-109). Công tắc Tài khoản trả trước bật từ ngày ra mắt (FR-91).
- **Số dư trả trước** — số tiền còn lại của Tài khoản trả trước, gồm phần *tạm giữ* cho đơn chưa khóa và phần *còn dùng được* (FR-109).
- **Mã nạp** — mã riêng của mỗi Nhà bán trực tiếp, ghi trong nội dung chuyển khoản để hệ thống tự khớp khoản nạp (FR-109).
- **Hợp đồng đối soát** — hình thức thu tiền trả sau: hằng tháng hệ thống lập hóa đơn cho các đơn đã khóa, Nhà bán trực tiếp thanh toán trong hạn (FR-110).
- **Hạn mức công nợ** — số tiền tối đa mà Nhà bán trực tiếp dùng Hợp đồng đối soát được nợ, gồm hóa đơn chưa thanh toán và đơn chưa lập hóa đơn. Vượt hạn mức thì Chiến dịch tự dừng (FR-110).
- **Phải thu Nhà bán trực tiếp** — số tiền Nhà bán trực tiếp còn nợ Chủ hệ thống: hóa đơn chưa thanh toán, Phí chưa thu, và phần thiếu khi Số dư trả trước không đủ tạm giữ cho đơn. Phần thiếu được ghi dự tính lúc tạm giữ, và chốt lúc đơn Đã duyệt (FR-109, FR-110).
- **Tiền Nhà bán trả thừa** — phần Nhà bán trực tiếp trả vượt số phải trả. Phần này được trừ vào hóa đơn kế tiếp, hoặc được hoàn theo FR-118 (FR-111).
- **Đối chiếu tiền vào** — việc khớp sao kê của tài khoản nhận tiền nạp với khoản nạp và thanh toán đã ghi, có người thứ hai duyệt file sao kê (FR-117).
- **Yêu cầu hoàn tiền cho Nhà bán trực tiếp** — yêu cầu chuyển tiền ra cho Nhà bán trực tiếp hoặc người đã chuyển nhầm, đi qua luồng chi có tách quyền và đối chiếu sao kê (FR-118).
- **Ngày quyết toán** — ngày hệ thống lập hóa đơn hoặc bảng kê cuối và hoàn số dư cho một Nhà bán trực tiếp đã chấm dứt hợp đồng (FR-120).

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
- **Bài đăng** — bài review Sản phẩm soạn trong CMS để đăng lên một Kênh MXH. Bài đăng đi qua luồng duyệt.
- **Ngành phụ trách** — Ngành hàng (có thể giới hạn theo Nhà bán) được giao cho một Biên tập viên để soạn Bài đăng.
- **Điểm xu hướng** — điểm hệ thống tính cho một Sản phẩm trong Ngành hàng của nó, từ tín hiệu bán hàng của Nhà bán và hiệu quả trên nền tảng.
- **Sản phẩm xu hướng** — Sản phẩm có Điểm xu hướng cao trong một Ngành hàng, được gợi ý cho Biên tập viên.
- **Thời gian nghỉ đăng lại** — số ngày sau một Bài đăng mà cùng Sản phẩm không được tự gợi ý lại cho cùng Kênh MXH, trừ khi có lý do gợi ý lại (FR-79).
- **Kênh MXH** — một Fan Page Facebook, tài khoản Instagram Business hoặc tài khoản TikTok đã kết nối với CMS.
- **Nhãn bắt buộc** — nhãn hệ thống tự gắn vào Bài đăng, không xóa được: nhãn quảng cáo và tiếp thị liên kết, và nhãn AI khi có AI tham gia viết (FR-52).
- **Trang link Instagram** — trang trên web gom link của các Bài đăng Instagram đang chạy, đặt ở bio của Kênh MXH Instagram. Mỗi mục mang mã Bài đăng và Sub_id riêng (FR-53).
- **kênh thông báo** — Zalo, Telegram, Web Push, email hoặc SMS mà Thành viên dùng để nhận thông báo (FR-57).
- **kênh truy cập** — web hoặc PWA để người dùng vào nền tảng.
- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền, đơn bị hủy sai, bị gắn cờ sai hoặc chi trả có vấn đề (FR-66). Sale và người dùng Cổng Nhà bán cũng gửi được Khiếu nại, với các loại riêng (FR-66, FR-98).
- **Cờ gian lận** — đánh dấu trên một Thành viên hoặc một Đơn ghi nhận, do kênh affiliate, quy tắc của hệ thống (FR-70, FR-71) hoặc Kiểm soát rủi ro gắn. Cờ chặn chi hay chỉ chấm điểm rủi ro tùy mức (FR-70).
- **Yêu cầu gỡ** — yêu cầu gỡ một Sản phẩm, Deal, link hoặc Bài đăng, đến từ cơ quan chức năng, Nhà bán hoặc chủ sở hữu quyền.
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

Hệ thống có bốn nhóm tác nhân:
- **Người dùng cuối** dùng web và PWA.
- **Người dùng Cổng Nhà bán** làm việc cho một Nhà bán trực tiếp (§4.4).
- **Tài khoản quản trị** làm việc trong CMS, mỗi tài khoản giữ một hoặc nhiều Vai trò.
- **Hệ thống bên ngoài**, gồm hệ thống cung cấp dữ liệu, sinh link, báo cáo đơn, nhận thông báo và nhận bài đăng.

### 4.1 Người dùng cuối

| Tác nhân | Mô tả | Làm được | Không làm được |
|---|---|---|---|
| **Khách** | Người truy cập chưa đăng nhập | Dán Link gốc và xem Hoàn tiền dự kiến; xem Deal, kết quả So sánh giá, Lịch sử giá, Voucher; đọc trang tĩnh | Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền `[ASSUMPTION: link Khách bấm mang Sub_id loại khách, không gắn với Thành viên nào, nên Khách không được hoàn tiền (FR-8)]` |
| **Thành viên** | Người đã đăng ký và xác thực. Tài khoản nhận tiền được khai lúc đăng ký hoặc trước Yêu cầu chi trả đầu tiên, theo cấu hình (FR-2) | Mọi quyền của Khách; nhận Link hoàn tiền; xem Sổ hoàn tiền, lịch sử hoàn tiền theo từng đơn và Đơn ghi nhận; nhận chi trả tự động theo Kỳ chi trả; đặt Cảnh báo giá; gửi Khiếu nại; quản lý thông báo; dùng Mã giới thiệu | Nạp tiền, chuyển tiền cho Thành viên khác; tự tạo Yêu cầu chi trả (hệ thống tự tạo theo Kỳ chi trả, FR-28) |
| **Người giới thiệu** | Thành viên có ít nhất một Người được giới thiệu. Đây là trạng thái của Thành viên, không phải loại tài khoản riêng | Xem danh sách Người được giới thiệu (ẩn danh một phần), Thưởng giới thiệu, và Chính sách giới thiệu đang áp dụng | Xem đơn chi tiết hoặc dữ liệu cá nhân của Người được giới thiệu |
| **Sale** | Thành viên có Hồ sơ Sale đã được duyệt (FR-100). Đây là trạng thái của Thành viên, không phải loại tài khoản riêng `[ASSUMPTION]` | Mọi quyền của Thành viên; lấy Link sale và Mã sale của Chiến dịch đang chạy; xem lượt click, đơn và Hoa hồng sale của mình; nhận chi Hoa hồng sale tự động theo Kỳ chi trả (FR-101, FR-113) | Xem dữ liệu cá nhân người mua; lấy link của Chương trình sàn khi cờ "Cho Sale lấy link" tắt (FR-85); tự tạo Yêu cầu chi trả; nhận Hoa hồng sale cho đơn tự mua (FR-112) |
| **Khán giả MXH** | Người xem Bài đăng trên Facebook, Instagram hoặc TikTok mà không vào web | Bấm link trong Bài đăng (đi thẳng sang Nhà bán, hoặc về trang Sản phẩm trên web) | — (không có tài khoản) |

### 4.2 Vai trò CMS

CMS hỗ trợ nhiều Tài khoản quản trị làm việc cùng lúc. Một người có thể giữ nhiều Vai trò. Super Admin có thể tạo Vai trò tùy chỉnh từ danh mục Quyền, trừ Vai trò chứa Quyền tài chính (FR-61). Dưới đây là các Vai trò mặc định.

| Vai trò | Trách nhiệm chính | Ghi chú |
|---|---|---|
| **Chủ hệ thống (Owner)** | Sở hữu các tài khoản affiliate và tài khoản ngân hàng chi trả. Phê duyệt Lô chi trả, phê duyệt Chính sách, xem toàn bộ báo cáo tài chính | Luôn có ít nhất một Tài khoản quản trị giữ Vai trò này. Không thể tự xóa Vai trò này của chính mình. Chỉ Owner hiện tại gán hoặc gỡ được Vai trò này (FR-59) |
| **Super Admin** | Cấu hình hệ thống, quản lý Tài khoản quản trị và Vai trò (trừ Vai trò Owner và Vai trò có Quyền tài chính, FR-59), quản lý tích hợp và khóa API, Kênh MXH | `[ASSUMPTION: Super Admin không có quyền phê duyệt chi trả, để tách quyền cấu hình khỏi quyền chi tiền]` |
| **Admin vận hành** | Duyệt Bài đăng; quản lý Nhà bán, Lĩnh vực, Ngành hàng; quản lý Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh; gỡ bài; xử lý Yêu cầu gỡ; khóa hoặc mở Thành viên khi có cờ gian lận | Plan cũng giao cho vai trò này "duyệt rút tiền". PRD chuyển quyền đó sang luồng Kế toán xác minh → Chủ hệ thống phê duyệt (FR-29) `[ASSUMPTION]` |
| **Biên tập viên** | Xem Sản phẩm xu hướng của Ngành phụ trách; soạn và sửa Bài đăng; đề xuất Deal và Sản phẩm nổi bật; soạn nội dung trang tĩnh | Không tự đăng và không tự duyệt bài của mình. Có thể là cộng tác viên bên ngoài với phạm vi giới hạn (xem §13 Q14) |
| **Kế toán / Đối soát** | Xem đối soát Đơn ghi nhận theo Sub_id; xác minh Yêu cầu chi trả; thực hiện chuyển khoản và ghi mã giao dịch; đề xuất Bút toán Điều chỉnh; soạn Chính sách thuế; xuất báo cáo tài chính và thuế | Tài khoản đã xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó (nguyên tắc tách quyền bên dưới) |
| **Quản lý chính sách** `[ASSUMPTION: vai trò mới, không có trong plan]` | Soạn, mô phỏng và gửi duyệt các phiên bản Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu và Chính sách phí | Chính sách chỉ có hiệu lực sau khi Chủ hệ thống phê duyệt |
| **Chăm sóc khách hàng (CSKH)** `[ASSUMPTION: vai trò mới]` | Tra cứu Thành viên (Tài khoản nhận tiền bị che), xử lý Khiếu nại, đề xuất ghi nhận đơn thủ công, trả lời Thành viên | Không sửa Sổ hoàn tiền trực tiếp; mọi đề xuất đi qua Kế toán |
| **Kiểm soát rủi ro** `[ASSUMPTION: vai trò mới]` | Xem cảnh báo gian lận, gắn hoặc gỡ cờ, tạm khóa Thành viên, đề xuất khóa vĩnh viễn (cần Owner duyệt, FR-72), cấu hình quy tắc phát hiện | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ. Khi đó tài khoản đã gỡ cờ một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72) |
| **Người xem báo cáo** | Chỉ xem dashboard và báo cáo, đã ẩn dữ liệu cá nhân | Dành cho cố vấn hoặc nhà đầu tư |
| **Quản lý Nhà bán trực tiếp** `[ASSUMPTION: vai trò mới cho §5.19]` | Sàng lọc và đề xuất mở Nhà bán trực tiếp; rà Chiến dịch; duyệt Hồ sơ Sale và gán Hạng sale; hỗ trợ Kiểm tra tích hợp; xử lý tranh chấp đơn và Khiếu nại về đơn của Mạng trực tiếp; xử lý Khiếu nại của Nhà bán trực tiếp; đề xuất Giao dịch bù trừ; xác minh đổi tài khoản nhận hoàn của Nhà bán; gỡ Link sale | Không thao tác tiền của Tài khoản trả trước hay hóa đơn. Mở Nhà bán vẫn cần Owner duyệt (FR-88) |
| **Kế toán công nợ** `[ASSUMPTION: vai trò mới cho §5.19]` | Nhập sao kê tài khoản nhận tiền nạp; khớp khoản nạp và thanh toán của Nhà bán trực tiếp; lập và gửi hóa đơn; theo dõi Phải thu Nhà bán trực tiếp; đề xuất Hạn mức công nợ, chuyển hình thức thu tiền và Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-117 đến FR-119) | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ. Tài khoản đề xuất không tự duyệt đề xuất của mình |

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
| Đề xuất thay đổi cấu hình tài chính (§4.2) | | | ◐ ánh xạ trạng thái | | ◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, ngưỡng tự duyệt Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi | ◐ quy tắc hoa hồng | | | |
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
| Soạn Chính sách (trừ Chính sách thuế, xem ma trận bổ sung) | ✔ | | | | | ✔ | | | |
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

**Ma trận Quyền bổ sung cho Mạng trực tiếp** (§5.19). Hai Vai trò Quản lý Nhà bán trực tiếp và Kế toán công nợ không có Quyền nào ở ma trận trên `[ASSUMPTION]`; Quyền của họ chỉ nằm ở bảng này. Biên tập viên không có Quyền nào ở bảng này.

| Quyền | Owner | Super Admin | Admin VH | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC | QL Nhà bán TT | KT công nợ |
|---|---|---|---|---|---|---|---|---|---|---|
| Sàng lọc Nhà bán trực tiếp và đề xuất mở (FR-97) | ✔ | | ✔ | | | | | | ✔ | |
| Duyệt mở Nhà bán trực tiếp (FR-88, FR-97) | ✔ | | | | | | | | | |
| Xem Đơn ghi nhận của Mạng trực tiếp (FR-112) | ✔ | | | ✔ | | ◐ theo Sale, khi xử lý Khiếu nại | ✔ | | ✔ | ✔ |
| Rà, tạm dừng Chiến dịch; xử lý tranh chấp đơn và Khiếu nại về đơn của Mạng trực tiếp (FR-67, FR-99, FR-106) | ✔ | | | | | | | | ✔ | |
| Xử lý Khiếu nại của Nhà bán trực tiếp (FR-66, FR-98) | ✔ | | | | | | | | ✔ | ◐ về Phí và hóa đơn |
| Duyệt Hồ sơ Sale có cờ, gán Hạng sale (FR-100) | ✔ | | | | | | | | ◐ đổi Hạng sale có khác Phí cần Owner duyệt (§4.2) | |
| Tạm khóa, mở tạm khóa Sale (FR-100) | ✔ | | | | | | ✔ | | ✔ | |
| Khóa vĩnh viễn Sale (FR-72, FR-100) | ◐ duyệt | | | | | | ◐ đề xuất | | ◐ đề xuất | |
| Xem Số định danh của Sale đầy đủ (FR-100, NFR-5) | ✔ | | | ◐ khi xử lý chi trả và lập bảng kê | | | | | | |
| Bật, tắt cờ "Cho Sale lấy link" của Chương trình (FR-85) | ✔ | | | | | | | | | |
| Đề xuất Giao dịch bù trừ (FR-108) | | | | | | | ◐ do nền tảng khởi tạo | | ✔ | |
| Duyệt Giao dịch bù trừ (FR-108) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | | | ◐ dưới ngưỡng tự duyệt Giao dịch bù trừ (§4.2), không phải người đề xuất; không duyệt Giao dịch bù trừ do nền tảng khởi tạo |
| Nhập sao kê tài khoản nhận tiền nạp (FR-117) | | | | | | | | | | ✔ |
| Duyệt file sao kê tiền vào (FR-117) | ◐ không phải tài khoản đã nhập | | | | | | | | | ◐ không phải tài khoản đã nhập |
| Khớp tay khoản nạp và thanh toán; xác nhận khớp tay (FR-109, FR-111) | ◐ xác nhận | | | | | | | | | ◐ khớp tay; xác nhận khoản do tài khoản khác khớp |
| Đề xuất / duyệt đảo khớp khoản nạp (FR-109) | ◐ duyệt | | | | | | | | | ◐ đề xuất |
| Lập, gửi hóa đơn (FR-111) | ✔ | | | | | | | | | ✔ |
| Đề xuất Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-110, FR-118, FR-119) | | | | | | | | | | ✔ |
| Duyệt Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-110, FR-118, FR-119) | ◐ không duyệt đề xuất của chính tài khoản mình | | | | | | | | | |
| Ghi Đã chuyển Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118) | ◐ không phải tài khoản đã duyệt | | | | | | | | | ◐ không phải tài khoản đã duyệt |
| Xác minh đổi tài khoản nhận hoàn của Nhà bán trực tiếp (FR-98) | | | | | | | | | ✔ | |
| Đề xuất / duyệt chấm dứt hợp đồng Nhà bán trực tiếp (FR-120) | ◐ duyệt | | | | | | | | ◐ đề xuất khi vi phạm | |
| Soạn Chính sách phí (FR-94) | ✔ | | | | ✔ | | | | | |
| Soạn Chính sách thuế (FR-96) | ✔ | | | ✔ | | | | | | |
| Gỡ Link sale, Mã sale, Chiến dịch theo Yêu cầu gỡ (FR-65, FR-115) | ✔ | | ✔ | | | | | | ✔ | |
| Cấu hình quy tắc gian lận của Mạng trực tiếp; đề xuất đổi ngưỡng (FR-116) | ◐ duyệt đổi ngưỡng | | | | | | ✔ | | | |
| Xuất thông tin cho cơ quan quản lý TMĐT (FR-115) | ✔ | | | | | | | | | |
| Bật, tắt công tắc Tài khoản trả trước, Mạng trực tiếp và eKYC Sale (FR-91) | ✔ | | | | | | | | | |
| Xem dashboard và báo cáo Mạng trực tiếp (FR-73, FR-74) | ✔ | ✔ | ✔ | ✔ | ✔ | | ✔ | ◐ đã ẩn dữ liệu cá nhân | ✔ | ✔ |

**Nguyên tắc tách quyền (áp dụng cho cả Vai trò tùy chỉnh):**
- Tách quyền tính theo **Tài khoản quản trị**, không theo người. Một người được giữ nhiều Tài khoản quản trị, ví dụ một tài khoản Kế toán và một tài khoản Chủ hệ thống. Mỗi tài khoản đăng nhập riêng và có xác thực hai lớp riêng (FR-59).
- Một Tài khoản quản trị không thực hiện hai bước liên tiếp của cùng một Yêu cầu chi trả. Các bước theo thứ tự: xác minh → phê duyệt → ghi Đã chuyển → xác nhận Chuyển thất bại hoặc Bị hoàn trả (FR-29). Vì vậy tài khoản xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó.
- Một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống tự hoàn tất được một Yêu cầu chi trả. Khi đó tách quyền chỉ là tự kiểm, không phải kiểm soát của người thứ hai. Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90), và đối chiếu tiền vào (FR-117) với Mạng trực tiếp.
- Người soạn một Bài đăng không được duyệt chính Bài đăng đó. Người soạn là mọi Tài khoản quản trị đã sửa nội dung kể từ lần duyệt trước (FR-54).
- Người đề xuất một Bút toán Điều chỉnh không được duyệt chính đề xuất đó.
- Người soạn một phiên bản Chính sách không được phê duyệt chính phiên bản đó, trừ khi người đó là Owner duy nhất và hệ thống đang bật "chế độ đội nhỏ". Mỗi lần tự duyệt trong chế độ này được ghi rõ vào Nhật ký kiểm toán `[ASSUMPTION]`.
  - Chỉ Owner bật hoặc tắt được chế độ đội nhỏ. Mỗi lần bật hoặc tắt được ghi Nhật ký kiểm toán.
  - Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính.
  - Chế độ đội nhỏ không áp dụng cho Chính sách thuế và Chính sách phí `[ASSUMPTION]`. Một người vẫn vận hành được bằng hai tài khoản, ví dụ Quản lý chính sách và Owner, vì tách quyền tính theo tài khoản.
- **Thay đổi cấu hình tài chính** gồm: bảng ánh xạ trạng thái (FR-22), quy tắc hoa hồng và tỉ lệ nhập tay (FR-69, FR-87), Trần hoa hồng, Tỉ giá quy đổi, lịch Kỳ chi trả (FR-28) `[ASSUMPTION]`, ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85), Hạn mức công nợ (FR-110), đổi Hạng sale của một Sale khi hai hạng có Phí khác nhau (FR-100). Quy tắc thuế, ngưỡng chi trả và Phí chuyển khoản nay nằm trong Chính sách thuế và Chính sách phí, nên đi qua phê duyệt Chính sách (FR-36, FR-94, FR-96).
  - Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán tự đặt (FR-99) không thuộc danh sách này. Quản lý Nhà bán trực tiếp rà khi quy tắc vượt ngưỡng bất thường.
  - Mỗi thay đổi do một Tài khoản quản trị đề xuất và một tài khoản Owner khác duyệt.
  - Thay đổi có hiệu lực từ lúc duyệt và không áp ngược cho Bút toán đã khả dụng.
- Không Tài khoản quản trị nào thực hiện thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình (FR-59). Tài khoản quản trị cũng khai, và bị chặn thao tác tài chính với, Nhà bán trực tiếp và Sale liên quan tới mình: sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền (FR-59).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72).
- Với Mạng trực tiếp: tài khoản đề xuất Giao dịch bù trừ, Hạn mức công nợ, chuyển hình thức thu tiền hoặc Yêu cầu hoàn tiền cho Nhà bán trực tiếp không duyệt chính đề xuất đó. Khoản nạp hoặc thanh toán khớp tay cần một tài khoản khác xác nhận. File sao kê tiền vào cần một tài khoản khác người nhập duyệt. Yêu cầu hoàn tiền cho Nhà bán trực tiếp theo quy tắc một tài khoản không làm hai bước liên tiếp (FR-108 đến FR-111, FR-117 đến FR-119).
- Ngưỡng tự duyệt Giao dịch bù trừ của Kế toán công nợ tính riêng, theo Nhà bán trực tiếp: 200.000đ mỗi Giao dịch bù trừ và 500.000đ cộng dồn cho một Nhà bán trực tiếp trong 30 ngày `[ASSUMPTION]`. Vượt ngưỡng, hoặc Giao dịch bù trừ do nền tảng khởi tạo, thì cần Owner duyệt.
- Ngưỡng tự duyệt Điều chỉnh của Kế toán là 200.000đ mỗi Bút toán và 500.000đ cộng dồn cho một Thành viên trong 30 ngày, tính riêng cho Điều chỉnh dương và Điều chỉnh âm `[ASSUMPTION]`. Vượt ngưỡng thì cần Owner duyệt.

**Cấu hình đội tối thiểu lúc ra mắt:** một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả. Các Vai trò khác được giao thêm khi đội lớn lên `[ASSUMPTION]`. Với Mạng trực tiếp, cần thêm tài khoản Quản lý Nhà bán trực tiếp và Kế toán công nợ; cùng một người giữ được, mỗi Vai trò một tài khoản. Lớp bảo vệ thật là đối chiếu tiền vào (FR-117) và đối chiếu chi trả (FR-90).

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
| **Ngân hàng của Chủ hệ thống** | Thanh toán (thao tác tay) | Kế toán chuyển khoản ngoài hệ thống. Nền tảng cung cấp thông tin chuyển khoản, file lô và mã QR; nhận lại tên chủ tài khoản ngân hàng trả về và mã giao dịch do Kế toán nhập (FR-29); chuyển Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118); nhận sao kê tài khoản chi để đối chiếu (FR-90) | `[ASSUMPTION: bản đầu không tích hợp API ngân hàng]` |
| **Haravan** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng của nền tảng: nhận webhook đơn, đọc Order API, ghi `click_id` vào `note_attributes` (FR-104) | Webhook ký HMAC-SHA256; danh sách topic đơn chỉ có trong partner portal; có quy trình duyệt app [M-23][M-24][M-27] |
| **Sapo Web** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng của nền tảng: webhook `orders/*` và `refunds/create`, Order API (FR-104) | Không thấy chữ ký HMAC trên webhook, nên đối chiếu lại qua Order API [M-30][M-31] |
| **WooCommerce** | Nền tảng web của Nhà bán trực tiếp | Plugin chạy phía máy chủ: đặt cookie first-party, ghi `click_id` vào `meta_data` của đơn, gửi đơn (FR-104) | Thị phần lớn nhất, nhưng hai nguồn cho số lệch nhau [M-35][M-36][M-50][M-51] |
| **Shopify** | Nền tảng web của Nhà bán trực tiếp | Ứng dụng đợt 3: web pixel `checkout_completed`, GraphQL Admin API (FR-104) | Đã bỏ script ở trang Thank you; REST Admin API là legacy [M-39][M-41][M-42] |
| **Nhanh.vn** | Nền tảng web của Nhà bán trực tiếp | Không có plugin; Nhà bán gửi Postback S2S hoặc tải file (FR-103, FR-106) | Webhook chỉ gửi cho đơn do hệ thống ngoài đẩy vào [M-44] |
| **KiotViet** | Nền tảng bán hàng của Nhà bán trực tiếp | Không có plugin; Nhà bán gửi Postback S2S hoặc tải file (FR-103, FR-106) | API là tính năng trả phí; không thấy trường tùy chỉnh để gắn `click_id` [M-46][M-48] |
| **Hệ thống riêng của Nhà bán trực tiếp** | Nền tảng web tự xây | Postback S2S, hoặc Mã nhúng JavaScript (FR-103, FR-105) | Nhà bán tự lập trình theo đặc tả ở addendum §K |
| **Ngân hàng nhận tiền nạp của Chủ hệ thống** | Thanh toán (nhận) | Nhận chuyển khoản và VietQR có Mã nạp hoặc mã hóa đơn; sao kê được nhập, duyệt và đối chiếu hai chiều với khoản nạp và thanh toán (FR-109, FR-111, FR-117) | `[ASSUMPTION: bản đầu nhập sao kê, không tích hợp API ngân hàng]` |
| **Nhà cung cấp hóa đơn điện tử** | Hóa đơn | Xuất hóa đơn GTGT trên Doanh thu của nền tảng: theo bảng kê tháng với Tài khoản trả trước, cùng hóa đơn đối soát tháng; hóa đơn điều chỉnh (FR-111) | `[ASSUMPTION]`; chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale, theo quyết định ngày 2026-11-26; thời điểm xuất chờ kế toán xác nhận (§13 Q31) |
| **Nhà cung cấp eKYC** | Định danh | Chưa tích hợp. Hồ sơ Sale có chỗ gắn, Công tắc eKYC Sale mặc định tắt (FR-100) | Research cho rằng Điều 25 Luật 122/2025 bắt buộc eKYC Sale [M-82] (R-25) |
| **Shopee MCN, TikTok Shop TAP, Lazada Bên Liên Kết Thứ Cấp** | Tư cách phát link sàn cho Sale | Căn cứ để bật cờ "Cho Sale lấy link" của Chương trình sàn (FR-85) | MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh; theo bản diễn giải, Shopee tự trả cho đơn vị thứ cấp; Lazada cần chấp thuận bằng văn bản [M-106][M-110][M-118] |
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

### 4.4 Người dùng Cổng Nhà bán

Mỗi Nhà bán trực tiếp có một hoặc nhiều Tài khoản Cổng Nhà bán. Tài khoản này tách khỏi tài khoản Thành viên và Tài khoản quản trị (FR-98).

| Tác nhân | Làm được | Không làm được |
|---|---|---|
| **Chủ Nhà bán** | Mọi thao tác của Nhà bán trực tiếp trong Cổng Nhà bán: tạo và khóa Tài khoản Cổng Nhà bán khác; khai và đổi Chiến dịch; cài tích hợp, chạy Kiểm tra tích hợp, xoay khóa postback; xác nhận, hủy, sửa đơn trước khi khóa; báo nghi gian lận cho đơn đã khóa; gửi yêu cầu Giao dịch bù trừ; duyệt Sale tham gia Chiến dịch; gán Mã sale; nạp tiền; xem hóa đơn; ký Hợp đồng đối soát; yêu cầu chuyển hình thức thu tiền hoặc chấm dứt hợp đồng; gửi Khiếu nại (FR-66) | Xem dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng; sửa đơn đã khóa (chỉ gửi yêu cầu Giao dịch bù trừ, FR-108); rút hoặc chuyển Số dư trả trước; đổi tài khoản nhận hoàn mà không qua xác minh (FR-98) |
| **Kế toán Nhà bán** | Nạp tiền; xem và tải chứng từ, hóa đơn, Số dư trả trước, công nợ; xác nhận, hủy, sửa đơn trước khi khóa; tải file đơn (FR-106); gửi Khiếu nại về Phí và hóa đơn (FR-66) | Đổi Chiến dịch, tích hợp, khóa postback; tạo Tài khoản Cổng Nhà bán |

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
| §5.8 Dịch vụ chính sách | FR-31 đến FR-33, FR-94 đến FR-96, FR-34 đến FR-37 |
| §5.9 Giới thiệu bạn bè | FR-38 đến FR-40 |
| §5.10 Lịch sử giá & Cảnh báo giá | FR-41 đến FR-45 |
| §5.11 Kho Voucher | FR-46 đến FR-48 |
| §5.12 Thông báo cho Thành viên | FR-57, FR-58 |
| §5.13 CMS — Quản trị tài khoản, Vai trò & Quyền | FR-59 đến FR-61 |
| §5.14 CMS — Nội dung | FR-62 đến FR-65 |
| §5.15 CMS — Khiếu nại & hỗ trợ Thành viên | FR-66, FR-67 |
| §5.16 Khung Lĩnh vực động | FR-84, FR-80, FR-85, FR-86, FR-87, FR-81, FR-88, FR-92, FR-91, FR-68, FR-69 |
| §5.17 Chống gian lận | FR-70 đến FR-72, FR-116 |
| §5.18 Báo cáo & Nhật ký kiểm toán | FR-73 đến FR-75 |
| §5.19 Mạng affiliate trực tiếp | FR-97 đến FR-110, FR-119, FR-111, FR-117, FR-118, FR-120, FR-112 đến FR-115 |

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
- Với Thành viên có Hồ sơ Sale, Sổ nào có Số dư khả dụng âm cũng chặn xóa, và lựa chọn nhận chi cuối hoặc từ bỏ áp riêng cho từng Sổ (FR-100).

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
- Admin vận hành gắn Sản phẩm của Nhà bán trực tiếp có Phí hiển thị nổi bật vào vị trí Sản phẩm nổi bật, kèm Kỳ hiệu lực. Phí hiển thị nổi bật tính theo số ngày Sản phẩm ở vị trí này (FR-94, FR-114).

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
- Shop hoặc chủ sở hữu quyền yêu cầu gỡ thì đi theo luồng Yêu cầu gỡ (FR-65). Mọi Bài đăng dùng media đó được liệt kê để gỡ.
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
- Đơn được quy về Thành viên, Bài đăng hoặc Sale qua Sub_id.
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
- Với Mạng trực tiếp, Sub_id lấy từ `click_id` hoặc Mã sale trong postback. Đơn có Sub_id loại Sale được quy cho Sale (FR-102, FR-112).
- Với Chương trình sàn có cờ "Cho Sale lấy link" bật, đơn có Sub_id loại Sale được quy cho Sale (FR-113).

#### FR-22: Cập nhật Trạng thái đơn

Hệ thống ánh xạ trạng thái riêng của từng kênh affiliate sang Trạng thái đơn chung, và lưu lịch sử chuyển trạng thái. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Khi nào |
|---|---|---|
| (đơn mới) | Chờ duyệt | Kênh affiliate báo đơn, kể cả đơn có trạng thái lạ chưa có trong bảng ánh xạ (kèm cờ cảnh báo) |
| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận; với Mạng trực tiếp, cả quy tắc gian lận của FR-116 và báo nghi gian lận của Chủ Nhà bán (FR-106) |
| Bị gắn cờ | trạng thái theo kênh | Kiểm soát rủi ro xác nhận gỡ cờ sau khi kênh gỡ cờ. Với Mạng trực tiếp, Kiểm soát rủi ro gỡ cờ, không cần kênh; đơn quay về trạng thái trước khi bị gắn cờ (FR-112) |
| Bị gắn cờ | Đã hủy | Kiểm soát rủi ro xác nhận gian lận, hoặc kênh hủy đơn |
| Chờ duyệt | Đã duyệt | Kênh affiliate duyệt. Với Chương trình có API báo cáo, trạng thái Đã duyệt phải được xác nhận bằng báo cáo kéo từ kênh; postback chỉ tạo hoặc cập nhật Chờ duyệt (FR-86). Với Chương trình thuộc Mạng trực tiếp, đơn sang Đã duyệt khi bị khóa (FR-108) |
| Chờ duyệt | Đã hủy | Kênh affiliate hủy. Với Mạng trực tiếp, cả đơn từ Mã nhúng chưa được Nhà bán xác nhận ở mốc 90 ngày (FR-105) |
| Đã hủy | Chờ duyệt hoặc Đã duyệt | Kênh affiliate mở lại đơn |
| Đã duyệt | Đã duyệt | Kênh affiliate điều chỉnh một phần Hoa hồng thực tế (FR-26). Với Mạng trực tiếp, Giao dịch bù trừ một phần (FR-108) |
| Đã duyệt | Bị thu hồi | Kênh affiliate thu hồi toàn phần (FR-26). Với Mạng trực tiếp, Giao dịch bù trừ toàn phần (FR-108) |

**Hệ quả (kiểm thử được):**
- Bảng ánh xạ trạng thái của từng Chương trình cấu hình được trong CMS (FR-85). Sửa bảng ánh xạ là thay đổi cấu hình tài chính (§4.2).
- Mỗi chuyển trạng thái sinh Bút toán theo FR-24 và FR-26. Chuyển trạng thái không có trong bảng trên bị từ chối và ghi log.
- Sự kiện có thời điểm cập nhật cũ hơn trạng thái đang lưu thì bị bỏ qua và ghi log.
- Trạng thái lạ chưa có trong bảng ánh xạ làm Super Admin nhận cảnh báo. Đơn mới có trạng thái lạ được tạo ở Chờ duyệt kèm cờ. Đơn đã có thì giữ nguyên trạng thái đang lưu.
- Thời gian duyệt dự kiến hiển thị cho Thành viên tính từ mốc ngày mà Mẫu vòng đời đơn quy định, ví dụ từ ngày trả phòng chứ không từ ngày đặt.
- Với Mạng trực tiếp, postback của Nhà bán trực tiếp tạo đơn, hủy đơn hoặc sửa giá trị đơn trước Thời hạn khóa đơn. Sau khi khóa, mọi thay đổi đi qua Giao dịch bù trừ (FR-103, FR-108).

#### FR-23: Bảng đối soát và Kỳ đối soát

Kế toán xem bảng đối soát lọc theo Nhà bán, Chương trình, Trạng thái đơn, khoảng thời gian, Thành viên và Sub_id. Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại. Với Mạng trực tiếp, bảng có thêm cột Hoa hồng sale và Phí; phần Chủ hệ thống giữ lại tính theo FR-95.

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
- Sale được chi Hoa hồng sale theo cùng luồng, từ Sổ hoa hồng sale, tới Tài khoản nhận tiền của Hồ sơ Sale (FR-113).

Phục vụ UJ-1, UJ-4, UJ-6, UJ-10.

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
- Với Mạng trực tiếp, Chủ hệ thống đã nhận tiền cho một đơn khi: đơn đã được trừ đủ khỏi Số dư trả trước lúc Đã duyệt (FR-109), hoặc phần thanh toán phân bổ cho đơn đã đủ Hoa hồng gốc của đơn (FR-110, FR-111). Khoản nạp và thanh toán chỉ được tính khi file sao kê chứa nó đã được duyệt (FR-117). Hệ thống tự đánh dấu; Kế toán không phải đánh dấu tay trong Kỳ đối soát. Chưa đạt thì Bút toán Hoa hồng sale hiện *Chờ nhãn hàng thanh toán* (FR-113).

#### FR-26: Xử lý thu hồi và điều chỉnh sau khi khả dụng

Khi Hoa hồng thực tế của một đơn đã có Bút toán khả dụng thay đổi, hệ thống sinh Bút toán riêng cho mỗi lần thay đổi, và lưu giá trị trước và sau:
- **Thu hồi toàn phần:** Bút toán đảo của Bút toán Hoàn tiền đơn.
- **Điều chỉnh một phần:** Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng. Số này có thể âm hoặc dương. Với Sổ hoa hồng sale, công thức ở FR-113 thay cho công thức này.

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
- Thành viên xem được danh sách Lượt chuyển đổi và Đơn ghi nhận của mình. Lượt chuyển đổi chưa có Đơn ghi nhận nào mang trạng thái "chưa thấy đơn", kèm thời gian đồng bộ dự kiến. Lượt chuyển đổi tới Nhà bán trực tiếp mà đơn đã được quy cho một Sale vì có Mã sale của Sale đó (FR-102) mang trạng thái "đơn dùng mã giảm giá của người khác, không được hoàn tiền".

#### FR-28: Tự tạo Yêu cầu chi trả theo Kỳ chi trả

Ở thời điểm chốt của mỗi Kỳ chi trả, hệ thống tự tạo một Yêu cầu chi trả cho mỗi Thành viên có Số dư khả dụng từ ngưỡng tối thiểu trở lên. Ngưỡng là tham số chi trả của Chính sách phí (FR-94); mặc định 50.000đ cho Thành viên `[ASSUMPTION]` và 200.000đ cho Sale `[ASSUMPTION]`. Số tiền yêu cầu là toàn bộ Số dư khả dụng tại thời điểm chốt. Thành viên không tạo Yêu cầu chi trả và không bấm rút tiền.

Kỳ chi trả cấu hình được. Mặc định hằng tháng: ngày chốt là ngày 15, ngày chi là ngày 20.

**Hệ quả (kiểm thử được):**
- Thời điểm chốt là 23:59:59 ngày chốt, giờ Asia/Ho_Chi_Minh `[ASSUMPTION]`. Yêu cầu chi trả của kỳ gồm các Bút toán đã khả dụng tính tới thời điểm chốt. Bút toán khả dụng sau thời điểm chốt đi vào kỳ sau.
- Số dư khả dụng dưới ngưỡng tối thiểu thì kỳ đó không có Yêu cầu chi trả. Số dư được cộng dồn sang kỳ sau.
- Mỗi Sổ hoàn tiền, và mỗi Sổ hoa hồng sale, có tối đa một Yêu cầu chi trả cho mỗi Kỳ chi trả, và tối đa một Yêu cầu chi trả đang mở. Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới cho Sổ đó; số dư được cộng dồn sang kỳ sau `[ASSUMPTION]`.
- Tác vụ chốt idempotent theo cặp (Sổ, Kỳ chi trả): chạy lại không tạo yêu cầu thứ hai. Kiểm tra điều kiện và khóa số tiền là một thao tác nguyên tử.
- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo, bằng Bút toán Khóa chi.
- Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt. File chuyển khoản, mã QR (FR-30) và việc kiểm tên (FR-29) dùng bản sao này. Thành viên đổi Tài khoản nhận tiền sau thời điểm chốt nhưng trước khi yêu cầu sang Đã chuyển thì yêu cầu bị hủy; số tiền trả về Số dư khả dụng và đi vào kỳ sau (FR-3, FR-29).
- Hệ thống không tạo yêu cầu cho Thành viên trong các trường hợp sau. Số dư được cộng dồn sang kỳ sau, và Thành viên nhận thông báo kèm lý do (FR-58):
  - Thành viên chưa khai Tài khoản nhận tiền (FR-2);
  - Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt (FR-3);
  - Tài khoản nhận tiền đang mang nhãn "cần kiểm tra" (FR-29);
  - Thành viên đang bị gắn cờ gian lận ở mức chặn chi (FR-70);
  - Thành viên đang bị khóa (FR-72);
  - Công tắc Yêu cầu chi trả đang tắt (FR-91);
  - chỉ với Sổ hoa hồng sale: Sale chưa khai Số định danh của Sale khi tới thời điểm bắt buộc khai (FR-100);
  - chỉ với Sổ hoa hồng sale: Hồ sơ Sale đang *Tạm khóa* hoặc *Khóa vĩnh viễn*, trừ lựa chọn "giữ để chi" của FR-72.
- Với Thành viên có Hồ sơ Sale, mỗi trường hợp trên chặn Sổ nào theo bảng "sự kiện × Sổ" ở FR-100.
- Lô chi trả là lô của Kỳ chi trả: mỗi Lô chi trả thuộc đúng một Kỳ chi trả (FR-29).
- Ngày chi là ngày Kế toán chuyển khoản các yêu cầu Đã phê duyệt của kỳ. Ngày chi rơi vào ngày nghỉ thì lùi sang ngày làm việc kế tiếp `[ASSUMPTION]`.
- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại, cùng số tiền thực chuyển, Khấu trừ thuế và Phí chuyển khoản nếu có (FR-29, FR-89).
- Bút toán âm sinh sau khi đã chi (thu hồi, Điều chỉnh âm) trừ vào Số dư khả dụng, nên trừ vào Yêu cầu chi trả của kỳ sau (FR-26).
- Lịch Kỳ chi trả là thay đổi cấu hình tài chính (§4.2). Ngưỡng tối thiểu là tham số chi trả của Chính sách phí, đổi qua phê duyệt Chính sách (FR-36, FR-94). Lịch hoặc ngưỡng mới chỉ áp từ kỳ chưa tới thời điểm chốt.
- Với Sale, Yêu cầu chi trả của Sổ hoa hồng sale chi tới Tài khoản nhận tiền của Hồ sơ Sale, và áp Chính sách thuế theo loại Sale (FR-89, FR-113).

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
| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống, khi Thành viên có thu hồi, cờ gian lận hoặc bị khóa; với Sổ hoa hồng sale, cả khi có đơn đang tranh chấp (FR-108) | — | Kế toán |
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
- Phí chuyển khoản là quy tắc của Chính sách phí với sự kiện chi trả (FR-94). Nếu người nhận chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện trên trang Sổ hoàn tiền hoặc Cổng Sale trước thời điểm chốt (FR-27, FR-101); nếu Chủ hệ thống chịu, phí được ghi chi phí ở Sổ cái Chủ hệ thống. Mặc định Chủ hệ thống chịu, tức Phí chuyển khoản 0đ cho Thành viên và Sale `[ASSUMPTION]` (§13 Q10).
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

#### FR-89: Thực thi Chính sách thuế khi chi trả

Khi tạo Yêu cầu chi trả, hệ thống áp Chính sách thuế (FR-96) theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, và loại Sale ghi trong Hồ sơ Sale với Sổ hoa hồng sale.

**Hệ quả (kiểm thử được):**
- Với Chính sách thuế mặc định, số khấu trừ bằng 0 và số tiền thực chuyển bằng số tiền yêu cầu. Yêu cầu chi trả vẫn lưu phiên bản Chính sách thuế đã áp, và vẫn vào bảng kê chi trả (FR-74).
- Khi có quy tắc khấu trừ khớp, hệ thống tính số khấu trừ theo từng loại thuế và số tiền thực chuyển ngay lúc tạo yêu cầu. Người nhận thấy cả hai con số từ lúc yêu cầu được tạo (FR-27, FR-58).
- Yêu cầu chi trả lưu số khấu trừ theo từng loại thuế và phiên bản Chính sách thuế đã áp. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Khi có khấu trừ, lúc yêu cầu sang Đã chuyển, hệ thống sinh Bút toán Chi trả (số thực chuyển) và một Bút toán Khấu trừ thuế cho mỗi loại thuế. Tổng các Bút toán bằng số tiền yêu cầu.
- Chính sách thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu thì yêu cầu bị gỡ khỏi lô; hệ thống tính lại, chuyển yêu cầu sang Cần xác minh lại và báo số mới cho người nhận. Người nhận không phải xác nhận.
- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28). Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận; người nhận xác định theo Số định danh của Sale, trên mọi Sổ của cùng người (FR-96, FR-100).
- Thuế đã khấu trừ không hoàn lại khi thu hồi. Thu hồi trừ theo số tiền gộp đã ghi.
- FR-74 xuất được bảng kê chi trả và danh sách khấu trừ theo tháng, theo năm và theo Loại người nhận, phục vụ kê khai và quyết toán. Bảng kê của Sổ hoa hồng sale ghi Số định danh của Sale (FR-100).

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
- Dòng ghi nợ có mã Yêu cầu hoàn tiền cho Nhà bán trực tiếp được khớp với yêu cầu đó theo cùng quy tắc, và đóng được mục như Yêu cầu chi trả (FR-118).

### 5.8 Dịch vụ chính sách

**Mô tả:**
- Mọi quy tắc quyết định tiền ghi cho Thành viên và Sale, Phí và thuế đều nằm trong Dịch vụ chính sách, không viết cứng trong code. Các quy tắc gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu, Phí (Chính sách phí) và khấu trừ thuế (Chính sách thuế).
- Mỗi Chính sách có phiên bản và Kỳ hiệu lực.
- Quản lý chính sách soạn, mô phỏng rồi gửi duyệt; Kế toán soạn Chính sách thuế. Chủ hệ thống phê duyệt.
- Phiên bản đã phê duyệt tự có hiệu lực và tự hết hiệu lực đúng giờ.
- Đơn luôn áp dụng phiên bản có hiệu lực tại Thời điểm đặt đơn (§3). Mốc này dùng chung cho Chính sách hoàn tiền, Chính sách giới thiệu và Thưởng khuyến mại.

Phục vụ UJ-4, UJ-7, UJ-9.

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
  2. **Hai Chương trình của cùng Nhà bán.** Lớp nền có "Nhà bán Trip.com" 70% và "Chương trình Trip.com qua Awin" 0%. Đơn qua Awin nhận 0%; đơn qua Chương trình riêng của Trip.com nhận 70%. Đây là cách tắt hoàn tiền của riêng một Chương trình bằng Chính sách (§7).
  3. **Lớp theo kỳ và quy tắc Sản phẩm.** Lớp nền có quy tắc "Sản phẩm X" 50%, với Sản phẩm X thuộc Ngành hàng Thời trang trên Shopee. Trong ngày 12/12, Sản phẩm X nhận 80% theo lớp theo kỳ ở ví dụ 1. Muốn giữ 50% cho Sản phẩm X trong kỳ thì lớp theo kỳ phải có quy tắc "Sản phẩm X" riêng.

#### FR-32: Thưởng khuyến mại cho người mua

Quản lý chính sách định nghĩa các quy tắc Thưởng khuyến mại theo đợt. Mỗi quy tắc cho một **số tiền cố định cho mỗi Đơn ghi nhận** khớp quy tắc, trong một Kỳ hiệu lực. Phạm vi áp dụng theo Lĩnh vực, Nhà bán, Ngành hàng hoặc Sản phẩm.

Thưởng khuyến mại nằm ngoài Tỉ lệ chia. Khoản này được cộng thêm, song song với việc tăng Tỉ lệ chia trong cùng đợt; việc tăng Tỉ lệ chia do lớp theo kỳ đảm nhận (FR-31, FR-34). Ví dụ đợt 12.12: Tỉ lệ chia của Thời trang trên Shopee tăng từ 70% lên 80%, và mỗi đơn khớp được thêm 5.000đ Thưởng khuyến mại.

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
- (c) Thưởng bằng X% Hoa hồng mà Chủ hệ thống nhận được từ mọi đơn Đã duyệt của Người được giới thiệu, trong thời hạn Quan hệ giới thiệu.

**Hệ quả (kiểm thử được):**
- Mỗi Chính sách giới thiệu có các tham số:
  - thời hạn Quan hệ giới thiệu (số ngày kể từ khi Người được giới thiệu đăng ký);
  - trần thưởng mỗi Quan hệ giới thiệu;
  - trần thưởng mỗi Người giới thiệu mỗi tháng;
  - điều kiện tùy chọn: đơn của Người được giới thiệu là đơn của khách mới của Nhà bán, nếu kênh affiliate báo được thông tin này.
- "Đơn Đã duyệt đầu tiên" là đơn của Người được giới thiệu có Thời điểm đặt đơn sớm nhất trong các đơn đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi của Chương trình. Mỗi Quan hệ giới thiệu nhận thưởng của quy tắc (a) và (b) tối đa một lần. Đơn đó bị thu hồi thì thưởng bị đảo, và đơn kế tiếp đủ điều kiện được xét.
- Quy tắc áp theo Thời điểm đặt đơn của Người được giới thiệu. Hạn của Quan hệ giới thiệu và trần thưởng mỗi tháng cũng xét theo Thời điểm đặt đơn.
- Thời hạn Quan hệ giới thiệu lấy từ phiên bản Chính sách giới thiệu có hiệu lực lúc Người được giới thiệu đăng ký `[ASSUMPTION]`.
- Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu `[ASSUMPTION]`. Khi phần giữ lại của đơn không đủ, Trần tiền ghi mỗi đơn của FR-24 áp dụng: Thưởng giới thiệu bị cắt trước.
- Quan hệ giới thiệu chỉ có **một cấp**: Người giới thiệu không nhận gì từ những người mà Người được giới thiệu giới thiệu tiếp `[ASSUMPTION: để tránh dấu hiệu đa cấp theo NĐ 40/2018, xem §7]`. R-20 ghi rủi ro các quy tắc thưởng theo % vẫn bị coi là đa cấp.
- Không có quy tắc nào thu phí của Thành viên để được giới thiệu hoặc nâng hạng.

#### FR-94: Chính sách phí

Quản lý chính sách định nghĩa Chính sách phí bằng các quy tắc phí. Chính sách phí là loại Chính sách thứ tư của Dịch vụ chính sách, sau Chính sách hoàn tiền, Thưởng khuyến mại và Chính sách giới thiệu. Chính sách phí dùng chung cơ chế phiên bản, Kỳ hiệu lực, lớp nền và lớp theo kỳ, mô phỏng và phê duyệt (FR-34 đến FR-36). Mỗi quy tắc phí khai bảy trường:
- **bên chịu phí:** Nhà bán trực tiếp hoặc Sale. Với sự kiện chi trả, bên chịu còn có thể là Thành viên, để giữ Phí chuyển khoản của FR-29. Muốn thu cả hai bên thì khai hai quy tắc;
- **sự kiện tính phí:** đơn Đã duyệt, nạp tiền, chi trả, định kỳ (hằng tháng), một lần, quá hạn thanh toán, quảng bá. Sự kiện quảng bá tính theo ngày Sản phẩm ở vị trí Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`;
- **cách tính:** phần trăm, số tiền cố định, theo bậc, hoặc kết hợp;
- **cơ sở tính:** Hoa hồng gốc, Giá trị thuần của đơn, Hoa hồng thực tế (với Chương trình sàn, FR-113), số tiền nạp, số tiền chi;
- **giới hạn:** mức tối thiểu và tối đa mỗi lần tính, mức tối thiểu tháng, miễn hoặc giảm theo đợt;
- **phạm vi**, từ chung tới cụ thể. Phí phía Nhà bán: mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm. Phí phía Sale: mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp → Hạng sale → từng Sale. Quy tắc ở cấp cụ thể hơn thắng. Chuỗi phạm vi phía Nhà bán không có cấp Sale, nên Phí của Nhà bán không đổi theo Sale mang đơn về;
- **cờ "hoàn được":** Phí đã thu có được hoàn khi khoản nguồn bị hủy hoặc bị đảo hay không.

Chính sách phí còn giữ **tham số chi trả**: ngưỡng chi trả cho Thành viên và cho Sale (FR-28). Tham số chi trả không phải quy tắc phí và không theo bảy trường trên. **Phí chuyển khoản** của mọi Yêu cầu chi trả là quy tắc phí của sự kiện chi trả (FR-29). Trước đây ngưỡng chi trả và Phí chuyển khoản là cấu hình riêng của app hoàn tiền. Mặc định cũ được giữ: ngưỡng 50.000đ và Phí chuyển khoản 0đ cho Thành viên `[ASSUMPTION]`.

**Loại Phí có sẵn khi ra mắt** (bổ sung sau khi cần):

| Bên chịu | Loại Phí | Sự kiện | Ghi chú |
|---|---|---|---|
| Nhà bán trực tiếp | Phí dịch vụ | đơn Đã duyệt | % Hoa hồng gốc (mặc định) hoặc % Giá trị thuần; mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở |
| Nhà bán trực tiếp | Phí cố định mỗi đơn | đơn Đã duyệt | |
| Nhà bán trực tiếp | Thuê bao | định kỳ | |
| Nhà bán trực tiếp | Phí mở tài khoản hoặc tích hợp | một lần | Tích hợp riêng có thể tính theo giờ |
| Nhà bán trực tiếp | Phí nạp tiền | nạp tiền | Trừ vào khoản nạp (FR-109) |
| Nhà bán trực tiếp | Phí tối thiểu tháng | định kỳ | Bù phần thiếu khi tổng Phí của tháng thấp hơn mức này |
| Nhà bán trực tiếp | Phí trả chậm | quá hạn thanh toán | Chỉ với Hợp đồng đối soát (FR-110) |
| Nhà bán trực tiếp | Phí hiển thị nổi bật | quảng bá | Ví dụ Sản phẩm nổi bật trong app (FR-93, FR-114) |
| Sale | Phí nền tảng | đơn Đã duyệt | Trừ vào Hoa hồng gốc khi tính Hoa hồng sale; với Chương trình sàn, trừ vào Hoa hồng thực tế (FR-113) |
| Sale | Phí chi trả | chi trả | Ghi bằng Bút toán Phí chuyển khoản (FR-29) |
| Sale | Phí gói nâng cấp | định kỳ | Ghi bằng Bút toán Phí Sale (FR-113) |
| Thành viên | Phí chuyển khoản | chi trả | Giữ từ FR-29; mặc định 0đ |

**Biểu phí khởi điểm** `[ASSUMPTION]`, theo research K8 [M-9][M-11][M-12][M-14]: Phí dịch vụ 20% Hoa hồng gốc (mặc định), hoặc 3% Giá trị thuần (chọn theo từng Nhà bán trực tiếp); thuê bao 0đ; Phí phía Sale 0đ; ngưỡng chi trả của Sale 200.000đ [M-1][M-5]. Mốc phí quốc tế ở addendum §K.

**Hệ quả (kiểm thử được):**
- Quy tắc phí thiếu một trong bảy trường thì không lưu được. Trường không áp dụng cho sự kiện thì ghi "không áp dụng".
- Hai quy tắc cùng cấp phạm vi, cùng bên chịu, cùng sự kiện và cùng khớp một đối tượng thì phiên bản chứa chúng không phê duyệt được (như FR-31).
- Quy tắc theo bậc khai các ngưỡng và kỳ tính bậc. Quy tắc kết hợp khai cách kết hợp như mẫu M8 (FR-87).
- Phí theo bậc dựa trên sản lượng của kỳ: hệ thống tính trên các đơn đã khóa trong kỳ và ghi thành một dòng Phí không gắn đơn ở hóa đơn đối soát hoặc bảng kê tháng. Phí theo bậc không sửa Phí đã chốt trên từng đơn, và không ảnh hưởng Hoa hồng sale đã ghi. Phí theo bậc phía Sale dùng bậc của kỳ trước.
- Mức tối thiểu và tối đa áp cho mỗi lần tính. Mức tối thiểu tháng áp ở hóa đơn đối soát hoặc bảng kê tháng (FR-111).
- Miễn hoặc giảm theo đợt dùng lớp theo kỳ (FR-34). Hết đợt thì Phí quay về lớp nền.
- Đổi Chính sách phí không áp ngược. Phí trên đơn chốt theo phiên bản có hiệu lực tại Thời điểm đặt đơn (FR-95); Phí của sự kiện khác chốt theo thời điểm của sự kiện đó.
- Chính sách phí phải có tham số chi trả cho Thành viên và cho Sale. Phiên bản thiếu một trong hai không phê duyệt được.
- Phiên bản làm tăng Phí của Sale hoặc của Nhà bán trực tiếp phải có thời điểm bắt đầu cách thời điểm duyệt ít nhất 7 ngày `[ASSUMPTION]`. Hệ thống tự thông báo cho bên chịu phí.
- Chính sách phí là nguồn duy nhất của mức Phí. Khi ký Hợp đồng đối soát có mức phí riêng, Quản lý chính sách tạo phiên bản có quy tắc ở phạm vi Nhà bán trực tiếp đó, có hiệu lực từ ngày ký trở đi (FR-110).
- Chế độ đội nhỏ không áp cho Chính sách phí (§4.2).
- Nhà bán trực tiếp và Sale xem được bản mô tả dễ hiểu của các quy tắc đang áp cho mình, như FR-37.

#### FR-95: Tính Phí trên đơn và hiển thị

Với mỗi Đơn ghi nhận của Mạng trực tiếp, hệ thống tính theo đúng thứ tự:
1. **Hoa hồng gốc**, theo quy tắc hoa hồng của Chiến dịch (FR-99);
2. **Phí phía Nhà bán** của sự kiện đơn Đã duyệt;
3. **Tổng Nhà bán trả** = Hoa hồng gốc + Phí phía Nhà bán;
4. **Phí phía Sale**, khi đơn được quy cho một Sale;
5. **Hoa hồng sale** = Hoa hồng gốc − Phí phía Sale.

Đơn không có Sale thì bỏ qua bước 4 và 5. Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT (FR-112).

**Doanh thu của nền tảng** trên mỗi đơn = Tổng Nhà bán trả − Hoa hồng sale. Theo quyết định của anh ngày 2026-11-26 (ghi sổ kiểu Admitad), nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên phần này. Hoa hồng sale là khoản thu để chuyển cho Sale, ghi vào Phải trả Sale (FR-111). Với đơn không có Sale, Hoa hồng gốc thuộc Doanh thu của nền tảng, như Hoa hồng từ kênh affiliate khác `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Hoa hồng sale không bao giờ âm. Phí phía Sale tính ra lớn hơn Hoa hồng gốc thì bị cắt bằng Hoa hồng gốc, và việc cắt được ghi lại.
- Mọi con số của FR-95 và quy tắc hoa hồng của Chiến dịch là số trước thuế GTGT `[ASSUMPTION]`, cho tới khi có kết quả §9.3 ĐK-13. Thuế GTGT đầu ra chỉ tính trên Doanh thu của nền tảng, không tính trên Hoa hồng sale. Số Nhà bán trực tiếp phải trả là Tổng Nhà bán trả cộng thuế GTGT này.
- Với đơn của Chương trình sàn có Sub_id loại Sale, Hoa hồng sale tính theo FR-113.
- Mọi Phí trên đơn chốt theo phiên bản Chính sách phí có hiệu lực tại Thời điểm đặt đơn. Phê duyệt phiên bản mới sau đó không đổi số đã tính.
- Hệ thống tạm tính các con số khi đơn được ghi nhận, và chốt khi đơn Đã duyệt. Giá trị đơn đổi trước khi khóa thì tính lại theo cùng phiên bản (FR-108).
- Đơn bị hủy trước khi khóa thì không thu Phí trên đơn. Đơn đã khóa mà bị đảo bằng Giao dịch bù trừ thì Phí chỉ được hoàn khi quy tắc có cờ "hoàn được" (FR-108).
- Cổng Nhà bán hiện Tổng Nhà bán trả của mỗi đơn, tách Hoa hồng gốc và từng Phí, và hiện thuế GTGT trên Doanh thu của nền tảng thành dòng riêng. Ví dụ: "Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ, chưa gồm thuế GTGT trên phí".
- Cổng Sale chỉ hiện "Bạn nhận X" cho mỗi Sản phẩm và mỗi đơn, không hiện Phí phía Nhà bán. Số X trên Sản phẩm là ước tính, làm tròn xuống như FR-7.
- Mỗi Đơn ghi nhận lưu phiên bản Chính sách phí, phiên bản quy tắc hoa hồng, và bốn con số: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại. Đơn lưu thêm Doanh thu của nền tảng và thuế GTGT đầu ra của đơn.
- Chủ hệ thống giữ lại = Tổng Nhà bán trả − Hoa hồng sale − tiền ghi cho Thành viên (Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại). Trần tiền ghi mỗi đơn của FR-24 tính trên Hoa hồng gốc.
- Ví dụ có lời giải. Đơn 500.000đ, hoa hồng 10%, Phí dịch vụ 20% Hoa hồng gốc, Phí phía Sale 0đ, Tỉ lệ chia 70%:
  1. **Có Sale:** Hoa hồng gốc 50.000đ; Phí phía Nhà bán 10.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 50.000đ; Thành viên được hoàn 0đ; Chủ hệ thống giữ lại 10.000đ. Doanh thu của nền tảng 10.000đ; 50.000đ ghi vào Phải trả Sale.
  2. **Thành viên tự mua qua Link hoàn tiền, không có Sale:** Hoa hồng gốc 50.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 0đ; Hoàn tiền đơn 35.000đ; Chủ hệ thống giữ lại 25.000đ. Doanh thu của nền tảng 60.000đ.
  3. **Như ví dụ 1, nhưng Phí dịch vụ là 3% Giá trị thuần:** Phí phía Nhà bán 15.000đ; Tổng Nhà bán trả 65.000đ; Sale nhận 50.000đ; Chủ hệ thống giữ lại 15.000đ. Doanh thu của nền tảng 15.000đ.
  4. **Hóa đơn và thuế GTGT của ví dụ 1**, giả sử thuế suất GTGT 10% `[ASSUMPTION]`: thuế GTGT 1.000đ, tính trên 10.000đ; Nhà bán trả 61.000đ. Hóa đơn GTGT ghi 10.000đ phí dịch vụ và 1.000đ thuế. 50.000đ hiện ở bảng kê hoặc hóa đơn đối soát thành dòng "hoa hồng chuyển cho Sale", không có trên hóa đơn GTGT (FR-111).
  5. **Đơn Shopee qua Link sale (FR-113):** đơn 500.000đ, Hoa hồng thực tế 30.000đ (đã chạm Trần hoa hồng), Phí phía Sale 10% Hoa hồng thực tế. Sale nhận 27.000đ; Chủ hệ thống giữ lại 3.000đ.
  6. **Điều chỉnh Hoa hồng sale sau khi giảm giá trị đơn (FR-113):** Hoa hồng gốc giảm từ 50.000đ xuống 20.000đ; Phí phía Sale 25.000đ cố định, không có cờ "hoàn được". Trước đó Sale nhận 25.000đ. Hoa hồng sale tính lại là max(0; 20.000đ − 25.000đ) = 0đ, nên Bút toán Điều chỉnh là −25.000đ.

#### FR-96: Chính sách thuế

Kế toán định nghĩa Chính sách thuế bằng các quy tắc khấu trừ. Chính sách thuế là một loại Chính sách của Dịch vụ chính sách, dùng chung phiên bản, Kỳ hiệu lực, mô phỏng và phê duyệt (FR-34 đến FR-36). Mỗi quy tắc khai:
- Loại người nhận: Thành viên, Sale cá nhân, Sale hộ kinh doanh, hoặc Sale doanh nghiệp;
- loại thuế: TNCN hoặc GTGT;
- tỉ lệ;
- ngưỡng;
- cách áp ngưỡng: trên toàn bộ số tiền, hoặc chỉ trên phần vượt ngưỡng;
- cơ sở tính: mỗi lần chi, hoặc cộng dồn năm dương lịch;
- Kỳ hiệu lực và căn cứ pháp lý.

Căn cứ hiện có:
- CV 7403/CT-TMĐT xếp thu nhập affiliate của cá nhân không có hợp đồng lao động là thu nhập kinh doanh, TNCN 5% [M-90][M-91].
- Mức 10% cho khoản từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20].
- Các nguồn hiện có chỉ gắn nghĩa vụ khấu trừ thay với nền tảng có cả chức năng đặt hàng và chức năng thanh toán. Chưa có nguồn nào nói mạng affiliate độc lập phải khấu trừ thay [M-94].
- Tiền hoàn cho Thành viên chưa có hướng dẫn (§13 Q2).

**Hệ quả (kiểm thử được):**
- **Mặc định không khấu trừ** cho mọi Loại người nhận. Hệ thống vẫn lưu bảng kê chi trả và chứng từ chuyển khoản của mọi Yêu cầu chi trả (FR-74, FR-89).
- Có hai mẫu dựng sẵn, mặc định không áp cho Loại người nhận nào:
  - **"Khấu trừ thay 5% GTGT + 5% TNCN"**, cho Sale cá nhân và Sale hộ kinh doanh [M-93][M-94];
  - **"10% cho khoản từ 5 triệu đồng/lần (tiền công)"**, cho Sale có thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống". Kế toán đặt thuộc tính này, Sale không tự khai (FR-100) [M-20].
- Bật một mẫu là tạo một phiên bản Chính sách thuế mới: Kế toán soạn, Owner phê duyệt. Mẫu khấu trừ thay ra mắt ở trạng thái tắt cho tới khi có trả lời công văn của cơ quan thuế (§9.3 ĐK-13). Owner chỉ bật trước đó khi kế toán yêu cầu, kèm lý do ghi Nhật ký kiểm toán.
- Sale doanh nghiệp không bị khấu trừ. Yêu cầu chi trả của Sale doanh nghiệp mang nhãn "cần hóa đơn đầu vào" `[ASSUMPTION]`. Yêu cầu mang nhãn này không sang Đã phê duyệt cho tới khi Kế toán đánh dấu đã nhận hóa đơn `[ASSUMPTION]`.
- Yêu cầu chi trả lưu bản chụp Loại người nhận ở thời điểm chốt. Đổi Loại người nhận sau thời điểm chốt thì yêu cầu bị hủy, như đổi Tài khoản nhận tiền (FR-28).
- Loại người nhận Sale hộ kinh doanh và Sale doanh nghiệp chỉ áp sau khi Kế toán kiểm mã số thuế bằng tra cứu công khai (FR-100).
- Với cơ sở cộng dồn năm, ngưỡng so với tổng đã chi cho người nhận đó trong năm dương lịch, tính cả Yêu cầu chi trả đang tạo. Người nhận xác định theo Số định danh của Sale, trên mọi Sổ của cùng người (FR-100). Một người dùng nhiều tài khoản với cùng Số định danh được cộng chung.
- Khi tổng đã chi trong năm cho một người, cộng theo Số định danh của Sale trên mọi Sổ của người đó, vượt 1 tỷ đồng, Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92]. Hệ thống cũng cảnh báo khi Sale đạt 80% mức này. Cảnh báo không chặn chi `[ASSUMPTION]`.
- Mọi khoản chi cho Sale đi bằng chuyển khoản, không có tiền mặt [M-92].
- Chính sách thuế được thực thi lúc chi trả theo FR-89.
- Chế độ đội nhỏ không áp cho Chính sách thuế (§4.2).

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
- Với đơn của Mạng trực tiếp và với mọi phiên bản Chính sách phí, mô phỏng hiện đủ bốn con số cho từng đơn và cho tổng: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại (FR-95).
- Với Chính sách thuế, mô phỏng chạy trên Yêu cầu chi trả của một Kỳ chi trả đã qua, và hiện số khấu trừ theo Loại người nhận (FR-96).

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
- Mỗi Tài khoản quản trị cũng khai Nhà bán trực tiếp và Sale liên quan tới mình. Tài khoản đó không thực hiện được thao tác tài chính với họ: sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền (FR-97, FR-108 đến FR-111, FR-118).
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
- Yêu cầu gỡ áp được cho Link sale, Mã sale, Chiến dịch và Sản phẩm của Nhà bán trực tiếp. Link sale bị gỡ thì Điểm nhận click ngừng chuyển hướng qua link đó, và Sale nhận thông báo kèm lý do (FR-115).

### 5.15 CMS — Khiếu nại & hỗ trợ Thành viên

**Yêu cầu chức năng:**

#### FR-66: Gửi Khiếu nại

Thành viên gửi Khiếu nại, chọn một trong các loại: "đơn không được ghi nhận", "số tiền sai", "đơn bị hủy sai", "bị gắn cờ sai", "chi trả chưa nhận". Thành viên đính kèm mã đơn của Nhà bán, ảnh chụp, và chọn Lượt chuyển đổi liên quan từ lịch sử.

Khiếu nại có các trạng thái *Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối*. Từ *Chờ Thành viên*, Khiếu nại quay về *Đang xử lý* khi Thành viên trả lời.

**Hệ quả (kiểm thử được):**
- Chỉ gửi được Khiếu nại "đơn không được ghi nhận" sau một khoảng thời gian chờ cấu hình kể từ ngày đặt đơn (mặc định 3 ngày). Hệ thống giải thích độ trễ đồng bộ để Thành viên hiểu vì sao phải chờ `[ASSUMPTION]`.
- Không gửi được Khiếu nại về một đơn quá 120 ngày kể từ ngày đặt đơn `[ASSUMPTION]`.
- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.
- Sale gửi được Khiếu nại về đơn của mình từ Cổng Sale, gồm "đơn bị hủy sai" (FR-106).
- Chủ Nhà bán và Kế toán Nhà bán gửi được Khiếu nại từ Cổng Nhà bán, với các loại riêng: Phí, hóa đơn, cờ gian lận, tạm dừng Chiến dịch (FR-98). Khiếu nại này dùng cùng trạng thái, với Nhà bán ở vị trí của Thành viên.

#### FR-67: Xử lý Khiếu nại

CSKH tiếp nhận và phân loại Khiếu nại, tra cứu Lượt chuyển đổi và danh sách Đơn chưa quy được. Khi cần, CSKH đề xuất ghi nhận đơn thủ công. Kế toán duyệt đề xuất đó, rồi hệ thống tạo Đơn ghi nhận và Bút toán.

**Hệ quả (kiểm thử được):**
- Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate.
- Chỉ ghép được một đơn cho Thành viên khi có Lượt chuyển đổi của chính Thành viên đó, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước Thời điểm đặt đơn, và giá trị đơn khớp.
- Đơn đã ghép tay mà sau đó được đồng bộ về với Sub_id khác thì bị gắn cờ xung đột cho Kế toán, không tạo Bút toán thứ hai.
- Đơn ghép muộn dùng Chính sách theo Thời điểm đặt đơn, và nhận Trạng thái đơn hiện tại của đơn.
- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được, mặc định 3 ngày làm việc `[ASSUMPTION]`. Khiếu nại sắp quá hạn được báo cho CSKH.
- **Khiếu nại về đơn của Mạng trực tiếp** chuyển cho Quản lý Nhà bán trực tiếp, vì kênh ở đây chính là Nhà bán, bên bị khiếu nại. Khiếu nại của Nhà bán trực tiếp (FR-66) cũng chuyển cho Quản lý Nhà bán trực tiếp; loại Phí và hóa đơn chuyển cho Kế toán công nợ.
  - Bằng chứng: lượt click theo `click_id`, mã đơn, ảnh xác nhận đơn, postback lưu nguyên bản (FR-103).
  - Ghi nhận thủ công với Mạng trực tiếp không cần đơn có trong báo cáo của Nhà bán, nhưng cần lượt click hợp lệ hoặc Mã sale (FR-106).
  - Kết luận "Sale đúng" thì Quản lý Nhà bán trực tiếp đề xuất ghi đơn, hoặc Giao dịch bù trừ do nền tảng khởi tạo (FR-108). Chủ Nhà bán nhận thông báo, và có 7 ngày để phản đối kèm bằng chứng `[ASSUMPTION]`. Owner duyệt.

### 5.16 Khung Lĩnh vực động: Lĩnh vực, Nhà bán, Chương trình & Bộ kết nối

**Mô tả:**
- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình (NFR-11). TMĐT và ba Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.
- Mỗi Chương trình nối với hệ thống bên ngoài qua một Bộ kết nối theo giao diện chuẩn. Luồng lõi (Lượt chuyển đổi, Đơn ghi nhận, Sổ hoàn tiền, Chính sách, chi trả) chỉ làm việc với giao diện chuẩn đó.
- Mở một Lĩnh vực hay Nhà bán mới đi qua một quy trình có checklist và người duyệt (FR-88). Thứ tự mở Lĩnh vực là quyết định vận hành, không cố định trong PRD.
- Mạng trực tiếp (§5.19) dùng chính khung này: mỗi Nhà bán trực tiếp là một Nhà bán, có một Chương trình thuộc Mạng trực tiếp, nối qua Bộ kết nối Mạng trực tiếp.

**Ranh giới giữa cấu hình và code:**

| Việc | Cấu hình trong CMS | Cần phát hành phiên bản mới |
|---|---|---|
| Thêm Lĩnh vực, Ngành hàng, thuộc tính, tham số | ✔ | Chỉ khi cần kiểu dữ liệu hoặc loại tham số mới mà hệ thống chưa hỗ trợ |
| Thêm Nhà bán, Chương trình trên Mạng affiliate đã có Bộ kết nối | ✔ | |
| Thêm Nhà bán dùng link mẫu, postback, file đối soát hoặc datafeed chuẩn | ✔ (Bộ kết nối chung) | |
| Thêm Nhà bán hoặc Mạng affiliate chỉ có API riêng | | ✔ một Bộ kết nối mới; luồng lõi không đổi |
| Thêm Nhà bán trực tiếp dùng Postback S2S, plugin đã có, Mã nhúng JavaScript hoặc tải file | ✔ (Bộ kết nối Mạng trực tiếp) | |
| Plugin cho một nền tảng web mới | | ✔ một Bộ kết nối Mạng trực tiếp mới; luồng lõi không đổi |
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
- Thời gian duyệt dự kiến; ngưỡng, phí và chu kỳ thanh toán của kênh (mẫu M12); thời hạn thu hồi tối đa; với Mạng trực tiếp, thời hạn gửi yêu cầu Giao dịch bù trừ (mặc định 30 ngày sau ngày khóa, FR-108);
- tham số Sub_id; bảng ánh xạ trạng thái của kênh sang Trạng thái đơn và mốc ngày (FR-22); cơ chế xác thực postback (FR-86);
- Năng lực (FR-81);
- cờ **"Cho Sale lấy link"**, mặc định tắt (xem hệ quả).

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
- Cờ "Cho Sale lấy link" mặc định tắt cho mọi Chương trình không thuộc Mạng trực tiếp. Chỉ Owner bật được, và phải đính kèm một trong các căn cứ: tư cách MCN của Shopee, tư cách TAP của TikTok Shop, văn bản chấp thuận Bên Liên Kết Thứ Cấp của Lazada, hoặc ghi chú "Owner chấp nhận rủi ro" (§9.3 ĐK-14). Mỗi lần bật, tắt được ghi Nhật ký kiểm toán.
- Khi cờ bật, Sale lấy được Link sale cho Sản phẩm của Chương trình đó (FR-101). Owner phải khai quy tắc phí phía Sale ở phạm vi Chương trình (FR-94) trước khi bật; chưa có quy tắc thì không bật được `[ASSUMPTION]`.
- Khi cờ tắt, Sale không lấy được link mới của Chương trình đó. Đơn có Thời điểm đặt đơn trước lúc tắt giữ Hoa hồng sale. Đơn từ link đã phát, đặt sau lúc tắt, vẫn ghi Hoa hồng sale tới hết cookie của kênh, vì link sàn đã phát không thu hồi được `[ASSUMPTION]`.
- Chương trình khai được "kênh trả thẳng cho Sale", ví dụ khi đi qua MCN mà Shopee tự trả cho đơn vị thứ cấp [M-110]. Khi đó nền tảng chỉ cấp Link sale và báo cáo, không ghi Hoa hồng sale `[ASSUMPTION]`.
- Link sàn phát lại từ tài khoản của Chủ hệ thống có thể làm kênh thu hồi Hoa hồng hoặc khóa tài khoản, và việc đó ảnh hưởng cả app hoàn tiền [M-106][M-110] (R-29).
- Chương trình thuộc Mạng trực tiếp luôn cho Sale lấy link; cờ không áp dụng.

#### FR-86: Bộ kết nối theo giao diện chuẩn

Mọi trao đổi với hệ thống bên ngoài của kênh affiliate hoặc Nhà bán đi qua Bộ kết nối. Giao diện chuẩn gồm các thao tác:
- nhận diện Link gốc và lấy thông tin Sản phẩm;
- sinh Link hoàn tiền có Sub_id, kể cả link mở app;
- tìm kiếm Sản phẩm và lấy giá theo bộ tham số;
- lấy Deal, Voucher, tín hiệu xu hướng và media;
- lấy tỉ lệ Hoa hồng;
- lấy Đơn ghi nhận: kéo theo lịch, nhận postback, hoặc nhập file;
- kiểm tra sức khỏe và hạn mức.

Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Có ba loại cho kênh affiliate bên ngoài, và một nhóm bốn loại cho Mạng trực tiếp:
- **Bộ kết nối Mạng affiliate:** làm một lần cho mỗi mạng (AccessTrade, Ecomobi, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…). Mọi Nhà bán và mọi Lĩnh vực trên mạng đó dùng chung.
- **Bộ kết nối riêng:** cho Nhà bán có API riêng, ví dụ Shopee Affiliate Open API, Agoda.
- **Bộ kết nối chung:** chỉ cấu hình, không cần code. Gồm: link mẫu có chỗ chèn Sub_id; URL nhận postback chung với bảng ánh xạ trường; nhập file đối soát CSV hoặc Excel theo bảng ánh xạ cột; đọc datafeed Sản phẩm CSV hoặc XML theo bảng ánh xạ sang lược đồ thuộc tính của Lĩnh vực.
- **Bộ kết nối Mạng trực tiếp:** cho Chương trình thuộc Mạng trực tiếp (§5.19). Có bốn loại, mỗi loại là một cách ghi nhận đơn: (1) **Postback S2S**, là nền (FR-103); (2) **plugin nền tảng web**, mỗi nền tảng một Bộ kết nối (FR-104); (3) **Mã nhúng JavaScript** cho web nhỏ (FR-105); (4) **xác nhận trong Cổng Nhà bán hoặc tải file**, làm dự phòng (FR-106). Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu, và luôn có loại (4). Với nền tảng bán hàng không gắn được `click_id` (ví dụ KiotViet), loại (4) kèm Mã sale được dùng làm cách chính.

**Hệ quả (kiểm thử được):**
- Dữ liệu từ mọi Bộ kết nối được chuẩn hóa về thuật ngữ của PRD: Sản phẩm theo lược đồ Lĩnh vực, Trạng thái đơn chung, tiền tệ gốc kèm quy đổi VND.
- Thêm một Bộ kết nối mới không làm thay đổi luồng lõi.
- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng. Bộ kết nối chưa đạt thì không gắn được vào Chương trình đang bật.
- Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo: chữ ký, token bí mật, hoặc danh sách IP cho phép (addendum §J). Postback không xác thực bị từ chối và ghi log. Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc, chữ ký HMAC là khuyến nghị, danh sách IP cho phép là tùy chọn (FR-103, addendum §K). Ngoại lệ: Mã nhúng JavaScript (FR-105) dùng mã công khai, chỉ để định danh Nhà bán, không coi là xác thực.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.
- Mỗi file đối soát tải lên ở trạng thái Chờ duyệt. Người duyệt là một Tài khoản quản trị khác người tải lên. Đơn ghi nhận tạo từ file mang nhãn nguồn, và nhãn này hiện khi xác minh chi trả (FR-29).
- Bộ kết nối Mạng trực tiếp phải đạt Kiểm tra tích hợp với từng Nhà bán trực tiếp trước khi Chương trình của Nhà bán đó mở (FR-107). Bộ kiểm thử hợp đồng của plugin chạy lại khi nền tảng web đổi API (R-30).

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
2. Chương trình và kênh affiliate, gồm quyền truy cập API của tài khoản publisher (không áp cho Chương trình thuộc Mạng trực tiếp). *Chương trình.*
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
- Với Nhà bán trực tiếp: mục 1 gồm sàng lọc theo FR-97; mục 9 là Kiểm tra tích hợp đạt cho Bộ kết nối Mạng trực tiếp đang dùng (FR-107).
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
| Chiến dịch (Mạng trực tiếp) | *Nền tảng tạm dừng* | *Đã kết thúc* | — |
| Link sale, Mã sale (Mạng trực tiếp) | Vẫn chuyển hướng, không tính Hoa hồng gốc cho click mới | Ngừng chuyển hướng sau Ngày quyết toán (FR-120) | — |
| Hoa hồng sale đang chờ, phần tạm giữ | Giữ, xử lý tiếp theo FR-108 đến FR-113 | Như cột Tạm dừng, tới Ngày quyết toán (FR-120) | — |
| Số dư trả trước | Giữ | Hoàn theo FR-118 ở Ngày quyết toán (FR-120) | — |

**Hệ quả (kiểm thử được):**
- Mỗi lần đổi trạng thái được ghi Nhật ký kiểm toán, kèm số đối tượng bị ảnh hưởng ở mỗi dòng của bảng.
- Thành viên có Bút toán đang chờ của Chương trình đó nhận thông báo kèm hệ quả với tiền của mình.
- Điều khoản sử dụng có điều tương ứng (FR-63).

#### FR-91: Công tắc tính năng

Owner hoặc Super Admin bật, tắt từng tính năng trên toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán. Danh sách tối thiểu: Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép Nhóm sản phẩm tương đương, Deal, Lịch sử giá, Kho Voucher, Sản phẩm nổi bật, Mạng trực tiếp, Tài khoản trả trước (FR-109, bật từ ngày ra mắt), Mã nhúng JavaScript (FR-105), eKYC Sale (FR-100, mặc định tắt).

**Hệ quả (kiểm thử được):**
- Mọi thay đổi ghi Nhật ký kiểm toán.
- Khi công tắc Yêu cầu chi trả tắt, hệ thống không tạo Yêu cầu chi trả ở thời điểm chốt, và Số dư khả dụng được cộng dồn sang kỳ sau (FR-28). Việc ghi Bút toán không bị ảnh hưởng. Thành viên thấy thông báo "tạm ngưng chi trả".
- Tính năng bị tắt không hiện, thay vì hiện rỗng hoặc báo lỗi (như FR-81).
- Công tắc là cơ chế để một phần chưa đạt Điều kiện ra mắt được ra mắt ở trạng thái tắt (§9.3).
- Công tắc Tài khoản trả trước bật từ ngày ra mắt, theo quyết định của anh ngày 2026-11-26. Owner tắt công tắc khi có ý kiến pháp lý bất lợi về NĐ 52/2024 (§9.3 ĐK-12, R-26).
- Khi công tắc Tài khoản trả trước tắt, hệ thống không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng Tài khoản trả trước được chuyển sang Hợp đồng đối soát theo FR-119.
- Tắt công tắc Mạng trực tiếp hoặc Mã nhúng chỉ chặn đăng ký mới và lượt click mới. Link sale vẫn chuyển hướng nhưng không tính Hoa hồng gốc. Postback và đơn trong cookie window vẫn được xử lý cho tới Ngày quyết toán. Hoa hồng sale và phần tạm giữ đi theo FR-92.
- Bật hoặc tắt công tắc Tài khoản trả trước, Mạng trực tiếp và eKYC Sale chỉ Owner làm được (§4.2).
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
- Áp cho cả Sale: Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với một Sale khác, hoặc với một Thành viên khác người, bị gắn cờ chặn chi. Cờ chặn Sổ nào theo bảng ở FR-100. Đây là biện pháp thay cho quy tắc "một eKYC một tài khoản" của research, vì chưa có eKYC (FR-100, FR-116, R-25).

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
- "Giữ để chi" là ngoại lệ của FR-28: hệ thống tạo một Yêu cầu chi trả cuối, miễn ngưỡng, mỗi khi có Bút toán khả dụng mới. Yêu cầu vẫn đi qua xác minh (FR-29). Quyết định áp cho cả Bút toán chờ duyệt và Bút toán *Chờ nhãn hàng thanh toán*, và áp riêng cho từng Sổ theo bảng ở FR-100.
- Tài khoản nhận tiền và số điện thoại của Thành viên bị khóa vĩnh viễn vào danh sách chặn ở dạng băm (FR-70).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (§4.2).

#### FR-116: Quy tắc gian lận của Mạng trực tiếp

Kiểm soát rủi ro cấu hình thêm các quy tắc cho Mạng trực tiếp, theo research K11 [M-75][M-76]. Bộ quy tắc khởi tạo, với ngưỡng mặc định `[ASSUMPTION]`:
- **CTC tối thiểu:** đơn có thời gian từ lượt click tới đơn dưới 5 giây bị gắn cờ (*Bị gắn cờ*). Dưới 15 giây thì cộng điểm rủi ro cho Sale.
- **Đơn trễ:** cảnh báo khi trên 30% đơn của một Sale trong 30 ngày đến sau hơn 24 giờ kể từ lượt click, là dấu hiệu click stuffing.
- **CVR theo kênh:** cảnh báo khi tỉ lệ chuyển đổi của một Sale vượt mức chuẩn của loại kênh bán hàng đã khai: mạng xã hội 3%, coupon 15%, email 25%.
- **Proxy:** lượt click từ proxy hoặc IP ẩn danh chỉ bị gắn cờ và cộng điểm rủi ro, không bị chặn. Kiểm soát rủi ro xem lại sau 1–2 tuần rồi mới quyết định chặn, vì cờ proxy có dương tính giả.
- **Hoàn tiền theo Sale:** báo cáo hằng tuần tỉ lệ đơn bị hủy hoặc trả hàng theo Sale. Cảnh báo khi tỉ lệ trên 30%, với từ 10 đơn trong 30 ngày.
- **Trùng danh tính:** Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với Sale khác hoặc với Thành viên khác người bị gắn cờ chặn chi (FR-70). Quy tắc "một eKYC một tài khoản" của research không dùng, vì chưa có eKYC (R-25).
- **Tự mua:** đơn qua Link sale hoặc Mã sale của một Sale là Đơn tự mua khi có một trong ba dấu hiệu: lượt click qua Link sale đến từ phiên đăng nhập của chính tài khoản Thành viên của Sale đó; mã băm số điện thoại người mua trong postback trùng số điện thoại của Sale (FR-103); hoặc người mua được nhận diện là một Thành viên có cùng Tài khoản nhận tiền với Sale. Đơn tự mua được quy lại theo FR-112. Thiết bị trùng với thiết bị của Sale chỉ cộng điểm rủi ro, không tự quy lại `[ASSUMPTION]`.
- **Mã sale tăng đột biến:** cảnh báo khi số đơn theo một Mã sale trong 7 ngày gấp 3 lần trung bình của 4 tuần trước `[ASSUMPTION]`, là dấu hiệu mã bị rò lên trang coupon.
- **Mã nhúng:** đơn từ Mã nhúng có Giá trị thuần lệch bất thường so với giá của Sản phẩm gắn với `click_id` trong datafeed (mặc định gấp 5 lần `[ASSUMPTION]`) bị gắn cờ (FR-105). Cảnh báo khi trên 50% đơn từ Mã nhúng của một Sale bị hủy với lý do "Nhà bán chưa xác nhận", với từ 10 đơn trong 90 ngày `[ASSUMPTION]`.

**Quy tắc phía Nhà bán.** Mọi dữ kiện quyết định tiền đều do Nhà bán tự khai, nên Mạng trực tiếp có thêm nhóm quy tắc cho Nhà bán trực tiếp (R-32). Người rà là Quản lý Nhà bán trực tiếp. Ngưỡng mặc định `[ASSUMPTION]`:
- tỉ lệ đơn có `channel` là mạng khác của một Nhà bán trên 30% trong 30 ngày;
- `event_time` sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ (FR-102);
- tỉ lệ đơn trên click thấp hơn một nửa mức trung vị của các Nhà bán cùng Ngành hàng;
- tỉ lệ hủy với lý do "trả hàng" cao hơn gấp đôi mức chung của Ngành hàng;
- `commission_group` lệch với ánh xạ mã Sản phẩm của nền tảng (FR-103).

**Hệ quả (kiểm thử được):**
- Mỗi lần quy tắc kích hoạt tạo một cảnh báo trong hàng đợi của Kiểm soát rủi ro, kèm bằng chứng: lượt click, CTC, nguồn truy cập.
- Đơn *Bị gắn cờ* không sinh Bút toán Hoa hồng sale cho tới khi Kiểm soát rủi ro gỡ cờ (FR-22). Nhà bán trực tiếp thấy đơn đang được rà, không thấy lý do chi tiết.
- Kiểm soát rủi ro khóa được Sale (FR-100). Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72. Tiền Nhà bán đã trả cho đơn bị xác nhận gian lận được hoàn theo FR-112.
- Ngưỡng của mỗi quy tắc chỉnh được theo Chiến dịch hoặc theo loại kênh bán hàng. Đổi ngưỡng do Kiểm soát rủi ro đề xuất, Owner duyệt (§4.2).
- Đơn từ Mã nhúng không tự khóa; đơn chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán (FR-105, FR-108).

### 5.18 Báo cáo & Nhật ký kiểm toán

**Yêu cầu chức năng:**

#### FR-73: Dashboard vận hành

Các vai trò có Quyền xem dashboard với các chỉ số sau, lọc theo Nhà bán, Chương trình, Ngành hàng, kênh truy cập và khoảng thời gian:
- Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo trạng thái;
- tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại (với Mạng trực tiếp, trừ cả Hoa hồng sale, theo FR-95);
- **Phải trả Thành viên:** tổng phần dương của Số dư chờ duyệt, Số dư khả dụng và số đang khóa chi của mọi Thành viên;
- **Phải thu Thành viên:** tổng các Số dư khả dụng âm, hiện riêng;
- **Phải thu kênh:** tổng Hoa hồng Đã duyệt mà Chủ hệ thống chưa nhận tiền, theo Chương trình;
- số tiền đã chi;
- Khiếu nại đang mở;
- sức khỏe tích hợp;
- Mạng trực tiếp: lượt click, Đơn ghi nhận, Tổng Nhà bán trả, Phí, Hoa hồng sale theo trạng thái (gồm *Chờ nhãn hàng thanh toán*), Số dư trả trước, Phải thu Nhà bán trực tiếp, số Chiến dịch đang tự dừng, kết quả Kiểm tra tích hợp theo Nhà bán trực tiếp (FR-107), và tỉ lệ đơn có `click_id` hợp lệ theo Nhà bán trực tiếp và theo Bộ kết nối (FR-102).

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
- tổn thất: chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả, nợ không thu được của Nhà bán trực tiếp;
- báo cáo Mạng trực tiếp theo Nhà bán trực tiếp và theo tháng: Hoa hồng gốc, Phí theo loại, Tổng Nhà bán trả, Hoa hồng sale, tiền ghi cho Thành viên, phần Chủ hệ thống giữ lại;
- Số dư trả trước và Phải thu Nhà bán trực tiếp theo tuổi nợ, gồm cả phần thiếu của Tài khoản trả trước (FR-109, FR-110);
- danh sách chứng từ và hóa đơn đã xuất cho Nhà bán trực tiếp (FR-111);
- Doanh thu của nền tảng và Hoa hồng sale chuyển cho Sale theo Nhà bán trực tiếp và theo tháng, khớp với hóa đơn GTGT (FR-95, FR-111);
- báo cáo luân chuyển Phải trả Sale theo kỳ, và báo cáo luân chuyển Phải thu Nhà bán trực tiếp theo kỳ, cùng dạng với báo cáo luân chuyển Phải trả Thành viên;
- báo cáo thuế đã khấu trừ theo kỳ nộp, và chứng từ khấu trừ cho từng người nhận (FR-89);
- báo cáo "đã chi chưa khấu trừ" theo Loại người nhận và năm, kèm số thuế ước tính theo từng mẫu của FR-96, để biết mức phơi nhiễm (R-19).

**Hệ quả (kiểm thử được):**
- Báo cáo chi trả theo năm đủ để tính nghĩa vụ thuế, nếu luật sư hoặc kế toán xác nhận có nghĩa vụ đó (§13 Q2).
- Bảng kê chi trả và khấu trừ thuế theo tháng, theo năm và theo Loại người nhận (FR-89, FR-96): người nhận, Loại người nhận, Số định danh của Sale với Sổ hoa hồng sale (CCCD hoặc mã số thuế, FR-100), địa chỉ, số tiền chi, số đã khấu trừ (có thể bằng 0), ngày chi, mã giao dịch. Bảng kê có cả khi Chính sách thuế đang ở mặc định không khấu trừ.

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
- Mạng trực tiếp: sàng lọc, mở, khóa Nhà bán trực tiếp; đổi Chiến dịch và quy tắc hoa hồng; xoay khóa postback; chạy Kiểm tra tích hợp; xác nhận, hủy, sửa đơn trong Cổng Nhà bán; Giao dịch bù trừ; khớp tay khoản nạp và thanh toán; đổi Hạn mức công nợ; hoàn Số dư trả trước; nhập và duyệt sao kê tiền vào (FR-117); đảo khớp khoản nạp; mọi bước của Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118); chuyển hình thức thu tiền (FR-119); chấm dứt hợp đồng (FR-120); đổi tài khoản nhận hoàn của Nhà bán; duyệt, khóa Hồ sơ Sale; đổi Hạng sale; xem hoặc đổi Số định danh của Sale; quy lại Đơn tự mua; bật, tắt cờ "Cho Sale lấy link"; xuất thông tin cho cơ quan quản lý TMĐT;
- bật hoặc tắt Công tắc tính năng và chế độ đội nhỏ; Dừng khẩn cấp hoặc Hủy lịch một phiên bản Chính sách.

**Hệ quả (kiểm thử được):**
- Mỗi bản ghi gồm người thực hiện, Vai trò, thời điểm, đối tượng, giá trị trước và sau (dữ liệu nhạy cảm được che), và địa chỉ IP.
- Không vai trò nào sửa hay xóa được Nhật ký kiểm toán.
- Nhật ký được lưu ít nhất 5 năm `[ASSUMPTION]`.

### 5.19 Mạng affiliate trực tiếp (Trụ cột 5)

**Mô tả:**
- Mạng trực tiếp dành cho Nhà bán có website riêng mà chưa có chương trình affiliate. Nhà bán đăng ký thẳng với nền tảng qua Cổng Nhà bán. Sàn TMĐT vẫn đi qua chương trình affiliate của sàn.
- Mỗi Nhà bán trực tiếp là một Nhà bán (FR-80), có một Chương trình thuộc kênh "Mạng trực tiếp của nền tảng" (FR-85). Trụ cột này dùng lại khung Lĩnh vực động ở §5.16, không có khung song song.
- Sale là Thành viên đăng ký thêm Hồ sơ Sale. Sale lấy Link sale hoặc Mã sale, bán hàng, xem đơn của mình, và nhận Hoa hồng sale theo Kỳ chi trả hiện có (FR-28).
- Sản phẩm của Nhà bán trực tiếp cũng hiện trong app cho Thành viên. Thành viên tự mua qua Link hoàn tiền thì Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT.
- Tham gia Mạng trực tiếp là chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher. Giới hạn nguồn traffic của Chiến dịch (FR-99) chỉ áp cho Sale (FR-115).
- Có bốn cách ghi nhận đơn, mỗi cách là một loại Bộ kết nối (FR-86): Postback S2S làm nền; plugin nền tảng web; Mã nhúng JavaScript cho web nhỏ; xác nhận trong Cổng Nhà bán hoặc tải file làm dự phòng. Kiểm tra tích hợp xác nhận cách ghi nhận đơn chạy đúng trước khi mở.
- Nền tảng thu tiền Nhà bán theo hai hình thức chạy song song: Tài khoản trả trước, và Hợp đồng đối soát tháng có Hạn mức công nợ. Mỗi Nhà bán trực tiếp dùng một hình thức tại một thời điểm, trừ thời gian *Đang chuyển* (FR-119) `[ASSUMPTION]`. Công tắc Tài khoản trả trước bật từ ngày ra mắt (FR-91, FR-109).
- **Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp** cho đơn đó.
- Nền tảng ghi sổ theo mẫu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng; Hoa hồng sale là khoản thu để chuyển cho Sale (FR-95, FR-111). Anh chấp nhận rủi ro giấy phép đi kèm (§7, R-26).
- Phí và thuế lấy từ Chính sách phí và Chính sách thuế (§5.8).
- PRD chỉ nêu năng lực. Bộ trường postback, cách xác thực và cách lưu `click_id` theo từng nền tảng web nằm ở addendum §K.

Phục vụ UJ-9, UJ-10, UJ-11.

**Yêu cầu chức năng:**

#### FR-97: Đăng ký và sàng lọc Nhà bán trực tiếp

Chủ Nhà bán đăng ký trên Cổng Nhà bán và khai: tên doanh nghiệp hoặc hộ kinh doanh, mã số thuế, giấy đăng ký kinh doanh, địa chỉ website riêng, nền tảng web đang dùng, Lĩnh vực và Ngành hàng, giấy chứng nhận của Sản phẩm đặc biệt nếu có, tài khoản ngân hàng đứng tên Nhà bán để nhận hoàn Số dư trả trước, và hình thức thu tiền (Tài khoản trả trước hoặc Hợp đồng đối soát). Quản lý Nhà bán trực tiếp sàng lọc. Khi đạt, hệ thống tạo một Nhà bán (FR-80) và một Chương trình thuộc kênh "Mạng trực tiếp của nền tảng" (FR-85), rồi đưa qua quy trình mở ở FR-88.

**Hệ quả (kiểm thử được):**
- Chỉ nhận Nhà bán có website riêng. Hệ thống xác minh quyền quản lý tên miền, ví dụ bằng tệp xác minh hoặc bản ghi DNS `[ASSUMPTION]`. Địa chỉ trên Sàn TMĐT không đăng ký làm website được.
- Sàng lọc theo Điều 25.1.b Luật 122/2025 [M-82]: từ chối hàng cấm kinh doanh, hàng đa cấp không có giấy chứng nhận, hàng đã bị công khai vi phạm trên Hệ thống quản lý TMĐT, và khi cơ quan có thẩm quyền yêu cầu. Danh sách chặn ở FR-64 và Hồ sơ pháp lý của Lĩnh vực, Ngành hàng (FR-84) cũng áp.
- Mỗi lần sàng lọc lưu người sàng lọc, căn cứ, kết quả và ngày. Hệ thống nhắc sàng lọc lại mỗi 12 tháng `[ASSUMPTION]`, và ngay khi có Yêu cầu gỡ liên quan (FR-65).
- Nhà bán trực tiếp chỉ sang *Đang mở* khi: đã đạt sàng lọc; có hình thức thu tiền đang hiệu lực (Tài khoản trả trước đã được chọn, hoặc Hợp đồng đối soát đã ký); đã đạt Kiểm tra tích hợp (FR-107); và Owner duyệt (FR-88).
- Hồ sơ đăng ký trùng mã số thuế hoặc tên miền với một Nhà bán đã có thì bị chặn và chuyển cho Quản lý Nhà bán trực tiếp.
- Nhà bán không đạt sàng lọc nhận lý do. Nhà bán đã mở mà sau đó vi phạm thì Chương trình chuyển sang *Tạm dừng* và chịu các hệ quả ở FR-92.
- Nhà bán chỉ nạp được tiền sau khi Owner duyệt mở. Chiến dịch chỉ *Đang chạy* khi Số dư trả trước đủ tạm giữ cho đơn (FR-99, FR-109).
- Lựa chọn Tài khoản trả trước chỉ hiện khi công tắc Tài khoản trả trước đang bật (FR-91). Công tắc này bật từ ngày ra mắt.
- Đổi hình thức thu tiền theo FR-119. Chấm dứt hợp đồng theo FR-120.

#### FR-98: Cổng Nhà bán

Cổng Nhà bán là ứng dụng web cho người dùng của Nhà bán trực tiếp (§4.4). Cổng có: hồ sơ và giấy tờ; Tài khoản Cổng Nhà bán; tích hợp và Kiểm tra tích hợp; Chiến dịch; Sale tham gia và Mã sale; danh sách đơn; Tài khoản trả trước hoặc Hợp đồng đối soát; chứng từ và hóa đơn; báo cáo; Khiếu nại (FR-66).

**Hệ quả (kiểm thử được):**
- Tài khoản Cổng Nhà bán tách khỏi tài khoản Thành viên và Tài khoản quản trị, kể cả khi cùng một người. Đăng nhập Cổng Nhà bán bắt buộc xác thực hai lớp `[ASSUMPTION]`.
- Mỗi Tài khoản Cổng Nhà bán thuộc đúng một Nhà bán trực tiếp, và có vai trò Chủ Nhà bán hoặc Kế toán Nhà bán (§4.4). Mỗi Nhà bán trực tiếp luôn có ít nhất một Chủ Nhà bán.
- Người dùng chỉ thấy dữ liệu của Nhà bán trực tiếp của mình (NFR-18).
- Danh sách đơn hiện: mã đơn của Nhà bán, Thời điểm đặt đơn, Giá trị thuần, Trạng thái đơn, ngày khóa, Tổng Nhà bán trả, và Tên hiển thị của Sale hoặc ghi "người mua qua app hoàn tiền". Cổng không hiện dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng.
- Cổng hiện Số dư trả trước (tạm giữ và còn dùng được) hoặc dư nợ so với Hạn mức công nợ, và cảnh báo khi Chiến dịch sắp tự dừng (FR-109, FR-110).
- Khóa postback (token, khóa HMAC) chỉ hiện một lần khi tạo. Chủ Nhà bán xoay được khóa; khóa cũ còn hiệu lực 24 giờ để Nhà bán chuyển sang khóa mới `[ASSUMPTION]`.
- Mọi thao tác đổi Chiến dịch, tích hợp, trạng thái đơn và tiền được ghi Nhật ký kiểm toán, kèm Tài khoản Cổng Nhà bán đã thực hiện (FR-75).
- **Đổi tài khoản ngân hàng nhận hoàn.** Chủ Nhà bán phải xác thực lại. Hệ thống thông báo tới mọi Chủ Nhà bán và tới email đăng ký. Tên tài khoản phải khớp tên doanh nghiệp hoặc hộ kinh doanh đã sàng lọc (FR-97). Quản lý Nhà bán trực tiếp xác minh, có chứng từ. Trong 7 ngày sau khi đổi `[ASSUMPTION]`, không tạo được Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118). Mọi lần đổi được ghi Nhật ký kiểm toán.
- Chủ Nhà bán và Kế toán Nhà bán gửi được Khiếu nại về Phí, hóa đơn, cờ gian lận và việc tạm dừng Chiến dịch, theo luồng của FR-66 và FR-67.

#### FR-99: Chiến dịch

Chủ Nhà bán tạo Chiến dịch trong Chương trình của mình. Mỗi Chiến dịch khai:
- Sản phẩm hoặc Ngành hàng tham gia, hoặc cả website;
- quy tắc hoa hồng chọn từ Thư viện mẫu hoa hồng (FR-87), ví dụ % Giá trị thuần theo Ngành hàng, hoặc số tiền cố định mỗi đơn;
- cookie window: mặc định 30 ngày, tối đa 90 ngày [M-70][M-74];
- thời hạn trả hàng của Nhà bán, dùng để tính Thời hạn khóa đơn (FR-108), và cờ tự duyệt khi hết hạn, mặc định bật. Nhà bán khai thời hạn trả hàng tính từ ngày đặt đơn, tức đã cộng thời gian giao dự kiến; Cổng Nhà bán ghi rõ hướng dẫn này. Cờ tự duyệt không áp cho đơn từ Mã nhúng (FR-105);
- Kỳ hiệu lực;
- Sale được tham gia: mọi Sale, theo Hạng sale, hoặc chỉ Sale được Nhà bán duyệt;
- giới hạn nguồn traffic, ví dụ cấm brand bidding hay cấm trang coupon (mẫu M13).

Chiến dịch có các trạng thái *Nháp*, *Đang chạy*, *Tạm dừng do thanh toán*, *Nhà bán tạm dừng*, *Nền tảng tạm dừng* và *Đã kết thúc*. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Ai thực hiện |
|---|---|---|
| *Nháp* | *Đang chạy* | Chủ Nhà bán, khi Chương trình *Đang mở* và hình thức thu tiền đủ điều kiện. Không cần Quản lý Nhà bán trực tiếp duyệt trước `[ASSUMPTION]` |
| *Đang chạy* | *Tạm dừng do thanh toán* | Hệ thống (FR-109, FR-110) |
| *Tạm dừng do thanh toán* | *Đang chạy* | Hệ thống, khi điều kiện đã được khắc phục |
| *Đang chạy* | *Nhà bán tạm dừng* | Chủ Nhà bán |
| *Nhà bán tạm dừng* | *Đang chạy* | Chủ Nhà bán |
| mọi trạng thái trừ *Đã kết thúc* | *Nền tảng tạm dừng* | Quản lý Nhà bán trực tiếp, kèm lý do |
| *Nền tảng tạm dừng* | trạng thái trước đó | Quản lý Nhà bán trực tiếp, khi vi phạm đã được khắc phục |
| mọi trạng thái | *Đã kết thúc* | Hệ thống, khi hết Kỳ hiệu lực hoặc khi chấm dứt hợp đồng (FR-120); hoặc Chủ Nhà bán |

**Hệ quả (kiểm thử được):**
- Chiến dịch chỉ *Đang chạy* khi Chương trình *Đang mở* (FR-88) và hình thức thu tiền đủ điều kiện (FR-109, FR-110).
- Hệ thống tự chuyển Chiến dịch sang *Tạm dừng do thanh toán* khi phần còn dùng được của Số dư trả trước không đủ tạm giữ cho một đơn mới (FR-109), khi dư nợ vượt Hạn mức công nợ, hoặc khi có hóa đơn quá hạn (FR-110). Hệ thống tự chuyển lại *Đang chạy* khi điều kiện đã được khắc phục, không cần Owner duyệt. Với Tài khoản trả trước, điều kiện là Phải thu Nhà bán trực tiếp bằng 0 và phần còn dùng được lớn hơn 0.
- Khi Chiến dịch không *Đang chạy*, Link sale vẫn đưa người mua tới trang của Nhà bán, nhưng lượt click mới không được tính Hoa hồng gốc. Đơn từ lượt click trước lúc dừng vẫn được ghi nhận và tính tiền trong cookie window `[ASSUMPTION]`. Sale nhận thông báo rằng đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* có thể không được chi nếu Nhà bán không thanh toán (FR-110). Cổng Sale hiện nhãn rủi ro này trên từng đơn đó.
- Đổi quy tắc hoa hồng áp theo Thời điểm đặt đơn, không áp ngược. Giảm hoa hồng phải báo cho Sale đang tham gia ít nhất 7 ngày trước khi có hiệu lực `[ASSUMPTION]`; tăng hoa hồng có hiệu lực ngay.
- Cookie window lớn hơn 90 ngày không lưu được.
- Quản lý Nhà bán trực tiếp chuyển được Chiến dịch sang *Nền tảng tạm dừng* khi có vi phạm hoặc Yêu cầu gỡ (FR-65, FR-115).
- Hoàn tiền dự kiến của Thành viên và "Bạn nhận X" của Sale tính từ quy tắc hoa hồng của Chiến dịch đang chạy (FR-7, FR-95).
- Hai Chiến dịch đang chạy cùng chứa một Sản phẩm thì Chiến dịch có phạm vi hẹp hơn thắng (Sản phẩm, rồi Ngành hàng, rồi cả website); cùng phạm vi thì Chiến dịch tạo sau thắng `[ASSUMPTION]`.
- Đơn lấy Chiến dịch theo `click_id`. `campaign_id` trong postback khác Chiến dịch của `click_id` thì hệ thống ghi cảnh báo cho Quản lý Nhà bán trực tiếp, và vẫn dùng Chiến dịch của `click_id`.
- Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán tự đặt, không phải thay đổi cấu hình tài chính (§4.2). Quản lý Nhà bán trực tiếp nhận cảnh báo khi quy tắc vượt ngưỡng bất thường của Ngành hàng `[ASSUMPTION]`.

#### FR-100: Hồ sơ Sale và đăng ký làm Sale

Thành viên bấm "Đăng ký làm Sale" và khai Hồ sơ Sale:
- họ tên, số điện thoại và email, lấy từ tài khoản Thành viên;
- Tên hiển thị của Sale: tên Sale chọn để Nhà bán trực tiếp thấy, không phải họ tên;
- loại Sale: cá nhân, hộ kinh doanh hoặc doanh nghiệp. Hộ kinh doanh và doanh nghiệp khai thêm tên và mã số thuế;
- Số định danh của Sale: với Sale cá nhân là số CCCD hoặc mã số thuế cá nhân, kèm địa chỉ; với Sale hộ kinh doanh và Sale doanh nghiệp là mã số thuế đã khai. Đây là số tự khai, không phải eKYC;
- kênh bán hàng: loại kênh (mạng xã hội, website, nhóm chat, email, coupon…) và địa chỉ;
- Tài khoản nhận tiền của Sale: mặc định dùng lại Tài khoản nhận tiền của Thành viên. Sale hộ kinh doanh và Sale doanh nghiệp khai tài khoản đứng tên tổ chức;
- đồng ý Điều khoản Sale, và mục đích xử lý dữ liệu riêng cho Sale.

Hồ sơ Sale có các trạng thái *Chờ duyệt*, *Đã duyệt*, *Bị từ chối*, *Tạm khóa*, *Khóa vĩnh viễn* và *Đã đóng*.

**Hệ quả (kiểm thử được):**
- Sale dùng chung tài khoản và đăng nhập với Thành viên `[ASSUMPTION]`. Một Thành viên có tối đa một Hồ sơ Sale.
- Hồ sơ Sale được duyệt tự động khi không có dấu hiệu chống gian lận (FR-70, FR-116). Có cờ thì Quản lý Nhà bán trực tiếp duyệt tay `[ASSUMPTION]`. Chiến dịch chọn "chỉ Sale được Nhà bán duyệt" thì Chủ Nhà bán duyệt thêm cho Chiến dịch đó (FR-99).
- Hồ sơ *Bị từ chối* thì Sale nhận lý do, sửa và nộp lại được.
- **Số định danh của Sale.** Thời điểm bắt buộc khai là một cấu hình có hai giá trị, như FR-2: "trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale" (mặc định) và "lúc đăng ký làm Sale". Đổi cấu hình này không cần phát hành phiên bản mới, do Owner thực hiện, và được ghi Nhật ký kiểm toán.
  - Khi Số dư khả dụng của Sổ hoa hồng sale lần đầu đạt ngưỡng chi trả, Sale nhận thông báo nhắc khai. Tới thời điểm chốt mà chưa khai thì hệ thống không tạo Yêu cầu chi trả cho Sổ hoa hồng sale, và số dư được cộng dồn sang kỳ sau (FR-28).
  - Số định danh của Sale là dữ liệu nhạy cảm: mã hóa khi lưu, che khi hiển thị (NFR-5). Chỉ Owner, và Kế toán khi xử lý chi trả hoặc lập bảng kê, xem được bản đầy đủ. Mỗi lần xem được ghi Nhật ký kiểm toán (§4.2).
  - Số định danh trùng giữa hai Hồ sơ Sale thì hồ sơ khai sau bị gắn cờ chặn chi (FR-70).
  - Đổi Số định danh cần xác thực lại bằng OTP, như FR-3, và được ghi Nhật ký kiểm toán.
  - Ngưỡng thuế năm và cảnh báo 1 tỷ đồng tính theo Số định danh, trên mọi Sổ của cùng một người (FR-96).
- Sale hộ kinh doanh và Sale doanh nghiệp được Kế toán kiểm mã số thuế bằng tra cứu công khai trước khi áp Loại người nhận tương ứng `[ASSUMPTION]`. Chưa kiểm xong thì Yêu cầu chi trả áp Loại người nhận Sale cá nhân `[ASSUMPTION]`.
- Kế toán đặt thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống" cho Sale khi có. Sale không tự khai thuộc tính này. Khi có thuộc tính này, hệ thống áp mẫu thuế 10% cho khoản từ 5 triệu đồng/lần (FR-96).
- Tài khoản nhận tiền của Sale mặc định là tham chiếu tới Tài khoản nhận tiền của Thành viên: đổi một bên thì đổi cả hai, và quy tắc 48 giờ của FR-3 áp cho cả hai Sổ. Sale khai tài khoản riêng thì hai tài khoản độc lập.
- Đổi Tài khoản nhận tiền của Sale theo cùng quy tắc của FR-3: OTP, chưa chi tới tài khoản mới khi đổi trong 48 giờ trước thời điểm chốt, thông báo bảo mật.
- Điều khoản Sale có tối thiểu:
  - Sale là người chuyển tải sản phẩm quảng cáo và phải thông báo việc quảng cáo (Điều 15a Luật Quảng cáo) [M-102];
  - Sale cung cấp thông tin để xác thực, từ chối nội dung vi phạm, và gỡ link khi được yêu cầu (Điều 26 Luật 122/2025) [M-83];
  - cấm cookie stuffing, chèn click, đơn ảo; cấm thông đồng với Nhà bán để tạo đơn;
  - cấm đăng Mã sale lên trang coupon, cấm typosquatting và brand bidding, khi Chiến dịch cấm;
  - tuân thủ giới hạn nguồn traffic của từng Chiến dịch;
  - phải khai báo nếu dùng tiện ích trình duyệt để phát link;
  - đơn Sale tự mua qua Link sale hoặc Mã sale của chính mình không tính Hoa hồng sale; đơn đó được tính như Thành viên mua qua app hoàn tiền (FR-112);
  - Hoa hồng sale là khoản nền tảng thu của Nhà bán trực tiếp để chuyển cho Sale, và chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó (FR-113). Nhà bán không thanh toán thì Hoa hồng sale có thể không được chi (FR-110).
- **Chưa làm eKYC Sale**, theo quyết định của anh ngày 2026-11-26; anh chấp nhận rủi ro (R-25). Hồ sơ Sale có sẵn trường trạng thái eKYC, và Công tắc "eKYC Sale" (FR-91) mặc định tắt. Khi công tắc bật, Sale chưa xác thực không lấy được Link sale hay Mã sale mới. Link sale và Mã sale đã cấp cho Sale chưa xác thực tiếp tục được tính Hoa hồng gốc thêm 30 ngày `[ASSUMPTION]`, rồi ngừng cho tới khi Sale xác thực; Sale nhận thông báo. Việc tích hợp nhà cung cấp eKYC được làm khi quyết định bật (§9.2).
- Thay cho quy tắc "một eKYC một tài khoản", Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với một Sale khác, hoặc với một Thành viên khác người, bị gắn cờ chặn chi (FR-70).
- Quản lý Nhà bán trực tiếp gán Hạng sale. Đổi Hạng sale của một Sale khi hai hạng có Phí khác nhau là thay đổi cấu hình tài chính, cần Owner duyệt (§4.2).
- Quản lý Nhà bán trực tiếp và Kiểm soát rủi ro tạm khóa và mở tạm khóa được Hồ sơ Sale. Khóa vĩnh viễn do một trong hai Vai trò này đề xuất, Owner duyệt (FR-72). Sale bị khóa không lấy được link mới, và Link sale cũ ngừng được tính Hoa hồng gốc (FR-112). Việc chi đi theo FR-72.
- Sổ bị chặn theo từng sự kiện `[ASSUMPTION]`:

  | Sự kiện | Sổ hoàn tiền | Sổ hoa hồng sale |
  |---|---|---|
  | Khóa Thành viên (FR-72) | Chặn | Chặn |
  | Tạm khóa hoặc khóa vĩnh viễn Hồ sơ Sale | Không chặn | Chặn |
  | Cờ chặn chi do trùng giữa hai Hồ sơ Sale (FR-70) | Không chặn | Chặn |
  | Cờ chặn chi do trùng giữa hai Thành viên, hoặc giữa Sale và Thành viên khác người (FR-70) | Chặn | Chặn |
  | Tài khoản nhận tiền mang nhãn "cần kiểm tra" (FR-29) | Chặn nếu Sổ dùng tài khoản đó | Chặn nếu Sổ dùng tài khoản đó |

- Không bù trừ chéo giữa hai Sổ `[ASSUMPTION]`. Số dư âm của Sổ này không trừ vào Sổ kia.
- Khi Sale tự đóng Hồ sơ Sale, Sổ hoa hồng sale được xử lý theo các lựa chọn của FR-4. Hồ sơ sang *Đã đóng*; tài khoản Thành viên vẫn dùng được.
- Hồ sơ Sale là dữ liệu cá nhân. Tài khoản nhận tiền và Số định danh của Sale là dữ liệu nhạy cảm, theo hướng thận trọng (§7, NFR-5).

#### FR-101: Cổng Sale, Link sale và Mã sale

Trong Cổng Sale, Sale xem danh sách Sản phẩm của các Chiến dịch *Đang chạy* mà mình được tham gia, kèm "Bạn nhận X" (FR-95), và lọc được theo Lĩnh vực, Ngành hàng và Nhà bán. Sale lấy Link sale cho một Sản phẩm hoặc một trang của Nhà bán trực tiếp, hoặc nhận Mã sale do Nhà bán gán.

**Hệ quả (kiểm thử được):**
- Mỗi Link sale mang Sub_id loại Sale và trỏ tới Điểm nhận click (FR-102). Sub_id không chứa dữ liệu cá nhân.
- Sale xem được: lượt click; Đơn ghi nhận của mình, gồm mã đơn che một phần, Giá trị thuần, Trạng thái đơn, ngày khóa và lý do khi bị hủy; Hoa hồng sale theo trạng thái; ngày dự kiến được chi (FR-113). Sale không thấy dữ liệu cá nhân người mua.
- Đơn tự mua hiện trong Cổng Sale với lý do "đơn tự mua, tính như mua qua app hoàn tiền" (FR-112). Đơn phát sinh trong lúc Chiến dịch *Tạm dừng do thanh toán* mang nhãn rủi ro của FR-99.
- Sale chỉ thấy Sản phẩm của Chương trình sàn khi cờ "Cho Sale lấy link" của Chương trình đó bật (FR-85). Link sale của Chương trình sàn sinh qua Bộ kết nối của Chương trình, mang Sub_id loại Sale. Sản phẩm của Chương trình sàn trong Cổng Sale lấy từ tìm kiếm hoặc datafeed của Bộ kết nối đó (FR-86), không qua Chiến dịch. Link sale sàn không đi qua Điểm nhận click.
- Mỗi Mã sale gắn đúng một Sale và một Chiến dịch. Gỡ Mã sale khỏi Sale thì đơn dùng mã đó sau thời điểm gỡ không quy về Sale đó nữa.
- Sale bị khóa, hoặc chưa eKYC khi Công tắc eKYC Sale đang bật, không lấy được Link sale mới (FR-100).
- Cổng Sale là một khu vực của web cho Thành viên (§8) `[ASSUMPTION]`.

#### FR-102: Điểm nhận click, `click_id` và attribution

Mọi Link sale và mọi Link hoàn tiền tới Nhà bán trực tiếp đi qua Điểm nhận click. Điểm nhận click ghi lượt click, cấp `click_id`, rồi chuyển hướng 302 tới trang đích của Nhà bán trực tiếp, với `click_id` trong một tham số URL có tên riêng của nền tảng.

**Hệ quả (kiểm thử được):**
- Mỗi lượt click có một `click_id` duy nhất. Từ `click_id`, hệ thống truy ra Sub_id (Sale, Thành viên, Bài đăng hoặc khách), Chiến dịch, Sản phẩm và thời điểm click.
- Bộ kết nối giữ `click_id` trong cookie window của Chiến dịch, rồi ghi `click_id` vào thuộc tính của đơn khi đặt hàng. Mỗi Bộ kết nối có cách dự phòng khi không đọc được cookie (addendum §K) [M-53][M-56].
  - Với Postback S2S từ hệ thống tự xây và plugin WooCommerce, cookie là cookie first-party trên tên miền của Nhà bán, do máy chủ đặt (HttpOnly, Secure).
  - Với ứng dụng Haravan, Sapo và Shopify, cách giữ `click_id` qua nhiều phiên chưa được kiểm chứng (§13 Q33, Q34). Trên Safari, cookie window thực tế có thể chỉ còn 24 giờ hoặc 7 ngày [M-53], cho tới khi spike kỹ thuật xác nhận cách khác.
- Cookie window theo Chiến dịch: mặc định 30 ngày, trần 90 ngày. Đơn có Thời điểm đặt đơn quá cookie window kể từ lượt click thì được ghi nhận nhưng không tính Hoa hồng gốc.
- Thời điểm đặt đơn dùng để xét cookie window là giá trị muộn hơn giữa `event_time` và thời điểm click, nhưng không sớm hơn 48 giờ trước thời điểm nhận postback đầu tiên của đơn `[ASSUMPTION]`. `event_time` muộn hơn thời điểm nhận postback thì lấy thời điểm nhận.
- Đơn chỉ có Mã sale, không có `click_id`, được miễn điều kiện cookie window và các quy tắc dựa trên click. FR-116 có quy tắc "Mã sale tăng đột biến" cho mã bị rò.
- **Giữa các Sale, và giữa Sale với Link hoàn tiền, trong Mạng trực tiếp:** last click. Đơn được quy cho `click_id` mà Nhà bán gửi trong postback, tức lượt click cuối trên trình duyệt người mua [M-72].
- Đơn có Mã sale của một Sale và `click_id` của người khác thì quy về Sale của Mã sale `[ASSUMPTION]`.
- **Khử trùng lặp giữa các mạng:** Nhà bán gửi kênh last click trong trường `channel` [M-57]. `channel` là một mạng khác thì đơn được ghi nhận, nhưng không tính Hoa hồng gốc và Phí trên đơn. Thiếu `channel` thì đơn được tính cho Mạng trực tiếp, trừ khi hợp đồng của Nhà bán khai khác `[ASSUMPTION]`.
- Điểm nhận click không phụ thuộc luồng lõi: vẫn chuyển hướng được khi các phần khác của hệ thống đang lỗi (NFR-16).
- Mã nhúng JavaScript (FR-105) không bảo đảm cookie window 30 ngày trên Safari, vì ITP giới hạn cookie do script đặt [M-53].

#### FR-103: Ghi nhận đơn qua Postback S2S

Postback S2S là cách ghi nhận đơn nền của Mạng trực tiếp. Máy chủ của Nhà bán trực tiếp, hoặc plugin, gửi postback tới điểm nhận postback của nền tảng khi đơn được tạo, và khi trạng thái hoặc giá trị đơn thay đổi. Postback mang tối thiểu: mã Nhà bán, mã Chiến dịch, `click_id` hoặc Mã sale, mã đơn, Giá trị thuần, tiền tệ, trạng thái, thời điểm phát sinh, thời điểm gửi, và cờ thử nghiệm. `channel` nên có; thiếu thì áp mặc định ở FR-102. Postback có thể mang thêm mã băm số điện thoại người mua (tùy chọn) để phát hiện Đơn tự mua (FR-116). Bộ trường đầy đủ ở addendum §K [M-56][M-58].

**Hệ quả (kiểm thử được):**
- **Xác thực.** Token bí mật theo Nhà bán trực tiếp là bắt buộc, và chỉ nhận qua header. Postback thiếu hoặc sai token bị từ chối và ghi log [M-64][M-68]. Token không khớp `brand_id` của postback thì postback bị từ chối. Chữ ký HMAC là khuyến nghị: khi Nhà bán bật HMAC, postback sai chữ ký hoặc có thời điểm gửi lệch quá ngưỡng bị từ chối (NFR-17). Danh sách IP cho phép là tùy chọn, mặc định tắt [M-65].
- **Chống trùng.** Khóa là (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21. Gửi lại cùng postback không tạo Đơn ghi nhận mới và không đổi số dư (NFR-4, NFR-17). Postback không có dòng đơn được coi là một dòng với mã dòng "0". Postback sau của cùng mã đơn mà có dòng đơn thì thay thế dòng "0", không tạo Đơn ghi nhận mới.
- **Dòng đơn.** Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm thì dòng đơn (`items`) là bắt buộc; thiếu thì postback bị từ chối kèm lý do. Ngành hàng của mỗi dòng lấy từ ánh xạ mã Sản phẩm của nền tảng (FR-114), không lấy từ `commission_group`. `commission_group` lệch với ánh xạ thì Quản lý Nhà bán trực tiếp nhận cảnh báo (FR-116).
- **Tiền tệ.** Ở bản đầu, Mạng trực tiếp chỉ nhận VND `[ASSUMPTION]`. Postback có `currency` khác bị từ chối kèm lý do.
- **Cập nhật trạng thái.** Trước Thời hạn khóa đơn, postback chuyển đơn sang Đã hủy (hủy, hoàn tiền toàn phần) hoặc sửa Giá trị thuần (hoàn tiền một phần). Hệ thống tính lại theo FR-95 và FR-108. Sau khi khóa, postback đổi trạng thái hoặc giá trị bị từ chối kèm lý do "đơn đã khóa", và Nhà bán được hướng tới Giao dịch bù trừ. Postback có trạng thái `approved` tương đương xác nhận Đã duyệt sớm (FR-106) và khóa đơn ngay (FR-108). Quy tắc này áp cho Postback S2S và plugin, không áp cho Mã nhúng (FR-105).
- Sau khi đơn đã được quy, mọi postback, lần nhập tay hoặc file làm đổi `click_id` hoặc Mã sale của đơn đó đều bị từ chối. Đơn được gắn cờ xung đột cho Quản lý Nhà bán trực tiếp, và Sale hoặc Thành viên bị ảnh hưởng nhận thông báo.
- Postback có cờ thử nghiệm chỉ dùng cho Kiểm tra tích hợp (FR-107). Postback này không tạo Đơn ghi nhận và không sinh Bút toán.
- Đơn có `click_id` không tồn tại, hết hạn, hoặc thuộc Nhà bán khác thì vào danh sách Đơn chưa quy được (FR-21).
- Có API gửi lô đơn, xác thực bằng khóa API, để Nhà bán gửi lại đơn bị sót `[ASSUMPTION]`.
- Mọi postback được lưu nguyên bản cùng kết quả xử lý. Nhà bán xem được trong Cổng Nhà bán; hệ thống phát lại được khi cần (NFR-17).

#### FR-104: Plugin và ứng dụng nền tảng web

Nền tảng cung cấp plugin hoặc ứng dụng cho nền tảng web của Nhà bán trực tiếp. Mỗi plugin là một Bộ kết nối Mạng trực tiếp (FR-86). Plugin làm ba việc: lưu `click_id` khi người mua tới (FR-102); ghi `click_id` vào thuộc tính đơn; gửi đơn và các thay đổi trạng thái về nền tảng bằng postback (FR-103). Plugin cũng đồng bộ danh sách Sản phẩm khi nền tảng web cho phép (FR-114).

Thứ tự làm, theo research K5 [M-50][M-51]:
1. Đợt 1: WooCommerce và Haravan.
2. Đợt 2: Sapo.
3. Đợt 3: Shopify.

Nhanh.vn và KiotViet không có plugin. Nhà bán trên hai nền tảng này dùng Postback S2S hoặc tải file (FR-103, FR-106) [M-44][M-46].

**Hệ quả (kiểm thử được):**
- Mỗi plugin có bộ kiểm thử hợp đồng (FR-86), và chỉ phát hành khi đạt Kiểm tra tích hợp trên một cửa hàng thử của nền tảng đó (§9.3 ĐK-15).
- Plugin xác minh chữ ký webhook khi nền tảng web có ký. Với nền tảng không ký webhook, plugin đối chiếu lại đơn qua API đơn trước khi gửi postback [M-23][M-30].
- Plugin phản hồi webhook trong thời hạn của nền tảng, để nền tảng không xóa đăng ký webhook [M-23].
- Plugin bị gỡ hoặc mất quyền truy cập thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo. Chương trình chạy bằng cách dự phòng (FR-106) cho tới khi tích hợp lại.
- Chương trình đã từng có đơn, nay có lượt click mà không nhận postback nào trong 7 ngày `[ASSUMPTION]`, thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo "tích hợp có thể đã hỏng".
- Phiên bản plugin mới phải đạt Kiểm tra tích hợp trên cửa hàng thử trước khi phát hành.
- Cổng Nhà bán và Cổng Sale hiện cookie window thực tế của từng Bộ kết nối, như FR-105 làm với Mã nhúng (FR-102).
- Plugin chỉ đọc và lưu các trường ở addendum §K.1. Nền tảng không lưu họ tên, số điện thoại, địa chỉ của người mua. Mã băm số điện thoại người mua dùng khóa bí mật, nên không đảo ngược được (FR-103, §7).

#### FR-105: Mã nhúng JavaScript

Web nhỏ không dùng nền tảng có plugin và không tự làm được postback thì gắn Mã nhúng JavaScript của nền tảng vào trang đích và trang cảm ơn. Mã nhúng là một Bộ kết nối Mạng trực tiếp (FR-86).

**Hệ quả (kiểm thử được):**
- Mã nhúng đọc `click_id` từ URL, lưu lại, và gửi đơn từ trang cảm ơn kèm mã đơn, Giá trị thuần và `click_id`.
- Đơn từ Mã nhúng mang nhãn nguồn "mã nhúng". Mã nhúng không gửi được thay đổi trạng thái, nên đơn chỉ hủy hoặc sửa được qua Cổng Nhà bán hoặc tải file (FR-106).
- Cổng Nhà bán ghi rõ giới hạn: trên Safari, cookie do script đặt có thể chỉ giữ 24 giờ khi trang đích nhận URL có click ID, và tối đa 7 ngày trong trường hợp khác [M-53]. Vì vậy Mã nhúng không bảo đảm cookie window của Chiến dịch.
- **Đơn từ Mã nhúng không tự duyệt**, kể cả khi cờ tự duyệt của Chiến dịch bật, theo quyết định của anh ngày 2026-11-26. Mã nhúng chạy trên trình duyệt người mua, nên ai cũng gửi được một đơn bịa tới điểm nhận đơn. Đơn chỉ sang Đã duyệt và bị khóa khi Chủ Nhà bán hoặc Kế toán Nhà bán xác nhận trong Cổng Nhà bán: từng đơn, hàng loạt, hoặc bằng file khớp mã đơn (FR-106).
- Tới mốc 90 ngày kể từ Thời điểm đặt đơn mà Nhà bán chưa xác nhận thì đơn sang Đã hủy với lý do "Nhà bán chưa xác nhận". Sale thấy lý do. Chủ Nhà bán nhận nhắc hằng tuần về đơn chưa xác nhận `[ASSUMPTION]`, và nhắc 7 ngày trước mốc 90 ngày.
- Đơn từ Mã nhúng chưa xác nhận vẫn được tạm giữ ở Tài khoản trả trước như đơn khác (FR-109).
- Mỗi `click_id` tạo tối đa một Đơn ghi nhận từ Mã nhúng. Điểm nhận đơn của Mã nhúng giới hạn tần suất theo `click_id` và theo IP `[ASSUMPTION]`. Đơn có Giá trị thuần lệch bất thường so với giá Sản phẩm trong datafeed (FR-114) bị gắn cờ, theo ngưỡng của FR-116.
- Đơn từ Mã nhúng vẫn được chống trùng theo mã đơn (FR-103), và vẫn đi qua quy tắc gian lận (FR-116).
- Mã nhúng có công tắc riêng (FR-91).

#### FR-106: Xác nhận đơn trong Cổng Nhà bán và tải file

Đây là cách ghi nhận dự phòng, dùng được song song với mọi cách khác. Trong Cổng Nhà bán, Chủ Nhà bán hoặc Kế toán Nhà bán:
- xác nhận Đã duyệt sớm, hủy, hoặc sửa Giá trị thuần của đơn trước khi khóa;
- nhập đơn bị sót, kèm `click_id` hoặc Mã sale;
- tải file CSV hoặc Excel theo mẫu, để tạo đơn hoặc cập nhật trạng thái hàng loạt.

**Hệ quả (kiểm thử được):**
- Nhập tay hoặc tải file vẫn chống trùng theo khóa (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21. Tải lại cùng file không tạo đơn trùng.
- Hệ thống báo dòng lỗi của file và không áp phần lỗi.
- Đơn nhập tay hoặc từ file phải có `click_id` hoặc Mã sale hợp lệ, và lượt click phải nằm trong cookie window, trừ đơn chỉ có Mã sale (FR-102). Không đạt thì đơn không được quy cho Sale hay Thành viên nào.
- Cổng Nhà bán có thao tác xác nhận hàng loạt cho đơn từ Mã nhúng (FR-105).
- Xác nhận Đã duyệt sớm làm đơn bị khóa ngay (FR-108).
- Hủy hoặc giảm giá trị đơn phải chọn lý do: hủy, trả hàng, gian lận, hoặc khác. Sale thấy lý do trên đơn (FR-101).
- Đơn tạo bằng nhập tay hoặc từ file mang nhãn nguồn. Nhãn hiện khi Kế toán xác minh Yêu cầu chi trả của Sale (FR-29).
- Tỉ lệ đơn bị hủy của mỗi Nhà bán trực tiếp được theo dõi. Vượt ngưỡng (mặc định 30% trong 30 ngày, từ 20 đơn `[ASSUMPTION]`) thì Quản lý Nhà bán trực tiếp nhận cảnh báo để rà tranh chấp.
- Sale gửi được Khiếu nại "đơn bị hủy sai" cho đơn bị Nhà bán hủy (FR-66). Quản lý Nhà bán trực tiếp xử lý tranh chấp với Nhà bán (FR-67).
- Chủ Nhà bán báo nghi gian lận cho một đơn đã khóa thì đơn sang *Bị gắn cờ* cho Kiểm soát rủi ro (FR-22, FR-112).

#### FR-107: Kiểm tra tích hợp

Trong Cổng Nhà bán, Chủ Nhà bán chạy Kiểm tra tích hợp cho cách ghi nhận đang dùng. Công cụ chạy lần lượt:
1. lượt click thử qua Điểm nhận click, kiểm `click_id` tới được trang đích;
2. `click_id` được lưu lại bằng cookie hoặc thuộc tính đơn, theo Bộ kết nối;
3. đơn thử: postback có cờ thử nghiệm tới, xác thực đạt, đủ trường bắt buộc, `click_id` khớp lượt click thử;
4. gửi lại cùng đơn thử không tạo đơn trùng;
5. hủy hoặc hoàn tiền đơn thử, và trạng thái mới tới được nền tảng;
6. trường `channel` đúng giá trị khi có;
7. dòng đơn có mặt và mã Sản phẩm khớp danh sách Sản phẩm, khi Chiến dịch có quy tắc theo Ngành hàng hoặc Sản phẩm (FR-103);
8. tùy chọn: `click_id` còn giữ được ở một phiên sau, cách lượt click thử ít nhất 24 giờ (FR-102).

**Hệ quả (kiểm thử được):**
- Mỗi bước báo đạt hoặc không đạt, kèm lý do và gợi ý sửa. Bước không áp cho một cách ghi nhận thì ghi "không áp dụng", ví dụ bước 5 với Mã nhúng. Với Mã nhúng, công cụ nhắc Chủ Nhà bán rằng đơn thật phải được xác nhận trong Cổng Nhà bán mới khóa (FR-105).
- Kiểm tra tích hợp chạy được với Chiến dịch *Nháp*.
- Chương trình của Nhà bán trực tiếp chỉ sang *Đang mở* khi lần Kiểm tra tích hợp gần nhất đạt mọi bước áp dụng (FR-88, FR-97).
- Đơn thử không tạo Đơn ghi nhận, không sinh Bút toán, không tạm giữ Số dư trả trước.
- Kết quả được lưu theo ngày, Bộ kết nối và phiên bản plugin. Kiểm tra tích hợp được chạy lại khi Nhà bán đổi cách ghi nhận, khi plugin có phiên bản mới, và định kỳ mỗi tháng. Lần chạy định kỳ gồm các bước tự động được (bước 1, 2) và chỉ số tỉ lệ đơn có `click_id` hợp lệ (FR-73) `[ASSUMPTION]`.
- Lần kiểm tra định kỳ không đạt thì Chủ Nhà bán và Quản lý Nhà bán trực tiếp nhận cảnh báo, kèm hạn khắc phục 14 ngày `[ASSUMPTION]`. Quá hạn thì Chương trình sang *Tạm dừng* (FR-92).
- Quản lý Nhà bán trực tiếp xem được kết quả của mọi Nhà bán trực tiếp để hỗ trợ.

#### FR-108: Thời hạn khóa đơn và duyệt đơn

Mỗi Đơn ghi nhận của Mạng trực tiếp có Thời hạn khóa đơn, tính từ Thời điểm đặt đơn. Mặc định bằng thời hạn trả hàng khai trong Chiến dịch cộng 7 ngày, tối đa 90 ngày [M-59][M-60].

**Hệ quả (kiểm thử được):**
- Trước khi khóa, Nhà bán trực tiếp được hủy đơn, sửa Giá trị thuần hoặc xác nhận Đã duyệt sớm (FR-103, FR-106). Mỗi lần sửa, các con số của FR-95 được tính lại, và Bút toán đi theo FR-24.
- Khi hết Thời hạn khóa đơn mà đơn chưa bị hủy:
  - cờ tự duyệt bật (mặc định): đơn tự sang Đã duyệt và bị khóa [M-60];
  - cờ tự duyệt tắt: đơn giữ Chờ duyệt và mang nhãn "quá hạn duyệt". Chủ Nhà bán nhận nhắc mỗi ngày, Quản lý Nhà bán trực tiếp nhận cảnh báo. Quá 14 ngày sau hạn `[ASSUMPTION]` mà Nhà bán chưa xử lý thì Chiến dịch chuyển sang *Nền tảng tạm dừng*. Dù cờ tự duyệt tắt, đơn còn Chờ duyệt ở mốc 90 ngày kể từ Thời điểm đặt đơn thì tự sang Đã duyệt và bị khóa. Chủ Nhà bán nhận thông báo 7 ngày trước mốc này `[ASSUMPTION]`;
  - ngoại lệ của cả hai nhánh trên: đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán, và tự hủy ở mốc 90 ngày nếu chưa xác nhận (FR-105). Đơn *Bị gắn cờ* không tự khóa; đồng hồ Thời hạn khóa đơn dừng khi đơn bị gắn cờ (FR-112).
- Thời hạn khóa đơn tính ra lớn hơn 90 ngày thì lấy 90 ngày.
- Thời hạn khóa đơn của một đơn được chốt lúc tạo đơn. Đổi thời hạn trả hàng của Chiến dịch chỉ áp cho đơn mới.
- Đơn Đã duyệt là đơn đã khóa. Sau khi khóa, mọi điều chỉnh đi qua Giao dịch bù trừ [M-58]. Chủ Nhà bán gửi yêu cầu kèm lý do và bằng chứng. Quản lý Nhà bán trực tiếp rà và là người đề xuất trong hệ thống; tài khoản đề xuất không duyệt. Việc duyệt theo ma trận Quyền bổ sung ở §4.2.
- Nhà bán chỉ gửi được yêu cầu Giao dịch bù trừ trong 30 ngày sau ngày khóa `[ASSUMPTION]`. Thời hạn này khai ở Chương trình, như thời hạn thu hồi tối đa (FR-85).
- **Giao dịch bù trừ do nền tảng khởi tạo.** Kiểm soát rủi ro hoặc Quản lý Nhà bán trực tiếp đề xuất, Owner duyệt. Chủ Nhà bán nhận thông báo kèm lý do. Dùng khi đơn bị xác nhận gian lận (FR-112), hoặc khi Khiếu nại kết luận "Sale đúng" (FR-67).
- Khi có đề xuất Giao dịch bù trừ, đơn mang nhãn "đang tranh chấp". Phần Bút toán bị ảnh hưởng mà chưa chi thì chuyển về chờ và không vào Kỳ chi trả. Yêu cầu chi trả đang mở của Sale chuyển sang Cần xác minh lại (FR-29). Sale được báo, và có 7 ngày để phản hồi kèm bằng chứng. Quản lý Nhà bán trực tiếp kết luận trong 14 ngày `[ASSUMPTION]`. Phân bổ thanh toán (FR-111) bỏ qua đơn đang tranh chấp.
- Màn hình duyệt hiện "Chủ hệ thống chịu X đ" khi số hoàn cho Nhà bán lớn hơn số thu hồi được của Sale và Thành viên. Phần này ghi vào Tổn thất.
- Nhà bán có tổng Giao dịch bù trừ trong 30 ngày vượt 10% Tổng Nhà bán trả của 30 ngày đó `[ASSUMPTION]` thì Quản lý Nhà bán trực tiếp nhận cảnh báo.
- Giao dịch bù trừ được duyệt thì:
  - số Nhà bán phải trả giảm hoặc tăng tương ứng: hoàn vào Số dư trả trước, hoặc ghi vào hóa đơn kế tiếp. Nhà bán trả sau đã chấm dứt, không còn hóa đơn kế tiếp, thì số dư có được hoàn theo FR-118;
  - Giao dịch bù trừ toàn phần đưa đơn sang *Bị thu hồi*; Giao dịch bù trừ một phần giữ đơn ở Đã duyệt (FR-22);
  - Phí trên đơn chỉ được hoàn khi quy tắc có cờ "hoàn được" (FR-95);
  - Hoa hồng sale hoặc Hoàn tiền đơn đã ghi chỉ bị điều chỉnh khi Điều khoản Sale cho phép, bằng Bút toán Điều chỉnh có duyệt (FR-26) `[ASSUMPTION]`.
- Sale thấy ngày khóa của từng đơn trong Cổng Sale (FR-101).

#### FR-109: Tài khoản trả trước

Nhà bán trực tiếp chọn Tài khoản trả trước thì nạp tiền trước để trả cho các đơn của mình. Số dư trả trước trả hai khoản của mỗi đơn: Doanh thu của nền tảng, và Hoa hồng sale mà nền tảng thu để chuyển cho Sale (FR-95, FR-111). Đây không phải ví (NFR-9).
- **Nạp tiền:** chuyển khoản hoặc quét VietQR, có Mã nạp trong nội dung. Hệ thống tự động khớp khoản nạp theo Mã nạp khi file sao kê của tài khoản nhận tiền nạp đã được duyệt (FR-117). Nhà bán chỉ nạp được sau khi Owner duyệt mở (FR-97).
- **Chứng từ:** mỗi lần nạp có một chứng từ nạp tiền. Hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng (FR-111).
- **Dùng tiền:** khi có đơn, hệ thống tạm giữ Tổng Nhà bán trả tạm tính, cộng thuế GTGT trên Doanh thu của nền tảng (FR-95). Khi đơn Đã duyệt thì trừ. Khi đơn bị hủy thì hoàn phần tạm giữ về phần còn dùng được.
- **Không rút, không chuyển:** Nhà bán không rút được Số dư trả trước, và không chuyển được cho bên khác. Số dư chỉ được hoàn khi chấm dứt hợp đồng (FR-120), hoặc khi chuyển sang Hợp đồng đối soát (FR-119).

**Hệ quả (kiểm thử được):**
- Khoản nạp khớp đúng Mã nạp được cộng vào Số dư trả trước, sau khi trừ Phí nạp tiền nếu có (FR-94). Khoản nạp không tách thuế GTGT; thuế GTGT của Phí được trừ khỏi Số dư trả trước cùng lúc với Phí `[ASSUMPTION]`. Khoản nạp sai hoặc thiếu Mã nạp vào hàng đợi của Kế toán công nợ. Khớp tay cần một tài khoản khác xác nhận (§4.2).
- Khóa chống trùng của dòng sao kê là mã giao dịch ngân hàng, duy nhất trên toàn hệ thống. Nhập lại cùng sao kê, hoặc hai sao kê có khoảng ngày chồng nhau, không cộng tiền hai lần. Dòng không có mã giao dịch vào hàng đợi khớp tay. Hai khoản cùng Nhà bán, cùng số tiền, trong 24 giờ được cộng cả hai, nhưng mang nhãn "có thể nạp trùng", và Chủ Nhà bán được báo.
- Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán trực tiếp, được đưa vào hàng đợi "chờ hoàn trả" và không cộng vào Số dư trả trước. Không được phép nhận khi: công tắc Tài khoản trả trước đang tắt; Nhà bán *Đang chấm dứt* hoặc đã chấm dứt; Nhà bán đang dùng Hợp đồng đối soát. Khoản này được hoàn về tài khoản nguồn theo FR-118 trong 5 ngày làm việc `[ASSUMPTION]`. Nạp hộ chỉ được nhận khi Owner duyệt, kèm văn bản ủy quyền.
- Tạm giữ, trừ và hoàn đều là bút toán ở Sổ cái Chủ hệ thống, có khóa idempotent theo cặp (đơn, phiên bản sự kiện) (NFR-4).
- Đơn Đã duyệt được trừ đủ thì đạt Điều kiện khả dụng (FR-25). Bút toán Hoa hồng sale hoặc Bút toán của Thành viên chuyển khả dụng.
- Giá trị đơn đổi trước khóa thì phần tạm giữ được tính lại. Phần tăng thêm mà số dư không đủ ghi vào Phải thu Nhà bán trực tiếp.
- Phần còn dùng được không đủ để tạm giữ cho một đơn mới thì đơn vẫn được ghi nhận. Phần thiếu được ghi dự tính vào Phải thu Nhà bán trực tiếp lúc tạm giữ, và chốt lúc đơn Đã duyệt. Chiến dịch chuyển *Tạm dừng do thanh toán* (FR-99). Hoa hồng sale của đơn đó ở *Chờ nhãn hàng thanh toán* tới khi Nhà bán nạp đủ (FR-113).
- Khoản nạp mới trả Phải thu Nhà bán trực tiếp trước, theo ngày khóa đơn tăng dần, rồi mới cộng vào phần còn dùng được.
- Phần thiếu của đơn đã khóa, quá 15 ngày `[ASSUMPTION]` mà chưa được nạp bù, được lập thành hóa đơn đòi tiền (FR-111). Từ đó áp các quy tắc của FR-110: nhắc nợ, Phí trả chậm nếu có, và hàng đợi xử lý nợ sau 90 ngày, với cùng các lựa chọn cho Hoa hồng sale.
- Phí không gắn đơn được trừ vào phần còn dùng được ở thời điểm của sự kiện tính phí. Không đủ thì phần thiếu vào Phải thu Nhà bán trực tiếp. Phí tối thiểu tháng và Phí theo bậc tính ở bảng kê tháng (FR-94, FR-111).
- Phần còn dùng được xuống dưới ngưỡng cảnh báo thì Chủ Nhà bán và Kế toán Nhà bán nhận cảnh báo. Ngưỡng mặc định bằng Tổng Nhà bán trả cộng dồn của 7 ngày gần nhất `[ASSUMPTION]`.
- **Đảo khớp khoản nạp.** Khoản nạp đã khớp nhầm Nhà bán thì Kế toán công nợ đề xuất đảo, Owner duyệt, và hệ thống sinh bút toán đảo. Bút toán Hoa hồng sale đã khả dụng hoặc đã chi của Nhà bán bị khớp nhầm được giữ nguyên. Phần Nhà bán đó thiếu thành Phải thu Nhà bán trực tiếp, để không phạt Sale vì lỗi vận hành. Hệ thống lập chứng từ điều chỉnh cho Nhà bán bị khớp nhầm, và chứng từ mới cho Nhà bán đúng (FR-111). Mỗi lần đảo được ghi Sự cố, có người chịu trách nhiệm, như Sự cố chi trả (FR-29).
- **Hoàn số dư khi chấm dứt hợp đồng.** Hệ thống chỉ cho đề xuất ở Ngày quyết toán (FR-120). Số hoàn = Số dư trả trước − Phải thu Nhà bán trực tiếp. Tiền hoàn đi qua Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118), tới tài khoản ngân hàng đứng tên Nhà bán (FR-97, FR-98).
- **Công tắc Tài khoản trả trước** (FR-91) **bật từ ngày ra mắt**, theo quyết định của anh ngày 2026-11-26; anh chấp nhận rủi ro giấy phép (R-26). Ý kiến pháp lý bằng văn bản là điều kiện để giữ công tắc bật (§9.3 ĐK-12). Có ý kiến bất lợi về NĐ 52/2024 thì Owner tắt công tắc. Khi tắt: không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng được chuyển sang Hợp đồng đối soát theo FR-119.
- Cổng Nhà bán gọi đây là "Tài khoản trả trước" và "nạp tiền", không dùng từ "ví" (NFR-9).

#### FR-110: Hợp đồng đối soát và Hạn mức công nợ

Nhà bán trực tiếp chọn Hợp đồng đối soát thì trả sau theo tháng [M-12]. Mỗi Hợp đồng đối soát có Hạn mức công nợ, hạn thanh toán hóa đơn (mặc định ngày 10 của tháng lập hóa đơn `[ASSUMPTION]`, trước ngày chốt của Kỳ chi trả, FR-28), và tham chiếu tới quy tắc Phí ở phạm vi Nhà bán trực tiếp của Chính sách phí (FR-94). Chính sách phí là nguồn duy nhất của mức Phí.

**Hệ quả (kiểm thử được):**
- Đầu mỗi tháng, hệ thống lập hóa đơn đối soát cho các đơn bị khóa trong tháng trước, cộng Phí định kỳ, Phí tối thiểu tháng và Giao dịch bù trừ đã duyệt (FR-111).
- Dư nợ = hóa đơn chưa thanh toán + Tổng Nhà bán trả tạm tính của đơn chưa lập hóa đơn. Dư nợ vượt Hạn mức công nợ thì Chiến dịch tự chuyển *Tạm dừng do thanh toán*; dư nợ về dưới hạn mức thì Chiến dịch tự chạy lại (FR-99).
- Có hóa đơn quá hạn thì Chiến dịch tự dừng, Phí trả chậm áp theo Chính sách phí nếu có, và Chủ Nhà bán cùng Kế toán công nợ nhận nhắc.
- Thanh toán của một hóa đơn được ghi nhận thì mọi đơn trong hóa đơn đó đạt Điều kiện khả dụng (FR-25). Thanh toán thiếu thì phân bổ theo quy tắc phân bổ ở FR-111. Đơn chưa được phân bổ giữ *Chờ nhãn hàng thanh toán* (FR-113).
- Hạn mức công nợ là thay đổi cấu hình tài chính: Kế toán công nợ đề xuất, Owner duyệt (§4.2).
- Hóa đơn quá hạn 90 ngày `[ASSUMPTION]` vào hàng đợi xử lý nợ. Owner chọn tiếp tục đòi, hoặc ghi Tổn thất. Với Hoa hồng sale đang chờ của các đơn đó, Owner chọn Chủ hệ thống tự chi (ghi Tổn thất) hoặc hủy theo Điều khoản Sale. Sale nhận thông báo (R-27).
  - Quyết định áp theo Nhà bán, cho mọi đơn chưa được trả của Nhà bán đó.
  - Hủy Hoa hồng sale dùng Bút toán đảo có mã lý do "Nhà bán không thanh toán".
  - Nhà bán trả sau khi đã hủy thì hệ thống sinh lại Bút toán Hoa hồng sale khả dụng cho các đơn được phân bổ (FR-111). Tiền thu được sau khi đã ghi Tổn thất thì ghi giảm Tổn thất.
  - Mục trong hàng đợi quá 30 ngày mà Owner chưa quyết thì Owner nhận cảnh báo `[ASSUMPTION]`.
- Hợp đồng đối soát đã chấm dứt mà còn số dư có, không còn hóa đơn kế tiếp, thì số dư có được hoàn theo FR-118.
- Việc chuyển giữa Hợp đồng đối soát và Tài khoản trả trước làm theo FR-119.

#### FR-119: Chuyển hình thức thu tiền

Nhà bán trực tiếp đổi giữa Tài khoản trả trước và Hợp đồng đối soát qua một lần chuyển có ngày hiệu lực. Chủ Nhà bán yêu cầu, hoặc hệ thống khởi tạo khi Owner tắt công tắc Tài khoản trả trước (FR-91). Kế toán công nợ đề xuất cùng Hạn mức công nợ, Owner duyệt (FR-110).

**Hệ quả (kiểm thử được):**
- Mỗi đơn chốt hình thức thu tiền theo Thời điểm đặt đơn. Đơn đặt trước ngày hiệu lực được trừ trả trước; đơn đặt từ ngày hiệu lực được lập hóa đơn.
- Chiều trả trước sang trả sau:
  - Phải thu Nhà bán trực tiếp cũ chuyển vào hóa đơn đối soát đầu tiên, và tính vào dư nợ;
  - phần còn dùng được sẽ được trừ dần vào các hóa đơn đối soát, hiện thành dòng "trừ tiền trả trước", hoặc được hoàn theo FR-118 nếu Nhà bán chọn;
  - trong thời gian này Nhà bán ở trạng thái *Đang chuyển*. *Đang chuyển* kết thúc khi đơn cuối cùng trừ trả trước đã khóa, và phần còn dùng được đã về 0;
  - Hợp đồng đối soát chưa ký thì Chiến dịch ở *Tạm dừng do thanh toán* cho tới khi ký (FR-99).
- Chiều trả sau sang trả trước chỉ làm được khi không còn hóa đơn quá hạn, và công tắc Tài khoản trả trước đang bật. Hóa đơn đối soát cuối được lập cho các đơn đặt trước ngày hiệu lực.
- Khi Owner tắt công tắc Tài khoản trả trước, hệ thống tạo yêu cầu chuyển cho mọi Nhà bán trực tiếp đang dùng Tài khoản trả trước, với ngày hiệu lực là ngày tắt. Chủ Nhà bán nhận thông báo, kèm Hợp đồng đối soát cần ký.
- Mỗi lần chuyển được ghi Nhật ký kiểm toán (FR-75).

#### FR-111: Hóa đơn và ghi nhận thanh toán của Nhà bán trực tiếp

Hệ thống lập chứng từ và hóa đơn cho Nhà bán trực tiếp. Theo quyết định của anh ngày 2026-11-26, nền tảng ghi sổ theo mẫu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (FR-95). Hoa hồng sale là khoản thu để chuyển cho Sale. Khoản này ghi vào Phải trả Sale, không ghi doanh thu, và không có trên hóa đơn GTGT. Hóa đơn điện tử xuất qua nhà cung cấp hóa đơn điện tử (§4.3). Research cảnh báo mẫu này gần với "thu hộ, chi hộ"; anh chấp nhận rủi ro (§7, R-26).

**Hệ quả (kiểm thử được):**
- Mỗi lần nạp Tài khoản trả trước có một chứng từ nạp tiền, ghi số tiền nạp. Phí nạp tiền, nếu có, được xuất hóa đơn GTGT ngay lúc nạp.
- Mỗi tháng, Nhà bán dùng Tài khoản trả trước nhận bảng kê sử dụng: đơn đã trừ, tách Doanh thu của nền tảng và Hoa hồng sale chuyển cho Sale; Phí đã thu; Phí không gắn đơn; Số dư trả trước đầu và cuối tháng [M-11]. Hóa đơn GTGT của tháng xuất trên tổng Doanh thu của nền tảng trong bảng kê `[ASSUMPTION]`, cho tới khi có kết quả §9.3 ĐK-13. Bảng kê tháng đối chiếu được với tổng các chứng từ nạp.
- Hóa đơn đối soát liệt kê từng đơn: mã đơn, Thời điểm đặt đơn, Giá trị thuần, Hoa hồng gốc, từng Phí, Hoa hồng sale chuyển cho Sale, và Tổng Nhà bán trả; cùng Phí không gắn đơn và Giao dịch bù trừ. Hóa đơn GTGT đi kèm chỉ ghi Doanh thu của nền tảng và thuế GTGT trên phần đó.
- Không hóa đơn GTGT nào xuất trên Hoa hồng sale.
- Thanh toán hóa đơn đối soát được khớp tự động theo mã hóa đơn trong nội dung chuyển khoản, khi file sao kê đã được duyệt (FR-117). Khoản không khớp vào hàng đợi của Kế toán công nợ, như FR-109.
- **Phân bổ tiền nhận** `[ASSUMPTION]`:
  - thanh toán hóa đơn phân bổ theo ngày khóa đơn tăng dần;
  - trong mỗi đơn, phân bổ cho Hoa hồng gốc trước, rồi tới Phí và thuế GTGT. Đơn đạt Điều kiện khả dụng khi đã nhận đủ Hoa hồng gốc (FR-25);
  - Phí trả chậm và Phí không gắn đơn được phân bổ sau cùng;
  - đơn đang tranh chấp (FR-108) bị bỏ qua khi phân bổ;
  - phần trả thừa ghi vào tài khoản Tiền Nhà bán trả thừa, được trừ vào hóa đơn kế tiếp hoặc được hoàn theo FR-118;
  - một lần chuyển có nhiều mã hóa đơn thì phân bổ theo thứ tự mã trong nội dung chuyển khoản; phần còn lại vào hàng đợi của Kế toán công nợ;
  - mỗi lần phân bổ được lưu vết.
- Phần thiếu của Tài khoản trả trước quá hạn được lập thành hóa đơn đòi tiền, và từ đó theo quy tắc của hóa đơn đối soát (FR-109, FR-110).
- Hóa đơn đã xuất không sửa được. Điều chỉnh đi qua hóa đơn điều chỉnh, hoặc qua Giao dịch bù trừ ở hóa đơn kế tiếp.
- Giao dịch bù trừ có hoàn Phí đã xuất hóa đơn thì sinh hóa đơn điều chỉnh giảm trên phần Doanh thu của nền tảng bị hoàn. Hoàn Số dư trả trước không cần hóa đơn điều chỉnh, vì khoản nạp không xuất hóa đơn GTGT (FR-118).
- Cổng Nhà bán tải được mọi chứng từ, hóa đơn và bảng kê.

#### FR-117: Đối chiếu tiền vào

Kế toán công nợ nhập sao kê của tài khoản nhận tiền nạp theo ngày hoặc theo kỳ. Hệ thống khớp từng dòng ghi có với khoản nạp (theo Mã nạp, FR-109) hoặc với thanh toán hóa đơn (theo mã hóa đơn, FR-111). Với kênh affiliate, "đã nhận tiền" cần Kế toán nhập và Owner xác nhận (FR-23). Với Mạng trực tiếp, việc khớp tự động thay cho bước đó, nên file sao kê cần người thứ hai duyệt.

**Hệ quả (kiểm thử được):**
- Mỗi file sao kê tiền vào ở trạng thái Chờ duyệt. Một Tài khoản quản trị khác với người nhập duyệt file trước khi hệ thống khớp, như file đối soát ở FR-86. File chưa duyệt không cộng tiền vào Số dư trả trước, và không làm đơn nào đạt Điều kiện khả dụng (FR-25).
- Hệ thống báo các trường hợp:
  - dòng ghi có chưa khớp được khoản nạp hay hóa đơn nào;
  - khoản nạp hoặc thanh toán đã ghi mà không thấy trên sao kê;
  - tổng ghi có của kỳ lệch với số dư đầu kỳ và cuối kỳ trên sao kê;
  - hai file sao kê có khoảng ngày chồng nhau mà số liệu khác nhau.
- Mỗi trường hợp lệch tạo một mục trong hàng đợi của Kế toán công nợ và gửi cảnh báo tới Owner. Mục chưa khớp quá 3 ngày làm việc `[ASSUMPTION]` thì Owner nhận cảnh báo lần nữa. Mục chỉ đóng khi có kết luận: khớp tay có xác nhận, chuyển sang "chờ hoàn trả" (FR-109), ghi Sự cố, hoặc ghi chú giải thích, như FR-90.
- Khóa chống trùng của dòng sao kê là mã giao dịch ngân hàng (FR-109). Nhập lại cùng sao kê không tạo khớp trùng.
- Tiền chưa khớp được ghi vào tài khoản Tiền chưa xác định của Sổ cái Chủ hệ thống, không cộng vào Số dư trả trước (NFR-4).
- Đây là lớp kiểm soát chính của tiền vào khi một người giữ cả tài khoản Kế toán công nợ và tài khoản Owner (§4.2).

#### FR-118: Yêu cầu hoàn tiền cho Nhà bán trực tiếp

Mọi khoản tiền chuyển ra cho Nhà bán trực tiếp, hoặc cho người đã chuyển tiền nhầm, đi qua Yêu cầu hoàn tiền cho Nhà bán trực tiếp. Lý do của yêu cầu là một trong các loại:
- hoàn Số dư trả trước ở Ngày quyết toán (FR-109, FR-120);
- hoàn Số dư trả trước còn lại khi chuyển sang Hợp đồng đối soát, nếu Nhà bán chọn hoàn (FR-119);
- hoàn khoản nạp trùng, nạp nhầm, không được phép nhận, hoặc do bên thứ ba chuyển (FR-109);
- hoàn Tiền Nhà bán trả thừa (FR-111);
- hoàn số dư có của Hợp đồng đối soát đã chấm dứt, khi không còn hóa đơn kế tiếp (FR-108, FR-110).

**Hệ quả (kiểm thử được):**
- Yêu cầu dùng máy trạng thái và quy tắc tách quyền của FR-29: Kế toán công nợ đề xuất → Owner duyệt → Kế toán công nợ ghi Đã chuyển → *Hoàn tất* khi khớp sao kê (FR-90). Một tài khoản không làm hai bước liên tiếp. Yêu cầu có cả các nhánh *Bị từ chối*, *Chuyển thất bại* và *Bị hoàn trả* như FR-29.
- Chế độ đội nhỏ không áp dụng.
- Lúc chuyển, Kế toán công nợ nhập tên chủ tài khoản do ngân hàng trả về. Tên phải khớp tên doanh nghiệp hoặc hộ kinh doanh đã sàng lọc (FR-97). Với khoản hoàn về tài khoản nguồn, tên phải khớp tên người chuyển trên sao kê. Không khớp thì không chuyển.
- Tài khoản nhận hoàn đổi trong 7 ngày trước đó thì không tạo được yêu cầu (FR-98).
- Nội dung chuyển khoản có mã yêu cầu hoàn; FR-90 khớp theo mã này.
- Mỗi khoản hoàn sinh bút toán Nợ Tiền trả trước, Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa hoặc Tiền chưa xác định / Có Tiền gửi ngân hàng (NFR-4, addendum §K.9).
- Hoàn Số dư trả trước không cần hóa đơn điều chỉnh. Hoàn Phí đã xuất hóa đơn thì có hóa đơn điều chỉnh giảm (FR-111).
- Mọi bước được ghi Nhật ký kiểm toán (FR-75).

#### FR-120: Chấm dứt hợp đồng Nhà bán trực tiếp

Chủ Nhà bán yêu cầu chấm dứt, hoặc Quản lý Nhà bán trực tiếp đề xuất chấm dứt khi Nhà bán vi phạm. Owner duyệt. Từ ngày chấm dứt, Nhà bán ở *Đang chấm dứt*, mọi Chiến dịch sang *Đã kết thúc*, và lượt click sau ngày chấm dứt không được tính.

**Hệ quả (kiểm thử được):**
- **Ngày quyết toán** = ngày chấm dứt + cookie window dài nhất của các Chiến dịch + Thời hạn khóa đơn dài nhất + thời hạn gửi yêu cầu Giao dịch bù trừ (FR-85, FR-108).
- Trước Ngày quyết toán, đơn từ lượt click trước ngày chấm dứt vẫn được ghi nhận, tính tiền và khóa như thường. Hệ thống không nhận khoản nạp mới (FR-109).
- Tới Ngày quyết toán, hệ thống lập hóa đơn cuối hoặc bảng kê cuối, rồi tạo Yêu cầu hoàn tiền cho Nhà bán trực tiếp cho số dư còn lại (FR-118). Nhà bán còn nợ thì phần nợ đi theo hàng đợi xử lý nợ của FR-110.
- Sau Ngày quyết toán, Link sale và Mã sale của Nhà bán ngừng chuyển hướng (FR-92), và Chương trình sang *Đã đóng* (FR-88).
- Khi chấm dứt vì vi phạm, việc hoàn hay giữ Số dư trả trước còn chờ căn cứ trong hợp đồng (§13 Q42). Tới khi có căn cứ, hệ thống chỉ cho Owner chọn "hoàn".
- Nhà bán không có đơn và không đăng nhập Cổng Nhà bán trong 12 tháng `[ASSUMPTION]` thì Chủ Nhà bán được nhắc. 30 ngày sau lần nhắc `[ASSUMPTION]`, Owner nhận đề xuất chấm dứt.
- Mỗi bước được ghi Nhật ký kiểm toán (FR-75).

#### FR-112: Quy đơn và ghi tiền cho đơn của Mạng trực tiếp

Khi một đơn của Mạng trực tiếp được ghi nhận, hệ thống quy đơn theo Sub_id lấy từ `click_id` hoặc Mã sale (FR-102), rồi tính các con số theo FR-95.

**Hệ quả (kiểm thử được):**
- **Sub_id loại Sale:** hệ thống sinh Bút toán Hoa hồng sale ở trạng thái chờ duyệt trong Sổ hoa hồng sale của Sale đó (FR-113). Không có Bút toán nào cho Thành viên. Ngoại lệ: Đơn tự mua, xem bên dưới.
- **Sub_id loại Thành viên**, tức người mua tự mua qua app hoàn tiền, không có Sale: Hoa hồng gốc là Hoa hồng thực tế của đơn và về Chủ hệ thống. Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT: Bút toán Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại theo FR-24, FR-32, FR-39.
- **Sub_id loại Bài đăng hoặc khách:** Hoa hồng gốc ghi doanh thu cho Chủ hệ thống, như FR-21.
- **Đơn tự mua:** đơn qua Link sale hoặc Mã sale mà người mua là chính Sale đó, theo quyết định của anh ngày 2026-11-26. Hệ thống nhận diện bằng cùng tài khoản, cùng số điện thoại hoặc cùng Tài khoản nhận tiền (FR-116). Đơn không tính Hoa hồng sale. Đơn được quy như Sub_id loại Thành viên của tài khoản người mua, và chia theo Chính sách hoàn tiền như nhánh đó. Nhà bán vẫn trả Tổng Nhà bán trả. Sale thấy lý do trên đơn (FR-101).
  - Đơn được nhận diện là tự mua sau khi đã có Bút toán Hoa hồng sale chờ duyệt thì Bút toán đó bị đảo, và Bút toán của Thành viên được sinh theo Chính sách hoàn tiền tại Thời điểm đặt đơn.
  - Đơn đã khóa thì việc quy lại cần Kiểm soát rủi ro duyệt. Hoa hồng sale đã chi được thu hồi bằng Bút toán Điều chỉnh âm có duyệt (FR-26).
- Mọi đơn được tính Hoa hồng gốc đều tính Phí phía Nhà bán, và Nhà bán trực tiếp trả Tổng Nhà bán trả. Đơn chưa quy được của Mạng trực tiếp không tính Hoa hồng gốc và Phí.
- Đơn của Mạng trực tiếp dùng chung Trạng thái đơn (FR-22). Đơn sang Đã duyệt khi bị khóa (FR-108). Bút toán khả dụng khi Chủ hệ thống đã nhận tiền của Nhà bán cho đơn đó (FR-25, FR-109, FR-110).
- Đơn bị hủy trước khi khóa thì mọi Bút toán của đơn bị đảo (FR-24), và phần tạm giữ ở Tài khoản trả trước được hoàn (FR-109).
- Đơn có `channel` là mạng khác, hoặc ngoài cookie window, thì vẫn được ghi nhận, nhưng Hoa hồng gốc bằng 0, Phí trên đơn bằng 0, và không có Bút toán (FR-102).
- Đơn sang *Bị gắn cờ* khi đã có Bút toán chờ duyệt thì Bút toán giữ ở chờ duyệt, và không chuyển khả dụng cho tới khi gỡ cờ. Phần tạm giữ ở Tài khoản trả trước giữ nguyên.
- Đồng hồ Thời hạn khóa đơn dừng khi đơn *Bị gắn cờ*, và chạy tiếp khi gỡ cờ `[ASSUMPTION]`. Đơn *Bị gắn cờ* quá 14 ngày thì Owner nhận cảnh báo.
- Đơn bị Kiểm soát rủi ro xác nhận gian lận, kể cả đơn đã khóa, sang Đã hủy. Hệ thống tạo Giao dịch bù trừ do nền tảng khởi tạo, hoàn cho Nhà bán Hoa hồng gốc và các Phí có cờ "hoàn được" (FR-108). Hoa hồng sale của đơn đó bị đảo.
- Đơn qua Link sale hoặc Mã sale của Sale đang bị khóa được ghi nhận với Hoa hồng gốc bằng 0 và Phí trên đơn bằng 0; Nhà bán không bị thu. Mở khóa Sale không áp ngược cho đơn phát sinh trong lúc khóa.

#### FR-113: Hoa hồng sale và chi trả cho Sale

Mỗi Sale có một Sổ hoa hồng sale. Bút toán Hoa hồng sale có các trạng thái hiển thị:
- *chờ duyệt*: đơn chưa khóa;
- *Chờ nhãn hàng thanh toán*: đơn Đã duyệt, nhưng Chủ hệ thống chưa nhận tiền của Nhà bán trực tiếp cho đơn đó;
- *đã khả dụng*: chờ Kỳ chi trả;
- *đã chi ở Kỳ chi trả [tháng]*;
- *bị hủy*, kèm lý do.

**Hoa hồng sale chỉ được chi khi Chủ hệ thống đã nhận tiền của Nhà bán trực tiếp cho đơn đó** [M-16]. Theo mẫu Admitad, Hoa hồng sale là khoản nền tảng thu của Nhà bán trực tiếp để chuyển cho Sale, ghi ở Phải trả Sale (FR-111).

**Hệ quả (kiểm thử được):**
- Sổ hoa hồng sale dùng đúng các quy tắc của Sổ hoàn tiền ở §5.7: Bút toán bất biến, Bút toán đảo, Số dư khả dụng có thể âm sau thu hồi, Khóa chi, Kỳ chi trả, Yêu cầu chi trả, Lô chi trả, kiểm tên chủ tài khoản, đối chiếu sao kê (FR-24 đến FR-30, FR-90).
- Yêu cầu chi trả của Sổ hoa hồng sale được tạo ở thời điểm chốt của Kỳ chi trả chung, khi Số dư khả dụng từ ngưỡng chi trả của Sale trở lên (mặc định 200.000đ, FR-94). Yêu cầu chi tới Tài khoản nhận tiền của Hồ sơ Sale. Sale chưa khai Số định danh của Sale khi tới thời điểm bắt buộc thì không có Yêu cầu chi trả (FR-100).
- Yêu cầu chi trả của Sale áp Chính sách thuế theo loại Sale (FR-89, FR-96), và Phí chi trả phía Sale nếu có (FR-94).
- Bút toán ở *Chờ nhãn hàng thanh toán* không vào Kỳ chi trả nào. Cổng Sale ghi rõ lý do, nhưng không hiện công nợ cụ thể của Nhà bán `[ASSUMPTION]`.
- Khi Nhà bán nạp đủ tiền hoặc thanh toán hóa đơn, các Bút toán liên quan chuyển khả dụng ngay, và đi vào Kỳ chi trả kế tiếp có thời điểm chốt sau đó.
- Sale nhận thông báo khi có đơn mới, khi đơn bị hủy hoặc sửa, khi Hoa hồng sale khả dụng, và theo các mốc của Kỳ chi trả (FR-57, FR-58).
- Phí gói nâng cấp phía Sale, nếu có, được trừ bằng Bút toán Phí Sale vào Số dư khả dụng khi đủ tiền. Không đủ thì gói không được gia hạn, và không tạo số dư âm `[ASSUMPTION]`.
- **Điều chỉnh một phần.** Với Sổ hoa hồng sale, Bút toán Điều chỉnh = Hoa hồng sale tính lại − Hoa hồng sale đã ghi. Hoa hồng sale tính lại = max(0; Hoa hồng gốc mới − Phí phía Sale tính lại theo cùng phiên bản Chính sách phí). Phí không có cờ "hoàn được" vẫn giữ, nhưng Hoa hồng sale tính lại không xuống dưới 0 (FR-26, FR-95 ví dụ 6).
- **Đơn của Chương trình sàn có Sub_id loại Sale** (khi cờ "Cho Sale lấy link" bật, FR-85):
  - Hoa hồng sale = Hoa hồng thực tế do kênh báo − Phí phía Sale của Chương trình (FR-94), cắt về 0 nếu âm (FR-95 ví dụ 5);
  - Bút toán Hoa hồng sale sinh ở chờ duyệt khi kênh báo đơn, và khả dụng theo FR-25: Kế toán đã đánh dấu đơn là đã được trả trong Kỳ đối soát (FR-23). Cổng Sale hiện trạng thái "chờ sàn trả";
  - thu hồi và điều chỉnh theo FR-26, với công thức điều chỉnh của Sổ hoa hồng sale ở trên;
  - phần Hoa hồng thực tế còn lại sau khi trừ Hoa hồng sale được ghi vào Doanh thu giữ lại;
  - Chương trình khai "kênh trả thẳng cho Sale" (FR-85) thì không áp mục này.
- Ứng trước Hoa hồng sale chưa làm ở bản đầu (§9.2) [M-17].

#### FR-114: Sản phẩm của Nhà bán trực tiếp trong app hoàn tiền

Sản phẩm của Nhà bán trực tiếp hiện cho Thành viên như Sản phẩm của mọi Nhà bán khác, theo Năng lực của Chương trình (FR-81): Cửa hàng hoàn tiền, thẻ tóm tắt khi dán link website của Nhà bán, Deal, so sánh giá, Sản phẩm nổi bật, Social Publisher.

**Hệ quả (kiểm thử được):**
- Danh sách Sản phẩm lấy từ plugin (FR-104), hoặc từ datafeed CSV hay XML của Bộ kết nối chung (FR-86). Không cào website của Nhà bán (NFR-12).
- Link gốc trỏ về website của Nhà bán trực tiếp được nhận diện theo tên miền đã xác minh (FR-5, FR-97).
- Link hoàn tiền tới Nhà bán trực tiếp đi qua Điểm nhận click và mang Sub_id loại Thành viên (FR-102).
- Hoàn tiền dự kiến tính từ quy tắc hoa hồng của Chiến dịch đang chạy và Chính sách hoàn tiền (FR-7). Sản phẩm không thuộc Chiến dịch nào *Đang chạy* thì bị ẩn khỏi Cửa hàng hoàn tiền, Deal và Sản phẩm nổi bật `[ASSUMPTION]`.
- Sản phẩm ở vị trí có Phí hiển thị nổi bật (FR-94) mang nhãn "Được tài trợ" `[ASSUMPTION]`.
- Cửa hàng hoàn tiền của Nhà bán trực tiếp ghi: "Dùng mã giảm giá của người khác thì đơn có thể không được hoàn tiền" (FR-82, FR-102).

#### FR-115: Tuân thủ của Mạng trực tiếp

Mạng trực tiếp thực hiện các nghĩa vụ của bên cung cấp dịch vụ tiếp thị liên kết theo Điều 25 Luật 122/2025, trừ eKYC (R-25), cùng các nghĩa vụ quảng cáo liên quan [M-82][M-83][M-102].

**Hệ quả (kiểm thử được):**
- **Sàng lọc Nhà bán** khi tiếp nhận và định kỳ, theo FR-97.
- **Gỡ link.** Khi tự phát hiện hoặc có Yêu cầu gỡ (FR-65), Quản lý Nhà bán trực tiếp gỡ Link sale, Mã sale, Sản phẩm hoặc Chiến dịch vi phạm. Link bị gỡ ngừng chuyển hướng qua Điểm nhận click. Sale và Nhà bán nhận thông báo kèm lý do. Mỗi lần gỡ lưu thời điểm nhận và thời điểm hoàn tất.
- **Cung cấp thông tin cho cơ quan quản lý TMĐT** khi được yêu cầu. Owner xuất được Hồ sơ Sale, Link sale, lượt click và đơn theo Nhà bán, Sản phẩm hoặc khoảng thời gian. Mục tiêu xử lý trong 24 giờ `[ASSUMPTION]`, theo mốc NĐ 248/2026 đặt cho nền tảng [M-85]. Mỗi lần xuất được ghi Nhật ký kiểm toán. Khi chưa có eKYC, Hồ sơ Sale xuất ra ghi rõ "do Sale tự khai, chưa xác thực".
- **Điều khoản Sale** theo FR-100. Khi Điều khoản Sale đổi, Sale phải đồng ý lại trước khi lấy link mới.
- **Điều khoản Nhà bán trực tiếp** có tối thiểu:
  - cung cấp thông tin Sản phẩm trung thực cho Sale (Điều 15a Luật Quảng cáo) [M-102];
  - có giấy tờ của Sản phẩm đặc biệt (FR-80);
  - không khai sai trạng thái đơn để né hoa hồng;
  - khai đúng trường `channel`;
  - chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher (§5.19);
  - không lôi kéo Sale làm việc trực tiếp ngoài nền tảng trong thời hạn hợp đồng và 12 tháng sau đó `[ASSUMPTION]`;
  - điều khoản xử lý dữ liệu cá nhân của người mua (§7, FR-104).
- Cổng Sale nhắc Sale gắn nhãn quảng cáo khi đăng Link sale, như Nhãn bắt buộc của Bài đăng (FR-52) `[ASSUMPTION]`.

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
  - Với Mạng trực tiếp, mọi con số của FR-95 tính tới đồng ở cấp đơn: Hoa hồng gốc làm tròn gần nhất; Phí phía Nhà bán làm tròn xuống; Hoa hồng sale làm tròn xuống `[ASSUMPTION]`. Hóa đơn là tổng các số đã làm tròn của từng đơn, không làm tròn lại. Thuế GTGT tính trên tổng Doanh thu của nền tảng của hóa đơn, theo quy định.
  - Mọi thay đổi Sổ hoàn tiền là Bút toán thêm vào; không sửa hay xóa Bút toán cũ. Hủy, tính lại và thu hồi dùng Bút toán đảo (FR-24).
  - Xử lý lặp cùng một sự kiện đồng bộ, cùng một postback, cùng một file hay cùng một thao tác CMS không làm đổi số dư.
  - **Sổ cái Chủ hệ thống:** mỗi Bút toán của Thành viên có bút toán đối ứng trong sổ cái, với tối thiểu các tài khoản: Phải thu kênh (theo Chương trình), Phải trả Thành viên (chờ duyệt, khả dụng, đang khóa chi), Phải thu Thành viên (số dư âm), Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất. Mạng trực tiếp thêm: Tiền trả trước của Nhà bán trực tiếp (tạm giữ, còn dùng được), Phải thu Nhà bán trực tiếp, Phải trả Sale (chờ duyệt, Chờ nhãn hàng thanh toán, khả dụng, đang khóa chi), Doanh thu Phí, Thuế GTGT đầu ra phải nộp, Tiền chưa xác định (chờ khớp hoặc chờ hoàn trả), Phải trả Nhà bán trực tiếp, Tiền Nhà bán trả thừa. Hoa hồng sale ghi Có Phải trả Sale, không qua tài khoản doanh thu (FR-111).
  - Mỗi ngày có tác vụ đối chiếu, gồm:
    - trong Sổ cái Chủ hệ thống, tổng nợ bằng tổng có;
    - tổng phần đã chia của các Đơn ghi nhận khớp tổng Bút toán Hoàn tiền đơn;
    - tổng Bút toán theo từng Thành viên khớp số dư lưu sẵn (nếu có), và khớp tài khoản Phải trả Thành viên của sổ cái;
    - Bút toán Chi trả khớp sao kê đã nhập (FR-90);
    - Phải thu kênh khớp các Kỳ đối soát (FR-23);
    - Số dư trả trước của mỗi Nhà bán trực tiếp khớp với: khoản nạp đã khớp − Phí nạp tiền − số đã trừ ± Giao dịch bù trừ − Phí không gắn đơn đã trừ − số đã hoàn (FR-109). Số đã trừ gồm cả thuế GTGT trên Doanh thu của nền tảng;
    - khoản nạp và thanh toán đã ghi khớp dòng ghi có trên sao kê đã duyệt của tài khoản nhận tiền nạp, và tổng ghi có của kỳ khớp số dư đầu kỳ và cuối kỳ trên sao kê (FR-117);
    - Phải thu Nhà bán trực tiếp = tổng hóa đơn chưa thanh toán + Tổng Nhà bán trả của đơn đã khóa chưa lập hóa đơn + phần thiếu của Tài khoản trả trước;
    - Phải trả Sale, theo từng trạng thái, khớp tổng Bút toán của mọi Sổ hoa hồng sale;
    - mọi Bút toán Hoa hồng sale hoặc Hoàn tiền đơn của Mạng trực tiếp ở trạng thái khả dụng đều có đơn nguồn đã được thanh toán đủ;
    - với từng đơn của Mạng trực tiếp: Tổng Nhà bán trả = Hoa hồng sale + tiền ghi cho Thành viên + Chủ hệ thống giữ lại (FR-95);
    - tổng Doanh thu của nền tảng trên hóa đơn GTGT khớp tổng Doanh thu của nền tảng của các đơn và Phí không gắn đơn trong bảng kê. Hoa hồng sale không có trên hóa đơn GTGT (FR-95, FR-111);
    - Thuế GTGT đầu ra phải nộp khớp tổng thuế trên các hóa đơn GTGT đã xuất;
    - số dư Thuế khấu trừ phải nộp khớp số đã khấu trừ trừ số đã nộp, theo kỳ nộp (FR-74, FR-89).
  - Khóa kỳ kế toán hằng tháng. Sau khi khóa, điều chỉnh của kỳ cũ được ghi vào kỳ hiện tại.
- **NFR-5 Bảo mật:**
  - Tài khoản nhận tiền, số điện thoại, Số định danh của Sale, thông tin xác thực tích hợp và khóa postback của Nhà bán trực tiếp được mã hóa khi lưu. Mã băm số điện thoại người mua dùng khóa bí mật (FR-103).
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
  - Giao diện và nội dung truyền thông không gọi Sổ hoàn tiền là ví, và không dùng các từ "ví", "nạp", "số dư ví". Dùng "chi trả" và "Yêu cầu chi trả" thay cho "rút tiền"; Thành viên không có thao tác rút tiền (FR-28, §7). Riêng Cổng Nhà bán dùng "nạp tiền" và "Số dư trả trước" cho Tài khoản trả trước, nhưng không dùng "ví" (FR-109).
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
- **NFR-16 Điểm nhận click:**
  - Sẵn sàng 99,9% mỗi tháng `[ASSUMPTION]`. Mức này cao hơn NFR-3, vì Điểm nhận click lỗi thì người mua của mọi Sale không tới được Nhà bán.
  - Độ trễ chuyển hướng phía máy chủ p95 ≤ 150 ms, p99 ≤ 500 ms `[ASSUMPTION]`.
  - Chịu được 500 lượt click mỗi giây lúc đỉnh `[ASSUMPTION]`, ước tính cho đỉnh khuyến mãi của 20 Nhà bán trực tiếp ở SM-12.
  - Điểm nhận click chạy tách khỏi luồng lõi. Khi luồng lõi lỗi, Điểm nhận click vẫn cấp `click_id`, vẫn chuyển hướng, và ghi lượt click vào hàng đợi để xử lý sau, không mất lượt click nào đã được chuyển hướng. Điểm nhận click giữ bản sao cục bộ danh sách link bị gỡ (FR-115), để vẫn ngừng chuyển hướng các link đó khi luồng lõi lỗi.
  - Mỗi `click_id` là duy nhất trên toàn hệ thống và không đoán được.
- **NFR-17 Điểm nhận postback:**
  - Sẵn sàng 99,9% mỗi tháng `[ASSUMPTION]`.
  - Trả phản hồi p95 ≤ 2 giây `[ASSUMPTION]`, dưới hạn 5 giây mà Haravan chờ webhook [M-23]. Phần xác thực chạy đồng bộ trước khi trả phản hồi; phần nghiệp vụ chạy sau, không chặn phản hồi.
  - Chống trùng: cùng một postback gửi lại bao nhiêu lần cũng không tạo đơn mới và không đổi số dư (NFR-4).
  - Postback được lưu nguyên bản trước khi xử lý. Lỗi xử lý không làm mất postback; postback lỗi phát lại được.
  - Khi HMAC đang bật, postback có thời điểm gửi lệch quá 15 phút so với giờ máy chủ bị từ chối `[ASSUMPTION]`.
- **NFR-18 Tách biệt dữ liệu của Cổng Nhà bán và Cổng Sale:**
  - Mọi truy vấn của Tài khoản Cổng Nhà bán bị giới hạn ở phía máy chủ trong dữ liệu của Nhà bán trực tiếp của tài khoản đó. Sale chỉ truy cập được lượt click, đơn và Bút toán của mình.
  - Cổng Nhà bán không nhận dữ liệu cá nhân của Sale ngoài Tên hiển thị của Sale và kênh bán hàng. Cổng Sale không nhận dữ liệu cá nhân của người mua.
  - Có bộ kiểm thử truy cập chéo, chạy trước mỗi lần phát hành.

## 7. Tuân thủ & ràng buộc pháp lý

Nền tảng chi tiền thật cho người dùng công khai, nên các ràng buộc sau là yêu cầu chứ không phải khuyến nghị. Căn cứ chi tiết nằm ở research D4, D6, và ở mục D4, D5 của research mạng affiliate trực tiếp. Mục này không phải tư vấn pháp lý.

- **Không phải ví điện tử.** Theo quyết định của anh, nền tảng chỉ có Sổ hoàn tiền: không nạp tiền, không chuyển tiền giữa Thành viên, không thanh toán. Chủ hệ thống chi tiền bằng chuyển khoản ngân hàng. Thiết kế này giảm rủi ro bị coi là ví điện tử theo NĐ 52/2024 [37]. Giao diện và truyền thông không gọi Sổ hoàn tiền là ví (NFR-9). `[NOTE FOR PM: research vẫn khuyên hỏi luật sư về việc giữ "số dư phải trả" cho người dùng trước khi chi tiền thật; xem §13 Q2.]`
- **Tài khoản trả trước của Nhà bán trực tiếp (NĐ 52/2024).** Nhà bán trực tiếp nạp tiền trước để trả cho các đơn của mình (FR-109). Ví điện tử và "hỗ trợ thu hộ, chi hộ" là dịch vụ trung gian thanh toán, phải có giấy phép của NHNN, vốn tối thiểu 50 tỷ đồng [M-86][M-87][M-88]. Chưa có nguồn nào phân định tiền trả trước cho dịch vụ của chính mạng với thu hộ, chi hộ [M-86][M-88]. PRD giữ các phần cấu trúc sau của research K2:
  - gọi là Tài khoản trả trước, không gọi là ví;
  - không rút, không chuyển cho bên khác; chỉ hoàn khi chấm dứt hợp đồng hoặc khi chuyển sang Hợp đồng đối soát (FR-119, FR-120);
  - mỗi lần nạp có chứng từ nạp tiền (FR-111).

  **Ghi sổ theo mẫu Admitad.** Theo quyết định của anh ngày 2026-11-26, nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng. Hoa hồng sale là khoản thu của Nhà bán trực tiếp để chuyển cho Sale, ghi vào Phải trả Sale, không ghi doanh thu (FR-95, FR-111). Research khuyên dùng mẫu Awin, tức ghi doanh thu trên tổng tiền rồi tự chi cho Sale theo hợp đồng riêng, vì mẫu Admitad gần với định nghĩa "thu hộ, chi hộ" [M-87]. Rủi ro này áp cho cả Tài khoản trả trước lẫn Hợp đồng đối soát.

  **Công tắc Tài khoản trả trước bật từ ngày ra mắt**, theo quyết định của anh ngày 2026-11-26. Ý kiến pháp lý bằng văn bản không còn là điều kiện để bật, mà là điều kiện để giữ công tắc bật (§9.3 ĐK-12). Có ý kiến bất lợi thì Owner tắt công tắc, và Nhà bán trực tiếp đang dùng chuyển sang Hợp đồng đối soát theo FR-119.

  Bật Tài khoản trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro giấy phép cao nhất trong các phương án đã cân nhắc (addendum §G.2). **Anh chấp nhận rủi ro này** (R-26).
- **Dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025, hiệu lực 2026-01-01).** Số tài khoản ngân hàng có phải dữ liệu nhạy cảm hay không đang có nguồn mâu thuẫn: danh mục trong văn bản không nêu tên "số tài khoản" [93], nhưng nguồn thứ cấp gộp nó vào "thông tin tài khoản" [40][96]. PRD xử lý theo hướng thận trọng, coi đây là dữ liệu nhạy cảm. Vì nền tảng lưu dữ liệu này ngay khi đăng ký, nhiều khả năng mất miễn trừ dành cho doanh nghiệp nhỏ [40]. Yêu cầu kéo theo:
  - có văn bản đồng ý xử lý dữ liệu (FR-1);
  - mã hóa và che dữ liệu (NFR-5);
  - ghi nhật ký mỗi lần xem dữ liệu (FR-75);
  - Thành viên tải được và yêu cầu xóa được dữ liệu của mình (FR-4);
  - đồng ý tách theo từng mục đích, không đánh dấu sẵn (FR-1) [94];
  - thông báo vi phạm dữ liệu trong 72 giờ [94] (NFR-14);
  - đánh giá tác động xử lý dữ liệu (DPIA, nộp A05) và có người phụ trách bảo vệ dữ liệu [94][95] `[NOTE FOR PM: cần xác nhận với luật sư]`. Theo quyết định ở addendum §G.2, hồ sơ đánh giá tác động không phải Điều kiện ra mắt; anh chấp nhận rủi ro (R-33, §13 Q41);
  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A);
  - các bên xử lý dữ liệu ở nước ngoài nhận dữ liệu gắn với Thành viên gồm: nhà cung cấp email, Telegram, dịch vụ Web Push của trình duyệt, nhà cung cấp LLM (chỉ nội dung Bài đăng, không có dữ liệu cá nhân Thành viên, FR-50), và nhà cung cấp cloud nếu đặt ở nước ngoài. Mỗi bên được liệt kê trong Chính sách xử lý dữ liệu cá nhân;
  - thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1);
  - dữ liệu của Sale (Hồ sơ Sale, Tài khoản nhận tiền của Sale, Số định danh của Sale, kênh bán hàng) có mục đích đồng ý riêng (FR-100). Tài khoản nhận tiền và Số định danh của Sale (số CCCD hoặc mã số thuế) được coi là dữ liệu nhạy cảm theo hướng thận trọng [M-104]: mã hóa khi lưu, che khi hiển thị (NFR-5). Khi bật eKYC Sale, ảnh CCCD cũng là dữ liệu nhạy cảm, và hồ sơ đánh giá tác động phải cập nhật (§13 Q41).
  - dữ liệu người mua của Nhà bán trực tiếp: plugin chỉ đọc và lưu các trường ở addendum §K.1. Nền tảng không lưu họ tên, số điện thoại, địa chỉ của người mua. Mã băm số điện thoại người mua dùng khóa bí mật, nên không đảo ngược được (FR-103, FR-104). Điều khoản Nhà bán trực tiếp có phần xử lý dữ liệu (FR-115).
- **Luật TMĐT 122/2025 (hiệu lực 01/07/2026) và NĐ 248/2026.**
  - Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh (FR-63).
  - Có quy trình gỡ link và nội dung vi phạm khi có yêu cầu (FR-65).
  - Không quảng bá kinh doanh đa cấp không phép.
  - Việc nền tảng có phải đăng ký và có pháp nhân hay không còn chưa rõ (§13 Q3) [34][35].
  - **Điều 25 (định danh điện tử).** Bên tạo link hoặc mã giới thiệu cho người tiếp thị liên kết phải xác thực điện tử danh tính người đó trước khi cấp link [89][33]. Cục TMĐT coi đây là điều kiện bắt buộc [91]. Nếu Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu cho người khác (FR-8, FR-38, FR-53), nền tảng có thể bị coi là bên cung cấp dịch vụ và phải eKYC Thành viên. Đây là suy luận, chưa nguồn nào bàn tới. Anh đã quyết định chưa làm eKYC (2026-11-18): Thành viên đăng ký bằng số điện thoại hoặc email như bình thường (FR-1). Anh cũng quyết định để ngỏ các biện pháp bù (eKYC, công tắc tắt Giới thiệu, phát hiện chia sẻ link). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm là Chủ hệ thống (R-18, §13 Q21). Biện pháp bù đang có là kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển khoản (FR-29).
  - **Mạng trực tiếp, Điều 25 và Điều 26.** Research cho rằng với Mạng trực tiếp, nền tảng là bên cung cấp dịch vụ tiếp thị liên kết, kể cả khi link trỏ về website riêng của Nhà bán, vì "nền tảng TMĐT" gồm cả loại kinh doanh trực tiếp [M-81][M-82]. Điều 25 buộc bên đó: (a) xác thực điện tử danh tính người tiếp thị trước khi cấp link hoặc mã; (b) từ chối hàng cấm, hàng đa cấp không giấy chứng nhận, hàng đã bị công khai vi phạm; (c) ngăn chặn và gỡ link vi phạm; (d) cung cấp thông tin cho cơ quan quản lý TMĐT khi được yêu cầu [M-82]. Research đọc đây là nghĩa vụ có hiệu lực từ 01/07/2026, chưa thấy mốc lùi [M-82][M-85]. PRD làm (b), (c), (d) qua FR-97 và FR-115. **Anh quyết định chưa làm eKYC Sale (2026-11-26) và chấp nhận rủi ro**, vì nguồn lực của hệ thống mới. Chỗ gắn eKYC có sẵn, mặc định tắt (FR-100, R-25, §13 Q32). Điều 26 đặt nghĩa vụ tương ứng lên Sale, và PRD đưa vào Điều khoản Sale (FR-100) [M-83].
- **Đa cấp (NĐ 40/2018, sửa bởi NĐ 18/2023).** Quan hệ giới thiệu chỉ một cấp, không thu phí, không dùng điểm hay token (FR-33) [38][39]. Các quy tắc thưởng theo % của FR-33 vẫn có thể bị lập luận là hai tầng; anh chấp nhận rủi ro này (R-20).
- **Quảng cáo.**
  - Không dùng "nhất" hay "rẻ nhất" khi không có tài liệu chứng minh (FR-18, FR-51) [41]. Giao diện không dùng "kịch sàn" hay "nhất" cho Giá sau hoàn. % giảm trên thẻ Deal tính trên giá của Nhà bán, không gộp tiền hoàn (FR-12).
  - Mọi Bài đăng có Nhãn bắt buộc (FR-52) [71].
  - Social Publisher không có danh sách chặn riêng. Mọi Ngành hàng đang có trên nền tảng đều đăng được, kể cả mỹ phẩm, thực phẩm và các nhóm sản phẩm đặc biệt của NĐ 342/2025. Với Ngành hàng có quy định quảng cáo riêng, AI kiểm tra rủi ro và người duyệt nhận cảnh báo, không chặn (FR-49, FR-51) [72]. Anh chấp nhận rủi ro quảng cáo sản phẩm đặc biệt theo Luật Quảng cáo Điều 20 và NĐ 342/2025 (R-24). Ngành hàng bị chặn toàn nền tảng (FR-64) thì không có trên nền tảng, nên cũng không đăng được.
  - Page affiliate có thể bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a: phải kiểm tra người quảng cáo và giấy tờ sản phẩm, và không giới thiệu sản phẩm chưa dùng hoặc chưa hiểu [D-40]. Giảm thiểu bằng mẫu bài review, xác nhận của người viết và cờ "đã dùng Sản phẩm" (FR-50, FR-51); xem R-23, §13 Q11.
  - Sale nhiều khả năng là người chuyển tải sản phẩm quảng cáo theo Luật Quảng cáo 75/2025 Điều 15a: Sale phải thông báo việc quảng cáo, và Nhà bán trực tiếp phải cung cấp thông tin trung thực [M-102][M-103]. PRD đưa các nghĩa vụ này vào Điều khoản Sale và Điều khoản Nhà bán trực tiếp (FR-100, FR-115).
  - Video và ảnh của Shop được dùng lại nguyên bản, và caption có dòng ghi nguồn media (FR-78). Research làm mới (2026-11-18) xác nhận rủi ro:
    - Lazada cấm dùng nội dung của bên thứ ba khi chưa được phép (khoản 43(6)) và chỉ cho dùng tài liệu do Lazada cung cấp, không được chỉnh sửa (khoản 56) [16].
    - Ảnh chụp được bảo hộ bản quyền tự động [88][77].
    - Meta giảm phân phối toàn trang với tài khoản đăng lại nhiều lần nội dung của người khác; TikTok không đưa nội dung không nguyên bản lên For You [69][86].

    Anh giữ quyết định dùng lại (2026-11-18), kể cả với Lazada. Biên tập viên tích chọn có dùng media của Shop cho từng Bài đăng hay tự dựng review. Với Nhà bán đã biết là cấm, cờ cảnh báo chỉ mang tính thông tin. Hệ thống vẫn tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH (FR-78, §13 Q16).
- **AI (Luật 134/2025, NĐ 142/2026).** Nội dung có AI tham gia phải gắn nhãn (FR-52) [74][75].
- **Lĩnh vực có quy định riêng.** Mỗi Lĩnh vực mới phải có Hồ sơ pháp lý trước khi mở (FR-84, FR-88). Danh sách Lĩnh vực và Ngành hàng bị chặn mặc định lấy theo research domain (FR-64). Luật Quảng cáo 75/2025 Điều 15a buộc bên chuyển tải quảng cáo chịu trách nhiệm về nội dung. Điều 20 có hai vế: mọi quảng cáo hoạt động kinh doanh phải có giấy đăng ký kinh doanh của Nhà bán, và sản phẩm đặc biệt phải có giấy chứng nhận (FR-80) [D-40][D-41]. Nguồn [D-40] cần kiểm lại.
- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. Với các khoản Chủ hệ thống chi ra:
  - **Sale:** CV 7403/CT-TMĐT xếp thu nhập affiliate của cá nhân không có hợp đồng lao động là thu nhập kinh doanh, TNCN 5% [M-90][M-91]. Mức 10% cho khoản từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20]. Nghĩa vụ khấu trừ thay chỉ thấy gắn với nền tảng có cả chức năng đặt hàng và chức năng thanh toán; chưa nguồn nào nói mạng affiliate độc lập phải khấu trừ thay [M-94]. Sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn; dưới ngưỡng thì dùng bảng kê và chứng từ thanh toán [M-92]. Bảng kê cần số định danh của người nhận. Vì vậy nền tảng thu Số định danh của Sale (số CCCD hoặc mã số thuế) trước Yêu cầu chi trả đầu tiên, theo quyết định của anh ngày 2026-11-26. Đây chỉ là khai số, không phải eKYC; ngưỡng năm tính theo người (FR-96, FR-100).
  - **Thành viên:** chưa có hướng dẫn nào nói tiền hoàn là thu nhập hay là chiết khấu (§13 Q2).

  Vì vậy Chính sách thuế mặc định không khấu trừ cho mọi Loại người nhận, chỉ lưu bảng kê và chứng từ chuyển khoản (FR-96). Mẫu "khấu trừ thay 5% GTGT + 5% TNCN" và mẫu "10% cho khoản từ 5 triệu đồng/lần (tiền công)" có sẵn để bật khi kế toán hoặc cơ quan thuế xác nhận (§9.3 ĐK-5, ĐK-13). FR-89 thực thi Chính sách thuế lúc chi trả. Hệ thống không chia nhỏ lệnh chi để né ngưỡng (FR-89), cảnh báo khi một người vượt 1 tỷ đồng/năm, tính theo Số định danh của Sale (FR-96), và xuất được dữ liệu phục vụ thuế (FR-74). Hóa đơn GTGT cho Nhà bán trực tiếp chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale (FR-111, quyết định của anh ngày 2026-11-26). Kế toán còn phải xác nhận cách hạch toán và thời điểm xuất (§13 Q31).
- **Điều khoản chương trình affiliate.**
  - Lazada yêu cầu cashback phải được duyệt rõ ràng (khoản 50) [16]. Anh chấp nhận rủi ro này: hoàn tiền bật ngay khi được làm affiliate của Chương trình, không chờ văn bản cho phép (R-1). Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].
  - Lazada còn cấm kênh affiliate cấp 2 (khoản 43(11)), cấm lạm dụng cashback (khoản 50A), và cấm sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59) [16]. Các khoản này nằm trong giới hạn điều khoản của Chương trình Lazada (FR-85).
  - Quyền làm cashback thường đặt theo từng offer, không theo cả mạng [D-6][D-9]. Vì vậy Quyền hoàn tiền là thuộc tính của từng Chương trình. Theo quyết định của anh (2026-11-18), Quyền hoàn tiền mặc định *Cho phép*, và Admin vận hành đặt *Cấm* khi điều khoản cấm rõ (FR-85).
  - Hệ thống phải tắt được hoàn tiền cho từng Chương trình mà không ảnh hưởng tới các Chương trình khác. Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 cho Chương trình đó qua Chính sách (FR-31, ví dụ 2).
  - **Link sàn cho Sale.** Phát lại link của tài khoản publisher thường cho Sale có thể vi phạm điều khoản. Lazada cấm Bên Liên Kết Thứ Cấp khi chưa có chấp thuận bằng văn bản (khoản 17, 43(11)) [M-106]. Shopee cấm chuyển nhượng quyền, sửa link bằng công cụ ngoài, nhiều tài khoản trên một thiết bị, và đăng link sàn đối thủ (Điều 13.5, 3.29, 3.14.5, 3.27) [M-110]. Kênh được phép là MCN của Shopee, TAP của TikTok Shop, hoặc chấp thuận của Lazada [M-110][M-118]. Vì vậy cờ "Cho Sale lấy link" mặc định tắt cho từng Chương trình (FR-85, §9.3 ĐK-14). Bị thu hồi Hoa hồng hay bị khóa tài khoản sẽ ảnh hưởng cả app hoàn tiền (R-29).

## 8. Nền tảng

- **Web cho Thành viên:** ưu tiên giao diện di động, cài được dạng PWA ("Thêm vào màn hình chính"), dùng được trên trình duyệt máy tính.
- **CMS:** ứng dụng web riêng, tách khỏi web cho Thành viên, ưu tiên màn hình máy tính.
- **Cổng Nhà bán:** ứng dụng web riêng cho Nhà bán trực tiếp, ưu tiên màn hình máy tính `[ASSUMPTION]` (FR-98).
- **Cổng Sale:** khu vực trong web cho Thành viên (FR-101).
- **Plugin và ứng dụng nền tảng web:** WooCommerce, Haravan, Sapo, Shopify, theo các đợt ở FR-104.
- **App gốc iOS và Android:** không có trong bản phát hành đầu `[ASSUMPTION: plan chỉ nói mã nguồn "sẵn sàng đóng gói"]`.
- **Khung điều hướng chính của web cho Thành viên** (đầu vào cho `bmad-ux`): các tab Dán link, Deal, So sánh, Voucher và Sổ hoàn tiền; trang chủ có banner (FR-63) và Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`. Định hướng cảm giác và phong cách lấy từ plan nằm ở addendum §A.

## 9. Phạm vi phát hành

### 9.1 Trong phạm vi

Theo quyết định của anh, **mọi tính năng trong plan.md đều thuộc bản phát hành đầu**. Không tách MVP.
- Trụ cột 1: §5.2.
- Trụ cột 2: §5.3.
- Trụ cột 3: §5.4.
- Trụ cột 4 — Social Publisher: §5.5.
- Trụ cột 5 — Mạng affiliate trực tiếp: §5.19, cùng Chính sách phí và Chính sách thuế ở §5.8.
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
| Postback S2S | Mạng trực tiếp | Lấy Đơn ghi nhận (postback, API gửi lô), kiểm tra sức khỏe | Mọi Nhà bán trực tiếp; nền cho Nhanh.vn, KiotViet và hệ thống tự xây |
| Plugin WooCommerce, ứng dụng Haravan | Mạng trực tiếp, đợt 1 | Lưu `click_id`, gửi đơn và trạng thái, datafeed Sản phẩm | Nhà bán trực tiếp trên hai nền tảng này |
| Ứng dụng Sapo | Mạng trực tiếp, đợt 2 | Như đợt 1 | Nhà bán trực tiếp trên Sapo |
| Ứng dụng Shopify | Mạng trực tiếp, đợt 3 | Web pixel và GraphQL Admin API | Nhà bán trực tiếp trên Shopify |
| Mã nhúng JavaScript | Mạng trực tiếp | Lưu `click_id`, gửi đơn từ trang cảm ơn | Web nhỏ |
| Xác nhận trong Cổng Nhà bán, tải file | Mạng trực tiếp | Nhập, xác nhận, hủy, sửa đơn; tải file | Dự phòng cho mọi Nhà bán trực tiếp |

API của từng Bộ kết nối theo luồng nghiệp vụ nằm ở addendum §J.

**Thứ tự phụ thuộc kỹ thuật** (không phải thứ tự phát hành; tài liệu chia epic có thể dùng):
1. Tài khoản, Vai trò và Nhật ký kiểm toán.
2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối ở bảng trên, Dịch vụ chính sách (gồm Chính sách phí và Chính sách thuế).
3. Chuyển đổi link, đồng bộ đơn, Sổ hoàn tiền.
4. Mạng trực tiếp: Điểm nhận click, Postback S2S, Cổng Nhà bán, Tài khoản trả trước và Hợp đồng đối soát, Cổng Sale và Sổ hoa hồng sale, Kiểm tra tích hợp; sau đó plugin theo các đợt ở FR-104.
5. Các tính năng còn lại.

`[NOTE FOR PM: research khuyên chỉ làm Trụ cột 1 trước (R1) và lùi so sánh giá, flash sale, Tiki, Social Publisher. Anh đã chọn làm tất cả. Các rủi ro liên quan nằm ở §10. Phần nào chưa đạt điều kiện thì ra mắt ở trạng thái tắt theo §9.3, không lùi cả bản phát hành.]`

### 9.2 Ngoài phạm vi bản phát hành đầu

- App gốc iOS và Android (§8).
- Tích hợp API ngân hàng hay cổng chi hộ để chi tiền tự động. Bản đầu chuyển khoản thủ công.
- Đăng bài TikTok qua API. Bản đầu tải về để đăng tay, chờ xác minh Content Posting API cho tài khoản VN.
- Chi trả qua MoMo hoặc ví điện tử khác `[ASSUMPTION: anh chỉ nhắc tài khoản ngân hàng; plan có nhắc MoMo]`.
- Tiện ích trình duyệt (browser extension) tự chèn hoàn tiền.
- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).
- Quy trình đồng ý của người giám hộ cho người dùng chưa thành niên. Bản đầu chỉ nhận người từ 18 tuổi (FR-1).
- eKYC Sale. Chỗ gắn có sẵn, Công tắc eKYC Sale mặc định tắt; anh chấp nhận rủi ro (FR-100, R-25).
- Ứng trước Hoa hồng sale [M-17].
- Plugin cho Nhanh.vn và KiotViet. Hai nền tảng này dùng Postback S2S hoặc tải file (FR-104).
- Thu tiền Nhà bán trực tiếp qua đơn vị trung gian thanh toán có giấy phép, là phương án dự phòng của research K2.

### 9.3 Điều kiện ra mắt

Mọi tính năng vẫn được xây đủ; không tách MVP. Mỗi Điều kiện ra mắt dưới đây gắn với một phạm vi. Điều kiện chưa đạt thì riêng phạm vi đó ra mắt ở trạng thái tắt, bằng Công tắc tính năng (FR-91) hoặc trạng thái của Chương trình và Nhà bán (FR-88). Phần còn lại vẫn ra mắt.

| # | Điều kiện | Phạm vi bị chặn | Người chịu trách nhiệm | Hệ quả khi chưa đạt |
|---|---|---|---|---|
| ĐK-1 | Quyền truy cập API của tài khoản publisher cho Chương trình (Shopee Affiliate Open API, AccessTrade, Ecomobi; R-21) | Từng Chương trình | Chủ hệ thống | Chương trình không mở. Nhà bán không còn Chương trình nào mở thì không hiện (FR-80) |
| ĐK-3 | Bộ kiểm thử attribution đạt (FR-9) | Từng Nhà bán | Admin vận hành | Nhà bán không mở (FR-80, FR-88) |
| ĐK-4 | Tính chất pháp lý và thuế của khoản chi hoàn tiền (§13 Q2), hình thức pháp lý của Chủ hệ thống (§13 Q3) | Chi tiền thật; Mạng trực tiếp thu tiền thật: nhận tiền nạp, ký Hợp đồng đối soát, xuất hóa đơn (FR-109 đến FR-111) | Chủ hệ thống, với luật sư và kế toán | Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; công tắc Yêu cầu chi trả tắt, nên không tạo Yêu cầu chi trả ở thời điểm chốt và Số dư khả dụng cộng dồn (FR-28, FR-91). Nhà bán trực tiếp giữ ở *Thử nghiệm nội bộ*; không nhận khoản nạp, không lập hóa đơn |
| ĐK-5 | Kết luận của kế toán về khấu trừ thuế với tiền hoàn của Thành viên (§13 Q2) | Quy tắc khấu trừ cho Loại người nhận Thành viên (FR-89, FR-96) | Kế toán | Chính sách thuế giữ mặc định không khấu trừ cho Thành viên, chỉ lưu bảng kê (FR-96) |
| ĐK-6 | Phân loại nền tảng theo Luật 122/2025 và đăng ký nếu cần (§13 Q3) | Ra mắt công khai | Chủ hệ thống, với luật sư | Mọi Nhà bán giữ ở *Thử nghiệm nội bộ*; chỉ Thành viên được chỉ định thấy (FR-88). Sale được chỉ định thấy Nhà bán trực tiếp ở *Thử nghiệm nội bộ* trong Cổng Sale |
| ĐK-7 | Bộ mẫu kiểm thử ghép nhóm có và SM-8 đạt (§13 Q4) | Ghép nhóm của từng Ngành hàng | Chủ hệ thống giao người lập bộ mẫu | FR-17 chạy chế độ không nhóm; FR-10 và nhãn FR-18 không hiện (FR-19) |
| ĐK-8 | Kết luận về "người có ảnh hưởng" theo Luật Quảng cáo (§13 Q11) | Social Publisher đăng công khai | Chủ hệ thống, với luật sư | Social Publisher chỉ chạy nội bộ: soạn và duyệt, không đăng công khai (FR-91) |
| ĐK-9 | Nguồn Deal được phép (§13 Q8, NFR-12) | Deal tự thu thập của từng Nhà bán | Chủ hệ thống | Deal của Nhà bán đó chỉ gồm Deal nhập tay và % giảm từ feed chính thức (FR-11) |
| ĐK-10 | Diễn tập khôi phục dữ liệu tài chính (NFR-13) `[ASSUMPTION]` | Chi tiền thật | Chủ hệ thống | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |
| ĐK-11 | Đối chiếu sao kê chạy được với ngân hàng chi trả (FR-90) `[ASSUMPTION]` | Chi tiền thật | Kế toán | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |
| ĐK-12 | Ý kiến pháp lý bằng văn bản rằng Tài khoản trả trước, với cách ghi sổ kiểu Admitad (FR-111), không phải ví điện tử hay dịch vụ thu hộ, chi hộ theo NĐ 52/2024 (§13 Q30). Đây là điều kiện để **giữ** công tắc bật, không phải điều kiện để bật | Tài khoản trả trước (FR-109) | Chủ hệ thống, với luật sư ngân hàng | Công tắc Tài khoản trả trước vẫn bật từ ngày ra mắt khi chưa có ý kiến; anh chấp nhận rủi ro (R-26). Có ý kiến bất lợi thì Owner tắt công tắc, và Nhà bán trực tiếp đang dùng chuyển sang Hợp đồng đối soát (FR-91, FR-119). Ý kiến bất lợi cho cả cách ghi sổ thì xem phương án dự phòng ở R-26 |
| ĐK-13 | Trả lời công văn của cơ quan thuế: mạng affiliate có phải khấu trừ thay cho Sale không; và xác nhận của kế toán về cách xuất hóa đơn GTGT chỉ trên Doanh thu của nền tảng, gồm thời điểm xuất với tiền nạp trước (§13 Q29, Q31) | Mẫu khấu trừ thay của Chính sách thuế (FR-96); thời điểm xuất hóa đơn GTGT (FR-111) | Kế toán | Chính sách thuế chạy mặc định không khấu trừ, chỉ lưu bảng kê và chứng từ; mẫu khấu trừ thay ở trạng thái tắt, Owner chỉ bật khi kế toán yêu cầu và ghi lý do. Hóa đơn GTGT xuất trên Doanh thu của nền tảng theo bảng kê tháng `[ASSUMPTION]` (FR-111) |
| ĐK-14 | Căn cứ để bật cờ "Cho Sale lấy link" cho từng Chương trình sàn: tư cách MCN Shopee, TAP TikTok Shop, chấp thuận bằng văn bản của Lazada, hoặc ghi chú Owner chấp nhận rủi ro (§13 Q36) | Link sàn cho Sale của từng Chương trình (FR-85) | Chủ hệ thống | Cờ "Cho Sale lấy link" giữ tắt; Sale chỉ lấy được Link sale của Nhà bán trực tiếp |
| ĐK-15 | Kiểm tra tích hợp đạt trên cửa hàng thử cho từng plugin hoặc ứng dụng nền tảng web (FR-104, FR-107) | Từng plugin; Chương trình của từng Nhà bán trực tiếp | Quản lý Nhà bán trực tiếp | Plugin chưa đạt thì chưa phát hành, và Nhà bán trên nền tảng đó dùng Postback S2S hoặc tải file. Nhà bán trực tiếp chưa đạt Kiểm tra tích hợp thì Chương trình không mở (FR-88) |

ĐK-2 (văn bản cho phép cashback) đã bỏ theo quyết định của anh ngày 2026-11-18: Quyền hoàn tiền mặc định *Cho phép* (FR-85). Các số ĐK khác giữ nguyên.

ĐK-12 là ngoại lệ của quy tắc "chưa đạt thì tắt": theo quyết định của anh ngày 2026-11-26, Tài khoản trả trước ra mắt ở trạng thái bật khi ĐK-12 chưa đạt. ĐK-12 là điều kiện để giữ công tắc bật; có ý kiến bất lợi thì công tắc tắt (R-26). ĐK-4 vẫn chặn việc thu tiền thật của Mạng trực tiếp cho tới khi có kết luận về hình thức pháp lý của Chủ hệ thống.

Không thuộc bảng này:
- §13 Q21 (Luật 122/2025 Điều 25): theo quyết định của anh, không chặn ra mắt. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).
- §13 Q16 (quyền dùng lại media của Shop): không chặn ra mắt. Lúc ra mắt, dùng lại media bật cho mọi Nhà bán (FR-78).
- eKYC Sale theo Điều 25 Luật 122/2025: theo quyết định của anh ngày 2026-11-26, không phải Điều kiện ra mắt; anh chấp nhận rủi ro (R-25, §13 Q32).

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
| R-10 | Phạm vi lớn ngay từ đầu, kéo dài thời gian ra mắt. Trụ cột 5 (§5.19) thêm 23 FR, Cổng Nhà bán, Cổng Sale, plugin bốn nền tảng web và hai hình thức thu tiền | Cao | Thứ tự phụ thuộc ở §9.1; Điều kiện ra mắt theo phạm vi (§9.3); Công tắc tính năng (FR-91). Các phần của Trụ cột 5 chưa đạt điều kiện thì ra mắt ở trạng thái tắt (ĐK-13 đến ĐK-15); riêng Tài khoản trả trước bật từ ngày ra mắt (ĐK-12) |
| R-11 | Tài khoản MXH bị hạ hiển thị hoặc khóa vì đăng tự động | Trung bình | Bắt buộc duyệt bài (FR-54); giới hạn số bài mỗi ngày (FR-55) |
| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18). Các claim sắp đến hạn: [1], [21], [24], [71], [99]. Research mạng trực tiếp (2026-11-25): 5/15 claim có ngày đã quá hạn kiểm lại, 18 claim không ghi ngày; các claim cũ đang làm căn cứ: [M-106], [M-102], [M-118], [M-50], [M-104] | Trung bình | Chạy Refresh trước 2026-12-01, trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |
| R-13 | Dùng lại video của Shop bị Nhà bán, Shop hoặc nền tảng MXH coi là vi phạm (bản quyền, điều khoản affiliate, nội dung không nguyên bản bị giảm phân phối). Research làm mới xác nhận Lazada cấm rõ ràng [16]. Hậu quả lớn nhất là bị đình chỉ cả Chương trình, kéo theo Bút toán chờ duyệt của mọi Thành viên mua qua Chương trình đó | Cao | Không chỉnh sửa media, dòng ghi nguồn trong caption (FR-78); Biên tập viên tích chọn dùng media cho từng Bài đăng; tắt được theo từng Nhà bán hoặc Kênh MXH; gỡ hàng loạt theo media (FR-65); hệ quả khi Chương trình bị Tạm dừng hoặc Đóng (FR-92); hỏi điều khoản (§13 Q16). Lúc ra mắt, dùng lại media bật cả với Lazada theo quyết định của anh |
| R-14 | Gợi ý Sản phẩm xu hướng kém chính xác vì tín hiệu bán hàng của một số Nhà bán không đầy đủ (Lazada không có lượng bán) [100] | Trung bình | Hiển thị lý do gợi ý và nhãn "tín hiệu hạn chế" (FR-77); tự lưu ảnh chụp lượng bán; Admin vận hành chỉnh trọng số, ghim hoặc loại Sản phẩm |
| R-15 | Lĩnh vực mới có điều khoản cashback, tracking, thời gian duyệt và dữ liệu giá khác nhau theo từng Chương trình; nhiều điều khoản phải đăng nhập mới đọc được | Trung bình | Admin vận hành rà điều khoản và đặt Quyền hoàn tiền *Cấm* khi điều khoản cấm rõ (FR-85); checklist và người duyệt trước khi mở (FR-88); Năng lực chỉ bật khi có dữ liệu (FR-81); kiểm thử attribution theo từng Nhà bán (FR-9) |
| R-16 | Khung tổng quát làm tăng độ phức tạp và thời gian xây dựng | Trung bình | Bộ kết nối chung và lược đồ Lĩnh vực chỉ làm đủ cho TMĐT lúc ra mắt; tính tổng quát được kiểm chứng bằng một Lĩnh vực giả lập trong kiểm thử, không mở thật (§9.1). Không thu hẹp tính năng, chỉ thu hẹp phần kiểm thử lúc ra mắt |
| R-17 | Lược đồ khai báo không đủ cho một Lĩnh vực mới (kiểu dữ liệu, loại tham số hoặc mẫu hoa hồng chưa có) | Thấp | Ranh giới cấu hình và code ghi rõ ở §5.16; bổ sung kiểu hoặc mẫu là một lần phát hành nhỏ, không đụng luồng lõi |
| R-18 | Nền tảng bị coi là bên cung cấp dịch vụ tiếp thị liên kết theo Luật 122/2025 Điều 25 vì Thành viên chia sẻ link hoặc mã, trong khi chưa eKYC Thành viên | Trung bình | Anh chấp nhận rủi ro ở bản đầu và để ngỏ biện pháp bù (§7). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm: Chủ hệ thống (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89]. Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản |
| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải. Với Sale, nền tảng có thể bị coi là phải khấu trừ thay, dù chưa có nguồn nào nói vậy [M-94] | Trung bình | Chính sách thuế mặc định không khấu trừ, chỉ lưu bảng kê và chứng từ, vì CV 7403 xếp thu nhập của Sale là thu nhập kinh doanh [M-90]; mẫu khấu trừ thay và mẫu 10% có sẵn, chỉ bật khi kế toán hoặc cơ quan thuế xác nhận (FR-96, §9.3 ĐK-5, ĐK-13); không chia nhỏ lệnh chi; mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28, FR-89); cảnh báo khi một người vượt 1 tỷ đồng/năm, tính theo Số định danh của Sale (FR-96, FR-100); báo cáo "đã chi chưa khấu trừ" (FR-74) để biết mức phơi nhiễm (§13 Q2, Q29) |
| R-20 | Quy tắc thưởng giới thiệu theo % (FR-33 quy tắc (b), (c)) bị coi là dấu hiệu đa cấp theo NĐ 40/2018, vì tiền hoàn của người mua cộng thưởng của Người giới thiệu có thể bị lập luận là hai tầng | Trung bình | Anh chấp nhận rủi ro: giữ quy tắc cấu hình theo kỳ, một cấp, không thêm trần, không gửi luật sư (quyết định 2026-11-18). Quan hệ giới thiệu chỉ một cấp, không thu phí (FR-33, §7) |
| R-21 | Shopee không cấp quyền Affiliate Open API cho tài khoản của Chủ hệ thống, hoặc đóng băng hay đưa tài khoản vào blacklist (mã lỗi 10031–10035) | Cao | Quyền API là điều kiện mở Chương trình Shopee (§9.3 ĐK-1); khung và luồng lõi xây song song, không phụ thuộc Shopee (§9.1); phương án dự phòng là Shopee qua Mạng affiliate nếu có; không có đường thay thế bằng cào dữ liệu (NFR-12). Danh mục API ở addendum §J |
| R-22 | Kẻ gian chiếm tài khoản Thành viên rồi đổi Tài khoản nhận tiền để nhận tiền | Cao | OTP qua SMS và thời gian chờ 48 giờ (FR-3); Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền ở thời điểm chốt và bị hủy khi tài khoản đổi trước lúc chuyển; tài khoản đổi trong 48 giờ trước thời điểm chốt thì kỳ đó chưa chi tới tài khoản mới (FR-3, FR-28); thông báo lúc tạo yêu cầu hiện tài khoản nhận dạng che (FR-58); kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển (FR-29); thông báo bảo mật qua SMS (FR-57) |
| R-23 | Page affiliate bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a, phải chịu thêm nghĩa vụ kiểm tra và không được giới thiệu sản phẩm chưa dùng | Trung bình | Mẫu bài review, xác nhận của người viết, cờ "đã dùng Sản phẩm", cảnh báo của AI kiểm tra rủi ro (FR-50, FR-51); Social Publisher chỉ đăng công khai khi đạt Điều kiện ra mắt (§9.3 ĐK-8, §13 Q11) |
| R-24 | Quảng cáo sản phẩm đặc biệt (mỹ phẩm, thực phẩm, các nhóm của NĐ 342/2025) qua Social Publisher khi chưa kiểm giấy tờ của Nhà bán, vi phạm Luật Quảng cáo Điều 20 | Trung bình | Anh chấp nhận rủi ro: Social Publisher không có danh sách chặn riêng (quyết định 2026-11-18). Cảnh báo của AI kiểm tra rủi ro và cảnh báo cho người duyệt (FR-49, FR-51); giấy tờ của Nhà bán lưu ở FR-80; danh sách chặn toàn nền tảng vẫn áp (FR-64) |
| R-25 | eKYC Sale chưa làm. Research cho rằng Điều 25 Luật 122/2025 buộc bên cung cấp dịch vụ tiếp thị liên kết xác thực điện tử danh tính Sale trước khi cấp link, từ 01/07/2026, kể cả link về website riêng của Nhà bán [M-81][M-82]. Nền tảng có thể bị xử phạt hoặc bị buộc dừng cấp Link sale | Cao | Anh chấp nhận rủi ro (quyết định 2026-11-26), vì nguồn lực của hệ thống mới. Giảm thiểu: Hồ sơ Sale có chỗ gắn eKYC và Công tắc eKYC Sale, mặc định tắt (FR-100, FR-91); chống trùng số điện thoại và Tài khoản nhận tiền (FR-70, FR-116); kiểm tên chủ tài khoản lúc chuyển (FR-29); làm đủ các nghĩa vụ khác của Điều 25 (FR-97, FR-115). Không phải Điều kiện ra mắt (§9.3). Thời gian từ khi quyết định bật tới khi bật được phụ thuộc việc tích hợp nhà cung cấp eKYC. Xem lại ở §13 Q32 |
| R-26 | Tài khoản trả trước, cùng cách ghi sổ kiểu Admitad (Hoa hồng sale là khoản thu để chuyển cho Sale), bị coi là ví điện tử, hoặc dịch vụ hỗ trợ thu hộ, chi hộ phải có giấy phép NHNN theo NĐ 52/2024 [M-86][M-87][M-88]. Chưa có nguồn nào phân định. Research cảnh báo mẫu Admitad gần với thu hộ, chi hộ, nên rủi ro áp cho cả Hợp đồng đối soát. Công tắc Tài khoản trả trước bật từ ngày ra mắt khi chưa có ý kiến pháp lý | Nghiêm trọng | **Anh chấp nhận rủi ro** (quyết định 2026-11-26). Bật Tài khoản trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro giấy phép cao nhất trong các phương án đã cân nhắc (addendum §G.2). Giảm thiểu: không gọi là ví, không rút, không chuyển; chứng từ mỗi lần nạp (FR-109, FR-111); hỏi luật sư với hồ sơ mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn, hoàn số dư khi chấm dứt, và cách ghi sổ ở addendum §K.9 (§9.3 ĐK-12, §13 Q30). Ý kiến bất lợi cho Tài khoản trả trước thì tắt công tắc và chuyển Nhà bán trực tiếp sang Hợp đồng đối soát (FR-119). Ý kiến bất lợi cho cả cách ghi sổ thì phương án tắt công tắc không còn đủ; dự phòng là đổi sang ghi sổ kiểu Awin, hoặc thu qua đơn vị trung gian thanh toán có phép (§9.2) |
| R-27 | Nhà bán trực tiếp nợ hoặc không trả: hóa đơn quá hạn, Số dư trả trước không đủ cho đơn đã có, Nhà bán ngừng hoạt động | Trung bình | Hạn mức công nợ; tự dừng Chiến dịch khi vượt hạn mức, có hóa đơn quá hạn hoặc hết Số dư trả trước (FR-99, FR-109, FR-110); Hoa hồng sale chỉ chi khi đã nhận tiền (FR-113); Phí trả chậm (FR-94); hàng đợi xử lý nợ và Tổn thất (FR-110); dashboard Phải thu Nhà bán trực tiếp (FR-73); SM-C7; hóa đơn đòi tiền cho phần thiếu của Tài khoản trả trước (FR-109); quy tắc phân bổ tiền nhận (FR-111); tuổi nợ gồm cả phần thiếu của Tài khoản trả trước (FR-74) |
| R-28 | Gian lận của Sale: cookie stuffing, chèn click trước checkout, đơn ảo, tự mua rồi hủy, tự mua mà không hủy làm giảm biên lợi nhuận, đơn giả gửi từ trình duyệt qua Mã nhúng, tiện ích trình duyệt cướp attribution, một người nhiều tài khoản. Chưa có eKYC nên không áp được quy tắc một danh tính một tài khoản. Tiện ích trình duyệt cướp attribution chưa có biện pháp kỹ thuật | Cao | Quy tắc gian lận của Mạng trực tiếp: CTC tối thiểu, đơn trễ, CVR theo kênh, proxy, hoàn tiền theo Sale, tự mua, Mã sale tăng đột biến (FR-116); Đơn tự mua không tính Hoa hồng sale, tính như Thành viên mua qua app (FR-112); đơn từ Mã nhúng không tự duyệt, chỉ khóa khi Nhà bán xác nhận, quá 90 ngày thì tự hủy, và bị giới hạn tần suất theo `click_id` và IP (FR-105, FR-108); chống trùng số điện thoại, Tài khoản nhận tiền và Số định danh (FR-70); Thời hạn khóa đơn dài hơn thời hạn trả hàng (FR-108); Nhà bán hủy được đơn trước khi khóa (FR-106); chỉ chi khi đã nhận tiền (FR-113); Điều khoản Sale, gồm khai báo tiện ích trình duyệt (FR-100) |
| R-29 | Phát lại link sàn cho Sale từ tài khoản publisher của Chủ hệ thống, khi chưa có MCN, TAP hoặc chấp thuận của Lazada: kênh có thể thu hồi Hoa hồng hoặc khóa tài khoản [M-106][M-110]. Tài khoản đó cũng sinh Link hoàn tiền, nên app hoàn tiền bị ảnh hưởng theo | Cao | Cờ "Cho Sale lấy link" mặc định tắt theo từng Chương trình; chỉ Owner bật, kèm căn cứ hoặc ghi chú chấp nhận rủi ro (FR-85, §9.3 ĐK-14); tắt được ngay; hệ quả khi Chương trình bị Tạm dừng (FR-92). Shopee Điều 3.27 cấm đăng link sàn đối thủ, nên một Sale phát cả link Shopee và link sàn khác có thể vi phạm (§13 Q39) |
| R-30 | Nền tảng web đổi API hoặc bỏ cơ chế mà plugin dựa vào. Ví dụ: Shopify đã bỏ script ở trang Thank you [M-39]; Haravan xóa đăng ký webhook sau 19 lần lỗi [M-23] | Trung bình | Postback S2S là nền, plugin chỉ là một cách gửi postback (FR-103, FR-104); bộ kiểm thử hợp đồng và Kiểm tra tích hợp định kỳ (FR-86, FR-107); cảnh báo khi có click mà không có postback (FR-104); dự phòng xác nhận trong Cổng Nhà bán hoặc tải file (FR-106) |
| R-31 | Đối soát chậm: Nhà bán trực tiếp chậm duyệt hoặc chậm thanh toán, Sale chờ lâu mới được chi và rời Mạng trực tiếp | Trung bình | Thời hạn khóa đơn có trần 90 ngày, tự duyệt mặc định bật (FR-108); nhắc việc và tạm dừng Chiến dịch khi đơn quá hạn duyệt (FR-108); hạn thanh toán hóa đơn và tự dừng (FR-110); Cổng Sale hiện rõ *Chờ nhãn hàng thanh toán* và ngày dự kiến được chi (FR-113); SM-15 |
| R-32 | Nhà bán trực tiếp khai thiếu hoặc khai sai đơn để giảm tiền phải trả: khai `channel` là mạng khác, đổi `event_time` ra ngoài cookie window, gắn `commission_group` thấp, hủy với lý do trả hàng, không gửi postback | Cao | Quy tắc phía Nhà bán ở FR-116; Thời điểm đặt đơn xét cookie window bị giới hạn theo thời điểm nhận postback (FR-102); Ngành hàng lấy từ ánh xạ mã Sản phẩm, không từ `commission_group` (FR-103); cảnh báo có click mà không có postback (FR-104); theo dõi tỉ lệ hủy (FR-106); Điều khoản Nhà bán trực tiếp (FR-115); Sale khiếu nại đơn bị hủy sai (FR-67, FR-106) |
| R-33 | Chưa lập hồ sơ đánh giá tác động xử lý dữ liệu cá nhân trước khi mở Cổng Sale công khai, trong khi nền tảng xử lý Tài khoản nhận tiền và Số định danh của Sale. Nền tảng có thể bị xử phạt theo NĐ 330 [M-105] | Trung bình | Anh chấp nhận rủi ro: hồ sơ đánh giá tác động không phải Điều kiện ra mắt (addendum §G.2). Giảm thiểu: mã hóa và che dữ liệu nhạy cảm (NFR-5); ghi nhật ký mỗi lần xem (FR-75); không lưu dữ liệu cá nhân người mua (FR-104). Xem lại ở §13 Q41 |

## 11. Chỉ số thành công

*Các mục tiêu số dưới đây đều là `[ASSUMPTION]`, cần anh chốt.*

**Chính**
- **SM-1: Đơn ghi nhận Đã duyệt mỗi tháng của Thành viên.** Chỉ đếm Đơn ghi nhận có Sub_id loại Thành viên. Mục tiêu 1.000 đơn/tháng ở tháng thứ 6 sau ra mắt. Đo FR-8, FR-20, FR-21.
- **SM-2: Doanh thu giữ lại ròng.** Định nghĩa: tổng "Chủ hệ thống giữ lại" của mọi Đơn ghi nhận Đã duyệt. Với kênh affiliate: Hoa hồng thực tế − Hoàn tiền đơn − Thưởng giới thiệu − Thưởng khuyến mại. Với Mạng trực tiếp: theo công thức của FR-95, tức trừ cả Hoa hồng sale. SM-13 là phần của Mạng trực tiếp. Mục tiêu: dương và vượt chi phí vận hành từ tháng thứ 6. Đo FR-24, FR-31 đến FR-33, FR-95.

**Phụ**
- **SM-3: Tỉ lệ attribution.** Định nghĩa: tỉ lệ đơn thử định kỳ của bộ kiểm thử attribution (FR-9) có Sub_id xuất hiện đúng trong báo cáo của kênh affiliate, theo Nhà bán và trình duyệt. Mục tiêu ≥ 95% cho mỗi Nhà bán. Tỉ lệ Khiếu nại "đơn không được ghi nhận" được theo dõi riêng ở SM-6. Đo FR-9, FR-21.
- **SM-4: Tỉ lệ chi đúng ngày.** Tỉ lệ Yêu cầu chi trả của một Kỳ chi trả được chuyển (Đã chuyển) đúng ngày chi của kỳ, trên tổng Yêu cầu chi trả của kỳ trừ các yêu cầu Bị từ chối hoặc Đã hủy. Mục tiêu ≥ 95% `[ASSUMPTION]`. Đo FR-28, FR-29.
- **SM-5: Thành viên quay lại hằng tuần.** Tỉ lệ WAU/MAU ≥ 25%. Đo §5.3, §5.10.
- **SM-6: Tỉ lệ Khiếu nại "đơn không được ghi nhận" hợp lệ** trên tổng Đơn ghi nhận ≤ 2%. Đo FR-20, FR-21.
- **SM-7: Hoa hồng trung bình mỗi Bài đăng** theo Kênh MXH. Theo dõi xu hướng, chưa đặt mục tiêu. Đo FR-56.
- **SM-8: Độ chính xác của Nhóm sản phẩm tương đương được hiển thị** (vượt ngưỡng tin cậy hoặc đã có người duyệt) ≥ 95% precision trên bộ mẫu kiểm thử. Độ phủ, tức tỉ lệ Sản phẩm có ít nhất một nhóm được hiển thị, được theo dõi nhưng chưa đặt mục tiêu. Đo FR-19. Research ghi nhận kết quả benchmark thay đổi tùy biến thể [104]; GPT-4o đạt 81,6–87,1 F1 [103]. Vì vậy mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp. Bộ mẫu kiểm thử, người lập và cách lấy mẫu sau khi chạy thật ghi ở FR-19.
- **SM-9: Tỉ lệ Deal sai khi bấm.** Định nghĩa: Deal đã hết hoặc giá lệch quá ngưỡng ở thời điểm người dùng bấm. Mục tiêu ≤ 5%. Đo FR-14.
- **SM-10: Tỉ lệ Lượt chuyển đổi theo bề mặt nguồn:** dán link, Deal, so sánh giá, gợi ý Nhà bán khác, Sản phẩm nổi bật, Bài đăng, Sản phẩm của Nhà bán trực tiếp. Chỉ số này cho biết người dùng có dùng nhiều trụ cột hay không, tức luận đề ở §1. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8.
- **SM-11: Tỉ lệ Lượt chuyển đổi → Đơn ghi nhận** theo Nhà bán và trình duyệt. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8, FR-21.
- **SM-12: Nhà bán trực tiếp hoạt động.** Số Nhà bán trực tiếp có ít nhất một đơn Đã duyệt trong 30 ngày. Mục tiêu 20 ở tháng thứ 6 sau khi Trụ cột 5 mở `[ASSUMPTION]`. Đo FR-97, FR-112.
- **SM-13: Doanh thu ròng của Mạng trực tiếp.** Phí phía Nhà bán và Phí phía Sale đã thu, cộng phần Hoa hồng gốc Chủ hệ thống giữ lại từ đơn của Thành viên, trừ Tổn thất công nợ. Chỉ theo dõi; mục tiêu đặt sau §13 Q23 và Q35. Đo FR-95, FR-110.
- **SM-14: Tỉ lệ đơn ghi nhận tự động.** Tỉ lệ Đơn ghi nhận của Mạng trực tiếp đến qua Postback S2S hoặc plugin, trên tổng đơn của Mạng trực tiếp. Mục tiêu ≥ 90% `[ASSUMPTION]`. Đo FR-103, FR-104, FR-106.
- **SM-15: Thời gian chờ chi của Sale.** Trung vị số ngày từ khi đơn bị khóa tới khi Hoa hồng sale của đơn sang Đã chuyển. Theo dõi riêng cho Tài khoản trả trước và Hợp đồng đối soát. Mục tiêu ≤ 35 ngày cho Tài khoản trả trước `[ASSUMPTION]`; mục tiêu cho Hợp đồng đối soát đặt sau tháng đầu vận hành. Đo FR-108, FR-113.
- **SM-16: Sale hoạt động.** Số Sale có ít nhất một đơn Đã duyệt trong 30 ngày. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-100, FR-112.
- **SM-17: Tỉ lệ đơn của Thành viên ở Mạng trực tiếp.** Tỉ lệ Đơn ghi nhận có Sub_id loại Thành viên trên tổng Đơn ghi nhận của Mạng trực tiếp. Chỉ số này cho biết Thành viên có mua ở Nhà bán trực tiếp hay không. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-112, FR-114.

**Chỉ số đối trọng (không tối ưu các chỉ số này)**
- **SM-C1: Tỉ lệ chia trung bình.** Tăng Tỉ lệ chia để kéo đăng ký sẽ ăn vào SM-2. Đối trọng của SM-1.
- **SM-C2: Số Bài đăng mỗi ngày mỗi Kênh MXH.** Tối ưu số lượng bài dẫn tới bị coi là spam và bị khóa Kênh MXH. Đối trọng của SM-7.
- **SM-C3: Tỉ lệ đơn bị hủy hoặc bị kênh affiliate gắn cờ gian lận.** Tăng trưởng nhờ gian lận làm hỏng quan hệ với Nhà bán. Đối trọng của SM-1.
- **SM-C4: Số lượt giới thiệu.** Một chiến dịch giới thiệu làm phình số tài khoản ảo. Đối trọng của SM-1, SM-5.
- **SM-C5: Số Deal hiển thị.** Nhiều Deal nhưng sai thì phản tác dụng. Đối trọng của SM-5, đi kèm SM-9.
- **SM-C6: Độ phủ ghép nhóm.** Hạ ngưỡng tin cậy để tăng độ phủ sẽ làm giảm precision. Đối trọng của SM-8.
- **SM-C7: Phải thu Nhà bán trực tiếp quá hạn**, tổng và theo tuổi nợ. Nới Hạn mức công nợ hoặc bỏ tự dừng để tăng SM-12, SM-13 sẽ làm tăng nợ xấu. Đối trọng của SM-12, SM-13.
- **SM-C8: Tỉ lệ đơn của Mạng trực tiếp bị hủy, bị gắn cờ gian lận hoặc bị tranh chấp.** Kéo thêm Sale bằng mọi giá làm tăng gian lận và tranh chấp với Nhà bán. Đối trọng của SM-13, SM-16.
- **SM-C9: Tỉ lệ Hoa hồng sale ở *Chờ nhãn hàng thanh toán* quá 30 ngày.** Mở nhiều Nhà bán trực tiếp không trả tiền làm Sale mất niềm tin. Đối trọng của SM-12, đi kèm SM-15.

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
- bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD, và các bảng quyết định của anh ngày 2026-11-18 và 2026-11-25/26 (§G);
- gợi ý kỹ thuật cho Mạng trực tiếp: bộ trường postback, cơ chế xác thực, cách lưu `click_id` theo nền tảng web, bảng nền tảng × khả năng tích hợp, thứ tự plugin, mốc phí quốc tế, bộ quy tắc gian lận khởi điểm (§K).

## 13. Câu hỏi còn mở

1. **Điều khoản cashback và quyền API của Shopee, Lazada, AccessTrade và Ecomobi.** Các chương trình có cho phép chia Hoa hồng cho người mua không? Tài khoản publisher có được cấp quyền API không? Gộp thêm: danh sách "Hành Vi Bị Cấm" của Shopee affiliate (vị trí đặt link, loại trang), và việc bỏ tham số tracking của publisher khác trong Link gốc (FR-5) có bị coi là chiếm link không. *(quyền API là điều kiện mở từng Chương trình, §9.3 ĐK-1; câu trả lời về cashback không chặn mở, vì Quyền hoàn tiền mặc định là Cho phép (FR-85); không chặn xây khung và luồng lõi)* Người chịu trách nhiệm: Chủ hệ thống, hỏi Shopee và từng Mạng affiliate. Xem lại khi có tài khoản publisher. Kênh cấm cashback rõ thì Admin vận hành đặt *Cấm*; kênh coi việc bỏ tham số tracking là chiếm link thì Admin vận hành tắt việc bỏ tham số ở Chương trình đó (FR-5).
2. **Thuế và tính chất pháp lý của khoản chi hoàn tiền.** Tiền hoàn của Thành viên là thu nhập hay chiết khấu, và có phải khấu trừ không? Research mới cho thấy mức 10% từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20], còn thu nhập affiliate của cá nhân là thu nhập kinh doanh [M-90]; chưa nguồn nào bàn tới tiền hoàn. Nếu phải khấu trừ, tính theo mỗi lần chi hay cộng dồn năm (FR-96)? "Số dư phải trả" có bị coi là ví không (research chưa thấy văn bản sửa NĐ 52/2024 [97])? Gộp thêm: cần thông tin định danh nào của người nhận (mã số thuế, CCCD) để kê khai; thời hạn lưu Bút toán, Yêu cầu chi trả và chứng từ chi (dự kiến 10 năm theo luật kế toán; NFR-13). Cần luật sư hoặc kế toán. *(chặn bật quy tắc khấu trừ cho Thành viên và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-5)* Người chịu trách nhiệm: kế toán, với luật sư. Xem lại trước khi bật quy tắc khấu trừ cho Thành viên (FR-96) và trước khi chốt NFR-13.
3. **Phân loại nền tảng và hình thức pháp lý của Chủ hệ thống.** Nền tảng có cần pháp nhân và đăng ký theo Luật 122/2025 và NĐ 248/2026 không? Research D6 suy luận rằng nền tảng nhiều khả năng không phải "nền tảng tích hợp" theo Điều 3(6). Chủ hệ thống nên là hộ kinh doanh hay công ty, và ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43] áp thế nào? Với Mạng trực tiếp: hình thức pháp lý quyết định việc xuất hóa đơn điện tử cho Nhà bán (FR-111), tư cách MCN (Q36), và việc có phải đăng ký hay thông báo với Bộ Công Thương theo NĐ 248/2026 không [M-85]. *(chặn ra mắt công khai, chặn chi tiền thật, và chặn Mạng trực tiếp thu tiền thật, §9.3 ĐK-4 và ĐK-6)* Người chịu trách nhiệm: luật sư và kế toán. Xem lại trước lần chi tiền thật đầu tiên.
4. **Cách ghép Nhóm sản phẩm tương đương** giữa các Nhà bán. Research làm mới đã gợi ý cách làm (D6f, addendum §B). Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn bật ghép nhóm, §9.3 ĐK-7)* Người chịu trách nhiệm: Chủ hệ thống giao người lập bộ mẫu (FR-19). Xem lại trước khi bật ghép nhóm cho Ngành hàng đầu tiên.
5. **Kênh affiliate cho Tiki năm 2026** (AccessTrade? CityAds?), tỉ lệ Hoa hồng của Tiki. Tiki chỉ được cấu hình khi có Chương trình (§9.1, R-6). Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi AccessTrade hoặc mạng khác mở chiến dịch Tiki.
6. **Cơ chế mở app Nhà bán mà giữ được attribution.** Cần kiểm thử bằng đơn thật (FR-9). Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi chạy bộ kiểm thử attribution (§9.3).
7. **Trần hoa hồng Shopee hiện hành** và bảng tỉ lệ theo ngành. Cần xem dashboard affiliate. Người chịu trách nhiệm: Kế toán. Xem lại khi có tài khoản Shopee Affiliate.
8. **Nguồn Deal flash sale** chấp nhận được về rủi ro kỹ thuật và điều khoản. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi có nguồn Deal chính thức; hiện nhập tay trong CMS.
9. **Tài khoản nhận tiền bắt buộc ngay khi đăng ký** có làm giảm tỉ lệ hoàn tất đăng ký không? Việc bắt buộc này có làm việc đồng ý xử lý dữ liệu nhạy cảm không còn tự nguyện không (FR-1)? *(đã xử lý bằng cấu hình ở FR-2: mặc định bắt buộc lúc đăng ký, đổi được sang "trước Yêu cầu chi trả đầu tiên" mà không cần phát hành phiên bản mới)*
10. **Ngưỡng chi trả tối thiểu và phí chuyển khoản** (ai chịu). Tần suất chi đã chốt: Kỳ chi trả hằng tháng, chốt ngày 15, chi ngày 20, hệ thống tự tạo Yêu cầu chi trả (quyết định ngày 2026-11-18, FR-28). Cách ghi sổ phí đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Ngưỡng nay thuộc Chính sách phí dưới dạng tham số chi trả, Phí chuyển khoản dưới dạng quy tắc phí; cả hai giữ mặc định cũ (FR-94). Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Sổ hoàn tiền.
11. **Page affiliate có bị coi là "người có ảnh hưởng"** theo Luật Quảng cáo 75/2025 không. *(chặn Social Publisher đăng công khai, §9.3 ĐK-8; R-23)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư.
12. **Rủi ro pháp lý khi đưa ra nhận định giá** gắn với một Shop cụ thể (FR-43). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi bật Nhận định giá (FR-43) công khai.
13. **TikTok Content Posting API** có mở cho tài khoản VN không. Người chịu trách nhiệm: Admin vận hành. Xem lại khi TikTok xác nhận Content Posting API cho tài khoản VN.
14. **Biên tập viên là cộng tác viên bên ngoài** có được trả thù lao theo hiệu quả Bài đăng không? Nếu có, cần thêm năng lực tính thù lao. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi tuyển Biên tập viên bên ngoài.
15. **Xử lý Số dư khi khóa vĩnh viễn hoặc khi Thành viên không hoạt động lâu.** Có thời hạn hết hiệu lực của Số dư không? Gộp thêm: nội dung điều khoản "hủy số dư khi gian lận" và căn cứ của nó; FR-72 chỉ cho chọn "hủy" khi điều khoản đã có. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi công bố Điều khoản sử dụng.
16. **Quyền dùng lại video và ảnh của Shop.** Lazada: đã rõ là cấm khi chưa được phép (khoản 43(6)) [16]. Shopee, TikTok Shop, AccessTrade, Ecomobi: chưa đọc được toàn văn điều khoản; không tìm thấy điều khoản nào cấp quyền này. Có cần xin phép Shop không? *(anh đã quyết định vẫn bật FR-78 cho mọi Nhà bán, kể cả Lazada; không chặn ra mắt)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi đọc được điều khoản đầy đủ của từng Chương trình.
17. **Tín hiệu xu hướng theo Nhà bán.** Đã trả lời một phần: Lazada qua AccessTrade không có lượng bán, Tiki chưa có Chương trình và Nguồn dữ liệu [100]. Còn mở: căn cứ xếp hạng của `/v1/top_products` (AccessTrade) [101], và có nguồn chính thức nào cho bảng xếp hạng ngành trên sàn không. Người chịu trách nhiệm: Admin vận hành. Xem lại khi có tài khoản AccessTrade.
18. **Điều khoản của từng Chương trình ngoài TMĐT.** Research domain (2026-11-18) đã dựng khung và khảo sát ví dụ. Còn thiếu điều khoản cashback, Sub_id và postback của các chương trình phải đăng nhập mới đọc được (Klook, Trip.com, Booking.com qua CJ, các chương trình trên Impact, chiến dịch AccessTrade). Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. Gộp thêm: Agoda có thỏa thuận mới hơn bản v.2023 và kênh riêng cho cashback (Rocket Travel) không; Sổ hoàn tiền có bị Agoda coi là e-money theo điều 6.1 không; hoa hồng và quyền cashback của e-learning Việt Nam trên AccessTrade; quy định niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo 2026). *(chặn mở từng Chương trình, không chặn xây khung)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Lĩnh vực Du lịch hoặc Giáo dục (FR-88).
19. **Lĩnh vực và Nhà bán nào mở sau TMĐT, theo thứ tự nào.** Đây là quyết định vận hành, dùng bảng so sánh ở FR-88. Research domain gợi ý một thứ tự ví dụ (Sản phẩm 4), không ràng buộc PRD. Người chịu trách nhiệm: Chủ hệ thống. Xem lại mỗi quý bằng bảng so sánh FR-88.
20. **Nguồn giá theo ngày cho so sánh giá Du lịch.** Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API, và phải xếp Agoda ít nhất ngang đối thủ có tỉ lệ chuyển đổi tốt nhất [D-18][D-19]. Tài liệu [D-18] là bản v.2023; [D-18] và [D-19] là nguồn cần kiểm lại. Ràng buộc này khai ở FR-85 và áp ở FR-10, FR-17, FR-18. Các Nhà bán du lịch khác chưa rõ. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi mở Lĩnh vực Du lịch.
21. **Luật 122/2025 Điều 25.** Khi Thành viên chia sẻ Link hoàn tiền hoặc Mã giới thiệu, nền tảng có phải là "bên cung cấp dịch vụ tiếp thị liên kết" và phải eKYC Thành viên không? Gộp thêm: Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản. Cần luật sư. *(không chặn ra mắt; anh để ngỏ các biện pháp bù như eKYC, tắt Giới thiệu, phát hiện chia sẻ link)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18). Với Mạng trực tiếp, research cho rằng Điều 25 áp rõ hơn, vì nền tảng trực tiếp cấp Link sale cho Sale [M-82]; xem R-25 và Q32.
22. **Tour trọn gói và Điều 40 Luật Du lịch.** Quảng bá tour trọn gói bằng link hoàn tiền có bị coi là "đại lý lữ hành", phải đăng ký kinh doanh và có hợp đồng đại lý không [D-49] (nguồn cần kiểm lại)? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Ngành hàng tour trọn gói.
23. **Mô hình kinh tế đơn vị.** Hoa hồng trung bình mỗi đơn theo Ngành hàng × (1 − Tỉ lệ chia) − thưởng − thuế 5% − tỉ lệ hủy, so với chi phí vận hành (đội, LLM, ZNS, SMS, hạ tầng). Từ đó suy ra SM-1 tối thiểu để SM-2 đạt. Ví dụ: trần khoảng 30.000đ/đơn × 30% giữ lại × 1.000 đơn là dưới 9 triệu đồng mỗi tháng. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt SM-2, và trước khi chốt số người trong đội (§4.2).
24. **Chốt mục tiêu SM và các giả định mà plan đang ghi như đã chốt.** Ít nhất SM-2 và SM-4; cùng các giá trị 48 giờ (FR-3), 50.000đ (FR-28), 14 ngày và 10% (FR-79), một cấp (FR-33), ba vai trò mới (§4.2), chặn nhóm tài chính (FR-64). Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi viết tiêu chí chấp nhận cho epic tương ứng.
25. **Đặt đơn thử cho bộ kiểm thử attribution (FR-9) thế nào cho hợp lệ,** khi AccessTrade cấm mua hộ và mua để bán lại [19], và đơn thử có thể bị gắn cờ gian lận. Người chịu trách nhiệm: Chủ hệ thống, hỏi từng Mạng affiliate. Xem lại trước khi chạy bộ kiểm thử FR-9 lần đầu.
26. **TikTok Shop VN có chính sách đóng băng hoa hồng với nội dung không nguyên bản** như ở Mỹ (6 lần trong 90 ngày) không [87]. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi đăng Bài đăng TikTok dùng media của Shop (FR-78).
27. **Link rút gọn chuyển hướng thế nào.** `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng ra sao; `vt.tiktok.com` có cần trình duyệt headless không, và nếu cần thì NFR-1 có cần ngoại lệ không. Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi chốt NFR-1 cho FR-5.
28. **Kênh TikTok Shop trực tiếp và đơn của creator khác.** Có làm kênh TikTok Shop Partner không, và lý do nếu bỏ; đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không; Shopee có là Nhà bán ưu tiên khi kiểm thử attribution và khi chọn Ngành hàng bật ghép nhóm không. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi lập kế hoạch Bộ kết nối (§9.1); không chặn khung.
29. **Mạng affiliate độc lập có phải khấu trừ thuế thay Sale không?** Research chưa thấy nguồn nào buộc; nghĩa vụ chỉ thấy gắn với nền tảng có chức năng đặt hàng và thanh toán [M-94][M-97][M-98]. Cách trả lời: đọc nguyên văn CV 7403, NĐ 252/2026 Điều 43, NĐ 68/2026 Điều 8–11, rồi gửi công văn hỏi Cục Thuế. Gộp thêm: bộ trường tối thiểu của bảng kê chi Hoa hồng sale theo CV 7403 [M-92]; nền tảng đã thu Số định danh của Sale cho bảng kê này (FR-100). Gộp thêm: nếu cơ quan thuế yêu cầu mạng affiliate khấu trừ thay, nghĩa vụ có áp cho các khoản đã chi không; bật khấu trừ giữa năm thì có truy thu phần đầu năm không; có thêm vào Điều khoản Sale điều khoản cho phép khấu trừ truy thu vào các kỳ sau không. Báo cáo "đã chi chưa khấu trừ" (FR-74) cho biết mức phơi nhiễm. *(chặn bật mẫu khấu trừ thay, §9.3 ĐK-13)* Người chịu trách nhiệm: Kế toán. Xem lại khi có trả lời công văn, và trước lần chi Hoa hồng sale đầu tiên.
30. **Tài khoản trả trước, cùng cách ghi sổ kiểu Admitad, có bị coi là ví điện tử hay thu hộ, chi hộ không** theo NĐ 52/2024 và văn bản hợp nhất 75/VBHN-NHNN [M-86][M-87][M-89]? Gộp thêm: cách ghi sổ này có làm Hợp đồng đối soát cũng bị coi là thu hộ, chi hộ không. Hồ sơ gửi luật sư mô tả đúng cơ chế tạm giữ, trừ, hoàn theo đơn, hoàn số dư khi chấm dứt (FR-109, FR-118 đến FR-120), và cách ghi sổ ở addendum §K.9. *(không chặn bật: công tắc Tài khoản trả trước bật từ ngày ra mắt, và tắt khi có ý kiến bất lợi, §9.3 ĐK-12, R-26)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư ngân hàng. Xem lại càng sớm càng tốt sau ra mắt, vì công tắc đang bật trong lúc chờ; và ngay khi có ý kiến bằng văn bản.
31. **Hạch toán và thời điểm xuất hóa đơn GTGT cho Nhà bán trực tiếp.** Đã quyết ngày 2026-11-26: ghi sổ kiểu Admitad, hóa đơn GTGT chỉ xuất trên Doanh thu của nền tảng, không trên Hoa hồng sale (FR-111). Còn mở: kế toán xác nhận cách hạch toán Hoa hồng sale là khoản phải trả; thời điểm xuất hóa đơn khi Nhà bán nạp tiền trước (theo từng lần nạp hay theo bảng kê tháng); thuế suất GTGT của Phí; Hoa hồng gốc của đơn không có Sale có thuộc Doanh thu của nền tảng không `[ASSUMPTION]`. Cách trả lời: hỏi tư vấn thuế theo NĐ 123/2020, sửa bởi NĐ 70/2025. *(§9.3 ĐK-13)* Người chịu trách nhiệm: Kế toán. Xem lại trước hóa đơn đầu tiên cho Nhà bán trực tiếp.
32. **eKYC Sale theo Điều 25 Luật 122/2025.** Nghĩa vụ áp từ 01/07/2026, hay có mốc lùi như việc xác thực người bán (01/01/2027) [M-82][M-85]? Có áp cho link về website riêng của Nhà bán không [M-81]? *(không chặn ra mắt; anh chấp nhận rủi ro, R-25)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại khi số Sale đáng kể, khi Mạng trực tiếp có doanh thu, khi có yêu cầu của cơ quan quản lý, hoặc khi đọc được toàn văn NĐ 248/2026 Điều 26–43. Gộp thêm: chọn sẵn nhà cung cấp eKYC và ước lượng thời gian tích hợp, để bật được công tắc eKYC Sale ngay khi có yêu cầu (FR-100, R-25); cùng người chịu trách nhiệm và điều kiện xem lại.
33. **Khả năng của Haravan và Sapo.** Haravan có topic webhook cho đơn hủy và hoàn tiền không [M-23]? ScriptTag của Haravan và Sapo có chạy ở checkout và trang cảm ơn không [M-25][M-32]? Sapo có ký HMAC cho webhook không [M-30]? `landing_site` có giữ `click_id` khi khách quay lại ở phiên sau không [M-24][M-31]? Cách trả lời: tạo app thử và cửa hàng thử. Kết quả spike quyết định cookie window được hứa cho nền tảng đó (FR-102, FR-104). Spike phải xong trước khi làm ứng dụng Haravan đợt 1; nếu không giữ được `click_id` qua phiên, UJ-9 ghi cookie window thực tế. Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi làm ứng dụng Haravan (đợt 1) và Sapo (đợt 2).
34. **Web pixel của Shopify có đọc được cookie hoặc thuộc tính giỏ chứa `click_id` không** [M-42]? Kết quả spike quyết định cookie window được hứa cho Shopify (FR-102, FR-104). Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi làm ứng dụng Shopify (đợt 3).
35. **Mạng VN thu phí nhãn hàng bao nhiêu, trả trước hay trả sau?** Không mạng VN nào công khai [M-1][M-4][M-19]. Cách trả lời: xin báo giá AccessTrade, MasOffer, Ecomobi với tư cách nhãn hàng; phỏng vấn nhãn hàng đang chạy affiliate. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi chốt biểu phí khởi điểm (FR-94) và mục tiêu SM-13.
36. **Tư cách để phát link sàn cho Sale.** Điều kiện và phí của TAP TikTok Shop VN [M-118]; nguyên văn điều kiện MCN Shopee, và có được làm mạng con dưới một MCN không [M-110][M-111]; điều khoản Lazada bản 2023 còn hiện hành không [M-106]. Gộp thêm: đọc toàn văn điều khoản Shopee bản 01/12/2025 [M-109]. MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh, nên cần chốt cùng §13 Q3. *(§9.3 ĐK-14)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ "Cho Sale lấy link" cho Chương trình sàn đầu tiên.
37. **Thị phần thật của nền tảng web trong tệp Nhà bán mục tiêu.** Hai nguồn thị phần mâu thuẫn [M-50][M-51]. Cách trả lời: lập danh sách Nhà bán mục tiêu và nhận diện công nghệ của từng website. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi chốt thứ tự plugin đợt 2 và đợt 3 (FR-104).
38. **Cookie window thực tế theo ngành ở VN** [M-1][M-70]. Người chịu trách nhiệm: Quản lý Nhà bán trực tiếp. Xem lại sau 3 tháng vận hành Trụ cột 5, để chỉnh mặc định 30 ngày (FR-99).
39. **Shopee Điều 3.27 và Sale phát nhiều loại link.** Một Sale phát cả link Shopee (qua MCN) và link Lazada hoặc TikTok Shop trên cùng một kênh có vi phạm không [M-110]? Gộp thêm: khi cờ "Cho Sale lấy link" của Shopee bật theo tư cách MCN, có chặn Sale đó thấy Sản phẩm của Chương trình sàn khác (Shopee Điều 3.27) không (FR-101). Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ "Cho Sale lấy link" cho Shopee.
40. **Sale dùng chung tài khoản với Thành viên, và Sổ hoa hồng sale tách khỏi Sổ hoàn tiền** `[ASSUMPTION]`. Tách sổ giúp áp Chính sách thuế theo loại thu nhập và chi tới Tài khoản nhận tiền riêng của Sale. Đổi lại, một Thành viên vừa là Sale có thể có hai Yêu cầu chi trả mỗi Kỳ chi trả. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi làm UX Cổng Sale.
41. **Đánh giá tác động xử lý dữ liệu cá nhân cho dữ liệu Sale.** Mạng trực tiếp xử lý Tài khoản nhận tiền và Số định danh của Sale, nên nhiều khả năng phải lập hồ sơ đánh giá tác động [M-104]. Theo quyết định ở addendum §G.2, hồ sơ này không phải Điều kiện ra mắt. Hậu quả nếu cơ quan chức năng kiểm tra trước khi có hồ sơ: có thể bị xử phạt theo NĐ 330 [M-105] (R-33). Gộp thêm: ghi quyết định "bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt" vào memlog dạng (override), như quyết định eKYC Sale; việc này làm ở lần cập nhật PRD kế tiếp. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Cổng Sale công khai, và trước khi bật eKYC Sale.
42. **Mặc định của hợp đồng Nhà bán trực tiếp, và các giả định tiền của Trụ cột 5 phải chốt trước khi viết tiêu chí chấp nhận cho epic §5.19.** Gồm ít nhất: thiếu `channel` thì tính đơn cho Mạng trực tiếp (FR-102); Mã sale thắng `click_id` (FR-102); hóa đơn GTGT chỉ trên Doanh thu của nền tảng, theo quyết định ngày 2026-11-26 (FR-111); quy tắc phân bổ thanh toán (FR-111); ngưỡng cảnh báo Số dư trả trước 7 ngày (FR-109); tạm dừng Chiến dịch khi đơn quá hạn duyệt 14 ngày, và mốc khóa cứng 90 ngày (FR-108); hạn gửi yêu cầu Giao dịch bù trừ 30 ngày (FR-108); chỉ điều chỉnh tiền của Sale sau khóa khi Điều khoản Sale cho phép (FR-108); chấm dứt vì vi phạm thì Số dư trả trước được hoàn hay bị giữ, và căn cứ (FR-120) `[ASSUMPTION]`. Gộp thêm: mặc định của Điều khoản Sale, tức sau khi đơn khóa thì Giao dịch bù trừ có thu hồi Hoa hồng sale không, hay chỉ thu hồi khi gian lận đã được xác nhận (FR-108 đã có phần cơ chế). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại khi soạn mẫu hợp đồng Nhà bán trực tiếp và Điều khoản Sale, và trước khi viết tiêu chí chấp nhận cho epic §5.19.
43. **Vai trò của Trụ cột 5 trong luận đề sản phẩm.** Trụ cột 5 là nguồn doanh thu thứ hai, hay là cách tăng số Nhà bán cho người mua? Cần một hoặc hai câu ở §1. SM-13 và SM-17 đo hai vế này. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi chốt mục tiêu SM-13 và §13 Q23, Q35.
44. **Hình thức hợp đồng với Sale.** Sale bấm đồng ý Điều khoản Sale có đủ là hợp đồng không, hay cần ký hợp đồng điện tử như AccessTrade [M-1]? Với cách ghi sổ kiểu Admitad, hợp đồng này cũng phải nói rõ Hoa hồng sale là khoản nền tảng thu của Nhà bán để chuyển cho Sale (FR-100, FR-111). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại cùng lúc hỏi luật sư cho §13 Q30, và trước lần chi Hoa hồng sale đầu tiên.
45. **Trần rủi ro theo Nhà bán trực tiếp.** Có đặt dư nợ tối đa sau khi Chiến dịch tự dừng mà nền tảng vẫn ghi Hoa hồng sale không? FR-99 đã báo cho Sale về đơn có rủi ro. Người chịu trách nhiệm: Kế toán công nợ. Xem lại sau 3 tháng vận hành Mạng trực tiếp, theo SM-C7 và SM-C9.
46. **Cho Nhà bán trực tiếp tắt từng kênh của nền tảng** (app hoàn tiền, Social Publisher)? Hiện Nhà bán nhận mọi kênh (§5.19, FR-115). Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi có Nhà bán trực tiếp yêu cầu, hoặc khi SM-12 không đạt vì lý do này.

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

*Bổ sung ngày 2026-11-26, khi thêm Mạng affiliate trực tiếp, Chính sách phí và Chính sách thuế:*
- §2.3: UJ-9 và UJ-10 do em soạn từ quyết định của anh và research, chưa kể lại từ phiên thật.
- §3, §4.1, FR-100: Sale là trạng thái của Thành viên, dùng chung tài khoản và đăng nhập; mỗi Thành viên có tối đa một Hồ sơ Sale.
- §3, FR-113: Sổ hoa hồng sale tách khỏi Sổ hoàn tiền; mỗi Sổ có Yêu cầu chi trả riêng mỗi Kỳ chi trả.
- §4.2: Thêm hai Vai trò Quản lý Nhà bán trực tiếp và Kế toán công nợ; Quyền của họ chỉ nằm ở ma trận bổ sung.
- §4.2, FR-94, FR-96: Chế độ đội nhỏ không áp cho Chính sách thuế và Chính sách phí.
- §4.3: Bản đầu nhập sao kê tài khoản nhận tiền nạp, không tích hợp API ngân hàng; có nhà cung cấp hóa đơn điện tử.
- §5.19: Mỗi Nhà bán trực tiếp dùng một hình thức thu tiền tại một thời điểm, trừ thời gian *Đang chuyển* (FR-119).
- §8, FR-98, FR-101: Cổng Nhà bán là ứng dụng web riêng, ưu tiên màn hình máy tính; Cổng Sale là khu vực trong web cho Thành viên.
- FR-28, FR-29, FR-94: Ngưỡng chi trả 50.000đ cho Thành viên và 200.000đ cho Sale; Phí chuyển khoản 0đ, Chủ hệ thống chịu.
- FR-85: Phải khai quy tắc phí phía Sale trước khi bật cờ "Cho Sale lấy link"; Chương trình khai được "kênh trả thẳng cho Sale", khi đó nền tảng không ghi Hoa hồng sale.
- FR-94: Biểu phí khởi điểm: Phí dịch vụ 20% Hoa hồng gốc (mặc định) hoặc 3% Giá trị thuần (lựa chọn theo Nhà bán), thuê bao 0đ, Phí phía Sale 0đ.
- FR-94: Bên chịu phí có thêm Thành viên với sự kiện chi trả, để giữ Phí chuyển khoản của FR-29.
- FR-96: Sale doanh nghiệp không bị khấu trừ và mang nhãn "cần hóa đơn đầu vào"; cảnh báo 1 tỷ đồng/năm không chặn chi; cảnh báo sớm ở 80%.
- FR-97: Xác minh quyền quản lý tên miền; sàng lọc lại Nhà bán trực tiếp mỗi 12 tháng.
- FR-98: Cổng Nhà bán bắt buộc xác thực hai lớp; khóa postback cũ còn hiệu lực 24 giờ sau khi xoay.
- FR-99: Đơn từ lượt click trước khi Chiến dịch dừng vẫn được tính trong cookie window; giảm hoa hồng phải báo trước 7 ngày.
- FR-100: Hồ sơ Sale được duyệt tự động khi không có cờ gian lận.
- FR-102: Mã sale thắng `click_id` của người khác; postback thiếu `channel` thì đơn được tính cho Mạng trực tiếp.
- FR-103: Có API gửi lô đơn, xác thực bằng khóa API.
- FR-104: Cảnh báo khi Chương trình có click mà không nhận postback nào trong 7 ngày.
- FR-106: Ngưỡng cảnh báo tỉ lệ hủy của Nhà bán trực tiếp là 30% trong 30 ngày, từ 20 đơn.
- FR-107: Kiểm tra tích hợp chạy lại định kỳ mỗi tháng với các bước tự động được; không đạt thì có hạn khắc phục 14 ngày, quá hạn thì Chương trình tạm dừng.
- FR-108: Tự duyệt tắt thì Chiến dịch bị tạm dừng khi đơn quá hạn duyệt 14 ngày; tiền của Sale hoặc Thành viên chỉ bị điều chỉnh sau khóa khi Điều khoản Sale cho phép.
- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất.
- FR-119: Khi tắt công tắc, phần còn dùng được sẽ được trừ dần vào hóa đơn đối soát hoặc được hoàn.
- FR-110: Hạn thanh toán hóa đơn là ngày 10 của tháng lập hóa đơn; hóa đơn quá hạn 90 ngày vào hàng đợi xử lý nợ; mục quá 30 ngày chưa quyết thì Owner nhận cảnh báo.
- FR-111, §9.3 ĐK-13: Hóa đơn GTGT của Tài khoản trả trước xuất theo bảng kê tháng, trên Doanh thu của nền tảng; tiền nhận phân bổ theo ngày khóa đơn tăng dần, Hoa hồng gốc trước Phí.
- FR-113: Cổng Sale không hiện công nợ cụ thể của Nhà bán; Phí gói nâng cấp không tạo số dư âm.
- FR-114: Sản phẩm không thuộc Chiến dịch nào đang chạy bị ẩn khỏi Cửa hàng hoàn tiền, Deal và Sản phẩm nổi bật; vị trí có Phí hiển thị nổi bật mang nhãn "Được tài trợ".
- FR-115: Xử lý yêu cầu thông tin của cơ quan quản lý TMĐT trong 24 giờ; Cổng Sale nhắc Sale gắn nhãn quảng cáo.
- FR-116: Bộ quy tắc gian lận khởi tạo và các ngưỡng của nó (CTC 5 và 15 giây, 30% đơn sau 24 giờ, CVR 3%, 15%, 25%, tỉ lệ hoàn 30% với từ 10 đơn).
- NFR-16: Sẵn sàng 99,9%; chuyển hướng p95 ≤ 150 ms, p99 ≤ 500 ms; 500 lượt click mỗi giây lúc đỉnh.
- NFR-17: Sẵn sàng 99,9%; phản hồi p95 ≤ 2 giây; thời điểm gửi lệch tối đa 15 phút khi bật HMAC.
- §11: Mục tiêu của SM-12 (20 Nhà bán trực tiếp hoạt động ở tháng thứ 6), SM-14 (≥ 90%), SM-15 (≤ 35 ngày, cho Tài khoản trả trước).

*Bổ sung ngày 2026-11-26, khi sửa theo review lần hai (`review-consolidated-2026-11-26.md`):*
- §2.3: UJ-11 do em soạn từ review, chưa kể lại từ phiên thật.
- §3, FR-95, FR-111: Với đơn không có Sale, Hoa hồng gốc thuộc Doanh thu của nền tảng và có trên hóa đơn GTGT.
- §4.2: Ngưỡng tự duyệt Giao dịch bù trừ của Kế toán công nợ là 200.000đ mỗi giao dịch và 500.000đ cộng dồn cho một Nhà bán trực tiếp trong 30 ngày.
- FR-67: Chủ Nhà bán có 7 ngày để phản đối kết luận "Sale đúng".
- FR-85, FR-108: Thời hạn gửi yêu cầu Giao dịch bù trừ là 30 ngày sau ngày khóa.
- FR-85: Đơn từ link sàn đã phát, đặt sau khi tắt cờ "Cho Sale lấy link", vẫn ghi Hoa hồng sale tới hết cookie của kênh.
- FR-94: Sự kiện quảng bá tính theo ngày ở vị trí Sản phẩm nổi bật; phiên bản làm tăng Phí bắt đầu sau thời điểm duyệt ít nhất 7 ngày.
- FR-95: Mọi con số của FR-95 là số trước thuế GTGT; ví dụ 4 dùng thuế suất 10%.
- FR-98: Không tạo được Yêu cầu hoàn tiền cho Nhà bán trực tiếp trong 7 ngày sau khi đổi tài khoản nhận hoàn.
- FR-99: Chiến dịch có phạm vi hẹp hơn thắng khi hai Chiến dịch cùng chứa một Sản phẩm; *Nháp* sang *Đang chạy* không cần duyệt trước; cảnh báo khi quy tắc hoa hồng vượt ngưỡng bất thường.
- FR-100: Kế toán kiểm mã số thuế của Sale hộ kinh doanh và Sale doanh nghiệp, chưa kiểm xong thì áp Loại người nhận Sale cá nhân; bảng "sự kiện × Sổ"; không bù trừ chéo giữa hai Sổ; Link sale của Sale chưa eKYC còn được tính 30 ngày sau khi bật công tắc eKYC Sale.
- FR-102: Thời điểm đặt đơn dùng để xét cookie window không sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ.
- FR-103: Mạng trực tiếp chỉ nhận VND ở bản đầu.
- FR-105: Giới hạn tần suất theo `click_id` và IP; nhắc Nhà bán hằng tuần về đơn Mã nhúng chưa xác nhận.
- FR-108: Mốc khóa cứng 90 ngày khi tự duyệt tắt, báo trước 7 ngày; kết luận tranh chấp trong 14 ngày; cảnh báo khi Giao dịch bù trừ vượt 10% Tổng Nhà bán trả trong 30 ngày.
- FR-109: Khoản nạp không tách thuế GTGT; phần thiếu quá 15 ngày thành hóa đơn đòi tiền; khoản nạp không được phép nhận thì được hoàn trong 5 ngày làm việc.
- FR-111: Thứ tự phân bổ tiền nhận.
- FR-112: Đồng hồ Thời hạn khóa đơn dừng khi đơn *Bị gắn cờ*.
- FR-115: Điều khoản không lôi kéo Sale trong 12 tháng sau hợp đồng.
- FR-116: Thiết bị trùng chỉ cộng điểm rủi ro trong quy tắc tự mua; ngưỡng của các quy tắc Mã sale tăng đột biến, Mã nhúng và quy tắc phía Nhà bán.
- FR-117: Owner nhận cảnh báo khi mục tiền vào chưa khớp quá 3 ngày làm việc.
- FR-120: Nhắc Nhà bán sau 12 tháng không hoạt động; đề xuất chấm dứt sau 30 ngày kể từ lần nhắc.
- NFR-4: Quy tắc làm tròn của Mạng trực tiếp.
