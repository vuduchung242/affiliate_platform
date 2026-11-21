import re, collections
D="e:/Setup_HungVD/Tool/Affiliate/_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/"
old=open('addendum.backup.md',encoding='utf-8',newline='').read()
new=open(D+'addendum.md',encoding='utf-8',newline='').read()
prd=open(D+'prd.md',encoding='utf-8').read()
C=collections.Counter
# 1 FR existence
frs=set(re.findall(r'\bN?FR-\d+\b',new))
missing=[f for f in sorted(frs) if not re.search(r'\b'+re.escape(f)+r'\b',prd)]
print('FR/NFR ids in addendum:',len(frs),'missing in prd:',missing)
# FR range "FR-25 đến FR-29" etc: check defined headings
defined=set(re.findall(r'#### (FR-\d+):',prd))
print('FR not defined as heading:',sorted(f for f in frs if f.startswith('FR') and f not in defined))
# 2 citations
cit=lambda s:C(re.findall(r'\[D?-?\d+\]',s))
print('citations lost:',dict(cit(old)-cit(new)),'added:',dict(cit(new)-cit(old)))
# 3 numbers (digits sequences) - new may only add
num=lambda s:C(re.findall(r'\d[\d.,]*',s))
lost=num(old)-num(new); added=num(new)-num(old)
print('numbers lost:',dict(lost)); print('numbers added:',dict(added))
# 4 table rows
rows=lambda s:C(l for l in s.split('\r\n') if l.startswith('|'))
ro,rn=rows(old),rows(new)
print('table rows removed:',len(ro-rn),'added:',len(rn-ro))
for l in (ro-rn): print(' -',l[:110])
for l in (rn-ro): print(' +',l[:110])
# 5 G tables identical
def gtabs(s):
    g=s[s.index('## G.'):s.index('## H.')]
    return [l for l in g.split('\r\n') if l.startswith('|')]
print('§G table rows identical (as multiset):',C(gtabs(old))==C(gtabs(new)))
# 6 endpoints/backticks
bt=lambda s:C(re.findall(r'`[^`]+`',s))
print('backtick tokens lost:',dict(bt(old)-bt(new)))
# 7 evidence symbols
sym=lambda s:C(ch for ch in s if ch in '✔✖~?')
print('evidence symbols equal:',sym(old)==sym(new))
print('CRLF only:', '\n' not in new.replace('\r\n',''))
