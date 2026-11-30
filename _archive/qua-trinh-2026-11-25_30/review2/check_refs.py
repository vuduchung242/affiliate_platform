import re
from edlib import Doc

p = Doc("prd.md").t
a = Doc("addendum.md").t

fr = set(map(int, re.findall(r"^#### FR-(\d+):", p, re.M)))
nfr = set(map(int, re.findall(r"^- \*\*NFR-(\d+) ", p, re.M)))
rr = set(map(int, re.findall(r"^\| R-(\d+) \|", p, re.M)))
dk = set(map(int, re.findall(r"^\| ĐK-(\d+) \|", p, re.M)))
sm = set(re.findall(r"\*\*(SM-C?\d+)", p))
uj = set(map(int, re.findall(r"\*\*UJ-(\d+)\.", p)))
sec13 = p.split("## 13. Câu hỏi còn mở")[1].split("## 14.")[0]
qq = set(map(int, re.findall(r"^(\d+)\. \*\*", sec13, re.M)))
print("FR", len(fr), max(fr), "NFR", sorted(nfr), "R", max(rr), "DK", sorted(dk), "Q", max(qq), "UJ", sorted(uj))

bad = []
for name, txt in (("prd", p), ("addendum", a)):
    for m in re.finditer(r"\bFR-(\d+)", txt):
        if int(m.group(1)) not in fr:
            bad.append((name, m.group(0)))
    for m in re.finditer(r"\bNFR-(\d+)", txt):
        if int(m.group(1)) not in nfr:
            bad.append((name, m.group(0)))
    for m in re.finditer(r"(?<![A-Za-z\-])R-(\d+)\b", txt):
        if int(m.group(1)) not in rr:
            bad.append((name, m.group(0)))
    for m in re.finditer(r"ĐK-(\d+)", txt):
        if int(m.group(1)) not in dk:
            bad.append((name, m.group(0), txt[max(0, m.start()-60):m.end()+20]))
    for m in re.finditer(r"\bQ ?(\d+)\b", txt):
        if int(m.group(1)) not in qq:
            bad.append((name, m.group(0), txt[max(0, m.start()-40):m.end()+10]))
    for m in re.finditer(r"\b(SM-C?\d+)", txt):
        if m.group(1) not in sm:
            bad.append((name, m.group(1)))
    for m in re.finditer(r"\bUJ-(\d+)", txt):
        if int(m.group(1)) not in uj:
            bad.append((name, m.group(0)))
for b in bad:
    print("MISSING", b)
print("done", len(bad))
