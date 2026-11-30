import pathlib

DIR = pathlib.Path(r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17")


class Doc:
    def __init__(self, name):
        self.path = DIR / name
        raw = self.path.read_bytes().decode("utf-8")
        assert raw.count("\r\n") == raw.count("\n"), "file is not pure CRLF"
        self.t = raw.replace("\r\n", "\n")

    def rep(self, old, new, count=1):
        n = self.t.count(old)
        assert n == count, f"expected {count}, found {n}: {old[:120]!r}"
        self.t = self.t.replace(old, new)

    def save(self):
        assert "\r" not in self.t
        self.path.write_bytes(self.t.replace("\n", "\r\n").encode("utf-8"))
