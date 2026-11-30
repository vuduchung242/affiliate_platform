import re, pathlib
from helper import P

R = pathlib.Path(r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\research\market-mang-affiliate-truc-tiep-tai-viet-nam-2026-11-25\research.md")

def raw(name):
    return (P / name).read_bytes()

ok = True
for name in ["prd.md", "addendum.md"]:
    b = raw(name)
    lf = b.count(b"\n"); crlf = b.count(b"\r\n"); cr = b.count(b"\r")
    print(name, "LF", lf, "CRLF", crlf, "CR", cr, "pure CRLF" if lf == crlf == cr else "MIXED!")
    ok &= (lf == crlf == cr)

prd = raw("prd.md").decode("utf-8").replace("\r\n", "\n")
add = raw("addendum.md").decode("utf-8").replace("\r\n", "\n")

fr_head = [int(x) for x in re.findall(r"^#### FR-(\d+):", prd, re.M)]
dup = {x for x in fr_head if fr_head.count(x) > 1}
print("FR headings:", len(fr_head), "max", max(fr_head), "dups", dup)
nfr_def = set(int(x) for x in re.findall(r"^- \*\*NFR-(\d+) ", prd, re.M))
r_def = set(int(x) for x in re.findall(r"^\| R-(\d+) \|", prd, re.M))
dk_def = set(int(x) for x in re.findall(r"^\| ĐK-(\d+) \|", prd, re.M))
sm_def = set(re.findall(r"\*\*(SM-C?\d+)[:.]", prd))
uj_def = set(int(x) for x in re.findall(r"\*\*UJ-(\d+)\.", prd))
q13 = prd[prd.index("## 13. Câu hỏi còn mở"):prd.index("## 14. Chỉ mục giả định")]
q_def = [int(x) for x in re.findall(r"^(\d+)\. \*\*", q13, re.M)]
print("NFR", sorted(nfr_def)); print("R", sorted(r_def)); print("ĐK", sorted(dk_def))
print("SM", sorted(sm_def)); print("UJ", sorted(uj_def)); print("Q", q_def == list(range(1, len(q_def)+1)), len(q_def))

def check(text, label):
    global ok
    bad = []
    for m in re.finditer(r"(?<![A-Za-z])FR-(\d+)", text):
        if int(m.group(1)) not in fr_head: bad.append(m.group(0))
    for m in re.finditer(r"NFR-(\d+)", text):
        if int(m.group(1)) not in nfr_def: bad.append(m.group(0))
    for m in re.finditer(r"(?<![A-Za-z])R-(\d+)", text):
        if int(m.group(1)) not in r_def: bad.append(m.group(0))
    for m in re.finditer(r"ĐK-(\d+)", text):
        if int(m.group(1)) not in dk_def and m.group(1) != "2": bad.append(m.group(0))
    for m in re.finditer(r"(?<![A-Za-z])(SM-C?\d+)", text):
        if m.group(1) not in sm_def: bad.append(m.group(0))
    for m in re.finditer(r"UJ-(\d+)", text):
        if int(m.group(1)) not in uj_def: bad.append(m.group(0))
    for m in re.finditer(r"(?<![A-Za-z0-9])Q(\d+)(?![0-9])", text):
        if int(m.group(1)) not in q_def: bad.append(m.group(0))
    print(label, "bad refs:", sorted(set(bad)))
    ok &= not bad

check(prd, "prd")
check(add, "addendum")

# [M-n]
res = R.read_text(encoding="utf-8")
app = res[res.index("## Phụ lục nguồn"):res.index("## Bản đồ lỗi thời")]
m_def = set(int(x) for x in re.findall(r"^\| \[(\d+)\] \|", app, re.M))
for label, text in [("prd", prd), ("addendum", add)]:
    used = set(int(x) for x in re.findall(r"\[M-(\d+)\]", text))
    missing = used - m_def
    print(label, "[M-n] used", len(used), "missing", sorted(missing))
    ok &= not missing

# index table vs headings
idx = prd[prd.index("**Chỉ mục FR theo mục.**"):prd.index("### 5.1 Tài khoản Thành viên")]
rows = re.findall(r"^\| (§5\.\d+)[^|]*\| ([^|]+) \|", idx, re.M)
def expand(s):
    out = []
    for part in s.split(","):
        part = part.strip()
        m = re.match(r"FR-(\d+) đến FR-(\d+)$", part)
        if m: out += list(range(int(m.group(1)), int(m.group(2)) + 1))
        else:
            m = re.match(r"FR-(\d+)$", part); assert m, part; out.append(int(m.group(1)))
    return out
# headings by section
secs = list(re.finditer(r"^### (5\.\d+) ", prd, re.M))
sec_frs = {}
for i, s in enumerate(secs):
    end = secs[i+1].start() if i+1 < len(secs) else prd.index("## 6. Yêu cầu phi chức năng")
    sec_frs["§" + s.group(1)] = sorted(int(x) for x in re.findall(r"^#### FR-(\d+):", prd[s.start():end], re.M))
allidx = []
for sec, frs in rows:
    e = sorted(expand(frs)); allidx += e
    if e != sec_frs.get(sec):
        print("INDEX MISMATCH", sec, e, sec_frs.get(sec)); ok = False
print("index rows", len(rows), "index covers all headings:", sorted(allidx) == sorted(fr_head))
ok &= sorted(allidx) == sorted(fr_head)

# status
print("status draft:", "\nstatus: draft\n" in prd)
print("ALL OK" if ok else "PROBLEMS")

# --- bổ sung cho review lần hai ---
# thứ tự trong chỉ mục khớp thứ tự xuất hiện
for sec, frs in rows:
    if expand(frs) != [x for x in [int(y) for y in re.findall(r"^#### FR-(\d+):", prd, re.M)] if x in expand(frs)]:
        print("INDEX ORDER differs from appearance", sec); ok = False
bad_phrases = [
    "chỉ bật khi có ý kiến pháp lý",
    "chỉ bật khi có ý kiến luật sư",
    "chặn bật Tài khoản trả trước",
    "xuất trên tổng tiền",
    "xuất trên tổng số tiền",
    "trên tổng tiền Nhà bán trả",
    "hóa đơn cho mỗi lần nạp",
    "mỗi lần nạp có một hóa đơn",
    "mỗi lần nạp có hóa đơn",
]
for label, text in [("prd", prd), ("addendum", add)]:
    for ph in bad_phrases:
        for m in re.finditer(re.escape(ph), text):
            ctx = text[max(0, m.start()-80):m.end()+40].replace("\n", " ")
            print("PHRASE", label, repr(ph), "::", ctx)
fr_nums = [int(x) for x in re.findall(r"^#### FR-(\d+):", prd, re.M)]
print("new FR present:", [n for n in range(117, 121) if n in fr_nums])
print("R max", max(r_def), "Q count", len(q_def), "UJ", sorted(uj_def))
