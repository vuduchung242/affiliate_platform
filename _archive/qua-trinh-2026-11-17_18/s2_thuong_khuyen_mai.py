from edlib import Doc

d = Doc("prd.md")

# §3
d.rep(
    "- **Thưởng khuyến mại** — Bút toán ghi cho Thành viên theo một quy tắc khuyến mại của FR-32, ngoài phần Tỉ lệ chia.",
    "- **Thưởng khuyến mại** — Bút toán ghi cho Thành viên theo một quy tắc khuyến mại của FR-32: một số tiền cố định cho mỗi Đơn ghi nhận khớp quy tắc (ví dụ +5.000đ), cộng thêm ngoài phần Tỉ lệ chia. Đây là tiền trợ giá của Chủ hệ thống, nên không bị giới hạn bởi Hoa hồng của đơn (FR-24).\n"
    "- **Trần mỗi đơn** — quy tắc: với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn. Thưởng khuyến mại nằm ngoài trần này (FR-24).",
)

# Matrix: bỏ đánh dấu trợ giá
d.rep(
    "| Phê duyệt Chính sách; Dừng khẩn cấp, Hủy lịch (FR-34); đánh dấu trợ giá (FR-36) |",
    "| Phê duyệt Chính sách; Dừng khẩn cấp, Hủy lịch (FR-34) |",
)

# FR-24 rào chặn -> Trần mỗi đơn
d.rep(
    "- **Rào chặn tổng chi mỗi đơn:** với mỗi Đơn ghi nhận, tổng Hoàn tiền đơn, Thưởng giới thiệu và Thưởng khuyến mại (trừ thưởng cố định có ngân sách riêng ở FR-32) không vượt Hoa hồng thực tế của đơn. Phần vượt bị cắt theo thứ tự cấu hình, mặc định cắt Thưởng giới thiệu trước, và việc cắt được ghi lại. Rào chặn không áp cho phiên bản Chính sách được Owner đánh dấu \"trợ giá\" còn ngân sách (FR-36).",
    "- **Trần mỗi đơn:** với mỗi Đơn ghi nhận, Hoàn tiền đơn cộng Thưởng giới thiệu mặc định không vượt Hoa hồng thực tế của đơn. Phần vượt bị cắt vào Thưởng giới thiệu trước, rồi mới tới Hoàn tiền đơn. Việc cắt được ghi lại trên Bút toán. Thưởng khuyến mại nằm ngoài trần này (FR-32).\n"
    "  - Ví dụ: Hoa hồng thực tế 20.000đ, Tỉ lệ chia 80%, Thưởng giới thiệu theo Chính sách 6.000đ, Thưởng khuyến mại 5.000đ. Hoàn tiền đơn 16.000đ; Thưởng giới thiệu bị cắt còn 4.000đ; Thưởng khuyến mại giữ 5.000đ. Tổng tiền ghi là 25.000đ, trong đó 5.000đ là trợ giá của Chủ hệ thống.",
)

# FR-32 rewrite
d.rep(
    "Quản lý chính sách định nghĩa các quy tắc Thưởng khuyến mại theo kỳ. Thưởng khuyến mại nằm ngoài Tỉ lệ chia; tăng Tỉ lệ chia theo kỳ là việc của lớp theo kỳ ở FR-31 và FR-34. Ví dụ:\n"
    "- thưởng cố định cho đơn Đã duyệt đầu tiên của Thành viên mới;\n"
    "- thưởng số tiền cố định cho mỗi đơn từ một giá trị tối thiểu, ở một Ngành hàng, trong một Kỳ hiệu lực.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Mỗi quy tắc có điều kiện áp dụng (Thành viên mới, Nhà bán, Ngành hàng, giá trị đơn tối thiểu), trần thưởng mỗi Thành viên, và tổng ngân sách.\n"
    "- Quy tắc áp theo Thời điểm đặt đơn. \"Đơn Đã duyệt đầu tiên\" hiểu như ở FR-33.\n"
    "- Ngân sách được giữ chỗ khi sinh Bút toán, và trả lại khi Bút toán bị đảo. Việc kiểm tra và giữ chỗ là nguyên tử, nên nhiều đơn đến cùng lúc không làm vượt ngân sách.\n"
    "- Khi tổng ngân sách hết, quy tắc tự dừng. Quản lý chính sách nhận thông báo.\n"
    "- Thưởng khuyến mại sinh Bút toán Thưởng khuyến mại riêng, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt. Bút toán này khả dụng cùng Bút toán nguồn, và bị đảo khi đơn nguồn bị hủy hoặc thu hồi.\n"
    "- Hoàn tiền dự kiến có cộng Thưởng khuyến mại đang áp dụng, và hiện phần này thành một dòng riêng.\n"
    "- Thứ tự cộng dồn: Bút toán Hoàn tiền đơn tính theo Tỉ lệ chia của FR-31, rồi Thưởng khuyến mại cộng thêm. Tổng chịu rào chặn của FR-24.\n",
    "Quản lý chính sách định nghĩa các quy tắc Thưởng khuyến mại theo đợt. Mỗi quy tắc cho một **số tiền cố định cho mỗi Đơn ghi nhận** khớp quy tắc, trong một Kỳ hiệu lực. Phạm vi áp dụng theo Lĩnh vực, Nhà bán, Ngành hàng hoặc Sản phẩm.\n"
    "\n"
    "Thưởng khuyến mại nằm ngoài Tỉ lệ chia. Khoản này cộng thêm vào việc tăng Tỉ lệ chia trong cùng đợt; tăng Tỉ lệ chia là việc của lớp theo kỳ ở FR-31 và FR-34. Ví dụ đợt 12.12: Tỉ lệ chia của Thời trang trên Shopee tăng từ 70% lên 80%, và mỗi đơn khớp được thêm 5.000đ Thưởng khuyến mại.\n"
    "\n"
    "Thưởng khuyến mại là tiền trợ giá của Chủ hệ thống, nên **không bị giới hạn** bởi Hoa hồng của đơn và nằm ngoài trần mỗi đơn của FR-24.\n"
    "\n"
    "**Hệ quả (kiểm thử được):**\n"
    "- Mỗi quy tắc có: số tiền mỗi đơn; Kỳ hiệu lực; phạm vi (Lĩnh vực, Nhà bán, Ngành hàng hoặc Sản phẩm); điều kiện tùy chọn (chỉ đơn Đã duyệt đầu tiên của Thành viên mới, giá trị đơn tối thiểu); trần thưởng mỗi Thành viên; và tổng ngân sách. Không phê duyệt được quy tắc chưa có tổng ngân sách.\n"
    "- Mỗi Đơn ghi nhận nhận tối đa một Thưởng khuyến mại. Khi nhiều quy tắc cùng khớp, quy tắc có phạm vi cụ thể hơn thắng theo thứ tự ở FR-31. Hai quy tắc cùng cấp cùng khớp một đơn thì phiên bản chứa chúng không phê duyệt được `[ASSUMPTION]`.\n"
    "- Quy tắc áp theo Thời điểm đặt đơn. \"Đơn Đã duyệt đầu tiên\" hiểu như ở FR-33.\n"
    "- Đơn không sinh Bút toán Hoàn tiền đơn (ví dụ Hoa hồng thực tế bằng 0, Ngành hàng bị chặn, Quyền hoàn tiền *Cấm*) thì không nhận Thưởng khuyến mại `[ASSUMPTION]`.\n"
    "- Ngân sách được giữ chỗ khi sinh Bút toán, và trả lại khi Bút toán bị đảo. Việc kiểm tra và giữ chỗ là nguyên tử, nên nhiều đơn đến cùng lúc không làm vượt ngân sách.\n"
    "- Khi tổng ngân sách hết, quy tắc tự dừng. Quản lý chính sách nhận thông báo.\n"
    "- Thưởng khuyến mại sinh Bút toán Thưởng khuyến mại riêng, cùng lúc với Bút toán Hoàn tiền đơn của đơn nguồn, ở trạng thái chờ duyệt.\n"
    "- Bút toán Thưởng khuyến mại chỉ khả dụng cùng lúc với Bút toán Hoàn tiền đơn của đơn đó (FR-25). Đơn bị hủy hoặc bị thu hồi thì Bút toán Thưởng khuyến mại bị đảo theo (FR-24, FR-26). Điều chỉnh một phần Hoa hồng thực tế không đổi Thưởng khuyến mại `[ASSUMPTION]`.\n"
    "- Hoàn tiền dự kiến có cộng Thưởng khuyến mại đang áp dụng, và hiện phần này thành một dòng riêng.\n"
    "- Thứ tự cộng dồn: Bút toán Hoàn tiền đơn tính theo Tỉ lệ chia của FR-31, rồi Thưởng khuyến mại cộng thêm. Chỉ Hoàn tiền đơn và Thưởng giới thiệu chịu trần mỗi đơn của FR-24.\n"
    "- Bút toán Thưởng khuyến mại có bút toán đối ứng ở tài khoản Chi phí thưởng của Sổ cái Chủ hệ thống (NFR-4).\n",
)

# FR-33
d.rep(
    "Khi phần giữ lại của đơn không đủ, rào chặn của FR-24 áp dụng.",
    "Khi phần giữ lại của đơn không đủ, trần mỗi đơn của FR-24 áp dụng: Thưởng giới thiệu bị cắt trước.",
)

# FR-35
d.rep(
    "- Mô phỏng báo mọi tổ hợp quy tắc có tổng tiền ghi cho Thành viên (Hoàn tiền đơn, Thưởng giới thiệu, Thưởng khuyến mại) lớn hơn Hoa hồng.",
    "- Mô phỏng báo mọi tổ hợp quy tắc có Hoàn tiền đơn cộng Thưởng giới thiệu lớn hơn Hoa hồng, tức phần sẽ bị cắt theo trần mỗi đơn (FR-24).\n"
    "- Thưởng khuyến mại hiện thành dòng chi phí trợ giá riêng, kèm tổng ngân sách của quy tắc (FR-32).",
)

# FR-36
d.rep(
    "- Không phê duyệt được phiên bản Chính sách làm phần Chủ hệ thống giữ lại âm ở bất kỳ tổ hợp nào, trừ khi Owner đánh dấu phiên bản đó là \"trợ giá\" và đặt ngân sách trợ giá. Ngân sách trợ giá hết thì rào chặn của FR-24 áp lại.",
    "- Trước Thưởng khuyến mại, phần Chủ hệ thống giữ lại của một đơn không âm, vì trần mỗi đơn của FR-24. Thưởng khuyến mại có thể làm phần giữ lại của một đơn âm. Khoản này bị giới hạn bởi tổng ngân sách của quy tắc (FR-32), và người duyệt thấy tổng ngân sách trước khi phê duyệt.",
)

d.save()
print("s2 ok")
