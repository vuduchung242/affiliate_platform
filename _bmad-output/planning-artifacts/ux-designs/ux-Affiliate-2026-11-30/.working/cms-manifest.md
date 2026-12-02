# Danh mục màn — CMS nội bộ Mualavui (mã cố định)

File sống: `mockups/mualavui-cms.html`. Nguồn yêu cầu: `.working/extract-cms.md` (S-xx = bề mặt trong bản trích).
Chữ cái mã KHÔNG trùng app Thành viên (A H C D S R L G T B X) để góp ý không nhầm.
Mọi màn vẽ khung máy tính 1440 (CMS ưu tiên máy tính, §8). [D] = màn mẫu đợt 1, chuẩn để chép.
Vai trò: OW Owner · SA Super Admin · AV Admin vận hành · BT Biên tập viên · KT Kế toán · QC Quản lý chính sách · CS CSKH · RR Kiểm soát rủi ro · XB Người xem báo cáo · NB Quản lý Nhà bán trực tiếp · CN Kế toán công nợ.

## Q · Khung chung
- Q01 Đăng nhập + 2FA (Tài khoản quản trị tách khỏi tài khoản Thành viên) — S0.1, FR-59
- Q02 Trang đầu "Việc của tôi" theo vai trò [D] (hàng đợi + cảnh báo của chính tài khoản) — FR-60, §4 extract
- Q03 Hộp cảnh báo & thông báo nội bộ — extract §4.3
- Q04 Tìm nhanh (mã đơn, Thành viên, mã Yêu cầu chi trả, mã GD)
- Q05 Trạng thái chung: không có Quyền · người khác đang nhận việc · xung đột khi lưu · xem dữ liệu đầy đủ (ghi Nhật ký) — NFR-15, NFR-5
- Q06 Kênh nhận cảnh báo của tôi (trong CMS, email, Telegram; chọn loại theo kênh) — memlog 02/12

## N · Nội dung & MXH
- N01 Sản phẩm xu hướng (trang đầu Biên tập viên) [D] — S-A1, UJ-5
- N02 Trình soạn Bài đăng (AI làm mượt, thư viện media, cảnh báo trùng) — S-A3
- N03 AI kiểm tra rủi ro + gửi duyệt (xác nhận trách nhiệm) — S-A4
- N04 Bài đăng — danh sách 9 trạng thái + hàng đợi duyệt (nhận việc) — S-A5
- N05 Duyệt bài — xem trước theo Kênh MXH [D] — S-A5, UJ-5
- N06 Lịch đăng · Đăng ngay · gói TikTok · nhiệm vụ gỡ tay — S-A6
- N07 Báo cáo Bài đăng — S-A7
- N08 Kênh MXH — S-A8
- N09 Phân công Ngành phụ trách & trọng số xu hướng — S-A2

## V · Hiển thị trên app
- V01 Deal (thêm tay, ghim, khung giờ, tự ẩn) — S-B1
- V02 Sản phẩm nổi bật (Phí hiển thị, "Được tài trợ") — S-B3
- V03 Voucher — S-B4
- V04 Banner & chủ đề theo dịp — S-B5, memlog
- V05 Trang tĩnh & FAQ (phiên bản, đồng ý lại) — S-B5
- V06 Đề xuất của Biên tập viên (hàng chờ AV) — extract §4.2
- V07 Ngưỡng hiển thị & đăng bài — S-B2
- V08 Nhóm sản phẩm tương đương — S-B8
- V09 Danh mục cấm & Ngành hàng bị chặn — S-B6
- V10 Yêu cầu gỡ + nhiệm vụ gỡ tay — S-B7

## K · Lĩnh vực – Nhà bán – Chương trình
- K01 Danh mục: Lĩnh vực › Nhà bán › Chương trình (vòng đời) — S-C6
- K02 Hồ sơ Lĩnh vực — S-C1
- K03 Nhà bán — S-C2
- K04 Chương trình (Quyền hoàn tiền, điều khoản, ánh xạ trạng thái, năng lực) — S-C3, S-C5
- K05 Quy tắc hoa hồng M1–M13 (đề xuất → OW duyệt) — S-C4
- K06 Checklist mở 11 mục + duyệt Đang mở — S-C6
- K07 Xác nhận đổi trạng thái + hệ quả — S-C7
- K08 Bảng so sánh ứng viên T1–T6 — S-C6
- K09 Bộ kết nối — S-C8

## O · Đơn & đối soát
- O01 Đơn ghi nhận / bảng đối soát — S-D2
- O02 Chi tiết đơn (lịch sử trạng thái, Lượt chuyển đổi, postback) — S-D2, FR-103
- O03 Kỳ đối soát — S-D3
- O04 File đối soát: tải lên · duyệt — S-D4
- O05 Đơn bất thường (hàng đợi Kế toán) — S-D5
- O06 Nhật ký đồng bộ — S-D1

## P · Chi trả
- P01 Kỳ chi trả — tổng quan (dòng chảy trạng thái) — S-E1..E4
- P02 Hàng đợi xác minh (nhận việc) [D] — S-E1, UJ-6
- P03 Xác minh Yêu cầu chi trả [D] — S-E1, UJ-6
- P04 Lô chi trả — soạn, gửi duyệt — S-E2
- P05 Phê duyệt Lô (Owner) [D] — S-E2, UJ-6
- P06 Chuyển khoản: file + QR, kiểm tên, mã GD [D] — S-E3, UJ-6
- P07 Chuyển thất bại · Bị hoàn trả · Sự cố chi trả — S-E3
- P08 Đối chiếu sao kê + hàng đợi lệch — S-E4
- P09 Điều chỉnh & ghi nhận thủ công — S-E5
- P10 Xóa nợ — S-E6
- P11 Tra cứu Thành viên / Sale (Sổ, đơn, yêu cầu) — S-E7

## Y · Chính sách
- Y01 Chính sách — danh sách & dòng thời gian phiên bản — S-F1
- Y02 Soạn Chính sách hoàn tiền [D] — S-F2, UJ-7
- Y03 Mô phỏng — S-F7, UJ-7
- Y04 Phê duyệt · Dừng khẩn cấp · Hủy lịch — S-F8
- Y05 Thưởng khuyến mại — S-F3
- Y06 Chính sách giới thiệu — S-F4
- Y07 Chính sách phí (7 trường + tham số chi trả) — S-F5
- Y08 Chính sách thuế — S-F6

## U · Khiếu nại
- U01 Hàng đợi Khiếu nại (SLA, nhận việc, định tuyến) — S-G1
- U02 Khiếu nại Thành viên + đề xuất ghi nhận thủ công — S-G1
- U03 Khiếu nại đơn Mạng trực tiếp [D] — S-G1, UJ-11

## F · Rủi ro
- F01 Cảnh báo gian lận — S-H1
- F02 Chi tiết cảnh báo · cờ chặn chi — S-H1, S-H2
- F03 Quy tắc phát hiện — S-H3
- F04 Khóa Thành viên / Sale — S-H4

## M · Mạng trực tiếp
- M01 Nhà bán trực tiếp — sàng lọc & duyệt mở — S-I1
- M02 Hồ sơ Nhà bán trực tiếp — S-I1, S-I10
- M03 Chiến dịch (rà, Nền tảng tạm dừng) — S-I2
- M04 Kiểm tra tích hợp (kết quả 8 bước) — S-I3
- M05 Hồ sơ Sale (duyệt, Hạng sale, khóa) — S-I4
- M06 Giao dịch bù trừ ("Chủ hệ thống chịu X đ") — S-I5
- M07 Tiền vào: sao kê, khớp, hàng đợi — S-I6
- M08 Hóa đơn, công nợ, Hạn mức — S-I7
- M09 Xử lý nợ — S-I7
- M10 Chuyển hình thức · hoàn tiền Nhà bán trực tiếp · chấm dứt — S-I8, S-I9, S-I11
- M11 Xuất cho cơ quan quản lý — S-I12

## Z · Hệ thống
- Z01 Tài khoản quản trị — S-J1
- Z02 Vai trò & Quyền (Quyền duyệt gán được cho mọi Vai trò) — S-J2, memlog 02/12
- Z03 Tích hợp & Nguồn dữ liệu (sức khỏe) — S-J3
- Z04 Công tắc tính năng — S-J4
- Z05 Cấu hình Owner (chế độ đội nhỏ, thời điểm khai) — S-J5
- Z06 Đề xuất thay đổi cấu hình tài chính — S-J6
- Z07 Nhật ký kiểm toán — S-J7

## W · Báo cáo
- W01 Dashboard vận hành — S-K1
- W02 Báo cáo tài chính & thuế (xuất, bảng kê) — S-K2
- W03 Dashboard cho Người xem báo cáo (ẩn dữ liệu cá nhân) — S-K1
