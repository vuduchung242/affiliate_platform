# Tạo bản mockup "đóng gói" 1 file để chép sang điện thoại / gửi người khác: nhúng logo + mọi ảnh web vào trong file,
# mở được không cần thư mục assets/ và không cần mạng.
#   PYTHONIOENCODING=utf-8 python .working/parts/build-offline.py
# Ra: mockups/mualavui-thanh-vien.dong-goi.html (không commit; chạy lại sau mỗi lần sửa file sống).
# Cách nhúng: mỗi ảnh gốc 1 lần thành biến CSS --oxN; url('https://…ảnh…') -> var(--oxN) (cả style inline lẫn <style>);
# <img src="assets/mualavui-logo.png"> và logo Shopee -> ảnh trong suốt 1px + CSS content:var(--ox…).
import base64, io, os, re, sys, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'mockups', 'mualavui-thanh-vien.html')
OUT = os.path.join(ROOT, 'mockups', 'mualavui-thanh-vien.dong-goi.html')
CACHE = os.path.join(ROOT, '.working', 'offline-cache')
os.makedirs(CACHE, exist_ok=True)
h = open(SRC, encoding='utf-8').read()

def fetch(url, name):
    p = os.path.join(CACHE, name)
    if not os.path.exists(p):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (mockup-offline-build)'})
        with urllib.request.urlopen(req, timeout=60) as r: open(p, 'wb').write(r.read())
    return open(p, 'rb').read()

def jpeg_uri(raw, maxw=720, q=68):
    im = Image.open(io.BytesIO(raw)).convert('RGB')
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=q, optimize=True, progressive=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()

# 1) Ảnh nền từ Unsplash/Pexels: gom theo ảnh gốc
pat = re.compile(r"url\(\s*(['\"]?)(https://(?:images\.unsplash\.com/photo-[\w-]+|images\.pexels\.com/photos/(\d+)/pexels-photo-\d+\.jpeg))(\?[^'\")]*)?\1\s*\)")
bases = []
for m in pat.finditer(h):
    if m.group(2) not in bases: bases.append(m.group(2))
vars_css = []
for i, base in enumerate(bases):
    big = base + ('?w=720&q=70&auto=format&fit=max' if 'unsplash' in base else '?auto=compress&cs=tinysrgb&w=720')
    raw = fetch(big, 'p%02d.jpg' % i)
    vars_css.append('--ox%d:url(%s);' % (i, jpeg_uri(raw)))
    print('ảnh', i, base.split('/')[-1][:40], len(raw) // 1024, 'KB')
idx = {b: i for i, b in enumerate(bases)}
h, n = pat.subn(lambda m: 'var(--ox%d)' % idx[m.group(2)], h)
print('thay', n, 'chỗ url(ảnh)')

# 2) Logo Mualavui (thu nhỏ còn 360px, giữ nền trong suốt) và logo Shopee
logo = Image.open(os.path.join(ROOT, 'mockups', 'assets', 'mualavui-logo.png'))
if logo.width > 360: logo = logo.resize((360, round(logo.height * 360 / logo.width)), Image.LANCZOS)
b = io.BytesIO(); logo.save(b, 'PNG', optimize=True)
vars_css.append('--oxlogo:url(data:image/png;base64,%s);' % base64.b64encode(b.getvalue()).decode())
shp = fetch('https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg', 'shopee.svg')
vars_css.append('--oxshopee:url(data:image/svg+xml;base64,%s);' % base64.b64encode(shp).decode())
PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
h, n1 = re.subn(r'src="assets/mualavui-logo\.png"', 'src="%s" data-ox="logo"' % PX, h)
h, n2 = re.subn(r'src="https://upload\.wikimedia\.org/wikipedia/commons/f/fe/Shopee\.svg"', 'src="%s" data-ox="shopee"' % PX, h)
print('logo', n1, 'chỗ · Shopee', n2, 'chỗ')

css = '\n<style>/* bản đóng gói: ảnh nhúng */\n:root{' + ''.join(vars_css) + '}\nimg[data-ox=logo]{content:var(--oxlogo)}\nimg[data-ox=shopee]{content:var(--oxshopee)}\n</style>\n'
k = h.index('</head>'); h = h[:k] + css + h[k:]
left = re.findall(r'https://(?:images\.unsplash|images\.pexels|upload\.wikimedia)[^"\')\s]*', h)
print('còn link ảnh ngoài:', len(left))
open(OUT, 'w', encoding='utf-8').write(h)
print('ra', OUT, round(len(h.encode('utf-8')) / 1048576, 1), 'MB')
