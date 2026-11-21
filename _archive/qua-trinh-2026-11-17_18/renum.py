import re,sys
p=sys.argv[1]; t=open(p,encoding='utf-8').read()
t=t.replace("Đơn của Bài đăng (FR-50)","Đơn của Bài đăng (FR-53)")
m={"56b":"56","56":"57","57":"58","58":"59","59":"60","60":"61","61":"62","61b":"63","61c":"64","61d":"65","62b":"66","62c":"67","62":"68","63":"69","64":"70","65":"71","66":"72","67":"73","68":"74","69":"75"}
t=re.sub(r'FR-(\d+[a-z]?)(?![\da-z])',lambda x:"FR-"+m.get(x.group(1),x.group(1)),t)
open(p,'w',encoding='utf-8').write(t)
ids=re.findall(r'^#### (FR-\d+[a-z]?)',t,re.M)
print(len(ids),ids==[f"FR-{i}" for i in range(1,len(ids)+1)])
refs=set(re.findall(r'FR-(\d+[a-z]?)(?![\da-z])',t)); print(sorted(r for r in refs if not r.isdigit() or int(r)>len(ids)))
