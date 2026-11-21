import re,json,io,sys
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
r=open('research.md',encoding='utf-8',newline='').read()
lines=r.split('\n')
idx=[i for i,l in enumerate(lines) if l.startswith('| [82] NEW: Lazada cl.43(6)')]
assert len(idx)==1; del lines[idx[0]]
r='\n'.join(lines)
assert r.count('**12/52 claim đang lỗi thời.**')==1
r=r.replace('**12/52 claim đang lỗi thời.**','**11/51 claim đang lỗi thời.**')
open('research.md','w',encoding='utf-8',newline='').write(r)
h=open('research-briefing.html',encoding='utf-8').read()
m=re.findall(r'<tr><td>\[82\] NEW: Lazada cl\.43\(6\).*?</tr>',h)
print('html rows',len(m))
for x in m: h=h.replace(x,'')
n=h.count('12/52'); h=h.replace('12/52','11/51'); print('html count repl',n)
open('research-briefing.html','w',encoding='utf-8').write(h)
c=json.load(open('claims.json',encoding='utf-8'))
L=c if isinstance(c,list) else c.get('claims',[])
before=len(L)
L2=[x for x in L if not ('[82]' in json.dumps(x,ensure_ascii=False) and '43(6)' in json.dumps(x,ensure_ascii=False))]
if isinstance(c,list): c=L2
else: c['claims']=L2
json.dump(c,open('claims.json','w',encoding='utf-8'),ensure_ascii=False,indent=2)
print('claims',before,'->',len(L2))
