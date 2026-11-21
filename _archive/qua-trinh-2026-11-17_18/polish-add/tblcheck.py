import sys,re
t=open(sys.argv[1],encoding='utf-8',newline='').read()
print('CRLF lines', t.count('\r\n'), 'LF-only', t.count('\n')-t.count('\r\n'))
lines=t.split('\r\n')
prev=None
for i,l in enumerate(lines,1):
    if l.startswith('|'):
        s=re.sub(r'`[^`]*`','',l)
        n=s.count('|')-s.count('\|')
        if prev is None: prev=n; hdr=i
        elif n!=prev: print('mismatch line',i,n,'vs',prev,'(table at',hdr,')')
    else: prev=None
