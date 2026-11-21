import re,sys
a=open(sys.argv[1],'rb').read().decode('utf-8'); b=open(sys.argv[2],'rb').read().decode('utf-8')
d=lambda t:sorted(set(re.findall(r'^#### (FR-\d+)',t,re.M)),key=lambda x:int(x[3:]))
print('FR defs equal:', d(a)==d(b), len(d(b)))
refs=set(re.findall(r'FR-\d+',b)); print('dangling FR refs:', sorted(refs-set(d(b))))
for pat in [r'\[ASSUMPTION', r'NOTE FOR PM', r'\[\d+\]', r'\[D-\d+\]', r'\bNFR-\d+', r'\bR-\d+', r'\bQ\d+', r'\bSM-C?\d+', r'ĐK-\d+', r'UJ-\d+', r'§\d+(\.\d+)?', r'^#+ ']:
    ca=len(re.findall(pat,a,re.M)); cb=len(re.findall(pat,b,re.M)); print(f'{pat}: {ca} -> {cb}', '' if ca==cb else '<<< DIFF')
print('CRLF only:', b.count('\n')==b.count('\r\n'), 'lines', b.count('\n'))
nums=lambda t:sorted(re.findall(r'\d[\d.,]*',t))
print('numbers multiset equal:', nums(a)==nums(b))
