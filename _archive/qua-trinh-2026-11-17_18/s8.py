from h import Doc, PRD
d = Doc(PRD)
R = d.r
R('- **Nguồn dữ liệu** — một kênh cấu hình được', '- **Nguồn dữ liệu** — một nguồn cấu hình được')
R('ngưỡng giá do Thành viên đặt cho một Sản phẩm, kèm kênh nhận thông báo.', 'ngưỡng giá do Thành viên đặt cho một Sản phẩm, kèm kênh thông báo.')
R('lịch sử đăng của Sản phẩm: kênh, ngày, số đơn của bài trước.', 'lịch sử đăng của Sản phẩm: Kênh MXH, ngày, số đơn của bài trước.')
R('"Sản phẩm này đã đăng trên kênh này X ngày trước"', '"Sản phẩm này đã đăng trên Kênh MXH này X ngày trước"')
R('Giá sau hoàn) và một hoặc nhiều kênh nhận thông báo.', 'Giá sau hoàn) và một hoặc nhiều kênh thông báo.')
R('- Thành viên phải liên kết kênh trước khi chọn kênh đó (FR-57).', '- Thành viên phải liên kết kênh thông báo trước khi chọn kênh đó (FR-57).')
R('hệ thống gửi thông báo qua các kênh đã chọn.', 'hệ thống gửi thông báo qua các kênh thông báo đã chọn.')
R('chọn loại thông báo nhận trên từng kênh. SMS', 'chọn loại thông báo nhận trên từng kênh thông báo. SMS')
R('Số Bài đăng mỗi ngày mỗi kênh.** Tối ưu số lượng bài dẫn tới bị coi là spam và bị khóa kênh.', 'Số Bài đăng mỗi ngày mỗi Kênh MXH.** Tối ưu số lượng bài dẫn tới bị coi là spam và bị khóa Kênh MXH.')
R('2. Chương trình và kênh, gồm quyền truy cập API', '2. Chương trình và kênh affiliate, gồm quyền truy cập API')
d.save()
