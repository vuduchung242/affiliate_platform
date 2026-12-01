# Tách / ghép section màn cho đợt vẽ trạng thái mở (02/12).
#   python open-split.py split <living.html> <outdir> ID [ID...]   -> outdir/ID.html (nguyên khối <!-- @screen ID --> ... <!-- /@screen ID -->)
#   python open-split.py join  <living.html> <outdir>              -> thay mọi khối có file outdir/ID.html vào file sống
#   python open-split.py css   <living.html> <css-file>            -> chèn CSS vào cuối <style> chung (một lần)
import sys, os, re
mode, living = sys.argv[1], sys.argv[2]
h = open(living, encoding='utf-8').read()

def block(sid):
    a = '<!-- @screen %s -->' % sid; b = '<!-- /@screen %s -->' % sid
    i = h.index(a); j = h.index(b, i) + len(b)
    return i, j

if mode == 'split':
    out = sys.argv[3]; os.makedirs(out, exist_ok=True)
    for sid in sys.argv[4:]:
        i, j = block(sid)
        open(os.path.join(out, sid + '.html'), 'w', encoding='utf-8').write(h[i:j])
        print(sid, 'tách', j - i, 'ký tự')
elif mode == 'join':
    out = sys.argv[3]
    for fn in sorted(os.listdir(out)):
        m = re.fullmatch(r'([A-Z]\d\d)\.html', fn)
        if not m: continue
        sid = m.group(1); t = open(os.path.join(out, fn), encoding='utf-8').read().strip()
        if not (t.startswith('<!-- @screen %s -->' % sid) and t.endswith('<!-- /@screen %s -->' % sid)):
            print(sid, 'LỖI: mất mốc đầu/cuối, bỏ qua'); continue
        i, j = block(sid); h = h[:i] + t + h[j:]
        print(sid, 'ghép')
    open(living, 'w', encoding='utf-8').write(h)
elif mode == 'css':
    css = open(sys.argv[3], encoding='utf-8').read()
    if '4d. Trạng thái mở' in h: print('CSS 4d đã có, bỏ qua'); sys.exit()
    k = h.index('  </style>\n</head>'); h = h[:k] + css + h[k:]
    open(living, 'w', encoding='utf-8').write(h); print('đã chèn CSS 4d')
