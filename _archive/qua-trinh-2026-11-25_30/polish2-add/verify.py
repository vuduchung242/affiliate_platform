import re, collections
D = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17"
new = open(D + r"\addendum.md", "rb").read()
old = open("addendum.backup.md", "rb").read()
prd = open(D + r"\prd.md", "rb").read().decode("utf-8")
for name, b in (("new", new), ("old", old)):
    print(name, "LF", b.count(b"\n"), "CRLF", b.count(b"\r\n"), "lone CR", b.count(b"\r") - b.count(b"\r\n"))
n, o = new.decode(), old.decode()
cite = re.compile(r"\[(?:D-|M-)?\d+\]")
cn, co = collections.Counter(cite.findall(n)), collections.Counter(cite.findall(o))
print("citations old", sum(co.values()), "new", sum(cn.values()), "lost", co - cn, "added", cn - co)
ids = lambda s: set(re.findall(r"\b(?:N?FR)-\d+\b", s))
# expand ranges "FR-a đến FR-b"
missing = sorted(i for i in ids(n) if not re.search(r"\b" + re.escape(i) + r"\b", prd))
print("FR/NFR in addendum:", len(ids(n)), "missing in prd:", missing)
print("ids lost vs old:", ids(o) - ids(n))
for k in ("R-", "Q", "ĐK-", "SM-", "J-"):
    pat = re.compile(r"\b" + re.escape(k) + r"[0-9][0-9.]*")
    a, b = collections.Counter(pat.findall(o)), collections.Counter(pat.findall(n))
    print(k, "lost", dict(a - b))
