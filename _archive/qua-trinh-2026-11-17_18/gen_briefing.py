import json, re, sys, html as H

MD = sys.argv[1]
ES = sys.argv[2]
OUT = sys.argv[3]

text = open(MD, encoding="utf-8").read()
fm_m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
fm = {}
for line in fm_m.group(1).splitlines():
    k, _, v = line.partition(":")
    fm[k.strip()] = v.strip().strip("'")
body = text[fm_m.end():]
es = json.load(open(ES, encoding="utf-8"))


def esc(s):
    return H.escape(s, quote=True)


# ---------- confidence classification ----------
def classify(t):
    l = t.lower()
    if "mâu thuẫn" in l or "disputed" in l:
        return "disputed"
    if "độ tin cậy thấp" in l:
        return "low"
    if "độ tin cậy trung bình" in l:
        return "medium"
    if any(k in l for k in ("chưa xác minh", "chưa nguồn nào", "thiếu bằng chứng", "chưa kiểm chứng")):
        return "unverified"
    if "suy luận" in l or "nguồn yếu" in l:
        return "low"
    if any(k in l for k in ("một nguồn", "thứ cấp", "bên thứ ba")):
        return "medium"
    return None


LABEL = {"verified": "đã xác minh", "medium": "trung bình", "low": "thấp",
         "unverified": "chưa xác minh", "disputed": "mâu thuẫn"}


def italic_sub(m):
    inner = m.group(1)
    plain = re.sub(r"<[^>]+>|\x00\d+\x00", "", inner)
    cls = classify(plain)
    if not cls:
        return "<em>%s</em>" % inner
    if len(plain) <= 70:
        return '<span class="badge %s">%s</span>' % (cls, inner)
    lab = LABEL[cls]
    for k in ("thiếu bằng chứng", "độ tin cậy trung bình", "độ tin cậy thấp", "suy luận"):
        if k in plain.lower():
            lab = k
            break
    return '<span class="badge %s">%s</span> <em>%s</em>' % (cls, lab, inner)


def inline(s, paren=True):
    s = esc(s)
    codes = []

    def keep(m):
        codes.append("<code>%s</code>" % m.group(1))
        return "\x00%d\x00" % (len(codes) - 1)

    s = re.sub(r"`([^`]+)`", keep, s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])", italic_sub, s)
    if paren:
        def psub(m):
            c = classify(m.group(1))
            if c and ("chưa xác minh" in m.group(1) or "thứ cấp" in m.group(1)):
                return '<span class="badge %s">%s</span>' % (c, m.group(0))
            return m.group(0)
        s = re.sub(r"(?<!>)\(([^()<>\x00]{3,60})\)(?!<)", psub, s)
    s = re.sub(r"(Hai nguồn mâu thuẫn|có nguồn mâu thuẫn)", r'<span class="badge disputed">\1</span>', s)
    s = re.sub(r"\[(\d+)\]", r'<a class="cite" href="#src-\1">[\1]</a>', s)

    def rlinks(m):
        return re.sub(r"R(\d+)", r'<a class="rref" href="#rec-R\1">R\1</a>', m.group(0))

    s = re.sub(r"→ R\d+(?:,\s*R\d+)*", rlinks, s)
    s = re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], s)
    return s


# ---------- table cell badge mapping ----------
def badge_cell(raw, kind):
    t = re.sub(r"\*\*", "", raw).strip()
    l = t.lower()
    cls = None
    if kind == "rec":
        if "mâu thuẫn" in l:
            cls = "disputed"
        elif "chưa có bằng chứng" in l:
            cls = "unverified"
        elif l.startswith("thấp"):
            cls = "low"
        elif l.startswith("trung bình"):
            cls = "medium"
        elif l.startswith("cao"):
            cls = "verified"
    elif kind == "delta":
        if "mâu thuẫn" in l:
            cls = "disputed"
        elif l.startswith("chưa kiểm chứng"):
            cls = "unverified"
        elif "thay đổi" in l:
            cls = "changed"
        elif "độ tin cậy thấp" in l:
            cls = "low"
        elif "một phần" in l:
            cls = "medium"
        elif l.startswith("xác nhận"):
            cls = "verified"
    elif kind == "stale":
        if "lỗi thời" in l:
            cls = "unverified"
        elif "sắp đến hạn" in l:
            cls = "medium"
        elif "còn mới" in l:
            cls = "verified"
    if not cls:
        return inline(raw)
    return '<span class="badge %s">%s</span>' % (cls, inline(raw, paren=False))


def split_row(line):
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in line.split("|")]


def render_table(lines):
    head = split_row(lines[0])
    rows = [split_row(l) for l in lines[2:]]
    kinds = {}
    for i, h in enumerate(head):
        hl = h.lower()
        if hl == "độ tin cậy":
            kinds[i] = "rec"
        elif hl == "kết quả":
            kinds[i] = "delta"
        elif hl == "trạng thái":
            kinds[i] = "stale"
    is_delta = head and head[0] == "Ref"
    is_rec = head and head[0] == "#" and "Khuyến nghị" in head
    out = ["<div class='tw'><table><thead><tr>"]
    out += ["<th>%s</th>" % inline(h) for h in head]
    out.append("</tr></thead><tbody>")
    for r in rows:
        rid = ""
        if is_rec and re.fullmatch(r"R\d+", r[0]):
            rid = ' id="rec-%s"' % r[0]
        out.append("<tr%s>" % rid)
        for i, c in enumerate(r):
            if i == 0 and is_delta:
                out.append("<td>%s</td>" % esc(c))  # '#12' refs are plain text
            elif i in kinds:
                out.append("<td>%s</td>" % badge_cell(c, kinds[i]))
            else:
                out.append("<td>%s</td>" % inline(c))
        out.append("</tr>")
    out.append("</tbody></table></div>")
    return "".join(out)


LIST_RE = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")


def indent_of(l):
    return len(l) - len(l.lstrip(" "))


def render_blocks(lines, tight=False):
    out = []
    i = 0
    n = len(lines)
    paras = 0
    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        s = line.strip()
        if s.startswith("|"):
            j = i
            while j < n and lines[j].strip().startswith("|"):
                j += 1
            out.append(render_table([l.strip() for l in lines[i:j]]))
            i = j
            continue
        if s.startswith(">"):
            j = i
            q = []
            while j < n and lines[j].strip().startswith(">"):
                q.append(re.sub(r"^\s*> ?", "", lines[j]))
                j += 1
            inner = render_blocks(q)
            if inner.startswith("<p><strong>Cập nhật"):
                out.append('<div class="update">%s</div>' % inner)
            else:
                out.append("<blockquote>%s</blockquote>" % inner)
            i = j
            continue
        if s.startswith("### "):
            out.append("<h3>%s</h3>" % inline(s[4:]))
            i += 1
            continue
        m = LIST_RE.match(line)
        if m and indent_of(line) == 0:
            ordered = m.group(2)[0].isdigit()
            items = []
            j = i
            while j < n:
                l = lines[j]
                mm = LIST_RE.match(l)
                if mm and indent_of(l) == 0 and (mm.group(2)[0].isdigit()) == ordered:
                    ci = len(mm.group(1)) + len(mm.group(2)) + 1
                    item = [mm.group(3)]
                    j += 1
                    while j < n:
                        l2 = lines[j]
                        if not l2.strip():
                            # blank: continue only if next nonblank is indented
                            k = j
                            while k < n and not lines[k].strip():
                                k += 1
                            if k < n and indent_of(lines[k]) >= 2:
                                item.extend([""] * (k - j))
                                j = k
                                continue
                            break
                        if indent_of(l2) >= 2:
                            item.append(l2[min(ci, indent_of(l2)):])
                            j += 1
                        elif LIST_RE.match(l2) or l2.strip().startswith("|") or l2.strip().startswith("#"):
                            break
                        else:
                            item.append(l2)  # lazy continuation
                            j += 1
                    items.append(item)
                    continue
                if not l.strip():
                    k = j
                    while k < n and not lines[k].strip():
                        k += 1
                    mk = LIST_RE.match(lines[k]) if k < n else None
                    if mk and indent_of(lines[k]) == 0 and (mk.group(2)[0].isdigit()) == ordered:
                        j = k
                        continue
                break
            tag = "ol" if ordered else "ul"
            out.append("<%s>" % tag)
            for it in items:
                out.append("<li>%s</li>" % render_blocks(it, tight=True))
            out.append("</%s>" % tag)
            i = j
            continue
        # paragraph
        j = i
        buf = []
        while j < n and lines[j].strip() and not lines[j].strip().startswith(("|", ">", "### ")) and not (
                LIST_RE.match(lines[j]) and j > i):
            buf.append(lines[j].strip())
            j += 1
        out.append(("<p>%s</p>") % inline(" ".join(buf)))
        paras += 1
        i = j
    res = "".join(out)
    # tight single-paragraph list items: drop <p>
    if tight and res.startswith("<p>") and res.count("<p>") == 1:
        res = res[3:].replace("</p>", "", 1)
    return res


# ---------- split sections ----------
parts = re.split(r"^## ", body, flags=re.M)
preamble = parts[0]
sections = []
for p in parts[1:]:
    title, _, content = p.partition("\n")
    sections.append((title.strip(), content))

disclaimer = re.search(r"^> (Đây là nghiên cứu.*)$", preamble, re.M).group(1)

ids = []
for t, _ in sections:
    if t.startswith("Tóm tắt"):
        ids.append("s0")
    elif re.match(r"D(\d)\.", t):
        ids.append("d" + re.match(r"D(\d)\.", t).group(1))
    elif t.startswith("Báo cáo delta"):
        ids.append("delta")
    elif t.startswith("Kết hợp"):
        ids.append("combine")
    elif t.startswith("Khuyến nghị"):
        ids.append("recs")
    elif t.startswith("Câu hỏi"):
        ids.append("questions")
    elif t.startswith("Phụ lục"):
        ids.append("sources")
    elif t.startswith("Bản đồ"):
        ids.append("staleness")
    else:
        ids.append("x%d" % len(ids))

CSS = """
:root{--bg:#fbfbfa;--fg:#1d1d1f;--mut:#5f6368;--card:#fff;--bd:#e3e3e0;--acc:#2f5d8a;
--ok-bg:#e6f4ea;--ok-fg:#1e6b34;--md-bg:#eef2f7;--md-fg:#2f4a6b;--lo-bg:#fdf0dc;--lo-fg:#8a4b00;--un-bg:#fde2e1;--un-fg:#a1201a;
--dp-bg:#f6e3f7;--dp-fg:#7a1f86;--ch-bg:#e4ecf8;--ch-fg:#1f4f99;--up-bg:#f1f5fb}
@media (prefers-color-scheme:dark){:root{--bg:#141416;--fg:#e9e9eb;--mut:#a0a3a8;--card:#1d1e21;--bd:#2f3136;--acc:#8fb7e3;
--ok-bg:#163522;--ok-fg:#8ee0a6;--md-bg:#1d2a3a;--md-fg:#a9c5e6;--lo-bg:#3a2a12;--lo-fg:#f5c27a;--un-bg:#3f1715;--un-fg:#ff9d96;
--dp-bg:#36173b;--dp-fg:#f0a6f7;--ch-bg:#172a45;--ch-fg:#9cc2ff;--up-bg:#1a2230}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{padding:32px 16px 16px;max-width:980px;margin:0 auto}header h1{font-size:1.6rem;line-height:1.3;margin:0 0 8px}
.meta{color:var(--mut);font-size:.9rem;display:flex;flex-wrap:wrap;gap:6px 16px}.decision{margin-top:12px;padding:12px 14px;border-left:3px solid var(--acc);background:var(--card)}
nav{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--bd);overflow-x:auto;white-space:nowrap;padding:8px 16px}
nav a{display:inline-block;margin-right:14px;color:var(--acc);text-decoration:none;font-size:.88rem}
main{max-width:980px;margin:0 auto;padding:8px 16px 64px}section{margin:28px 0;scroll-margin-top:48px}h2{font-size:1.25rem;margin:0 0 10px;display:inline}
section>h2{display:block}h3{font-size:1.05rem;margin:22px 0 8px}.card{background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:18px 20px}
.summary{border-left:4px solid var(--acc)}code{font-size:.86em;background:var(--md-bg);padding:1px 5px;border-radius:4px;word-break:break-all}
a.cite{color:var(--acc);text-decoration:none;font-size:.8em;vertical-align:super}a.rref{color:var(--acc);text-decoration:none}
blockquote{margin:0 0 12px;color:var(--mut);font-size:.92rem}
.update{margin:0 0 18px;padding:14px 16px;background:var(--up-bg);border:1px solid var(--bd);border-left:4px solid var(--ch-fg);border-radius:8px}
.update>p:first-child{margin-top:0}li>ul,li>ol{margin:4px 0}li{margin:3px 0}li>p{margin:6px 0}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.88rem;margin:8px 0}th,td{border:1px solid var(--bd);padding:7px 9px;text-align:left;vertical-align:top}
th{background:var(--card)}tr:target{outline:2px solid var(--acc)}.badge{display:inline-block;border-radius:999px;padding:1px 9px;font-size:.78rem;font-weight:600;white-space:normal}
.verified{background:var(--ok-bg);color:var(--ok-fg)}.medium{background:var(--md-bg);color:var(--md-fg)}.changed{background:var(--ch-bg);color:var(--ch-fg);outline:1px solid currentColor}
.low{background:var(--lo-bg);color:var(--lo-fg);outline:1px solid currentColor}.unverified{background:var(--un-bg);color:var(--un-fg);outline:1.5px solid currentColor}
.disputed{background:var(--dp-bg);color:var(--dp-fg);outline:2px dashed currentColor}
details summary{cursor:pointer}details summary h2{display:inline}td a{color:var(--acc);word-break:break-word}
.legend{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:.85rem;color:var(--mut)}
@media (max-width:600px){header h1{font-size:1.3rem}.card{padding:14px}th,td{padding:6px}}
"""

out = []
out.append('<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n')
out.append("<title>Deep Recon Affiliate Cashback</title><style>%s</style></head><body>\n" % CSS)
out.append("<header><h1>%s</h1>\n" % esc(fm["topic"]))
out.append('<div class="meta"><span>Loại: %s</span><span>Tạo: %s</span><span>Cập nhật: %s</span><span>Preset: %s</span><span>Kiểm chứng: %s</span><span>Claim: %s đã xác minh · %s chưa xác minh · %s mâu thuẫn</span></div>\n' % (
    esc(fm["type"]), esc(fm["created"]), esc(fm["updated"]), esc(fm["preset"]), esc(fm["validation"]),
    esc(fm["claims_verified"]), esc(fm["claims_unverified"]), esc(fm["claims_disputed"])))
out.append('<div class="decision"><strong>Quyết định:</strong> %s</div>\n' % esc(fm["decision"]))
out.append('<div class="legend">Độ tin cậy: <span class="badge verified">cao / đã xác minh</span><span class="badge medium">trung bình</span><span class="badge low">thấp</span><span class="badge unverified">chưa xác minh / lỗi thời</span><span class="badge disputed">mâu thuẫn (disputed)</span><span class="badge changed">thay đổi</span></div>\n')
out.append("</header><nav>")
for (t, _), sid in zip(sections, ids):
    out.append('<a href="#%s">%s</a>' % (sid, esc(t)))
out.append("</nav><main>")
out.append("<blockquote>%s</blockquote>" % inline(disclaimer))
for (t, content), sid in zip(sections, ids):
    lines = content.split("\n")
    if sid == "sources":
        out.append('<section id="sources"><details><summary><h2>%s</h2></summary>%s</details></section>' % (esc(t), es["html"]))
        continue
    cls = ' class="card summary"' if sid == "s0" else ""
    out.append('<section id="%s"%s><h2>%s</h2>%s</section>' % (sid, cls, inline(t), render_blocks(lines)))
out.append("</main></body></html>\n")
open(OUT, "w", encoding="utf-8", newline="\n").write("".join(out))
print("ok", len(sections), [i for i in ids])
