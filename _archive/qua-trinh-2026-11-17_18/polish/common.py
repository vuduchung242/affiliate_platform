P = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md"
def load():
    b = open(P, 'rb').read()
    t = b.decode('utf-8')
    assert '\r\n' in t and t.count('\n') == t.count('\r\n'), 'not pure CRLF'
    return t
def save(t):
    assert t.count('\n') == t.count('\r\n')
    open(P, 'wb').write(t.encode('utf-8'))
def rep(t, old, new, count=1):
    n = t.count(old)
    assert n == count, f'expected {count} got {n}: {old[:60]!r}'
    return t.replace(old, new)
