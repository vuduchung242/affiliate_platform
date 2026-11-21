from h import Doc, PRD

d = Doc(PRD)
R = d.r


def block(start, end_marker, new):
    assert d.t.count(start) == 1, start
    i0 = d.t.index(start)
    i1 = d.t.index(end_marker, i0)
    d.t = d.t[:i0] + new + d.t[i1:]
    d.n += 1


# ---------- §6 NFR ----------
block('- **NFR-1 Hiệu năng:**', '- **NFR-3 Sẵn sàng:**', '''- **NFR-1 Hiệu năng:**
  - Chuyển đổi link (FR-5 đến FR-8): p95 ≤ 3 giây từ lúc dán link tới lúc thẻ tóm tắt hiển thị đủ `[ASSUMPTION]`. Link rút gọn cần trình duyệt headless để giải mã có thể cần ngoại lệ (§13 Q27).
  - Tìm kiếm đa Nhà bán: kết quả đầu tiên p95 ≤ 2 giây; toàn bộ trong ≤ 6 giây hoặc báo quá thời gian cho từng Nhà bán `[ASSUMPTION]`.
  - Trang Deal: tải lần đầu ≤ 2,5 giây trên mạng 4G (tải xuống 10 Mbps, độ trễ 50 ms) `[ASSUMPTION]`.
  - Chuyển giữa các tab chính của web cho Thành viên dưới 300 ms, không tải lại trang `[ASSUMPTION]`.
  - Khi một kênh affiliate hết hạn mức gọi API, lời gọi của người dùng thất bại nhanh trong các ngưỡng trên và hiện "đang bận", không xếp hàng chờ (NFR-10).
- **NFR-2 Độ tươi dữ liệu:**
  - Giá Deal đang hiển thị được kiểm tra lại theo chu kỳ đặt theo Năng lực của Nguồn dữ liệu, mặc định mỗi 15 phút khi hạn mức của nguồn cho phép `[ASSUMPTION]`. Nguồn không đủ hạn mức thì thẻ Deal ghi rõ thời điểm cập nhật (FR-14).
  - Đơn được đồng bộ ít nhất mỗi 2 giờ cho mỗi Chương trình, trong giới hạn tần suất của kênh `[ASSUMPTION]`. Với Chương trình chưa xác nhận postback, đồng bộ định kỳ là đường chính (FR-20).
  - Mọi giá hiển thị đều kèm thời điểm cập nhật.
''')
R('  - Web cho Thành viên đạt 99,5% mỗi tháng.', '  - Web cho Thành viên đạt 99,5% mỗi tháng `[ASSUMPTION]`.')
block('- **NFR-4 Chính xác tiền:**', '- **NFR-5 Bảo mật:**', '''- **NFR-4 Chính xác tiền:**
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
''')
R('''  - Mặc định hiển thị dữ liệu nhạy cảm ở dạng che. Chỉ vai trò có Quyền mới xem được bản đầy đủ, và mỗi lần xem được ghi Nhật ký kiểm toán.''',
  '''  - Mặc định hiển thị dữ liệu nhạy cảm ở dạng che. Chỉ vai trò có Quyền mới xem được bản đầy đủ, và mỗi lần xem được ghi Nhật ký kiểm toán.
  - Mọi postback được xác thực, và mọi file đối soát tải lên phải được một Tài khoản quản trị khác duyệt (FR-86).''')
R('''  - Thiết kế cho 100.000 Thành viên và 50.000 Đơn ghi nhận mỗi tháng trong năm đầu mà không phải thiết kế lại `[ASSUMPTION]`.''',
  '''  - Thiết kế cho 100.000 Thành viên và 50.000 Đơn ghi nhận mỗi tháng trong năm đầu mà không phải thiết kế lại `[ASSUMPTION]`.
  - Tải mục tiêu: 50 yêu cầu mỗi giây trung bình, 300 yêu cầu mỗi giây lúc đỉnh flash sale, 5.000 người dùng đồng thời `[ASSUMPTION]`.''')
R('''  - Múi giờ Asia/Ho_Chi_Minh cho mọi mốc thời gian và Kỳ hiệu lực.''',
  '''  - Múi giờ Asia/Ho_Chi_Minh cho mọi mốc thời gian và Kỳ hiệu lực.
  - Giao diện và nội dung truyền thông không gọi Sổ hoàn tiền là ví, và không dùng các từ "ví", "nạp", "số dư ví". Dùng "Yêu cầu chi trả" thay cho "rút tiền" (§7).''')
block('- **NFR-10 Tuân thủ giới hạn bên ngoài:**', '- **NFR-11 Mở rộng theo Lĩnh vực:**', '''- **NFR-10 Tuân thủ giới hạn bên ngoài:**
  - Hệ thống không bao giờ vượt hạn mức gọi API hay hạn mức đăng bài của hệ thống bên ngoài.
  - Lời gọi tới mỗi kênh affiliate được chia ba loại, mỗi loại có hạn mức riêng: lời gọi của người dùng, lời gọi đồng bộ đơn, lời gọi nền. Thứ tự ưu tiên: sinh link > đồng bộ đơn > làm mới giá > tìm kiếm nền.
  - Chỉ lời gọi nền và lời gọi đồng bộ được xếp hàng khi chạm hạn mức. Lời gọi của người dùng khi hết hạn mức thất bại nhanh trong ngưỡng NFR-1 và hiện "đang bận".
  - Ví dụ: AccessTrade giới hạn 10 request mỗi phút cho mọi loại lời gọi (§4.3). Với kênh cho dựng link theo mẫu, việc sinh link không tốn hạn mức (FR-8).
''')
R('  - Code không chứa tên Lĩnh vực, Nhà bán hay Chương trình nào. Mọi thứ đó là dữ liệu khai báo.',
  '  - Luồng lõi không có nhánh điều kiện theo Lĩnh vực, Nhà bán hay Chương trình. Tên của chúng chỉ xuất hiện trong Bộ kết nối và trong dữ liệu khởi tạo.')
R('''  - Hệ thống chạy ổn với ít nhất 200 Nhà bán đang bật `[ASSUMPTION]`.''',
  '''  - Hệ thống chạy ổn với ít nhất 200 Nhà bán đang bật `[ASSUMPTION]`.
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
  - Hai người sửa cùng một bản ghi thì người lưu sau được báo xung đột và không ghi đè.''')

# ---------- §7 ----------
R('Căn cứ chi tiết nằm ở research §4. Mục này không phải tư vấn pháp lý.',
  'Căn cứ chi tiết nằm ở research D4, D6. Mục này không phải tư vấn pháp lý.')
R('Thiết kế này giảm rủi ro bị coi là ví điện tử theo NĐ 52/2024 [37].',
  'Thiết kế này giảm rủi ro bị coi là ví điện tử theo NĐ 52/2024 [37]. Giao diện và truyền thông không gọi Sổ hoàn tiền là ví (NFR-9).')
R('  - thông báo vi phạm dữ liệu trong 72 giờ [95];', '  - thông báo vi phạm dữ liệu trong 72 giờ [94] (NFR-14);')
R('  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A).',
  '''  - nếu dữ liệu lưu trên cloud ở nước ngoài thì phải làm thêm thủ tục chuyển dữ liệu xuyên biên giới [95]. Cần cân nhắc khi chọn nơi lưu trữ (addendum §A);
  - các bên xử lý dữ liệu ở nước ngoài nhận dữ liệu gắn với Thành viên gồm: nhà cung cấp email, Telegram, dịch vụ Web Push của trình duyệt, nhà cung cấp LLM (chỉ nội dung Bài đăng, không có dữ liệu cá nhân Thành viên, FR-50), và nhà cung cấp cloud nếu đặt ở nước ngoài. Mỗi bên được liệt kê trong Chính sách xử lý dữ liệu cá nhân;
  - thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1).''')
R('  - Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh.',
  '  - Có thông tin định danh của chủ thể vận hành, công khai trên trang tĩnh (FR-63).')
R("`[NOTE FOR PM: rủi ro R-18; xem lại trước khi ra mắt công khai, §13 Q21.]`",
  'Anh cũng quyết định để ngỏ các biện pháp bù (eKYC, công tắc tắt Giới thiệu, phát hiện chia sẻ link). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm là Chủ hệ thống (R-18, §13 Q21). Biện pháp bù đang có là kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển khoản (FR-29).')
R('- **Đa cấp (NĐ 40/2018, sửa bởi NĐ 18/2023).** Quan hệ giới thiệu chỉ một cấp, không thu phí, không dùng điểm hay token (FR-33) [38][39].',
  '- **Đa cấp (NĐ 40/2018, sửa bởi NĐ 18/2023).** Quan hệ giới thiệu chỉ một cấp, không thu phí, không dùng điểm hay token (FR-33) [38][39]. Các quy tắc thưởng theo % của FR-33 vẫn có thể bị lập luận là hai tầng; anh chấp nhận rủi ro này (R-20).')
R('''  - Không dùng "nhất" hay "rẻ nhất" khi không có tài liệu chứng minh (FR-18, FR-51) [41].
  - Mọi Bài đăng có Nhãn bắt buộc (FR-52) [71].
  - Loại các ngành có quy định quảng cáo riêng khỏi Social Publisher (FR-49) [72].
  - Video và ảnh của shop được dùng lại nguyên bản và ghi nguồn (FR-78).''',
  '''  - Không dùng "nhất" hay "rẻ nhất" khi không có tài liệu chứng minh (FR-18, FR-51) [41]. Giao diện không dùng "kịch sàn" hay "nhất" cho Giá sau hoàn. % giảm trên thẻ Deal tính trên giá của Nhà bán, không gộp tiền hoàn (FR-12).
  - Mọi Bài đăng có Nhãn bắt buộc (FR-52) [71].
  - Social Publisher không có danh sách chặn riêng. Mọi Ngành hàng đang có trên nền tảng đều đăng được, kể cả mỹ phẩm, thực phẩm và các nhóm sản phẩm đặc biệt của NĐ 342/2025. Với Ngành hàng có quy định quảng cáo riêng, AI kiểm tra rủi ro và người duyệt nhận cảnh báo, không chặn (FR-49, FR-51) [72]. Anh chấp nhận rủi ro quảng cáo sản phẩm đặc biệt theo Luật Quảng cáo Điều 20 và NĐ 342/2025 (R-24). Ngành hàng bị chặn toàn nền tảng (FR-64) thì không có trên nền tảng, nên cũng không đăng được.
  - Page affiliate có thể bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a: phải kiểm tra advertiser và giấy tờ sản phẩm, và không giới thiệu sản phẩm chưa dùng hoặc chưa hiểu [D-40]. Giảm thiểu bằng mẫu bài review, xác nhận của người viết và cờ "đã dùng Sản phẩm" (FR-50, FR-51); xem R-23, §13 Q11.
  - Video và ảnh của Shop được dùng lại nguyên bản, và caption có dòng ghi nguồn media (FR-78).''')
R('    Anh giữ quyết định dùng lại (2026-11-18). Hệ thống phải tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH, và gắn cờ cảnh báo với Nhà bán đã biết là cấm (FR-78, §13 Q16).',
  '    Anh giữ quyết định dùng lại (2026-11-18), kể cả với Lazada. Biên tập viên tích chọn có dùng media của Shop cho từng Bài đăng hay tự dựng review. Cờ cảnh báo với Nhà bán đã biết là cấm chỉ để thông tin. Hệ thống vẫn tắt được tính năng này theo từng Nhà bán hoặc Kênh MXH (FR-78, §13 Q16).')
R('Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung, và Điều 20 yêu cầu giấy tờ của Nhà bán với sản phẩm đặc biệt [D-40][D-41].',
  'Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung. Điều 20 có hai vế: mọi quảng cáo hoạt động kinh doanh phải có giấy đăng ký kinh doanh của Nhà bán, và sản phẩm đặc biệt phải có giấy chứng nhận (FR-80) [D-40][D-41]. Nguồn [D-40] cần kiểm lại.')
R('  - Lazada yêu cầu cashback phải được duyệt rõ ràng [16]. Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].',
  '  - Lazada yêu cầu cashback phải được duyệt rõ ràng [16]. Shopee có quyền thu hồi Hoa hồng [52]. AccessTrade cấm mua hộ và mua để bán lại [19].\n  - Lazada còn cấm kênh affiliate cấp 2 (khoản 43(11)), cấm lạm dụng cashback (khoản 50A), và cấm sao chép ảnh, logo, nhận diện thương hiệu của Lazada (khoản 59) [16]. Các khoản này nằm trong giới hạn điều khoản của Chương trình Lazada (FR-85).')
R('Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 qua Chính sách.',
  'Cách làm: đổi Quyền hoàn tiền, hoặc đặt Tỉ lệ chia bằng 0 cho Chương trình đó qua Chính sách (FR-31, ví dụ 2).')

# ---------- §8 ----------
R('- **App gốc iOS và Android:** không có trong bản phát hành đầu `[ASSUMPTION: plan chỉ nói mã nguồn "sẵn sàng đóng gói"]`.',
  '- **App gốc iOS và Android:** không có trong bản phát hành đầu `[ASSUMPTION: plan chỉ nói mã nguồn "sẵn sàng đóng gói"]`.\n- **Khung điều hướng chính của web cho Thành viên** (đầu vào cho `bmad-ux`): các tab Dán link, Deal, So sánh, Voucher và Sổ hoàn tiền; trang chủ có banner (FR-63) và Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`. Định hướng cảm giác và phong cách lấy từ plan nằm ở addendum §A.')

# ---------- §9 ----------
R('- Dữ liệu khởi tạo lúc ra mắt: Lĩnh vực TMĐT với bốn Sàn TMĐT (Shopee, TikTok Shop, Lazada, Tiki). Các Lĩnh vực và Nhà bán khác được mở dần qua quy trình FR-88, không cần phát hành phiên bản mới. Mở cái nào trước là quyết định vận hành (§13 Q19).',
  '''- Dữ liệu khởi tạo lúc ra mắt: Lĩnh vực TMĐT với ba Sàn TMĐT (Shopee, TikTok Shop, Lazada). Tiki là Nhà bán ứng viên, chỉ được cấu hình khi có Chương trình (§13 Q5). Các Lĩnh vực và Nhà bán khác được mở dần qua quy trình FR-88, không cần phát hành phiên bản mới. Mở cái nào trước là quyết định vận hành (§13 Q19).
- Lĩnh vực ngoài TMĐT: lúc ra mắt, khung Lĩnh vực động chỉ cần được chứng minh bằng một Lĩnh vực giả lập và dữ liệu thử trong kiểm thử, không mở thật (R-16, UJ-8).
- **Điều kiện tiên quyết theo Chương trình:** quyền truy cập API của tài khoản publisher và văn bản cho phép cashback là điều kiện để mở từng Chương trình (FR-88, §9.3). Khung Lĩnh vực động, luồng lõi và Bộ kết nối chung được xây song song, không chờ các điều kiện này.

**Bộ kết nối trong bản phát hành đầu:**

| Bộ kết nối | Loại | Thao tác FR-86 hỗ trợ | Chương trình dùng |
|---|---|---|---|
| Shopee Affiliate Open API | Riêng | Nhận diện link và lấy thông tin Sản phẩm, tìm kiếm, sinh link, lấy tỉ lệ Hoa hồng, tín hiệu xu hướng, lấy Đơn ghi nhận (kéo theo lịch), kiểm tra sức khỏe và hạn mức | Shopee trực tiếp |
| AccessTrade | Mạng affiliate | Datafeed và feed Sản phẩm, sinh link sub1–sub4, lấy Đơn ghi nhận (kéo theo lịch; postback khi đã xác nhận), coupon, kiểm tra sức khỏe và hạn mức | Lazada và TikTok Shop qua AccessTrade |
| Ecomobi | Mạng affiliate | Sinh link TikTok Shop, lấy Đơn ghi nhận | TikTok Shop qua Ecomobi (dự phòng) |
| Bộ kết nối chung | Chung | Link mẫu, postback có ánh xạ trường, nhập file đối soát, datafeed CSV hoặc XML | Nhà bán nhỏ; Lĩnh vực giả lập trong kiểm thử |
| Involve Asia | Mạng affiliate | Postback có aff_sub1–5 | Dự phòng; xây khi cần thay AccessTrade hoặc Ecomobi `[ASSUMPTION]` |

API của từng Bộ kết nối theo luồng nghiệp vụ nằm ở addendum §J.''')
R('2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối đầu tiên, Dịch vụ chính sách.',
  '2. Khung Lĩnh vực động (Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, Bộ kết nối chung, Thư viện mẫu hoa hồng), các Bộ kết nối ở bảng trên, Dịch vụ chính sách.')
R('Các rủi ro liên quan nằm ở §10, và sẽ quay lại nếu tiến độ hoặc kết quả kiểm thử attribution không đạt.]`',
  'Các rủi ro liên quan nằm ở §10. Phần nào chưa đạt điều kiện thì ra mắt ở trạng thái tắt theo §9.3, không lùi cả bản phát hành.]`')
R('''- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).''',
  '''- Định danh điện tử (eKYC) Thành viên. Theo quyết định của anh, bản đầu chưa làm (§7, R-18).
- Quy trình đồng ý của người giám hộ cho người dùng chưa thành niên. Bản đầu chỉ nhận người từ 18 tuổi (FR-1).

### 9.3 Điều kiện ra mắt

Mọi tính năng vẫn được xây đủ; không tách MVP. Mỗi Điều kiện ra mắt dưới đây gắn với một phạm vi. Điều kiện chưa đạt thì riêng phạm vi đó ra mắt ở trạng thái tắt, bằng Công tắc tính năng (FR-91) hoặc trạng thái của Chương trình và Nhà bán (FR-88). Phần còn lại vẫn ra mắt.

| # | Điều kiện | Phạm vi bị chặn | Người chịu trách nhiệm | Hệ quả khi chưa đạt |
|---|---|---|---|---|
| ĐK-1 | Quyền truy cập API của tài khoản publisher cho Chương trình (Shopee Affiliate Open API, AccessTrade, Ecomobi; R-21) | Từng Chương trình | Chủ hệ thống | Chương trình không mở. Nhà bán không còn Chương trình nào mở thì không hiện (FR-80) |
| ĐK-2 | Văn bản cho phép cashback của Chương trình (§13 Q1; với Lazada là văn bản duyệt theo Điều 50) | Hoàn tiền của từng Chương trình | Chủ hệ thống | Hoàn tiền của Chương trình tắt. Chương trình chỉ mở ở dạng không hoàn tiền nếu đạt điều kiện ở FR-85 |
| ĐK-3 | Bộ kiểm thử attribution đạt (FR-9) | Từng Nhà bán | Admin vận hành | Nhà bán không mở (FR-80, FR-88) |
| ĐK-4 | Tính chất pháp lý và thuế của khoản chi hoàn tiền (§13 Q2), hình thức pháp lý của Chủ hệ thống (§13 Q3) | Chi tiền thật | Chủ hệ thống, với luật sư và kế toán | Đăng ký, Link hoàn tiền và Sổ hoàn tiền vẫn chạy; Yêu cầu chi trả tắt (FR-91) |
| ĐK-5 | Kết luận của kế toán về khấu trừ thuế (§13 Q2) | Khấu trừ thuế (FR-89) | Kế toán | FR-89 giữ trạng thái tắt mặc định |
| ĐK-6 | Phân loại nền tảng theo Luật 122/2025 và đăng ký nếu cần (§13 Q3) | Ra mắt công khai | Chủ hệ thống, với luật sư | Mọi Nhà bán giữ ở Thử nghiệm nội bộ; chỉ Thành viên được chỉ định thấy (FR-88) |
| ĐK-7 | Bộ mẫu kiểm thử ghép nhóm có và SM-8 đạt (§13 Q4) | Ghép nhóm của từng Ngành hàng | Chủ hệ thống giao người lập bộ mẫu | FR-17 chạy chế độ không nhóm; FR-10 và nhãn FR-18 không hiện (FR-19) |
| ĐK-8 | Kết luận về "người có ảnh hưởng" theo Luật Quảng cáo (§13 Q11) | Social Publisher đăng công khai | Chủ hệ thống, với luật sư | Social Publisher chỉ chạy nội bộ: soạn và duyệt, không đăng công khai (FR-91) |
| ĐK-9 | Nguồn Deal được phép (§13 Q8, NFR-12) | Deal tự thu thập của từng Nhà bán | Chủ hệ thống | Deal của Nhà bán đó chỉ gồm Deal nhập tay và % giảm từ feed chính thức (FR-11) |
| ĐK-10 | Diễn tập khôi phục dữ liệu tài chính (NFR-13) `[ASSUMPTION]` | Chi tiền thật | Chủ hệ thống | Yêu cầu chi trả tắt (FR-91) |
| ĐK-11 | Đối chiếu sao kê chạy được với ngân hàng chi trả (FR-90) `[ASSUMPTION]` | Chi tiền thật | Kế toán | Yêu cầu chi trả tắt (FR-91) |

Không thuộc bảng này:
- §13 Q21 (Luật 122/2025 Điều 25): theo quyết định của anh, không chặn ra mắt. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).
- §13 Q16 (quyền dùng lại media của Shop): không chặn ra mắt. Lúc ra mắt, dùng lại media bật cho mọi Nhà bán (FR-78).''')

# ---------- §10 ----------
R('| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, thu hồi Hoa hồng hoặc khóa tài khoản API | Cao | Hỏi bằng văn bản từng chương trình trước khi ra mắt (§13 Q1); tắt hoàn tiền theo từng Nhà bán qua Chính sách (§7); xử lý thu hồi (FR-26) |',
  '| R-1 | Nhà bán hoặc Mạng affiliate không chấp nhận mô hình cashback, hoặc thu hồi Hoa hồng | Cao | Văn bản cho phép cashback là điều kiện mở hoàn tiền của từng Chương trình (§9.3 ĐK-2, §13 Q1); tắt hoàn tiền theo từng Chương trình qua Quyền hoàn tiền hoặc Chính sách (FR-31, FR-85, §7); xử lý thu hồi (FR-26); Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền (FR-25). Rủi ro không được cấp quyền API Shopee tách thành R-21 |')
R('| R-6 | Tiki không có kênh affiliate, nên không hoàn tiền được cho đơn Tiki | Trung bình | Tiki vẫn có trong so sánh giá và Deal. Hoàn tiền Tiki bằng 0 cho tới khi có kênh (§13 Q5) |',
  '| R-6 | Tiki không có kênh affiliate, nên nền tảng không có Tiki lúc ra mắt: không hoàn tiền, không so sánh giá, không Deal cho Tiki | Trung bình | Tiki không có trong dữ liệu khởi tạo. Khi có Chương trình cho Tiki, Tiki được thêm bằng cấu hình qua FR-88, không cần phát hành phiên bản mới (§13 Q5). Không dùng API không chính thức của Tiki (NFR-12) |')
R('| R-9 | Dòng tiền: Chủ hệ thống chi trước khi kênh affiliate trả, hoặc bị thu hồi sau khi đã chi | Trung bình | Điều kiện khả dụng cấu hình được (FR-25); Số dư âm được bù dần (FR-26); dashboard nghĩa vụ chi trả (FR-73) |',
  '| R-9 | Dòng tiền: bị thu hồi sau khi đã chi, hoặc kênh affiliate trả thiếu cho một Kỳ đối soát | Trung bình | Bút toán chỉ khả dụng khi Chủ hệ thống đã nhận tiền cho Kỳ đối soát (FR-23, FR-25); chênh lệch Kỳ đối soát và Xóa nợ ghi vào Tổn thất (FR-23, FR-26); Số dư âm được bù dần (FR-26); dashboard Phải trả và Phải thu (FR-73) |')
R('| Thứ tự phụ thuộc ở §9.1; tắt được từng tính năng theo cấu hình `[ASSUMPTION]` |',
  '| Thứ tự phụ thuộc ở §9.1; Điều kiện ra mắt theo phạm vi (§9.3); Công tắc tính năng (FR-91) |')
R('| R-11 | Tài khoản MXH bị hạ hiển thị hoặc khóa vì đăng tự động | Trung bình | Bắt buộc duyệt bài (FR-54); giới hạn số bài mỗi ngày (FR-55) |',
  '| R-11 | Tài khoản MXH bị hạ hiển thị hoặc khóa vì đăng tự động | Trung bình | Bắt buộc duyệt bài (FR-54); giới hạn số bài mỗi ngày (FR-55) |\n| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18). Các claim sắp đến hạn: [1], [21], [24], [71], [99] | Trung bình | Chạy Refresh trước 2026-12-01, trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |')
R('Research làm mới xác nhận Lazada cấm rõ ràng [16] | Cao | Không chỉnh sửa media, ghi nguồn (FR-78); tắt được theo từng Nhà bán hoặc kênh; gỡ hàng loạt theo media (FR-65); hỏi điều khoản (§13 Q16) |',
  'Research làm mới xác nhận Lazada cấm rõ ràng [16]. Hậu quả lớn nhất là bị đình chỉ cả Chương trình, kéo theo Bút toán chờ duyệt của mọi Thành viên mua qua Chương trình đó | Cao | Không chỉnh sửa media, dòng ghi nguồn trong caption (FR-78); Biên tập viên tích chọn dùng media cho từng Bài đăng; tắt được theo từng Nhà bán hoặc Kênh MXH; gỡ hàng loạt theo media (FR-65); hệ quả khi Chương trình bị Tạm dừng hoặc Đóng (FR-92); hỏi điều khoản (§13 Q16). Lúc ra mắt, dùng lại media bật cả với Lazada theo quyết định của anh |')
R('(Lazada không có lượng bán, Tiki chưa có nguồn) [100]', '(Lazada không có lượng bán) [100]')
R('| Thứ tự phụ thuộc ở §9.1: dựng khung trước, rồi cắm bốn Sàn TMĐT vào như dữ liệu khởi tạo đầu tiên; Bộ kết nối chung giảm số Bộ kết nối phải viết (FR-86) |',
  '| Bộ kết nối chung và lược đồ Lĩnh vực chỉ làm đủ cho TMĐT lúc ra mắt; tính tổng quát được kiểm chứng bằng một Lĩnh vực giả lập trong kiểm thử, không mở thật (§9.1). Không thu hẹp tính năng, chỉ thu hẹp phần kiểm thử lúc ra mắt |')
R('| Anh chấp nhận rủi ro ở bản đầu (§7). Hỏi luật sư (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89] |',
  '| Anh chấp nhận rủi ro ở bản đầu và để ngỏ biện pháp bù (§7). Điều kiện xem lại: khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật; người chịu trách nhiệm: Chủ hệ thống (§13 Q21). Nếu bắt buộc, các phương án: chỉ cấp Link hoàn tiền cho chính người mua, tách Mã giới thiệu khỏi link affiliate, hoặc thêm eKYC [89]. Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản |')
R('''| R-12 | Nguồn research cũ dần: research kỹ thuật còn 12/52 claim lỗi thời, research domain 13/30 (ngày 2026-11-18) | Trung bình | Chạy Refresh trước ra mắt, và mỗi khi có tài khoản publisher mới để đọc điều khoản phải đăng nhập |''',
  '''| R-20 | Quy tắc thưởng giới thiệu theo % (FR-33 quy tắc (b), (c)) bị coi là dấu hiệu đa cấp theo NĐ 40/2018, vì tiền hoàn của người mua cộng thưởng của Người giới thiệu có thể bị lập luận là hai tầng | Trung bình | Anh chấp nhận rủi ro: giữ quy tắc cấu hình theo kỳ, một cấp, không thêm trần, không gửi luật sư (quyết định 2026-11-18). Quan hệ giới thiệu chỉ một cấp, không thu phí (FR-33, §7) |
| R-21 | Shopee không cấp quyền Affiliate Open API cho tài khoản của Chủ hệ thống, hoặc đóng băng hay đưa tài khoản vào blacklist (mã lỗi 10031–10035) | Cao | Quyền API là điều kiện mở Chương trình Shopee (§9.3 ĐK-1); khung và luồng lõi xây song song, không phụ thuộc Shopee (§9.1); phương án dự phòng là Shopee qua Mạng affiliate nếu có; không có đường thay thế bằng cào dữ liệu (NFR-12). Danh mục API ở addendum §J |
| R-22 | Kẻ gian chiếm tài khoản Thành viên rồi đổi Tài khoản nhận tiền để nhận tiền | Cao | OTP qua SMS và thời gian chờ 48 giờ (FR-3); Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền và bị từ chối khi tài khoản đổi (FR-3, FR-28); kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển (FR-29); thông báo bảo mật qua SMS (FR-57) |
| R-23 | Page affiliate bị coi là người có ảnh hưởng theo Luật Quảng cáo 75/2025 Điều 15a, phải chịu thêm nghĩa vụ kiểm tra và không được giới thiệu sản phẩm chưa dùng | Trung bình | Mẫu bài review, xác nhận của người viết, cờ "đã dùng Sản phẩm", cảnh báo của AI kiểm tra rủi ro (FR-50, FR-51); Social Publisher đăng công khai là một Điều kiện ra mắt (§9.3 ĐK-8, §13 Q11) |
| R-24 | Quảng cáo sản phẩm đặc biệt (mỹ phẩm, thực phẩm, các nhóm của NĐ 342/2025) qua Social Publisher khi chưa kiểm giấy tờ của Nhà bán, vi phạm Luật Quảng cáo Điều 20 | Trung bình | Anh chấp nhận rủi ro: Social Publisher không có danh sách chặn riêng (quyết định 2026-11-18). Cảnh báo của AI kiểm tra rủi ro và cảnh báo cho người duyệt (FR-49, FR-51); giấy tờ của Nhà bán lưu ở FR-80; danh sách chặn toàn nền tảng vẫn áp (FR-64) |''')

# ---------- §11 ----------
R('- **SM-3: Tỉ lệ attribution.** Định nghĩa: số đơn có Sub_id Thành viên chia cho số đơn mà Thành viên tự báo (qua Khiếu nại cộng đơn ghi nhận). Mục tiêu ≥ 95%. Đo FR-9, FR-21.',
  '- **SM-3: Tỉ lệ attribution.** Định nghĩa: tỉ lệ đơn thử định kỳ của bộ kiểm thử attribution (FR-9) có Sub_id xuất hiện đúng trong báo cáo của kênh affiliate, theo Nhà bán và trình duyệt. Mục tiêu ≥ 95% cho mỗi Nhà bán. Tỉ lệ Khiếu nại "đơn không được ghi nhận" được theo dõi riêng ở SM-6. Đo FR-9, FR-21.')
R('Research ghi nhận mô hình tốt nhất trên benchmark chỉ đạt 0,64–0,89 F1 trên toàn bộ cặp [104], nên mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp.',
  'Research ghi nhận kết quả trên benchmark tùy biến thể [104]; GPT-4o đạt 81,6–87,1 F1 [103]. Vì vậy mục tiêu này chỉ khả thi khi đặt ngưỡng chặt và chấp nhận độ phủ thấp. Bộ mẫu kiểm thử, người lập và cách lấy mẫu sau khi chạy thật ghi ở FR-19.')
R('- **SM-9: Tỉ lệ Deal sai khi bấm.** Định nghĩa: Deal đã hết hoặc giá lệch quá ngưỡng ở thời điểm người dùng bấm. Mục tiêu ≤ 5%. Đo FR-14.',
  '''- **SM-9: Tỉ lệ Deal sai khi bấm.** Định nghĩa: Deal đã hết hoặc giá lệch quá ngưỡng ở thời điểm người dùng bấm. Mục tiêu ≤ 5%. Đo FR-14.
- **SM-10: Tỉ lệ Lượt chuyển đổi theo bề mặt nguồn:** dán link, Deal, so sánh giá, gợi ý Nhà bán khác, Sản phẩm nổi bật, Bài đăng. Cho biết người dùng có dùng nhiều trụ cột hay không, là luận đề ở §1. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8.
- **SM-11: Tỉ lệ Lượt chuyển đổi → Đơn ghi nhận** theo Nhà bán và trình duyệt. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8, FR-21.''')

# ---------- §12 ----------
R('''- khuyến nghị cắt phạm vi của research mà anh không chọn.''',
  '''- khuyến nghị cắt phạm vi của research mà anh không chọn;
- danh mục API bên ngoài theo luồng nghiệp vụ (§J);
- định hướng cảm giác và phong cách giao diện lấy từ plan (§A);
- bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD, và bảng quyết định của anh sau review ngày 2026-11-18 (§G).''')

# ---------- §13 ----------
R('1. **Điều khoản cashback của Shopee, Lazada, AccessTrade và Ecomobi.** Các chương trình có cho phép chia Hoa hồng cho người mua không? Cần văn bản trước khi ra mắt. *(chặn ra mắt)*',
  '1. **Điều khoản cashback và quyền API của Shopee, Lazada, AccessTrade và Ecomobi.** Các chương trình có cho phép chia Hoa hồng cho người mua không? Tài khoản publisher có được cấp quyền API không? Gộp thêm: danh sách "Hành Vi Bị Cấm" của Shopee affiliate (vị trí đặt link, loại trang), và việc bỏ tham số tracking của publisher khác trong Link gốc (FR-5) có bị coi là chiếm link không. *(điều kiện mở từng Chương trình, §9.3 ĐK-1 và ĐK-2; không chặn xây khung và luồng lõi)* Người chịu trách nhiệm: Chủ hệ thống, hỏi Shopee và từng Mạng affiliate. Xem lại khi có tài khoản publisher, và trước khi bật bỏ tham số tracking ở FR-5.')
R('Cần luật sư hoặc kế toán. *(chặn bật FR-89 và chặn chi tiền thật)*',
  'Gộp thêm: cửa sổ gộp ngưỡng (ngày, tuần, tháng, lũy kế năm; FR-89); cần thông tin định danh nào của người nhận (mã số thuế, CCCD) để kê khai; thời hạn lưu Bút toán, Yêu cầu chi trả và chứng từ chi (dự kiến 10 năm theo luật kế toán; NFR-13). Cần luật sư hoặc kế toán. *(chặn bật FR-89 và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-5)* Người chịu trách nhiệm: kế toán, với luật sư. Xem lại trước khi bật FR-89 và trước khi chốt NFR-13.')
R('3. **Phân loại nền tảng theo Luật 122/2025 và NĐ 248/2026.** Nền tảng có cần pháp nhân và đăng ký không? *(chặn ra mắt)*',
  '3. **Phân loại nền tảng và hình thức pháp lý của Chủ hệ thống.** Nền tảng có cần pháp nhân và đăng ký theo Luật 122/2025 và NĐ 248/2026 không? Research D6 suy luận rằng nền tảng nhiều khả năng không phải "nền tảng tích hợp" theo Điều 3(6). Chủ hệ thống nên là hộ kinh doanh hay công ty, và ngưỡng 1 tỷ đồng/năm theo NĐ 141/2026 [43] áp thế nào? *(chặn ra mắt công khai và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-6)* Người chịu trách nhiệm: luật sư và kế toán. Xem lại trước lần chi tiền thật đầu tiên.')
R('Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn chất lượng Trụ cột 3)*',
  'Còn thiếu: bộ mẫu kiểm thử tiếng Việt để đo SM-8, và danh sách Ngành hàng bật ghép nhóm đầu tiên. *(chặn bật ghép nhóm, §9.3 ĐK-7)* Người chịu trách nhiệm: Chủ hệ thống giao người lập bộ mẫu (FR-19). Xem lại trước khi bật ghép nhóm cho Ngành hàng đầu tiên.')
R('5. **Kênh affiliate cho Tiki năm 2026** (AccessTrade? CityAds?), tỉ lệ Hoa hồng của Tiki.',
  '5. **Kênh affiliate cho Tiki năm 2026** (AccessTrade? CityAds?), tỉ lệ Hoa hồng của Tiki. Tiki chỉ được cấu hình khi có Chương trình (§9.1, R-6).')
R('Phương án khác: bắt buộc trước Yêu cầu chi trả đầu tiên. *(quyết định của anh đang là bắt buộc ngay khi đăng ký)*',
  'Việc bắt buộc này có làm việc đồng ý xử lý dữ liệu nhạy cảm không còn tự nguyện không (FR-1)? *(đã xử lý bằng cấu hình ở FR-2: mặc định bắt buộc lúc đăng ký, đổi được sang "trước Yêu cầu chi trả đầu tiên" mà không cần phát hành phiên bản mới)*')
R('10. **Ngưỡng chi trả tối thiểu, phí chuyển khoản** (ai chịu), tần suất chi (theo yêu cầu hay theo lịch cố định).',
  '10. **Ngưỡng chi trả tối thiểu, phí chuyển khoản** (ai chịu), tần suất chi (theo yêu cầu hay theo lịch cố định). Cách ghi sổ đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Yêu cầu chi trả.')
R('11. **Page affiliate có bị coi là "người có ảnh hưởng"** theo Luật Quảng cáo 75/2025 không.',
  '11. **Page affiliate có bị coi là "người có ảnh hưởng"** theo Luật Quảng cáo 75/2025 không. *(chặn Social Publisher đăng công khai, §9.3 ĐK-8; R-23)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư.')
R('15. **Xử lý Số dư khi khóa vĩnh viễn hoặc khi Thành viên không hoạt động lâu.** Có thời hạn hết hiệu lực của Số dư không?',
  '15. **Xử lý Số dư khi khóa vĩnh viễn hoặc khi Thành viên không hoạt động lâu.** Có thời hạn hết hiệu lực của Số dư không? Gộp thêm: nội dung điều khoản "hủy số dư khi gian lận" và căn cứ của nó; FR-72 chỉ cho chọn "hủy" khi điều khoản đã có. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi công bố Điều khoản sử dụng.')
R('*(anh đã quyết định vẫn bật FR-78; câu trả lời quyết định có tắt theo từng Nhà bán không)*',
  '*(anh đã quyết định vẫn bật FR-78 cho mọi Nhà bán, kể cả Lazada; không chặn ra mắt)*')
R('Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. *(chặn mở từng Chương trình, không chặn xây khung)*',
  'Cần tài khoản publisher rồi chạy `bmad-deep-recon` chế độ Refresh. Gộp thêm: Agoda có thỏa thuận mới hơn bản v.2023 và kênh riêng cho cashback (Rocket Travel) không; Sổ hoàn tiền có bị Agoda coi là e-money theo điều 6.1 không; hoa hồng và quyền cashback của e-learning Việt Nam trên AccessTrade; quy định niêm yết tổng giá vé máy bay; quy định quảng cáo giáo dục (NĐ 04/2021 và dự thảo 2026). *(chặn mở từng Chương trình, không chặn xây khung)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Lĩnh vực Du lịch hoặc Giáo dục (FR-88).')
R('Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API và phải giữ nguyên thứ hạng [D-18][D-19]. Các Nhà bán du lịch khác chưa rõ.',
  'Agoda có API giá theo ngày, nhưng chỉ được so sánh giá qua API, và phải xếp Agoda ít nhất ngang đối thủ có tỉ lệ chuyển đổi tốt nhất [D-18][D-19]. Tài liệu [D-18] là bản v.2023; nguồn cần kiểm lại. Ràng buộc này khai ở FR-85 và áp ở FR-10, FR-17, FR-18. Các Nhà bán du lịch khác chưa rõ.')
R('Cần luật sư. *(không chặn xây dựng; xem lại trước khi ra mắt công khai)*',
  'Gộp thêm: Lazada khoản 43(11) cấm kênh affiliate cấp 2, nên việc Thành viên chia sẻ link cũng là rủi ro điều khoản. Cần luật sư. *(không chặn ra mắt; anh để ngỏ các biện pháp bù như eKYC, tắt Giới thiệu, phát hiện chia sẻ link)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).')
R('[D-49]? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)*',
  '[D-49] (nguồn cần kiểm lại)? Cần luật sư. *(chặn mở Ngành hàng tour trọn gói; FR-64 đang chặn)*\n23. **Mô hình kinh tế đơn vị.** Hoa hồng trung bình mỗi đơn theo Ngành hàng × (1 − Tỉ lệ chia) − thưởng − thuế 5% − tỉ lệ hủy, so với chi phí vận hành (đội, LLM, ZNS, SMS, hạ tầng). Từ đó suy ra SM-1 tối thiểu để SM-2 đạt. Ví dụ: trần khoảng 30.000đ/đơn × 30% giữ lại × 1.000 đơn là dưới 9 triệu đồng mỗi tháng. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt SM-2, và trước khi chốt số người trong đội (§4.2).\n24. **Chốt mục tiêu SM và các giả định mà plan đang ghi như đã chốt.** Ít nhất SM-2 và SM-4; cùng các giá trị 48 giờ (FR-3), 50.000đ (FR-28), 14 ngày và 10% (FR-79), một cấp (FR-33), ba vai trò mới (§4.2), chặn nhóm tài chính (FR-64). Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi viết tiêu chí chấp nhận cho epic tương ứng.\n25. **Đặt đơn thử cho bộ kiểm thử attribution (FR-9) thế nào cho hợp lệ,** khi AccessTrade cấm mua hộ và mua để bán lại [19], và đơn thử có thể bị gắn cờ gian lận. Người chịu trách nhiệm: Chủ hệ thống, hỏi từng Mạng affiliate. Xem lại trước khi chạy bộ kiểm thử FR-9 lần đầu.\n26. **TikTok Shop VN có chính sách đóng băng hoa hồng với nội dung không nguyên bản** như ở Mỹ (6 lần trong 90 ngày) không [87]. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi đăng Bài đăng TikTok dùng media của Shop (FR-78).\n27. **Link rút gọn chuyển hướng thế nào.** `shp.ee`, `vt.tiktok.com`, `s.lazada.vn`, `ti.ki` chuyển hướng ra sao; `vt.tiktok.com` có cần trình duyệt headless không, và nếu cần thì NFR-1 có cần ngoại lệ không. Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi chốt NFR-1 cho FR-5.\n28. **Kênh TikTok Shop trực tiếp và đơn của creator khác.** Có làm kênh TikTok Shop Partner không, và lý do nếu bỏ; đơn từ live hoặc video của creator khác có được quy cho Link hoàn tiền không; Shopee có là Nhà bán ưu tiên khi kiểm thử attribution và khi chọn Ngành hàng bật ghép nhóm không. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi lập kế hoạch Bộ kết nối (§9.1); không chặn khung.')

# ---------- §14 ----------
R('- §2.3: Các hành trình UJ-1 đến UJ-7 do em soạn từ plan, chưa được kể lại từ phiên thật.',
  '- §2.3: Các hành trình UJ-1 đến UJ-8 do em soạn từ plan, chưa được kể lại từ phiên thật.')
R('- §4.1, FR-8: Link Khách bấm mang mã Chủ hệ thống, không có Sub_id, nên Khách không được hoàn tiền.',
  '- §4.1, FR-8: Link Khách bấm mang Sub_id loại khách, không gắn với Thành viên nào, nên Khách không được hoàn tiền.')
R('- FR-1: Đăng nhập Google phải bổ sung số điện thoại trước khi khai Tài khoản nhận tiền.\n- FR-2: Tên chủ tài khoản không khớp họ tên thì Yêu cầu chi trả đầu tiên sang xác minh thủ công.',
  '- FR-1: Thành viên đăng nhập bằng email hoặc Google phải bổ sung số điện thoại trước khi khai Tài khoản nhận tiền.\n- FR-1: Khách xác nhận từ 18 tuổi trở lên khi đăng ký.')
R('- FR-25: Điều kiện khả dụng mặc định là "kênh affiliate đã duyệt".\n', '')
R('- §7: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn.', '- FR-64: Tài chính, bảo hiểm, cho vay, đầu tư mặc định bị chặn.')
R('- FR-79: Thời gian nghỉ đăng lại mặc định 14 ngày; ngưỡng giảm giá để gợi ý lại là 10%.',
  '- FR-79: Thời gian nghỉ đăng lại mặc định 14 ngày; ngưỡng giảm giá để gợi ý lại là 10%; lượng bán tăng từ 100% trong 7 ngày; nhóm 10% Bài đăng có Hoa hồng cao nhất trong 30 ngày; ngưỡng giống caption 80%.')
R('- §10 R-10: Tắt được từng tính năng theo cấu hình.\n', '')
R('- FR-7: Mẫu hoa hồng theo bậc dùng bậc thấp nhất khi ước tính Hoàn tiền dự kiến.',
  '- FR-7: Mẫu theo bậc (M4) và mẫu chỉ khách mới (M6) dùng mức thấp nhất khi ước tính Hoàn tiền dự kiến.')
R('- FR-85: Chương trình chưa có Quyền hoàn tiền *Cho phép* vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền".',
  '- FR-85: Chương trình chưa có Quyền hoàn tiền *Cho phép* vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn "chưa có hoàn tiền", khi có bằng chứng nguồn traffic được phép và Quyền hoàn tiền không phải *Cấm*. Research domain (bước 11) đòi mục 3 của checklist đạt; PRD lệch so với research ở điểm này.')
R('- FR-89: Cảnh báo khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng vượt ngưỡng khấu trừ.',
  '''- FR-89: Cửa sổ gộp ngưỡng khấu trừ mặc định là ngày; cảnh báo khi tổng Yêu cầu chi trả trong cửa sổ vượt ngưỡng.

*Bổ sung ngày 2026-11-18, khi sửa theo review:*
- §4.2: Ngưỡng tự duyệt Điều chỉnh là 200.000đ mỗi Bút toán và 500.000đ cộng dồn 30 ngày, tính riêng cho Điều chỉnh dương và âm.
- §4.2: Cấu hình đội tối thiểu lúc ra mắt là một người giữ hai Tài khoản quản trị (Kế toán và Chủ hệ thống).
- §4.3, FR-87: Chưa tích hợp MMP; mẫu M9 chỉ dùng khi kênh affiliate tự báo sự kiện.
- FR-5: Bỏ tham số tracking của bên thứ ba mặc định tắt; khi tắt, không sinh Link hoàn tiền từ Link gốc có tham số đó.
- FR-7: Thẻ ghi giờ kết thúc mức hoàn khi Kỳ hiệu lực còn dưới 2 giờ.
- FR-9: Chạy lại bộ kiểm thử attribution hằng tháng.
- FR-10, FR-17, FR-18: Cách xử lý Chương trình có ràng buộc xếp hạng khi luật không thực hiện được.
- FR-12: Ngưỡng "Sắp cháy hàng" là 80%.
- FR-14: Ngưỡng lệch giá để ẩn Deal là 5%.
- FR-19: Ngưỡng độ tin cậy 0,90; Sản phẩm nhiều traffic từ 50 lượt xem trong 7 ngày; bộ mẫu tối thiểu 300 cặp mỗi Ngành hàng; lấy mẫu kiểm 50 nhóm mỗi tuần.
- FR-23: Ngưỡng cảnh báo chênh lệch Kỳ đối soát là 2%.
- FR-24: Bút toán của Chương trình trả bằng ngoại tệ chốt tỉ giá tại ngày kênh duyệt đơn.
- FR-26: Số dư âm được bù cả vào Thưởng giới thiệu; số dư âm quá 180 ngày vào hàng đợi Xóa nợ.
- FR-29: Thành viên hủy được yêu cầu khi còn ở Mới; Kế toán gom Lô chi trả; Chủ hệ thống chịu phí chuyển khoản; cảnh báo khi Đã phê duyệt quá 3 ngày làm việc.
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
- NFR-13: RPO ≤ 15 phút, RTO ≤ 4 giờ.''')

d.save()
