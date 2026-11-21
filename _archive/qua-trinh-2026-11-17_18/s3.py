from h import Doc, PRD

d = Doc(PRD)
R = d.r


def block(start, end_marker, new):
    assert d.t.count(start) == 1, start
    i0 = d.t.index(start)
    i1 = d.t.index(end_marker, i0)
    d.t = d.t[:i0] + new + d.t[i1:]
    d.n += 1


# ---------- §5.6 ----------
R('- Hệ thống định kỳ kéo báo cáo đơn từ mọi kênh affiliate, và nhận postback ở kênh nào có hỗ trợ.',
  '- Hệ thống định kỳ kéo báo cáo đơn từ mọi kênh affiliate, và nhận postback đã xác thực ở Chương trình nào có hỗ trợ (FR-86).')
R('''- Với kênh có postback, postback được xử lý ngay. Đồng bộ định kỳ vẫn chạy để bắt đơn bị sót.
- Super Admin hoặc Kế toán chạy lại được việc đồng bộ cho một khoảng thời gian chọn trước.''',
  '''- Với Chương trình có postback, postback đã xác thực (FR-86) được xử lý ngay, và chỉ tạo hoặc cập nhật trạng thái Chờ duyệt (FR-22). Đồng bộ định kỳ vẫn chạy để bắt đơn bị sót.
- Với Chương trình mà postback chưa được xác nhận hoạt động (ví dụ AccessTrade ở VN), đồng bộ định kỳ là đường chính (NFR-2).
- Lời gọi đồng bộ đơn dùng hạn mức riêng, tách khỏi lời gọi của người dùng và lời gọi nền (NFR-10).
- Super Admin hoặc Kế toán chạy lại được việc đồng bộ cho một khoảng thời gian chọn trước. Mỗi lần chạy lại được ghi Nhật ký kiểm toán.''')

block('#### FR-21: Quy đơn về Thành viên', '#### FR-22: Cập nhật Trạng thái đơn', '''#### FR-21: Quy đơn về Thành viên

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

''')

block('#### FR-22: Cập nhật Trạng thái đơn', '#### FR-23: Bảng đối soát', '''#### FR-22: Cập nhật Trạng thái đơn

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

''')

block('#### FR-23: Bảng đối soát', '### 5.7 Sổ hoàn tiền & chi trả', '''#### FR-23: Bảng đối soát và Kỳ đối soát

Kế toán xem bảng đối soát lọc theo Nhà bán, Chương trình, Trạng thái đơn, khoảng thời gian, Thành viên và Sub_id. Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại.

Mỗi lần kênh affiliate thanh toán cho một Chương trình được ghi thành một Kỳ đối soát, gồm: danh sách Đơn ghi nhận, tổng phải thu, số thực nhận, các khoản khấu trừ đã biết (thuế, phí của kênh), và chênh lệch còn lại.

**Hệ quả (kiểm thử được):**
- Xuất được CSV hoặc Excel.
- Kế toán nhập số tiền kênh affiliate thực trả cho một Kỳ đối soát (hoặc lấy từ API), theo tiền tệ gốc. Hệ thống hiện chênh lệch giữa tổng phải thu và số thực nhận, cùng chênh lệch quy đổi tỉ giá.
- Ghi nhận đã nhận tiền cho một Kỳ đối soát cần Kế toán nhập và một tài khoản Owner xác nhận. Đây là sự kiện làm Bút toán đạt Điều kiện khả dụng (FR-25).
- Nhận đủ thì mọi Bút toán của các Đơn ghi nhận Đã duyệt trong kỳ khả dụng. Nhận một phần thì chỉ đơn được kênh xác nhận đã trả mới khả dụng; đơn còn lại giữ ở chờ duyệt và chuyển sang kỳ sau.
- Chênh lệch có mã đơn được xử lý như thu hồi theo đơn (FR-26).
- Chênh lệch không có mã đơn mặc định do Chủ hệ thống chịu và ghi vào tài khoản Tổn thất của Sổ cái Chủ hệ thống. Phần này chỉ được phân bổ cho Thành viên khi Owner duyệt và có căn cứ.
- Chênh lệch vượt ngưỡng phần trăm cấu hình (mặc định 2% `[ASSUMPTION]`) gửi cảnh báo tới Owner và Kế toán.

''')

# ---------- §5.7 ----------
R('- Chủ hệ thống chuyển khoản thủ công từ tài khoản của mình, theo luồng hai bước: Kế toán xác minh → Chủ hệ thống phê duyệt.',
  '- Chủ hệ thống chuyển khoản thủ công từ tài khoản của mình, theo luồng hai bước: Kế toán xác minh → Chủ hệ thống phê duyệt. Lúc chuyển, Kế toán kiểm tên chủ tài khoản ngân hàng trả về. Sau khi chuyển, Kế toán đối chiếu sao kê (FR-90).')

block('#### FR-24: Sinh Bút toán từ Đơn ghi nhận', '#### FR-25: Điều kiện khả dụng', '''#### FR-24: Sinh Bút toán từ Đơn ghi nhận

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
- **Rào chặn tổng chi mỗi đơn:** với mỗi Đơn ghi nhận, tổng Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại (trừ thưởng cố định có ngân sách riêng ở FR-32) không vượt Hoa hồng thực tế của đơn. Phần vượt bị cắt theo thứ tự cấu hình, mặc định cắt Thưởng giới thiệu trước, và việc cắt được ghi lại. Rào chặn không áp cho phiên bản Chính sách được Owner đánh dấu "trợ giá" còn ngân sách (FR-36).

''')

block('#### FR-25: Điều kiện khả dụng', '#### FR-26: Xử lý thu hồi', '''#### FR-25: Điều kiện khả dụng

Bút toán có Đơn ghi nhận nguồn chuyển từ chờ duyệt sang khả dụng khi Chủ hệ thống đã nhận tiền cho Kỳ đối soát chứa đơn đó (FR-23). Đây là Điều kiện khả dụng duy nhất, áp cho mọi Chương trình.

**Hệ quả (kiểm thử được):**
- Bút toán chỉ khả dụng khi đơn nguồn ở Đã duyệt và nằm trong một Kỳ đối soát đã được ghi nhận nhận tiền. Kỳ đối soát nhận một phần thì áp theo FR-23.
- Bút toán Thưởng giới thiệu và Thưởng khuyến mại khả dụng cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn (FR-32, FR-39).
- Bút toán không có Đơn ghi nhận nguồn (ví dụ Điều chỉnh) khả dụng khi được duyệt.
- Không có cấu hình nào cho Bút toán khả dụng trước khi Chủ hệ thống nhận tiền.
- Đơn ghi nhận tạo từ file đối soát tải lên mang nhãn nguồn. Nhãn này hiện khi Kế toán xác minh Yêu cầu chi trả (FR-29, FR-86).

''')

block('#### FR-26: Xử lý thu hồi', '#### FR-27: Trang Sổ hoàn tiền', '''#### FR-26: Xử lý thu hồi và điều chỉnh sau khi khả dụng

Khi Hoa hồng thực tế của một đơn đã có Bút toán khả dụng thay đổi, hệ thống sinh Bút toán riêng cho mỗi lần thay đổi, và lưu giá trị trước và sau:
- **Thu hồi toàn phần:** Bút toán đảo của Bút toán Hoàn tiền đơn.
- **Điều chỉnh một phần:** Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng. Số này âm hoặc dương.

**Hệ quả (kiểm thử được):**
- Bút toán âm được trừ vào Số dư khả dụng.
- Nếu Số dư khả dụng chưa đủ để trừ, Số dư khả dụng được phép âm. Phần âm được bù dần vào các Bút toán khả dụng sau đó, kể cả Thưởng giới thiệu `[ASSUMPTION]`. Số dư chờ duyệt không bị trừ.
- Bút toán Thưởng giới thiệu và Thưởng khuyến mại của đơn bị thu hồi được đảo theo đơn nguồn (FR-32, FR-39).
- Mỗi Chương trình khai thời hạn thu hồi tối đa (FR-85). Thu hồi đến sau hạn này vẫn được ghi ở Sổ cái Chủ hệ thống, nhưng chỉ trừ vào Thành viên khi Owner duyệt.
- Số dư khả dụng âm quá 180 ngày mà không được bù `[ASSUMPTION]` thì vào hàng đợi Xóa nợ. Kế toán đề xuất, Owner duyệt. Bút toán Xóa nợ đưa Số dư khả dụng về 0, và số tiền được ghi vào tài khoản Tổn thất của Sổ cái Chủ hệ thống.
- Thành viên nhận thông báo kèm đơn liên quan.

''')

R('''- Với Bút toán đang chờ duyệt, hệ thống hiện thời gian dự kiến đạt Điều kiện khả dụng, theo kênh affiliate.
- Mọi số tiền hiện bằng đồng, không có số lẻ.''',
  '''- Với Bút toán đang chờ duyệt, hệ thống hiện thời gian dự kiến khả dụng, tính theo Chương trình: Thời gian duyệt dự kiến, chu kỳ và ngưỡng thanh toán của kênh affiliate (FR-85).
- Đã chi hiện kèm phần tách: số đã chuyển, số Khấu trừ thuế, số Phí chuyển khoản.
- Mọi số tiền hiện bằng đồng, không có số lẻ.
- Thành viên xem được danh sách Lượt chuyển đổi và Đơn ghi nhận của mình. Lượt chuyển đổi chưa có Đơn ghi nhận nào mang trạng thái "chưa thấy đơn", kèm thời gian đồng bộ dự kiến.''')

R('''- Mỗi Thành viên có tối đa một Yêu cầu chi trả đang mở.
- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo.
- Hệ thống chặn tạo yêu cầu trong các trường hợp:
  - Tài khoản nhận tiền đang trong thời gian chờ ở FR-3;
  - Thành viên đang bị gắn cờ gian lận;
  - Thành viên đang bị khóa.
- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại.''',
  '''- Mỗi Thành viên có tối đa một Yêu cầu chi trả đang mở.
- Kiểm tra "một yêu cầu đang mở" và khóa số tiền là một thao tác nguyên tử. Thao tác tạo yêu cầu idempotent theo khóa phía client, nên bấm hai lần không tạo hai yêu cầu.
- Số tiền yêu cầu được khóa lại khỏi Số dư khả dụng ngay khi yêu cầu được tạo, bằng Bút toán Khóa chi.
- Yêu cầu chi trả lưu bản sao Tài khoản nhận tiền tại lúc tạo. File chuyển khoản, mã QR (FR-30) và việc kiểm tên (FR-29) dùng bản sao này.
- Hệ thống chặn tạo yêu cầu trong các trường hợp:
  - Thành viên chưa khai Tài khoản nhận tiền (FR-2); hệ thống dẫn tới màn hình khai;
  - Tài khoản nhận tiền đang trong thời gian chờ ở FR-3;
  - Thành viên đang bị gắn cờ gian lận ở mức chặn chi (FR-70);
  - Thành viên đang bị khóa.
- Yêu cầu hiển thị Tài khoản nhận tiền ở dạng che để Thành viên kiểm tra lại, cùng số tiền thực chuyển, Khấu trừ thuế và Phí chuyển khoản nếu có (FR-29, FR-89).
- Ngưỡng tối thiểu là thay đổi cấu hình tài chính (§4.2).''')

block('#### FR-29: Luồng xử lý Yêu cầu chi trả', '#### FR-30: Hỗ trợ chuyển khoản thủ công', '''#### FR-29: Luồng xử lý Yêu cầu chi trả và Lô chi trả

Yêu cầu chi trả có các trạng thái *Mới*, *Đã xác minh*, *Đã phê duyệt*, *Đã chuyển*, *Hoàn tất*, *Bị từ chối*, *Chuyển thất bại*, *Cần xác minh lại*, *Bị hoàn trả* và *Đã hủy*. Các chuyển trạng thái hợp lệ:

| Từ | Đến | Ai thực hiện | Bút toán sinh ra | Thông báo |
|---|---|---|---|---|
| — | Mới | Thành viên (FR-28) | Khóa chi | Thành viên |
| Mới | Đã hủy | Thành viên hủy trước khi xác minh `[ASSUMPTION]` | Bút toán đảo của Khóa chi | Thành viên |
| Mới, Cần xác minh lại | Đã xác minh | Kế toán | — | Thành viên |
| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc | Bút toán đảo của Khóa chi | Thành viên |
| Đã xác minh | Đã phê duyệt | Owner, theo Lô chi trả | — | Thành viên |
| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm "Tên chủ tài khoản không khớp" và "Tài khoản nhận tiền đã thay đổi" (FR-3) | Bút toán đảo của Khóa chi | Thành viên, qua email và kênh thông báo |
| Đã phê duyệt | Đã chuyển | Kế toán, sau khi tên ngân hàng trả về khớp và đã nhập mã giao dịch | Bút toán đảo của Khóa chi; Chi trả; Khấu trừ thuế và Phí chuyển khoản nếu có | Thành viên, kèm mã giao dịch |
| Đã phê duyệt | Chuyển thất bại | Kế toán ghi kèm bằng chứng; một Tài khoản quản trị khác xác nhận | Bút toán đảo của Khóa chi | Thành viên, kèm yêu cầu kiểm tra Tài khoản nhận tiền |
| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống, khi Thành viên có thu hồi, cờ gian lận hoặc bị khóa | — | Kế toán |
| Đã chuyển | Hoàn tất | Hệ thống, khi giao dịch khớp sao kê (FR-90) | — | — |
| Đã chuyển | Bị hoàn trả | Kế toán ghi khi sao kê cho thấy tiền bị trả về (FR-90); một tài khoản khác tài khoản đã ghi Đã chuyển duyệt | Bút toán đảo của Chi trả, Khấu trừ thuế và Phí chuyển khoản | Thành viên |

Lô chi trả có các trạng thái *Đang soạn*, *Chờ phê duyệt*, *Đã phê duyệt* và *Bị trả lại*. Kế toán gom các yêu cầu Đã xác minh vào một Lô chi trả rồi gửi phê duyệt `[ASSUMPTION]`.

**Hệ quả (kiểm thử được):**
- Áp dụng nguyên tắc tách quyền ở §4.2: một Tài khoản quản trị không thực hiện hai bước liên tiếp của cùng một Yêu cầu chi trả.
- **Kiểm tên chủ tài khoản lúc chuyển.** Kế toán nhập tên chủ tài khoản mà ngân hàng trả về khi tạo lệnh chuyển. Hệ thống so tên này, sau khi chuẩn hóa như FR-2, với tên trong bản sao Tài khoản nhận tiền của yêu cầu (FR-28).
  - Khớp thì Kế toán mới đánh dấu được Đã chuyển. Tên ngân hàng trả về được lưu cùng yêu cầu.
  - Không khớp thì Kế toán không chuyển. Yêu cầu chuyển sang *Bị từ chối* với lý do "Tên chủ tài khoản không khớp", số tiền trả về Số dư khả dụng, và Thành viên nhận email cùng thông báo yêu cầu sửa Tài khoản nhận tiền.
  - Đây là biện pháp bù cho việc chưa eKYC (§7).
- Ngay trước khi cho đánh dấu Đã chuyển, hệ thống kiểm tra lại: Số dư khả dụng sau khi trừ yêu cầu không âm, Thành viên không có cờ chặn chi, không bị khóa.
- Mỗi Yêu cầu chi trả sinh tối đa một Bút toán Chi trả. Mã giao dịch ngân hàng là duy nhất trong toàn hệ thống. Đánh dấu lại hoặc nhập trùng trả về kết quả cũ, không sinh Bút toán mới.
- Đánh dấu Chuyển thất bại cần đính kèm bằng chứng (thông báo lỗi hoặc thông báo hoàn tiền của ngân hàng) và cần một Tài khoản quản trị khác tài khoản đã ghi xác nhận.
- Yêu cầu chỉ sang *Hoàn tất* khi giao dịch đã khớp sao kê (FR-90). Không chuyển được một yêu cầu Đã chuyển sang trạng thái thất bại khi chưa đối chiếu sao kê.
- Lỗi chuyển do vận hành (sai người nhận, sai số tiền) được ghi thành Sự cố chi trả, có người chịu trách nhiệm và số tổn thất. Thành viên vẫn được chi đúng số tiền đã yêu cầu. Tiền chi thừa được thu hồi bằng Bút toán Điều chỉnh âm có người duyệt.
- Phí chuyển khoản: nếu Thành viên chịu, phí được trừ bằng Bút toán Phí chuyển khoản và hiện cho Thành viên trước khi gửi yêu cầu; nếu Chủ hệ thống chịu, phí được ghi chi phí ở Sổ cái Chủ hệ thống. Mặc định Chủ hệ thống chịu `[ASSUMPTION]` (§13 Q10).
- Khi yêu cầu chuyển sang Cần xác minh lại, yêu cầu bị gỡ khỏi Lô chi trả, và file hoặc mã QR đã xuất cho yêu cầu đó bị vô hiệu (FR-30).
- Owner phê duyệt từng yêu cầu hoặc cả Lô chi trả, và thấy tổng tiền, số yêu cầu và các cờ của lô. Yêu cầu bị gỡ khỏi lô quay về Đã xác minh. Lô Bị trả lại thì mọi yêu cầu trong lô quay về Đã xác minh.
- Yêu cầu Đã phê duyệt quá 3 ngày làm việc mà chưa chuyển thì Owner nhận cảnh báo `[ASSUMPTION]`.
- Khi xác minh, Kế toán thấy danh sách Bút toán cấu thành số tiền, các cờ rủi ro liên quan, nhãn "tài khoản mới" (FR-3) và nhãn nguồn file đối soát (FR-86).
- Tài khoản quản trị không xác minh, phê duyệt hay ghi chuyển khoản cho Thành viên liên quan tới mình (FR-59).
- Mỗi lần đổi trạng thái gửi thông báo tới Thành viên như cột Thông báo.

''')

block('#### FR-30: Hỗ trợ chuyển khoản thủ công', '#### FR-89: Khấu trừ thuế TNCN khi chi trả', '''#### FR-30: Hỗ trợ chuyển khoản thủ công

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

''')

R('- Yêu cầu chi trả lưu số khấu trừ và phiên bản quy tắc đã áp dụng. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.',
  '''- Yêu cầu chi trả lưu số khấu trừ và phiên bản quy tắc đã áp dụng. File chuyển khoản và mã QR (FR-30) dùng số tiền thực chuyển.
- Khi có khấu trừ, lúc yêu cầu sang Đã chuyển hệ thống sinh hai Bút toán: Chi trả (số thực chuyển) và Khấu trừ thuế. Tổng hai Bút toán bằng số tiền yêu cầu.
- Quy tắc thuế áp theo phiên bản có hiệu lực lúc Owner phê duyệt Lô chi trả. Nếu số khấu trừ khác số Thành viên đã thấy lúc gửi yêu cầu, yêu cầu bị gỡ khỏi lô, chuyển sang Cần xác minh lại, và Thành viên phải xác nhận số mới trước khi Kế toán xác minh lại.''')
R('- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Khi một Thành viên tạo nhiều Yêu cầu chi trả trong cùng ngày mà tổng từ ngưỡng trở lên, Kế toán và Kiểm soát rủi ro nhận cảnh báo `[ASSUMPTION: cách gộp cần kế toán xác nhận]`.',
  '''- Hệ thống không tự chia một Yêu cầu chi trả thành nhiều lệnh dưới ngưỡng. Cửa sổ gộp để tính ngưỡng là tham số: ngày, tuần, tháng hoặc lũy kế năm (mặc định ngày `[ASSUMPTION: cách gộp cần kế toán xác nhận, §13 Q2]`). Khi tổng Yêu cầu chi trả của một Thành viên trong cửa sổ từ ngưỡng trở lên, Kế toán và Kiểm soát rủi ro nhận cảnh báo.
- Thuế đã khấu trừ không hoàn lại khi thu hồi. Thu hồi trừ theo số tiền gộp đã ghi.''')

R('''- FR-74 xuất được danh sách khấu trừ theo tháng và theo năm, phục vụ kê khai và quyết toán.

### 5.8 Dịch vụ chính sách''', '''- FR-74 xuất được danh sách khấu trừ theo tháng và theo năm, phục vụ kê khai và quyết toán.

#### FR-90: Đối chiếu chi trả

Kế toán nhập sao kê của tài khoản ngân hàng chi trả theo kỳ. Hệ thống khớp từng dòng ghi nợ với Yêu cầu chi trả qua mã yêu cầu trong nội dung chuyển khoản (FR-30), rồi báo các trường hợp:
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

### 5.8 Dịch vụ chính sách''')

# ---------- §5.8 ----------
R('- Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách, không viết cứng trong code. Gồm: Tỉ lệ chia, thưởng khuyến mại, Thưởng giới thiệu.',
  '- Mọi quy tắc quyết định tiền ghi cho Thành viên nằm trong Dịch vụ chính sách, không viết cứng trong code. Gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu.')
R('- Đơn luôn áp dụng phiên bản có hiệu lực tại thời điểm đặt đơn.',
  '- Đơn luôn áp dụng phiên bản có hiệu lực tại Thời điểm đặt đơn (§3). Mốc này dùng chung cho Chính sách hoàn tiền, Chính sách giới thiệu và Thưởng khuyến mại.')

block('#### FR-31: Chính sách hoàn tiền', '#### FR-32: Thưởng khuyến mại cho người mua', '''#### FR-31: Chính sách hoàn tiền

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

''')

block('#### FR-32: Thưởng khuyến mại cho người mua', '#### FR-33: Chính sách giới thiệu', '''#### FR-32: Thưởng khuyến mại cho người mua

Quản lý chính sách định nghĩa các quy tắc Thưởng khuyến mại theo kỳ. Thưởng khuyến mại nằm ngoài Tỉ lệ chia; tăng Tỉ lệ chia theo kỳ là việc của lớp theo kỳ ở FR-31 và FR-34. Ví dụ:
- thưởng cố định cho đơn Đã duyệt đầu tiên của Thành viên mới;
- thưởng số tiền cố định cho mỗi đơn từ một giá trị tối thiểu, ở một Ngành hàng, trong một Kỳ hiệu lực.

**Hệ quả (kiểm thử được):**
- Mỗi quy tắc có điều kiện áp dụng (Thành viên mới, Nhà bán, Ngành hàng, giá trị đơn tối thiểu), trần thưởng mỗi Thành viên, và tổng ngân sách.
- Quy tắc áp theo Thời điểm đặt đơn. "Đơn Đã duyệt đầu tiên" hiểu như ở FR-33.
- Ngân sách được giữ chỗ khi sinh Bút toán, và trả lại khi Bút toán bị đảo. Việc kiểm tra và giữ chỗ là nguyên tử, nên nhiều đơn đến cùng lúc không làm vượt ngân sách.
- Khi tổng ngân sách hết, quy tắc tự dừng. Quản lý chính sách nhận thông báo.
- Thưởng khuyến mại sinh Bút toán Thưởng khuyến mại riêng, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt. Bút toán này khả dụng cùng Bút toán nguồn, và bị đảo khi đơn nguồn bị hủy hoặc thu hồi.
- Hoàn tiền dự kiến có cộng Thưởng khuyến mại đang áp dụng, và hiện phần này thành một dòng riêng.
- Thứ tự cộng dồn: Bút toán Hoàn tiền đơn tính theo Tỉ lệ chia của FR-31, rồi Thưởng khuyến mại cộng thêm. Tổng chịu rào chặn của FR-24.

''')

R('  - điều kiện Người được giới thiệu phải là Thành viên mới.',
  '  - điều kiện tùy chọn: đơn của Người được giới thiệu là đơn của khách mới của Nhà bán, nếu kênh affiliate báo được thông tin này.')
R('- Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu `[ASSUMPTION]`.',
  '''- "Đơn Đã duyệt đầu tiên" là đơn có Thời điểm đặt đơn sớm nhất của Người được giới thiệu mà đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi của Chương trình. Mỗi Quan hệ giới thiệu nhận thưởng của quy tắc (a) và (b) tối đa một lần. Đơn đó bị thu hồi thì thưởng bị đảo, và đơn kế tiếp đủ điều kiện được xét.
- Quy tắc áp theo Thời điểm đặt đơn của Người được giới thiệu. Hạn của Quan hệ giới thiệu và trần thưởng mỗi tháng cũng xét theo Thời điểm đặt đơn.
- Thời hạn Quan hệ giới thiệu lấy từ phiên bản Chính sách giới thiệu có hiệu lực lúc Người được giới thiệu đăng ký `[ASSUMPTION]`.
- Thưởng giới thiệu được trích từ phần Chủ hệ thống giữ lại, không làm giảm tiền hoàn của Người được giới thiệu `[ASSUMPTION]`. Khi phần giữ lại của đơn không đủ, rào chặn của FR-24 áp dụng.''')
R('- Quan hệ giới thiệu chỉ có **một cấp**: Người giới thiệu không nhận gì từ người do Người được giới thiệu giới thiệu tiếp `[ASSUMPTION: để tránh dấu hiệu đa cấp theo NĐ 40/2018, xem §7]`.',
  '- Quan hệ giới thiệu chỉ có **một cấp**: Người giới thiệu không nhận gì từ người do Người được giới thiệu giới thiệu tiếp `[ASSUMPTION: để tránh dấu hiệu đa cấp theo NĐ 40/2018, xem §7]`. Rủi ro các quy tắc thưởng theo % vẫn bị coi là đa cấp được ghi ở R-20.')

R('''- Phiên bản đã phê duyệt không sửa được. Muốn thay đổi thì tạo phiên bản mới.
- Tại mọi thời điểm, với mỗi tổ hợp quy tắc, chỉ có một phiên bản đang hiệu lực. Hệ thống chặn phê duyệt các phiên bản có Kỳ hiệu lực chồng lấn mà không có thứ tự ưu tiên rõ ràng.
- Khi một phiên bản theo kỳ hết hiệu lực, phiên bản nền trước đó tự áp dụng lại.
- Thời gian tính theo múi giờ Asia/Ho_Chi_Minh.''',
  '''- Phiên bản đã phê duyệt không sửa được. Muốn thay đổi thì tạo phiên bản mới.
- Mỗi phiên bản thuộc lớp nền hoặc lớp theo kỳ (§3). Tại mọi thời điểm, với mỗi bộ chọn, mỗi lớp chỉ có một quy tắc đang hiệu lực. Hệ thống chặn phê duyệt các phiên bản cùng lớp có Kỳ hiệu lực chồng lấn trên cùng bộ chọn.
- Khi một phiên bản theo kỳ hết hiệu lực, hệ thống dùng lớp nền đang hiệu lực tại thời điểm đó.
- Không phê duyệt được phiên bản có thời điểm bắt đầu ở quá khứ (không hồi tố). Phiên bản đang chờ duyệt mà đã quá thời điểm bắt đầu thì người soạn phải dời thời điểm bắt đầu rồi gửi duyệt lại.
- **Dừng khẩn cấp:** Owner kết thúc ngay Kỳ hiệu lực của một phiên bản đang chạy. Với phiên bản theo kỳ, hệ thống quay về lớp nền; với phiên bản nền, hệ thống quay về phiên bản nền trước đó. Thao tác được ghi Nhật ký kiểm toán và báo cho Quản lý chính sách.
- **Hủy lịch:** Owner hủy một phiên bản Đã lên lịch chưa có hiệu lực.
- Đơn có Thời điểm đặt đơn trong khoảng một phiên bản sai có hiệu lực vẫn giữ Bút toán theo phiên bản đó. Mọi điều chỉnh đi qua Bút toán Điều chỉnh có duyệt.
- Thời gian tính theo múi giờ Asia/Ho_Chi_Minh.''')

R('''- Mô phỏng không sinh Bút toán thật.''',
  '''- Mô phỏng không sinh Bút toán thật.
- Mô phỏng báo mọi tổ hợp quy tắc có tổng tiền ghi cho Thành viên (Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại) lớn hơn Hoa hồng.''')
R('''- Phê duyệt, trả lại, và thời điểm có hiệu lực thực tế đều được ghi vào Nhật ký kiểm toán.''',
  '''- Phê duyệt, trả lại, và thời điểm có hiệu lực thực tế đều được ghi vào Nhật ký kiểm toán.
- Không phê duyệt được phiên bản Chính sách làm phần Chủ hệ thống giữ lại âm ở bất kỳ tổ hợp nào, trừ khi Owner đánh dấu phiên bản đó là "trợ giá" và đặt ngân sách trợ giá. Ngân sách trợ giá hết thì rào chặn của FR-24 áp lại.''')

# ---------- §5.9 ----------
R('- Thưởng giới thiệu được ghi theo Chính sách giới thiệu đang hiệu lực tại thời điểm phát sinh đơn của Người được giới thiệu.',
  '- Thưởng giới thiệu được ghi theo Chính sách giới thiệu đang hiệu lực tại Thời điểm đặt đơn của Người được giới thiệu (§3).')
R('Khi đơn của Người được giới thiệu thỏa một quy tắc của Chính sách giới thiệu, hệ thống sinh Bút toán Thưởng giới thiệu cho Người giới thiệu. Bút toán này theo Trạng thái của đơn nguồn.',
  'Khi đơn của Người được giới thiệu thỏa một quy tắc của Chính sách giới thiệu, hệ thống sinh Bút toán Thưởng giới thiệu cho Người giới thiệu, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt. Bút toán này khả dụng cùng Bút toán nguồn (FR-25).')
R('- Đơn nguồn bị hủy hoặc thu hồi thì Bút toán Thưởng giới thiệu bị hủy hoặc điều chỉnh tương ứng.',
  '- Đơn nguồn bị hủy hoặc thu hồi thì Bút toán Thưởng giới thiệu bị đảo hoặc điều chỉnh tương ứng (FR-26).')

d.save()
