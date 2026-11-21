from h import Doc, PRD

d = Doc(PRD)
R = d.r

# ---------- §1 ----------
R('- **Săn deal "Deal chồng Deal":** giá flash sale trừ thêm tiền hoàn.',
  '- **Săn deal "Deal chồng Deal":** Giá deal của Nhà bán trừ thêm tiền hoàn.')
R('- **So sánh giá đa sàn:** tìm nơi bán có Giá sau hoàn thấp nhất.',
  '- **So sánh giá đa Nhà bán:** tìm nơi bán có Giá sau hoàn thấp nhất.')

# ---------- UJ-1 (A62) ----------
R('  - **Cao trào:** Lan bấm nút mua. App Lazada mở thẳng tới sản phẩm, Lan đặt hàng.',
  '  - **Cao trào:** Lan bấm vào gợi ý Lazada. Thẻ tóm tắt của sản phẩm bên Lazada hiện ra (FR-10). Lan bấm nút mua, app Lazada mở thẳng tới sản phẩm, Lan đặt hàng.')

# ---------- UJ-2 (A62, B12) ----------
R('''    - Minh mở trang Deal và lọc ngành "Công nghệ".
    - Mỗi thẻ deal có huy hiệu sàn, mức giảm (ví dụ -52%), đồng hồ đếm ngược 01:12:40, và thanh "Đã bán 85% – Sắp cháy hàng".
    - Mỗi thẻ hiện hai giá: Giá flash sale và Giá sau hoàn.''',
  '''    - Minh mở trang Deal và lọc Ngành hàng "Công nghệ".
    - Mỗi thẻ Deal có huy hiệu Nhà bán, đồng hồ đếm ngược 01:12:40 và thanh "Đã bán 85% – Sắp cháy hàng", nếu Nguồn dữ liệu hoặc Deal nhập tay có các dữ liệu này (FR-12).
    - Mỗi thẻ hiện ba con số: Giá deal kèm mức giảm của Nhà bán so với giá gốc (ví dụ -40%), Hoàn tiền dự kiến, và Giá sau hoàn.
    - Thẻ Deal của TikTok Shop có thể không có đồng hồ và thanh đã bán, vì chưa Nguồn dữ liệu nào cung cấp dữ liệu flash sale của TikTok Shop.''')

# ---------- UJ-3 (B6, A62, A31) ----------
R('''    - Tuấn gõ tên mẫu máy. Bảng kết quả từ bốn sàn được sắp theo Giá sau hoàn, mỗi dòng có cả Giá bán và Giá sau hoàn.
    - Dòng đầu bảng có nhãn "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32".
    - Tuấn mở biểu đồ Lịch sử giá 90 ngày, thấy giá hiện tại cao hơn đáy cũ 400.000đ.''',
  '''    - Tuấn gõ tên mẫu máy. Bảng kết quả từ ba Sàn TMĐT đang mở (Shopee, TikTok Shop, Lazada) được sắp theo Giá sau hoàn, mỗi dòng có cả Giá bán và Giá sau hoàn.
    - Trong Nhóm sản phẩm tương đương "Galaxy A56 8/256", dòng có Giá sau hoàn thấp nhất mang nhãn "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32" (FR-18).
    - Sản phẩm đã được hệ thống theo dõi đủ lâu, nên Tuấn mở được biểu đồ Lịch sử giá 90 ngày và thấy giá hiện tại cao hơn đáy cũ 400.000đ (FR-42).''')

# ---------- UJ-4 (A32, B8) ----------
R('  - **Cao trào:** khi đơn của bạn bè chuyển sang Đã duyệt, Sổ hoàn tiền của Hoa có thêm các dòng "Thưởng giới thiệu", ghi rõ đơn nguồn và phiên bản chính sách áp dụng.',
  '  - **Cao trào:** khi đơn của bạn bè được ghi nhận, Sổ hoàn tiền của Hoa có thêm các dòng "Thưởng giới thiệu" ở trạng thái chờ duyệt, ghi rõ đơn nguồn và phiên bản Chính sách giới thiệu áp dụng theo Thời điểm đặt đơn. Các dòng này khả dụng cùng lúc với Bút toán Hoàn tiền đơn của bạn bè (FR-39).')

# ---------- UJ-6 (B1, B2, A3) ----------
R('''    - Phong (Chủ hệ thống) xem lô yêu cầu đã xác minh và phê duyệt.
    - Hà chuyển khoản từ tài khoản ngân hàng của Chủ hệ thống, nhập mã giao dịch và đánh dấu "Đã chuyển".
  - **Kết thúc:** Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi "Đã chi 215.000đ".
  - **Ngoại lệ:** ngân hàng báo sai số tài khoản. Hà chuyển yêu cầu sang "Chuyển thất bại", số tiền quay về Số dư khả dụng, và Lan được yêu cầu cập nhật Tài khoản nhận tiền.''',
  '''    - Phong (Chủ hệ thống) xem Lô chi trả đã xác minh và phê duyệt.
    - Hà nhập thông tin người nhận vào app ngân hàng của Chủ hệ thống. Ngân hàng trả về tên chủ tài khoản "NGUYEN THI LAN". Hà nhập tên này vào CMS, hệ thống báo khớp với tên chủ tài khoản Lan đã khai (FR-29).
    - Hà chuyển khoản, nhập mã giao dịch và đánh dấu "Đã chuyển".
    - Hà và Phong có thể là cùng một người giữ hai Tài khoản quản trị riêng (§4.2).
  - **Kết thúc:**
    - Lan nhận thông báo kèm mã giao dịch. Sổ hoàn tiền ghi "Đã chi 215.000đ".
    - Khi Hà nhập sao kê của kỳ, giao dịch khớp và yêu cầu chuyển sang *Hoàn tất* (FR-90).
  - **Ngoại lệ 1:** ngân hàng trả về tên "NGUYEN VAN NAM", không khớp tên Lan đã khai. Hà không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do "Tên chủ tài khoản không khớp", số tiền quay về Số dư khả dụng, và Lan nhận email cùng thông báo yêu cầu sửa Tài khoản nhận tiền.
  - **Ngoại lệ 2:** ngân hàng báo lỗi khi chuyển. Hà đính kèm ảnh lỗi và chuyển yêu cầu sang *Chuyển thất bại*. Phong xác nhận. Số tiền quay về Số dư khả dụng, và Lan được yêu cầu kiểm tra Tài khoản nhận tiền.''')

# ---------- UJ-7 (A62, A55) ----------
R('    - Quân tạo một phiên bản Chính sách hoàn tiền mới: Tỉ lệ chia 80% cho ngành Thời trang trên Shopee, Kỳ hiệu lực từ 00:00 12/12 đến 23:59 12/12.',
  '    - Quân tạo một phiên bản Chính sách hoàn tiền mới thuộc lớp theo kỳ: Tỉ lệ chia 80% cho Ngành hàng Thời trang trên Shopee, Kỳ hiệu lực từ 00:00 12/12 đến trước 00:00 13/12.')

# ---------- UJ-8 (A22, A48, A62) ----------
R('''  - **Bối cảnh:** Bảo đã là Thành viên, chuẩn bị đi Đà Lạt 2 đêm cuối tuần.
  - **Diễn biến:**''',
  '''  - **Bối cảnh:** Bảo đã là Thành viên, chuẩn bị đi Đà Lạt 2 đêm cuối tuần.
  - **Phụ thuộc:** hành trình này cần Lĩnh vực Du lịch và Giáo dục đã mở qua FR-88, §13 Q18 và Q20 đã có lời giải, và ràng buộc xếp hạng của từng Chương trình du lịch đã được khai (FR-85). Lúc ra mắt, khung chỉ cần được chứng minh bằng dữ liệu thử, không chạy dữ liệu thật (§9.1).
  - **Diễn biến:**''')
R('    - Bảng so sánh hiện cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.',
  '    - Bảng so sánh hiện cùng một khách sạn trên hai Nhà bán du lịch, có Giá sau hoàn, ghi "Hoàn tiền được duyệt sau ngày trả phòng" `[ASSUMPTION]`.\n    - Khi Bảo bấm mua từ bảng so sánh, cảnh báo của Chương trình hiện ngay trước khi đi tới Nhà bán, ví dụ "đặt và thanh toán bằng tên của chính bạn" (FR-8).')
R('  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán bị hủy kèm lý do.',
  '  - **Ngoại lệ:** Bảo hủy phòng. Đơn ghi nhận chuyển sang Đã hủy, Bút toán được đảo kèm lý do (FR-24).')

# ---------- §3 Thuật ngữ ----------
R('- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc và quyết định Chặn / Cho phép kèm kiểm tra / Cho phép.',
  '- **Hồ sơ pháp lý** — phần của Hồ sơ Lĩnh vực ghi mức rủi ro pháp lý, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc, nhãn hoặc thông tin bắt buộc trên quảng cáo, và quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép* (FR-64, FR-84). Hồ sơ pháp lý khai ở cấp Lĩnh vực và ghi đè được ở cấp Ngành hàng.')
R('Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85).',
  'Mỗi Chương trình có điều khoản, Quyền hoàn tiền, quy tắc hoa hồng, cookie, thời gian duyệt và Năng lực riêng, và trỏ tới đúng một Bộ kết nối (FR-85). Mọi cấu hình gắn với kênh affiliate (quy tắc hoa hồng, Trần hoa hồng, ánh xạ trạng thái, Tỉ giá quy đổi, thời hạn thu hồi) nằm ở Chương trình.\n- **kênh affiliate** — Mạng affiliate, hoặc chương trình affiliate trực tiếp của một Nhà bán, nơi Chủ hệ thống có tài khoản publisher và nhận Hoa hồng. kênh affiliate không mang cấu hình riêng; mọi cấu hình nằm ở Chương trình.')
R('- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều shop bán trên đó. Lúc ra mắt có bốn Sàn TMĐT: Shopee, TikTok Shop, Lazada, Tiki.',
  '- **Sàn TMĐT** — Nhà bán thuộc Lĩnh vực TMĐT, có nhiều Shop bán trên đó. Dữ liệu khởi tạo lúc ra mắt có ba Sàn TMĐT: Shopee, TikTok Shop, Lazada. Tiki là Nhà bán ứng viên: chỉ được cấu hình khi có Chương trình (§13 Q5).\n- **Shop** — người bán trên một Sàn TMĐT. Mỗi Shop có mã của Nhà bán, thuộc đúng một Nhà bán, có trạng thái gỡ (FR-65) và giấy tờ nếu đã thu (FR-80).')
R('- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, postback…',
  '- **Năng lực Nhà bán** — tập các tính năng mà các Chương trình đang bật của một Nhà bán hỗ trợ: hoàn tiền, thông tin Sản phẩm, giá thời gian thực, tìm kiếm, so sánh giá, Deal, Lịch sử giá, Voucher, mở app, deeplink tới trang cụ thể, postback…')
R('dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki`).',
  'dạng đầy đủ hoặc rút gọn (ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`).')
R('- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền để quy một đơn hàng về đúng Thành viên hoặc Bài đăng. Sub_id không chứa dữ liệu cá nhân.',
  '- **Sub_id** — mã ẩn danh gắn vào Link hoàn tiền để quy một đơn hàng về đúng Thành viên hoặc Bài đăng. Sub_id không chứa dữ liệu cá nhân. Có ba loại Sub_id: Thành viên, Bài đăng, và khách (link của Khách, FR-8).')
R('- **Lượt chuyển đổi** — một lần hệ thống sinh Link hoàn tiền. Mỗi Lượt chuyển đổi lưu: ai, Sản phẩm nào, lúc nào, kênh nào.',
  '- **Lượt chuyển đổi** — một lần hệ thống sinh Link hoàn tiền. Mỗi Lượt chuyển đổi lưu: ai, Sản phẩm nào, Chương trình nào, lúc nào, kênh truy cập nào, và Bài đăng nguồn nếu người dùng đến từ một Bài đăng (FR-8). Lượt chuyển đổi không phải đơn hàng; đơn hàng là Đơn ghi nhận.')
R('- **Nguồn dữ liệu** — một kênh cấu hình được để lấy thông tin Sản phẩm, giá, Deal hoặc Voucher cho một Nhà bán. Mỗi Nguồn dữ liệu có trạng thái sức khỏe riêng.',
  '- **Nguồn dữ liệu** — một kênh cấu hình được để lấy thông tin Sản phẩm, giá, Deal hoặc Voucher cho một Nhà bán. Mỗi Nguồn dữ liệu có trạng thái sức khỏe, loại (API chính thức / feed / không chính thức) và trạng thái điều khoản kèm bằng chứng (NFR-12).')

R('- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.',
  '- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.\n- **Hoa hồng thực tế** — số Hoa hồng mà kênh affiliate báo cho một Đơn ghi nhận, theo tiền tệ gốc và quy đổi VND (FR-21). Bút toán Hoàn tiền đơn tính từ con số này (FR-24).\n- **Hoa hồng ước tính** — số Hoa hồng hệ thống ước tính cho một Sản phẩm trước khi có đơn, từ quy tắc hoa hồng của Chương trình (FR-7, FR-87).')
R('- **Trần hoa hồng** — mức Hoa hồng tối đa mỗi đơn mà Nhà bán áp dụng.\n- **Giá trị thuần** — giá trị đơn mà Nhà bán dùng để tính Hoa hồng: sau voucher, không gồm phí ship.',
  '- **Trần hoa hồng** — mức Hoa hồng tối đa mà Chương trình áp dụng, theo cấp dòng đơn hoặc cấp đơn do Chương trình khai (FR-85).\n- **Giá trị thuần** — cơ sở tính Hoa hồng do Chương trình khai báo (mẫu M1, FR-87). Ví dụ: với Sàn TMĐT là giá trị sau voucher, không gồm phí ship; với khách sạn là giá phòng trước thuế và phí.')
R('- **Hoàn tiền dự kiến** — số tiền hệ thống ước tính Thành viên sẽ nhận nếu mua qua Link hoàn tiền. Đây là ước tính, chưa phải cam kết.\n- **Giá sau hoàn** — giá bán hiện tại trừ Hoàn tiền dự kiến.',
  '- **Hoàn tiền dự kiến** — số tiền hệ thống ước tính Thành viên sẽ nhận nếu mua qua Link hoàn tiền. Đây là ước tính, chưa phải cam kết. Số tiền thật được tính theo Chính sách hoàn tiền tại Thời điểm đặt đơn (FR-24).\n- **Giá sau hoàn** — Giá bán (hoặc Giá deal khi Sản phẩm đang là Deal) trừ Hoàn tiền dự kiến. Đây là thuật ngữ nghiệp vụ. Nhãn hiển thị do UX chọn, nhưng không dùng từ tuyệt đối như "kịch sàn" hay "nhất" (§7).')
R('- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên hoặc Bài đăng qua Sub_id.\n- **Trạng thái đơn** — vòng đời của Đơn ghi nhận: *Chờ duyệt → Đã duyệt / Đã hủy*. Sau Đã duyệt, đơn có thể chuyển sang *Bị thu hồi*.',
  '- **Đơn ghi nhận** — một Hành động chuyển đổi (dòng đơn hàng, đặt chỗ, đăng ký…) mà Nhà bán hoặc Mạng affiliate báo về và hệ thống quy được cho một Thành viên hoặc Bài đăng qua Sub_id.\n- **Đơn chưa quy được** — dòng đơn kênh affiliate báo về mà hệ thống không quy được cho Thành viên hay Bài đăng nào, hoặc có Hành động chuyển đổi ngoài tập Chương trình trả (FR-21, FR-85). Đơn chưa quy được nằm trong danh sách để Kế toán xem.\n- **Thời điểm đặt đơn** — thời điểm phát sinh Hành động chuyển đổi do kênh affiliate báo về, quy về múi giờ Asia/Ho_Chi_Minh theo múi giờ khai cho Chương trình (FR-85). Kênh không báo thì dùng thời điểm của Lượt chuyển đổi gốc. Thời điểm đặt đơn là mốc chọn phiên bản Chính sách hoàn tiền, Chính sách giới thiệu, Thưởng khuyến mại và Quyền hoàn tiền áp cho đơn.\n- **Trạng thái đơn** — vòng đời của Đơn ghi nhận, gồm *Chờ duyệt*, *Bị gắn cờ*, *Đã duyệt*, *Đã hủy* và *Bị thu hồi*. Các chuyển trạng thái hợp lệ, kể cả chiều đi ngược, nằm ở FR-22.\n- **Thu hồi toàn phần** và **điều chỉnh một phần** — hai cách kênh affiliate thay đổi Hoa hồng thực tế sau khi đơn Đã duyệt: lấy lại toàn bộ (đơn sang *Bị thu hồi*), hoặc đổi số tiền (đơn vẫn *Đã duyệt*). Mỗi cách sinh Bút toán riêng (FR-26).\n- **Thời gian duyệt dự kiến** — khoảng thời gian thường gặp từ một mốc ngày của Mẫu vòng đời đơn tới khi kênh affiliate duyệt đơn, do Chương trình khai (FR-85).')
R('Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng.',
  'Ví dụ: TMĐT tính từ ngày đặt; khách sạn tính từ ngày trả phòng. Mẫu vòng đời đơn cũng chỉ định mốc ngày dùng để chọn Chính sách, mặc định là ngày đặt. Chương trình ghi đè được Mẫu vòng đời đơn của Lĩnh vực (FR-85).')

R('''- **Bút toán** — một dòng trong Sổ hoàn tiền. Có các loại: Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh, Chi trả. Mỗi Bút toán tham chiếu nguồn của nó (Đơn ghi nhận, Chính sách, Yêu cầu chi trả).
- **Số dư chờ duyệt** — tổng các Bút toán mà nguồn chưa đạt Điều kiện khả dụng.
- **Số dư khả dụng** — tổng các Bút toán đã đạt Điều kiện khả dụng, trừ đi các khoản đã chi hoặc đang chờ chi.
- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Mốc này cấu hình được cho từng kênh affiliate, ví dụ "Nhà bán đã duyệt" hoặc "Chủ hệ thống đã nhận tiền".''',
  '''- **Bút toán** — một dòng trong Sổ hoàn tiền. Bút toán không bao giờ bị sửa hay xóa (NFR-4). Mỗi Bút toán tham chiếu nguồn của nó (Đơn ghi nhận, Chính sách, Yêu cầu chi trả, Bút toán gốc).
  - **Loại Bút toán ghi có (số dương):** Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại, Điều chỉnh dương.
  - **Loại Bút toán ghi nợ (số âm):** Điều chỉnh âm, Khóa chi, Chi trả, Khấu trừ thuế, Phí chuyển khoản. *Xóa nợ* là Bút toán dương bù một số dư âm (FR-26).
  - **Khóa chi** — Bút toán âm sinh khi Thành viên tạo Yêu cầu chi trả, để số tiền yêu cầu ra khỏi Số dư khả dụng (FR-28). Kiến trúc được chọn cách biểu diễn tương đương.
  - **Bút toán đảo** — Bút toán cùng số tiền, ngược dấu, tham chiếu một Bút toán gốc. Hủy, tính lại, thu hồi, mở khóa chi đều dùng Bút toán đảo (FR-24).
  - **Trạng thái của Bút toán ghi có:** *chờ duyệt* hoặc *khả dụng*. Bút toán ghi nợ luôn ở trạng thái khả dụng.
- **Số dư chờ duyệt** — tổng các Bút toán ở trạng thái chờ duyệt.
- **Số dư khả dụng** — tổng có dấu của mọi Bút toán ở trạng thái khả dụng, gồm cả các Bút toán ghi nợ. Số dư khả dụng có thể âm sau thu hồi (FR-26).
- **Phải thu Thành viên** — phần âm của Số dư khả dụng, tức số tiền Thành viên đang nợ Chủ hệ thống sau thu hồi.
- **Đã chi** — tổng giá trị tuyệt đối của các Bút toán Chi trả, Khấu trừ thuế và Phí chuyển khoản của một Thành viên, đã trừ các Bút toán đảo của chúng. Đã chi bằng tổng số tiền các Yêu cầu chi trả đã chuyển.
- **Điều kiện khả dụng** — mốc làm một Bút toán chuyển từ chờ duyệt sang khả dụng. Chỉ có một mốc: Chủ hệ thống đã nhận tiền cho Kỳ đối soát chứa Đơn ghi nhận nguồn (FR-25). Bút toán không có Đơn ghi nhận nguồn (ví dụ Điều chỉnh) khả dụng khi được duyệt.
- **Kỳ đối soát** — một đợt kênh affiliate thanh toán cho một Chương trình: danh sách Đơn ghi nhận, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết và chênh lệch còn lại (FR-23).
- **Tỉ giá quy đổi** — tỉ giá dùng để quy Hoa hồng bằng ngoại tệ sang VND. Tỉ giá có phiên bản, có nguồn cấu hình theo Chương trình, và do Kế toán quản lý (FR-24).
- **Sổ cái Chủ hệ thống** — sổ kép của Chủ hệ thống, đối ứng với mọi Bút toán của Thành viên, có các tài khoản Phải thu kênh, Phải trả Thành viên, Phải thu Thành viên, Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng và Tổn thất (NFR-4).''')
R('- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh, gom lại để phê duyệt và chuyển khoản cùng lúc.',
  '- **Lô chi trả** — nhóm các Yêu cầu chi trả đã xác minh, gom lại để phê duyệt và chuyển khoản cùng lúc.\n- **Hoàn tất** — trạng thái cuối của một Yêu cầu chi trả, khi giao dịch đã khớp sao kê ngân hàng (FR-90).\n- **Bị hoàn trả** — trạng thái của một Yêu cầu chi trả đã chuyển mà ngân hàng trả tiền về sau đó (FR-29).\n- **Sự cố chi trả** — bản ghi một lỗi chuyển khoản do vận hành (sai người nhận, sai số tiền), có người chịu trách nhiệm và số tổn thất (FR-29).')

R('- **Kỳ hiệu lực** — khoảng thời gian `[bắt đầu, kết thúc)` mà một phiên bản Chính sách được áp dụng.',
  '- **Kỳ hiệu lực** — khoảng thời gian `[bắt đầu, kết thúc)` mà một phiên bản Chính sách được áp dụng.\n- **Lớp nền** và **lớp theo kỳ** — hai lớp của một Chính sách. Phiên bản thuộc lớp nền không có thời điểm kết thúc, và có hiệu lực cho tới khi có phiên bản nền mới. Phiên bản thuộc lớp theo kỳ có Kỳ hiệu lực đóng. Lớp theo kỳ chỉ đè lên các quy tắc có cùng bộ chọn, và luôn thắng lớp nền khi có quy tắc khớp. Khi lớp theo kỳ hết hạn, hệ thống dùng lớp nền đang hiệu lực tại thời điểm đó (FR-31, FR-34).')
R('- **Quan hệ giới thiệu** — liên kết một cấp giữa Người giới thiệu và Người được giới thiệu. Quan hệ có thời hạn theo Chính sách giới thiệu.\n- **Thưởng giới thiệu** — Bút toán ghi cho Người giới thiệu theo Chính sách giới thiệu.',
  '- **Quan hệ giới thiệu** — liên kết một cấp giữa Người giới thiệu và Người được giới thiệu. Quan hệ có thời hạn theo Chính sách giới thiệu.\n- **Mã giới thiệu** và **link giới thiệu** — mã riêng của mỗi Thành viên, và link đăng ký chứa mã đó (FR-38). Link giới thiệu không phải Link hoàn tiền.\n- **Thưởng giới thiệu** — Bút toán ghi cho Người giới thiệu theo Chính sách giới thiệu.\n- **Thưởng khuyến mại** — Bút toán ghi cho Thành viên theo một quy tắc khuyến mại của FR-32, ngoài phần Tỉ lệ chia.')

R('- **Deal chồng Deal** — cách hiển thị Deal với Giá sau hoàn = Giá flash sale − Hoàn tiền dự kiến.',
  '- **Deal chồng Deal** — cách hiển thị Deal với Giá sau hoàn = Giá deal − Hoàn tiền dự kiến.\n- **Giá bán** — giá hiện tại Nhà bán hiển thị cho một Sản phẩm.\n- **Giá gốc** — giá trước giảm mà Nhà bán hiển thị cạnh Giá bán hoặc Giá deal.\n- **Giá deal** — Giá bán của Sản phẩm trong lúc là Deal (flash sale, deal sốc…). % giảm của một Deal là mức giảm của Giá deal so với giá gốc, không gộp tiền hoàn (FR-12).\n- **Sản phẩm nổi bật** — Sản phẩm do Admin vận hành chọn để giới thiệu ở trang chủ, kèm khung giờ hiển thị (FR-93).')

R('- **Nhãn bắt buộc** — nhãn hệ thống tự gắn vào Bài đăng, không xóa được: nhãn quảng cáo và tiếp thị liên kết, và nhãn AI khi có AI tham gia viết.',
  '- **Nhãn bắt buộc** — nhãn hệ thống tự gắn vào Bài đăng, không xóa được: nhãn quảng cáo và tiếp thị liên kết, và nhãn AI khi có AI tham gia viết (FR-52).\n- **Trang link Instagram** — trang trên web gom link của các Bài đăng Instagram đang chạy, đặt ở bio của Kênh MXH Instagram. Mỗi mục mang mã Bài đăng và Sub_id riêng (FR-53).\n- **kênh thông báo** — Zalo, Telegram, Web Push, email hoặc SMS mà Thành viên dùng để nhận thông báo (FR-57).\n- **kênh truy cập** — web hoặc PWA mà người dùng dùng để vào nền tảng.')
R('- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền hoặc chi trả có vấn đề.',
  '- **Khiếu nại** — yêu cầu của Thành viên về đơn không được ghi nhận, ghi sai số tiền, đơn bị hủy sai, bị gắn cờ sai hoặc chi trả có vấn đề (FR-66).\n- **Cờ gian lận** — đánh dấu trên một Thành viên hoặc một Đơn ghi nhận, do kênh affiliate, quy tắc của hệ thống (FR-70, FR-71) hoặc Kiểm soát rủi ro gắn. Cờ chặn chi hay chỉ chấm điểm rủi ro tùy mức (FR-70).')
R('- **Tài khoản quản trị** — tài khoản đăng nhập CMS. Tài khoản quản trị tách riêng khỏi tài khoản Thành viên.',
  '- **Tài khoản quản trị** — tài khoản đăng nhập CMS. Tài khoản quản trị tách riêng khỏi tài khoản Thành viên. Tách quyền tính theo Tài khoản quản trị: một người được giữ nhiều Tài khoản quản trị, mỗi tài khoản đăng nhập riêng và có xác thực hai lớp riêng (§4.2).\n- **Chủ hệ thống** — cá nhân hoặc tổ chức sở hữu các tài khoản affiliate và tài khoản ngân hàng chi trả, và là chủ thể pháp lý vận hành nền tảng. Trong CMS, *Owner* là tên ngắn của Vai trò Chủ hệ thống (§4.2).\n- **Quyền tài chính** — các Quyền xác minh, phê duyệt và ghi nhận chi trả, duyệt Bút toán Điều chỉnh, duyệt thay đổi cấu hình tài chính, và xem Tài khoản nhận tiền đầy đủ (FR-59).\n- **Thay đổi cấu hình tài chính** — thay đổi một cấu hình quyết định tiền, liệt kê ở §4.2. Mỗi thay đổi cần Owner duyệt và không áp ngược cho Bút toán đã khả dụng.\n- **Thành viên liên quan** — tài khoản Thành viên mà một Tài khoản quản trị khai là của mình hoặc người nhà, hoặc hệ thống phát hiện có liên kết với người giữ Tài khoản quản trị đó (FR-59, FR-70).\n- **Công tắc tính năng** — cấu hình bật hoặc tắt một tính năng trên toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán (FR-91).\n- **Điều kiện ra mắt** — điều kiện phải đạt trước khi một phần của hệ thống được bật cho người dùng. Điều kiện chưa đạt thì riêng phần đó ra mắt ở trạng thái tắt (§9.3).')

# ---------- §4.1 ----------
R('Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền `[ASSUMPTION: link Khách bấm mang mã của Chủ hệ thống, không có Sub_id Thành viên, nên Khách không được hoàn tiền]` |',
  'Nhận Link hoàn tiền có Sub_id cá nhân, đặt Cảnh báo giá, có Sổ hoàn tiền `[ASSUMPTION: link Khách bấm mang Sub_id loại khách, không gắn với Thành viên nào, nên Khách không được hoàn tiền (FR-8)]` |')
R('| **Thành viên** | Người đã đăng ký và xác thực, đã khai Tài khoản nhận tiền |',
  '| **Thành viên** | Người đã đăng ký và xác thực. Tài khoản nhận tiền được khai lúc đăng ký hoặc trước Yêu cầu chi trả đầu tiên, theo cấu hình (FR-2) |')

# ---------- §4.2 ----------
R('Super Admin có thể tạo Vai trò tùy chỉnh từ danh mục Quyền (FR-61). Dưới đây là các Vai trò mặc định.',
  'Super Admin có thể tạo Vai trò tùy chỉnh từ danh mục Quyền, trừ Vai trò chứa Quyền tài chính (FR-61). Dưới đây là các Vai trò mặc định.')
R('| Luôn có ít nhất một Tài khoản quản trị giữ Vai trò này. Không thể tự xóa Vai trò này của chính mình |',
  '| Luôn có ít nhất một Tài khoản quản trị giữ Vai trò này. Không thể tự xóa Vai trò này của chính mình. Chỉ Owner hiện tại gán hoặc gỡ được Vai trò này (FR-59) |')
R('| **Super Admin** | Cấu hình hệ thống, quản lý Tài khoản quản trị và Vai trò, quản lý tích hợp và khóa API, Kênh MXH |',
  '| **Super Admin** | Cấu hình hệ thống, quản lý Tài khoản quản trị và Vai trò (trừ Vai trò Owner và Vai trò có Quyền tài chính, FR-59), quản lý tích hợp và khóa API, Kênh MXH |')
R('| Không phê duyệt Lô chi trả do chính mình xác minh |',
  '| Tài khoản đã xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó (nguyên tắc tách quyền bên dưới) |')
R('| **Kiểm soát rủi ro** `[ASSUMPTION: vai trò mới]` | Xem cảnh báo gian lận, gắn hoặc gỡ cờ, đề xuất khóa Thành viên, cấu hình quy tắc phát hiện | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ |',
  '| **Kiểm soát rủi ro** `[ASSUMPTION: vai trò mới]` | Xem cảnh báo gian lận, gắn hoặc gỡ cờ, tạm khóa Thành viên, đề xuất khóa vĩnh viễn (cần Owner duyệt, FR-72), cấu hình quy tắc phát hiện | Có thể giao cho cùng người giữ Vai trò Kế toán khi đội còn nhỏ. Khi đó tài khoản đã gỡ cờ một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72) |')

old_matrix_start = '| Quyền | Owner | Super Admin | Admin VH | Biên tập | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC |\n'
i0 = d.t.index(old_matrix_start)
i1 = d.t.index('| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |\n') + len('| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |\n')
new_matrix = '''| Quyền | Owner | Super Admin | Admin VH | Biên tập | Kế toán | QL chính sách | CSKH | KS rủi ro | Xem BC |
|---|---|---|---|---|---|---|---|---|---|
| Quản lý Tài khoản quản trị & Vai trò (FR-59) | ✔ | ◐ trừ Vai trò Owner và Vai trò có Quyền tài chính | | | | | | | |
| Gán, gỡ Vai trò Owner; tạo, sửa Vai trò có Quyền tài chính (FR-59, FR-61) | ✔ | | | | | | | | |
| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng (FR-80, FR-84, FR-85; trừ các trường là thay đổi cấu hình tài chính) | ✔ | ✔ | ✔ | | | | | | |
| Chạy checklist mở và kiểm thử attribution; chỉ định Thành viên thấy bản Thử nghiệm nội bộ (FR-9, FR-88) | ✔ | | ✔ | | | | | | |
| Duyệt chuyển sang Đang mở, kể cả Tạm dừng → Đang mở (FR-88) | ✔ | | | | | | | | |
| Quản lý tích hợp, khóa API, Nguồn dữ liệu (FR-68) | | ✔ | | | | | | | |
| Bật Nguồn dữ liệu không chính thức (NFR-12) | ✔ | | | | | | | | |
| Đề xuất thay đổi cấu hình tài chính (§4.2) | | | ◐ ánh xạ trạng thái, Quyền hoàn tiền | | ◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế, ngưỡng chi trả và Điều chỉnh, thời hạn thu hồi | ◐ quy tắc hoa hồng | | | |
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
| Phê duyệt Chính sách; Dừng khẩn cấp, Hủy lịch (FR-34); đánh dấu trợ giá (FR-36) | ✔ | | | | | | | | |
| Xem Đơn ghi nhận & đối soát | ✔ | | | | ✔ | | ◐ theo Thành viên | ✔ | |
| Chạy lại đồng bộ đơn (FR-20) | | ✔ | | | ✔ | | | | |
| Tải lên hoặc duyệt file đối soát (FR-86) | ◐ duyệt | | | | ◐ tải lên; duyệt file do tài khoản khác tải | | | | |
| Ghi nhận tiền kênh đã trả cho Kỳ đối soát (FR-23) | ◐ xác nhận | | | | ◐ nhập | | | | |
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
'''
# keep the original separator row check
assert d.t[i0:i1].count('\n') > 20
d.t = d.t[:i0] + new_matrix + d.t[i1:]
d.n += 1

R('''**Nguyên tắc tách quyền (áp dụng cho cả Vai trò tùy chỉnh):**
- Người xác minh một Yêu cầu chi trả không được phê duyệt Lô chi trả chứa yêu cầu đó.
- Người soạn một Bài đăng không được duyệt chính Bài đăng đó.
- Người đề xuất một Bút toán Điều chỉnh không được duyệt chính đề xuất đó.
- Người soạn một phiên bản Chính sách không được phê duyệt chính phiên bản đó, trừ khi người đó là Owner duy nhất và hệ thống đang bật "chế độ đội nhỏ". Mỗi lần tự duyệt trong chế độ này được ghi rõ vào Nhật ký kiểm toán `[ASSUMPTION]`.''',
  '''**Nguyên tắc tách quyền (áp dụng cho cả Vai trò tùy chỉnh):**
- Tách quyền tính theo **Tài khoản quản trị**, không theo người. Một người được giữ nhiều Tài khoản quản trị, ví dụ một tài khoản Kế toán và một tài khoản Chủ hệ thống. Mỗi tài khoản đăng nhập riêng và có xác thực hai lớp riêng (FR-59).
- Một Tài khoản quản trị không thực hiện hai bước liên tiếp của cùng một Yêu cầu chi trả. Các bước theo thứ tự: xác minh → phê duyệt → ghi Đã chuyển → xác nhận Chuyển thất bại hoặc Bị hoàn trả (FR-29). Vì vậy tài khoản xác minh một yêu cầu không phê duyệt Lô chi trả chứa yêu cầu đó.
- Một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống tự hoàn tất được một Yêu cầu chi trả. Khi đó tách quyền chỉ là tự kiểm, không phải kiểm soát của người thứ hai. Lớp bảo vệ thật là đối chiếu sao kê ngân hàng (FR-90).
- Người soạn một Bài đăng không được duyệt chính Bài đăng đó. Người soạn là mọi Tài khoản quản trị đã sửa nội dung kể từ lần duyệt trước (FR-54).
- Người đề xuất một Bút toán Điều chỉnh không được duyệt chính đề xuất đó.
- Người soạn một phiên bản Chính sách không được phê duyệt chính phiên bản đó, trừ khi người đó là Owner duy nhất và hệ thống đang bật "chế độ đội nhỏ". Mỗi lần tự duyệt trong chế độ này được ghi rõ vào Nhật ký kiểm toán `[ASSUMPTION]`.
  - Chỉ Owner bật hoặc tắt được chế độ đội nhỏ. Mỗi lần bật hoặc tắt được ghi Nhật ký kiểm toán.
  - Chế độ đội nhỏ chỉ áp dụng cho Chính sách. Chế độ này không áp dụng cho chi trả, Bút toán Điều chỉnh hay thay đổi cấu hình tài chính.
- **Thay đổi cấu hình tài chính** gồm: bảng ánh xạ trạng thái (FR-22), quy tắc hoa hồng và tỉ lệ nhập tay (FR-69, FR-87), Trần hoa hồng, Tỉ giá quy đổi, quy tắc thuế (FR-89), Quyền hoàn tiền (FR-85), ngưỡng chi trả (FR-28), ngưỡng tự duyệt Điều chỉnh, thời hạn thu hồi tối đa (FR-85).
  - Mỗi thay đổi do một Tài khoản quản trị đề xuất và một tài khoản Owner khác duyệt.
  - Thay đổi có hiệu lực từ lúc duyệt và không áp ngược cho Bút toán đã khả dụng.
- Không Tài khoản quản trị nào thực hiện thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình (FR-59).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (FR-72).
- Ngưỡng tự duyệt Điều chỉnh của Kế toán là 200.000đ mỗi Bút toán và 500.000đ cộng dồn cho một Thành viên trong 30 ngày, tính riêng cho Điều chỉnh dương và Điều chỉnh âm `[ASSUMPTION]`. Vượt ngưỡng thì cần Owner duyệt.

**Cấu hình đội tối thiểu lúc ra mắt:** một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống) vận hành được toàn bộ luồng chi trả. Các Vai trò khác được giao thêm khi đội lớn lên `[ASSUMPTION]`.''')

# ---------- §4.3 ----------
R('''### 4.3 Hệ thống bên ngoài

| Hệ thống |''', '''### 4.3 Hệ thống bên ngoài

Danh mục API bên ngoài theo từng luồng nghiệp vụ nằm ở addendum §J.

| Hệ thống |''')
R('Cấp theo tài khoản, có thể bị đóng băng hoặc blacklist; không có webhook',
  'Cấp theo tài khoản, có thể không được cấp, bị đóng băng hoặc blacklist (R-21); không có webhook')
R('sinh link sub1–sub4; API giao dịch (chờ/duyệt/hủy); postback; thông tin chiến dịch và coupon |',
  'sinh link sub1–sub4; API giao dịch (chờ/duyệt/hủy); postback (chưa xác nhận cho VN, nên đồng bộ định kỳ là đường chính); thông tin chiến dịch và coupon |')
R('| **Kênh dữ liệu Tiki** | Nguồn dữ liệu | Sản phẩm, giá, Deal | Chưa xác nhận kênh affiliate cho Tiki; chỉ có API không chính thức (§13 Q5) [3] |',
  '| **Tiki** (Nhà bán ứng viên) | Chưa cấu hình | Không có trao đổi nào lúc ra mắt. Tiki chỉ được cấu hình khi có Chương trình | Chưa xác nhận kênh affiliate cho Tiki; chỉ có API không chính thức [3]. Không có trong dữ liệu khởi tạo (§9.1, §13 Q5) |')
R('| **Ngân hàng của Chủ hệ thống** | Thanh toán (thao tác tay) | Kế toán chuyển khoản ngoài hệ thống. Nền tảng cung cấp thông tin chuyển khoản, file lô và mã QR; nhận lại mã giao dịch do Kế toán nhập |',
  '| **Ngân hàng của Chủ hệ thống** | Thanh toán (thao tác tay) | Kế toán chuyển khoản ngoài hệ thống. Nền tảng cung cấp thông tin chuyển khoản, file lô và mã QR; nhận lại tên chủ tài khoản ngân hàng trả về và mã giao dịch do Kế toán nhập (FR-29); nhận sao kê tài khoản chi để đối chiếu (FR-90) |')
R('| **Nhà cung cấp SMS/OTP** | Định danh | Gửi OTP xác thực số điện thoại và xác nhận đổi Tài khoản nhận tiền |',
  '| **Nhà cung cấp SMS/OTP** | Định danh | Gửi OTP xác thực số điện thoại, xác nhận đổi Tài khoản nhận tiền, và thông báo bảo mật (FR-57) |')
R('Chỉ đăng lên Fan Page, không dùng trang cá nhân; cấm đăng tự động tần suất cao [16][59][60] |',
  'Chỉ đăng lên Fan Page, không dùng trang cá nhân; cấm đăng tự động tần suất cao [16][59][60][68] |')
R('| Khoảng 50 bài/24h; link trong caption không bấm được [61][62] |',
  '| Khoảng 50 bài/24h; link trong caption không bấm được; API không đặt được link vào bio hay Story [61][62] |')
R('| **Nhà cung cấp LLM** | Dịch vụ AI | AI làm mượt, AI kiểm tra rủi ro, gợi ý bản nháp | Không gửi dữ liệu cá nhân Thành viên sang nhà cung cấp LLM |',
  '| **Nhà cung cấp LLM** | Dịch vụ AI | AI làm mượt, AI kiểm tra rủi ro, gợi ý bản nháp | Không gửi dữ liệu cá nhân Thành viên sang nhà cung cấp LLM |\n| **MMP** (đo cài app và sự kiện trong app) | Đo lường | Chưa tích hợp ở bản đầu | Mẫu M9 chỉ dùng được khi kênh affiliate tự báo sự kiện (FR-87) `[ASSUMPTION]` |')

# ---------- §5 index (A71) ----------
R('''## 5. Tính năng

### 5.1 Tài khoản Thành viên & Tài khoản nhận tiền''',
  '''## 5. Tính năng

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

### 5.1 Tài khoản Thành viên & Tài khoản nhận tiền''')

d.save()
