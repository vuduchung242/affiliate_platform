import json,sys,os
S=os.path.dirname(os.path.abspath(__file__))
P=sys.argv[1]
raw=open(P,'rb').read(); t=raw.decode('utf-8')
skip={'A1','A4','D6'}
override={
 'A22':('- **kênh truy cập** — web hoặc PWA mà người dùng sử dụng để vào nền tảng.','- **kênh truy cập** — web hoặc PWA để người dùng vào nền tảng.'),
 'C0':('Kiểm tra tích hợp xác nhận tích hợp chạy đúng trước khi mở.','Kiểm tra tích hợp xác nhận cách ghi nhận đơn chạy đúng trước khi mở.'),
 'D5':('- Đổi sang Tài khoản trả trước, hoặc từ Tài khoản trả trước sang, theo FR-119.','- Việc chuyển giữa Hợp đồng đối soát và Tài khoản trả trước làm theo FR-119.'),
 'D11':('Một Tài khoản quản trị khác người nhập duyệt file trước khi hệ thống khớp,','Một Tài khoản quản trị khác với người nhập duyệt file trước khi hệ thống khớp,'),
}
extra=[('X0','structure' if False else 'prose','- Shop hoặc chủ quyền yêu cầu gỡ thì','- Shop hoặc chủ sở hữu quyền yêu cầu gỡ thì')]
edits=[]
for X in 'ABCDE':
    d=json.load(open(os.path.join(S,f'proposals_{X}.json'),encoding='utf-8'))
    for i,e in enumerate(d['edits']):
        k=f'{X}{i}'
        if k in skip: continue
        o,n=override.get(k,(e['old'],e['new']))
        edits.append((k,e['kind'],o,n))
for k,kind,o,n in extra: edits.append((k,kind,o,n))
cnt={'prose':0,'structure':0}
for k,kind,o,n in edits:
    assert '\r' not in o and '\n' not in o, k
    c=t.count(o); assert c==1,(k,c)
    n2=n.replace('\r\n','\n').replace('\n','\r\n')
    t=t.replace(o,n2); cnt[kind]+=1
open(P,'wb').write(t.encode('utf-8'))
print(len(edits),cnt)
