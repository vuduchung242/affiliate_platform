import re,sys
d=sys.argv[1]; p=d+"/prd.md"; t=open(p,encoding='utf-8').read()
a=t.index("### 5.11 Social Publisher"); b=t.index("### 5.12 ")
blk=t[a:b]; t=t[:a]+t[b:]
c=t.index("### 5.5 Ghi nhận đơn"); t=t[:c]+blk+t[c:]
m={5:6,6:7,7:8,8:9,9:10,10:11,11:5}
def hd(x):
    n=int(x.group(1)); return "### 5.%d "%m.get(n,n)
t=re.sub(r'^### 5\.(\d+) ',hd,t,flags=re.M)
fix=lambda s: re.sub(r'§5\.(\d+)(?!\d)',lambda x:"§5.%d"%m.get(int(x.group(1)),int(x.group(1))),s)
t=fix(t)
t=t.replace("- Social Publisher: §5.5.","- Trụ cột 4 — Social Publisher: §5.5.")
# reorder open questions 15 before 16,17
q15=re.search(r'^15\. \*\*Xử lý Số dư.*$',t,re.M).group(0)
t=t.replace("\n"+q15,"")
t=t.replace("\n16. **Quyền dùng lại video","\n"+q15+"\n16. **Quyền dùng lại video",1)
open(p,'w',encoding='utf-8').write(t)
ap=d+"/addendum.md"; at=open(ap,encoding='utf-8').read(); open(ap,'w',encoding='utf-8').write(fix(at))
print(re.findall(r'^### 5\.\d+ .*$',t,re.M))
print(re.findall(r'^1[4-7]\. \*\*[^*]+',t,re.M))
