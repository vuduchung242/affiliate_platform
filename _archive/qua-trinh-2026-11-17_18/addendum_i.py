import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
p = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\addendum.md"
s = open(p, encoding='utf-8').read()
i = s.index('## I. Khung đa Lĩnh vực')
new = '''## I. Khung Lĩnh vực động — gợi ý cho kiến trúc (FR-80 đến FR-88, NFR-11)

**Nguyên tắc:** Lĩnh vực, Nhà bán và Chương trình là dữ liệu. Code chỉ biết các khái niệm chung: Hồ sơ Lĩnh vực, Chương trình, giao diện Bộ kết nối, mẫu hoa hồng, Mẫu vòng đời đơn. Không có nhánh code riêng cho một Lĩnh vực cụ thể (kiểu `if linh_vuc == "du_lich"`).

**Mô hình dữ liệu gợi ý**
- `Lĩnh vực` 1—n `Ngành hàng`. `Lĩnh vực` có `Hồ sơ Lĩnh vực` (có phiên bản): lược đồ thuộc tính (JSON Schema hoặc tương đương), tham số giá, Hành động chuyển đổi, Mẫu vòng đời đơn, Hồ sơ pháp lý, mẫu hiển thị.
- `Nhà bán` n—n `Lĩnh vực`. `Nhà bán` 1—n `Chương trình`. `Chương trình` n—1 `Bộ kết nối`.
- `Chương trình` giữ: Quyền hoàn tiền kèm bằng chứng, giới hạn điều khoản, quy tắc hoa hồng (mẫu + tham số, có phiên bản), cookie, tiền tệ, ngưỡng thanh toán, ánh xạ trạng thái, Năng lực.
- `Sản phẩm` lưu thuộc tính chung (tên, ảnh, giá, Nhà bán) ở cột cố định, và thuộc tính theo Lĩnh vực ở trường dạng tài liệu, được kiểm theo lược đồ. Khóa của giá, Lịch sử giá và Cảnh báo giá gồm cả bộ tham số.
- `Đơn ghi nhận` có các mốc ngày chung (đặt, bắt đầu dịch vụ, kết thúc dịch vụ, duyệt, kênh trả), tiền tệ gốc và tỉ giá quy đổi. Lĩnh vực nào dùng mốc nào do Mẫu vòng đời đơn quyết định.

**Giao diện Bộ kết nối**
- Thao tác: `nhận diện link`, `lấy thông tin Sản phẩm`, `tìm kiếm`, `lấy giá theo tham số`, `sinh link`, `lấy Đơn ghi nhận` (kéo / postback / nhập file), `lấy Deal/Voucher`, `lấy xu hướng & media`, `lấy tỉ lệ hoa hồng`, `kiểm tra sức khỏe`.
- Mỗi Bộ kết nối khai báo thao tác nào nó hỗ trợ. Năng lực Chương trình được dựng từ khai báo này, giao với điều khoản của Chương trình.
- Bộ kết nối Mạng affiliate là đòn bẩy lớn nhất: một Bộ kết nối Impact hay Involve Asia mở được rất nhiều Nhà bán ở nhiều Lĩnh vực chỉ bằng cấu hình.
- Bộ kết nối chung (link mẫu có `{sub_id}`, postback có ánh xạ trường, nhập file CSV/Excel, datafeed CSV/XML) phủ các Nhà bán nhỏ hoặc các mạng chưa có API.
- Mỗi Bộ kết nối có bộ kiểm thử hợp đồng, chạy được trên sandbox hoặc trên dữ liệu đã ghi lại.

**Ranh giới code:** chỉ ba việc cần phát hành phiên bản mới: Bộ kết nối cho một API riêng, kiểu dữ liệu hoặc loại tham số mới, mẫu hoa hồng mới (PRD §5.16).

**Đặc điểm các Lĩnh vực đã khảo sát** *(ví dụ để kiểm tra độ tổng quát của khung, theo research domain; không phải danh sách Lĩnh vực của sản phẩm)*
- Du lịch: giá theo bộ tham số (ngày, số khách); hoa hồng duyệt sau ngày dùng dịch vụ (Agoda chỉ trả cho "Materialized Transaction"; ShopBack ghi Trip.com khoảng 120 ngày sau chuyến đi); trả bằng USD; tỉ lệ hủy cao; quy tắc Reselling. Khung xử lý được du lịch thì phần lớn Lĩnh vực khác là trường hợp đơn giản hơn.
- E-learning, SaaS: chỉ khách mới, chỉ kỳ thuê bao đầu, tạm giữ 30–45 ngày, ít datafeed.
- App: sự kiện cài app hoặc sự kiện trong app, đo qua MMP.
- Tài chính, bảo hiểm: trả số tiền cố định theo lead hoặc eKYC; mặc định chặn.
'''
s = s[:i] + new
open(p, 'w', encoding='utf-8').write(s)
print('ok')
