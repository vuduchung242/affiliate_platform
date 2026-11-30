import re
from helper import P
for name in ["prd.md","addendum.md"]:
    lines=(P/name).read_bytes().decode("utf-8").replace("\r\n","\n").split("\n")
    i=0
    while i<len(lines):
        if lines[i].startswith("|") and i+1<len(lines) and re.match(r"^\|[-| ]+\|$",lines[i+1]):
            n=lines[i].count("|"); j=i+2
            while j<len(lines) and lines[j].startswith("|"):
                # ignore pipes inside backticks
                c=re.sub(r"`[^`]*`","",lines[j]).count("|")
                if c!=n: print(name,"line",j+1,"cells",c,"expected",n,lines[j][:80])
                j+=1
            i=j
        else: i+=1
print("table check done")
