# s7: sửa nhất quán sau các lượt trên
from edlib import Doc

d = Doc("prd.md")

# FR-28: ngưỡng là tham số chi trả (A22)
d.rep(
    "Ngưỡng là quy tắc của Chính sách phí (FR-94); mặc định 50.000đ cho Thành viên",
    "Ngưỡng là tham số chi trả của Chính sách phí (FR-94); mặc định 50.000đ cho Thành viên",
)
d.rep(
    "Ngưỡng tối thiểu là quy tắc của Chính sách phí, đổi qua phê duyệt Chính sách (FR-36, FR-94).",
    "Ngưỡng tối thiểu là tham số chi trả của Chính sách phí, đổi qua phê duyệt Chính sách (FR-36, FR-94).",
)
# Q10 (A22)
d.rep(
    "Ngưỡng và Phí chuyển khoản nay là quy tắc của Chính sách phí, giữ mặc định cũ (FR-94).",
    "Ngưỡng nay là tham số chi trả, và Phí chuyển khoản là quy tắc phí, của Chính sách phí; cả hai giữ mặc định cũ (FR-94).",
)
# FR-75: thao tác mới của Mạng trực tiếp
d.rep(
    "đổi Hạn mức công nợ; hoàn Số dư trả trước; duyệt, khóa Hồ sơ Sale; bật, tắt cờ \"Cho Sale lấy link\"; xuất thông tin cho cơ quan quản lý TMĐT;",
    "đổi Hạn mức công nợ; hoàn Số dư trả trước; nhập và duyệt sao kê tiền vào (FR-117); đảo khớp khoản nạp; mọi bước của Yêu cầu hoàn tiền cho Nhà bán trực tiếp (FR-118); chuyển hình thức thu tiền (FR-119); chấm dứt hợp đồng (FR-120); đổi tài khoản nhận hoàn của Nhà bán; duyệt, khóa Hồ sơ Sale; đổi Hạng sale; xem hoặc đổi Số định danh của Sale; quy lại Đơn tự mua; bật, tắt cờ \"Cho Sale lấy link\"; xuất thông tin cho cơ quan quản lý TMĐT;",
)

d.save()
print("s7 ok")
