from h import Doc, PRD

d = Doc(PRD)
R = d.r


def block(start, end_marker, new):
    assert d.t.count(start) == 1, start
    i0 = d.t.index(start)
    i1 = d.t.index(end_marker, i0)
    d.t = d.t[:i0] + new + d.t[i1:]
    d.n += 1


# small fixes in earlier sections
R('| Thành viên, qua email và kênh thông báo |', '| Thành viên, qua email (nếu có) và kênh thông báo |')
R('số tiền trả về Số dư khả dụng, và Thành viên nhận email cùng thông báo yêu cầu sửa Tài khoản nhận tiền.\n  - Đây là biện pháp bù',
  'số tiền trả về Số dư khả dụng, và Thành viên nhận email (nếu đã xác thực email) cùng thông báo yêu cầu sửa Tài khoản nhận tiền.\n  - Đây là biện pháp bù')
R('- Chỉ đăng được lên Kênh MXH đã được đánh dấu "đã khai báo" với chương trình affiliate tương ứng (FR-62).',
  '- Chỉ đăng được lên Kênh MXH đã được đánh dấu "đã khai báo" với Chương trình của Sản phẩm trong bài (FR-62).')

# ---------- §5.10 ----------
R('''- Mỗi mốc giá lưu Nguồn dữ liệu đã cung cấp nó.
- Với Lĩnh vực có giá phụ thuộc tham số (ví dụ giá phòng theo ngày ở), Lịch sử giá được ghi theo từng bộ tham số (FR-83).''',
  '''- Mỗi mốc giá lưu Nguồn dữ liệu đã cung cấp nó.
- Với Lĩnh vực có giá phụ thuộc tham số (ví dụ giá phòng theo ngày ở), Lịch sử giá được ghi theo từng bộ tham số (FR-83). Mỗi Sản phẩm có tối đa 10 bộ tham số được theo dõi cùng lúc `[ASSUMPTION]`.
- Chu kỳ lấy giá đặt theo loại Sản phẩm và theo Năng lực của Nguồn dữ liệu. Mặc định: Sản phẩm có Cảnh báo giá mỗi 1 giờ; Sản phẩm đang là Deal theo NFR-2; Sản phẩm chỉ được xem mỗi 24 giờ `[ASSUMPTION]`.
- Sản phẩm chỉ được xem mà không có lượt xem mới trong 30 ngày thì ngừng được theo dõi `[ASSUMPTION]`.
- Lịch sử giá chỉ được ghi cho Chương trình mà điều khoản không cấm lưu giá (FR-81, FR-85).''')
R('gồm ngưỡng giá (theo giá bán hoặc Giá sau hoàn)', 'gồm ngưỡng giá (theo Giá bán hoặc Giá sau hoàn)')
R('''- Với Lĩnh vực có giá phụ thuộc tham số, Cảnh báo giá lưu kèm bộ tham số đó.''',
  '''- Với Lĩnh vực có giá phụ thuộc tham số, Cảnh báo giá lưu kèm bộ tham số đó.
- Cảnh báo có tham số ngày (ví dụ ngày nhận phòng) tự hết hạn khi ngày đó đã qua.''')

# ---------- §5.11 ----------
R('mức giảm, điều kiện, thời gian hiệu lực, ngành áp dụng.', 'mức giảm, điều kiện, thời gian hiệu lực, Ngành hàng áp dụng.')
R('Người dùng xem Voucher, lọc theo Nhà bán và ngành,', 'Người dùng xem Voucher, lọc theo Nhà bán và Ngành hàng,')

# ---------- §5.12 ----------
R('Thành viên liên kết các kênh thông báo (Zalo, Telegram, Web Push, email) và chọn loại thông báo nhận trên từng kênh:',
  'Thành viên liên kết các kênh thông báo (Zalo, Telegram, Web Push, email) và chọn loại thông báo nhận trên từng kênh. SMS là kênh thông báo bắt buộc cho OTP và thông báo bảo mật, tới số điện thoại đã xác thực (FR-1). Các loại thông báo:')
R('- Thông báo về tiền và bảo mật (đổi Tài khoản nhận tiền, chi trả) luôn được gửi tới ít nhất một kênh đã xác thực. Thành viên không tắt được loại này.',
  '- Thông báo bảo mật (đổi Tài khoản nhận tiền, đổi số điện thoại) luôn gửi qua SMS, cùng các kênh thông báo đã xác thực khác. Thông báo về chi trả luôn gửi tới ít nhất một kênh thông báo đã xác thực, và qua email khi Yêu cầu chi trả bị từ chối nếu Thành viên đã xác thực email (FR-29). Thành viên không tắt được hai loại này.')
R('- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn.',
  '- Thông báo về Đơn ghi nhận được gửi trong vòng 15 phút kể từ khi đồng bộ ghi nhận được đơn `[ASSUMPTION]`.')

# ---------- §5.13 ----------
block('#### FR-59: Tài khoản quản trị', '#### FR-60: Phân quyền theo Vai trò', '''#### FR-59: Tài khoản quản trị

Super Admin tạo, khóa và mở Tài khoản quản trị, và gán một hoặc nhiều Vai trò, trừ các Vai trò nêu ở hệ quả dưới đây.

**Hệ quả (kiểm thử được):**
- Tài khoản quản trị bắt buộc xác thực hai lớp. Mỗi Tài khoản quản trị có đăng nhập và yếu tố xác thực hai lớp riêng, kể cả khi một người giữ nhiều tài khoản (§4.2).
- Tài khoản quản trị tách riêng khỏi tài khoản Thành viên, dù cùng một người.
- Chỉ Owner hiện tại gán hoặc gỡ được Vai trò Owner. Không Tài khoản quản trị nào tự gán Vai trò cho chính mình.
- Gán, gỡ hoặc sửa một Vai trò có Quyền tài chính cần Owner duyệt, có hiệu lực sau thời gian chờ cấu hình được (mặc định 24 giờ `[ASSUMPTION]`), và gửi thông báo tới mọi tài khoản Owner.
- Mỗi Tài khoản quản trị khai các Thành viên liên quan tới mình. Hệ thống còn tự phát hiện Thành viên liên quan bằng các dấu hiệu của FR-70 so với số điện thoại và thiết bị của Tài khoản quản trị. Tài khoản quản trị không thực hiện được thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình.
- Khóa một Tài khoản quản trị thì mọi phiên đăng nhập của tài khoản đó kết thúc ngay.

''')
R('''- Menu chỉ hiện các chức năng mà tài khoản có Quyền.''',
  '''- Menu chỉ hiện các chức năng mà tài khoản có Quyền.
- Mỗi FR có thao tác CMS phải có ít nhất một dòng trong ma trận Quyền ở §4.2.''')
R('''- Hai Quyền "Phê duyệt Lô chi trả" và "Phê duyệt Chính sách" chỉ gán được cho Vai trò Chủ hệ thống `[ASSUMPTION]`.''',
  '''- Hai Quyền "Phê duyệt Lô chi trả" và "Phê duyệt Chính sách" chỉ gán được cho Vai trò Chủ hệ thống `[ASSUMPTION]`.
- Super Admin không tạo được Vai trò tùy chỉnh chứa Quyền tài chính. Chỉ Owner tạo hoặc sửa được Vai trò đó (FR-59).''')

# ---------- §5.14 ----------
R('''- Admin vận hành đánh dấu kênh nào đã khai báo với Shopee, Lazada hoặc AccessTrade. Kênh chưa khai báo thì không đăng được.
- Token sắp hết hạn: Super Admin nhận cảnh báo trước 7 ngày.''',
  '''- Admin vận hành đánh dấu mỗi Kênh MXH đã được khai báo với những Chương trình nào. Bài đăng chỉ đăng được lên Kênh MXH đã khai báo với Chương trình của Sản phẩm trong bài.
- Token sắp hết hạn: Super Admin nhận cảnh báo trước 7 ngày `[ASSUMPTION]`.''')
R('- Khi đăng phiên bản mới, Thành viên được yêu cầu đồng ý lại ở lần đăng nhập kế tiếp (FR-1).',
  '''- Khi đăng phiên bản mới, Thành viên được yêu cầu đồng ý lại ở lần mở app kế tiếp (FR-1). Thành viên từ chối điều khoản mới thì tài khoản chuyển sang chế độ chỉ xem, và chỉ tạo được Yêu cầu chi trả cuối như FR-4.
- Điều khoản sử dụng có tối thiểu: nghĩa vụ hoàn trả khoản bị thu hồi sau khi đã chi (FR-26); hệ quả với Bút toán khi một Chương trình đổi Quyền hoàn tiền, Tạm dừng hoặc Đóng (FR-92); trách nhiệm của Thành viên với Tài khoản nhận tiền đã khai (FR-2).
- Có trang thông tin chủ thể vận hành: tên, hình thức pháp lý, địa chỉ và liên hệ của Chủ hệ thống, cùng đầu mối bảo vệ dữ liệu cá nhân (§7).''')

block('#### FR-64: Danh mục cấm và ngành bị chặn', '#### FR-65: Yêu cầu gỡ', '''#### FR-64: Danh mục cấm và Ngành hàng bị chặn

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

''')

R('''- Mỗi Yêu cầu gỡ lưu thời điểm nhận và thời điểm hoàn tất xử lý.''',
  '''- Mỗi Yêu cầu gỡ lưu thời điểm nhận và thời điểm hoàn tất xử lý.
- Với Bài đăng đăng tay (TikTok, Story Instagram), hệ thống tạo nhiệm vụ gỡ tay giao cho Admin vận hành, có theo dõi trạng thái tới khi người gỡ nhập xác nhận.''')

# ---------- §5.15 ----------
block('#### FR-66: Gửi Khiếu nại', '#### FR-67: Xử lý Khiếu nại', '''#### FR-66: Gửi Khiếu nại

Thành viên gửi Khiếu nại, chọn một trong các loại: "đơn không được ghi nhận", "số tiền sai", "đơn bị hủy sai", "bị gắn cờ sai", "chi trả chưa nhận". Thành viên đính kèm mã đơn của Nhà bán, ảnh chụp, và chọn Lượt chuyển đổi liên quan từ lịch sử.

Khiếu nại có các trạng thái *Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối*. Từ *Chờ Thành viên*, Khiếu nại quay về *Đang xử lý* khi Thành viên trả lời.

**Hệ quả (kiểm thử được):**
- Chỉ gửi được Khiếu nại "đơn không được ghi nhận" sau một khoảng thời gian chờ cấu hình kể từ ngày đặt đơn (mặc định 3 ngày). Hệ thống giải thích độ trễ đồng bộ để Thành viên hiểu vì sao phải chờ `[ASSUMPTION]`.
- Không gửi được Khiếu nại về một đơn quá 120 ngày kể từ ngày đặt đơn `[ASSUMPTION]`.
- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.

''')
R('''- Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate.
- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được. Khiếu nại sắp quá hạn được báo cho CSKH.''',
  '''- Ghi nhận thủ công chỉ được làm với đơn có trong báo cáo của kênh affiliate.
- Chỉ ghép được một đơn cho Thành viên khi có Lượt chuyển đổi của chính Thành viên đó, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước Thời điểm đặt đơn, và giá trị đơn khớp.
- Đơn đã ghép tay mà sau đó được đồng bộ về với Sub_id khác thì bị gắn cờ xung đột cho Kế toán, không tạo Bút toán thứ hai.
- Đơn ghép muộn dùng Chính sách theo Thời điểm đặt đơn, và nhận Trạng thái đơn hiện tại của đơn.
- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được, mặc định 3 ngày làm việc `[ASSUMPTION]`. Khiếu nại sắp quá hạn được báo cho CSKH.''')

# ---------- §5.16 ----------
R('- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Code không chứa tên Lĩnh vực hay Nhà bán nào. TMĐT và bốn Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.',
  '- Mọi Lĩnh vực, Nhà bán và Chương trình là dữ liệu khai báo trong CMS. Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình (NFR-11). TMĐT và ba Sàn TMĐT lúc ra mắt cũng được tạo bằng chính các màn hình này, dưới dạng dữ liệu khởi tạo.')

block('#### FR-84: Hồ sơ Lĩnh vực', '#### FR-80: Quản lý Nhà bán', '''#### FR-84: Hồ sơ Lĩnh vực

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

''')

block('#### FR-80: Quản lý Nhà bán', '#### FR-85: Chương trình và Quyền hoàn tiền', '''#### FR-80: Quản lý Nhà bán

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

''')

block('#### FR-85: Chương trình và Quyền hoàn tiền', '#### FR-86: Bộ kết nối theo giao diện chuẩn', '''#### FR-85: Chương trình và Quyền hoàn tiền

Mỗi Chương trình gắn một Nhà bán với một kênh affiliate và trỏ tới một Bộ kết nối. Mỗi Chương trình có:
- **Quyền hoàn tiền:** Cho phép, Cấm hoặc Chưa rõ, kèm bằng chứng (đoạn điều khoản, cờ "promotion method" hoặc "traffic type" của mạng, email xác nhận), ngày kiểm tra và người kiểm tra. Ở nhiều mạng, quyền này đặt theo từng offer, không theo cả mạng [D-6][D-9]. Quyền hoàn tiền có lịch sử với thời điểm hiệu lực.
- **Lịch sử yêu cầu xác nhận:** mỗi lần hỏi kênh affiliate về Quyền hoàn tiền hay điều khoản: gửi ngày nào, cho ai, đang chờ hay đã trả lời.
- **Quyền truy cập API của tài khoản publisher:** đã được cấp chưa, phạm vi, kèm bằng chứng (§9.3).
- **Giới hạn điều khoản khác:** brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt phải là người trả tiền, cấm lưu hoặc sao chép nội dung và giá, cấm cào, ràng buộc xếp hạng hoặc vị trí hiển thị trong so sánh giá (kèm tham số), cấm kênh affiliate cấp 2, cấm lạm dụng cashback, cấm sao chép logo và nhận diện thương hiệu… Mỗi giới hạn có thể gắn cảnh báo hiển thị cho Thành viên. Ví dụ Lazada: khoản 43(6), 43(11), 50, 50A, 56, 59 [16].
- **Mô hình hoa hồng** (FR-87); Trần hoa hồng, kèm cấp áp dụng (dòng đơn hoặc đơn), quy tắc phân bổ trần giữa các dòng, hạng đối tác và ngày hiệu lực; tiền tệ mà kênh trả; nguồn Tỉ giá quy đổi.
- cookie và quy tắc attribution;
- cấu hình bỏ tham số tracking của bên thứ ba trong Link gốc (FR-5), mặc định tắt;
- mẫu link, nếu kênh cho dựng Link hoàn tiền theo mẫu (FR-8);
- **Mẫu vòng đời đơn (ghi đè):** mốc tính Thời gian duyệt dự kiến, số ngày tạm giữ, Thời gian duyệt dự kiến theo loại giao dịch, có cho điều chỉnh sau khi duyệt không. Không khai thì lấy từ Lĩnh vực của Ngành hàng của đơn;
- **Hành động chuyển đổi được trả:** tập con của các Hành động chuyển đổi của Lĩnh vực, mỗi hành động kèm tên sự kiện phía kênh affiliate hoặc MMP;
- múi giờ của dữ liệu kênh, dùng để quy Thời điểm đặt đơn về Asia/Ho_Chi_Minh;
- Thời gian duyệt dự kiến; ngưỡng, phí và chu kỳ thanh toán của kênh (mẫu M12); thời hạn thu hồi tối đa;
- tham số Sub_id; bảng ánh xạ trạng thái của kênh sang Trạng thái đơn và mốc ngày (FR-22); cơ chế xác thực postback (FR-86);
- Năng lực (FR-81).

**Hệ quả (kiểm thử được):**
- Chương trình có Quyền hoàn tiền khác *Cho phép* thì không hiện Hoàn tiền dự kiến, không ghi Bút toán Hoàn tiền đơn và không có Cửa hàng hoàn tiền.
- Chương trình chưa có Quyền hoàn tiền *Cho phép* chỉ mở được ở dạng không hoàn tiền khi đạt hai điều kiện: có bằng chứng rằng phương thức hoặc nguồn traffic đã đăng ký của nền tảng (deal, nội dung, so sánh giá) được kênh cho phép, và Quyền hoàn tiền không phải *Cấm*. Khi đó Nhà bán hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền" `[ASSUMPTION]`.
- Đơn được xét theo Quyền hoàn tiền có hiệu lực tại Thời điểm đặt đơn.
- Chuyển Quyền hoàn tiền sang *Cho phép* cần đính kèm bằng chứng và cần Owner duyệt. Thay đổi được ghi vào Nhật ký kiểm toán.
- Chuyển Quyền hoàn tiền sang *Cấm* có hiệu lực ngay. Owner nhận thông báo, và trong 7 ngày `[ASSUMPTION]` chọn một trong hai cách cho Bút toán của đơn có Thời điểm đặt đơn trước thời điểm hiệu lực: giữ, hoặc hủy nếu điều khoản kênh yêu cầu. Hủy thì hệ thống sinh Bút toán đảo kèm lý do và thông báo cho Thành viên. Các hệ quả khác ở FR-92.
- Yêu cầu xác nhận quá 14 ngày chưa có trả lời thì người gửi nhận nhắc việc `[ASSUMPTION]`.
- Bằng chứng cũ hơn 180 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.
- Khi một Nhà bán có nhiều Chương trình đang bật, hệ thống chọn Chương trình theo thứ tự ưu tiên của Nhà bán `[ASSUMPTION: phương án khác là chọn Chương trình cho Hoàn tiền dự kiến cao nhất]`. Mỗi Lượt chuyển đổi đi qua đúng một Chương trình và lưu Chương trình đó.
- Tắt hoàn tiền của một Chương trình không ảnh hưởng tới Chương trình khác của cùng Nhà bán.
- Các trường Quyền hoàn tiền, Trần hoa hồng, nguồn tỉ giá, thời hạn thu hồi và bảng ánh xạ trạng thái là thay đổi cấu hình tài chính (§4.2).

''')

R('''- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng. Bộ kết nối chưa đạt thì không gắn được vào Chương trình đang bật.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.''',
  '''- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng. Bộ kết nối chưa đạt thì không gắn được vào Chương trình đang bật.
- Mọi postback được xác thực theo cơ chế Bộ kết nối khai báo: chữ ký, token bí mật, hoặc danh sách IP cho phép (addendum §J). Postback không xác thực bị từ chối và ghi log.
- Với Chương trình dùng nhập file, Kế toán tải file lên. Hệ thống báo dòng lỗi và không tạo Đơn ghi nhận trùng khi tải lại cùng file.
- Mỗi file đối soát tải lên ở trạng thái Chờ duyệt. Người duyệt là một Tài khoản quản trị khác người tải lên. Đơn ghi nhận tạo từ file mang nhãn nguồn, và nhãn này hiện khi xác minh chi trả (FR-29).''')

block('#### FR-87: Thư viện mẫu hoa hồng', '#### FR-81: Năng lực Nhà bán', '''#### FR-87: Thư viện mẫu hoa hồng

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

''')

R('''- hoàn tiền (chỉ khi Quyền hoàn tiền là *Cho phép*);
- thông tin Sản phẩm;''', '''- hoàn tiền (chỉ khi Quyền hoàn tiền là *Cho phép*);
- thông tin Sản phẩm;
- giá thời gian thực;''')
R('''- mở app;
- postback.''', '''- mở app;
- deeplink tới trang cụ thể;
- postback.''')
R('''- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).''',
  '''- Khi Nguồn dữ liệu của một Nhà bán mất một năng lực (ví dụ API ngừng trả giá), tính năng tương ứng tự ẩn và Admin vận hành nhận cảnh báo (FR-68).
- Lịch sử giá, Cảnh báo giá và chỉ mục tự lưu (FR-16) chỉ bật khi điều khoản của Chương trình không cấm lưu nội dung và giá (FR-85).
- Chương trình không có năng lực deeplink tới trang cụ thể chỉ dẫn được về trang chủ Nhà bán (FR-5, FR-82).''')

R('Lĩnh vực, Nhà bán và Chương trình có vòng đời: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*. Mỗi bản ghi có một checklist sẵn sàng theo research domain (Sản phẩm 3):',
  'Lĩnh vực, Nhà bán và Chương trình có vòng đời: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*; Tạm dừng quay lại được Đang mở. Checklist sẵn sàng theo research domain (Sản phẩm 3) tách theo loại bản ghi; mục in nghiêng ghi loại bản ghi phải đạt mục đó:')
R('''1. Pháp lý Lĩnh vực (Hồ sơ pháp lý, giấy tờ Nhà bán).
2. Chương trình và kênh.
3. Quyền hoàn tiền và bằng chứng.
4. Giới hạn điều khoản khác.
5. Mô hình hoa hồng.
6. Vòng đời và thời gian duyệt.
7. Năng lực dữ liệu.
8. Tracking (Sub_id, postback, MMP).
9. Kiểm thử attribution.
10. Nội dung hiển thị và nhãn.
11. Duyệt mở.''', '''1. Pháp lý Lĩnh vực (Hồ sơ pháp lý, giấy tờ Nhà bán). *Lĩnh vực, Nhà bán.*
2. Chương trình và kênh, gồm quyền truy cập API của tài khoản publisher. *Chương trình.*
3. Quyền hoàn tiền và văn bản cho phép cashback. *Chương trình.*
4. Giới hạn điều khoản khác. *Chương trình.*
5. Mô hình hoa hồng. *Chương trình.*
6. Vòng đời và thời gian duyệt. *Lĩnh vực, Chương trình.*
7. Năng lực dữ liệu. *Chương trình.*
8. Tracking (Sub_id, postback, MMP). *Chương trình.*
9. Kiểm thử attribution. *Nhà bán, theo từng Chương trình.*
10. Nội dung hiển thị và nhãn. *Lĩnh vực, Nhà bán.*
11. Duyệt mở. *Mọi loại.*''')
R('- Không chuyển sang *Đang mở* khi chưa đạt mục 1 và mục 9. Mục 3 chưa có kết quả *Cho phép* thì Chương trình chỉ mở được ở dạng không hoàn tiền (FR-85).',
  '''- Một bản ghi chỉ cần đạt các mục áp cho loại của nó. Lĩnh vực và Nhà bán không chuyển sang *Đang mở* khi chưa đạt mục 1; Nhà bán không chuyển sang *Đang mở* khi chưa đạt mục 9.
- Chương trình chưa có quyền truy cập API (mục 2) thì không mở. Chương trình chưa có văn bản cho phép cashback (mục 3) thì hoàn tiền của Chương trình tắt; Chương trình chỉ mở được ở dạng không hoàn tiền khi đạt điều kiện ở FR-85 (§9.3).''')
R('- Chuyển sang *Đang mở* cần Owner duyệt.', '- Chuyển sang *Đang mở*, kể cả từ *Tạm dừng*, cần Owner duyệt.')
R('- CMS có bảng so sánh các Lĩnh vực và Nhà bán ứng viên theo cùng một bộ tiêu chí: rủi ro pháp lý, Quyền hoàn tiền, đã có Bộ kết nối chưa, năng lực dữ liệu, thời gian duyệt và tiền tệ, đối thủ đã có chưa. Bảng này hỗ trợ Owner chọn thứ tự mở. Hệ thống không cố định thứ tự đó.',
  '''- CMS có bảng so sánh các Lĩnh vực và Nhà bán ứng viên theo cùng một bộ tiêu chí: T1 rủi ro pháp lý; T2 Quyền hoàn tiền; T3 đã có Bộ kết nối chưa; T4 năng lực dữ liệu; T5 thời gian duyệt, tạm giữ, ngưỡng thanh toán và tiền tệ; T6 đối thủ đã có chưa và mức hoàn hiển thị có hấp dẫn không. Ứng viên không qua T1 không được chấm tiếp. Bảng này hỗ trợ Owner chọn thứ tự mở. Hệ thống không cố định thứ tự đó.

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
- Tắt Yêu cầu chi trả không ảnh hưởng tới việc ghi Bút toán. Thành viên thấy thông báo "tạm ngưng nhận Yêu cầu chi trả".
- Tính năng bị tắt không hiện, thay vì hiện rỗng hoặc báo lỗi (như FR-81).
- Công tắc là cơ chế để một phần chưa đạt Điều kiện ra mắt được ra mắt ở trạng thái tắt (§9.3).
- Giới thiệu bạn bè không có công tắc riêng ở bản đầu (quyết định ngày 2026-11-18, §13 Q21).''')

R('- Khi một tích hợp lỗi liên tục quá ngưỡng, hệ thống gửi cảnh báo tới Super Admin và Admin vận hành.',
  '- Khi một tích hợp lỗi liên tục quá ngưỡng (mặc định 5 lần lỗi liên tiếp, hoặc tỉ lệ lỗi trên 20% trong 15 phút `[ASSUMPTION]`), hệ thống gửi cảnh báo tới Super Admin và Admin vận hành.')

block('#### FR-69: Tỉ lệ Hoa hồng và Trần hoa hồng', '### 5.17 Chống gian lận', '''#### FR-69: Giá trị tham số của quy tắc hoa hồng

Hệ thống lưu giá trị tham số của các quy tắc hoa hồng thuộc Chương trình (FR-87), như tỉ lệ Hoa hồng theo Ngành hàng và Sản phẩm, cùng Trần hoa hồng (FR-85). Dữ liệu lấy tự động từ kênh affiliate khi có. Kế toán đề xuất nhập hoặc sửa tay; đây là thay đổi cấu hình tài chính (§4.2).

**Hệ quả (kiểm thử được):**
- Mỗi giá trị lưu nguồn (API hoặc nhập tay), người cập nhật và thời điểm.
- Các giá trị được nhập tay quá 30 ngày được gắn nhãn "cần kiểm tra lại" `[ASSUMPTION]`.

''')

# ---------- §5.17 ----------
block('#### FR-70: Phát hiện tài khoản liên kết', '#### FR-71: Quy tắc bất thường', '''#### FR-70: Phát hiện tài khoản liên kết

Hệ thống phát hiện và gắn cờ các nhóm Thành viên dùng chung Tài khoản nhận tiền, số điện thoại, hoặc dấu vết thiết bị và mạng.

**Hệ quả (kiểm thử được):**
- Cờ có hai mức:
  - **Chặn chi:** trùng Tài khoản nhận tiền hoặc số điện thoại. Yêu cầu chi trả bị chặn cho tới khi Kiểm soát rủi ro xem xét.
  - **Chấm điểm rủi ro:** trùng thiết bị, cùng dải IP, tên chủ tài khoản gần giống, cùng địa chỉ giao hàng nếu kênh affiliate báo. Mức này không chặn chi; chỉ cộng điểm rủi ro và bỏ Thưởng giới thiệu giữa các tài khoản liên quan (FR-39).
- Khi hai Thành viên trùng Tài khoản nhận tiền, chỉ tài khoản khai sau bị chặn chi. Tài khoản khai trước giữ quyền chi trong lúc Kiểm soát rủi ro xem xét.
- Kiểm soát rủi ro xử lý cờ chặn chi trong 3 ngày làm việc `[ASSUMPTION]`. Cờ quá hạn được báo cho Owner.
- Thành viên bị gắn cờ sai gửi được Khiếu nại loại "bị gắn cờ sai" (FR-66).
- Quan hệ giới thiệu giữa các tài khoản liên kết không sinh Thưởng giới thiệu (FR-39).
- Đăng ký mới, hoặc khai Tài khoản nhận tiền, trùng danh sách chặn dạng băm (FR-72) thì bị gắn cờ chặn chi.

''')

R('''Kiểm soát rủi ro cấu hình các quy tắc phát hiện bất thường. Ví dụ:
- số đơn mỗi ngày của một Thành viên vượt ngưỡng;
- tỉ lệ hủy cao;
- nhiều đơn giá trị lớn cùng một Sản phẩm (dấu hiệu mua để bán lại);
- Thưởng giới thiệu tăng đột biến.''',
  '''Kiểm soát rủi ro cấu hình các quy tắc phát hiện bất thường. Bộ quy tắc khởi tạo, với ngưỡng mặc định `[ASSUMPTION]`:
- hơn 10 Đơn ghi nhận trong một ngày của một Thành viên;
- tỉ lệ hủy trên 50%, với từ 10 đơn trong 30 ngày;
- từ 3 đơn cùng một Sản phẩm, mỗi đơn từ 5.000.000đ, trong 7 ngày (dấu hiệu mua để bán lại);
- Thưởng giới thiệu trong tháng gấp 3 lần trung bình của 3 tháng trước;
- Hoa hồng thực tế của một đơn vượt ngưỡng cấu hình của Chương trình (mặc định 500.000đ), hoặc vượt Trần hoa hồng đã khai;
- từ 3 Người được giới thiệu của cùng một Người giới thiệu có cùng dấu vết thiết bị hoặc mạng.''')
R('''- Cảnh báo không tự khóa tài khoản, trừ các quy tắc được đánh dấu "tự khóa".''',
  '''- Cảnh báo không tự khóa tài khoản, trừ các quy tắc được đánh dấu "tự khóa".
- Quy tắc về Hoa hồng vượt ngưỡng gắn cờ đơn cho Kiểm soát rủi ro trước khi Bút toán của đơn khả dụng.''')

block('#### FR-72: Khóa Thành viên', '### 5.18 Báo cáo & Nhật ký kiểm toán', '''#### FR-72: Khóa Thành viên

Kiểm soát rủi ro, Admin vận hành hoặc Chủ hệ thống tạm khóa một Thành viên, kèm lý do. Khóa vĩnh viễn do Kiểm soát rủi ro hoặc Admin vận hành đề xuất, và Owner duyệt.

**Hệ quả (kiểm thử được):**
- Thành viên bị khóa không tạo được Link hoàn tiền mới và không tạo được Yêu cầu chi trả. Thành viên vẫn xem được Sổ hoàn tiền và gửi được Khiếu nại.
- Khi Thành viên bị khóa, mọi Yêu cầu chi trả chưa Đã chuyển của Thành viên đó chuyển sang Cần xác minh lại (FR-29).
- Khóa vĩnh viễn kèm quyết định xử lý Số dư: giữ để chi, hoặc hủy theo điều khoản. Lựa chọn "hủy" chỉ có khi Điều khoản sử dụng đã có điều tương ứng (§13 Q15).
- Tài khoản nhận tiền và số điện thoại của Thành viên bị khóa vĩnh viễn vào danh sách chặn ở dạng băm (FR-70).
- Tài khoản quản trị đã gỡ cờ gian lận của một Thành viên không xác minh được Yêu cầu chi trả kế tiếp của Thành viên đó (§4.2).

''')

# ---------- §5.18 ----------
R('Các vai trò có Quyền xem dashboard với các chỉ số sau, lọc theo Nhà bán, ngành, kênh và khoảng thời gian:',
  'Các vai trò có Quyền xem dashboard với các chỉ số sau, lọc theo Nhà bán, Chương trình, Ngành hàng, kênh truy cập và khoảng thời gian:')
R('- **tổng nghĩa vụ chi trả** (Số dư chờ duyệt + Số dư khả dụng của mọi Thành viên);',
  '- **Phải trả Thành viên:** tổng phần dương của Số dư chờ duyệt, Số dư khả dụng và số đang khóa chi của mọi Thành viên;\n- **Phải thu Thành viên:** tổng các Số dư khả dụng âm, hiện riêng;\n- **Phải thu kênh:** tổng Hoa hồng Đã duyệt mà Chủ hệ thống chưa nhận tiền, theo Chương trình;')
R('''- báo cáo chi trả theo Thành viên, theo tháng và theo năm (họ tên, số tiền, ngày chi);
- báo cáo Hoa hồng theo kênh affiliate;
- báo cáo Bút toán Điều chỉnh.''',
  '''- báo cáo chi trả theo Thành viên, theo tháng và theo năm (tên chủ tài khoản, số tiền, ngày chi);
- báo cáo Hoa hồng theo Chương trình, kèm chênh lệch giữa Hoa hồng ước tính và Hoa hồng thực tế (FR-24);
- báo cáo Bút toán Điều chỉnh và Xóa nợ;
- báo cáo luân chuyển Phải trả Thành viên theo kỳ: đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ;
- tuổi nợ của các Số dư khả dụng âm;
- Phải thu kênh theo Kỳ đối soát (FR-23);
- giá trị Đơn chưa quy được;
- tổn thất: chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả.''')
R('''- xem Tài khoản nhận tiền đầy đủ;
- xuất file có dữ liệu cá nhân.''',
  '''- xem Tài khoản nhận tiền đầy đủ;
- xuất file có dữ liệu cá nhân;
- tải lên và duyệt file đối soát; ghi nhận tiền kênh đã trả cho Kỳ đối soát;
- đổi Tỉ giá quy đổi, bảng ánh xạ trạng thái, quy tắc hoa hồng, Quyền hoàn tiền và các thay đổi cấu hình tài chính khác;
- chạy lại đồng bộ đơn;
- duyệt Xóa nợ; ghi Sự cố chi trả, Chuyển thất bại, Bị hoàn trả; xử lý đối chiếu chi trả (FR-90);
- bật hoặc tắt Công tắc tính năng và chế độ đội nhỏ; Dừng khẩn cấp hoặc Hủy lịch một phiên bản Chính sách.''')

d.save()
