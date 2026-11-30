import re, sys

PATH = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\addendum.md"
raw = open(PATH, "rb").read()
assert b"\r\n" in raw and raw.count(b"\n") == raw.count(b"\r\n"), "not pure CRLF"
t = raw.decode("utf-8")

N = "\r\n"
done = {"S": 0, "P": 0}


def rep(kind, old, new, count=1):
    global t
    c = t.count(old)
    assert c == count, f"[{kind}] expected {count}, found {c}: {old[:80]!r}"
    t = t.replace(old, new)
    done[kind] += 1


# ---------------- STRUCTURE ----------------
# S1: intro: explain K-n codes (collide with section §K)
rep("S",
    "(`market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`). `R` kèm số",
    "(`market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`). `K` kèm số (K1–K13) là khuyến nghị của research mạng affiliate trực tiếp, khác với mục §K. `R` kèm số")

# S2: §G intro no longer accurate ("ở cuối G.2")
rep("S",
    "Bảng quyết định bổ sung ở cuối G.2 ghi rõ nó thay cho phần nào của các quyết định trước.",
    "Khi một quyết định thay cho quyết định trước, bảng ghi rõ phần bị thay, ở cột \"Thay cho\" hoặc trong ghi chú in nghiêng.")

# S3: G.2 scaffold + B-code disambiguation
rep("S",
    "### G.2 Quyết định của anh Hung" + N + N,
    "### G.2 Quyết định của anh Hung" + N + N
    + "Các đợt quyết định xếp theo thứ tự thời gian, mỗi đợt một tiểu mục. Mã B1–B13 là của review ngày 2026-11-18; mã B1–B5 là của review ngày 2026-11-26. Ở các mục khác của addendum, mã B không ghi ngày là của review ngày 2026-11-18." + N + N)

# S4: date labels -> level-4 headings (table content untouched)
rep("S", N + "**Ngày 2026-11-17:**" + N, N + "#### Ngày 2026-11-17" + N + N)
rep("S", N + "**Ngày 2026-11-18:**" + N, N + "#### Ngày 2026-11-18" + N + N)
rep("S", "**Ngày 2026-11-18, khi cập nhật PRD từ research làm mới**",
    "#### Ngày 2026-11-18, khi cập nhật PRD từ research làm mới")
rep("S", "**Ngày 2026-11-18, sau review PRD** (nhóm B của `review-consolidated.md`)",
    "#### Ngày 2026-11-18, sau review PRD (nhóm B của `review-consolidated.md`)")
rep("S", "**Ngày 2026-11-18, quyết định bổ sung** (sau khi sửa PRD theo review)",
    "#### Ngày 2026-11-18, quyết định bổ sung sau khi sửa PRD theo review")
rep("S",
    "**Ngày 2026-11-25 và 2026-11-26: Mạng affiliate trực tiếp, Chính sách phí, Chính sách thuế** (theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`, khuyến nghị K1–K13)",
    "#### Ngày 2026-11-25 và 2026-11-26: Mạng affiliate trực tiếp, Chính sách phí, Chính sách thuế" + N + N
    + "Theo research `market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25`, khuyến nghị K1–K13.")
rep("S",
    "**Ngày 2026-11-26, sau review lần hai** (nhóm B của `review-consolidated-2026-11-26.md`). Các quyết định này",
    "#### Ngày 2026-11-26, sau review lần hai (nhóm B của `review-consolidated-2026-11-26.md`)" + N + N
    + "Các quyết định này")

# S5: double blank line before G.3
rep("S", N + N + N + "### G.3", N + N + "### G.3")

# S6: §K heading FR range (K.9 covers FR-117..FR-120)
rep("S", "## K. Mạng affiliate trực tiếp — gợi ý kỹ thuật (cho PRD §5.19, FR-86, FR-94 đến FR-116)",
    "## K. Mạng affiliate trực tiếp — gợi ý kỹ thuật (cho PRD §5.19, FR-86, FR-94 đến FR-120)")

# S7: K.x heading style aligned with A–J ("cho FR-…"); K.4 gets its FR
rep("S", "### K.1 Bộ trường postback (PRD FR-103)", "### K.1 Bộ trường postback (cho FR-103)")
rep("S", "### K.2 Cơ chế xác thực (PRD FR-86, FR-103, NFR-17)", "### K.2 Cơ chế xác thực (cho FR-86, FR-103, NFR-17)")
rep("S", "### K.3 Điểm nhận click và cách lưu `click_id` (PRD FR-102)", "### K.3 Điểm nhận click và cách lưu `click_id` (cho FR-102)")
rep("S", "### K.4 Nền tảng web × khả năng tích hợp (theo research Sản phẩm 2)",
    "### K.4 Nền tảng web × khả năng tích hợp (cho FR-104; theo research Sản phẩm 2)")
rep("S", "### K.5 Thứ tự plugin (PRD FR-104)", "### K.5 Thứ tự plugin (cho FR-104)")
rep("S", "### K.6 Mốc phí quốc tế và biểu phí khởi điểm (PRD FR-94)", "### K.6 Mốc phí quốc tế và biểu phí khởi điểm (cho FR-94)")
rep("S", "### K.7 Bộ quy tắc gian lận khởi điểm (PRD FR-116, theo research Sản phẩm 5)",
    "### K.7 Bộ quy tắc gian lận khởi điểm (cho FR-116; theo research Sản phẩm 5)")
rep("S", "### K.8 Thời hạn khóa đơn: mốc tham chiếu (PRD FR-108)", "### K.8 Thời hạn khóa đơn: mốc tham chiếu (cho FR-108)")
rep("S", "### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (PRD FR-109 đến FR-111, FR-117 đến FR-120)",
    "### K.9 Tài khoản trả trước, hóa đơn và ghi sổ (cho FR-109 đến FR-111, FR-117 đến FR-120)")

# S8: K.1 legend (✔ means something else in §J)
rep("S",
    "cộng trường trạng thái theo mẫu sửa action của Impact [M-58]." + N + N + "| Trường |",
    "cộng trường trạng thái theo mẫu sửa action của Impact [M-58]. Cột \"Bắt buộc\": ✔ là luôn bắt buộc; ◐ là bắt buộc có điều kiện, điều kiện ghi ở cột \"Ý nghĩa\" hoặc ngay trong ô." + N + N + "| Trường |")

# S9: date-qualify 2026-11-26 B-codes outside §G.2
rep("S", "(PRD FR-105, quyết định B5).", "(PRD FR-105, quyết định B5 ngày 2026-11-26).")
rep("S", "không tính Hoa hồng sale (quyết định B3)", "không tính Hoa hồng sale (quyết định B3 ngày 2026-11-26)")
rep("S", "quá 90 ngày thì tự hủy (quyết định B5);", "quá 90 ngày thì tự hủy (quyết định B5 ngày 2026-11-26);")

# S10: pointer clarity in §E
rep("S", "Endpoint và giới hạn chi tiết: J-8.1 đến J-8.4.",
    "Endpoint và giới hạn chi tiết nằm ở §J.1, dòng J-8.1 đến J-8.4.")

# ---------------- PROSE ----------------
rep("P", "`axios` để lần theo redirect của link rút gọn.", "`axios` để lần theo chuyển hướng (redirect) của link rút gọn.")
rep("P", "`cheerio` để đọc HTML nhẹ.", "`cheerio` để phân tích HTML gọn nhẹ.")
rep("P", "hiệu ứng kính mờ phải được kiểm độ tương phản đạt WCAG 2.1 AA",
    "hiệu ứng kính mờ phải được kiểm tra để độ tương phản đạt WCAG 2.1 AA")
rep("P", "Có người duyệt cho Sản phẩm nhiều traffic.", "Có người duyệt cho Sản phẩm có nhiều lượt truy cập.")
rep("P", "hạ tầng deep link riêng", "hạ tầng deeplink riêng", count=2)
rep("P", "Dùng short link affiliate. Short link này tự mở app", "Dùng link rút gọn affiliate. Link này tự mở app")
rep("P", "link ngắn của nền tảng chuyển hướng 302", "link rút gọn của nền tảng chuyển hướng 302")
rep("P", "cách chuyển hướng của từng short link (30x hay JS), bằng `curl -IL`",
    "cách chuyển hướng của từng link rút gọn (30x hay JS) bằng `curl -IL`")
rep("P", "mã hóa mã Thành viên thành chuỗi chữ-số ngắn", "mã hóa mã Thành viên thành chuỗi chữ và số ngắn")
rep("P", "| Mọi merchant AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm bán chạy theo merchant |",
    "| Mọi Nhà bán trên AccessTrade (`/v1/top_products`) | Khoảng 50 sản phẩm bán chạy theo Nhà bán |")
rep("P", "8. Tín hiệu xu hướng (mọi merchant AccessTrade)", "8. Tín hiệu xu hướng (mọi Nhà bán trên AccessTrade)")
rep("P", "sản phẩm \"bán chạy\" theo merchant và khoảng ngày", "sản phẩm \"bán chạy\" theo Nhà bán và khoảng ngày")
rep("P", "Bộ kết nối không khai cơ chế nào trong ba cơ chế trên thì", "Bộ kết nối không khai cơ chế nào ở trên thì")
rep("P",
    "Đoạn ghi (suy luận) là suy luận của research hoặc của PRD, chưa có nguồn nói thẳng. PRD chỉ nêu năng lực và hệ quả kiểm thử được; các chi tiết dưới đây là cơ chế, kiến trúc được chọn cách làm khác nếu giữ đúng hệ quả.",
    "Chỗ ghi \"(suy luận)\" là suy luận của research hoặc của PRD, chưa có nguồn nói thẳng. PRD chỉ nêu năng lực và hệ quả kiểm thử được. Các chi tiết dưới đây là cơ chế gợi ý; kiến trúc được chọn cách làm khác, miễn giữ đúng các hệ quả đó.")
rep("P", "Dựa trên Awin [M-56], cộng trường trạng thái theo mẫu sửa action của Impact [M-58].",
    "Bộ trường dựa trên Awin [M-56], thêm trường trạng thái theo cách Impact sửa action [M-58].")
rep("P",
    "Awin không tính S2S đến muộn hơn 3 phút so với request phía client khi ưu tiên phương thức tracking, và khuyên gửi trong 2 phút đầu [M-56].",
    "Khi xét ưu tiên giữa các phương thức tracking, Awin không tính lời gọi S2S đến muộn hơn 3 phút so với request phía client, và khuyên gửi trong 2 phút đầu [M-56].")
rep("P", "plugin nên gửi ngay khi đơn tạo (suy luận)", "plugin nên gửi ngay khi đơn được tạo (suy luận)")
rep("P",
    "- **Mã nhúng JavaScript:** mã nhúng chạy trên trình duyệt người mua, nên mã của nó là công khai, chỉ định danh Nhà bán, không phải xác thực.",
    "- **Mã nhúng JavaScript:** Mã nhúng chạy trên trình duyệt người mua, nên mã của nó là công khai. Mã này chỉ định danh Nhà bán, không dùng để xác thực.")
rep("P", "- Phản hồi webhook dưới 5 giây và theo dõi trạng thái đăng ký. Haravan",
    "- Plugin phản hồi webhook dưới 5 giây và theo dõi trạng thái đăng ký webhook. Haravan")
rep("P", "- Khóa xoay được; khóa cũ còn hiệu lực 24 giờ (PRD FR-98).",
    "- Khóa đổi được (xoay khóa); sau khi đổi, khóa cũ còn hiệu lực 24 giờ (PRD FR-98).")
rep("P",
    "Câu hỏi còn mở về Haravan, Sapo, Shopify ở PRD §13 Q33, Q34. Cho tới khi spike xong,",
    "Câu hỏi còn mở về Haravan, Sapo, Shopify nằm ở PRD §13 Q33, Q34. Cho tới khi có kết quả thử nghiệm kỹ thuật (spike),")
rep("P", "Cổng Nhà bán và Cổng Sale hiện con số thực tế của từng Bộ kết nối",
    "Cổng Nhà bán và Cổng Sale hiển thị cookie window thực tế của từng Bộ kết nối")
rep("P", "Chính sách trả publisher ở VN: AccessTrade trả ngày 18 và 25",
    "Cách các mạng ở VN trả tiền cho publisher: AccessTrade trả ngày 18 và 25")
rep("P", "| CTC dưới 5 giây; mức nền của TMĐT là 10–30 phút |",
    "| CTC (thời gian từ click tới chuyển đổi) dưới 5 giây; mức nền của TMĐT là 10–30 phút |")
rep("P", "| CVR vượt chuẩn kênh:", "| CVR (tỉ lệ chuyển đổi) vượt chuẩn kênh:")
rep("P", "| Tự mua, hoàn hủy cao |", "| Tự mua, tỉ lệ hoàn và hủy cao |")
rep("P", "| Sale tự mua để lấy hoa hồng, không hủy |", "| Đơn tự mua (Sale mua để lấy hoa hồng, không hủy) |")
rep("P", "Ngưỡng CTC giữa các trang của Everflow không thống nhất (5 giây và 15 giây);",
    "Các trang của Everflow nêu ngưỡng CTC không thống nhất (5 giây và 15 giây);")
rep("P", "- Impact chỉ cho sửa hoặc đảo action trước locking date; sau đó bù bằng make-good [M-58].",
    "- Impact chỉ cho sửa hoặc đảo action trước ngày khóa (locking date); sau đó bù bằng giao dịch make-good [M-58].")
rep("P",
    "- Bút toán ở Sổ cái Chủ hệ thống, gợi ý; kế toán xác nhận cách hạch toán, nhất là phần chia cho Thành viên của đơn không có Sale:",
    "- Bút toán gợi ý ở Sổ cái Chủ hệ thống (kế toán xác nhận cách hạch toán, nhất là phần chia cho Thành viên của đơn không có Sale):")
rep("P", "Mỗi bút toán có khóa idempotent theo cặp", "Mỗi bút toán có khóa chống ghi trùng (idempotency key) theo cặp")

out = t.encode("utf-8")
assert out.count(b"\n") == out.count(b"\r\n"), "CRLF broken"
open(PATH, "wb").write(out)
print(done)
