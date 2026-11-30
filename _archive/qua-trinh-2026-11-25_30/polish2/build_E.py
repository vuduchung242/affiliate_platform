import json
P = r"E:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md"
OUT = r"C:\Users\Hung\AppData\Local\Temp\claude\90dc7756b4f15b4f\f0fcd677-8f38-4d0d-a76a-a1a01e9942e0\scratchpad\polish2\proposals_E.json"
t = open(P, encoding='utf-8', newline='').read()
E = []


def e(old, new, kind, why):
    E.append(dict(old=old, new=new, kind=kind, why=why))


# §7
e("Research khuyên mẫu Awin, tức ghi doanh thu", "Research khuyên dùng mẫu Awin, tức ghi doanh thu", "prose", "Thiếu động từ")
e("  Bật trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro", "  Bật Tài khoản trả trước từ ngày đầu, cộng với ghi sổ kiểu Admitad, là mức rủi ro", "prose", "Dùng đúng thuật ngữ §3 thay cách gọi tắt")
e("nhiều khả năng nền tảng mất miễn trừ dành cho doanh nghiệp nhỏ [40]", "nhiều khả năng mất miễn trừ dành cho doanh nghiệp nhỏ [40]", "prose", "Bỏ chủ ngữ lặp 'nền tảng'")
e("thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1).", "thu dấu vết thiết bị và mạng để chống gian lận có mục đích đồng ý riêng (FR-1);", "structure", "Dấu kết mục danh sách đồng nhất với các mục trước (;)")
e("Điều khoản Nhà bán trực tiếp có điều khoản xử lý dữ liệu (FR-115).", "Điều khoản Nhà bán trực tiếp có phần xử lý dữ liệu (FR-115).", "prose", "Tránh lặp 'điều khoản'")
e("phải kiểm tra advertiser và giấy tờ sản phẩm", "phải kiểm tra người quảng cáo và giấy tờ sản phẩm", "prose", "Chữ tiếng Anh không cần thiết; 'người quảng cáo' là từ của Luật Quảng cáo")
e("Cờ cảnh báo với Nhà bán đã biết là cấm chỉ để thông tin.", "Với Nhà bán đã biết là cấm, cờ cảnh báo chỉ mang tính thông tin.", "prose", "Câu lủng củng, dễ đọc nhầm 'cấm chỉ'")
e("Luật Quảng cáo 75/2025 Điều 15a coi bên chuyển tải quảng cáo phải chịu trách nhiệm về nội dung.", "Luật Quảng cáo 75/2025 Điều 15a buộc bên chuyển tải quảng cáo chịu trách nhiệm về nội dung.", "prose", "Bỏ cấu trúc 'coi ... phải'")
# §9.3
e("| Ra mắt công khai | Chủ hệ thống, với luật sư | Mọi Nhà bán giữ ở Thử nghiệm nội bộ;", "| Ra mắt công khai | Chủ hệ thống, với luật sư | Mọi Nhà bán giữ ở *Thử nghiệm nội bộ*;", "structure", "Trạng thái viết nghiêng như các chỗ khác (cùng ô đã có *Thử nghiệm nội bộ*)")
e("ĐK-12 là điều kiện để giữ công tắc bật; ý kiến bất lợi thì công tắc tắt (R-26).", "ĐK-12 là điều kiện để giữ công tắc bật; có ý kiến bất lợi thì công tắc tắt (R-26).", "prose", "Thiếu động từ 'có'")
# §10
e("Các phần của Trụ cột 5 chưa đạt điều kiện ra mắt ở trạng thái tắt (ĐK-13 đến ĐK-15)", "Các phần của Trụ cột 5 chưa đạt điều kiện thì ra mắt ở trạng thái tắt (ĐK-13 đến ĐK-15)", "prose", "Câu đọc như 'chưa đạt điều kiện ra mắt'; thêm 'thì' tách vế điều kiện")
e("Social Publisher đăng công khai là một Điều kiện ra mắt (§9.3 ĐK-8, §13 Q11)", "Social Publisher chỉ đăng công khai khi đạt Điều kiện ra mắt (§9.3 ĐK-8, §13 Q11)", "prose", "Câu gốc nói tính năng 'là' Điều kiện ra mắt; đúng ra là bị chặn bởi ĐK-8 như bảng §9.3")
e("Anh chấp nhận rủi ro (quyết định 2026-11-26), lý do nguồn lực của hệ thống mới.", "Anh chấp nhận rủi ro (quyết định 2026-11-26), vì nguồn lực của hệ thống mới.", "prose", "Thiếu từ nối; đồng nhất với cách nói ở §7")
e("phụ thuộc việc tích hợp nhà cung cấp eKYC (§13 Q32). Xem lại ở §13 Q32 |", "phụ thuộc việc tích hợp nhà cung cấp eKYC. Xem lại ở §13 Q32 |", "prose", "Bỏ tham chiếu lặp liền nhau tới Q32 (vẫn còn một tham chiếu)")
e("**Anh chấp nhận rủi ro** (quyết định 2026-11-26). Bật trả trước từ ngày đầu,", "**Anh chấp nhận rủi ro** (quyết định 2026-11-26). Bật Tài khoản trả trước từ ngày đầu,", "prose", "Dùng đúng thuật ngữ §3")
e("Ý kiến bất lợi cho Tài khoản trả trước thì tắt công tắc và chuyển Nhà bán sang Hợp đồng đối soát (FR-119).", "Ý kiến bất lợi cho Tài khoản trả trước thì tắt công tắc và chuyển Nhà bán trực tiếp sang Hợp đồng đối soát (FR-119).", "prose", "Thuật ngữ đúng: Nhà bán trực tiếp")
# §13 format unification
fm = [
    ("*(Người phụ trách: Chủ hệ thống · xem lại khi AccessTrade hoặc mạng khác mở chiến dịch Tiki)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi AccessTrade hoặc mạng khác mở chiến dịch Tiki."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại khi chạy bộ kiểm thử attribution (§9.3))*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi chạy bộ kiểm thử attribution (§9.3)."),
    ("*(Người phụ trách: Kế toán · xem lại khi có tài khoản Shopee Affiliate)*", "Người chịu trách nhiệm: Kế toán. Xem lại khi có tài khoản Shopee Affiliate."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại khi có nguồn Deal chính thức; hiện nhập tay trong CMS)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi có nguồn Deal chính thức; hiện nhập tay trong CMS."),
    ("*(Người phụ trách: Chủ hệ thống, luật sư · xem lại trước khi bật Nhận định giá (FR-43) công khai)*", "Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi bật Nhận định giá (FR-43) công khai."),
    ("*(Người phụ trách: Admin vận hành · xem lại khi TikTok xác nhận Content Posting API cho tài khoản VN)*", "Người chịu trách nhiệm: Admin vận hành. Xem lại khi TikTok xác nhận Content Posting API cho tài khoản VN."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại khi tuyển Biên tập viên bên ngoài)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi tuyển Biên tập viên bên ngoài."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại khi đọc được điều khoản đầy đủ của từng Chương trình)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại khi đọc được điều khoản đầy đủ của từng Chương trình."),
    ("*(Người phụ trách: Admin vận hành · xem lại khi có tài khoản AccessTrade)*", "Người chịu trách nhiệm: Admin vận hành. Xem lại khi có tài khoản AccessTrade."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại mỗi quý bằng bảng so sánh FR-88)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại mỗi quý bằng bảng so sánh FR-88."),
    ("*(Người phụ trách: Chủ hệ thống · xem lại trước khi mở Lĩnh vực Du lịch)*", "Người chịu trách nhiệm: Chủ hệ thống. Xem lại trước khi mở Lĩnh vực Du lịch."),
    ("*(Người phụ trách: Chủ hệ thống, luật sư · xem lại trước khi mở Ngành hàng tour trọn gói)*", "Người chịu trách nhiệm: Chủ hệ thống, với luật sư. Xem lại trước khi mở Ngành hàng tour trọn gói."),
]
for o, n in fm:
    e(o, n, "structure", "Đồng nhất khuôn mục Q với đa số: 'Người chịu trách nhiệm: X. Xem lại ...' thay cho chú thích nghiêng 'Người phụ trách · xem lại'")
e("Ngưỡng nay là tham số chi trả, và Phí chuyển khoản là quy tắc phí, của Chính sách phí; cả hai giữ mặc định cũ (FR-94).", "Ngưỡng nay thuộc Chính sách phí dưới dạng tham số chi trả, Phí chuyển khoản dưới dạng quy tắc phí; cả hai giữ mặc định cũ (FR-94).", "prose", "Cụm 'của Chính sách phí' chen ở cuối gây khó đọc")
e("công tắc Tài khoản trả trước bật từ ngày ra mắt, và tắt khi ý kiến bất lợi, §9.3 ĐK-12, R-26", "công tắc Tài khoản trả trước bật từ ngày ra mắt, và tắt khi có ý kiến bất lợi, §9.3 ĐK-12, R-26", "prose", "Thiếu động từ 'có'")
# §14
e("- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất. FR-119: khi tắt công tắc, phần còn dùng được được trừ dần", "- FR-109: Ngưỡng cảnh báo Số dư trả trước bằng Tổng Nhà bán trả của 7 ngày gần nhất.\r\n- FR-119: Khi tắt công tắc, phần còn dùng được sẽ được trừ dần", "structure", "Tách hai FR thành hai mục chỉ mục như các mục khác; bỏ 'được được'. new chứa CRLF")
e("khoản nạp không được nhận được hoàn trong 5 ngày làm việc.", "khoản nạp không được phép nhận thì được hoàn trong 5 ngày làm việc.", "prose", "Câu tối nghĩa; dùng đúng cụm 'không được phép nhận' của FR-109")

bad = [(t.count(x['old']), x['old'][:60]) for x in E if t.count(x['old']) != 1 or '\r' in x['old'] or '\n' in x['old']]
print('bad', bad)
E = [x for x in E if t.count(x['old']) == 1 and '\r' not in x['old'] and '\n' not in x['old']]
F = [
    {"where": "§13 Q41", "issue": "Q41 ghi việc cần làm: ghi quyết định 'bỏ hồ sơ đánh giá tác động khỏi Điều kiện ra mắt' vào memlog dạng (override) ở lần cập nhật PRD kế tiếp. .memlog.md hiện chưa có dòng override này. Đây là việc tồn đọng, không phải câu chữ; không sửa."},
    {"where": "§13 Q29", "issue": "Hai lần 'Gộp thêm:' trong cùng mục; có thể gộp, nhưng 'Gộp thêm' đánh dấu câu hỏi đã nhập từ chỗ khác nên giữ."},
    {"where": "§13 Q9, Q11", "issue": "Q9 không có Người chịu trách nhiệm/Xem lại (đã xử lý bằng cấu hình FR-2, có thể nên rời khỏi 'Câu hỏi còn mở'); Q11 thiếu câu 'Xem lại ...'. Bổ sung là thêm nội dung nên không sửa."},
    {"where": "§10 R-33, §13 Q41", "issue": "'NĐ 330' không ghi năm ban hành, trong khi các văn bản khác đều ghi số/năm. Không rõ năm nên không sửa."},
    {"where": "§13 Q45", "issue": "Câu 'Có đặt dư nợ tối đa sau khi Chiến dịch tự dừng mà nền tảng vẫn ghi Hoa hồng sale không?' khó hiểu. Không chắc nghĩa nên không sửa."},
    {"where": "§7 Dữ liệu cá nhân", "issue": "Danh sách con trộn mục ngắn kết thúc ';' với hai mục nhiều câu kết thúc '.' (dữ liệu Sale, dữ liệu người mua của Mạng trực tiếp). Đã đổi một dấu; hai mục cuối có thể tách thành tiểu mục riêng nếu muốn."},
    {"where": "§10 R-12", "issue": "Dùng 'claim' (tiếng Anh) nhiều lần; có thể thay bằng 'nhận định', nhưng có thể là thuật ngữ của bmad-deep-recon nên giữ."},
]
json.dump({"edits": E, "flagged": F}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(E), len(F))
