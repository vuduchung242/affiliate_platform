import sys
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

# S1 intro: source and notation conventions
rep("Các số `[n]` trỏ tới phụ lục nguồn trong research.md.",
    "Các số `[n]` trỏ tới phụ lục nguồn của research kỹ thuật, `[D-n]` tới phụ lục nguồn của research domain (đường dẫn ở quy ước của §J). `R` kèm số không gạch nối (R1, R4…) là khuyến nghị của research kỹ thuật, khác với rủi ro `R-n` trong PRD §10.")
# S2-S4, S9 headings: FR lists match content
rep("## C. Cơ chế mở thẳng app Sàn (cho FR-9)", "## C. Cơ chế mở thẳng app Sàn (cho FR-9, FR-53)")
rep("## D. Sub_id (cho FR-8, FR-53)", "## D. Sub_id (cho FR-8, FR-53, FR-56)")
rep("## F. Chuyển khoản thủ công (cho FR-30)", "## F. Chuyển khoản thủ công (cho FR-29, FR-30, FR-90)")
rep("### J.4 Xác thực postback và file đối soát (cho FR-86, FR-20)", "### J.4 Xác thực postback và file đối soát (cho FR-20, FR-86)")
# S5 pointers from overview tables to §J detail
rep("`[NOTE: cột Tiki chỉ để tham khảo.",
    "Endpoint, hạn mức và trạng thái bằng chứng chi tiết theo từng luồng nằm ở §J.1.\n\n`[NOTE: cột Tiki chỉ để tham khảo.")
rep("Bảng xếp hạng ngay trên sàn không có kênh chính thức;",
    "Endpoint và giới hạn chi tiết: J-8.1 đến J-8.4.\n\nBảng xếp hạng ngay trên sàn không có kênh chính thức;")
# S6 §E Shopee max 500 aligned with §B/J-1.1 caveat (adds citation only)
rep("sắp theo lượt bán hoặc hoa hồng; tối đa 500 kết quả |",
    "sắp theo lượt bán hoặc hoa hồng; tối đa 500 kết quả (theo wrapper [99]) |")
# S7 §J.1 normalize evidence-cell separators and FR order; self-reference
rep("| ✖ (với custom scheme); ? (với Universal/App Link) |", "| ✖ (với custom scheme) / ? (với Universal/App Link) |")
rep("| ✔ (sự tồn tại của báo cáo [28]); ~ (chi tiết trường) |", "| ✔ (sự tồn tại của báo cáo [28]) / ~ (chi tiết trường) |")
rep("| ✔ (API); ~ (link) |", "| ✔ (API) / ~ (link) |")
rep("| ? (nhà cung cấp); ✔ (benchmark) |", "| ? (nhà cung cấp) / ✔ (benchmark) |")
rep("| `productOfferV2` theo từ khóa | FR-16, FR-17, FR-10 |", "| `productOfferV2` theo từ khóa | FR-10, FR-16, FR-17 |")
rep("| Xác minh từng cặp ứng viên | FR-19, FR-10, FR-17 |", "| Xác minh từng cặp ứng viên | FR-10, FR-17, FR-19 |")
rep("| 5 (FR-19, FR-10, FR-17) |", "| 5 (FR-10, FR-17, FR-19) |")
rep("| ? | ? | — (addendum §F) |", "| ? | ? | — (§F) |")

# S8 regroup §G (contents of blocks unchanged)
start = t.index("## G. Phương án phạm vi đã cân nhắc\n")
end = t.index("## H. Đối thủ")
g = t[start:end]
markers = ["**Khuyến nghị của research (R1):**",
           "**Quyết định của anh Hung ngày 2026-11-17:**",
           "**Quyết định của anh Hung ngày 2026-11-18:**",
           "**PRD đã giữ lại các điều kiện an toàn",
           "**Mô hình tài chính tham khảo (R10):**",
           "**Quyết định ngày 2026-11-18 khi cập nhật PRD từ research làm mới**",
           "**Quyết định ngày 2026-11-18 sau review PRD**",
           "**Quyết định bổ sung ngày 2026-11-18**",
           "**Đối chiếu tên tính năng trong plan với thuật ngữ PRD**"]
pos = []
for m in markers:
    assert g.count(m) == 1, m
    pos.append(g.index(m))
assert pos == sorted(pos)
pos.append(len(g))
blocks = [g[pos[i]:pos[i+1]] for i in range(len(markers))]
r1, d17, d18, safe, r10, t1, t2, t3, mp = blocks
def relabel(b, old, new):
    assert b.startswith(old), old
    return new + b[len(old):]
d17 = relabel(d17, "**Quyết định của anh Hung ngày 2026-11-17:**", "**Ngày 2026-11-17:**")
d18 = relabel(d18, "**Quyết định của anh Hung ngày 2026-11-18:**", "**Ngày 2026-11-18:**")
t1 = relabel(t1, "**Quyết định ngày 2026-11-18 khi cập nhật PRD từ research làm mới**", "**Ngày 2026-11-18, khi cập nhật PRD từ research làm mới**")
t2 = relabel(t2, "**Quyết định ngày 2026-11-18 sau review PRD**", "**Ngày 2026-11-18, sau review PRD**")
t3 = relabel(t3, "**Quyết định bổ sung ngày 2026-11-18**", "**Ngày 2026-11-18, quyết định bổ sung**")
mp = relabel(mp, "**Đối chiếu tên tính năng trong plan với thuật ngữ PRD**\n\n", "")
for b in (r1, d17, d18, safe, r10, t1, t2, t3, mp):
    assert b.endswith("\n\n"), b[-40:]
newg = ("## G. Phương án phạm vi đã cân nhắc và các quyết định\n\n"
        "Mục này gồm khuyến nghị cắt phạm vi của research, các quyết định của anh Hung theo thứ tự thời gian, và bảng đối chiếu tên tính năng trong plan với thuật ngữ PRD. Bảng quyết định bổ sung ở cuối G.2 ghi rõ nó thay cho phần nào của các quyết định trước.\n\n"
        "### G.1 Khuyến nghị của research\n\n" + r1 + r10 + safe +
        "### G.2 Quyết định của anh Hung\n\n" + d17 + d18 + t1 + t2 + t3 +
        "### G.3 Đối chiếu tên tính năng trong plan với thuật ngữ PRD\n\n" + mp)
# content preservation check: every non-label line of old §G is still present
oldlines = [l for l in g.split("\n") if l.strip()]
for l in oldlines:
    if l.startswith("**Quyết định") or l.startswith("**Đối chiếu") or l.startswith("## G."):
        continue
    assert newg.count(l) == g.count(l), l[:80]
t = t[:start] + newg + t[end:]
count += 1

open(P, 'w', encoding='utf-8', newline='').write(t.replace('\n', '\r\n'))
print("structural edits:", count)
