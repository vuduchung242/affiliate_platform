from helper import load, save, rep, after, before

t = load("prd.md")

# ---------- §6 ----------
t = rep(t,
    "Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất.\n",
    "Thuế khấu trừ phải nộp, Doanh thu giữ lại, Chi phí thưởng, Tổn thất. Mạng trực tiếp thêm: Tiền trả trước của Nhà bán trực tiếp (tạm giữ, còn dùng được), Phải thu Nhà bán trực tiếp, Phải trả Sale (chờ duyệt, Chờ nhãn hàng thanh toán, khả dụng, đang khóa chi), Doanh thu Phí.\n")
t = after(t,
    "    - Phải thu kênh khớp các Kỳ đối soát (FR-23).\n",
    "    - Số dư trả trước của mỗi Nhà bán trực tiếp khớp với: khoản nạp đã khớp − Phí nạp tiền − số đã trừ ± Giao dịch bù trừ − số đã hoàn (FR-109).\n")
t = rep(t,
    "  - Tài khoản nhận tiền, số điện thoại và thông tin xác thực tích hợp được mã hóa khi lưu.",
    "  - Tài khoản nhận tiền, số điện thoại, thông tin xác thực tích hợp và khóa postback của Nhà bán trực tiếp được mã hóa khi lưu.")
t = rep(t,
    "Thành viên không có thao tác rút tiền (FR-28, §7).",
    "Thành viên không có thao tác rút tiền (FR-28, §7). Riêng Cổng Nhà bán dùng \"nạp tiền\" và \"Số dư trả trước\" cho Tài khoản trả trước, nhưng không dùng \"ví\" (FR-109).")

NFR = """- **NFR-16 Điểm nhận click:**
  - Sẵn sàng 99,9% mỗi tháng `[ASSUMPTION]`. Mức này cao hơn NFR-3, vì Điểm nhận click lỗi thì người mua của mọi Sale không tới được Nhà bán.
  - Độ trễ chuyển hướng phía máy chủ p95 ≤ 150 ms, p99 ≤ 500 ms `[ASSUMPTION]`.
  - Chịu được 500 lượt click mỗi giây lúc đỉnh `[ASSUMPTION]`.
  - Điểm nhận click chạy tách khỏi luồng lõi. Khi luồng lõi lỗi, Điểm nhận click vẫn cấp `click_id`, vẫn chuyển hướng, và ghi lượt click vào hàng đợi để xử lý sau, không mất lượt click nào.
  - Mỗi `click_id` là duy nhất trên toàn hệ thống và không đoán được.
- **NFR-17 Điểm nhận postback:**
  - Sẵn sàng 99,9% mỗi tháng `[ASSUMPTION]`.
  - Trả phản hồi p95 ≤ 2 giây `[ASSUMPTION]`, dưới hạn 5 giây mà Haravan chờ webhook [M-23]. Xử lý nghiệp vụ chạy sau, không chặn phản hồi.
  - Chống trùng: cùng một postback gửi lại bao nhiêu lần cũng không tạo đơn mới và không đổi số dư (NFR-4).
  - Postback được lưu nguyên bản trước khi xử lý. Lỗi xử lý không làm mất postback; postback lỗi phát lại được.
  - Khi HMAC đang bật, postback có thời điểm gửi lệch quá 15 phút so với giờ máy chủ bị từ chối `[ASSUMPTION]`.
- **NFR-18 Tách biệt dữ liệu của Cổng Nhà bán và Cổng Sale:**
  - Mọi truy vấn của Tài khoản Cổng Nhà bán bị giới hạn ở phía máy chủ trong dữ liệu của Nhà bán trực tiếp của tài khoản đó. Sale chỉ truy cập được lượt click, đơn và Bút toán của mình.
  - Cổng Nhà bán không nhận dữ liệu cá nhân của Sale ngoài tên hiển thị và kênh bán hàng. Cổng Sale không nhận dữ liệu cá nhân của người mua.
  - Có bộ kiểm thử truy cập chéo, chạy trước mỗi lần phát hành.
"""
t = rep(t, "\n## 7. Tuân thủ & ràng buộc pháp lý\n", "\n" + NFR + "\n## 7. Tuân thủ & ràng buộc pháp lý\n")
# the NFR-15 block ended with a blank line; remove double blank
t = rep(t, "không ghi đè.\n\n- **NFR-16", "không ghi đè.\n- **NFR-16")

# ---------- §7 ----------
PREPAID = """- **Tài khoản trả trước của Nhà bán trực tiếp (NĐ 52/2024).** Nhà bán trực tiếp được nạp tiền trước cho dịch vụ của chính nền tảng (FR-109). Ví điện tử và "hỗ trợ thu hộ, chi hộ" là dịch vụ trung gian thanh toán, phải có giấy phép của NHNN, vốn tối thiểu 50 tỷ đồng [M-86][M-87][M-88]. Chưa có nguồn nào phân định tiền trả trước cho dịch vụ của chính mạng với thu hộ, chi hộ [M-86][M-88]. PRD dùng cấu trúc theo research K2:
  - gọi là Tài khoản trả trước, không gọi là ví;
  - không rút, không chuyển cho bên khác; chỉ hoàn khi chấm dứt hợp đồng;
  - mỗi lần nạp có hóa đơn, như Awin [M-11];
  - nền tảng chi Hoa hồng sale bằng tiền của mình theo hợp đồng riêng với Sale, với điều kiện Nhà bán đã thanh toán.

  Tài khoản trả trước có công tắc riêng, chỉ bật khi có ý kiến pháp lý bằng văn bản (§9.3 ĐK-12, R-26). Chưa có ý kiến, hoặc ý kiến bất lợi, thì Nhà bán trực tiếp chỉ dùng Hợp đồng đối soát (FR-110).
"""
t = rep(t, "xem §13 Q2.]`\n- **Dữ liệu cá nhân (Luật 91/2025", "xem §13 Q2.]`\n" + PREPAID + "- **Dữ liệu cá nhân (Luật 91/2025")
t = after(t,
    "  - thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1).\n",
    "  - dữ liệu của Sale (Hồ sơ Sale, Tài khoản nhận tiền của Sale, kênh bán hàng) có mục đích đồng ý riêng (FR-100). Tài khoản nhận tiền của Sale được coi là dữ liệu nhạy cảm theo hướng thận trọng [M-104]. Khi bật eKYC Sale, ảnh CCCD cũng là dữ liệu nhạy cảm, và hồ sơ đánh giá tác động phải cập nhật (§13 Q41).\n")
t = after(t,
    "Biện pháp bù đang có là kiểm tên chủ tài khoản ngân hàng trả về lúc chuyển khoản (FR-29).\n",
    "  - **Mạng trực tiếp, Điều 25 và Điều 26.** Research cho rằng với Mạng trực tiếp, nền tảng là bên cung cấp dịch vụ tiếp thị liên kết, kể cả khi link trỏ về website riêng của Nhà bán, vì \"nền tảng TMĐT\" gồm cả loại kinh doanh trực tiếp [M-81][M-82]. Điều 25 buộc bên đó: (a) xác thực điện tử danh tính người tiếp thị trước khi cấp link hoặc mã; (b) từ chối hàng cấm, hàng đa cấp không giấy chứng nhận, hàng đã bị công khai vi phạm; (c) ngăn chặn và gỡ link vi phạm; (d) cung cấp thông tin cho cơ quan quản lý TMĐT khi được yêu cầu [M-82]. Research đọc đây là nghĩa vụ có hiệu lực từ 01/07/2026, chưa thấy mốc lùi [M-82][M-85]. PRD làm (b), (c), (d) qua FR-97 và FR-115. **Anh quyết định chưa làm eKYC Sale (2026-11-26) và chấp nhận rủi ro**, vì nguồn lực của hệ thống mới. Chỗ gắn eKYC có sẵn, mặc định tắt (FR-100, R-25, §13 Q32). Điều 26 đặt nghĩa vụ tương ứng lên Sale, và PRD đưa vào Điều khoản Sale (FR-100) [M-83].\n")
s = t.index("- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42].")
e = t.index("- **Điều khoản chương trình affiliate.**")
assert s < e and t.count("- **Thuế.** Thu nhập affiliate") == 1
TAX = """- **Thuế.** Thu nhập affiliate của Chủ hệ thống chịu thuế TNCN 5% [42]. Với các khoản Chủ hệ thống chi ra:
  - **Sale:** CV 7403/CT-TMĐT xếp thu nhập affiliate của cá nhân không có hợp đồng lao động là thu nhập kinh doanh, TNCN 5% [M-90][M-91]. Mức 10% cho khoản từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20]. Nghĩa vụ khấu trừ thay chỉ thấy gắn với nền tảng có cả chức năng đặt hàng và chức năng thanh toán; chưa nguồn nào nói mạng affiliate độc lập phải khấu trừ thay [M-94]. Sale có doanh thu trên 1 tỷ đồng/năm phải dùng hóa đơn; dưới ngưỡng thì dùng bảng kê và chứng từ thanh toán [M-92].
  - **Thành viên:** chưa có hướng dẫn nào nói tiền hoàn là thu nhập hay là chiết khấu (§13 Q2).

  Vì vậy Chính sách thuế mặc định không khấu trừ cho mọi Loại người nhận, chỉ lưu bảng kê và chứng từ chuyển khoản (FR-96). Mẫu "khấu trừ thay 5% GTGT + 5% TNCN" và mẫu "10% cho khoản từ 5 triệu đồng/lần (tiền công)" có sẵn để bật khi kế toán hoặc cơ quan thuế xác nhận (§9.3 ĐK-5, ĐK-13). FR-89 thực thi Chính sách thuế lúc chi trả. Hệ thống không chia nhỏ lệnh chi để né ngưỡng (FR-89), cảnh báo khi một Sale vượt 1 tỷ đồng/năm (FR-96), và xuất được dữ liệu phục vụ thuế (FR-74). Chưa rõ nền tảng xuất hóa đơn GTGT cho Nhà bán trực tiếp trên tổng tiền hay chỉ trên Phí (§13 Q31).
"""
t = t[:s] + TAX + t[e:]
t = after(t,
    "xem R-23, §13 Q11.\n",
    "  - Sale nhiều khả năng là người chuyển tải sản phẩm quảng cáo theo Luật Quảng cáo 75/2025 Điều 15a: Sale phải thông báo việc quảng cáo, và Nhà bán trực tiếp phải cung cấp thông tin trung thực [M-102][M-103]. PRD đưa các nghĩa vụ này vào Điều khoản Sale và Điều khoản Nhà bán trực tiếp (FR-100, FR-115).\n")
t = after(t,
    "qua Chính sách (FR-31, ví dụ 2).\n",
    "  - **Link sàn cho Sale.** Phát lại link của tài khoản publisher thường cho Sale có thể vi phạm điều khoản. Lazada cấm Bên Liên Kết Thứ Cấp khi chưa có chấp thuận bằng văn bản (khoản 17, 43(11)) [M-106]. Shopee cấm chuyển nhượng quyền, sửa link bằng công cụ ngoài, nhiều tài khoản trên một thiết bị, và đăng link sàn đối thủ (Điều 13.5, 3.29, 3.14.5, 3.27) [M-110]. Kênh được phép là MCN của Shopee, TAP của TikTok Shop, hoặc chấp thuận của Lazada [M-110][M-118]. Vì vậy cờ \"Cho Sale lấy link\" mặc định tắt cho từng Chương trình (FR-85, §9.3 ĐK-14). Bị thu hồi Hoa hồng hay bị khóa tài khoản sẽ ảnh hưởng cả app hoàn tiền (R-29).\n")

# ---------- §8 ----------
t = after(t,
    "- **CMS:** ứng dụng web riêng, tách khỏi web cho Thành viên, ưu tiên màn hình máy tính.\n",
    "- **Cổng Nhà bán:** ứng dụng web riêng cho Nhà bán trực tiếp, ưu tiên màn hình máy tính `[ASSUMPTION]` (FR-98).\n"
    "- **Cổng Sale:** khu vực trong web cho Thành viên (FR-101).\n"
    "- **Plugin và ứng dụng nền tảng web:** WooCommerce, Haravan, Sapo, Shopify, theo các đợt ở FR-104.\n")

# ---------- §9.1 ----------
t = after(t, "- Trụ cột 4 — Social Publisher: §5.5.\n",
          "- Trụ cột 5 — Mạng affiliate trực tiếp: §5.19, cùng Chính sách phí và Chính sách thuế ở §5.8.\n")
t = after(t,
    "| Involve Asia | Mạng affiliate | Postback có aff_sub1–5 | Dự phòng; xây khi cần thay AccessTrade hoặc Ecomobi `[ASSUMPTION]` |\n",
    "| Postback S2S | Mạng trực tiếp | Lấy Đơn ghi nhận (postback, API gửi lô), kiểm tra sức khỏe | Mọi Nhà bán trực tiếp; nền cho Nhanh.vn, KiotViet và hệ thống tự xây |\n"
    "| Plugin WooCommerce, ứng dụng Haravan | Mạng trực tiếp, đợt 1 | Lưu `click_id`, gửi đơn và trạng thái, datafeed Sản phẩm | Nhà bán trực tiếp trên hai nền tảng này |\n"
    "| Ứng dụng Sapo | Mạng trực tiếp, đợt 2 | Như đợt 1 | Nhà bán trực tiếp trên Sapo |\n"
    "| Ứng dụng Shopify | Mạng trực tiếp, đợt 3 | Web pixel và GraphQL Admin API | Nhà bán trực tiếp trên Shopify |\n"
    "| Mã nhúng JavaScript | Mạng trực tiếp | Lưu `click_id`, gửi đơn từ trang cảm ơn | Web nhỏ |\n"
    "| Xác nhận trong Cổng Nhà bán, tải file | Mạng trực tiếp | Nhập, xác nhận, hủy, sửa đơn; tải file | Dự phòng cho mọi Nhà bán trực tiếp |\n")
t = rep(t,
    "các Bộ kết nối ở bảng trên, Dịch vụ chính sách.\n3. Chuyển đổi link, đồng bộ đơn, Sổ hoàn tiền.\n4. Các tính năng còn lại.\n",
    "các Bộ kết nối ở bảng trên, Dịch vụ chính sách (gồm Chính sách phí và Chính sách thuế).\n3. Chuyển đổi link, đồng bộ đơn, Sổ hoàn tiền.\n"
    "4. Mạng trực tiếp: Điểm nhận click, Postback S2S, Cổng Nhà bán, Tài khoản trả trước và Hợp đồng đối soát, Cổng Sale và Sổ hoa hồng sale, Kiểm tra tích hợp; sau đó plugin theo các đợt ở FR-104.\n"
    "5. Các tính năng còn lại.\n")

# ---------- §9.2 ----------
t = after(t,
    "- Quy trình đồng ý của người giám hộ cho người dùng chưa thành niên. Bản đầu chỉ nhận người từ 18 tuổi (FR-1).\n",
    "- eKYC Sale. Chỗ gắn có sẵn, Công tắc eKYC Sale mặc định tắt; anh chấp nhận rủi ro (FR-100, R-25).\n"
    "- Ứng trước Hoa hồng sale [M-17].\n"
    "- Plugin cho Nhanh.vn và KiotViet. Hai nền tảng này dùng Postback S2S hoặc tải file (FR-104).\n"
    "- Thu tiền Nhà bán trực tiếp qua đơn vị trung gian thanh toán có giấy phép, là phương án dự phòng của research K2.\n")

# ---------- §9.3 ----------
t = rep(t,
    "| ĐK-5 | Kết luận của kế toán về khấu trừ thuế (§13 Q2) | Khấu trừ thuế (FR-89) | Kế toán | FR-89 giữ trạng thái tắt mặc định |",
    "| ĐK-5 | Kết luận của kế toán về khấu trừ thuế với tiền hoàn của Thành viên (§13 Q2) | Quy tắc khấu trừ cho Loại người nhận Thành viên (FR-89, FR-96) | Kế toán | Chính sách thuế giữ mặc định không khấu trừ cho Thành viên, chỉ lưu bảng kê (FR-96) |")
t = after(t,
    "| ĐK-11 | Đối chiếu sao kê chạy được với ngân hàng chi trả (FR-90) `[ASSUMPTION]` | Chi tiền thật | Kế toán | Công tắc Yêu cầu chi trả tắt (FR-28, FR-91) |\n",
    "| ĐK-12 | Ý kiến pháp lý bằng văn bản rằng Tài khoản trả trước không phải ví điện tử hay dịch vụ thu hộ, chi hộ theo NĐ 52/2024 (§13 Q30) | Tài khoản trả trước (FR-109) | Chủ hệ thống, với luật sư ngân hàng | Công tắc Tài khoản trả trước tắt; Nhà bán trực tiếp chỉ dùng Hợp đồng đối soát (FR-91, FR-110) |\n"
    "| ĐK-13 | Trả lời công văn của cơ quan thuế: mạng affiliate có phải khấu trừ thay cho Sale không, và hóa đơn cho Nhà bán trực tiếp xuất trên tổng tiền hay trên Phí (§13 Q29, Q31) | Mẫu khấu trừ thay của Chính sách thuế (FR-96); cách xuất hóa đơn (FR-111) | Kế toán | Chính sách thuế chạy mặc định không khấu trừ, chỉ lưu bảng kê và chứng từ; mẫu khấu trừ thay ở trạng thái tắt, Owner chỉ bật khi kế toán yêu cầu và ghi lý do; hóa đơn xuất trên tổng tiền `[ASSUMPTION]` |\n"
    "| ĐK-14 | Căn cứ để bật cờ \"Cho Sale lấy link\" cho từng Chương trình sàn: tư cách MCN Shopee, TAP TikTok Shop, chấp thuận bằng văn bản của Lazada, hoặc ghi chú Owner chấp nhận rủi ro (§13 Q36) | Link sàn cho Sale của từng Chương trình (FR-85) | Chủ hệ thống | Cờ \"Cho Sale lấy link\" giữ tắt; Sale chỉ lấy được Link sale của Nhà bán trực tiếp |\n"
    "| ĐK-15 | Kiểm tra tích hợp đạt trên cửa hàng thử cho từng plugin hoặc ứng dụng nền tảng web (FR-104, FR-107) | Từng plugin; Chương trình của từng Nhà bán trực tiếp | Quản lý Nhà bán trực tiếp | Plugin chưa đạt thì chưa phát hành, và Nhà bán trên nền tảng đó dùng Postback S2S hoặc tải file. Nhà bán trực tiếp chưa đạt Kiểm tra tích hợp thì Chương trình không mở (FR-88) |\n")
t = after(t,
    "- §13 Q16 (quyền dùng lại media của Shop): không chặn ra mắt. Lúc ra mắt, dùng lại media bật cho mọi Nhà bán (FR-78).\n",
    "- eKYC Sale theo Điều 25 Luật 122/2025: theo quyết định của anh ngày 2026-11-26, không phải Điều kiện ra mắt; anh chấp nhận rủi ro (R-25, §13 Q32).\n")

# ---------- §10 ----------
t = rep(t,
    "| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải | Trung bình | FR-89 có sẵn nhưng mặc định tắt, chỉ bật khi kế toán xác nhận; không chia nhỏ lệnh chi; mỗi Thành viên có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28, §13 Q2) |",
    "| R-19 | Khấu trừ thuế sai: không khấu trừ khi phải khấu trừ, hoặc khấu trừ khi không phải. Với Sale, nền tảng có thể bị coi là phải khấu trừ thay, dù chưa có nguồn nào nói vậy [M-94] | Trung bình | Chính sách thuế mặc định không khấu trừ, chỉ lưu bảng kê và chứng từ, vì CV 7403 xếp thu nhập của Sale là thu nhập kinh doanh [M-90]; mẫu khấu trừ thay và mẫu 10% có sẵn, chỉ bật khi kế toán hoặc cơ quan thuế xác nhận (FR-96, §9.3 ĐK-5, ĐK-13); không chia nhỏ lệnh chi; mỗi Sổ có tối đa một Yêu cầu chi trả mỗi Kỳ chi trả (FR-28, FR-89); cảnh báo khi Sale vượt 1 tỷ đồng/năm (§13 Q2, Q29) |")
RISKS = """| R-25 | eKYC Sale chưa làm. Research cho rằng Điều 25 Luật 122/2025 buộc bên cung cấp dịch vụ tiếp thị liên kết xác thực điện tử danh tính Sale trước khi cấp link, từ 01/07/2026, kể cả link về website riêng của Nhà bán [M-81][M-82]. Nền tảng có thể bị xử phạt hoặc bị buộc dừng cấp Link sale | Cao | Anh chấp nhận rủi ro (quyết định 2026-11-26), lý do nguồn lực của hệ thống mới. Giảm thiểu: Hồ sơ Sale có chỗ gắn eKYC và Công tắc eKYC Sale, mặc định tắt (FR-100, FR-91); chống trùng số điện thoại và Tài khoản nhận tiền (FR-70, FR-116); kiểm tên chủ tài khoản lúc chuyển (FR-29); làm đủ các nghĩa vụ khác của Điều 25 (FR-97, FR-115). Không phải Điều kiện ra mắt (§9.3). Xem lại ở §13 Q32 |
| R-26 | Tài khoản trả trước bị coi là ví điện tử, hoặc dịch vụ hỗ trợ thu hộ, chi hộ phải có giấy phép NHNN theo NĐ 52/2024 [M-86][M-87][M-88]. Chưa có nguồn nào phân định | Cao | Công tắc riêng, chỉ bật khi có ý kiến pháp lý bằng văn bản (§9.3 ĐK-12); không gọi là ví, không rút, không chuyển; hóa đơn mỗi lần nạp; chi Hoa hồng sale bằng tiền của nền tảng theo hợp đồng riêng (FR-109, §7). Ý kiến bất lợi thì tắt công tắc và chuyển sang Hợp đồng đối soát (FR-110) |
| R-27 | Nhà bán trực tiếp nợ hoặc không trả: hóa đơn quá hạn, Số dư trả trước không đủ cho đơn đã có, Nhà bán ngừng hoạt động | Trung bình | Hạn mức công nợ; tự dừng Chiến dịch khi vượt hạn mức, có hóa đơn quá hạn hoặc hết Số dư trả trước (FR-99, FR-109, FR-110); Hoa hồng sale chỉ chi khi đã nhận tiền (FR-113); Phí trả chậm (FR-94); hàng đợi xử lý nợ và Tổn thất (FR-110); dashboard Phải thu Nhà bán trực tiếp (FR-73); SM-C7 |
| R-28 | Gian lận của Sale: cookie stuffing, chèn click trước checkout, đơn ảo, tự mua rồi hủy, một người nhiều tài khoản. Chưa có eKYC nên không áp được quy tắc một danh tính một tài khoản | Cao | Quy tắc gian lận của Mạng trực tiếp: CTC tối thiểu, đơn trễ, CVR theo kênh, proxy, hoàn tiền theo Sale (FR-116); chống trùng số điện thoại và Tài khoản nhận tiền (FR-70); Thời hạn khóa đơn dài hơn thời hạn trả hàng (FR-108); Nhà bán hủy được đơn trước khi khóa (FR-106); chỉ chi khi đã nhận tiền (FR-113); Điều khoản Sale (FR-100) |
| R-29 | Phát lại link sàn cho Sale từ tài khoản publisher của Chủ hệ thống, khi chưa có MCN, TAP hoặc chấp thuận của Lazada: kênh có thể thu hồi Hoa hồng hoặc khóa tài khoản [M-106][M-110]. Tài khoản đó cũng sinh Link hoàn tiền, nên app hoàn tiền bị ảnh hưởng theo | Cao | Cờ "Cho Sale lấy link" mặc định tắt theo từng Chương trình; chỉ Owner bật, kèm căn cứ hoặc ghi chú chấp nhận rủi ro (FR-85, §9.3 ĐK-14); tắt được ngay; hệ quả khi Chương trình bị Tạm dừng (FR-92). Shopee Điều 3.27 cấm đăng link sàn đối thủ, nên một Sale phát cả link Shopee và link sàn khác có thể vi phạm (§13 Q39) |
| R-30 | Nền tảng web đổi API hoặc bỏ cơ chế mà plugin dựa vào. Ví dụ: Shopify đã bỏ script ở trang Thank you [M-39]; Haravan xóa đăng ký webhook sau 19 lần lỗi [M-23] | Trung bình | Postback S2S là nền, plugin chỉ là một cách gửi postback (FR-103, FR-104); bộ kiểm thử hợp đồng và Kiểm tra tích hợp định kỳ (FR-86, FR-107); cảnh báo khi có click mà không có postback (FR-104); dự phòng xác nhận trong Cổng Nhà bán hoặc tải file (FR-106) |
| R-31 | Đối soát chậm: Nhà bán trực tiếp chậm duyệt hoặc chậm thanh toán, Sale chờ lâu mới được chi và rời Mạng trực tiếp | Trung bình | Thời hạn khóa đơn có trần 90 ngày, tự duyệt mặc định bật (FR-108); nhắc việc và tạm dừng Chiến dịch khi đơn quá hạn duyệt (FR-108); hạn thanh toán hóa đơn và tự dừng (FR-110); Cổng Sale hiện rõ *Chờ nhãn hàng thanh toán* và ngày dự kiến được chi (FR-113); SM-15 |
"""
t = rep(t, "danh sách chặn toàn nền tảng vẫn áp (FR-64) |\n\n## 11.", "danh sách chặn toàn nền tảng vẫn áp (FR-64) |\n" + RISKS + "\n## 11.")

# ---------- §11 ----------
t = after(t,
    "Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành. Đo FR-8, FR-21.\n",
    "- **SM-12: Nhà bán trực tiếp hoạt động.** Số Nhà bán trực tiếp có ít nhất một đơn Đã duyệt trong 30 ngày. Mục tiêu 20 ở tháng thứ 6 sau khi Trụ cột 5 mở `[ASSUMPTION]`. Đo FR-97, FR-112.\n"
    "- **SM-13: Doanh thu ròng của Mạng trực tiếp.** Phí phía Nhà bán và Phí phía Sale đã thu, cộng phần Hoa hồng gốc Chủ hệ thống giữ lại từ đơn của Thành viên, trừ Tổn thất công nợ. Chỉ theo dõi; mục tiêu đặt sau §13 Q23 và Q35. Đo FR-95, FR-110.\n"
    "- **SM-14: Tỉ lệ đơn ghi nhận tự động.** Tỉ lệ Đơn ghi nhận của Mạng trực tiếp đến qua Postback S2S hoặc plugin, trên tổng đơn của Mạng trực tiếp. Mục tiêu ≥ 90% `[ASSUMPTION]`. Đo FR-103, FR-104, FR-106.\n"
    "- **SM-15: Thời gian chờ chi của Sale.** Trung vị số ngày từ khi đơn bị khóa tới khi Hoa hồng sale của đơn sang Đã chuyển. Mục tiêu ≤ 35 ngày `[ASSUMPTION]`. Đo FR-108, FR-113.\n"
    "- **SM-16: Sale hoạt động.** Số Sale có ít nhất một đơn Đã duyệt trong 30 ngày. Chỉ theo dõi; mục tiêu đặt sau tháng đầu vận hành Trụ cột 5. Đo FR-100, FR-112.\n")
t = after(t,
    "- **SM-C6: Độ phủ ghép nhóm.** Hạ ngưỡng tin cậy để tăng độ phủ sẽ làm giảm precision. Đối trọng của SM-8.\n",
    "- **SM-C7: Phải thu Nhà bán trực tiếp quá hạn**, tổng và theo tuổi nợ. Nới Hạn mức công nợ hoặc bỏ tự dừng để tăng SM-12, SM-13 sẽ làm tăng nợ xấu. Đối trọng của SM-12, SM-13.\n"
    "- **SM-C8: Tỉ lệ đơn của Mạng trực tiếp bị hủy, bị gắn cờ gian lận hoặc bị tranh chấp.** Kéo thêm Sale bằng mọi giá làm tăng gian lận và tranh chấp với Nhà bán. Đối trọng của SM-13, SM-16.\n"
    "- **SM-C9: Tỉ lệ Hoa hồng sale ở *Chờ nhãn hàng thanh toán* quá 30 ngày.** Mở nhiều Nhà bán trực tiếp không trả tiền làm Sale mất niềm tin. Đối trọng của SM-12, đi kèm SM-15.\n")

# ---------- §12 ----------
t = rep(t,
    "- bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD, và bảng quyết định của anh sau review ngày 2026-11-18 (§G).\n",
    "- bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD, và các bảng quyết định của anh ngày 2026-11-18 và 2026-11-25/26 (§G);\n"
    "- gợi ý kỹ thuật cho Mạng trực tiếp: bộ trường postback, cơ chế xác thực, cách lưu `click_id` theo nền tảng web, bảng nền tảng × khả năng tích hợp, thứ tự plugin, mốc phí quốc tế, bộ quy tắc gian lận khởi điểm (§K).\n")

# ---------- §13 ----------
t = rep(t,
    "Tiền hoàn có phải là thu nhập phải khấu trừ 10% khi chi từ 5 triệu/lần theo NĐ 253/2026 không [44][98]? Nếu có, tính ngưỡng trên mỗi Yêu cầu chi trả của Kỳ chi trả (mỗi Thành viên một yêu cầu mỗi kỳ, FR-89) có đủ không, hay phải gộp theo năm?",
    "Tiền hoàn của Thành viên là thu nhập hay chiết khấu, và có phải khấu trừ không? Research mới cho thấy mức 10% từ 5 triệu đồng/lần của NĐ 253/2026 chỉ áp cho tiền công vãng lai [M-20], còn thu nhập affiliate của cá nhân là thu nhập kinh doanh [M-90]; chưa nguồn nào bàn tới tiền hoàn. Nếu phải khấu trừ, tính theo mỗi lần chi hay cộng dồn năm (FR-96)?")
t = rep(t,
    "*(chặn bật FR-89 và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-5)* Người chịu trách nhiệm: kế toán, với luật sư. Xem lại trước khi bật FR-89 và trước khi chốt NFR-13.",
    "*(chặn bật quy tắc khấu trừ cho Thành viên và chặn chi tiền thật, §9.3 ĐK-4 và ĐK-5)* Người chịu trách nhiệm: kế toán, với luật sư. Xem lại trước khi bật quy tắc khấu trừ cho Thành viên (FR-96) và trước khi chốt NFR-13.")
t = rep(t,
    "Cách ghi sổ phí đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Sổ hoàn tiền.",
    "Cách ghi sổ phí đã có ở FR-29; mặc định Chủ hệ thống chịu phí. Ngưỡng và Phí chuyển khoản nay là quy tắc của Chính sách phí, giữ mặc định cũ (FR-94). Người chịu trách nhiệm: Chủ hệ thống, với kế toán. Xem lại trước khi chốt UX Sổ hoàn tiền.")
t = rep(t,
    "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18).\n",
    "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi hệ thống lớn, có doanh thu, hoặc có yêu cầu pháp luật (R-18). Với Mạng trực tiếp, research cho rằng Điều 25 áp rõ hơn, vì nền tảng trực tiếp cấp Link sale cho Sale [M-82]; xem R-25 và Q32.\n")

QS = """29. **Mạng affiliate độc lập có phải khấu trừ thuế thay Sale không?** Research chưa thấy nguồn nào buộc; nghĩa vụ chỉ thấy gắn với nền tảng có chức năng đặt hàng và thanh toán [M-94][M-97][M-98]. Cách trả lời: đọc nguyên văn CV 7403, NĐ 252/2026 Điều 43, NĐ 68/2026 Điều 8–11, rồi gửi công văn hỏi Cục Thuế. *(chặn bật mẫu khấu trừ thay, §9.3 ĐK-13)* Người chịu trách nhiệm: Kế toán. Xem lại khi có trả lời công văn, và trước lần chi Hoa hồng sale đầu tiên.
30. **Tài khoản trả trước có bị coi là ví điện tử hay thu hộ, chi hộ không** theo NĐ 52/2024 và văn bản hợp nhất 75/VBHN-NHNN [M-86][M-87][M-89]? *(chặn bật Tài khoản trả trước, §9.3 ĐK-12)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư ngân hàng. Xem lại trước khi bật công tắc Tài khoản trả trước.
31. **Hóa đơn GTGT cho Nhà bán trực tiếp xuất trên tổng tiền hay chỉ trên Phí?** Tiền lệ: Awin lập hóa đơn cho mỗi lần nạp [M-11]. Cách trả lời: hỏi tư vấn thuế theo NĐ 123/2020, sửa bởi NĐ 70/2025. PRD tạm xuất trên tổng tiền `[ASSUMPTION]` (FR-111). *(§9.3 ĐK-13)* Người chịu trách nhiệm: Kế toán. Xem lại trước hóa đơn đầu tiên cho Nhà bán trực tiếp.
32. **eKYC Sale theo Điều 25 Luật 122/2025.** Nghĩa vụ áp từ 01/07/2026, hay có mốc lùi như việc xác thực người bán (01/01/2027) [M-82][M-85]? Có áp cho link về website riêng của Nhà bán không [M-81]? *(không chặn ra mắt; anh chấp nhận rủi ro, R-25)* Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại khi số Sale đáng kể, khi Mạng trực tiếp có doanh thu, khi có yêu cầu của cơ quan quản lý, hoặc khi đọc được toàn văn NĐ 248/2026 Điều 26–43.
33. **Khả năng của Haravan và Sapo.** Haravan có topic webhook cho đơn hủy và hoàn tiền không [M-23]? ScriptTag của Haravan và Sapo có chạy ở checkout và trang cảm ơn không [M-25][M-32]? Sapo có ký HMAC cho webhook không [M-30]? `landing_site` có giữ `click_id` khi khách quay lại ở phiên sau không [M-24][M-31]? Cách trả lời: tạo app thử và cửa hàng thử. Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi làm ứng dụng Haravan (đợt 1) và Sapo (đợt 2).
34. **Web pixel của Shopify có đọc được cookie hoặc thuộc tính giỏ chứa `click_id` không** [M-42]? Người chịu trách nhiệm: Chủ hệ thống, giao một spike kỹ thuật. Xem lại trước khi làm ứng dụng Shopify (đợt 3).
35. **Mạng VN thu phí nhãn hàng bao nhiêu, trả trước hay trả sau?** Không mạng VN nào công khai [M-1][M-4][M-19]. Cách trả lời: xin báo giá AccessTrade, MasOffer, Ecomobi với tư cách nhãn hàng; phỏng vấn nhãn hàng đang chạy affiliate. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi chốt biểu phí khởi điểm (FR-94) và mục tiêu SM-13.
36. **Tư cách để phát link sàn cho Sale.** Điều kiện và phí của TAP TikTok Shop VN [M-118]; nguyên văn điều kiện MCN Shopee, và có được làm mạng con dưới một MCN không [M-110][M-111]; điều khoản Lazada bản 2023 còn hiện hành không [M-106]. MCN chỉ dành cho doanh nghiệp hoặc hộ kinh doanh, nên cần chốt cùng §13 Q3. *(§9.3 ĐK-14)* Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ "Cho Sale lấy link" cho Chương trình sàn đầu tiên.
37. **Thị phần thật của nền tảng web trong tệp Nhà bán mục tiêu.** Hai nguồn thị phần mâu thuẫn [M-50][M-51]. Cách trả lời: lập danh sách Nhà bán mục tiêu và nhận diện công nghệ của từng website. Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi chốt thứ tự plugin đợt 2 và đợt 3 (FR-104).
38. **Cookie window thực tế theo ngành ở VN** [M-1][M-70]. Người chịu trách nhiệm: Quản lý Nhà bán trực tiếp. Xem lại sau 3 tháng vận hành Trụ cột 5, để chỉnh mặc định 30 ngày (FR-99).
39. **Shopee Điều 3.27 và Sale phát nhiều loại link.** Một Sale phát cả link Shopee (qua MCN) và link Lazada hoặc TikTok Shop trên cùng một kênh có vi phạm không [M-110]? Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi bật cờ "Cho Sale lấy link" cho Shopee.
40. **Sale dùng chung tài khoản với Thành viên, và Sổ hoa hồng sale tách khỏi Sổ hoàn tiền** `[ASSUMPTION]`. Tách sổ giúp áp Chính sách thuế theo loại thu nhập và chi tới Tài khoản nhận tiền riêng của Sale. Đổi lại, một Thành viên vừa là Sale có thể có hai Yêu cầu chi trả mỗi Kỳ chi trả. Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi làm UX Cổng Sale.
41. **Đánh giá tác động xử lý dữ liệu cá nhân cho dữ liệu Sale.** Mạng trực tiếp xử lý Tài khoản nhận tiền của Sale, nên nhiều khả năng phải lập hồ sơ đánh giá tác động [M-104]. Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Cổng Sale công khai, và trước khi bật eKYC Sale.
42. **Mặc định của hợp đồng Nhà bán trực tiếp.** PRD tạm tính đơn cho Mạng trực tiếp khi postback thiếu `channel`, tạm dừng Chiến dịch khi đơn quá hạn duyệt 14 ngày, và chỉ điều chỉnh tiền của Sale sau khóa khi Điều khoản Sale cho phép `[ASSUMPTION]` (FR-102, FR-108). Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại khi soạn mẫu hợp đồng Nhà bán trực tiếp và Điều khoản Sale.
"""
t = rep(t, "\n## 14. Chỉ mục giả định\n", "\n" + QS + "\n## 14. Chỉ mục giả định\n")
t = rep(t, "không chặn khung.\n\n29. **Mạng affiliate độc lập", "không chặn khung.\n29. **Mạng affiliate độc lập")

# ---------- §14 ----------
ASM = """
*Bổ sung ngày 2026-11-26, khi thêm Mạng affiliate trực tiếp, Chính sách phí và Chính sách thuế:*
- §2.3: UJ-9 và UJ-10 do em soạn từ quyết định của anh và research, chưa kể lại từ phiên thật.
- §3, §4.1, FR-100: Sale là trạng thái của Thành viên, dùng chung tài khoản và đăng nhập; mỗi Thành viên có tối đa một Hồ sơ Sale.
- §3, FR-113: Sổ hoa hồng sale tách khỏi Sổ hoàn tiền; mỗi Sổ có Yêu cầu chi trả riêng mỗi Kỳ chi trả.
- §4.2: Thêm hai Vai trò Quản lý Nhà bán trực tiếp và Kế toán công nợ; Quyền của họ chỉ nằm ở ma trận bổ sung.
- §4.2, FR-96: Chế độ đội nhỏ không áp cho Chính sách thuế.
- §4.3: Bản đầu nhập sao kê tài khoản nhận tiền nạp, không tích hợp API ngân hàng; có nhà cung cấp hóa đơn điện tử.
- §5.19: Mỗi Nhà bán trực tiếp dùng một hình thức thu tiền tại một thời điểm.
- §8, FR-98, FR-101: Cổng Nhà bán là ứng dụng web riêng, ưu tiên màn hình máy tính; Cổng Sale là khu vực trong web cho Thành viên.
- FR-28, FR-29, FR-94: Ngưỡng chi trả 50.000đ cho Thành viên và 200.000đ cho Sale; Phí chuyển khoản 0đ, Chủ hệ thống chịu.
- FR-85: Phải khai quy tắc phí phía Sale trước khi bật cờ "Cho Sale lấy link"; Chương trình khai được "kênh trả thẳng cho Sale", khi đó nền tảng không ghi Hoa hồng sale.
- FR-94: Biểu phí khởi điểm: Phí dịch vụ 3% GMV hoặc 20% Hoa hồng gốc, thuê bao 0đ, Phí phía Sale 0đ.
- FR-94: Bên chịu phí có thêm Thành viên với sự kiện chi trả, để giữ Phí chuyển khoản của FR-29.
- FR-96: Sale doanh nghiệp không bị khấu trừ và mang nhãn "cần hóa đơn đầu vào"; cảnh báo 1 tỷ đồng/năm không chặn chi; cảnh báo sớm ở 80%.
- FR-97: Xác minh quyền quản lý tên miền; sàng lọc lại Nhà bán trực tiếp mỗi 12 tháng.
- FR-98: Cổng Nhà bán bắt buộc xác thực hai lớp; khóa postback cũ còn hiệu lực 24 giờ sau khi xoay.
- FR-99: Đơn từ lượt click trước khi Chiến dịch dừng vẫn được tính trong cookie window; giảm hoa hồng phải báo trước 7 ngày.
- FR-100: Hồ sơ Sale được duyệt tự động khi không có cờ gian lận.
- FR-102: Mã sale thắng `click_id` của người khác; postback thiếu `channel` thì đơn được tính cho Mạng trực tiếp.
- FR-103: Có API gửi lô đơn, xác thực bằng khóa API.
- FR-104: Cảnh báo khi Chương trình có click mà không nhận postback nào trong 7 ngày.
- FR-106: Ngưỡng cảnh báo tỉ lệ hủy của Nhà bán trực tiếp là 30% trong 30 ngày, từ 20 đơn.
- FR-107: Kiểm tra tích hợp chạy lại định kỳ mỗi tháng.
- FR-108: Tự duyệt tắt thì Chiến dịch bị tạm dừng khi đơn quá hạn duyệt 14 ngày; tiền của Sale hoặc Thành viên chỉ bị điều chỉnh sau khóa khi Điều khoản Sale cho phép.
- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất; khi tắt công tắc, số dư còn lại được dùng tiếp hoặc được hoàn.
- FR-110: Hạn thanh toán hóa đơn 15 ngày; thanh toán thiếu phân bổ cho đơn cũ trước; hóa đơn quá hạn 90 ngày vào hàng đợi xử lý nợ.
- FR-111, §9.3 ĐK-13: Hóa đơn cho Nhà bán trực tiếp xuất trên tổng tiền.
- FR-113: Cổng Sale không hiện công nợ cụ thể của Nhà bán; Phí gói nâng cấp không tạo số dư âm.
- FR-114: Sản phẩm không thuộc Chiến dịch nào đang chạy bị ẩn khỏi Cửa hàng hoàn tiền, Deal và Sản phẩm nổi bật; vị trí có Phí hiển thị nổi bật mang nhãn "Được tài trợ".
- FR-115: Xử lý yêu cầu thông tin của cơ quan quản lý TMĐT trong 24 giờ; Cổng Sale nhắc Sale gắn nhãn quảng cáo.
- FR-116: Bộ quy tắc gian lận khởi tạo và các ngưỡng của nó (CTC 5 và 15 giây, 30% đơn sau 24 giờ, CVR 3%, 15%, 25%, tỉ lệ hoàn 30% với từ 10 đơn).
- NFR-16: Sẵn sàng 99,9%; chuyển hướng p95 ≤ 150 ms, p99 ≤ 500 ms; 500 lượt click mỗi giây lúc đỉnh.
- NFR-17: Sẵn sàng 99,9%; phản hồi p95 ≤ 2 giây; thời điểm gửi lệch tối đa 15 phút khi bật HMAC.
- §11: Mục tiêu của SM-12 (20 Nhà bán trực tiếp hoạt động ở tháng thứ 6), SM-14 (≥ 90%), SM-15 (≤ 35 ngày).
"""
assert t.endswith("\n")
t = t + ASM

save("prd.md", t)
print("s4 ok")
