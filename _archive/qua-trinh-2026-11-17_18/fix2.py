import re,sys,json
p=sys.argv[1]; t=open(p,encoding='utf-8').read()
a=t.index("## Báo cáo delta"); b=t.index("## Kết hợp các hướng")
sec=t[a:b]
sec=re.sub(r'^\| ((?:\[\d+\])+) \|', lambda m:"| "+", ".join(re.findall(r'\d+',m.group(1)))+" |", sec, flags=re.M)
t=t[:a]+sec+t[b:]
L=json.load(open(sys.argv[2],encoding='utf-8'))
t=re.sub(r"\*\*12/\[\{.*?\] claim đang lỗi thời\.\*\*", f"**12/{len(L)} claim đang lỗi thời.**", t, flags=re.S)
open(p,'w',encoding='utf-8').write(t)
