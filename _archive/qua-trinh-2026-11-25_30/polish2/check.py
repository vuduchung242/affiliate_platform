import re,sys,collections,json
p=sys.argv[1]
raw=open(p,'rb').read()
t=raw.decode('utf-8')
crlf=raw.count(b'\r\n'); lf=raw.count(b'\n')
lines=t.split('\r\n')
out={}
out['crlf_pure']= crlf==lf and b'\r' not in raw.replace(b'\r\n',b'')
out['FR_defs']=sorted(set(re.findall(r'^#### FR-(\d+)',t,re.M)),key=int)
defs={}
defs['FR']=set(out['FR_defs'])
defs['NFR']=set(re.findall(r'^- \*\*NFR-(\d+)',t,re.M))
defs['R']=set(re.findall(r'^\| R-(\d+) ',t,re.M))
defs['ĐK']=set(re.findall(r'^\| ĐK-(\d+) ',t,re.M))
defs['UJ']=set(re.findall(r'^- \*\*UJ-(\d+)\.',t,re.M))
defs['SM']=set(re.findall(r'^- \*\*SM-(C?\d+)',t,re.M))
# Q: numbered items in §13
i13=t.index('\r\n## 13.'); i14=t.index('\r\n## 14.')
defs['Q']=set(re.findall(r'^(\d+)\. ',t[i13:i14],re.M))
refs={}
refs['FR']=set(re.findall(r'(?<![\w-])FR-(\d+)',t))
refs['NFR']=set(re.findall(r'(?<![\w-])NFR-(\d+)',t))
refs['R']=set(re.findall(r'(?<![\w-])R-(\d+)',t))
refs['ĐK']=set(re.findall(r'ĐK-(\d+)',t))
refs['UJ']=set(re.findall(r'UJ-(\d+)',t))
refs['SM']=set(re.findall(r'SM-(C?\d+)',t))
refs['Q']=set(re.findall(r'(?<![\w-])Q(\d+)\b',t))
for k in defs:
    out[k+'_defined']=len(defs[k]); out[k+'_missing']=sorted(refs[k]-defs[k])
out['ASSUMPTION']=t.count('[ASSUMPTION'); out['NOTE_FOR_PM']=t.count('[NOTE FOR PM')
out['cite_n']=len(re.findall(r'\[\d+\]',t)); out['cite_D']=len(re.findall(r'\[D-\d+\]',t)); out['cite_M']=len(re.findall(r'\[M-\d+\]',t))
out['headings']=len(re.findall(r'^#',t,re.M))
print(json.dumps(out,ensure_ascii=False,indent=0)[:3000])
