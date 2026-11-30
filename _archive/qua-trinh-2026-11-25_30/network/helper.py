import pathlib

P = pathlib.Path(r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17")


def load(name):
    b = (P / name).read_bytes()
    t = b.decode("utf-8")
    assert not t.startswith("\ufeff"), "BOM present"
    assert "\r\n" in t
    t2 = t.replace("\r\n", "\n")
    assert "\r" not in t2, "lone CR found"
    return t2


def save(name, t):
    assert "\r" not in t
    (P / name).write_bytes(t.replace("\n", "\r\n").encode("utf-8"))


def rep(t, old, new, count=1):
    n = t.count(old)
    assert n == count, f"expected {count} got {n}: {old[:100]!r}"
    return t.replace(old, new)


def after(t, anchor, add):
    return rep(t, anchor, anchor + add)


def before(t, anchor, add):
    return rep(t, anchor, add + anchor)
