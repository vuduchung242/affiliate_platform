P = r"e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/addendum.md"
t = open(P, encoding='utf-8', newline='').read()
assert '\n' not in t.replace('\r\n', '')
t = t.replace('\r\n', '\n')
count = 0
def rep(old, new):
    global t, count
    n = t.count(old)
    assert n == 1, (n, old[:80])
    t = t.replace(old, new); count += 1

# Terminology (§3): "Sàn" alone -> "Sàn TMĐT"; FR-9 title uses "app Nhà bán"
rep("## B. Tuyến dữ liệu theo từng Sàn (theo research)", "## B. Tuyến dữ liệu theo từng Sàn TMĐT (theo research)")
rep("## C. Cơ chế mở thẳng app Sàn (cho FR-9, FR-53)", "## C. Cơ chế mở thẳng app Nhà bán (cho FR-9, FR-53)")
rep("Bảng xếp hạng ngay trên sàn không có kênh chính thức;", "Bảng xếp hạng ngay trên Sàn TMĐT không có kênh chính thức;")
rep("§B (tuyến dữ liệu theo Sàn)", "§B (tuyến dữ liệu theo Sàn TMĐT)")
rep("| Không tìm thấy API Voucher của Sàn |", "| Không tìm thấy API Voucher của Sàn TMĐT |")
rep("Research không có nguồn nào về API Voucher của Sàn;", "Research không có nguồn nào về API Voucher của Sàn TMĐT;")
rep("| 3/4 Sàn đi qua một API đối soát.", "| 3/4 Sàn TMĐT đi qua một API đối soát.")
rep("**Flash sale:** không Sàn nào có API flash sale chính thức;", "**Flash sale:** không Sàn TMĐT nào có API flash sale chính thức;")
rep("**Bảng xếp hạng ngành và top tìm kiếm trên Sàn:**", "**Bảng xếp hạng ngành và top tìm kiếm trên Sàn TMĐT:**")
rep("**Voucher của Sàn:** không có nguồn nào", "**Voucher của Sàn TMĐT:** không có nguồn nào")
# Terminology: Hoa hồng, Shop (capitalized terms of §3)
rep("Shopee chỉ trả hoa hồng cho link do hệ thống affiliate sinh", "Shopee chỉ trả Hoa hồng cho link do hệ thống affiliate sinh")
rep("Chỉ link do hệ thống affiliate sinh mới được tính hoa hồng |", "Chỉ link do hệ thống affiliate sinh mới được tính Hoa hồng |")
rep("| Nhận hoa hồng qua Reels và bài Feed;", "| Nhận Hoa hồng qua Reels và bài Feed;")
rep("tỉ lệ Hoa hồng, tên shop, `offerLink`", "tỉ lệ Hoa hồng, tên Shop, `offerLink`")
rep("**URL video/media của shop trong feed:**", "**URL video/media của Shop trong feed:**")
# Self-references inside the addendum
rep("(NFR-12, FR-49, addendum §B);", "(NFR-12, FR-49, §B);")
# G.1 label duplicated the subsection heading
rep("**Khuyến nghị của research (R1):**", "**Cắt phạm vi (R1):**")
# Clumsy sentences
rep("Dùng LLM hoặc cross-encoder xác minh từng cặp.", "Dùng LLM hoặc cross-encoder để xác minh từng cặp.")
rep("Story có link được đăng tay.", "Story có gắn link thì đăng tay.")
rep("- Mã QR chuyển khoản có thể sinh theo chuẩn VietQR/NAPAS 247, với nội dung chứa mã Yêu cầu chi trả.",
    "- Mã QR chuyển khoản có thể sinh theo chuẩn VietQR/NAPAS 247, với nội dung chuyển khoản chứa mã Yêu cầu chi trả.")
rep("**Kiểm tên chủ tài khoản (PRD FR-29):** bản đầu, Kế toán nhập tay", "**Kiểm tên chủ tài khoản (PRD FR-29):** ở bản đầu, Kế toán nhập tay")
rep("Khung xử lý được du lịch thì phần lớn Lĩnh vực khác", "Nếu khung xử lý được du lịch thì phần lớn Lĩnh vực khác")
rep("**Ranh giới code:** chỉ ba việc cần phát hành phiên bản mới:", "**Ranh giới code:** chỉ ba việc sau cần phát hành phiên bản mới:")
rep("những gì phải xin hoặc đăng ký trước khi mở từng luồng. Mục này bổ sung cho §B",
    "những gì phải xin hoặc đăng ký trước khi mở từng luồng. Danh mục này bổ sung cho §B")
rep("- Với nhà cung cấp mà cả hai research không nhắc tới", "- Với nhà cung cấp mà cả hai research đều không nhắc tới")
rep("Cột \"Chặn luồng tiền\" đánh dấu việc nào, nếu chưa xong, làm đứng một trong ba khâu:",
    "Cột \"Chặn luồng tiền\" đánh dấu những việc mà nếu chưa xong sẽ làm đứng một trong ba khâu:")
rep("| — : Quyền hoàn tiền mặc định *Cho phép*;", "| Không chặn: Quyền hoàn tiền mặc định *Cho phép*;")
rep("- Không dùng cách nào trong ba cách trên thì Bộ kết nối không được bật nhận postback;",
    "- Bộ kết nối không khai cơ chế nào trong ba cơ chế trên thì không được bật nhận postback;")

open(P, 'w', encoding='utf-8', newline='').write(t.replace('\n', '\r\n'))
print("prose edits:", count)
