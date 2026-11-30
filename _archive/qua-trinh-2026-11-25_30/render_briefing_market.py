"""Render research.md into a self-contained research-briefing.html.

Usage: python render_briefing.py <research.md> <sources.json> <out.html> <css-source.html>
"""
import html
import json
import re
import sys

md_path, src_json, out_path, css_src = sys.argv[1:5]
text = open(md_path, encoding="utf-8").read()
sources = json.load(open(src_json, encoding="utf-8"))
css = re.search(r"<style>(.*?)</style>", open(css_src, encoding="utf-8").read(), re.S).group(1)
css += (
    ".inference{background:var(--lo-bg);color:var(--lo-fg)}"
    ".observed{background:var(--md-bg);color:var(--md-fg);outline:1px dotted currentColor}"
    "table.sources td:first-child{white-space:nowrap}"
    ".srchead{color:var(--mut);font-size:.85rem;margin:8px 0 0}"
)

# ---- frontmatter ----
fm_match = re.match(r"---\n(.*?)\n---\n", text, re.S)
fm = {}
for line in fm_match.group(1).splitlines():
    k, _, v = line.partition(":")
    fm[k.strip()] = v.strip().strip("'")
body = text[fm_match.end():]

esc = lambda s: html.escape(s, quote=True)

# ---- inline rendering ----
def badges(s):
    """s is already-escaped HTML text (no tags except those we add)."""
    s = re.sub(r"(nguồn mâu thuẫn|không thống nhất)", r'<span class="badge disputed">\1</span>', s)
    s = re.sub(r"(niềm tin chưa kiểm chứng|chưa được kiểm chứng)", r'<span class="badge unverified">\1</span>', s)
    s = re.sub(r"(?<![\w>])([Cc]hưa rõ)(?!\w)", r'<span class="badge unverified">\1</span>', s)
    s = re.sub(r"(trích đoạn|nguồn thứ cấp)", r'<span class="badge low">\1</span>', s)
    return s

def inline(s, badge=True):
    s = esc(s)
    codes = []
    def keep_code(m):
        codes.append("<code>" + m.group(1) + "</code>")
        return f"\x00{len(codes)-1}\x00"
    s = re.sub(r"`([^`]+)`", keep_code, s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)

    def italic(m):
        inner = m.group(1)
        if badge and "suy luận" in inner:
            return f'<span class="badge inference">{inner}</span>'
        if badge and re.fullmatch(r"\(quan sát\)", inner):
            return f'<span class="badge observed">{inner}</span>'
        if badge and "chưa kiểm chứng" in inner:
            return f'<span class="badge unverified">{inner}</span>'
        return f"<em>{inner}</em>"
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", italic, s)
    if badge:
        # only badge plain-text segments (outside tags / already-badged spans)
        parts = re.split(r"(<span class=\"badge[^>]*>.*?</span>|<[^>]+>)", s)
        s = "".join(p if p.startswith("<") else badges(p) for p in parts)
    s = re.sub(r"\[(\d+)\]", r'<a class="cite" href="#src-\1">[\1]</a>', s)
    s = re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], s)
    return s

CONF = [
    (r"^Cao", "verified"), (r"^Trung bình", "medium"), (r"^Thấp", "low"),
    (r"^lỗi thời$", "unverified"), (r"^\*\*lỗi thời\*\*$", "unverified"),
    (r"^sắp đến hạn$", "low"), (r"^còn mới$", "verified"),
]

def cell(c, header, col=""):
    c = c.strip()
    if header:
        return inline(c, badge=False)
    for pat, cls in (CONF if col.strip() in ("Độ tin cậy", "Trạng thái") else []):
        if re.match(pat, c):
            return f'<span class="badge {cls}">{inline(c.replace("**", ""), badge=False)}</span>'
    if c == "?":
        return '<span class="badge unverified">?</span>'
    m = re.match(r"^\? (\(.*)$", c)
    if m:
        return '<span class="badge unverified">?</span> ' + inline(m.group(1))
    return inline(c)

def split_row(line):
    line = line.strip()
    return [x for x in line.strip("|").split("|")]

def table(lines):
    head = split_row(lines[0])
    rows = [split_row(l) for l in lines[2:]]
    out = ['<div class="tw"><table><thead><tr>']
    out += [f"<th>{cell(h, True)}</th>" for h in head]
    out.append("</tr></thead><tbody>")
    for r in rows:
        out.append("<tr>" + "".join(f"<td>{cell(c, False, head[k] if k < len(head) else '')}</td>" for k, c in enumerate(r)) + "</tr>")
    out.append("</tbody></table></div>")
    return "".join(out)

LIST_RE = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")

def blocks(lines):
    out = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line.lstrip().startswith("|"):
            j = i
            while j < n and lines[j].lstrip().startswith("|"):
                j += 1
            out.append(table(lines[i:j]))
            i = j
            continue
        m = LIST_RE.match(line)
        if m:
            base = len(m.group(1))
            ordered = m.group(2)[0].isdigit()
            start = int(m.group(2)[:-1]) if ordered else None
            items = []
            while i < n:
                m = LIST_RE.match(lines[i])
                if not m or len(m.group(1)) != base or (m.group(2)[0].isdigit()) != ordered:
                    break
                content_indent = len(m.group(1)) + len(m.group(2)) + 1
                item = [m.group(3)]
                i += 1
                while i < n:
                    l = lines[i]
                    if not l.strip():
                        # blank: continue only if next non-blank is indented into the item
                        k = i
                        while k < n and not lines[k].strip():
                            k += 1
                        if k < n and (len(lines[k]) - len(lines[k].lstrip())) >= content_indent:
                            item.extend([""] * (k - i))
                            i = k
                            continue
                        break
                    ind = len(l) - len(l.lstrip())
                    if ind >= content_indent or (ind > base and not LIST_RE.match(l)):
                        item.append(l[min(ind, content_indent):])
                        i += 1
                        continue
                    if ind > base and LIST_RE.match(l):
                        item.append(l[min(ind, content_indent):] if ind >= content_indent else l.strip())
                        i += 1
                        continue
                    break
                items.append(item)
            tag = "ol" if ordered else "ul"
            attr = f' start="{start}"' if ordered and start != 1 else ""
            out.append(f"<{tag}{attr}>")
            for item in items:
                first = item[0]
                rest = item[1:]
                if any(x.strip() for x in rest):
                    inner = blocks(rest)
                    out.append(f"<li><p>{inline(first)}</p>{inner}</li>" if (rest and not LIST_RE.match(next(x for x in rest if x.strip())) or any(not x.strip() for x in rest)) else f"<li>{inline(first)}{inner}</li>")
                else:
                    out.append(f"<li>{inline(first)}</li>")
            out.append(f"</{tag}>")
            continue
        # paragraph
        j = i
        para = []
        while j < n and lines[j].strip() and not lines[j].lstrip().startswith("|") and not LIST_RE.match(lines[j]) and not lines[j].startswith("#"):
            para.append(lines[j].strip())
            j += 1
        if not para:  # heading inside nested content (unexpected)
            out.append(f"<p>{inline(lines[i].lstrip('# '))}</p>")
            i += 1
            continue
        out.append(f"<p>{inline(' '.join(para))}</p>")
        i = j
    return "".join(out)

# ---- split into sections ----
lines = body.splitlines()
h1 = None
pre = []
sections = []  # (title, lines)
cur = None
for l in lines:
    if l.startswith("# "):
        h1 = l[2:].strip()
        continue
    if l.startswith("## "):
        cur = [l[3:].strip(), []]
        sections.append(cur)
        continue
    (cur[1] if cur else pre).append(l)

def sec_id(title):
    t = title
    if t.startswith("Tóm tắt"):
        return "s0"
    m = re.match(r"D(\d)\.", t)
    if m:
        return "d" + m.group(1)
    m = re.match(r"Sản phẩm (\d)", t)
    if m:
        return "p" + m.group(1)
    return {
        "Bảng thuật ngữ ngành": "glossary",
        "Kết hợp các hướng": "combine",
        "Khuyến nghị": "recs",
        "Câu hỏi còn mở": "questions",
        "Phụ lục nguồn": "sources",
    }.get(t, "staleness" if t.startswith("Bản đồ lỗi thời") else re.sub(r"\W+", "-", t).lower())

# preamble: decision paragraph + disclaimer
pre_txt = [p for p in "\n".join(pre).split("\n\n") if p.strip()]
decision_para = next(p for p in pre_txt if p.startswith("**Quyết định"))
disclaimer = next(p for p in pre_txt if p.startswith("*Đây là") or p.startswith("> ")).lstrip("> ")

out = ['<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
       "<title>Mạng affiliate trực tiếp</title><style>", css, "</style></head><body>"]
out.append(f"<header><h1>{esc(h1)}</h1>")
out.append('<div class="meta">'
           f'<span>Chủ đề: {esc(fm["topic"])}</span>'
           f'<span>Loại: {esc(fm["type"])}</span><span>Ngày: {esc(fm["created"])}</span>'
           f'<span>Preset: {esc(fm["preset"])}</span><span>Kiểm chứng: {esc(fm["validation"])}</span>'
           f'<span>Claim: {esc(fm["claims_verified"])} đã xác minh · {esc(fm["claims_unverified"])} chưa xác minh</span></div>')
out.append(f'<div class="decision">{inline(decision_para, badge=False)}</div>')
out.append('<div class="legend">Độ tin cậy: <span class="badge verified">cao / còn mới</span>'
           '<span class="badge medium">trung bình</span><span class="badge low">thấp / trích đoạn / thứ cấp</span>'
           '<span class="badge inference">suy luận</span><span class="badge observed">(quan sát)</span>'
           '<span class="badge unverified">chưa rõ / chưa kiểm chứng / lỗi thời</span>'
           '<span class="badge disputed">mâu thuẫn</span></div></header>')
out.append("<nav>" + "".join(f'<a href="#{sec_id(t)}">{esc(t)}</a>' for t, _ in sections) + "</nav><main>")
out.append(f"<blockquote>{inline(disclaimer.strip('*'), badge=False)}</blockquote>")

for title, sl in sections:
    sid = sec_id(title)
    if sid == "sources":
        out.append(f'<section id="sources"><details><summary><h2>{esc(title)}</h2> '
                   f'({sources["rows"]} nguồn, bấm để mở)</summary>'
                   '<p class="srchead">Cột: # · Nhận định được hỗ trợ · Nhà xuất bản (link) · Ngày xuất bản · Ngày truy cập · Độ tin cậy</p>'
                   f'<div class="tw">{sources["html"]}</div></details></section>')
        continue
    cls = ' class="card summary"' if sid == "s0" else ""
    out.append(f'<section id="{sid}"{cls}><h2>{esc(title)}</h2>{blocks(sl)}</section>')

out.append("</main></body></html>")
open(out_path, "w", encoding="utf-8", newline="\n").write("".join(out))
print("ok", len("".join(out)))
