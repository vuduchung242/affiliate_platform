import sys; sys.path.insert(0, '.')
from common import *
t = load()
E = [
 # §1: broken antecedent "Họ" after the inserted Tiki sentence
 ('Tiki chỉ được thêm khi có Chương trình affiliate (§9.1). Họ thấy sản phẩm', 'Tiki chỉ được thêm khi có Chương trình affiliate (§9.1). Người mua thấy sản phẩm', 1),
 # §3 term Giá gốc
 ('Giá deal kèm mức giảm của Nhà bán so với giá gốc (ví dụ -40%)', 'Giá deal kèm mức giảm của Nhà bán so với Giá gốc (ví dụ -40%)', 1),
 ('là mức giảm của Giá deal so với giá gốc, không gộp tiền hoàn', 'là mức giảm của Giá deal so với Giá gốc, không gộp tiền hoàn', 1),
 ('giá hiện tại (và giá gốc nếu đang giảm)', 'giá hiện tại (và Giá gốc nếu đang giảm)', 1),
 ('Mỗi Deal gồm: Nhà bán, Sản phẩm, giá gốc, Giá deal', 'Mỗi Deal gồm: Nhà bán, Sản phẩm, Giá gốc, Giá deal', 1),
 ('kèm tag % giảm của Nhà bán so với giá gốc.', 'kèm tag % giảm của Nhà bán so với Giá gốc.', 1),
 # UJ-6 double "và"
 ('Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau, và Lan được yêu cầu kiểm tra Tài khoản nhận tiền.', 'Số tiền quay về Số dư khả dụng và đi vào Kỳ chi trả sau. Lan được yêu cầu kiểm tra Tài khoản nhận tiền.', 1),
 # §3 repeated words
 ('cụ thể mà Nhà bán bán:', 'cụ thể mà Nhà bán cung cấp:', 1),
 ('web hoặc PWA mà người dùng dùng để vào nền tảng', 'web hoặc PWA mà người dùng sử dụng để vào nền tảng', 1),
 # "tên ngân hàng trả về" = name returned by the bank (ambiguous)
 ('- Tên ngân hàng trả về không khớp thì Yêu cầu chi trả bị từ chối', '- Tên chủ tài khoản do ngân hàng trả về không khớp thì Yêu cầu chi trả bị từ chối', 1),
 ('Kế toán, sau khi tên ngân hàng trả về khớp và đã nhập mã giao dịch', 'Kế toán, sau khi tên chủ tài khoản do ngân hàng trả về khớp và đã nhập mã giao dịch', 1),
 ('Tên ngân hàng trả về được lưu cùng yêu cầu.', 'Tên chủ tài khoản do ngân hàng trả về được lưu cùng yêu cầu.', 1),
 # FR-3, FR-28 connector
 ('sau thời điểm chốt mà trước khi', 'sau thời điểm chốt nhưng trước khi', 2),
 # FR-82 term
 ('- điều kiện hoàn tiền;\r\n- thời gian duyệt dự kiến;', '- điều kiện hoàn tiền;\r\n- Thời gian duyệt dự kiến;', 1),
 # §5.5
 ('- Bài đã duyệt mới được đăng ngay hoặc lên lịch lên Fan Page Facebook và Instagram Business.', '- Chỉ bài đã duyệt mới được đăng ngay hoặc lên lịch đăng lên Fan Page Facebook và Instagram Business.', 1),
 ('  - giá và Giá sau hoàn;', '  - Giá bán và Giá sau hoàn;', 1),
 ('Admin vận hành gỡ được Bài đăng đã đăng ngay từ CMS.', 'Admin vận hành gỡ được Bài đăng đã đăng, trực tiếp từ CMS.', 1),
 ('Bài đăng đăng tay', 'Bài đăng được đăng tay', 2),
 # FR-26
 ('× Tỉ lệ chia đã áp dụng. Số này âm hoặc dương.', '× Tỉ lệ chia đã áp dụng. Số này có thể âm hoặc dương.', 1),
 # FR-29
 ('Kế toán ghi khi sao kê cho thấy tiền bị trả về (FR-90); một tài khoản khác tài khoản đã ghi Đã chuyển duyệt', 'Kế toán ghi khi sao kê cho thấy tiền bị trả về (FR-90); một tài khoản khác (không phải tài khoản đã ghi Đã chuyển) duyệt', 1),
 ('và cần một Tài khoản quản trị khác tài khoản đã ghi xác nhận.', 'và cần một Tài khoản quản trị khác (không phải tài khoản đã ghi) xác nhận.', 1),
 ('- Yêu cầu Bị từ chối, Đã hủy, Chuyển thất bại hoặc Bị hoàn trả trả số tiền về Số dư khả dụng.', '- Khi yêu cầu Bị từ chối, Đã hủy, Chuyển thất bại hoặc Bị hoàn trả, số tiền trở về Số dư khả dụng.', 1),
 # FR-89
 ('Kỳ hiệu lực và căn cứ. Mặc định của NĐ 253/2026 [44][98].', 'Kỳ hiệu lực và căn cứ. Các giá trị mặc định lấy theo NĐ 253/2026 [44][98].', 1),
 # §5.8
 ('không viết cứng trong code. Gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu.', 'không viết cứng trong code, gồm: Tỉ lệ chia, Thưởng khuyến mại, Thưởng giới thiệu.', 1),
 # FR-32
 ('Thưởng khuyến mại nằm ngoài Tỉ lệ chia. Khoản này cộng thêm vào việc tăng Tỉ lệ chia trong cùng đợt;', 'Thưởng khuyến mại nằm ngoài Tỉ lệ chia. Khoản này được cộng thêm, bên cạnh việc tăng Tỉ lệ chia trong cùng đợt;', 1),
 ('- Mỗi Đơn ghi nhận nhận tối đa một Thưởng khuyến mại.', '- Mỗi Đơn ghi nhận được tối đa một Thưởng khuyến mại.', 1),
 # §3 term Trần tiền ghi mỗi đơn
 ('trần tiền ghi mỗi đơn', 'Trần tiền ghi mỗi đơn', 5),
 # FR-34
 ('- Đơn có Thời điểm đặt đơn trong khoảng một phiên bản sai có hiệu lực vẫn giữ Bút toán theo phiên bản đó.', '- Đơn có Thời điểm đặt đơn rơi vào lúc một phiên bản sai đang có hiệu lực vẫn giữ Bút toán theo phiên bản đó.', 1),
 # FR-36
 ('- Trước Thưởng khuyến mại, phần Chủ hệ thống giữ lại của một đơn không âm,', '- Khi chưa tính Thưởng khuyến mại, phần Chủ hệ thống giữ lại của một đơn không âm,', 1),
 # FR-57 repetition
 ('và chọn loại thông báo nhận trên từng kênh thông báo. SMS', 'và chọn loại thông báo muốn nhận trên từng kênh. SMS', 1),
 # FR-63: no native app (§8)
 ('Thành viên được yêu cầu đồng ý lại ở lần mở app kế tiếp (FR-1).', 'Thành viên được yêu cầu đồng ý lại ở lần truy cập kế tiếp (FR-1).', 1),
 # FR-88
 ('tách theo loại bản ghi; mục in nghiêng ghi loại bản ghi phải đạt mục đó:', 'tách theo loại bản ghi; phần in nghiêng cuối mỗi mục ghi loại bản ghi phải đạt mục đó:', 1),
 # NFR-1
 ('Link rút gọn cần trình duyệt headless để giải mã có thể cần ngoại lệ (§13 Q27).', 'Link rút gọn phải dùng trình duyệt headless để giải mã thì có thể cần ngoại lệ cho ngưỡng này (§13 Q27).', 1),
 # NFR-2 term Giá deal
 ('  - Giá Deal đang hiển thị được kiểm tra lại', '  - Giá deal đang hiển thị được kiểm tra lại', 1),
 # §11
 ('Research ghi nhận kết quả trên benchmark tùy biến thể [104];', 'Research ghi nhận kết quả benchmark thay đổi tùy biến thể [104];', 1),
 ('Cho biết người dùng có dùng nhiều trụ cột hay không, là luận đề ở §1.', 'Chỉ số này cho biết người dùng có dùng nhiều trụ cột hay không, tức luận đề ở §1.', 1),
]
n = 0
for old, new, c in E:
    t = rep(t, old, new, c); n += 1
save(t); print('prose edit rules:', n, 'replacements:', sum(c for _,_,c in E))
