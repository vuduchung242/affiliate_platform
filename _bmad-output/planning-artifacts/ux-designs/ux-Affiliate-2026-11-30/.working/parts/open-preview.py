# Ghép file xem thử: phần đầu file sống (head, CSS, sprite) + các section bạn đưa vào + phần cuối.
#   python open-preview.py <living.html> <out.html> <section1.html> [section2.html ...]
# Chụp: "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars
#        --virtual-time-budget=8000 --window-size=1500,2400 --screenshot=<png> file:///<out.html>
import sys
living, out, secs = sys.argv[1], sys.argv[2], sys.argv[3:]
h = open(living, encoding='utf-8').read()
i = h.index('<!-- @screen ')
last = h.rindex('<!-- /@screen ')
j = h.index('-->', last) + 3
body = '\n'.join(open(s, encoding='utf-8').read() for s in secs)
open(out, 'w', encoding='utf-8').write(h[:i] + body + h[j:])
print('ok', out)
