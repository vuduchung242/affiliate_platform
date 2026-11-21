import sys

D = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17"
PRD = D + r"\prd.md"
ADD = D + r"\addendum.md"


class Doc:
    def __init__(self, path):
        self.path = path
        with open(path, encoding="utf-8", newline="") as f:
            t = f.read()
        self.crlf = "\r\n" in t
        self.t = t.replace("\r\n", "\n")
        self.n = 0

    def r(self, old, new, count=1):
        c = self.t.count(old)
        if c != count:
            print("FAIL count=%d expected=%d\n---\n%s\n---" % (c, count, old[:300]))
            sys.exit(1)
        self.t = self.t.replace(old, new)
        self.n += 1

    def save(self):
        t = self.t.replace("\n", "\r\n") if self.crlf else self.t
        with open(self.path, "w", encoding="utf-8", newline="") as f:
            f.write(t)
        print("saved", self.path, "edits:", self.n)
