import re
from h import PRD
t=open(PRD,encoding='utf-8').read()
defs=set(int(x) for x in re.findall(r'^#### FR-(\d+):',t,re.M))
refs=set(int(x) for x in re.findall(r'FR-(\d+)',t))
print("FR defined:",len(defs),"max",max(defs)); print("missing FR refs:",sorted(refs-defs)); print("unreferenced defs:", sorted(defs-refs))
print("dup FR defs:", [k for k in defs if len(re.findall(r'^#### FR-%d:'%k,t,re.M))>1])
nd=set(int(x) for x in re.findall(r'^- \*\*NFR-(\d+)',t,re.M)); nr=set(int(x) for x in re.findall(r'NFR-(\d+)',t))
print("NFR defs",sorted(nd),"missing",sorted(nr-nd))
rd=re.findall(r'^\| (R-\d+) \|',t,re.M); print("risks",rd); print("dup risks",[r for r in set(rd) if rd.count(r)>1])
rr=set(re.findall(r'\bR-(\d+)\b',t)); print("missing risk refs", sorted(set(int(x) for x in rr)-set(int(x[2:]) for x in rd)))
sec=t[t.index('## 13.'):t.index('## 14.')]
qd=set(int(x) for x in re.findall(r'^(\d+)\. \*\*',sec,re.M)); print("Q defs",sorted(qd))
qr=set(int(x) for x in re.findall(r'\bQ(\d+)\b',t)); print("missing Q refs",sorted(qr-qd))
dk=set(re.findall(r'ĐK-(\d+)',t)); print("ĐK refs",sorted(dk,key=int))
sm=set(re.findall(r'SM-(\d+)\b',t)); print("SM refs",sorted(sm,key=int))
for pat in ['kênh affiliate đã duyệt','kênh đã duyệt','Nhà bán đã duyệt','Giá flash sale','đa sàn','bốn Sàn','bốn sàn','ti.ki','tổ hợp quy tắc','phiên bản nền','thời điểm phát sinh đơn','họ tên','Tiki vẫn']:
    for m in re.finditer(re.escape(pat),t):
        ln=t.count('\n',0,m.start())+1
        print(pat,'@',ln,':',t[max(0,m.start()-60):m.end()+40].replace('\n',' '))
