from h import Doc, PRD

d = Doc(PRD)
R = d.r


def block(start, end_marker, new):
    """Replace from start (inclusive) up to end_marker (exclusive)."""
    i0 = d.t.index(start)
    assert d.t.count(start) == 1, start
    i1 = d.t.index(end_marker, i0)
    d.t = d.t[:i0] + new + d.t[i1:]
    d.n += 1


# ---------- §5.1 ----------
R('- Ngay khi tạo tài khoản, Thành viên phải khai Tài khoản nhận tiền: ngân hàng, số tài khoản, tên chủ tài khoản. Chủ hệ thống sẽ chuyển khoản tới đúng tài khoản này.',
  '- Thành viên khai Tài khoản nhận tiền: ngân hàng, số tài khoản, tên chủ tài khoản. Mặc định phải khai ngay khi tạo tài khoản; cấu hình đổi được sang "trước Yêu cầu chi trả đầu tiên" (FR-2).\n- Chủ hệ thống chỉ chuyển khoản khi tên chủ tài khoản mà ngân hàng trả về khớp với tên Thành viên đã khai (FR-29).')

R('- Đăng nhập Google không có số điện thoại thì phải bổ sung và xác thực số điện thoại trước khi khai Tài khoản nhận tiền `[ASSUMPTION]`.',
  '- Thành viên đăng nhập bằng email hoặc Google mà chưa có số điện thoại phải bổ sung và xác thực số điện thoại trước khi khai Tài khoản nhận tiền `[ASSUMPTION]`. Số điện thoại này nhận OTP và thông báo bảo mật qua SMS (FR-3, FR-57).')
R('- Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn [94].',
  '- Đồng ý xử lý dữ liệu được tách theo từng mục đích, không đánh dấu sẵn [94]. Các mục đích gồm tối thiểu: cung cấp dịch vụ hoàn tiền và chi trả, thông báo, tin khuyến mại, và chống gian lận (thu dấu vết thiết bị và mạng cho FR-70).\n- Khách xác nhận mình từ 18 tuổi trở lên khi đăng ký `[ASSUMPTION]`. Quy trình đồng ý của người giám hộ nằm ngoài phạm vi bản đầu (§9.2).')

block('#### FR-2: Khai Tài khoản nhận tiền khi đăng ký', '#### FR-3: Đổi Tài khoản nhận tiền', '''#### FR-2: Khai Tài khoản nhận tiền

Thành viên khai Tài khoản nhận tiền: chọn ngân hàng từ danh sách, nhập số tài khoản và tên chủ tài khoản. Thời điểm bắt buộc khai là một cấu hình có hai giá trị: "lúc đăng ký" (mặc định) và "trước Yêu cầu chi trả đầu tiên".

**Hệ quả (kiểm thử được):**
- Với cấu hình "lúc đăng ký", khai Tài khoản nhận tiền là bước cuối của đăng ký. Chưa khai đủ ba trường thì không hoàn tất được đăng ký.
- Với cấu hình "trước Yêu cầu chi trả đầu tiên", Thành viên chưa khai vẫn dùng được mọi tính năng khác. Khi bấm "Yêu cầu chi trả", hệ thống dẫn tới màn hình khai trước (FR-28).
- Đổi cấu hình không cần phát hành phiên bản mới, cần Owner thực hiện, và được ghi Nhật ký kiểm toán. Thành viên đã khai giữ nguyên dữ liệu.
- Màn hình khai làm nổi bật ba trường ngân hàng, số tài khoản và tên chủ tài khoản, kèm cảnh báo: "Khai sai thì bạn sẽ không nhận được tiền." Thành viên phải xác nhận đã kiểm tra trước khi lưu.
- Tên chủ tài khoản được chuẩn hóa: chữ in hoa, không dấu.
- Sau khi lưu, mọi màn hình hiển thị số tài khoản ở dạng che (ví dụ `•••• 6789`).
- Hệ thống không so tên chủ tài khoản với thông tin khác do Thành viên tự khai. Tên chủ tài khoản được kiểm với tên mà ngân hàng trả về lúc Kế toán chuyển khoản (FR-29). Đây là biện pháp bù cho việc chưa eKYC (§7).
- Thành viên tự chịu trách nhiệm về tính đúng của Tài khoản nhận tiền. Màn hình khai báo ghi rõ điều này.
- Tên ngân hàng trả về không khớp thì Yêu cầu chi trả bị từ chối và số tiền trả về Số dư khả dụng (FR-29). Chuyển khoản thất bại thì đi theo nhánh *Chuyển thất bại* của FR-29. Nếu chuyển khoản đã thành công tới đúng tài khoản Thành viên khai, với tên khớp, nền tảng không chi lại, kể cả khi Thành viên khai nhầm.

''')

R('''- Sau khi đổi, hệ thống không tạo được Yêu cầu chi trả tới tài khoản mới trong 48 giờ `[ASSUMPTION]`.
- Hệ thống gửi thông báo tới mọi kênh đã xác thực của Thành viên.''',
  '''- OTP gửi qua SMS tới số điện thoại đã xác thực (FR-1).
- Sau khi đổi, hệ thống không tạo được Yêu cầu chi trả tới tài khoản mới trong 48 giờ `[ASSUMPTION]`.
- Đổi Tài khoản nhận tiền khi đang có Yêu cầu chi trả chưa *Đã chuyển* thì yêu cầu đó chuyển sang *Bị từ chối* với lý do "Tài khoản nhận tiền đã thay đổi". Số tiền trả về Số dư khả dụng. File hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-30).
- Yêu cầu chi trả đầu tiên tới một Tài khoản nhận tiền mới mang nhãn "tài khoản mới" trong hàng đợi xác minh của Kế toán.
- Hệ thống gửi thông báo tới mọi kênh thông báo đã xác thực của Thành viên, gồm SMS.''')

R('''- Không xóa được tài khoản khi còn Số dư khả dụng, Số dư chờ duyệt hoặc Yêu cầu chi trả đang mở. Hệ thống phải giải thích lý do.
- Khi xóa, dữ liệu cá nhân được ẩn danh. Bút toán được giữ lại cho mục đích kế toán và thuế.''',
  '''- Tài khoản có Số dư khả dụng âm không xóa được. Trong lúc số dư âm, Mã giới thiệu của Thành viên đó không nhận thêm Người được giới thiệu mới. Hệ thống giải thích lý do.
- Tài khoản có Yêu cầu chi trả đang mở không xóa được cho tới khi yêu cầu đó kết thúc.
- Khi yêu cầu xóa mà còn Số dư khả dụng dương, Thành viên chọn một trong hai cách:
  - tạo một Yêu cầu chi trả cuối, không áp ngưỡng tối thiểu của FR-28;
  - xác nhận hai lần việc từ bỏ số dư. Hệ thống sinh Bút toán Điều chỉnh âm tương ứng.
- Số dư chờ duyệt không chặn xóa. Thành viên chọn nhận chi khi các Bút toán đó khả dụng, hoặc từ bỏ. Nếu chọn nhận chi, tài khoản ở trạng thái chờ xóa: chỉ giữ Tài khoản nhận tiền và kênh thông báo cho tới khi chi xong.
- Khi xóa, dữ liệu cá nhân được ẩn danh. Bút toán được giữ lại cho mục đích kế toán và thuế.
- Dữ liệu phục vụ thuế và kế toán (tên chủ tài khoản, số tiền, ngày chi, số khấu trừ) được giữ theo thời hạn luật định (§13 Q2), tách khỏi luồng ẩn danh.
- Số điện thoại và Tài khoản nhận tiền của tài khoản đã xóa mà còn nợ, hoặc của tài khoản đã bị khóa vĩnh viễn, được giữ ở dạng băm để chặn đăng ký lại (FR-72).''')

# ---------- §5.2 ----------
R('- Hệ thống tính Hoàn tiền dự kiến theo tỉ lệ Hoa hồng của Sản phẩm hoặc ngành, Trần hoa hồng của Nhà bán, và Tỉ lệ chia của Chính sách hoàn tiền đang có hiệu lực.',
  '- Hệ thống tính Hoàn tiền dự kiến theo quy tắc hoa hồng và Trần hoa hồng của Chương trình, và Tỉ lệ chia của Chính sách hoàn tiền đang có hiệu lực.')

R('''- Nhận diện đúng các dạng `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` và URL sản phẩm đầy đủ của từng Nhà bán.
- Link của Nhà bán đang bật nhưng không phải trang Sản phẩm thì dẫn tới Cửa hàng hoàn tiền của Nhà bán đó (FR-82).
- Link của Nhà bán chưa cấu hình, hoặc link hết hạn, thì hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link. Tên miền chưa cấu hình được ghi lại để Admin vận hành xem xét bổ sung Nhà bán.
- Hệ thống tự bỏ các tham số tracking của bên thứ ba có sẵn trong Link gốc.''',
  '''- Nhận diện đúng link rút gọn và URL sản phẩm đầy đủ của từng Nhà bán đang mở, ví dụ `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`.
- Link của Nhà bán đang bật nhưng không phải trang Sản phẩm thì dẫn tới Cửa hàng hoàn tiền của Nhà bán đó (FR-82).
- Nhà bán không có hoàn tiền và không có thông tin Sản phẩm thì hiện "Nhà bán này chưa có hoàn tiền", kèm link thường nếu Chương trình cho phép (FR-85).
- Link trỏ tới Sản phẩm của một Chương trình không có năng lực deeplink tới trang cụ thể (FR-81) thì Link hoàn tiền dẫn về trang chủ Nhà bán, và thẻ ghi rõ điều này.
- Link của Nhà bán chưa cấu hình (ví dụ Tiki khi chưa có Chương trình), hoặc link hết hạn, thì hệ thống báo lỗi rõ ràng và gợi ý cách lấy đúng link. Tên miền chưa cấu hình được ghi lại để Admin vận hành xem xét bổ sung Nhà bán.
- Việc bỏ tham số tracking của bên thứ ba có sẵn trong Link gốc là cấu hình theo Chương trình, mặc định tắt cho tới khi có văn bản xác nhận của kênh affiliate (§13 Q1). Khi cấu hình tắt mà Link gốc có tham số tracking của bên thứ ba, hệ thống không sinh Link hoàn tiền từ link đó và hướng người dùng lấy link sản phẩm không có tham số `[ASSUMPTION]`.''')

block('#### FR-7: Tính Hoàn tiền dự kiến', '#### FR-8: Sinh Link hoàn tiền', '''#### FR-7: Tính Hoàn tiền dự kiến

Hệ thống tính Hoàn tiền dự kiến theo công thức: `min(Hoa hồng ước tính, Trần hoa hồng) × Tỉ lệ chia`. Hoa hồng ước tính được tính từ quy tắc hoa hồng của Chương trình sẽ dùng cho Lượt chuyển đổi (FR-85, FR-87). Ví dụ: với mẫu %, Hoa hồng ước tính = `giá hiện tại × tỉ lệ Hoa hồng áp dụng`; với mẫu số tiền cố định, đó là số tiền cho mỗi Hành động chuyển đổi. Trong đó:
- Tỉ lệ Hoa hồng áp dụng lấy từ quy tắc hoa hồng của Chương trình (FR-87).
- Trần hoa hồng áp theo cấp mà Chương trình khai: dòng đơn hoặc đơn (FR-85).
- Tỉ lệ chia lấy từ Chính sách hoàn tiền đang có hiệu lực tại thời điểm tính, theo quy tắc có bộ chọn khớp với Sản phẩm (FR-31).

**Hệ quả (kiểm thử được):**
- Kết quả làm tròn xuống tới 100đ `[ASSUMPTION]`.
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến (FR-85).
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

''')

R('''- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, Chương trình, kênh (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách.
- Khi kênh affiliate của Nhà bán đang lỗi, hệ thống không tạo link thiếu tracking. Hệ thống báo "Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]".
- Khách bấm nút mua thì nhận lời mời đăng nhập. Nếu Khách bỏ qua, link đi tới Nhà bán với mã của Chủ hệ thống và không có Sub_id Thành viên `[ASSUMPTION]`.''',
  '''- Mỗi lần bấm tạo một Lượt chuyển đổi, gồm: Thành viên, Sản phẩm, Nhà bán, Chương trình, kênh truy cập (web hoặc PWA), thời điểm, Hoàn tiền dự kiến, phiên bản Chính sách dùng để tính Hoàn tiền dự kiến, và Bài đăng nguồn nếu người dùng đến từ trang Sản phẩm mở từ một Bài đăng (FR-53).
- Phiên bản Chính sách lưu trên Lượt chuyển đổi chỉ dùng để hiển thị. Bút toán dùng phiên bản có hiệu lực tại Thời điểm đặt đơn (FR-24).
- Với Chương trình cho phép dựng link theo mẫu, Link hoàn tiền được dựng từ mẫu, không gọi API của kênh affiliate mỗi lần (FR-86).
- Cảnh báo của Chương trình (FR-82) hiện ngay trước khi người dùng đi tới Nhà bán, ở mọi bề mặt sinh Link hoàn tiền: thẻ tóm tắt, thẻ Deal, bảng so sánh, Cửa hàng hoàn tiền, Sản phẩm nổi bật, thông báo Cảnh báo giá.
- Khi kênh affiliate của Nhà bán đang lỗi, hệ thống không tạo link thiếu tracking. Hệ thống báo "Tạm thời chưa tạo được link hoàn tiền cho [Nhà bán]".
- Khách bấm nút mua thì nhận lời mời đăng nhập. Nếu Khách bỏ qua, link đi tới Nhà bán mang Sub_id loại khách kèm mã Lượt chuyển đổi, không gắn với Thành viên nào `[ASSUMPTION]`.
- Thành viên chưa khai Tài khoản nhận tiren (khi FR-2 cấu hình "trước Yêu cầu chi trả đầu tiên") vẫn nhận Link hoàn tiền như thường.'''.replace('tiren', 'tiền'))

R('''- Bộ kiểm thử attribution phải đạt trước khi phát hành. Bộ này gồm đơn thử thật trên Safari iOS, Chrome Android, trình duyệt trong Zalo và trình duyệt trong Facebook, cho từng Nhà bán. Đạt khi Sub_id xuất hiện trong báo cáo đơn của kênh affiliate.
- Không dùng trang trung gian tự chuyển hướng hoặc pop-up.''',
  '''- Bộ kiểm thử attribution phải đạt cho từng Nhà bán trước khi Nhà bán đó mở (FR-88, §9.3). Bộ này gồm đơn thử thật trên: Safari iOS, Chrome Android, PWA ở chế độ standalone trên iOS và Android, và trình duyệt trong các app Zalo, Facebook, Telegram, Instagram, TikTok. Đạt khi Sub_id xuất hiện trong báo cáo đơn của kênh affiliate.
- Bộ kiểm thử được chạy lại định kỳ (mặc định hằng tháng `[ASSUMPTION]`) và sau mỗi lần đổi Bộ kết nối. Kết quả theo Nhà bán và trình duyệt là số liệu của SM-3. Tỉ lệ đạt tụt dưới ngưỡng của SM-3 thì Admin vận hành nhận cảnh báo.
- Cách đặt đơn thử hợp lệ theo điều khoản của từng kênh affiliate là câu hỏi §13 Q25.
- Không dùng trang trung gian hiển thị nội dung, chuyển hướng bằng script, hay pop-up. Chuyển hướng 302 phía máy chủ để đếm click được phép, nếu bộ kiểm thử attribution vẫn đạt với chuyển hướng đó (FR-53).''')

R('''- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).''',
  '''- Bấm gợi ý thì ra thẻ tóm tắt của Sản phẩm bên Nhà bán kia (FR-6 đến FR-8).
- Với Chương trình có ràng buộc xếp hạng (FR-85), gợi ý tuân theo luật đã khai. Luật không thực hiện được thì không hiện gợi ý liên quan tới Chương trình đó `[ASSUMPTION]`.''')

R('''- Người dùng duyệt danh sách Cửa hàng hoàn tiền theo Lĩnh vực và Ngành hàng, và tìm được theo tên Nhà bán.
- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực, ví dụ "Hoàn tới 4,2%" hoặc "Hoàn 40.000đ mỗi khóa học".
- Các cảnh báo gắn với giới hạn điều khoản của Chương trình (FR-85) hiện trên Cửa hàng hoàn tiền và ngay trước khi đi tới Nhà bán. Ví dụ với khách sạn: đặt và thanh toán bằng tên của chính mình (quy tắc Reselling của Agoda), hoàn tất trên cùng thiết bị, tiền hoàn duyệt sau ngày trả phòng [D-18][D-23].''',
  '''- Người dùng duyệt danh sách Cửa hàng hoàn tiền theo Lĩnh vực và Ngành hàng, và tìm được theo tên Nhà bán.
- Mức hoàn hiển thị đã tính Tỉ lệ chia của Chính sách hoàn tiền đang hiệu lực. Khi mức khác nhau theo Ngành hàng hoặc theo bậc, mức hoàn hiện dạng khoảng, ví dụ "Hoàn từ 1,5% tới 4,2%"; mức cố định hiện dạng "Hoàn 40.000đ mỗi khóa học". Mức thấp của khoảng dùng cùng nguyên tắc thận trọng như FR-7.
- Cửa hàng hoàn tiền ghi rõ các Ngành hàng không được hoàn: Ngành hàng bị chặn (FR-64) và loại hàng bị loại trừ theo quy tắc của Chương trình (FR-87).
- Cảnh báo cho Thành viên gắn được từ ba nguồn: giới hạn điều khoản của Chương trình (FR-85), Mẫu vòng đời đơn (FR-84), và đặc điểm tracking của Chương trình. Cảnh báo hiện trên Cửa hàng hoàn tiền và ở mọi đường đi tới Nhà bán (FR-8). Ví dụ với du lịch:
  - đặt và thanh toán bằng tên của chính mình (theo cách đọc điều 4.1.7 về Reselling của Agoda; đây là suy luận) [D-18];
  - không đặt qua đại lý hoặc bên thứ ba (Trip.com, theo điều khoản ShopBack) [D-30];
  - hoàn tất trên cùng thiết bị [D-23];
  - tiền hoàn duyệt sau ngày trả phòng [D-18][D-23].
- Chương trình không có năng lực deeplink tới trang cụ thể (FR-81) thì nút "Đi tới [Nhà bán]" chỉ dẫn về trang chủ Nhà bán.''')

# ---------- §5.3 ----------
R('- Hệ thống liên tục thu thập Deal (flash sale, deal sốc, bán chạy) từ các Nguồn dữ liệu của mọi Nhà bán có Năng lực Deal.',
  '- Hệ thống liên tục thu thập Deal (flash sale, deal sốc, bán chạy) từ các Nguồn dữ liệu được phép (NFR-12) của mọi Nhà bán có Năng lực Deal.')
R('- Mỗi thẻ Deal hiện Giá flash sale và Giá sau hoàn.',
  '- Mỗi thẻ Deal hiện ba con số: Giá deal kèm % giảm của Nhà bán, Hoàn tiền dự kiến, và Giá sau hoàn.')
R('Hệ thống thu thập Deal định kỳ từ mọi Nguồn dữ liệu đang bật. Mỗi Deal gồm: Nhà bán, Sản phẩm, giá gốc, giá deal, % giảm, thời điểm bắt đầu và kết thúc (nếu có), tỉ lệ đã bán (nếu có), ngành hàng.',
  'Hệ thống thu thập Deal định kỳ từ mọi Nguồn dữ liệu đang bật và được phép theo NFR-12. Mỗi Deal gồm: Nhà bán, Sản phẩm, giá gốc, Giá deal, % giảm, thời điểm bắt đầu và kết thúc (nếu có), tỉ lệ đã bán (nếu có), Ngành hàng.')
R('- Một Sản phẩm xuất hiện ở nhiều nguồn chỉ hiện thành một thẻ Deal.',
  '- Một Sản phẩm xuất hiện ở nhiều nguồn chỉ hiện thành một thẻ Deal. Khi các nguồn cho Giá deal hoặc giờ kết thúc khác nhau, hệ thống lấy theo thứ tự ưu tiên của Nguồn dữ liệu; cùng ưu tiên thì lấy dữ liệu mới nhất.\n- Khi một Nhà bán chưa có Nguồn dữ liệu Deal nào được phép (§13 Q8), Deal của Nhà bán đó chỉ gồm Deal nhập tay (FR-15) và Sản phẩm có % giảm lấy từ feed chính thức.')

block('#### FR-12: Thẻ Deal chồng Deal', '#### FR-13: Lọc và sắp xếp Deal', '''#### FR-12: Thẻ Deal chồng Deal

Mỗi thẻ Deal hiện:
- huy hiệu Nhà bán (logo hoặc tên chữ, theo cờ "được phép dùng logo" của FR-80);
- Giá deal, kèm tag % giảm của Nhà bán so với giá gốc. % giảm tính trên giá của Nhà bán, không gộp Hoàn tiền dự kiến;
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

''')

R('Hệ thống tự ẩn Deal khi Deal đã hết giờ, Sản phẩm hết hàng, hoặc giá thực tế lệch quá ngưỡng cấu hình so với giá deal ở lần kiểm tra gần nhất.',
  'Hệ thống tự ẩn Deal khi Deal đã hết giờ, Sản phẩm hết hàng, hoặc giá thực tế lệch quá ngưỡng cấu hình so với Giá deal ở lần kiểm tra gần nhất (mặc định lệch quá 5% `[ASSUMPTION]`).')
R('- Trước khi sinh Link hoàn tiền từ thẻ Deal, hệ thống kiểm tra lại giá Sản phẩm. Nếu giá đã thay đổi, hệ thống hiện giá mới trước khi chuyển người dùng sang Nhà bán.',
  '- Với Nhà bán có năng lực giá thời gian thực (FR-81), trước khi sinh Link hoàn tiền từ thẻ Deal, hệ thống kiểm tra lại giá Sản phẩm. Nếu giá đã thay đổi, hệ thống hiện giá mới trước khi chuyển người dùng sang Nhà bán.\n- Nhà bán không có năng lực giá thời gian thực thì thẻ ghi "giá lúc HH:MM, có thể đã đổi" thay vì kiểm tra lại.')

R('''- Mọi thao tác ghim, ẩn, sắp xếp đều ghi vào Nhật ký kiểm toán.

### 5.4''', '''- Mọi thao tác ghim, ẩn, sắp xếp đều ghi vào Nhật ký kiểm toán.

#### FR-93: Sản phẩm nổi bật

Admin vận hành chọn Sản phẩm nổi bật để hiện ở trang chủ: chọn, ghim, sắp thứ tự và đặt khung giờ hiển thị. Biên tập viên đề xuất Sản phẩm nổi bật để Admin vận hành duyệt.

**Hệ quả (kiểm thử được):**
- Mỗi Sản phẩm nổi bật hiện Giá bán, Hoàn tiền dự kiến và Giá sau hoàn như thẻ tóm tắt (FR-6, FR-7).
- Sản phẩm nổi bật tự ẩn khi hết hàng, khi hết khung giờ hiển thị, hoặc khi giá lệch quá ngưỡng như FR-14. Admin vận hành nhận thông báo khi điều đó xảy ra.
- Sản phẩm thuộc Ngành hàng bị chặn (FR-64), hoặc của Nhà bán không ở trạng thái Đang mở (FR-88), thì không chọn được.
- Mọi thao tác chọn, ghim, sắp xếp, ẩn đều ghi vào Nhật ký kiểm toán.

### 5.4''')

# ---------- §5.4 ----------
R('### 5.4 Tìm kiếm & So sánh giá đa sàn (Trụ cột 3)', '### 5.4 Tìm kiếm & So sánh giá đa Nhà bán (Trụ cột 3)')
R('#### FR-16: Tìm kiếm đa sàn', '#### FR-16: Tìm kiếm đa Nhà bán')
R('mỗi Sản phẩm có: tên, ảnh, Nhà bán, shop, giá bán, Hoàn tiền dự kiến, Giá sau hoàn, rating, lượng bán (nếu có).',
  'mỗi Sản phẩm có: tên, ảnh, Nhà bán, Shop, Giá bán, Hoàn tiền dự kiến, Giá sau hoàn, rating, lượng bán (nếu có).')
R('- Với Nhà bán mà Nguồn dữ liệu không tìm được theo từ khóa, hệ thống tìm trên chỉ mục do hệ thống tự lưu và ghi thời điểm cập nhật của chỉ mục.',
  '- Với Nhà bán mà Nguồn dữ liệu không tìm được theo từ khóa, hoặc có hạn mức gọi API thấp, hệ thống tìm trên chỉ mục do hệ thống tự lưu và ghi thời điểm cập nhật của chỉ mục. Chỉ mục tự lưu chỉ được dùng khi điều khoản của Chương trình không cấm lưu (FR-85, NFR-12).')
R('''- Người dùng đổi được cách sắp xếp: theo giá bán, rating hoặc lượng bán.
- Kết quả cùng một Nhóm sản phẩm tương đương được nhóm lại. Người dùng bật hoặc tắt được chế độ nhóm.''',
  '''- Người dùng đổi được cách sắp xếp: theo Giá bán, rating hoặc lượng bán.
- Kết quả cùng một Nhóm sản phẩm tương đương được nhóm lại. Người dùng bật hoặc tắt được chế độ nhóm.
- Sản phẩm của Chương trình có ràng buộc xếp hạng (FR-85) được sắp theo luật đã khai. Nếu bảng không thực hiện được luật đó, Sản phẩm của Chương trình không vào bảng so sánh `[ASSUMPTION]`.''')

block('#### FR-18: Nhãn giá thấp nhất', '#### FR-19: Ghép Nhóm sản phẩm tương đương', '''#### FR-18: Nhãn giá thấp nhất

Trong mỗi Nhóm sản phẩm tương đương đủ điều kiện ở FR-19, dòng có Giá sau hoàn thấp nhất mang nhãn nổi bật, ghi rõ phạm vi và thời điểm. Ví dụ: "Giá thấp nhất trong các kết quả tìm thấy lúc 14:32 — tại Shopee".

**Hệ quả (kiểm thử được):**
- Kết quả không thuộc Nhóm sản phẩm tương đương nào, hoặc khi chế độ nhóm đang tắt, không có nhãn.
- Ca kiểm thử: tìm "Galaxy A56 8/256" ở chế độ không nhóm thì ốp lưng 50.000đ trong kết quả không nhận nhãn.
- Dòng mang nhãn có nút mua nổi bật. Lời trên nút không dùng chữ "rẻ nhất".
- Nhóm có Sản phẩm của Chương trình có ràng buộc xếp hạng (FR-85) chỉ gắn nhãn khi luật đã khai cho phép `[ASSUMPTION]`.
- Không hiển thị nhãn "RẺ NHẤT" hay "rẻ nhất" khi không có căn cứ (§7) `[ASSUMPTION: thay huy hiệu "RẺ NHẤT TẠI…" trong plan bằng câu có phạm vi và thời điểm]`.

''')

R('- Chỉ những nhóm có độ tin cậy từ ngưỡng cấu hình trở lên, hoặc đã được Admin vận hành xác nhận,',
  '- Chỉ những nhóm có độ tin cậy từ ngưỡng cấu hình trở lên (mặc định 0,90 `[ASSUMPTION: chỉnh sau khi đo SM-8]`), hoặc đã được Admin vận hành xác nhận,')
R('- Nhóm ứng viên của Sản phẩm nhiều traffic được đưa vào hàng chờ để Admin vận hành duyệt.',
  '- Nhóm ứng viên của Sản phẩm nhiều traffic (mặc định từ 50 lượt xem trong 7 ngày `[ASSUMPTION]`) được đưa vào hàng chờ để Admin vận hành duyệt.')
R('- Trước khi phát hành, độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8.',
  '''- Độ chính xác ghép nhóm trên bộ mẫu kiểm thử phải đạt ngưỡng ở §11 SM-8 trước khi ghép nhóm được bật cho một Ngành hàng. Chưa đạt thì ghép nhóm của Ngành hàng đó ra mắt ở trạng thái tắt (§9.3): FR-17 chạy chế độ không nhóm, FR-10 và nhãn FR-18 không hiện.
- Bộ mẫu kiểm thử có tối thiểu 300 cặp Sản phẩm cho mỗi Ngành hàng bật ghép nhóm `[ASSUMPTION]`, lấy ngẫu nhiên từ Sản phẩm có lượt xem, và gồm cả ca khó (cùng model khác dung lượng, phụ kiện). Người lập bộ mẫu do Chủ hệ thống giao (§13 Q4).
- Sau khi chạy thật, Admin vận hành lấy mẫu kiểm 50 nhóm đang hiển thị mỗi tuần `[ASSUMPTION]`. Precision của mẫu tụt dưới ngưỡng SM-8 thì Admin vận hành nhận cảnh báo.''')

# ---------- §5.5 ----------
R('''- từ dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận và Hoa hồng của Sản phẩm trên nền tảng và trên các Bài đăng trước.
''', '''- từ dữ liệu nội bộ: Lượt chuyển đổi, Đơn ghi nhận và Hoa hồng của Sản phẩm trên nền tảng và trên các Bài đăng trước.

Mỗi tín hiệu được chuẩn hóa theo phân vị trong Ngành hàng. Điểm xu hướng là tổng có trọng số của các tín hiệu đã chuẩn hóa; Admin vận hành chỉnh trọng số theo Ngành hàng.
''')
R('  - thuộc ngành bị chặn (FR-64);', '  - thuộc Ngành hàng bị chặn (FR-64);')
R('- Tiki: chưa có Nguồn dữ liệu.\n', '- Nhà bán khác (ví dụ Tiki khi đã có Chương trình): tùy Nguồn dữ liệu của Chương trình.\n')

R('Hệ thống tự điền tên, giá, % giảm, Giá sau hoàn, ảnh gốc và video của shop (nếu có) từ kênh affiliate chính thức hoặc Nguồn dữ liệu.',
  'Hệ thống tự điền tên, giá, % giảm, Giá sau hoàn, ảnh gốc và video của Shop (nếu có) từ Nguồn dữ liệu có loại API chính thức hoặc feed (NFR-12).')
R('- Sản phẩm thuộc ngành bị chặn (mỹ phẩm, thực phẩm chức năng, thiết bị y tế, thuốc, cùng các ngành khác cấu hình trong CMS) không chọn được cho Bài đăng.',
  '''- Social Publisher không có danh sách chặn riêng. Mọi Ngành hàng đang có trên nền tảng đều chọn được cho Bài đăng, kể cả mỹ phẩm, thực phẩm và các nhóm sản phẩm đặc biệt của NĐ 342/2025.
- Sản phẩm thuộc Ngành hàng bị chặn toàn nền tảng (FR-64) không có trên nền tảng, nên không chọn được.
- Với Ngành hàng có quy định quảng cáo riêng (Hồ sơ pháp lý ghi giấy tờ, cảnh báo hoặc nhãn bổ sung, FR-84), AI kiểm tra rủi ro (FR-51) cảnh báo người viết, và người duyệt thấy cảnh báo đó cùng danh sách giấy tờ cần có. Cảnh báo không chặn việc soạn, duyệt hay đăng. Đây là rủi ro được chấp nhận (R-24).''')

block('#### FR-78: Dùng lại video và ảnh của shop', '#### FR-79: Đăng lại Sản phẩm', '''#### FR-78: Dùng lại video và ảnh của Shop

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

''')

R('  - giá giảm thêm từ ngưỡng cấu hình trở lên (mặc định 10%);',
  '  - giá giảm thêm từ ngưỡng cấu hình trở lên (mặc định 10% `[ASSUMPTION]`);')
R('  - lượng bán tăng đột biến theo ngưỡng cấu hình;',
  '  - lượng bán tăng đột biến theo ngưỡng cấu hình (mặc định tăng từ 100% trong 7 ngày `[ASSUMPTION]`);')
R('  - Bài đăng trước của Sản phẩm thuộc nhóm Hoa hồng cao nhất của Ngành hàng.',
  '  - Bài đăng trước của Sản phẩm thuộc nhóm 10% Bài đăng có Hoa hồng cao nhất của Ngành hàng trong 30 ngày `[ASSUMPTION]`.')
R('- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình,',
  '- Khi caption mới giống Bài đăng trước của cùng Sản phẩm trên cùng Kênh MXH quá ngưỡng cấu hình (mặc định 80% `[ASSUMPTION]`),')

R('''- Hệ thống lưu lịch sử phiên bản, ghi rõ đoạn nào do AI đề xuất và Biên tập viên đã chấp nhận.
- Không gửi dữ liệu cá nhân của Thành viên sang nhà cung cấp LLM.''',
  '''- Hệ thống lưu lịch sử phiên bản, ghi rõ đoạn nào do AI đề xuất và Biên tập viên đã chấp nhận.
- Không gửi dữ liệu cá nhân của Thành viên sang nhà cung cấp LLM.
- Trình soạn có mẫu gợi ý cho bài review: cảm nhận, điểm mạnh và điểm yếu, phù hợp với ai, so sánh giá.
- Không gửi duyệt được bản nháp do AI gợi ý khi người viết chưa chỉnh sửa gì.
- Khi caption trùng mô tả của Shop quá ngưỡng cấu hình (mặc định 50% `[ASSUMPTION]`), hệ thống cảnh báo người viết và người duyệt.
- Khi gửi duyệt, người viết xác nhận "đã dùng hoặc đã tìm hiểu Sản phẩm và chịu trách nhiệm nội dung". Xác nhận được ghi Nhật ký kiểm toán. Mỗi Bài đăng có cờ "Biên tập viên đã dùng Sản phẩm", bật hoặc tắt.''')

block('#### FR-51: AI kiểm tra rủi ro', '#### FR-52: Nhãn bắt buộc', '''#### FR-51: AI kiểm tra rủi ro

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

''')

R('''- Không vai trò nào xóa hay sửa được Nhãn bắt buộc.''',
  '''- "Có AI tham gia viết" nghĩa là Bài đăng có ít nhất một đoạn do AI đề xuất được người viết chấp nhận (dữ liệu của FR-50).
- Không vai trò nào xóa hay sửa được Nhãn bắt buộc.''')

block('#### FR-53: Gắn link vào Bài đăng', '#### FR-54: Duyệt Bài đăng', '''#### FR-53: Gắn link vào Bài đăng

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

''')

block('#### FR-54: Duyệt Bài đăng', '#### FR-55: Đăng, lên lịch và gỡ Bài đăng', '''#### FR-54: Duyệt Bài đăng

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

''')

R('- Hệ thống chặn đăng vượt giới hạn số bài mỗi ngày cấu hình cho từng Kênh MXH (trong giới hạn của nền tảng MXH).',
  '- Hệ thống chặn đăng vượt giới hạn số bài mỗi ngày cấu hình cho từng Kênh MXH (trong giới hạn của nền tảng MXH). Mặc định là 5 bài mỗi ngày cho mỗi Fan Page và mỗi tài khoản Instagram, 3 bài mỗi ngày cho mỗi tài khoản TikTok `[ASSUMPTION]`.')
R('- Khi đăng thất bại, hệ thống hiện lỗi và giữ bài ở trạng thái Đã lên lịch kèm cờ lỗi.',
  '- Khi đăng thất bại, hệ thống hiện lỗi và xử lý theo bảng chuyển trạng thái của FR-54.\n- Gói tải về cho TikTok có checklist cho người đăng: bật nhãn "nội dung quảng bá"; bật nhãn nội dung AI khi Bài đăng có AI tham gia viết (FR-52). Người đăng xác nhận từng mục trước khi nhập URL bài. Chính sách của TikTok Shop VN về nội dung không nguyên bản là câu hỏi §13 Q26.\n- Với Bài đăng đăng tay, Yêu cầu gỡ tạo một nhiệm vụ gỡ tay có theo dõi trạng thái (FR-65).')

block('#### FR-56: Báo cáo hiệu quả Bài đăng', '### 5.6 Ghi nhận đơn & đối soát', '''#### FR-56: Báo cáo hiệu quả Bài đăng

Hệ thống thống kê click, Đơn ghi nhận và Hoa hồng theo Bài đăng, Kênh MXH, Sản phẩm, và Biên tập viên. Hệ thống xếp hạng Sản phẩm và khung giờ đăng theo Hoa hồng trung bình mỗi Bài đăng trong 30 ngày gần nhất.

**Hệ quả (kiểm thử được):**
- Hoa hồng của một Bài đăng gồm: Đơn ghi nhận có Sub_id của Bài đăng đó (chế độ (a)), và Đơn ghi nhận của Thành viên có Lượt chuyển đổi gốc mang Bài đăng nguồn đó (chế độ (b), FR-8). Đơn của chế độ (b) vẫn sinh Bút toán cho Thành viên như thường.
- Số click ghi rõ nguồn: chuyển hướng phía máy chủ (chế độ (a)), lượt mở trang Sản phẩm (chế độ (b)), hoặc số liệu của Kênh MXH.
- Với TikTok giỏ hàng và công cụ affiliate Shopee trên Instagram, số liệu lấy từ báo cáo của creator hoặc của công cụ, nhập tay hoặc nhập file, và chỉ đo ở mức Kênh MXH. Báo cáo ghi rõ mức đo này.
- Bảng xếp hạng khung giờ dùng khung một giờ và chỉ tính khung có từ 5 Bài đăng trở lên `[ASSUMPTION]`.

''')

d.save()
