"""Bước 2: chuốt văn (structure rồi prose). Không đổi số liệu, kết luận, độ tin cậy, [n]."""
import re
import sys
from pathlib import Path

path = Path(sys.argv[1])
text = path.read_text(encoding="utf-8")
before_markers = re.findall(r"\[\d+\]", text)

EDITS = [
    # --- structure ---
    ("ex-conditions",
     "Nhưng chỉ nên ra mắt sau khi chốt ba điều kiện pháp lý: eKYC sale theo Điều 25 Luật 122/2025, cấu trúc tài khoản trả trước sao cho không thành dịch vụ trung gian thanh toán theo NĐ 52/2024, và sửa FR-89, vì",
     "Nhưng chỉ nên ra mắt sau khi chốt ba điều kiện pháp lý: (1) eKYC sale theo Điều 25 Luật 122/2025; (2) cấu trúc tài khoản trả trước sao cho không thành dịch vụ trung gian thanh toán theo NĐ 52/2024; (3) sửa FR-89, vì"),
    ("p4-postback-head",
     "**Các trường của postback** (dựa trên Awin [56], cộng trường trạng thái theo mẫu sửa action của Impact [58]):",
     "**Các trường của postback.** Dựa trên Awin [56], cộng trường trạng thái theo mẫu sửa action của Impact [58]:"),
    ("p4-fee-head",
     "**Biểu phí khởi điểm** *(suy luận, dựa trên mốc quốc tế, vì VN không công khai)*:",
     "**Biểu phí khởi điểm.** *(Suy luận, dựa trên mốc quốc tế, vì VN không công khai.)*"),
    # --- prose ---
    ("intro-repeat",
     "> Đây là bản tổng hợp từ 10 digest (D1–D5, mỗi hướng 2 vòng), mọi nguồn truy cập ngày 2026-11-25.",
     "> Bản tổng hợp từ 10 digest (D1–D5, mỗi hướng 2 vòng); mọi nguồn truy cập ngày 2026-11-25."),
    ("ex-tracker",
     "nhưng hai tracker cho số rất khác nhau (58,9% và 74,2%)",
     "nhưng hai trang thống kê cho số rất khác nhau (58,9% và 74,2%)"),
    ("d1-size",
     "Độ tin cậy: trung bình. Số liệu do chính một mạng tự công bố, đã 22 tháng.",
     "Độ tin cậy: trung bình, vì số liệu do chính một mạng tự công bố và đã cũ 22 tháng."),
    ("d1-onboarding",
     "Onboarding tính $250/giờ.",
     "Phí triển khai ban đầu (onboarding) tính $250/giờ."),
    ("d1-nqc",
     "tước quyền lợi nếu publisher ký thẳng với nhà quảng cáo [2]",
     "tước quyền lợi nếu publisher ký thẳng với nhãn hàng [2]"),
    ("d2-snippet",
     "Cả hai trang đều trả 403, chỉ đọc được qua snippet.",
     "Cả hai trang đều trả 403, chỉ đọc được qua đoạn trích tìm kiếm."),
    ("d3-snippet",
     "Độ tin cậy: trung bình, vì chỉ đọc qua snippet.",
     "Độ tin cậy: trung bình, vì chỉ đọc qua đoạn trích tìm kiếm."),
    ("d3-nqc1",
     "Với nhà quảng cáo có IP động, dùng `security_token` trong URL.",
     "Với nhãn hàng có IP động, dùng `security_token` trong URL."),
    ("d3-nqc2",
     "whitelist IP và domain theo nhà quảng cáo, mặc định tắt",
     "whitelist IP và domain theo nhãn hàng, mặc định tắt"),
    ("d3-ecom",
     "(mức nền e-com 10–30 phút);",
     "(mức nền của TMĐT là 10–30 phút);"),
    ("d3-conv",
     "  - conversion đến sau hơn 24 giờ là dấu hiệu click stuffing;",
     "  - chuyển đổi đến sau hơn 24 giờ là dấu hiệu click stuffing;"),
    ("d4-luat122",
     "Luật 122 không thấy mốc lùi [82].",
     "Trong Luật 122 không thấy mốc lùi [82]."),
    ("d4-chuacoVB",
     "- Chưa có văn bản, công văn hay bình luận nào về số dư trả trước",
     "- Chưa tìm thấy văn bản, công văn hay bình luận nào về số dư trả trước"),
    ("d4-snippet",
     "và 5% sau đó (snippet) [22].",
     "và 5% sau đó (chỉ đọc qua đoạn trích tìm kiếm) [22]."),
    ("p1-onboarding",
     "$500/tháng (Essentials); onboarding $250/giờ [12]",
     "$500/tháng (Essentials); triển khai ban đầu $250/giờ [12]"),
    ("p3-onboarding",
     "**Sàng lọc nhãn hàng và sản phẩm khi onboarding.**",
     "**Sàng lọc nhãn hàng và sản phẩm khi tiếp nhận.**"),
    ("p4-repeat",
     "Với nhãn hàng VN, nên để nhãn hàng tự chọn hành vi này trong hợp đồng",
     "Với nhãn hàng VN, nên cho họ tự chọn hành vi này trong hợp đồng"),
    ("p5-ecom",
     "CTC dưới 5 giây, trong khi mức nền e-com là 10–30 phút",
     "CTC dưới 5 giây, trong khi mức nền của TMĐT là 10–30 phút"),
    ("p5-bot",
     "| Bot, conversion tự động | CTC dưới 15 giây; có conversion mà thiếu sự kiện phễu;",
     "| Bot, chuyển đổi tự động | CTC dưới 15 giây; có chuyển đổi mà thiếu sự kiện phễu;"),
    ("p5-stuffing",
     "Conversion đến hơn 24 giờ sau click; trên 30% conversion của chiến dịch đến sau 24 giờ",
     "Chuyển đổi đến hơn 24 giờ sau click; trên 30% chuyển đổi của chiến dịch đến sau 24 giờ"),
    ("k5-snippet",
     "Hai nguồn thị phần mâu thuẫn và đều là snippet;",
     "Hai nguồn thị phần mâu thuẫn và đều chỉ đọc qua đoạn trích tìm kiếm;"),
    ("k11-conv",
     "cảnh báo khi trên 30% conversion đến sau 24 giờ;",
     "cảnh báo khi trên 30% chuyển đổi đến sau 24 giờ;"),
]

for eid, old, new in EDITS:
    n = text.count(old)
    assert n == 1, f"{eid}: expected 1 match, found {n}: {old!r}"
    text = text.replace(old, new)

after_markers = re.findall(r"\[\d+\]", text)
assert before_markers == after_markers, "citation markers changed"
path.write_text(text, encoding="utf-8")
print(f"applied {len(EDITS)} edits; markers unchanged ({len(after_markers)})")
