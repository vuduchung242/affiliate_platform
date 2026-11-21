import re,sys
t=open(sys.argv[1],encoding='utf-8').read().split('\n')
for i,l in enumerate(t,1):
    for m in re.finditer(r'(?<!\w)(\w+) \1(?!\w)',l):
        if m.group(1).lower() not in ('nhau',):
            print(i,repr(m.group(0)),l[max(0,m.start()-40):m.end()+40])
