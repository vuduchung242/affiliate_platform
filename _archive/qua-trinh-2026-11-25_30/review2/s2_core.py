# s2: FR ở §5.1 đến §5.18
from edlib import Doc

d = Doc("prd.md")

# ---------- FR-4 (A27) ----------
d.rep(
    "- Số điện thoại và Tài khoản nhận tiền của tài khoản đã xóa mà còn nợ, hoặc của tài khoản đã bị khóa vĩnh viễn, được giữ ở dạng băm để chặn đăng ký lại (FR-72).\n",
    "- Số điện thoại và Tài khoản nhận tiền của tài khoản đã xóa mà còn nợ, hoặc của tài khoản đã bị khóa vĩnh viễn, được giữ ở dạng băm để chặn đăng ký lại (FR-72).\n"
    "- Với Thành viên có Hồ sơ Sale, Sổ nào có Số dư khả dụng âm cũng chặn xóa, và lựa chọn nhận chi cuối hoặc từ bỏ áp riêng cho từng Sổ (FR-100).\n",
)

# ---------- FR-21 (A3) ----------
d.rep(
    "- Với Mạng trực tiếp, Sub_id lấy từ `click_id` hoặc Mã sale trong postback. Đơn có Sub_id loại Sale được quy cho Sale (FR-102, FR-112).\n",
    "- Với Mạng trực tiếp, Sub_id lấy từ `click_id` hoặc Mã sale trong postback. Đơn có Sub_id loại Sale được quy cho Sale (FR-102, FR-112).\n"
    "- Với Chương trình sàn có cờ \"Cho Sale lấy link\" bật, đơn có Sub_id loại Sale được quy cho Sale (FR-113).\n",
)

# ---------- FR-22 (A8, A13, A14, B5) ----------
d.rep(
    "| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận; với Mạng trực tiếp, cả quy tắc gian lận của FR-116 |",
    "| (đơn mới), Chờ duyệt, Đã duyệt | Bị gắn cờ | Kênh affiliate gắn cờ gian lận; với Mạng trực tiếp, cả quy tắc gian lận của FR-116 và báo nghi gian lận của Chủ Nhà bán (FR-106) |",
)
d.rep(
    "| Bị gắn cờ | trạng thái theo kênh | Kiểm soát rủi ro xác nhận gỡ cờ sau khi kênh gỡ cờ |",
    "| Bị gắn cờ | trạng thái theo kênh | Kiểm soát rủi ro xác nhận gỡ cờ sau khi kênh gỡ cờ. Với Mạng trực tiếp, Kiểm soát rủi ro gỡ cờ, không cần kênh; đơn quay về trạng thái trước khi bị gắn cờ (FR-112) |",
)
d.rep(
    "| Chờ duyệt | Đã hủy | Kênh affiliate hủy |",
    "| Chờ duyệt | Đã hủy | Kênh affiliate hủy. Với Mạng trực tiếp, cả đơn từ Mã nhúng chưa được Nhà bán xác nhận ở mốc 90 ngày (FR-105) |",
)
d.rep(
    "| Đã duyệt | Đã duyệt | Kênh affiliate điều chỉnh một phần Hoa hồng thực tế (FR-26) |\n| Đã duyệt | Bị thu hồi | Kênh affiliate thu hồi toàn phần (FR-26) |",
    "| Đã duyệt | Đã duyệt | Kênh affiliate điều chỉnh một phần Hoa hồng thực tế (FR-26). Với Mạng trực tiếp, Giao dịch bù trừ một phần (FR-108) |\n| Đã duyệt | Bị thu hồi | Kênh affiliate thu hồi toàn phần (FR-26). Với Mạng trực tiếp, Giao dịch bù trừ toàn phần (FR-108) |",
)

# ---------- FR-23 (A18) ----------
d.rep(
    "Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại.\n",
    "Bảng có tổng Hoa hồng, tổng phần đã chia cho Thành viên, và tổng phần Chủ hệ thống giữ lại. Với Mạng trực tiếp, bảng có thêm cột Hoa hồng sale và Phí; phần Chủ hệ thống giữ lại tính theo FR-95.\n",
)

# ---------- FR-25 (A1, A4) ----------
d.rep(
    "- Với Mạng trực tiếp, Chủ hệ thống đã nhận tiền cho một đơn khi: đơn đã được trừ đủ khỏi Số dư trả trước lúc Đã duyệt (FR-109), hoặc hóa đơn đối soát chứa đơn đã được ghi nhận là thanh toán (FR-110, FR-111).",
    "- Với Mạng trực tiếp, Chủ hệ thống đã nhận tiền cho một đơn khi: đơn đã được trừ đủ khỏi Số dư trả trước lúc Đã duyệt (FR-109), hoặc phần thanh toán phân bổ cho đơn đã đủ Hoa hồng gốc của đơn (FR-110, FR-111). Khoản nạp và thanh toán chỉ được tính khi file sao kê chứa nó đã được duyệt (FR-117).",
)

# ---------- FR-26 (A28) ----------
d.rep(
    "- **Điều chỉnh một phần:** Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng. Số này có thể âm hoặc dương.\n",
    "- **Điều chỉnh một phần:** Bút toán Điều chỉnh = (Hoa hồng thực tế mới − Hoa hồng thực tế cũ) × Tỉ lệ chia đã áp dụng. Số này có thể âm hoặc dương. Với Sổ hoa hồng sale, công thức ở FR-113 thay cho công thức này.\n",
)

# ---------- FR-27 (A29) ----------
d.rep(
    "Lượt chuyển đổi chưa có Đơn ghi nhận nào mang trạng thái \"chưa thấy đơn\", kèm thời gian đồng bộ dự kiến.\n",
    "Lượt chuyển đổi chưa có Đơn ghi nhận nào mang trạng thái \"chưa thấy đơn\", kèm thời gian đồng bộ dự kiến. Lượt chuyển đổi tới Nhà bán trực tiếp mà đơn đã được quy cho một Sale vì có Mã sale của Sale đó (FR-102) mang trạng thái \"đơn dùng mã giảm giá của người khác, không được hoàn tiền\".\n",
)

# ---------- FR-28 (A44, B4, A27) ----------
d.rep(
    "Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới cho Thành viên đó; số dư được cộng dồn sang kỳ sau `[ASSUMPTION]`.",
    "Yêu cầu của kỳ trước chưa kết thúc thì kỳ này không tạo yêu cầu mới cho Sổ đó; số dư được cộng dồn sang kỳ sau `[ASSUMPTION]`.",
)
d.rep(
    "  - Thành viên đang bị khóa (FR-72);\n  - Công tắc Yêu cầu chi trả đang tắt (FR-91).\n",
    "  - Thành viên đang bị khóa (FR-72);\n"
    "  - Công tắc Yêu cầu chi trả đang tắt (FR-91);\n"
    "  - chỉ với Sổ hoa hồng sale: Sale chưa khai Số định danh của Sale khi tới thời điểm bắt buộc khai (FR-100);\n"
    "  - chỉ với Sổ hoa hồng sale: Hồ sơ Sale đang *Tạm khóa* hoặc *Khóa vĩnh viễn*, trừ lựa chọn \"giữ để chi\" của FR-72.\n"
    "- Với Thành viên có Hồ sơ Sale, mỗi trường hợp trên chặn Sổ nào theo bảng \"sự kiện × Sổ\" ở FR-100.\n",
)

# ---------- FR-29 (A13) ----------
d.rep(
    "| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống, khi Thành viên có thu hồi, cờ gian lận hoặc bị khóa | — | Kế toán |",
    "| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống, khi Thành viên có thu hồi, cờ gian lận hoặc bị khóa; với Sổ hoa hồng sale, cả khi có đơn đang tranh chấp (FR-108) | — | Kế toán |",
)

# ---------- FR-89 (A57, B4) ----------
d.rep(
    "Khi tạo Yêu cầu chi trả, hệ thống áp Chính sách thuế (FR-96) theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, loại Sale trong Hồ sơ Sale với Sổ hoa hồng sale. FR-89 giữ số cũ. Nội dung này thay cho bản \"Khấu trừ thuế TNCN khi chi trả\" có mặc định 10% cho khoản từ 5 triệu đồng/lần (quyết định của anh ngày 2026-11-26).\n",
    "Khi tạo Yêu cầu chi trả, hệ thống áp Chính sách thuế (FR-96) theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, loại Sale trong Hồ sơ Sale với Sổ hoa hồng sale.\n",
)
d.rep(
    "Mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28). Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận.\n",
    "Mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28). Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận, xác định theo Số định danh của Sale trên mọi Sổ của cùng người (FR-96, FR-100).\n",
)
d.rep(
    "- FR-74 xuất được bảng kê chi trả và danh sách khấu trừ theo tháng, theo năm và theo Loại người nhận, phục vụ kê khai và quyết toán.\n",
    "- FR-74 xuất được bảng kê chi trả và danh sách khấu trừ theo tháng, theo năm và theo Loại người nhận, phục vụ kê khai và quyết toán. Bảng kê của Sổ hoa hồng sale ghi Số định danh của Sale (FR-100).\n",
)

# ---------- FR-90 (A2) ----------
d.rep(
    "- Đây là lớp kiểm soát chính của luồng chi trả khi một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống (§4.2).\n",
    "- Đây là lớp kiểm soát chính của luồng chi trả khi một người giữ cả tài khoản Kế toán và tài khoản Chủ hệ thống (§4.2).\n"
    "- Dòng ghi nợ có mã Yêu cầu hoàn tiền cho Nhà bán trực tiếp được khớp với yêu cầu đó theo cùng quy tắc, và đóng được mục như Yêu cầu chi trả (FR-118).\n",
)

# ---------- FR-93 (A22) ----------
d.rep(
    "- Mọi thao tác chọn, ghim, sắp xếp, ẩn đều ghi vào Nhật ký kiểm toán.\n",
    "- Mọi thao tác chọn, ghim, sắp xếp, ẩn đều ghi vào Nhật ký kiểm toán.\n"
    "- Admin vận hành gắn Sản phẩm của Nhà bán trực tiếp có Phí hiển thị nổi bật vào vị trí Sản phẩm nổi bật, kèm Kỳ hiệu lực. Phí hiển thị nổi bật tính theo số ngày Sản phẩm ở vị trí này (FR-94, FR-114).\n",
    count=1,
)

# ---------- FR-94 (A3, A15, A21, A22, A23, A44) ----------
d.rep(
    "- **bên chịu phí:** Nhà bán trực tiếp, Sale, hoặc cả hai. Với sự kiện chi trả, bên chịu còn có thể là Thành viên, để giữ Phí chuyển khoản của FR-29;\n",
    "- **bên chịu phí:** Nhà bán trực tiếp hoặc Sale. Với sự kiện chi trả, bên chịu còn có thể là Thành viên, để giữ Phí chuyển khoản của FR-29. Muốn thu cả hai bên thì khai hai quy tắc;\n",
)
d.rep(
    "- **sự kiện tính phí:** đơn Đã duyệt, nạp tiền, chi trả, định kỳ (hằng tháng), một lần, quá hạn thanh toán, quảng bá;\n",
    "- **sự kiện tính phí:** đơn Đã duyệt, nạp tiền, chi trả, định kỳ (hằng tháng), một lần, quá hạn thanh toán, quảng bá. Sự kiện quảng bá tính theo ngày Sản phẩm ở vị trí Sản phẩm nổi bật (FR-93) `[ASSUMPTION]`;\n",
)
d.rep(
    "- **cơ sở tính:** Hoa hồng gốc, giá trị đơn (GMV, tức Giá trị thuần của đơn), số tiền nạp, số tiền chi;\n",
    "- **cơ sở tính:** Hoa hồng gốc, Giá trị thuần của đơn, Hoa hồng thực tế (với Chương trình sàn, FR-113), số tiền nạp, số tiền chi;\n",
)
d.rep(
    "- **phạm vi**, từ chung tới cụ thể: mặc định → Lĩnh vực → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm → Hạng sale hoặc từng Sale. Quy tắc ở cấp cụ thể hơn thắng;\n",
    "- **phạm vi**, từ chung tới cụ thể. Phí phía Nhà bán: mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp hoặc Hợp đồng đối soát → Ngành hàng → Sản phẩm. Phí phía Sale: mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp → Hạng sale → từng Sale. Quy tắc ở cấp cụ thể hơn thắng. Phí của Nhà bán vì vậy không đổi theo Sale mang đơn về;\n",
)
d.rep(
    "Chính sách phí còn giữ **ngưỡng chi trả** và **Phí chuyển khoản** của mọi Yêu cầu chi trả (FR-28, FR-29). Trước đây hai giá trị này là cấu hình riêng của app hoàn tiền.",
    "Chính sách phí còn giữ **tham số chi trả**: ngưỡng chi trả cho Thành viên và cho Sale (FR-28). Tham số chi trả không phải quy tắc phí và không theo bảy trường trên. **Phí chuyển khoản** của mọi Yêu cầu chi trả là quy tắc phí của sự kiện chi trả (FR-29). Trước đây ngưỡng chi trả và Phí chuyển khoản là cấu hình riêng của app hoàn tiền.",
)
d.rep(
    "| Nhà bán trực tiếp | Phí dịch vụ | đơn Đã duyệt | % Hoa hồng gốc hoặc % GMV; mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở |",
    "| Nhà bán trực tiếp | Phí dịch vụ | đơn Đã duyệt | % Hoa hồng gốc (mặc định) hoặc % Giá trị thuần; mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở |",
)
d.rep(
    "| Sale | Phí nền tảng | đơn Đã duyệt | Trừ vào Hoa hồng gốc khi tính Hoa hồng sale |",
    "| Sale | Phí nền tảng | đơn Đã duyệt | Trừ vào Hoa hồng gốc khi tính Hoa hồng sale; với Chương trình sàn, trừ vào Hoa hồng thực tế (FR-113) |",
)
d.rep(
    "**Biểu phí khởi điểm** `[ASSUMPTION]`, theo research K8 [M-9][M-11][M-12][M-14]: Phí dịch vụ 3% GMV hoặc 20% Hoa hồng gốc; thuê bao 0đ;",
    "**Biểu phí khởi điểm** `[ASSUMPTION]`, theo research K8 [M-9][M-11][M-12][M-14]: Phí dịch vụ 20% Hoa hồng gốc (mặc định), hoặc 3% Giá trị thuần (lựa chọn theo Nhà bán trực tiếp); thuê bao 0đ;",
)
d.rep(
    "- Quy tắc phí thiếu một trong bảy trường thì không lưu được.\n",
    "- Quy tắc phí thiếu một trong bảy trường thì không lưu được. Trường không áp dụng cho sự kiện thì ghi \"không áp dụng\".\n",
)
d.rep(
    "- Quy tắc theo bậc khai các ngưỡng và kỳ tính bậc. Quy tắc kết hợp khai cách kết hợp như mẫu M8 (FR-87).\n- Mức tối thiểu và tối đa áp cho mỗi lần tính. Mức tối thiểu tháng áp ở hóa đơn tháng (FR-111).\n",
    "- Quy tắc theo bậc khai các ngưỡng và kỳ tính bậc. Quy tắc kết hợp khai cách kết hợp như mẫu M8 (FR-87).\n"
    "- Phí theo bậc tính theo sản lượng của kỳ được tính ở hóa đơn đối soát hoặc bảng kê tháng, trên các đơn đã khóa trong kỳ, thành một dòng Phí không gắn đơn. Phí theo bậc không sửa Phí đã chốt trên từng đơn, và không ảnh hưởng Hoa hồng sale đã ghi. Phí theo bậc phía Sale dùng bậc của kỳ trước.\n"
    "- Mức tối thiểu và tối đa áp cho mỗi lần tính. Mức tối thiểu tháng áp ở hóa đơn đối soát hoặc bảng kê tháng (FR-111).\n",
)
d.rep(
    "- Chính sách phí phải có quy tắc ngưỡng chi trả cho Thành viên và cho Sale. Phiên bản thiếu một trong hai không phê duyệt được.\n",
    "- Chính sách phí phải có tham số chi trả cho Thành viên và cho Sale. Phiên bản thiếu một trong hai không phê duyệt được.\n"
    "- Phiên bản làm tăng Phí của Sale hoặc của Nhà bán trực tiếp phải có thời điểm bắt đầu cách thời điểm duyệt ít nhất 7 ngày `[ASSUMPTION]`. Hệ thống tự thông báo cho bên chịu phí.\n"
    "- Chính sách phí là nguồn duy nhất của mức Phí. Ký Hợp đồng đối soát có mức phí riêng thì Quản lý chính sách tạo phiên bản có quy tắc ở phạm vi Nhà bán trực tiếp đó, có hiệu lực từ ngày ký trở đi (FR-110).\n"
    "- Chế độ đội nhỏ không áp cho Chính sách phí (§4.2).\n",
)

# ---------- FR-95 (B2, A20, A3, A28) ----------
d.rep(
    "Khi đơn không có Sale, không có bước 4 và 5. Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT (FR-112).\n",
    "Khi đơn không có Sale, không có bước 4 và 5. Hoa hồng gốc về Chủ hệ thống, rồi Chính sách hoàn tiền chia cho Thành viên như với Sàn TMĐT (FR-112).\n"
    "\n"
    "**Doanh thu của nền tảng** trên mỗi đơn = Tổng Nhà bán trả − Hoa hồng sale. Theo quyết định của anh ngày 2026-11-26 (ghi sổ kiểu Admitad), nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên phần này. Hoa hồng sale là khoản thu để chuyển cho Sale, ghi vào Phải trả Sale (FR-111). Với đơn không có Sale, Hoa hồng gốc thuộc Doanh thu của nền tảng, như Hoa hồng từ kênh affiliate khác `[ASSUMPTION]`.\n",
)
d.rep(
    "- Hoa hồng sale không bao giờ âm. Phí phía Sale tính ra lớn hơn Hoa hồng gốc thì bị cắt bằng Hoa hồng gốc, và việc cắt được ghi lại.\n",
    "- Hoa hồng sale không bao giờ âm. Phí phía Sale tính ra lớn hơn Hoa hồng gốc thì bị cắt bằng Hoa hồng gốc, và việc cắt được ghi lại.\n"
    "- Mọi con số của FR-95 và quy tắc hoa hồng của Chiến dịch là số trước thuế GTGT `[ASSUMPTION]`, cho tới khi có kết quả §9.3 ĐK-13. Thuế GTGT đầu ra chỉ tính trên Doanh thu của nền tảng, không tính trên Hoa hồng sale. Nhà bán trực tiếp trả Tổng Nhà bán trả cộng thuế GTGT này.\n"
    "- Với đơn của Chương trình sàn có Sub_id loại Sale, Hoa hồng sale tính theo FR-113.\n",
)
d.rep(
    "- Cổng Nhà bán hiện Tổng Nhà bán trả của mỗi đơn, tách Hoa hồng gốc và từng Phí. Ví dụ: \"Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ\".\n",
    "- Cổng Nhà bán hiện Tổng Nhà bán trả của mỗi đơn, tách Hoa hồng gốc và từng Phí, và hiện thuế GTGT trên Doanh thu của nền tảng thành dòng riêng. Ví dụ: \"Tổng chi phí đơn này: 60.000đ = hoa hồng 50.000đ + phí dịch vụ 10.000đ, chưa gồm thuế GTGT trên phí\".\n",
)
d.rep(
    "- Mỗi Đơn ghi nhận lưu phiên bản Chính sách phí, phiên bản quy tắc hoa hồng, và bốn con số: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại.\n",
    "- Mỗi Đơn ghi nhận lưu phiên bản Chính sách phí, phiên bản quy tắc hoa hồng, và bốn con số: Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại. Đơn lưu thêm Doanh thu của nền tảng và thuế GTGT đầu ra của đơn.\n",
)
d.rep(
    "  1. **Có Sale:** Hoa hồng gốc 50.000đ; Phí phía Nhà bán 10.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 50.000đ; Thành viên được hoàn 0đ; Chủ hệ thống giữ lại 10.000đ.\n"
    "  2. **Thành viên tự mua qua Link hoàn tiền, không có Sale:** Hoa hồng gốc 50.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 0đ; Hoàn tiền đơn 35.000đ; Chủ hệ thống giữ lại 25.000đ.\n"
    "  3. **Như ví dụ 1, nhưng Phí dịch vụ là 3% GMV:** Phí phía Nhà bán 15.000đ; Tổng Nhà bán trả 65.000đ; Sale nhận 50.000đ; Chủ hệ thống giữ lại 15.000đ.\n",
    "  1. **Có Sale:** Hoa hồng gốc 50.000đ; Phí phía Nhà bán 10.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 50.000đ; Thành viên được hoàn 0đ; Chủ hệ thống giữ lại 10.000đ. Doanh thu của nền tảng 10.000đ; 50.000đ ghi vào Phải trả Sale.\n"
    "  2. **Thành viên tự mua qua Link hoàn tiền, không có Sale:** Hoa hồng gốc 50.000đ; Tổng Nhà bán trả 60.000đ; Sale nhận 0đ; Hoàn tiền đơn 35.000đ; Chủ hệ thống giữ lại 25.000đ. Doanh thu của nền tảng 60.000đ.\n"
    "  3. **Như ví dụ 1, nhưng Phí dịch vụ là 3% Giá trị thuần:** Phí phía Nhà bán 15.000đ; Tổng Nhà bán trả 65.000đ; Sale nhận 50.000đ; Chủ hệ thống giữ lại 15.000đ. Doanh thu của nền tảng 15.000đ.\n"
    "  4. **Hóa đơn và thuế GTGT của ví dụ 1**, giả sử thuế suất GTGT 10% `[ASSUMPTION]`: thuế GTGT 1.000đ, tính trên 10.000đ; Nhà bán trả 61.000đ. Hóa đơn GTGT ghi 10.000đ phí dịch vụ và 1.000đ thuế. 50.000đ hiện ở bảng kê hoặc hóa đơn đối soát thành dòng \"hoa hồng chuyển cho Sale\", không có trên hóa đơn GTGT (FR-111).\n"
    "  5. **Đơn Shopee qua Link sale (FR-113):** đơn 500.000đ, Hoa hồng thực tế 30.000đ (đã chạm Trần hoa hồng), Phí phía Sale 10% Hoa hồng thực tế. Sale nhận 27.000đ; Chủ hệ thống giữ lại 3.000đ.\n"
    "  6. **Điều chỉnh Hoa hồng sale sau khi giảm giá trị đơn (FR-113):** Hoa hồng gốc giảm từ 50.000đ xuống 20.000đ; Phí phía Sale 25.000đ cố định, không có cờ \"hoàn được\". Trước đó Sale nhận 25.000đ. Hoa hồng sale tính lại là max(0; 20.000đ − 25.000đ) = 0đ, nên Bút toán Điều chỉnh là −25.000đ.\n",
)

# ---------- FR-96 (B4, A30, A53) ----------
d.rep(
    "- tỉ lệ;\n- ngưỡng;\n- cơ sở tính: mỗi lần chi, hoặc cộng dồn năm dương lịch;\n",
    "- tỉ lệ;\n- ngưỡng;\n- cách áp ngưỡng: trên toàn bộ số tiền, hoặc chỉ trên phần vượt ngưỡng;\n- cơ sở tính: mỗi lần chi, hoặc cộng dồn năm dương lịch;\n",
)
d.rep(
    "  - **\"10% cho khoản từ 5 triệu đồng/lần (tiền công)\"**, cho người nhận có quan hệ tiền công [M-20].\n",
    "  - **\"10% cho khoản từ 5 triệu đồng/lần (tiền công)\"**, cho Sale có thuộc tính \"có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống\". Kế toán đặt thuộc tính này, Sale không tự khai (FR-100) [M-20].\n",
)
d.rep(
    "- Sale doanh nghiệp không bị khấu trừ. Yêu cầu chi trả của Sale doanh nghiệp mang nhãn \"cần hóa đơn đầu vào\" `[ASSUMPTION]`.\n"
    "- Với cơ sở cộng dồn năm, ngưỡng so với tổng đã chi cho người nhận đó trong năm dương lịch, tính cả Yêu cầu chi trả đang tạo.\n"
    "- Một Sale có tổng được chi trong năm vượt 1 tỷ đồng thì Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92].",
    "- Sale doanh nghiệp không bị khấu trừ. Yêu cầu chi trả của Sale doanh nghiệp mang nhãn \"cần hóa đơn đầu vào\" `[ASSUMPTION]`. Yêu cầu mang nhãn này không sang Đã phê duyệt cho tới khi Kế toán đánh dấu đã nhận hóa đơn `[ASSUMPTION]`.\n"
    "- Yêu cầu chi trả lưu bản chụp Loại người nhận ở thời điểm chốt. Đổi Loại người nhận sau thời điểm chốt thì yêu cầu bị hủy, như đổi Tài khoản nhận tiền (FR-28).\n"
    "- Loại người nhận Sale hộ kinh doanh và Sale doanh nghiệp chỉ áp sau khi Kế toán kiểm mã số thuế bằng tra cứu công khai (FR-100).\n"
    "- Với cơ sở cộng dồn năm, ngưỡng so với tổng đã chi cho người nhận đó trong năm dương lịch, tính cả Yêu cầu chi trả đang tạo. Người nhận xác định theo Số định danh của Sale, trên mọi Sổ của cùng người (FR-100). Một người dùng nhiều tài khoản với cùng Số định danh được cộng chung.\n"
    "- Tổng được chi trong năm của một người, theo Số định danh của Sale trên mọi Sổ của người đó, vượt 1 tỷ đồng thì Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92].",
)

# ---------- FR-59 (A14) ----------
d.rep(
    "Tài khoản quản trị không thực hiện được thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình.\n",
    "Tài khoản quản trị không thực hiện được thao tác tài chính nào (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình.\n"
    "- Mỗi Tài khoản quản trị cũng khai Nhà bán trực tiếp và Sale liên quan tới mình. Tài khoản đó không thực hiện được thao tác tài chính với họ: sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền (FR-97, FR-108 đến FR-111, FR-118).\n",
)

# ---------- FR-66 (A13) ----------
d.rep(
    "- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.\n",
    "- Thành viên theo dõi được trạng thái Khiếu nại và trao đổi trong luồng của Khiếu nại.\n"
    "- Sale gửi được Khiếu nại về đơn của mình từ Cổng Sale, gồm \"đơn bị hủy sai\" (FR-106).\n"
    "- Chủ Nhà bán và Kế toán Nhà bán gửi được Khiếu nại từ Cổng Nhà bán, với các loại riêng: Phí, hóa đơn, cờ gian lận, tạm dừng Chiến dịch (FR-98). Khiếu nại này dùng cùng trạng thái, với Nhà bán ở vị trí của Thành viên.\n",
)

# ---------- FR-67 (A13) ----------
d.rep(
    "- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được, mặc định 3 ngày làm việc `[ASSUMPTION]`. Khiếu nại sắp quá hạn được báo cho CSKH.\n",
    "- Mỗi Khiếu nại có thời hạn phản hồi (SLA) cấu hình được, mặc định 3 ngày làm việc `[ASSUMPTION]`. Khiếu nại sắp quá hạn được báo cho CSKH.\n"
    "- **Khiếu nại về đơn của Mạng trực tiếp** chuyển cho Quản lý Nhà bán trực tiếp, vì kênh ở đây chính là Nhà bán, bên bị khiếu nại. Khiếu nại của Nhà bán trực tiếp (FR-66) cũng chuyển cho Quản lý Nhà bán trực tiếp; loại Phí và hóa đơn chuyển cho Kế toán công nợ.\n"
    "  - Bằng chứng: lượt click theo `click_id`, mã đơn, ảnh xác nhận đơn, postback lưu nguyên bản (FR-103).\n"
    "  - Ghi nhận thủ công với Mạng trực tiếp không cần đơn có trong báo cáo của Nhà bán, nhưng cần lượt click hợp lệ hoặc Mã sale (FR-106).\n"
    "  - Kết luận \"Sale đúng\" thì Quản lý Nhà bán trực tiếp đề xuất ghi đơn, hoặc Giao dịch bù trừ do nền tảng khởi tạo (FR-108). Chủ Nhà bán nhận thông báo, và có 7 ngày để phản đối kèm bằng chứng `[ASSUMPTION]`. Owner duyệt.\n",
)

# ---------- FR-70 (A27, B4) ----------
d.rep(
    "- Áp cho cả Sale: Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với một Sale khác bị gắn cờ chặn chi.",
    "- Áp cho cả Sale: Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với một Sale khác, hoặc với một Thành viên khác người, bị gắn cờ chặn chi. Cờ chặn Sổ nào theo bảng ở FR-100.",
)

# ---------- FR-72 (A27) ----------
d.rep(
    "- Khóa vĩnh viễn kèm quyết định xử lý Số dư: giữ để chi, hoặc hủy theo điều khoản. Lựa chọn \"hủy\" chỉ có khi Điều khoản sử dụng đã có điều tương ứng (§13 Q15).\n",
    "- Khóa vĩnh viễn kèm quyết định xử lý Số dư: giữ để chi, hoặc hủy theo điều khoản. Lựa chọn \"hủy\" chỉ có khi Điều khoản sử dụng đã có điều tương ứng (§13 Q15).\n"
    "- \"Giữ để chi\" là ngoại lệ của FR-28: hệ thống tạo một Yêu cầu chi trả cuối, miễn ngưỡng, mỗi khi có Bút toán khả dụng mới. Yêu cầu vẫn đi qua xác minh (FR-29). Quyết định áp cho cả Bút toán chờ duyệt và Bút toán *Chờ nhãn hàng thanh toán*, và áp riêng cho từng Sổ theo bảng ở FR-100.\n",
)

# ---------- FR-85 (A3, A14) ----------
d.rep(
    "- Thời gian duyệt dự kiến; ngưỡng, phí và chu kỳ thanh toán của kênh (mẫu M12); thời hạn thu hồi tối đa;\n",
    "- Thời gian duyệt dự kiến; ngưỡng, phí và chu kỳ thanh toán của kênh (mẫu M12); thời hạn thu hồi tối đa; với Mạng trực tiếp, thời hạn gửi yêu cầu Giao dịch bù trừ (mặc định 30 ngày sau ngày khóa, FR-108);\n",
)
d.rep(
    "- Khi cờ bật, Sale lấy được Link sale cho Sản phẩm của Chương trình đó (FR-101). Owner phải khai quy tắc phí phía Sale cho Chương trình trước khi bật; chưa có quy tắc thì không bật được `[ASSUMPTION]`.\n",
    "- Khi cờ bật, Sale lấy được Link sale cho Sản phẩm của Chương trình đó (FR-101). Owner phải khai quy tắc phí phía Sale ở phạm vi Chương trình (FR-94) trước khi bật; chưa có quy tắc thì không bật được `[ASSUMPTION]`.\n"
    "- Khi cờ tắt, Sale không lấy được link mới của Chương trình đó. Đơn có Thời điểm đặt đơn trước lúc tắt giữ Hoa hồng sale. Đơn từ link đã phát, đặt sau lúc tắt, vẫn ghi Hoa hồng sale tới hết cookie của kênh, vì link sàn đã phát không thu hồi được `[ASSUMPTION]`.\n",
)

# ---------- FR-86 (A6, A29) ----------
d.rep(
    "Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu, và luôn có loại (4).\n",
    "Mỗi Nhà bán trực tiếp dùng một loại chính trong ba loại đầu, và luôn có loại (4). Với nền tảng bán hàng không gắn được `click_id` (ví dụ KiotViet), loại (4) kèm Mã sale được dùng làm cách chính.\n",
)
d.rep(
    "Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc, chữ ký HMAC là khuyến nghị, danh sách IP cho phép là tùy chọn (FR-103, addendum §K).\n",
    "Với Bộ kết nối Mạng trực tiếp, token bí mật là bắt buộc, chữ ký HMAC là khuyến nghị, danh sách IP cho phép là tùy chọn (FR-103, addendum §K). Ngoại lệ: Mã nhúng JavaScript (FR-105) dùng mã công khai, chỉ để định danh Nhà bán, không coi là xác thực.\n",
)

# ---------- FR-88 (A25) ----------
d.rep(
    "2. Chương trình và kênh affiliate, gồm quyền truy cập API của tài khoản publisher. *Chương trình.*\n",
    "2. Chương trình và kênh affiliate, gồm quyền truy cập API của tài khoản publisher (không áp cho Chương trình thuộc Mạng trực tiếp). *Chương trình.*\n",
)

# ---------- FR-92 (A25) ----------
d.rep(
    "| Cửa hàng hoàn tiền | Ẩn | Ẩn | Ẩn |\n",
    "| Cửa hàng hoàn tiền | Ẩn | Ẩn | Ẩn |\n"
    "| Chiến dịch (Mạng trực tiếp) | *Nền tảng tạm dừng* | *Đã kết thúc* | — |\n"
    "| Link sale, Mã sale (Mạng trực tiếp) | Vẫn chuyển hướng, không tính Hoa hồng gốc cho click mới | Ngừng chuyển hướng sau Ngày quyết toán (FR-120) | — |\n"
    "| Hoa hồng sale đang chờ, phần tạm giữ | Giữ, xử lý tiếp theo FR-108 đến FR-113 | Như cột Tạm dừng, tới Ngày quyết toán (FR-120) | — |\n"
    "| Số dư trả trước | Giữ | Hoàn theo FR-118 ở Ngày quyết toán (FR-120) | — |\n",
)

# ---------- FR-91 (B1, A25) ----------
d.rep(
    "Mạng trực tiếp, Tài khoản trả trước (FR-109), Mã nhúng JavaScript (FR-105), eKYC Sale (FR-100, mặc định tắt).\n",
    "Mạng trực tiếp, Tài khoản trả trước (FR-109, bật từ ngày ra mắt), Mã nhúng JavaScript (FR-105), eKYC Sale (FR-100, mặc định tắt).\n",
)
d.rep(
    "- Khi công tắc Tài khoản trả trước tắt, hệ thống không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng Tài khoản trả trước được chuyển sang Hợp đồng đối soát theo FR-109.\n"
    "- Bật hoặc tắt công tắc Tài khoản trả trước và eKYC Sale chỉ Owner làm được (§4.2).\n",
    "- Công tắc Tài khoản trả trước bật từ ngày ra mắt, theo quyết định của anh ngày 2026-11-26. Owner tắt công tắc khi có ý kiến pháp lý bất lợi về NĐ 52/2024 (§9.3 ĐK-12, R-26).\n"
    "- Khi công tắc Tài khoản trả trước tắt, hệ thống không nhận khoản nạp mới, và Nhà bán trực tiếp đang dùng Tài khoản trả trước được chuyển sang Hợp đồng đối soát theo FR-119.\n"
    "- Tắt công tắc Mạng trực tiếp hoặc Mã nhúng chỉ chặn đăng ký mới và lượt click mới. Link sale vẫn chuyển hướng nhưng không tính Hoa hồng gốc. Postback và đơn trong cookie window vẫn được xử lý cho tới Ngày quyết toán. Hoa hồng sale và phần tạm giữ đi theo FR-92.\n"
    "- Bật hoặc tắt công tắc Tài khoản trả trước, Mạng trực tiếp và eKYC Sale chỉ Owner làm được (§4.2).\n",
)

# ---------- FR-116 (B3, B4, B5, A6, A7, A8, A29, A37) ----------
d.rep(
    "- **Trùng danh tính:** Hồ sơ Sale trùng số điện thoại hoặc Tài khoản nhận tiền với Sale khác bị gắn cờ chặn chi (FR-70). Quy tắc \"một eKYC một tài khoản\" của research không dùng, vì chưa có eKYC (R-25).\n",
    "- **Trùng danh tính:** Hồ sơ Sale trùng số điện thoại, Tài khoản nhận tiền hoặc Số định danh của Sale với Sale khác hoặc với Thành viên khác người bị gắn cờ chặn chi (FR-70). Quy tắc \"một eKYC một tài khoản\" của research không dùng, vì chưa có eKYC (R-25).\n"
    "- **Tự mua:** đơn qua Link sale hoặc Mã sale của một Sale là Đơn tự mua khi có một trong ba dấu hiệu: lượt click qua Link sale đến từ phiên đăng nhập của chính tài khoản Thành viên của Sale đó; mã băm số điện thoại người mua trong postback trùng số điện thoại của Sale (FR-103); hoặc người mua được nhận diện là một Thành viên có cùng Tài khoản nhận tiền với Sale. Đơn tự mua được quy lại theo FR-112. Thiết bị trùng với thiết bị của Sale chỉ cộng điểm rủi ro, không tự quy lại `[ASSUMPTION]`.\n"
    "- **Mã sale tăng đột biến:** cảnh báo khi số đơn theo một Mã sale trong 7 ngày gấp 3 lần trung bình của 4 tuần trước `[ASSUMPTION]`, là dấu hiệu mã bị rò lên trang coupon.\n"
    "- **Mã nhúng:** đơn từ Mã nhúng có Giá trị thuần lệch bất thường so với giá của Sản phẩm gắn với `click_id` trong datafeed (mặc định gấp 5 lần `[ASSUMPTION]`) bị gắn cờ (FR-105). Cảnh báo khi trên 50% đơn từ Mã nhúng của một Sale bị hủy với lý do \"Nhà bán chưa xác nhận\", với từ 10 đơn trong 90 ngày `[ASSUMPTION]`.\n"
    "\n"
    "**Quy tắc phía Nhà bán.** Mọi dữ kiện quyết định tiền đều do Nhà bán tự khai, nên Mạng trực tiếp có thêm nhóm quy tắc cho Nhà bán trực tiếp (R-32). Người rà là Quản lý Nhà bán trực tiếp. Ngưỡng mặc định `[ASSUMPTION]`:\n"
    "- tỉ lệ đơn có `channel` là mạng khác của một Nhà bán trên 30% trong 30 ngày;\n"
    "- `event_time` sớm hơn thời điểm nhận postback đầu tiên quá 48 giờ (FR-102);\n"
    "- tỉ lệ đơn trên click thấp hơn một nửa mức trung vị của các Nhà bán cùng Ngành hàng;\n"
    "- tỉ lệ hủy với lý do \"trả hàng\" cao hơn gấp đôi mức chung của Ngành hàng;\n"
    "- `commission_group` lệch với ánh xạ mã Sản phẩm của nền tảng (FR-103).\n",
)
d.rep(
    "- Kiểm soát rủi ro khóa được Sale (FR-100). Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72.\n"
    "- Ngưỡng của mỗi quy tắc chỉnh được theo Chiến dịch hoặc theo loại kênh bán hàng.\n",
    "- Kiểm soát rủi ro khóa được Sale (FR-100). Hoa hồng sale của Sale bị khóa vĩnh viễn được xử lý theo FR-72. Tiền Nhà bán đã trả cho đơn bị xác nhận gian lận được hoàn theo FR-112.\n"
    "- Ngưỡng của mỗi quy tắc chỉnh được theo Chiến dịch hoặc theo loại kênh bán hàng. Đổi ngưỡng do Kiểm soát rủi ro đề xuất, Owner duyệt (§4.2).\n"
    "- Đơn từ Mã nhúng không tự khóa; đơn chỉ khóa khi Nhà bán xác nhận trong Cổng Nhà bán (FR-105, FR-108).\n",
)

# ---------- FR-73 (A16, A18) ----------
d.rep(
    "- tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại;\n",
    "- tổng phần chia cho Thành viên, tổng phần Chủ hệ thống giữ lại (với Mạng trực tiếp, trừ cả Hoa hồng sale, theo FR-95);\n",
)
d.rep(
    "số Chiến dịch đang tự dừng, và kết quả Kiểm tra tích hợp theo Nhà bán trực tiếp (FR-107).\n",
    "số Chiến dịch đang tự dừng, kết quả Kiểm tra tích hợp theo Nhà bán trực tiếp (FR-107), và tỉ lệ đơn có `click_id` hợp lệ theo Nhà bán trực tiếp và theo Bộ kết nối (FR-102).\n",
)

# ---------- FR-74 (A1, A4, A30, B2, B4) ----------
d.rep(
    "- Số dư trả trước và Phải thu Nhà bán trực tiếp theo tuổi nợ (FR-109, FR-110);\n- danh sách hóa đơn đã xuất cho Nhà bán trực tiếp (FR-111).\n",
    "- Số dư trả trước và Phải thu Nhà bán trực tiếp theo tuổi nợ, gồm cả phần thiếu của Tài khoản trả trước (FR-109, FR-110);\n"
    "- danh sách chứng từ và hóa đơn đã xuất cho Nhà bán trực tiếp (FR-111);\n"
    "- Doanh thu của nền tảng và Hoa hồng sale chuyển cho Sale theo Nhà bán trực tiếp và theo tháng, khớp với hóa đơn GTGT (FR-95, FR-111);\n"
    "- báo cáo luân chuyển Phải trả Sale theo kỳ, và báo cáo luân chuyển Phải thu Nhà bán trực tiếp theo kỳ, cùng dạng với báo cáo luân chuyển Phải trả Thành viên;\n"
    "- báo cáo thuế đã khấu trừ theo kỳ nộp, và chứng từ khấu trừ cho từng người nhận (FR-89);\n"
    "- báo cáo \"đã chi chưa khấu trừ\" theo Loại người nhận và năm, kèm số thuế ước tính theo từng mẫu của FR-96, để biết mức phơi nhiễm (R-19).\n",
)
d.rep(
    "người nhận, Loại người nhận, số tiền chi, số đã khấu trừ (có thể bằng 0), ngày chi, mã giao dịch.",
    "người nhận, Loại người nhận, Số định danh của Sale với Sổ hoa hồng sale (CCCD hoặc mã số thuế, FR-100), địa chỉ, số tiền chi, số đã khấu trừ (có thể bằng 0), ngày chi, mã giao dịch.",
)

d.save()
print("s2 ok")
