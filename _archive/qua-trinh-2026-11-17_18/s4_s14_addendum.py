from edlib import Doc

# ================= prd.md §14 =================
d = Doc("prd.md")
d.rep(
    "- FR-3: Thời gian chờ 48 giờ sau khi đổi Tài khoản nhận tiền.\n",
    "- FR-3: Tài khoản nhận tiền đổi trong vòng 48 giờ trước thời điểm chốt thì Kỳ chi trả đó chưa chi tới tài khoản mới.\n",
)
d.rep(
    "- FR-85: Chương trình chưa có Quyền hoàn tiền *Cho phép* vẫn hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn \"chưa có hoàn tiền\", khi có bằng chứng nguồn traffic được phép và Quyền hoàn tiền không phải *Cấm*. Research domain (bước 11) đòi mục 3 của checklist đạt; PRD lệch so với research ở điểm này.\n",
    "- FR-85: Chương trình có Quyền hoàn tiền *Cấm* vẫn mở được ở dạng không hoàn tiền: hiện ở so sánh giá, Deal và Social Publisher với link affiliate thông thường, kèm nhãn \"chưa có hoàn tiền\", khi có bằng chứng nguồn traffic của nền tảng được kênh cho phép. Research domain (bước 11) đòi mục 3 của checklist đạt; PRD lệch so với research ở điểm này.\n",
)
d.rep(
    "- FR-89: Cửa sổ gộp ngưỡng khấu trừ mặc định là ngày; cảnh báo khi tổng Yêu cầu chi trả trong cửa sổ vượt ngưỡng.\n",
    "",
)
d.rep(
    "- FR-5: Bỏ tham số tracking của bên thứ ba mặc định tắt; khi tắt, không sinh Link hoàn tiền từ Link gốc có tham số đó.\n",
    "- FR-5: Khi Admin vận hành tắt việc bỏ tham số tracking của bên thứ ba ở một Chương trình, hệ thống không sinh Link hoàn tiền từ Link gốc có tham số đó.\n",
)
d.rep(
    "- FR-29: Thành viên hủy được yêu cầu khi còn ở Mới; Kế toán gom Lô chi trả; Chủ hệ thống chịu phí chuyển khoản; cảnh báo khi Đã phê duyệt quá 3 ngày làm việc.\n",
    "- FR-29: Kế toán gom Lô chi trả của từng Kỳ chi trả; Chủ hệ thống chịu phí chuyển khoản.\n",
)
tail = "- NFR-13: RPO ≤ 15 phút, RTO ≤ 4 giờ.\n"
assert d.t.endswith(tail)
d.t += (
    "\n"
    "*Bổ sung ngày 2026-11-18, theo bốn quyết định mới của anh (Quyền hoàn tiền, FR-5, Thưởng khuyến mại, Kỳ chi trả):*\n"
    "- §4.2, FR-28: Đổi lịch Kỳ chi trả là thay đổi cấu hình tài chính, cần Owner duyệt.\n"
    "- FR-23: Kế toán nhận nhắc việc ba ngày trước ngày chốt về các Kỳ đối soát đã nhận tiền mà chưa phân bổ xong.\n"
    "- FR-27: Thưởng giới thiệu hiện thành dòng riêng trong lịch sử hoàn tiền theo từng đơn, không hiện chi tiết đơn của Người được giới thiệu.\n"
    "- FR-28: Thời điểm chốt là 23:59:59 ngày chốt. Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới. Ngày chi rơi vào ngày nghỉ thì lùi sang ngày làm việc kế tiếp.\n"
    "- FR-29: Tài khoản nhận tiền bị từ chối vì tên không khớp, hoặc có yêu cầu Chuyển thất bại, mang nhãn \"cần kiểm tra\"; hệ thống không tạo Yêu cầu chi trả tới khi Thành viên sửa hoặc xác nhận lại.\n"
    "- FR-32: Mỗi đơn nhận tối đa một Thưởng khuyến mại, quy tắc có phạm vi cụ thể hơn thắng. Đơn không sinh Bút toán Hoàn tiền đơn thì không nhận Thưởng khuyến mại. Điều chỉnh một phần Hoa hồng thực tế không đổi Thưởng khuyến mại.\n"
    "- SM-4: Mục tiêu ≥ 95% Yêu cầu chi trả được chuyển đúng ngày chi; mẫu số trừ các yêu cầu Bị từ chối hoặc Đã hủy.\n"
)
d.save()

# ================= addendum.md =================
a = Doc("addendum.md")
a.rep(
    "| B13 | Thời điểm khai Tài khoản nhận tiền | Cấu hình \"lúc đăng ký\" (mặc định) hoặc \"trước Yêu cầu chi trả đầu tiên\" | FR-2, FR-28, Q9 |\n",
    "| B13 | Thời điểm khai Tài khoản nhận tiền | Cấu hình \"lúc đăng ký\" (mặc định) hoặc \"trước Yêu cầu chi trả đầu tiên\" | FR-2, FR-28, Q9 |\n"
    "\n"
    "**Quyết định bổ sung ngày 2026-11-18** (sau khi sửa PRD theo review)\n"
    "\n"
    "| Chủ đề | Anh chọn | Thay cho | Chỗ sửa trong PRD |\n"
    "|---|---|---|---|\n"
    "| Quyền hoàn tiền | Không cần văn bản cho phép cashback. Đăng ký được làm affiliate của Chương trình là bật được hoàn tiền: Quyền hoàn tiền mặc định *Cho phép*. Admin vận hành vẫn đặt *Cấm* khi điều khoản cấm rõ. Bằng chứng tùy chọn; trở lại *Cho phép* không cần Owner duyệt; mọi lần đổi ghi Nhật ký kiểm toán. Bỏ trạng thái *Chưa rõ*. Chấp nhận rủi ro Lazada khoản 50 | Phần \"văn bản cashback\" của B4; ĐK-2 bị bỏ | §3, §4.2, FR-7, FR-85, FR-88, FR-75, §7, §9.1, §9.3, R-1, R-15, Q1 |\n"
    "| Link gốc có tracking của bên thứ ba | Bỏ tham số tracking cũ rồi sinh Link hoàn tiền; mặc định bật; Admin vận hành tắt được theo Chương trình | Mặc định tắt chờ văn bản của kênh | FR-5, FR-85, R-1, Q1 |\n"
    "| Thưởng khuyến mại | Số tiền cố định mỗi Đơn ghi nhận (ví dụ +5.000đ), cấu hình theo đợt và phạm vi (Lĩnh vực, Nhà bán, Ngành hàng, Sản phẩm), cộng thêm ngoài việc tăng Tỉ lệ chia. Là tiền trợ giá, không bị giới hạn bởi Hoa hồng. Trần mỗi đơn chỉ áp cho Hoàn tiền đơn cộng Thưởng giới thiệu, cắt Thưởng giới thiệu trước. Bỏ phiên bản Chính sách \"trợ giá\" | Rào chặn tổng chi gồm cả Thưởng khuyến mại, có ngoại lệ \"trợ giá\" | §3, §4.2, FR-24, FR-32, FR-33, FR-35, FR-36 |\n"
    "| Chi trả | Tự động theo Kỳ chi trả tháng: chốt ngày 15, chi ngày 20 (cấu hình được). Hệ thống tự tạo Yêu cầu chi trả cho Thành viên có Số dư khả dụng từ ngưỡng; Thành viên không bấm rút tiền. Bút toán khả dụng khi Kế toán đã đánh dấu đơn là kênh đã trả, theo từng đơn. Trang Sổ hoàn tiền có lịch sử hoàn tiền theo từng đơn | Thành viên tự tạo Yêu cầu chi trả; khả dụng theo cả Kỳ đối soát | §1, §2.3 UJ-1 và UJ-6, §3, §4.1, §4.2, FR-2, FR-3, FR-4, FR-23, FR-25 đến FR-29, FR-57, FR-58, FR-63, FR-70, FR-72, FR-74, FR-89 đến FR-91, NFR-8, NFR-9, §9.3, R-9, R-19, R-22, SM-4, Q2, Q10 |\n",
)
a.rep(
    "| Rút tiền | Yêu cầu chi trả (FR-28, FR-29) |",
    "| Rút tiền | Không có thao tác rút tiền; hệ thống tự tạo Yêu cầu chi trả theo Kỳ chi trả (FR-28, FR-29) |",
)
a.rep(
    "hỏi Shopee bằng văn bản về cashback |",
    "hỏi Shopee bằng văn bản về cashback (không chặn bật hoàn tiền, PRD FR-85) |",
)
a.rep(
    "| 3 | **Văn bản cho phép cashback** của từng Chương trình: văn bản duyệt cashback của Lazada (Điều 50), xác nhận của Shopee và của từng chiến dịch AccessTrade | (FR-85 cho mọi dòng sinh link) | **Chi trả**: chưa có *Cho phép* thì không ghi Bút toán Hoàn tiền đơn cho Chương trình đó | Không chặn sinh link affiliate thông thường. Lazada yêu cầu duyệt rõ ràng [16]. §13 Q1 (chặn ra mắt) |",
    "| 3 | **Rà điều khoản cashback** của từng Chương trình (Lazada khoản 50, Shopee, từng chiến dịch AccessTrade); không bắt buộc văn bản cho phép | (FR-85 cho mọi dòng sinh link) | — : Quyền hoàn tiền mặc định *Cho phép*; chỉ đặt *Cấm* khi điều khoản cấm rõ (FR-85) | Lazada yêu cầu duyệt rõ ràng [16]; anh chấp nhận rủi ro bị thu hồi Hoa hồng (PRD R-1). §13 Q1 không chặn ra mắt |",
)
a.rep(
    "Agoda Partners + khóa API + xác nhận cashback bằng văn bản;",
    "Agoda Partners + khóa API + rà điều khoản cashback;",
)
a.rep(
    "khóa API. Xác nhận cashback bằng văn bản. Agoda yêu cầu",
    "khóa API. Rà điều khoản cashback (đặt *Cấm* nếu cấm rõ, PRD FR-85). Agoda yêu cầu",
)
a.rep(
    "được duyệt vào chương trình Traveloka; xác nhận cashback trong điều khoản ràng buộc",
    "được duyệt vào chương trình Traveloka; rà điều khoản cashback (đặt *Cấm* nếu cấm rõ, PRD FR-85)",
)
a.rep(
    "Quyền hoàn tiền mặc định *Chưa rõ* (FR-85)",
    "Quyền hoàn tiền mặc định *Cho phép*, Admin vận hành đặt *Cấm* khi điều khoản cấm rõ (FR-85)",
)
a.save()
print("s4 ok")
