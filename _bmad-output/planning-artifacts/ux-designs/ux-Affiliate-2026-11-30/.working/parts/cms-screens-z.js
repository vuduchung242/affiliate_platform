// Màn CMS nhóm Hệ thống (Z01, Z03–Z07) và Báo cáo (W01–W03). Dữ liệu mẫu theo CMS-CONVENTIONS §4, Z02, Q03.
// Hôm nay 16/12/2026. Minh Anh có 2 tài khoản (minhanh.kt · Kế toán, minhanh.rr · Kiểm soát rủi ro);
// "Trưởng kế toán" gán cho minhanh.kt, hiệu lực 17/12 10:20 (khớp Z02). TikTok Shop đồng bộ lỗi từ 05:10 (khớp Q03).
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  const tg = (on) => `<span class="tgl${on ? '' : ' off'}" role="switch" aria-checked="${!!on}"></span>`;
  const dots = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const vnd = (n) => dots(n) + 'đ';
  const dlgHead = (icon, title, back) => `<div class="dlg-h"><h2>${I(icon)}${title}</h2><a class="icbtn" href="#${back}" aria-label="Đóng">${I('close')}</a></div>`;
  const dlgCss = (id) => `#${id} .dlg .btns2{display:flex;gap:8px;justify-content:flex-end;margin-top:20px}
#${id} .dlg .cfld{margin-bottom:14px}#${id} .dlg .chk2{margin:0 0 16px}#${id} .dlg .chk2 li{min-height:0;border-top:0;align-items:flex-start}
#${id} .dlg .kv{grid-template-columns:150px minmax(0,1fr);margin:4px 0 16px}#${id} .dlg .flow{margin:4px 0 16px}`;
  const grpRow = (cls, n, label) => `<tr class="${cls}"><td colspan="${n}">${label}</td></tr>`;
  const grpCss = (id, cls) => `#${id} tr.${cls} td{background:var(--base);font-size:13px;font-weight:600;color:var(--ink2);height:36px;padding-top:0;padding-bottom:0}`;

  // =====================================================================
  // Z01 · Tài khoản quản trị (Super Admin Sơn)
  // =====================================================================
  const twofa = (on) => on ? `<span class="flg">${I('shield')}Ứng dụng</span>` : `<span class="flg w">${I('alert')}Chưa thiết lập</span>`;
  const acc = [
    // [tên, đăng nhập, vai trò, phụ vai trò, 2FA, trạng thái, liên quan, phụ liên quan, đăng nhập gần nhất, class]
    ['Phong Trần', 'phong.owner', 'Owner', '', 1, 'ok', 'Thành viên 1', 'Tự khai', 'Hôm nay 09:02'],
    ['Sơn Ngô', 'son.sa', 'Super Admin', '', 1, 'ok', '—', '', 'Hôm nay 08:31'],
    ['Hà Nguyễn', 'ha.ketoan', 'Kế toán', '', 1, 'ok', 'Thành viên 2', 'Tự khai', 'Hôm nay 08:58'],
    ['Minh Anh', 'minhanh.kt', 'Kế toán', `<span class="cst wait">${I('clock')}+ Trưởng kế toán · hiệu lực 17/12 10:20</span>`, 1, 'ok', 'Thành viên 2', `<span class="flg w">${I('alert')}1 hệ thống phát hiện · chờ xác nhận</span>`, 'Hôm nay 08:40', 'sel'],
    ['Minh Anh', 'minhanh.rr', 'Kiểm soát rủi ro', 'Cùng người với minhanh.kt', 1, 'ok', 'Thành viên 2', 'Theo người · dùng chung', 'Hôm nay 08:12'],
    ['Ngọc Phạm', 'ngoc.btv', 'Biên tập viên', 'Ngành Gia dụng', 1, 'ok', '—', '', 'Hôm qua 21:40'],
    ['Bảo Trâm', 'tram.ctv', 'Biên tập viên', 'Gia dụng · cộng tác viên ngoài', 1, 'ok', '—', '', 'Hôm qua 16:12'],
    ['Linh Vũ', 'linh.cskh', 'CSKH', '', 1, 'ok', 'Thành viên 1', 'Tự khai', 'Hôm nay 08:00'],
    ['Tú Hoàng', 'tu.nb', 'Quản lý Nhà bán trực tiếp', '', 1, 'ok', 'Sale 1', 'Tự khai', 'Hôm nay 08:47'],
    ['Duyên Lê', 'duyen.cn', 'Kế toán công nợ', '', 1, 'ok', 'Nhà bán trực tiếp 1', 'Hệ thống phát hiện · đã xác nhận', 'Hôm nay 08:20'],
    ['Cố vấn', 'covan01', 'Người xem báo cáo', '', 1, 'ok', '—', '', '14/12 20:15'],
    ['Mai Hương', 'huong.cskh', 'CSKH', 'Tạo 16/12 08:50 · Sơn Ngô', 0, 'new', '—', 'Khai ở lần đăng nhập đầu', '—'],
    ['Đạt Vương', 'dat.ctv', 'Biên tập viên', 'Gia dụng · cộng tác viên ngoài', 1, 'lock', '—', '', '09/12 22:04'],
  ];
  const accSt = (s) => s === 'ok' ? `<span class="cst ok">${I('check')}Hoạt động</span>` : s === 'new' ? `<span class="cst wait">${I('clock')}Chờ đăng nhập đầu</span>` : `<span class="cst bad">${I('lock')}Đã khóa</span><span class="s2">10/12 · Sơn Ngô</span>`;
  const accRows = acc.map(a => `<tr class="${a[9] || ''}${a[5] === 'lock' ? ' busy' : ''}"><td><span class="nm">${a[0]}</span><span class="s2 mono">${a[1]}</span></td>
<td><span class="nm" style="font-weight:400">${a[2]}</span>${a[3] ? (a[3].startsWith('<') ? `<span class="s2" style="margin-top:4px">${a[3]}</span>` : `<span class="s2">${a[3]}</span>`) : ''}</td>
<td>${twofa(a[4])}</td><td>${accSt(a[5])}</td>
<td><span class="nw">${a[6]}</span>${a[7] ? (a[7].startsWith('<') ? `<span class="s2">${a[7]}</span>` : `<span class="s2">${a[7]}</span>`) : ''}</td>
<td class="nw">${a[8]}</td><td class="w0"><a class="btn sm sec" href="#" aria-label="Thao tác">${I('more')}</a></td></tr>`
    + (a[9] === 'sel' ? `<tr class="z1-x"><td colspan="7"><div class="z1-rel">
  <div><h3>Tự khai</h3><p>${I('user', 's16')}<span><b>Nguyễn Minh Hòa</b> · Thành viên · em trai · khai 03/2026</span></p><p>${I('user', 's16')}<span><b>Lê Thị Hạnh</b> · Thành viên · mẹ · khai 03/2026</span></p></div>
  <div><h3>Hệ thống phát hiện</h3><p class="w">${I('alert', 's16')}<span><b>Lê Quốc Huy</b> · Thành viên · trùng thiết bị đăng nhập · 14/12</span></p>
    <p class="mute" style="padding-left:24px">Trong lúc chờ xác nhận vẫn chặn thao tác tài chính với Thành viên này</p>
    <p style="padding-left:24px;gap:8px"><a class="btn sm sec" href="#">Không liên quan…</a><a class="btn sm" href="#">Xác nhận liên quan</a></p></div>
</div></td></tr>` : '')).join('');
  const z01page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Tài khoản quản trị</h1><p class="sub"><span>${I('shield')}2FA bắt buộc</span><span>${I('lock')}Khóa = mọi phiên kết thúc ngay</span></p></div>
    <div class="acts"><a class="btn" href="#Z01-tao">${I('plus')}Tạo tài khoản</a></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">22</span></a><a href="#">Hoạt động <span class="n">20</span></a><a href="#">Thay đổi chờ hiệu lực <span class="n">1</span></a><a href="#">Chờ đăng nhập đầu <span class="n">1</span></a><a href="#">Đã khóa <span class="n">1</span></a></nav>
  <div class="fbar"><span class="fsrch">${I('search')}Tên, tên đăng nhập</span><span class="fsel"><small>Vai trò</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Liên quan</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>2FA</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">22 tài khoản · 13 người</span></div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Tài khoản</th><th>Vai trò</th><th>2FA</th><th>Trạng thái</th><th>Liên quan</th><th>Đăng nhập lần cuối</th><th class="w0"></th></tr></thead>
      <tbody>${accRows}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Không thao tác tài chính được với Thành viên, Nhà bán trực tiếp, Sale liên quan tới chính tài khoản</span><span class="sp" style="flex:1"></span><span class="num">1–13 / 22</span></div>
  </section>
</div>`;
  const roleOpt = (on, name, tag) => `<li><span class="cbx${on ? ' on' : ''}">${on ? I('tick') : ''}</span><span>${name}</span>${tag ? `<span class="tag ${tag === 'Quyền duyệt' ? 'warn' : ''}">${tag}</span>` : ''}</li>`;
  const z01css = `
#Z01 .tb .s2 .cst{height:22px;font-size:12px}
#Z01 tr.sel td{background:var(--ptint)}
#Z01 tr.z1-x td{background:var(--ptint);padding:0 20px 14px}
#Z01 .z1-rel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;background:var(--canvas);border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair);padding:12px 16px}
#Z01 .z1-rel h3{font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:6px}
#Z01 .z1-rel p{display:flex;align-items:center;gap:8px;margin-top:4px}
#Z01 .z1-rel p svg{color:var(--ink2);flex:none}#Z01 .z1-rel p.w svg{color:var(--pf)}
#Z01 .z1-ro{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px;margin:0 0 4px}
#Z01 .z1-ro li{display:flex;align-items:center;gap:8px;min-height:28px;border-top:0}
#Z01 .z1-ro .tag{height:20px;font-size:12px;padding:0 6px}
#Z01 .z1-2c{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}
${dlgCss('Z01')}`;
  out.push({
    id: 'Z01', html: screen('Z01', 'Tài khoản quản trị', 'FR-59, memlog 02/12', 'Tách quyền tính theo tài khoản: Minh Anh có 2 tài khoản, mỗi tài khoản một 2FA. Vai trò có Quyền duyệt hoặc Quyền tài chính chờ một tài khoản khác duyệt, hiệu lực sau 24 giờ.',
      frame({ cap: ['MT·a', 'Sơn xem danh sách · mở phần liên quan của minhanh.kt'], url: 'he-thong/tai-khoan', role: 'SA', active: 'Z01', crumbs: ['Hệ thống', 'Tài khoản quản trị'], body: z01page })
      + frame({
        cap: ['MT·b', 'Tạo tài khoản Kế toán — tài khoản có ngay, Vai trò chờ duyệt rồi hiệu lực sau 24 giờ'], url: 'he-thong/tai-khoan/tao', role: 'SA', active: 'Z01', crumbs: ['Hệ thống', 'Tài khoản quản trị', 'Tạo'], id: 'Z01-tao',
        body: z01page + `<div class="dscrim"></div><div class="dlg wide">${dlgHead('user', 'Tạo Tài khoản quản trị', 'Z01')}
  <div class="z1-2c"><div class="cfld"><label>Họ tên</label><span class="cin">${I('user')}<span class="tx">Trần Bảo Ngân</span></span></div>
  <div class="cfld"><label>Tên đăng nhập</label><span class="cin ok">${I('id')}<span class="tx">ngan.ketoan</span>${I('check')}</span><span class="h ok">Chưa ai dùng</span></div></div>
  <div class="cfld"><label>Email công việc · gửi lời mời và cảnh báo</label><span class="cin">${I('mail')}<span class="tx">ngan.tran@mualavui.vn</span></span></div>
  <div class="cfld"><label>Vai trò · chọn một hoặc nhiều</label><ul class="z1-ro">${roleOpt(1, 'Kế toán', 'Quyền tài chính')}${roleOpt(0, 'Trưởng kế toán', 'Quyền duyệt')}${roleOpt(0, 'CSKH')}${roleOpt(0, 'Kiểm soát rủi ro')}${roleOpt(0, 'Admin vận hành')}${roleOpt(0, 'Người xem báo cáo')}</ul></div>
  <div class="flow"><div class="s now"><span class="ic">1</span><b>Tạo · Bạn</b><small>Tài khoản có ngay</small></div><div class="s"><span class="ic">2</span><b>Duyệt Vai trò</b><small>Tài khoản khác duyệt</small></div><div class="s"><span class="ic">3</span><b>Hiệu lực</b><small>24 giờ sau duyệt</small></div></div>
  <ul class="chk2"><li>${I('shield')}<span>2FA bắt buộc<small>Thiết lập ở lần đăng nhập đầu · lời mời hết hạn sau 48 giờ</small></span></li><li>${I('bell')}<span>Báo mọi Owner khi Vai trò được duyệt<small>Trước lúc hiệu lực vẫn hủy được</small></span></li>
    <li>${I('users')}<span>Thành viên, Nhà bán trực tiếp, Sale liên quan<small>Người dùng tự khai ở lần đăng nhập đầu · hệ thống tự đối chiếu SĐT, thiết bị</small></span></li></ul>
  <div class="btns2"><a class="btn sec" href="#Z01">Hủy</a><a class="btn" href="#Z01">${I('send')}Tạo và gửi duyệt</a></div></div>`
      }), z01css)
  });

  // =====================================================================
  // Z03 · Tích hợp & Nguồn dữ liệu (Super Admin Sơn)
  // =====================================================================
  const meter = (pct) => `<span class="z3-m"><i style="width:${pct}%"></i></span>`;
  const z3Ok = `<span class="cst ok">${I('check')}Ổn định</span>`;
  const integ = [
    ['g', 'Bộ kết nối'],
    ['Shopee Affiliate Open API', 'Chương trình Shopee · đơn, hoa hồng', '09:10', '0,3%', '7.840 / 10.000 lượt/giờ', 78, z3Ok, 1],
    ['TikTok Shop Affiliate API', 'Chương trình TikTok Shop · đơn', '05:10', '<b style="color:var(--df)">23,5%</b>', '1.120 / 2.000 lượt/ngày', 56, `<span class="cst bad">${I('x')}Lỗi liên tục</span><span class="s2">Từ 05:40 · đã báo SA, AV</span>`, 1, 'z3-bad'],
    ['AccessTrade', 'Chương trình Lazada · đơn', '09:05', '1,2%', 'Không giới hạn', 0, z3Ok, 1],
    ['Involve Asia', 'Chương trình quốc tế · USD', '08:50', '0%', '4.600 / 5.000 lượt/ngày', 92, z3Ok, 1],
    ['Ứng dụng Haravan', 'Mạng trực tiếp · postback', '09:08', '0,1%', 'Không giới hạn', 0, z3Ok, 1],
    ['g', 'Nguồn dữ liệu'],
    ['Shopee Product Feed', 'Feed chính thức · giá, Deal', '09:00', '0%', '3 / 24 lần tải/ngày', 13, z3Ok, 1],
    ['Lazada trang công khai', `Không chính thức · <span class="tag">best-effort</span>`, '—', '—', '—', 0, `<span class="cst wait">${I('clock')}Chờ duyệt bật</span>`, 0],
    ['g', 'Kênh thông báo & LLM'],
    ['Email giao dịch (SMTP)', 'Thành viên + cảnh báo CMS', '09:11', '0,2%', '41.200 / 50.000 thư/ngày', 82, z3Ok, 1],
    ['Telegram · @MualavuiCMSBot', 'Cảnh báo CMS', '09:09', '0%', 'Không giới hạn', 0, z3Ok, 1],
    ['Nhà cung cấp LLM', 'Soạn, kiểm tra Bài đăng', '09:06', '0,8%', '62% hạn mức tháng', 38, z3Ok, 1],
  ];
  const z3rows = integ.map(r => r[0] === 'g' ? grpRow('z3-g', 7, r[1]) : `<tr class="${r[8] || ''}"><td><span class="nm">${r[0]}</span><span class="s2">${r[1]}</span></td>
<td class="nw">${r[2] === '—' ? '<span class="mute">—</span>' : (r[2] === '05:10' ? `<b>${r[2]}</b><span class="s2">Trễ 4 giờ</span>` : r[2])}</td><td class="r">${r[3]}</td>
<td><span class="nw">${r[4]}</span>${r[5] ? meter(r[5]) : ''}</td><td>${r[6]}</td><td class="w0">${tg(r[7])}</td><td class="w0"><a class="btn sm sec" href="#">${I('cog')}Cấu hình</a></td></tr>`).join('');
  const z03css = `
#Z03 .z3-m{display:block;width:150px;height:6px;border-radius:3px;background:var(--field);margin-top:4px}
#Z03 .z3-m i{display:block;height:100%;border-radius:3px;background:var(--primary)}
${grpCss('Z03', 'z3-g')}
#Z03 .tgl{display:inline-block;vertical-align:middle}
#Z03 .tb .s2 .tag{height:20px;font-size:12px;padding:0 6px}
#Z03 .z3-sec{display:flex;align-items:center;gap:10px}
#Z03 .z3-sec .masked{flex:1}
#Z03 .tag.z3-be{height:20px;font-size:12px;padding:0 6px}`;
  out.push({
    id: 'Z03', html: screen('Z03', 'Tích hợp & Nguồn dữ liệu', 'FR-68, FR-11, NFR-12', 'Bảng sức khỏe mọi tích hợp. Thông tin xác thực mã hóa, không hiện lại sau khi lưu, chỉ thay mới. Nguồn không chính thức cần người có Quyền duyệt bật, dữ liệu mang nhãn best-effort.',
      frame({
        cap: ['MT·a', 'Sức khỏe tích hợp · TikTok Shop lỗi liên tục'], url: 'he-thong/tich-hop', role: 'SA', active: 'Z03', crumbs: ['Hệ thống', 'Tích hợp'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Tích hợp & nguồn dữ liệu</h1><p class="sub"><span>${I('clock')}Cập nhật 09:12</span><span>8 ổn định · 1 lỗi · 1 chờ duyệt</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('bell')}Ngưỡng cảnh báo</a><a class="btn" href="#">${I('plus')}Thêm tích hợp</a></div></div>
  <div class="cn d">${I('alert')}<div class="t"><b>TikTok Shop Affiliate API lỗi 23,5% trong 24 giờ.</b> Mã lỗi 401 từ 05:40 · có thể khóa đã hết hạn.</div><a class="btn sm" href="#">${I('retry')}Thay khóa</a></div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Tích hợp</th><th>Thành công lần cuối</th><th class="r">Lỗi 24 giờ</th><th>Hạn mức còn lại</th><th>Trạng thái</th><th class="w0">Bật</th><th class="w0"></th></tr></thead>
      <tbody>${z3rows}</tbody></table>
    <div class="pn-f">${I('bell', 's16')}<span>5 lỗi liên tiếp hoặc trên 20% lỗi trong 15 phút → cảnh báo Super Admin, Admin vận hành</span></div>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('lock')}Thông tin xác thực · Shopee</h2><span class="sp"></span><span class="mute">Mã hóa khi lưu</span></div><div class="pn-b">
      <dl class="kv"><dt>App ID</dt><dd class="mono">17384520916</dd><dt>App Secret</dt><dd><div class="z3-sec"><span class="masked">•••••••••••• 3f9a</span><a class="btn sm sec" href="#">${I('retry')}Thay mới</a></div></dd><dt>Lưu lần cuối</dt><dd>02/12 09:40 · Sơn Ngô</dd></dl>
    </div><div class="pn-f">${I('eye-off', 's16')}<span>Không hiện lại giá trị đã lưu, kể cả với người đã nhập</span></div></section>
    <section class="pn"><div class="pn-h"><h2>${I('history')}Lỗi gần đây · TikTok Shop</h2></div>
      <table class="tb"><tbody>
        <tr><td class="nw w0">09:05</td><td><span class="mono">401</span> Token không hợp lệ</td><td class="r nw">Lần thử 3/3</td></tr>
        <tr><td class="nw w0">08:35</td><td><span class="mono">401</span> Token không hợp lệ</td><td class="r nw">Lần thử 3/3</td></tr>
        <tr><td class="nw w0">05:10</td><td>Lần thành công cuối · 214 đơn</td><td class="r nw"><span class="cst ok">${I('check')}200</span></td></tr>
      </tbody></table></section>
  </div>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Nguồn dữ liệu · Sơn đề xuất bật nguồn không chính thức, chờ người khác duyệt'], url: 'he-thong/tich-hop/nguon-du-lieu', role: 'SA', active: 'Z03', crumbs: ['Hệ thống', 'Tích hợp', 'Nguồn dữ liệu'], id: 'Z03-nguon',
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nguồn dữ liệu</h1><p class="sub"><span>Thứ tự ưu tiên khi hai nguồn cùng có giá</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('sort')}Đổi thứ tự</a><a class="btn" href="#">${I('plus')}Thêm nguồn</a></div></div>
  <section class="pn">
    <table class="tb"><thead><tr><th class="w0">Ưu tiên</th><th>Nguồn</th><th>Loại</th><th>Điều khoản</th><th>Dùng cho</th><th>Trạng thái</th></tr></thead><tbody>
      <tr><td class="r">1</td><td><span class="nm">Shopee Affiliate Open API</span><span class="s2">Shopee</span></td><td>API chính thức</td><td><span class="flg">${I('doc')}Đã kiểm · bằng chứng PDF</span><span class="s2">10/11 · Sơn Ngô</span></td><td>Giá, Deal, Lịch sử giá</td><td>${z3Ok}</td></tr>
      <tr><td class="r">2</td><td><span class="nm">Shopee Product Feed</span><span class="s2">Shopee</span></td><td>Feed chính thức</td><td><span class="flg">${I('doc')}Đã kiểm · bằng chứng PDF</span><span class="s2">10/11 · Sơn Ngô</span></td><td>Giá, Deal</td><td>${z3Ok}</td></tr>
      <tr><td class="r">3</td><td><span class="nm">AccessTrade Datafeed</span><span class="s2">Lazada</span></td><td>Feed chính thức</td><td><span class="flg">${I('doc')}Đã kiểm · ảnh chụp điều khoản</span><span class="s2">18/11 · Sơn Ngô</span></td><td>Giá</td><td>${z3Ok}</td></tr>
      <tr class="sel"><td class="r">4</td><td><span class="nm">Lazada trang công khai</span><span class="s2">Lazada</span></td><td>Không chính thức <span class="tag z3-be">best-effort</span></td><td><span class="flg w">${I('alert')}Điều khoản không cấm rõ</span><span class="s2">Ghi chú pháp lý 15/12</span></td><td>Lịch sử giá</td><td><span class="cst wait">${I('clock')}Chờ duyệt bật</span></td></tr>
      <tr><td class="r">5</td><td><span class="nm">TikTok Shop Affiliate API</span><span class="s2">TikTok Shop</span></td><td>API chính thức</td><td><span class="flg">${I('doc')}Đã kiểm · bằng chứng PDF</span><span class="s2">20/11 · Sơn Ngô</span></td><td>Giá</td><td><span class="cst bad">${I('x')}Lỗi liên tục</span></td></tr>
    </tbody></table>
  </section>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Đề xuất bật · Lazada trang công khai</h2><span class="sp"></span><span class="cst wait">${I('clock')}Chờ duyệt</span></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
      <div class="flow"><div class="s done"><span class="ic">${I('tick')}</span><b>Đề xuất · Sơn Ngô</b><small>Super Admin · 16/12 08:40</small></div><div class="s now"><span class="ic">2</span><b>Duyệt bật · tài khoản khác</b><small>Có Quyền duyệt nguồn</small></div><div class="s"><span class="ic">3</span><b>Bật · best-effort</b><small>Ngay khi duyệt</small></div></div>
      <dl class="kv"><dt>Lý do</dt><dd>Lazada chưa có feed Lịch sử giá; Ngành Gia dụng thiếu dữ liệu 30 ngày</dd><dt>Tần suất</dt><dd>4 giờ/lần · tối đa 2.000 trang/ngày</dd><dt>Khi lỗi</dt><dd>Ẩn Lịch sử giá Lazada, không hiện rỗng</dd></dl>
    </div></section>
    <div class="col">
      <div class="cn">${I('info')}<div class="t"><b>Nhãn best-effort</b> hiện cạnh dữ liệu lấy từ nguồn không chính thức, trong CMS và trên app.</div></div>
      <div class="cn w">${I('lock')}<div class="t">Bạn đề xuất nên không tự duyệt được. Mặc định Owner có Quyền này.</div></div>
    </div>
  </div>
</div>`
      }), z03css)
  });

  // =====================================================================
  // Z04 · Công tắc tính năng
  // =====================================================================
  const sw = [
    // [tên, khi tắt, phạm vi, phụ phạm vi, bật?, nhạy cảm?, đổi lần cuối]
    ['Yêu cầu chi trả', 'Tắt: không tạo yêu cầu lúc chốt, Số dư cộng dồn kỳ sau', 'Toàn hệ thống', '', 1, 0, '01/10 · Phong Trần'],
    ['Social Publisher đăng công khai', 'Tắt: chỉ soạn, duyệt nội bộ', 'Toàn hệ thống', '', 1, 0, '20/11 · Phong Trần'],
    ['Cảnh báo giá', '', 'Toàn hệ thống', '', 1, 0, '01/10 · Sơn Ngô'],
    ['Ghép Nhóm sản phẩm tương đương', '', 'Theo Lĩnh vực', 'Bật ở 2/5 Lĩnh vực', 1, 0, '08/12 · Sơn Ngô'],
    ['Deal', '', 'Theo Lĩnh vực', 'Tắt ở Du lịch', 1, 0, '02/12 · Sơn Ngô'],
    ['Lịch sử giá', '', 'Theo Nhà bán', 'Tắt ở TikTok Shop', 1, 0, '05/12 · Sơn Ngô'],
    ['Kho Voucher', '', 'Toàn hệ thống', '', 1, 0, '01/10 · Sơn Ngô'],
    ['Sản phẩm nổi bật', '', 'Toàn hệ thống', '', 0, 0, '15/12 · Phong Trần'],
    ['Mạng trực tiếp', 'Tắt: chặn đăng ký và click mới', 'Toàn hệ thống', '', 1, 1, '01/12 · Phong Trần'],
    ['Tài khoản trả trước', 'Bật từ ngày ra mắt', 'Toàn hệ thống', '', 1, 1, '01/12 · Phong Trần'],
    ['Mã nhúng JavaScript', '', 'Theo Nhà bán', 'Chưa bật ở Nhà bán nào', 0, 0, '01/12 · Sơn Ngô'],
    ['eKYC Sale', 'Mặc định tắt', 'Toàn hệ thống', '', 0, 1, '01/12 · Phong Trần'],
  ];
  const z4rows = (isOw) => sw.map(s => `<tr${s[5] ? ' class="z4-s"' : ''}><td><span class="nm">${s[0]}${s[5] ? ` <span class="tag warn">${I('lock')}Nhạy cảm</span>` : ''}</span>${s[1] ? `<span class="s2">${s[1]}</span>` : ''}</td>
<td><span class="nw">${s[2]}</span>${s[3] ? `<span class="s2">${s[3]}</span>` : ''}</td>
<td>${(s[5] && !isOw) ? `<span class="cst${s[4] ? ' ok' : ''}">${s[4] ? I('check') + 'Đang bật' : 'Đang tắt'}</span>` : `<span class="z4-t">${tg(s[4])}<span>${s[4] ? 'Bật' : 'Tắt'}</span></span>`}</td>
<td class="nw">${s[6]}</td>
<td class="w0">${(s[5] && !isOw) ? `<span class="flg">${I('lock')}Cần Quyền công tắc nhạy cảm</span>` : `<a class="btn sm sec" href="#">${I('sliders')}Phạm vi</a>`}</td></tr>`).join('');
  const z4page = (isOw) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Công tắc tính năng</h1><p class="sub"><span>12 công tắc · 9 bật</span><span>${I('history')}Mọi thay đổi ghi Nhật ký</span></p></div></div>
  ${isOw ? '' : `<div class="cn">${I('lock')}<div class="t">3 công tắc nhạy cảm cần <b>Quyền công tắc nhạy cảm</b> — tài khoản này chưa có. Quyền gán được cho Vai trò bất kỳ, mặc định Owner.</div></div>`}
  <section class="pn">
    <table class="tb"><thead><tr><th>Tính năng</th><th>Phạm vi</th><th>Trạng thái</th><th>Đổi lần cuối</th><th class="w0"></th></tr></thead><tbody>${z4rows(isOw)}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Tính năng tắt thì ẩn khỏi app, không hiện rỗng · Giới thiệu bạn bè không có công tắc</span></div>
  </section>
</div>`;
  const z04css = `
#Z04 .tb .nm .tag{height:20px;font-size:12px;padding:0 6px;margin-left:6px;vertical-align:1px}
#Z04 .tb .nm .tag svg{width:12px;height:12px}
#Z04 .z4-t{display:inline-flex;align-items:center;gap:8px}
#Z04 .z4-t .tgl{display:inline-block;vertical-align:middle}
${dlgCss('Z04')}`;
  out.push({
    id: 'Z04', html: screen('Z04', 'Công tắc tính năng', 'FR-91, memlog 02/12', 'Phạm vi: toàn hệ thống, theo Lĩnh vực hoặc theo Nhà bán. 3 công tắc nhạy cảm (Tài khoản trả trước, Mạng trực tiếp, eKYC Sale) cần Quyền riêng, gán được cho Vai trò bất kỳ, mặc định Owner.',
      frame({ cap: ['MT·a', 'Sơn (chưa có Quyền công tắc nhạy cảm) · 3 dòng chỉ xem'], url: 'he-thong/cong-tac', role: 'SA', active: 'Z04', crumbs: ['Hệ thống', 'Công tắc tính năng'], body: z4page(false) })
      + frame({
        cap: ['MT·b', 'Phong tắt Tài khoản trả trước — xem hệ quả, ghi lý do'], url: 'he-thong/cong-tac', role: 'OW', active: 'Z04', crumbs: ['Hệ thống', 'Công tắc tính năng'], id: 'Z04-tat',
        body: z4page(true) + `<div class="dscrim"></div><div class="dlg wide">${dlgHead('power', 'Tắt Tài khoản trả trước', 'Z04')}
  <dl class="kv"><dt>Phạm vi</dt><dd>Toàn hệ thống</dd><dt>Hiện tại</dt><dd>Bật từ ngày ra mắt · 3 Nhà bán trực tiếp đang dùng</dd></dl>
  <ul class="chk2">
    <li class="w">${I('alert')}<span>Không nhận nạp tiền mới vào Tài khoản trả trước</span></li>
    <li class="w">${I('alert')}<span>3 Nhà bán trực tiếp chuyển sang Hợp đồng đối soát<small>Trà Mộc An · Đặt Phòng Xanh · Học Anh Ngữ Online · Chủ Nhà bán được báo</small></span></li>
    <li class="w">${I('alert')}<span>Số dư trả trước 42.500.000đ xử lý theo bước chuyển hình thức<small>Kế toán công nợ nhận việc ở màn Chuyển hình thức</small></span></li>
  </ul>
  <div class="cfld"><label>Lý do · bắt buộc</label><span class="cin focus">${I('edit')}<span class="tx">Ý kiến pháp lý về NĐ 52/2024 nhận ngày 15/12</span></span></div>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('history', 's16')}Ghi Nhật ký kiểm toán · bật lại được bất cứ lúc nào</p>
  <div class="btns2"><a class="btn sec" href="#Z04">Hủy</a><a class="btn danger" href="#Z04">${I('power')}Tắt công tắc</a></div></div>`
      }), z04css)
  });

  // =====================================================================
  // Z05 · Cấu hình chung (Owner)
  // =====================================================================
  const z05css = `
#Z05 .z5-r{display:flex;align-items:flex-start;gap:16px}
#Z05 .z5-r .cfld{flex:1}
#Z05 .z5-l{display:flex;flex-direction:column}
#Z05 .z5-l > div{padding:12px 20px;border-bottom:1px solid var(--hair)}
#Z05 .z5-l > div:last-child{border-bottom:0}
#Z05 .z5-l b{display:block;font-weight:600}
#Z05 .z5-l small{display:block;font-size:13px;color:var(--ink2)}
#Z05 .z5-sw{display:flex;align-items:center;gap:12px}
#Z05 .z5-sw .t{flex:1}#Z05 .z5-sw .t b{font-weight:600}`;
  out.push({
    id: 'Z05', html: screen('Z05', 'Cấu hình chung', 'FR-2, FR-100, §4.2 L509', 'Ba cấu hình cấp hệ thống, mỗi thay đổi ghi Nhật ký. Chế độ đội nhỏ có thể bỏ vì Quyền duyệt Chính sách đã gán được cho Vai trò bất kỳ — chờ người dùng chốt.',
      frame({
        cap: ['MT·a', 'Phong xem cấu hình hiện tại'], url: 'he-thong/cau-hinh', role: 'OW', active: 'Z05', crumbs: ['Hệ thống', 'Cấu hình chung'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Cấu hình chung</h1><p class="sub"><span>${I('history')}Sửa lần cuối 01/10/2026 · Phong Trần</span></p></div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('bank')}Tài khoản nhận tiền của Thành viên</h2></div><div class="pn-b">
        <div class="cfld"><label>Thời điểm khai</label><span class="seg2"><span>Lúc đăng ký</span><span class="on">Trước Yêu cầu chi trả đầu tiên</span></span>
          <span class="h">Đổi chỉ áp cho Thành viên chưa khai · người đã khai không phải khai lại</span></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('id')}Số định danh của Sale</h2></div><div class="pn-b">
        <div class="cfld"><label>Thời điểm khai</label><span class="seg2"><span>Lúc gửi Hồ sơ Sale</span><span class="on">Trước Yêu cầu chi trả đầu tiên</span></span>
          <span class="h">Chưa khai thì chưa tạo Yêu cầu chi trả Sổ hoa hồng sale · Số dư cộng dồn kỳ sau</span></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('users')}Chế độ đội nhỏ</h2><span class="sp"></span><span class="cst wait">${I('help')}Chờ chốt giữ hay bỏ</span></div><div class="pn-b" style="display:flex;flex-direction:column;gap:12px">
        <div class="z5-sw">${tg(0)}<div class="t"><b>Tắt</b><br><span class="mute">Bật: người soạn tự duyệt Chính sách khi chỉ một tài khoản có Quyền duyệt Chính sách</span></div></div>
        <ul class="chk2"><li>${I('history')}<span>Mỗi lần tự duyệt ghi Nhật ký</span></li><li>${I('x')}<span>Không áp cho Chính sách thuế, phí, chi trả, Điều chỉnh, cấu hình tài chính</span></li></ul>
        <div class="cn w">${I('info')}<div class="t">Có thể bỏ: Quyền duyệt Chính sách đã gán được cho Vai trò bất kỳ, nên đội nhỏ chỉ cần thêm một tài khoản có Quyền.</div></div>
      </div></section>
    </div>
    <section class="pn"><div class="pn-h"><h2>${I('history')}Thay đổi gần đây</h2><span class="sp"></span><a class="more" href="#Z07">Nhật ký</a></div>
      <div class="z5-l">
        <div><b>Tài khoản nhận tiền</b><small>Lúc đăng ký → Trước Yêu cầu chi trả đầu tiên</small><small>Phong Trần · 01/10/2026 10:12</small></div>
        <div><b>Số định danh của Sale</b><small>Đặt lần đầu: Trước Yêu cầu chi trả đầu tiên</small><small>Phong Trần · 01/10/2026 10:12</small></div>
        <div><b>Chế độ đội nhỏ</b><small>Bật → Tắt</small><small>Phong Trần · 24/09/2026 16:40</small></div>
      </div></section>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Mỗi thay đổi ghi Nhật ký kiểm toán</span><a class="btn sec" href="#">Hủy</a><a class="btn" href="#">Lưu</a></div>`
      }), z05css)
  });

  // =====================================================================
  // Z06 · Đề xuất thay đổi cấu hình tài chính
  // =====================================================================
  const prop = [
    // [mã, loại, đối tượng, trước, sau, người đề xuất, thời điểm, người duyệt, hiệu lực, trạng thái, hành động, class]
    ['CH-2612-008', 'Tỉ giá quy đổi', 'USD · Involve Asia', '25.400đ', '25.380đ', 'Phong Trần', 'Owner · 16/12 08:20', 'Tài khoản khác', 'Từ lúc duyệt', `<span class="cst wait">${I('clock')}Chờ duyệt</span>`, `<a class="btn sm lock" href="#" aria-disabled="true">Duyệt</a><span class="s2">Bạn đề xuất</span>`],
    ['CH-2612-007', 'Ngưỡng tự duyệt Điều chỉnh', 'Mỗi Bút toán', '200.000đ', '300.000đ', 'Hà Nguyễn', 'Kế toán · 15/12 16:40', 'Người có Quyền duyệt', 'Từ lúc duyệt', `<span class="cst wait">${I('clock')}Chờ duyệt</span>`, `<a class="btn sm" href="#Z06-duyet">Xem, duyệt</a>`, 'sel'],
    ['CH-2612-006', 'Tỉ lệ nhập tay M3', 'Shopee · Thời trang', '8,0%', '9,5%', 'Quân Đỗ', 'QL chính sách · 11/12', 'Phong Trần', '12/12 10:05', `<span class="cst ok">${I('check')}Đã duyệt</span>`, ''],
    ['CH-2612-005', 'Bảng ánh xạ trạng thái', 'TikTok Shop · SETTLED', 'Chưa ánh xạ', 'Đã duyệt', 'Khoa Lê', 'Admin vận hành · 10/12', 'Phong Trần', '10/12 15:30', `<span class="cst ok">${I('check')}Đã duyệt</span>`, ''],
    ['CH-2612-004', 'Hạn mức công nợ', 'Trà Mộc An', '5.000.000đ', '8.000.000đ', 'Duyên Lê', 'Kế toán công nợ · 09/12', 'Phong Trần', '09/12 17:12', `<span class="cst ok">${I('check')}Đã duyệt</span>`, ''],
    ['CH-2612-003', 'Trần hoa hồng', 'Shopee · mỗi đơn', '50.000đ', '80.000đ', 'Hà Nguyễn', 'Kế toán · 05/12', 'Phong Trần', '—', `<span class="cst bad">${I('x')}Từ chối</span><span class="s2">Chưa có văn bản Shopee</span>`, ''],
    ['CH-2612-002', 'Lịch Kỳ chi trả', 'Ngày chi', 'Ngày 20', 'Lùi nếu trùng lễ', 'Hà Nguyễn', 'Kế toán · 28/11', 'Phong Trần', 'Từ Kỳ tháng 12', `<span class="cst ok">${I('check')}Đã duyệt</span>`, ''],
  ];
  const z6rows = prop.map(p => `<tr class="${p[11] || ''}"><td><span class="nm">${p[1]}</span><span class="s2"><span class="mono">${p[0]}</span> · ${p[2]}</span></td>
<td><span class="z6-ba"><s>${p[3]}</s>${I('arrow', 's16')}<b>${p[4]}</b></span></td><td><span class="nm" style="font-weight:400">${p[5]}</span><span class="s2">${p[6]}</span></td>
<td><span class="nm" style="font-weight:400">${p[7]}</span><span class="s2">${p[7] === 'Tài khoản khác' ? 'Minh Anh, từ 17/12' : 'Hiệu lực ' + (p[8] === '—' ? '—' : p[8].replace('Từ lúc duyệt', 'từ lúc duyệt').replace('Từ Kỳ', 'từ Kỳ'))}</span></td><td>${p[9]}</td><td class="w0">${p[10]}</td></tr>`).join('');
  const z06css = `
#Z06 .z6-ba{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-variant-numeric:tabular-nums}
#Z06 .z6-ba s{color:var(--ink2)}#Z06 .z6-ba svg{color:var(--ink2)}#Z06 .z6-ba b{font-weight:600}
#Z06 .tb td.w0 .s2{text-align:center}
#Z06 .z6-v td{height:52px}
#Z06 .z6-v tr.ch td{background:var(--ptint)}
#Z06 .z6-v .old{color:var(--ink2)}`;
  out.push({
    id: 'Z06', html: screen('Z06', 'Đề xuất thay đổi cấu hình tài chính', '§4.2 L512–515, FR-28, memlog 02/12', 'Gộp mọi đề xuất (ánh xạ trạng thái, quy tắc hoa hồng, Trần hoa hồng, Tỉ giá, ngưỡng tự duyệt, lịch Kỳ chi trả, Hạn mức công nợ…) vào một hàng duyệt. Người duyệt khác người đề xuất; hiệu lực từ lúc duyệt, không áp ngược.',
      frame({
        cap: ['MT·a', 'Phong xem danh sách · đề xuất của chính Phong bị khóa nút Duyệt'], url: 'he-thong/cau-hinh-tai-chinh', role: 'OW', active: 'Z06', crumbs: ['Hệ thống', 'Cấu hình tài chính'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Cấu hình tài chính</h1><p class="sub"><span>${I('lock')}Người duyệt khác người đề xuất</span><span>${I('clock')}Hiệu lực từ lúc duyệt</span></p></div>
    <div class="acts"><a class="btn" href="#">${I('plus')}Đề xuất thay đổi</a></div></div>
  <nav class="utabs"><a href="#">Chờ duyệt <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">14</span></a><a href="#">Từ chối <span class="n">1</span></a><a class="on" href="#">Tất cả <span class="n">17</span></a></nav>
  <div class="fbar"><span class="fsrch">${I('search')}Mã đề xuất, đối tượng</span><span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Người đề xuất</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Thời gian</small>30 ngày${I('chev-d')}</span></div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Cấu hình</th><th>Trước → sau</th><th>Người đề xuất</th><th>Người duyệt · hiệu lực</th><th>Trạng thái</th><th class="w0"></th></tr></thead><tbody>${z6rows}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Lịch Kỳ chi trả chỉ áp từ kỳ chưa chốt · không áp ngược Bút toán đã khả dụng</span></div>
  </section>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Phong duyệt đề xuất của Hà'], url: 'he-thong/cau-hinh-tai-chinh/CH-2612-007', role: 'OW', active: 'Z06', crumbs: ['Hệ thống', 'Cấu hình tài chính', 'CH-2612-007'], id: 'Z06-duyet',
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Ngưỡng tự duyệt Điều chỉnh <span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span class="mono">CH-2612-007</span><span>${I('user')}Hà Nguyễn · Kế toán</span><span>${I('send')}Gửi 15/12 16:40</span></p></div></div>
  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Đề xuất · Hà Nguyễn</b><small>Kế toán · 15/12 16:40</small></div>
    <div class="s now"><span class="ic">2</span><b>Duyệt · Bạn</b><small>Quyền duyệt cấu hình tài chính</small></div>
    <div class="s"><span class="ic">3</span><b>Hiệu lực</b><small>Ngay lúc duyệt · không áp ngược</small></div>
  </div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Giá trị</h2></div>
        <table class="tb z6-v"><thead><tr><th>Trường</th><th class="r">Hiện tại</th><th class="r">Đề xuất</th></tr></thead><tbody>
          <tr class="ch"><td><span class="nm">Mỗi Bút toán</span><span class="s2">Điều chỉnh dương và âm tính riêng</span></td><td class="r old">200.000đ</td><td class="r"><b>300.000đ</b></td></tr>
          <tr><td><span class="nm">Cộng dồn mỗi Thành viên, 30 ngày</span><span class="s2">Không đổi</span></td><td class="r old">500.000đ</td><td class="r">500.000đ</td></tr>
          <tr><td><span class="nm">Áp cho</span></td><td class="r old">Kế toán</td><td class="r">Kế toán</td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Lý do của người đề xuất</h2></div><div class="pn-b">Kỳ tháng 11 có 6 Điều chỉnh từ 200.001đ đến 300.000đ phải chờ người duyệt vượt ngưỡng, trung bình 2 ngày. Đa số là ghi nhận thủ công đơn Lazada có file đối soát.</div></section>
      <section class="pn"><div class="pn-h"><h2>Ảnh hưởng 30 ngày qua</h2><span class="sp"></span><span class="mute">Nếu áp ngưỡng mới</span></div><div class="pn-b">
        <div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><span class="l">Thêm Điều chỉnh tự duyệt</span><div class="v">6</div><div class="d">Trên 41 Điều chỉnh</div></div><div class="kpi"><span class="l">Tổng tiền</span><div class="v">1.540.000đ</div><div class="d">Đều là Điều chỉnh dương</div></div><div class="kpi"><span class="l">Còn vượt ngưỡng</span><div class="v">3</div><div class="d">Vẫn cần người duyệt</div></div></div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}3/3 đạt</span></div><div class="pn-b"><ul class="chk2">
        <li>${I('check')}<span>Bạn không phải người đề xuất</span></li>
        <li>${I('check')}<span>Không đề xuất trùng đang chờ<small>Cùng trường, cùng phạm vi</small></span></li>
        <li>${I('check')}<span>Bút toán đã khả dụng giữ nguyên<small>Chỉ áp cho Điều chỉnh tạo sau lúc duyệt</small></span></li>
      </ul></div></section>
      <section class="pn"><div class="pn-b"><dl class="kv"><dt>Khi duyệt</dt><dd>Báo Hà và người có Quyền duyệt cấu hình tài chính</dd><dt>Nhật ký</dt><dd>Ghi trước/sau, người duyệt, IP</dd></dl></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Người đề xuất không duyệt được đề xuất của mình</span><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#Z06">${I('check')}Duyệt</a></div>`
      }), z06css)
  });

  // =====================================================================
  // Z07 · Nhật ký kiểm toán
  // =====================================================================
  const logs = [
    // [giờ, người, vai trò, thao tác, đối tượng, trước, sau, ip, tài chính?, class]
    ['10:20', 'Sơn Ngô', 'Super Admin', 'Duyệt gán Vai trò', 'minhanh.kt', 'Kế toán', 'Kế toán, Trưởng kế toán · hiệu lực 17/12 10:20', '27.72.105.9', 0],
    ['10:05', 'Phong Trần', 'Owner', 'Sửa Vai trò', 'Trưởng kế toán', '—', '+ Duyệt Lô chi trả, + Duyệt cấu hình tài chính', '113.161.72.40', 0],
    ['09:40', 'Sơn Ngô', 'Super Admin', 'Thay thông tin xác thực', 'TikTok Shop Affiliate API', '•••• 7d21', '•••• 0b94', '27.72.105.9', 0],
    ['09:31', 'Hà Nguyễn', 'Kế toán', 'Xem Tài khoản nhận tiền đầy đủ', 'YC-2612-00418 · Nguyễn Thị Lan', '', 'Techcombank •••• 6789', '14.226.38.112', 1],
    ['09:20', 'Minh Anh', 'Kế toán', 'Xác minh Yêu cầu chi trả', 'YC-2612-00420 · Phạm Thu Hằng', 'Mới', 'Đã xác minh · 86.000đ', '14.226.38.97', 1],
    ['09:12', 'Hà Nguyễn', 'Kế toán', 'Xuất file có dữ liệu cá nhân', 'Bảng kê chi trả & khấu trừ · 11/2026', '', '298 dòng · Số định danh che', '14.226.38.112', 1],
    ['08:55', 'Khoa Lê', 'Admin vận hành', 'Chạy lại đồng bộ đơn', 'TikTok Shop · từ 05:10', '', 'Lỗi 401', '42.114.20.8', 0],
    ['08:40', 'Sơn Ngô', 'Super Admin', 'Đề xuất bật Nguồn dữ liệu', 'Lazada trang công khai', 'Tắt', 'Chờ duyệt bật', '27.72.105.9', 0],
    ['08:20', 'Phong Trần', 'Owner', 'Đề xuất cấu hình tài chính', 'CH-2612-008 · Tỉ giá USD', '25.400đ', '25.380đ', '113.161.72.40', 1],
    ['15/12 23:59', 'Hệ thống', '—', 'Chốt Kỳ chi trả', 'Kỳ tháng 12', '', '312 yêu cầu · 186.420.000đ', '—', 1],
    ['15/12 17:20', 'Phong Trần', 'Owner', 'Tắt Công tắc tính năng', 'Sản phẩm nổi bật', 'Bật', 'Tắt', '113.161.72.40', 0],
    ['15/12 16:40', 'Hà Nguyễn', 'Kế toán', 'Đề xuất cấu hình tài chính', 'CH-2612-007 · Ngưỡng tự duyệt', '200.000đ', '300.000đ', '14.226.38.112', 1],
    ['15/12 16:02', 'Minh Anh', 'Kiểm soát rủi ro', 'Gắn cờ chặn chi', 'Thành viên Đỗ Mai Anh', 'Không cờ', 'Cờ chặn chi · trùng thiết bị', '14.226.38.97', 0],
  ];
  const ba = (b, a) => b ? `<span class="z7-ba"><s>${b}</s>${I('arrow', 's16')}<span>${a}</span></span>` : `<span class="z7-ba"><span>${a}</span></span>`;
  const z7rowsFull = logs.map(l => `<tr><td class="nw">${l[0].includes('/') ? `${l[0].split(' ')[1]}<span class="s2">${l[0].split(' ')[0]}</span>` : `${l[0]}<span class="s2">Hôm nay</span>`}</td>
<td><span class="nm">${l[1]}</span><span class="s2">${l[2]}</span></td><td><span class="nm" style="font-weight:400">${l[3]}</span><span class="s2">${l[4]}</span></td>
<td>${ba(l[5], l[6])}</td><td class="mono nw">${l[7]}</td></tr>`).join('');
  const finLogs = logs.filter(l => l[8]);
  const z7rowsFin = finLogs.map((l, i) => `<tr${i === 1 ? ' class="sel"' : ''}><td class="nw">${l[0].includes('/') ? `${l[0].split(' ')[1]}<span class="s2">${l[0].split(' ')[0]}</span>` : `${l[0]}<span class="s2">Hôm nay</span>`}</td>
<td><span class="nm">${l[1]}</span><span class="s2">${l[2]}</span></td><td><span class="nm" style="font-weight:400">${l[3]}</span><span class="s2">${l[4]}</span></td><td class="mono nw">${l[7]}</td></tr>`).join('');
  const z07css = `
#Z07 .z7-ba{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px}
#Z07 .z7-ba s{color:var(--ink2)}#Z07 .z7-ba svg{color:var(--ink2);flex:none}
#Z07 .tb td{padding-top:8px;padding-bottom:8px}
#Z07 .z7-d .kv{grid-template-columns:108px minmax(0,1fr)}
#Z07 .z7-d .masked{font-size:13px}`;
  out.push({
    id: 'Z07', html: screen('Z07', 'Nhật ký kiểm toán', 'FR-75, NFR-5', 'Chỉ đọc: không vai trò nào sửa, xóa; lưu tối thiểu 5 năm. Giá trị nhạy cảm luôn che trong Nhật ký, kể cả với Owner. Kế toán chỉ thấy phần tài chính.',
      frame({
        cap: ['MT·a', 'Phong xem toàn bộ · hôm nay'], url: 'he-thong/nhat-ky?ngay=2026-12-16', role: 'OW', active: 'Z07', crumbs: ['Hệ thống', 'Nhật ký kiểm toán'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nhật ký kiểm toán <span class="cst">${I('lock')}Chỉ đọc</span></h1><p class="sub"><span>${I('history')}Lưu tối thiểu 5 năm</span><span>${I('eye-off')}Giá trị nhạy cảm luôn che</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="fbar"><span class="fsrch">${I('search')}Đối tượng, mã, IP</span><span class="fsel"><small>Người</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Vai trò</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Thao tác</small>Tất cả${I('chev-d')}</span><span class="fsel on"><small>Thời gian</small>16/12 + 15/12${I('chev-d')}</span><span class="sp"></span><span class="cnt">13 / 1.284 bản ghi</span></div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Thời điểm</th><th>Người · Vai trò</th><th>Thao tác · đối tượng</th><th>Trước → sau</th><th>IP</th></tr></thead><tbody>${z7rowsFull}</tbody></table>
    <div class="pn-f">${I('download', 's16')}<span>Xuất Nhật ký cũng được ghi vào Nhật ký</span></div>
  </section>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Hà (Kế toán) chỉ thấy phần tài chính · mở một bản ghi'], url: 'he-thong/nhat-ky?pham-vi=tai-chinh', role: 'KT', active: 'Z07', crumbs: ['Nhật ký kiểm toán', 'Phần tài chính'], id: 'Z07-kt',
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nhật ký kiểm toán <span class="cst">${I('lock')}Chỉ đọc</span></h1><p class="sub"><span>${I('ledger')}Phần tài chính · theo Quyền của tài khoản</span></p></div></div>
  <div class="fbar"><span class="fsrch">${I('search')}Đối tượng, mã, IP</span><span class="fsel on"><small>Phạm vi</small>Phần tài chính${I('lock')}</span><span class="fsel"><small>Thao tác</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Thời gian</small>16/12 + 15/12${I('chev-d')}</span></div>
  <div class="g-2-1">
    <section class="pn"><table class="tb"><thead><tr><th>Thời điểm</th><th>Người · Vai trò</th><th>Thao tác · đối tượng</th><th>IP</th></tr></thead><tbody>${z7rowsFin}</tbody></table></section>
    <section class="pn z7-d"><div class="pn-h"><h2>Bản ghi NK-2612-104382</h2></div><div class="pn-b">
      <dl class="kv"><dt>Thao tác</dt><dd>Xác minh Yêu cầu chi trả</dd><dt>Người</dt><dd>Minh Anh · <span class="mono">minhanh.kt</span></dd><dt>Vai trò</dt><dd>Kế toán</dd><dt>Thời điểm</dt><dd class="num">16/12/2026 09:20:14</dd><dt>IP</dt><dd><span class="mono">14.226.38.97</span> · Chrome, Windows</dd><dt>Đối tượng</dt><dd><a class="lk mono" href="#P03">YC-2612-00420</a><br>Phạm Thu Hằng</dd>
      <hr><dt>Trạng thái</dt><dd><span class="z7-ba"><s>Mới</s>${I('arrow', 's16')}<span>Đã xác minh</span></span></dd><dt>Thực chuyển</dt><dd class="num">86.000đ</dd><dt>Tài khoản</dt><dd><span class="masked">VPBank •••• 5530</span></dd><dt>Chủ tài khoản</dt><dd><span class="masked">PHAM T•• H•••</span></dd></dl>
    </div><div class="pn-f">${I('lock', 's16')}<span>Không sửa, xóa được</span></div></section>
  </div>
</div>`
      }), z07css)
  });

  // =====================================================================
  // W01 / W03 · Dashboard vận hành (Owner) và bản cho Người xem báo cáo
  // =====================================================================
  // Hoa hồng ghi nhận theo ngày, 17/11 → 16/12 (triệu đồng). 12/12 = đợt 12.12; 16/12 tính tới 09:00.
  const days = [];
  for (let i = 0; i < 30; i++) { const d = new Date(2026, 10, 17 + i); days.push(String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0')); }
  const vals = [11.2, 12.0, 11.6, 12.8, 13.4, 15.9, 16.3, 12.1, 11.8, 12.4, 13.0, 13.6, 16.8, 17.2, 12.9, 13.3, 12.7, 13.8, 14.1, 17.0, 18.2, 13.5, 14.0, 15.2, 22.6, 41.8, 19.4, 14.3, 14.0, 5.1];
  const totM = vals.reduce((a, b) => a + b, 0); // triệu
  const tot = Math.round(totM * 10) * 100000;
  const stCho = Math.round(tot * 0.61 / 100000) * 100000, stDuyet = Math.round(tot * 0.287 / 100000) * 100000, stHuy = tot - stCho - stDuyet;
  const comma = (x) => x.toFixed(1).replace('.', ',');
  const chart = () => {
    const W = 692, H = 196, L = 44, R = 8, T = 18, B = 24, pw = W - L - R, ph = H - T - B, ymax = 45, n = vals.length, step = pw / n, bw = 13;
    const y = (v) => T + ph - v / ymax * ph;
    let g = '';
    for (const v of [0, 10, 20, 30, 40]) g += `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="var(--hair)" stroke-width="1"/><text x="${L - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${v}${v ? ' tr' : ''}</text>`;
    let bars = '';
    vals.forEach((v, i) => {
      const x = L + i * step + (step - bw) / 2, top = y(v), base = y(0), r = 4;
      bars += `<path d="M${x.toFixed(1)} ${base}V${(top + r).toFixed(1)}Q${x.toFixed(1)} ${top.toFixed(1)} ${(x + r).toFixed(1)} ${top.toFixed(1)}H${(x + bw - r).toFixed(1)}Q${(x + bw).toFixed(1)} ${top.toFixed(1)} ${(x + bw).toFixed(1)} ${(top + r).toFixed(1)}V${base}Z" fill="var(--primary)"${i === n - 1 ? ' fill-opacity=".45"' : ''}><title>${days[i]} · ${comma(v)} triệu đồng${i === n - 1 ? ' · tới 09:00' : ''}</title></path>`;
    });
    let xl = '';
    for (const i of [0, 7, 14, 21, 25, 29]) xl += `<text x="${(L + i * step + step / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle"${i === 25 ? ' font-weight="600" fill="var(--ink)"' : ''}>${days[i]}</text>`;
    const pk = 25, px = L + pk * step + step / 2;
    const lbl = `<text x="${(px - 10).toFixed(1)}" y="${(y(vals[pk]) + 4).toFixed(1)}" text-anchor="end" font-weight="600" fill="var(--ink)">12.12 · ${comma(vals[pk])} tr</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Hoa hồng ghi nhận theo ngày, 17/11 đến 16/12, đỉnh 12/12 ${comma(vals[pk])} triệu đồng" font-size="12" fill="var(--ink2)">${g}${bars}${xl}${lbl}</svg>`;
  };
  const stBar = (label, v, max, sub) => `<div class="w-sb"><div class="w-sbh"><span>${label}</span><b class="num">${vnd(v)}</b></div><span class="w-tr"><i style="width:${(v / max * 100).toFixed(1)}%"></i></span>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const dash = (xb) => {
    const acts = xb ? '' : `<div class="acts"><a class="btn sec" href="#">${I('download')}Xuất</a><a class="btn sec" href="#W02">${I('doc')}Báo cáo tài chính</a></div>`;
    const lk = (t, h) => xb ? '' : `<a class="more" href="#${h}">${t}</a>`;
    const debtors = xb
      ? `<section class="pn"><div class="pn-h"><h2>Phải thu Thành viên theo tuổi nợ</h2></div>
        <table class="tb"><tbody><tr><td>0–30 ngày</td><td class="r">24 Thành viên</td><td class="r">1.180.000đ</td></tr><tr><td>31–90 ngày</td><td class="r">12 Thành viên</td><td class="r">1.320.000đ</td></tr><tr><td>Trên 90 ngày</td><td class="r">5 Thành viên</td><td class="r">920.000đ</td></tr><tr class="tot"><td>Tổng</td><td class="r">41</td><td class="r">3.420.000đ</td></tr></tbody></table></section>`
      : `<section class="pn"><div class="pn-h"><h2>Phải thu Thành viên lớn</h2><span class="sp"></span>${lk('Xem 41', 'P11')}</div>
        <table class="tb"><tbody><tr><td><span class="nm">Vũ Đức Toàn</span><span class="s2">Thu hồi sau chi · 62 ngày</span></td><td class="r">−420.000đ</td></tr><tr><td><span class="nm">Hoàng Gia Linh</span><span class="s2">Thu hồi sau chi · 35 ngày</span></td><td class="r">−310.000đ</td></tr><tr><td><span class="nm">Bùi Ngọc Hân</span><span class="s2">Điều chỉnh âm · 12 ngày</span></td><td class="r">−186.000đ</td></tr></tbody></table></section>`;
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Dashboard vận hành${xb ? ` <span class="cst">${I('eye-off')}Đã ẩn dữ liệu cá nhân</span>` : ''}</h1><p class="sub"><span>${I('clock')}Cập nhật 09:00 · mỗi giờ</span><span>${I('cal')}17/11 → 16/12/2026</span></p></div>${acts}</div>
  <div class="fbar"><span class="fsel on"><small>Thời gian</small>30 ngày${I('chev-d')}</span><span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Chương trình</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Kênh truy cập</small>Web + PWA${I('chev-d')}</span></div>
  <div class="kpis w-k" style="grid-template-columns:repeat(6,minmax(0,1fr))">
    <div class="kpi"><span class="l">Lượt chuyển đổi</span><div class="v">48.920</div><div class="d">Lần sinh Link hoàn tiền</div></div>
    <div class="kpi"><span class="l">Đơn ghi nhận</span><div class="v">6.214</div><div class="d">12,7% Lượt chuyển đổi</div></div>
    <div class="kpi hi"><span class="l">Hoa hồng</span><div class="v">${vnd(tot)}</div><div class="d">Chưa trừ đơn đã hủy</div></div>
    <div class="kpi"><span class="l">Đã chi</span><div class="v">171.380.000đ</div><div class="d">Kỳ tháng 11 · chi 20/11</div></div>
    <div class="kpi"><span class="l">Khiếu nại đang mở</span><div class="v">12</div><div class="d">3 sắp quá hạn</div></div>
    <div class="kpi"><span class="l">Tích hợp ổn định</span><div class="v">8/9</div><div class="d"><span class="flg d">${I('x')}TikTok Shop lỗi</span></div></div>
  </div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Hoa hồng ghi nhận theo ngày</h2><span class="sp"></span><span class="mute">Triệu đồng · 16/12 tới 09:00</span></div><div class="pn-b w-ch">${chart()}</div></section>
    <section class="pn"><div class="pn-h"><h2>Hoa hồng theo trạng thái</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
      ${stBar('Chờ duyệt', stCho, tot)}${stBar('Đã duyệt', stDuyet, tot)}${stBar('Đã hủy', stHuy, tot)}
      <dl class="kv" style="border-top:1px solid var(--hair);padding-top:12px"><dt>Chia Thành viên</dt><dd class="num">${vnd(Math.round((stCho + stDuyet) * 0.69 / 10000) * 10000)}</dd><dt>Chủ hệ thống giữ</dt><dd class="num">${vnd(stCho + stDuyet - Math.round((stCho + stDuyet) * 0.69 / 10000) * 10000)}</dd></dl>
    </div></section>
  </div>
  <div class="w-3">
    <section class="pn"><div class="pn-h"><h2>Số dư & công nợ</h2><span class="sp"></span><span class="mute">Lúc 09:00</span></div><div class="pn-b">
      <dl class="kv"><dt>Phải trả Thành viên</dt><dd class="num"><b>248.310.000đ</b><br><span class="mute">Gồm số đang khóa chi</span></dd><dt>Phải thu Thành viên</dt><dd class="num"><b>3.420.000đ</b><br><span class="mute">41 Số dư âm</span></dd><dt>Phải thu kênh</dt><dd class="num"><b>318.900.000đ</b><br><span class="mute">Đã duyệt, chưa nhận tiền</span></dd></dl>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Phải thu kênh theo Chương trình</h2></div>
      <table class="tb"><tbody><tr><td>${chip('shopee')}</td><td class="r">182.400.000đ</td></tr><tr><td>${chip('lazada')}</td><td class="r">74.300.000đ</td></tr><tr><td>${chip('tiktok')}</td><td class="r">46.100.000đ</td></tr><tr><td>Involve Asia</td><td class="r">16.100.000đ</td></tr></tbody></table></section>
    <div class="col">
      ${debtors}
    </div>
  </div>
  <section class="pn"><div class="pn-h"><h2>${I('case')}Mạng trực tiếp</h2><span class="sp"></span><span class="mute">3 Nhà bán trực tiếp · 30 ngày</span></div>
    <div class="w-mt">
      <div class="w-mk">
        <div><span>Lượt click</span><b>18.430</b></div><div><span>Đơn ghi nhận</span><b>612</b></div><div><span>Tổng Nhà bán trả</span><b>36.720.000đ</b></div><div><span>Phí</span><b>6.120.000đ</b></div>
        <div><span>Số dư trả trước</span><b>42.500.000đ</b></div><div><span>Phải thu Nhà bán trực tiếp</span><b>3.200.000đ</b></div><div><span>Chiến dịch tự dừng</span><b>1</b></div>
      </div>
      <div class="w-mh"><h3>Hoa hồng sale theo trạng thái</h3>
        <dl class="kv"><dt>Chờ duyệt</dt><dd class="num">8.940.000đ</dd><dt>Chờ nhãn hàng thanh toán</dt><dd class="num">4.150.000đ</dd><dt>Khả dụng</dt><dd class="num">16.880.000đ</dd><dt>Đã hủy</dt><dd class="num">1.230.000đ</dd></dl></div>
    </div>
    <table class="tb"><thead><tr><th>Nhà bán trực tiếp</th><th>Bộ kết nối</th><th>Kiểm tra tích hợp</th><th class="r">Đơn có click_id hợp lệ</th><th class="r">Đơn</th></tr></thead><tbody>
      <tr><td><span class="chip mk-direct">Trà Mộc An</span></td><td>Ứng dụng Haravan</td><td><span class="cst ok">${I('check')}Đạt 8/8 · 10/12</span></td><td class="r">98,2%</td><td class="r">418</td></tr>
      <tr><td><span class="chip mk-direct">Đặt Phòng Xanh</span></td><td>Ứng dụng Haravan</td><td><span class="cst ok">${I('check')}Đạt 8/8 · 02/12</span></td><td class="r">96,5%</td><td class="r">121</td></tr>
      <tr><td><span class="chip mk-direct">Học Anh Ngữ Online</span></td><td>Ứng dụng Haravan</td><td><span class="cst bad">${I('x')}7/8 · hạn sửa 24/12</span></td><td class="r"><b style="color:var(--df)">71,4%</b></td><td class="r">73</td></tr>
    </tbody></table>
  </section>
  ${xb ? `<p class="mute" style="display:flex;gap:6px;align-items:center">${I('eye-off', 's16')}Tài khoản Người xem báo cáo: chỉ số tổng hợp, không có tên Thành viên, Sale, tài khoản ngân hàng, Số định danh. Không có nút thao tác.</p>` : ''}
</div>`;
  };
  const dashCss = (id) => `
#${id} .w-ch{padding:12px 20px 8px;overflow:hidden}
#${id} .w-ch svg{display:block;max-width:100%;height:auto}
#${id} .w-sb small{display:block;font-size:13px;color:var(--ink2);margin-top:4px}
#${id} .w-sbh{display:flex;justify-content:space-between;gap:8px;margin-bottom:6px}
#${id} .w-sbh b{font-weight:600}
#${id} .w-tr{display:block;height:8px;border-radius:4px;background:var(--field)}
#${id} .w-tr i{display:block;height:100%;border-radius:4px;background:var(--primary)}
#${id} .w-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
#${id} .w-3 .kv{grid-template-columns:136px minmax(0,1fr);gap:8px 16px}#${id} .w-3 .tb td{height:40px}
#${id} .w-k .kpi{padding:14px 16px}#${id} .w-k .kpi .v{font-size:20px}#${id} .w-k .kpi .d{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${id} .w-mt{display:grid;grid-template-columns:minmax(0,1fr) 340px;border-bottom:1px solid var(--hair)}
#${id} .w-mk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 20px;padding:14px 20px;border-right:1px solid var(--hair)}
#${id} .w-mk span{display:block;font-size:13px;color:var(--ink2)}
#${id} .w-mk b{display:block;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums}
#${id} .w-mh{padding:16px 20px}
#${id} .w-mh h3{font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:8px}
#${id} .w-mh .kv{grid-template-columns:180px minmax(0,1fr);gap:6px 12px}
#${id} .w-mh .kv dd{text-align:right}`;
  out.push({
    id: 'W01', html: screen('W01', 'Dashboard vận hành', 'FR-73', 'Chỉ số FR-73 trong một trang, lọc theo Nhà bán, Chương trình, Ngành hàng, kênh truy cập, thời gian. Một biểu đồ chính (Hoa hồng theo ngày); còn lại là số. Tự cập nhật mỗi giờ.',
      frame({ cap: ['MT·a', 'Phong · 30 ngày tới 16/12 09:00'], url: 'bao-cao/dashboard', role: 'OW', active: 'W01', crumbs: ['Báo cáo', 'Dashboard'], body: dash(false) }), dashCss('W01'))
  });

  // =====================================================================
  // W02 · Báo cáo tài chính & thuế (Kế toán Hà)
  // =====================================================================
  const pii = `<span class="flg w">${I('eye')}Có · ghi Nhật ký</span>`;
  const no = '<span class="mute">—</span>';
  const reps = [
    ['g', 'Chi trả & Thành viên'],
    ['Chi trả', 'Theo Thành viên, Kỳ chi trả, năm · tên chủ tài khoản, số tiền, ngày chi', 'Kỳ · năm', pii, '15/12 · Hà Nguyễn'],
    ['Luân chuyển Phải trả Thành viên', 'Đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ', 'Kỳ', no, '01/12 · Hà Nguyễn'],
    ['Tuổi nợ Số dư khả dụng âm', '41 Thành viên · 3.420.000đ', 'Ngày bất kỳ', pii, '—'],
    ['Điều chỉnh và Xóa nợ', 'Bút toán, người đề xuất, người duyệt', 'Tháng', pii, '01/12 · Hà Nguyễn'],
    ['g', 'Kênh & hoa hồng'],
    ['Hoa hồng theo Chương trình', 'Kèm chênh lệch ước tính và thực tế', 'Tháng', no, '01/12 · Hà Nguyễn'],
    ['Phải thu kênh theo Kỳ đối soát', '', 'Kỳ đối soát', no, '10/12 · Hà Nguyễn'],
    ['Giá trị Đơn chưa quy được', '', 'Tháng', no, '—'],
    ['Tổn thất', 'Chênh lệch Kỳ đối soát, Xóa nợ, Sự cố chi trả, nợ Nhà bán trực tiếp', 'Tháng · năm', no, '01/12 · Hà Nguyễn'],
    ['g', 'Mạng trực tiếp'],
    ['Mạng trực tiếp theo Nhà bán trực tiếp', 'Hoa hồng gốc, Phí theo loại, Tổng Nhà bán trả, Hoa hồng sale, phần giữ lại', 'Tháng', no, '01/12 · Duyên Lê'],
    ['Số dư trả trước & Phải thu Nhà bán trực tiếp', 'Theo tuổi nợ, gồm phần thiếu của Tài khoản trả trước', 'Ngày bất kỳ', no, '—'],
    ['Chứng từ & hóa đơn đã xuất cho Nhà bán trực tiếp', '', 'Tháng', no, '01/12 · Duyên Lê'],
    ['Doanh thu nền tảng & Hoa hồng sale', 'Khớp hóa đơn GTGT', 'Tháng', no, '01/12 · Duyên Lê'],
    ['Luân chuyển Phải trả Sale, Phải thu Nhà bán trực tiếp', '', 'Kỳ', no, '—'],
    ['g', 'Thuế'],
    ['Thuế đã khấu trừ', 'Theo kỳ nộp · kèm chứng từ khấu trừ từng người nhận', 'Kỳ nộp', pii, '—'],
    ['Đã chi chưa khấu trừ', 'Theo Loại người nhận và năm · kèm số thuế ước tính', 'Năm', no, '01/12 · Hà Nguyễn'],
  ];
  const repRows = reps.map(r => r[0] === 'g' ? grpRow('w2-g', 5, r[1]) : `<tr><td><span class="nm">${r[0]}</span>${r[1] ? `<span class="s2">${r[1]}</span>` : ''}</td><td class="nw">${r[2]}</td><td>${r[3]}</td><td class="nw">${r[4] === '—' ? no : r[4]}</td><td class="w0"><a class="btn sm sec" href="#">${I('download')}Xuất</a></td></tr>`).join('');
  const bk = [
    ['Nguyễn Thị Lan', 'Sổ hoàn tiền', 'Thành viên', '', '••• Hai Bà Trưng, Hà Nội', '180.000đ', '0đ', 'FT26324118802'],
    ['Trần Minh Quang', 'Sổ hoàn tiền', 'Thành viên', '', '••• Thủ Đức, TP.HCM', '860.000đ', '0đ', 'FT26324118811'],
    ['Lê Hoàng Phúc', 'Sổ hoa hồng sale', 'Sale cá nhân', '••••••••1234', '••• Cầu Giấy, Hà Nội', '9.800.000đ', '0đ', 'FT26324118840'],
    ['Công ty TNHH Lá Xanh Media', 'Sổ hoa hồng sale', 'Sale doanh nghiệp', '••••••5678', '••• Quận 3, TP.HCM', '2.900.000đ', '0đ', 'FT26324118843'],
    ['Hộ kinh doanh Gốm Minh Châu', 'Sổ hoa hồng sale', 'Sale hộ kinh doanh', '••••••9012', '••• Gia Lâm, Hà Nội', '1.960.000đ', '0đ', 'FT26324118845'],
    ['Trần Thảo Vy', 'Sổ hoa hồng sale', 'Sale cá nhân', '••••••••0457', '••• Ninh Kiều, Cần Thơ', '210.000đ', '0đ', 'FT26324118851'],
    ['Phạm Thu Hằng', 'Sổ hoàn tiền', 'Thành viên', '', '••• Đống Đa, Hà Nội', '72.000đ', '0đ', 'FT26324118866'],
    ['Vũ Đức Toàn', 'Sổ hoàn tiền', 'Thành viên', '', '••• Hải Châu, Đà Nẵng', '58.000đ', '0đ', 'FT26324118870'],
  ];
  const bkRows = bk.map(b => `<tr><td><span class="nm">${b[0]}</span><span class="s2">${b[1]}</span></td><td class="nw">${b[2]}</td><td>${b[3] ? `<span class="masked nw">${b[3]}</span>` : no}</td><td class="nw">${b[4]}</td><td class="r">${b[5]}</td><td class="r">${b[6]}</td><td class="nw">20/11</td><td class="mono nw">${b[7]}</td></tr>`).join('');
  const w02css = `
${grpCss('W02', 'w2-g')}
#W02 .tb td{height:44px;padding-top:4px;padding-bottom:4px}
#W02 .w2-pop{top:318px;right:32px;width:400px;padding:16px;display:flex;flex-direction:column;gap:14px}
#W02 .w2-pop h3{font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px}
#W02 .w2-pop .w2-b{display:flex;gap:8px;justify-content:flex-end}
#W02 .w2-rd{display:flex;flex-direction:column;gap:8px}
#W02 .w2-rd label{display:flex;gap:10px;align-items:flex-start;font-weight:400;color:var(--ink);font-size:14px}
#W02 .w2-rd label small{display:block;font-size:13px;color:var(--ink2)}
#W02 .w2-o{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--ink2);flex:none;margin-top:1px}
#W02 .w2-o.on{box-shadow:inset 0 0 0 5px var(--primary)}
#W02 .w2-kp .kpi{padding:12px 16px}#W02 .w2-kp .kpi .v{font-size:20px}`;
  const w2head = (tab) => `<div class="pg-h"><div class="t"><h1>Báo cáo tài chính & thuế</h1><p class="sub"><span>${I('history')}Mỗi lần xuất file có dữ liệu cá nhân ghi Nhật ký</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('cal')}Lịch xuất định kỳ</a></div></div>
  <nav class="utabs"><a${tab === 0 ? ' class="on"' : ''} href="#W02">Báo cáo <span class="n">15</span></a><a${tab === 1 ? ' class="on"' : ''} href="#W02-bang-ke">Bảng kê chi trả & khấu trừ</a><a href="#">Lịch sử xuất <span class="n">46</span></a></nav>`;
  out.push({
    id: 'W02', html: screen('W02', 'Báo cáo tài chính & thuế', 'FR-74, FR-75, FR-89, FR-96, NFR-14', 'Kế toán xuất báo cáo theo kỳ. Bảng kê chi trả & khấu trừ lập cả khi Chính sách thuế đang ở mặc định không khấu trừ. File có dữ liệu cá nhân: ghi Nhật ký, xuất hàng loạt bất thường báo Owner.',
      frame({
        cap: ['MT·a', 'Hà · danh mục báo cáo'], url: 'bao-cao/tai-chinh', role: 'KT', active: 'W02', crumbs: ['Báo cáo', 'Tài chính & thuế'],
        body: `<div class="cbd">
  ${w2head(0)}
  <div class="fbar"><span class="fsel on"><small>Kỳ</small>Tháng 11/2026${I('chev-d')}</span><span class="fsel"><small>Năm</small>2026${I('chev-d')}</span><span class="fsel"><small>Định dạng</small>XLSX${I('chev-d')}</span><span class="sp"></span><span class="cnt">${I('eye', 's16')} = file có dữ liệu cá nhân</span></div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Báo cáo</th><th>Theo</th><th>Dữ liệu cá nhân</th><th>Xuất lần cuối</th><th class="w0"></th></tr></thead><tbody>${repRows}</tbody></table>
  </section>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Bảng kê tháng 11 · mở hộp Xuất'], url: 'bao-cao/tai-chinh/bang-ke?thang=2026-11', role: 'KT', active: 'W02', crumbs: ['Báo cáo', 'Tài chính & thuế', 'Bảng kê'], id: 'W02-bang-ke',
        body: `<div class="cbd">
  ${w2head(1)}
  <div class="fbar"><span class="seg2"><span class="on">Tháng</span><span>Năm</span></span><span class="fsel on"><small>Tháng</small>11/2026${I('chev-d')}</span><span class="fsel"><small>Loại người nhận</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Sổ</small>Tất cả${I('chev-d')}</span><span class="sp"></span><a class="btn" href="#">${I('download')}Xuất</a></div>
  <div class="cn">${I('info')}<div class="t">Chính sách thuế TH-01 đang ở mặc định <b>không khấu trừ</b>: bảng kê vẫn lập đủ, cột Đã khấu trừ ghi 0đ.</div></div>
  <div class="kpis w2-kp" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Thành viên</span><div class="v">128.640.000đ</div><div class="d">274 người nhận</div></div>
    <div class="kpi"><span class="l">Sale cá nhân</span><div class="v">37.880.000đ</div><div class="d">21 người nhận</div></div>
    <div class="kpi"><span class="l">Sale hộ kinh doanh</span><div class="v">1.960.000đ</div><div class="d">1 người nhận</div></div>
    <div class="kpi"><span class="l">Sale doanh nghiệp</span><div class="v">2.900.000đ</div><div class="d">2 người nhận</div></div>
  </div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Người nhận</th><th>Loại người nhận</th><th>Số định danh</th><th>Địa chỉ</th><th class="r">Đã chi</th><th class="r">Đã khấu trừ</th><th>Ngày chi</th><th>Mã giao dịch</th></tr></thead><tbody>${bkRows}
      <tr class="tot"><td colspan="4">298 người nhận</td><td class="r">171.380.000đ</td><td class="r">0đ</td><td colspan="2"></td></tr></tbody></table>
    <div class="pn-f">${I('eye-off', 's16')}<span>Số định danh, địa chỉ che trên màn</span><span class="sp" style="flex:1"></span><span class="num">1–8 / 298</span></div>
  </section>
</div>
<div class="cpop w2-pop"><h3>${I('download')}Xuất bảng kê tháng 11</h3>
  <div class="cfld"><label>Định dạng</label><span class="seg2"><span class="on">XLSX</span><span>CSV</span></span></div>
  <div class="cfld"><label>Số định danh, địa chỉ</label><div class="w2-rd"><label><span class="w2-o"></span><span>Che như trên màn</span></label><label><span class="w2-o on"></span><span>Đầy đủ<small>Dùng lập hồ sơ thuế · cần Quyền xem Số định danh</small></span></label></div></div>
  <div class="cfld"><label>Mục đích · bắt buộc</label><span class="cin focus">${I('edit')}<span class="tx">Hồ sơ khai thuế quý 4/2026</span></span></div>
  <p class="mute" style="display:flex;gap:6px;align-items:flex-start">${I('history', 's16')}<span>Ghi Nhật ký: người, thời điểm, số dòng, IP. Xuất hàng loạt bất thường báo Owner.</span></p>
  <div class="w2-b"><a class="btn sec" href="#W02-bang-ke">Hủy</a><a class="btn" href="#W02-bang-ke">${I('download')}Xuất 298 dòng</a></div></div>`
      }), w02css)
  });

  out.push({
    id: 'W03', html: screen('W03', 'Dashboard cho Người xem báo cáo', 'FR-73, §4.2 XB', 'Cùng chỉ số với W01. Ẩn mọi dữ liệu cá nhân: danh sách Phải thu Thành viên thay bằng tuổi nợ tổng hợp. Không có nút thao tác hay link sang màn nghiệp vụ; vẫn lọc được.',
      frame({ cap: ['MT·a', 'Tài khoản Cố vấn · chỉ một mục menu'], url: 'bao-cao/dashboard', role: 'XB', active: 'W03', crumbs: ['Dashboard'], body: dash(true) }), dashCss('W03'))
  });

  return out;
};
