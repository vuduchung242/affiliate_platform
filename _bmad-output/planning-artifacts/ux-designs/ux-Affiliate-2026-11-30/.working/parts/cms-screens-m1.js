// Màn CMS nhóm Mạng trực tiếp (đợt 3): M01–M05.
// Dữ liệu mẫu theo PRD FR-97, FR-98, FR-99, FR-100, FR-104, FR-107, UJ-9/10/11 và extract-cms.md (S-I1…S-I4, S-I10).
// Khớp với cms-screens-u.js: Trà Mộc An (chị Mai, Plugin Haravan 1.4.2), Chiến dịch Quà Tết 2027 (CD-TMA-03),
// Sale Trần Thảo Vy (Tên hiển thị "Vy", Facebook Vy Trà Xanh, Mã sale VY50), đơn TMA10517 / TMA10482, GDBT-2612-004, KN-2612-0093.
module.exports = ({ I, frame, screen }) => {
  const out = [];

  // ---------- Trợ giúp dùng chung ----------
  const nb = (n) => `<span class="chip mk-direct">${n}</span>`;
  const TMA = nb('Trà Mộc An');
  const DPX = nb('Đặt Phòng Xanh');
  const HAN = nb('Học Anh Ngữ Online');
  const LN = nb('Nến Thơm Lửa Nhỏ');
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s ${s[0]}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const kv = (rows, cls = '') => `<dl class="kv${cls ? ' ' + cls : ''}">${rows.map(r => r === 'hr' ? '<hr>' : `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const ST = {
    wait: (t) => `<span class="cst wait">${I('clock')}${t}</span>`,
    ok: (t) => `<span class="cst ok">${I('check')}${t}</span>`,
    bad: (t) => `<span class="cst bad">${I('x')}${t}</span>`,
    info: (t, ic = 'hourglass') => `<span class="cst info">${I(ic)}${t}</span>`,
    gray: (t, ic = 'pause') => `<span class="cst">${I(ic)}${t}</span>`,
    pri: (t, ic = 'edit') => `<span class="cst pri">${I(ic)}${t}</span>`,
  };
  const flg = (t, ic = 'info', c = '') => `<span class="flg${c ? ' ' + c : ''}">${I(ic)}${t}</span>`;
  const css = (id, extra = '') => `
#${id} .tb td.wrap{white-space:normal}
#${id} .col .kv,#${id} .dlg .kv{grid-template-columns:136px minmax(0,1fr)}
#${id} .ta{height:auto;min-height:76px;align-items:flex-start;padding:8px 10px;line-height:1.45}
#${id} .ta .tx{white-space:normal}
#${id} .dlg .cn{margin:14px 0}
#${id} .dlg .chk2{margin:4px 0 0}
#${id} .chk2 li span{min-width:0}
#${id} .chk2 li.i > svg{color:var(--inf)}
#${id} .mx-big{font-size:28px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}
#${id} .mx-cb{display:flex;flex-direction:column;gap:10px}
#${id} .mx-cb label{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.4}
#${id} .mx-cb label small{display:block;color:var(--ink2);font-size:13px}
#${id} .mx-cb .cbx{flex:none;margin-top:1px}
#${id} .mx-stack{display:flex;flex-direction:column;gap:14px}
${extra}`;

  // =====================================================================
  // M01 · Nhà bán trực tiếp — danh sách & sàng lọc (S-I1)
  // =====================================================================
  const m01rows = [
    // [lớp, Nhà bán, pháp nhân, website · nền tảng, Lĩnh vực · Ngành hàng, hình thức thu tiền, sàng lọc, phụ sàng lọc, cờ, trạng thái, link]
    ['', 'Gốm Sứ Hương', 'Hộ kinh doanh Gốm Sứ Hương', 'gomsuhuong.vn · WooCommerce', 'Gia dụng › Gốm sứ', 'Tài khoản trả trước', 'Chưa sàng lọc', 'Gửi 15/12 10:40', flg('Tên miền đã xác minh', 'check'), ST.wait('Chờ sàng lọc'), '#M01-sang-loc'],
    ['', 'Mỹ Phẩm Thảo Mộc Sen', 'Công ty CP Thảo Mộc Sen', 'thaomocsen.vn · Postback S2S', 'Làm đẹp › Mỹ phẩm', 'Hợp đồng đối soát', 'Chưa sàng lọc', 'Gửi 14/12 16:05', flg('Thiếu phiếu công bố mỹ phẩm', 'doc', 'w') + flg('Tên miền chưa xác minh', 'globe', 'w'), ST.wait('Chờ sàng lọc'), '#'],
    ['', 'Mộc An Tea House', 'Hộ kinh doanh Mộc An Tea House', 'mocantea.vn · Haravan', 'Thực phẩm › Trà', 'Tài khoản trả trước', 'Hệ thống chặn', '16/12 08:12 · chuyển bạn', flg('Trùng MST với Trà Mộc An', 'copy', 'd'), ST.bad('Bị chặn · trùng'), '#'],
    ['', 'Nến Thơm Lửa Nhỏ', 'Công ty TNHH Lửa Nhỏ', 'luanho.vn · WooCommerce', 'Nhà cửa › Nến thơm', 'Tài khoản trả trước', 'Đạt · Tú Hoàng', '14/12/2026', flg('Kiểm tra tích hợp đạt 8/8', 'check'), ST.info('Chờ duyệt mở'), '#M01-duyet-mo'],
    ['', 'Trà Mộc An', 'Công ty TNHH Trà Mộc An', 'tramocan.vn · Haravan', 'Thực phẩm › Trà', 'Tài khoản trả trước', 'Đạt · Tú Hoàng', '06/11/2026', `<span class="mute">Sàng lọc lại 06/11/2027</span>`, ST.ok('Đang mở'), '#M02'],
    ['', 'Đặt Phòng Xanh', 'Công ty CP Đặt Phòng Xanh', 'datphongxanh.vn · WooCommerce', 'Du lịch › Khách sạn', 'Tài khoản trả trước', 'Đạt · Tú Hoàng', '22/09/2026', flg('Sàng lọc lại · có Yêu cầu gỡ', 'retry', 'w'), ST.ok('Đang mở'), '#'],
    ['', 'Học Anh Ngữ Online', 'Công ty TNHH Anh Ngữ Online', 'hocanhngu.online · Mã nhúng', 'Giáo dục › Ngoại ngữ', 'Tài khoản trả trước', 'Đạt · Tú Hoàng', '10/01/2026', flg('Hạn sàng lọc lại 10/01/2027', 'clock', 'w'), ST.ok('Đang mở'), '#'],
    ['', 'Dinh Dưỡng Khỏe+', 'Công ty TNHH Dinh Dưỡng Khỏe+', 'khoeplus.vn · Postback S2S', 'Thực phẩm chức năng', 'Tài khoản trả trước', 'Không đạt · Tú Hoàng', '10/12/2026 · đã báo lý do', flg('Thiếu giấy xác nhận công bố', 'doc', 'd'), ST.bad('Không đạt'), '#'],
  ];
  const m01tr = m01rows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk" href="${r[10]}"><span class="nm">${r[1]}</span></a><span class="s2">${r[2]}</span></td>
<td><span class="nw">${r[3].split(' · ')[0]}</span><span class="s2">${r[3].split(' · ')[1]}</span></td><td><span class="nw">${r[4]}</span><span class="s2 nw">${r[5]}</span></td>
<td><span class="nw">${r[6]}</span><span class="s2">${r[7]}</span></td><td><div class="flgs">${r[8]}</div></td><td class="w0">${r[9]}</td></tr>`).join('');
  const m01a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nhà bán trực tiếp</h1>
    <p class="sub"><span>${I('shield')}Sàng lọc theo Điều 25.1.b Luật 122/2025</span><span>${I('retry')}Sàng lọc lại mỗi 12 tháng</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi hi"><span class="l">${I('inbox', 's16')}Chờ bạn sàng lọc</span><div class="v">2</div><div class="d">Gửi sớm 14/12</div></div>
    <div class="kpi"><span class="l">${I('copy', 's16')}Bị chặn do trùng</span><div class="v">1</div><div class="d">Trùng MST hoặc tên miền</div></div>
    <div class="kpi"><span class="l">${I('hourglass', 's16')}Chờ duyệt mở</span><div class="v">1</div><div class="d">Nến Thơm Lửa Nhỏ · từ 14/12</div></div>
    <div class="kpi"><span class="l">${I('retry', 's16')}Cần sàng lọc lại</span><div class="v">2</div><div class="d">Hạn 12 tháng · Yêu cầu gỡ</div></div>
  </div>
  <div class="cn d">${I('copy')}<div class="t"><b>Mộc An Tea House bị chặn:</b> trùng mã số thuế với Trà Mộc An · hệ thống chuyển bạn 16/12 08:12</div><a class="btn sm sec" href="#">Xem hồ sơ</a></div>
  <div class="cn w">${I('retry')}<div class="t"><b>2 Nhà bán cần sàng lọc lại:</b> Đặt Phòng Xanh (Yêu cầu gỡ 15/12) · Học Anh Ngữ Online (hạn 10/01/2027)</div><a class="btn sm sec" href="#">Sàng lọc lại</a></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">8</span></a><a href="#">Chờ sàng lọc <span class="n">2</span></a><a href="#">Bị chặn <span class="n">1</span></a><a href="#M01-duyet-mo">Chờ duyệt mở <span class="n">1</span></a><a href="#">Đang mở <span class="n">3</span></a><a href="#">Không đạt <span class="n">1</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Tên, mã số thuế, tên miền</span>
    <span class="fsel"><small>Nền tảng web</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Lĩnh vực</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Hình thức thu tiền</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">8 hồ sơ</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Nhà bán · pháp nhân</th><th>Website · cách ghi nhận</th><th>Lĩnh vực · thu tiền</th><th>Sàng lọc</th><th>Cờ & hạn</th><th>Trạng thái</th></tr></thead>
      <tbody>${m01tr}</tbody>
    </table>
    <div class="pn-f">${I('info', 's16')}<span>Mỗi lần sàng lọc lưu người sàng lọc, căn cứ, kết quả, ngày · Không đạt thì Nhà bán nhận lý do</span></div>
  </section>
</div>`;

  // MT·b — Tú sàng lọc Gốm Sứ Hương
  const cbRow = (on, t, s) => `<label><span class="cbx${on ? ' on' : ''}">${on ? I('tick') : ''}</span><span>${t}${s ? `<small>${s}</small>` : ''}</span></label>`;
  const m01b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Gốm Sứ Hương ${ST.wait('Chờ sàng lọc')}</h1>
    <p class="sub"><span>${I('store')}Hộ kinh doanh Gốm Sứ Hương</span><span>${I('globe')}gomsuhuong.vn · WooCommerce</span><span>${I('send')}Gửi 15/12 10:40</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('msg')}Hỏi Chủ Nhà bán</a></div></div>
  ${flow([['done', 'Đăng ký · Chủ Nhà bán', 'Cổng Nhà bán · 15/12'], ['now', 'Sàng lọc · Bạn', 'Quản lý Nhà bán trực tiếp'], ['', 'Kiểm tra tích hợp', 'Chủ Nhà bán · Cổng Nhà bán'], ['', 'Duyệt mở', 'Người có Quyền duyệt'], ['', 'Đang mở', 'Hệ thống · khi đủ 4 điều kiện']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hồ sơ khai</h2></div><div class="pn-b">
        ${kv([['Tên pháp nhân', 'Hộ kinh doanh Gốm Sứ Hương'], ['Mã số thuế', '<span class="masked">••••••4417</span>'], ['Giấy đăng ký', `<a class="lk" href="#">${I('doc', 's16')} GCN đăng ký hộ kinh doanh · PDF 2 trang</a>`], ['Website', 'gomsuhuong.vn · website riêng, không phải gian hàng trên Sàn TMĐT'], ['Nền tảng web', 'WooCommerce · Plugin WooCommerce 1.3.0'], ['Ngành hàng', 'Gia dụng › Gốm sứ, đồ bếp'], ['Giấy chứng nhận', '<span class="mute">Không cần · Ngành hàng không thuộc nhóm đặc biệt</span>'], ['Tài khoản nhận hoàn', '<span class="masked">BIDV •••• 7731</span> · HKD GOM SU HUONG'], ['Hình thức thu tiền', 'Tài khoản trả trước']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('globe')}Xác minh tên miền</h2><span class="sp"></span>${ST.ok('Đạt')}</div><div class="pn-b">
        ${kv([['Cách', 'Bản ghi DNS TXT'], ['Giá trị', '<span class="mono">mlv-verify=7c2e91d4</span>'], ['Kiểm', '15/12 10:52 · hệ thống']])}
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm tự động</h2><span class="sp"></span>${ST.ok('6/6')}</div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không trùng mã số thuế<small>So với 7 Nhà bán đã có</small></span></li>
          <li>${I('check')}<span>Không trùng tên miền</span></li>
          <li>${I('check')}<span>Ngành hàng không bị chặn<small>Danh mục cấm, Hồ sơ pháp lý Ngành hàng</small></span></li>
          <li>${I('check')}<span>Không có trong danh sách vi phạm công khai<small>Hệ thống quản lý TMĐT · tra 15/12</small></span></li>
          <li>${I('check')}<span>Không có Yêu cầu gỡ liên quan</span></li>
          <li>${I('check')}<span>Bạn không khai liên quan Nhà bán này</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Căn cứ của bạn</h2></div><div class="pn-b mx-stack">
        <div class="mx-cb">
          ${cbRow(1, 'Không kinh doanh hàng cấm')}
          ${cbRow(1, 'Không phải hàng đa cấp')}
          ${cbRow(1, 'Không có yêu cầu của cơ quan có thẩm quyền')}
          ${cbRow(0, 'Đã đối chiếu giấy đăng ký với tên, MST', 'Bắt buộc trước khi chọn Đạt')}
        </div>
        <div class="cfld"><label>Ghi chú căn cứ</label><span class="cin ta"><span class="ph2">Lưu cùng kết quả sàng lọc…</span></span></div>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Lưu bạn, căn cứ, kết quả, ngày · Đạt thì tạo Nhà bán và Chương trình Mạng trực tiếp</span>
  <a class="btn danger" href="#">${I('x')}Không đạt…</a><a class="btn lock" aria-disabled="true">${I('check')}Đạt, đề xuất mở</a></div>`;

  // MT·c — Phong duyệt mở Nến Thơm Lửa Nhỏ
  const m01c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nến Thơm Lửa Nhỏ ${ST.info('Chờ duyệt mở')}</h1>
    <p class="sub"><span>${I('store')}Công ty TNHH Lửa Nhỏ</span><span>${I('globe')}luanho.vn · WooCommerce</span><span>${I('user')}Đề xuất: Tú Hoàng · 14/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#M04">${I('check')}Kết quả tích hợp</a></div></div>
  ${flow([['done', 'Đăng ký · Chủ Nhà bán', 'Cổng Nhà bán · 10/12'], ['done', 'Sàng lọc · Tú', 'Đạt · 14/12 11:20'], ['done', 'Kiểm tra tích hợp', 'Đạt 8/8 · 14/12 15:20'], ['now', 'Duyệt mở · Bạn', 'Người có Quyền duyệt'], ['', 'Đang mở', 'Hệ thống · ngay khi duyệt']])}
  <div class="g-2">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Điều kiện Đang mở</h2><span class="sp"></span><span class="mute">3/4</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Đạt sàng lọc<small>Tú Hoàng · 14/12 · Điều 25.1.b, danh sách chặn, Hồ sơ pháp lý Ngành hàng</small></span></li>
          <li>${I('check')}<span>Hình thức thu tiền hiệu lực<small>Tài khoản trả trước đã chọn · công tắc Tài khoản trả trước đang bật</small></span></li>
          <li>${I('check')}<span>Kiểm tra tích hợp đạt mọi bước áp dụng<small>Plugin WooCommerce 1.3.0 · 8/8 · 14/12 15:20</small></span></li>
          <li class="w">${I('clock')}<span>Duyệt mở<small>Đang chờ bạn</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Khi duyệt</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="i">${I('store')}<span>Chương trình Mạng trực tiếp sang Đang mở</span></li>
          <li class="i">${I('coin')}<span>Chủ Nhà bán nạp tiền được vào Tài khoản trả trước<small>Chiến dịch chỉ chạy khi Số dư trả trước đủ tạm giữ cho đơn</small></span></li>
          <li class="i">${I('cal')}<span>Hẹn sàng lọc lại 14/12/2027</span></li>
          <li class="i">${I('bell')}<span>Chủ Nhà bán nhận email và thông báo trên Cổng Nhà bán</span></li>
        </ul>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hồ sơ</h2><span class="sp"></span>${LN}</div><div class="pn-b">
        ${kv([['Mã số thuế', '<span class="masked">••••••5120</span>'], ['Ngành hàng', 'Nhà cửa › Nến thơm, tinh dầu'], ['Giấy chứng nhận', '<span class="mute">Không cần</span>'], ['Tên miền', `luanho.vn <span style="color:var(--of)">${I('check', 's16')}</span> DNS TXT`], ['Tài khoản nhận hoàn', '<span class="masked">Techcombank •••• 0815</span> · CONG TY TNHH LUA NHO'], ['Chiến dịch Nháp', 'Nến Giáng sinh · 12% Giá trị thuần']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không phải người sàng lọc, đề xuất<small>Người đề xuất: Tú Hoàng</small></span></li>
          <li>${I('check')}<span>Không liên quan Lửa Nhỏ<small>Theo danh sách bạn tự khai</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Từ chối thì ghi lý do, Chủ Nhà bán thấy trên Cổng Nhà bán</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#">${I('check')}Duyệt mở</a></div>`;

  out.push({
    id: 'M01', html: screen('M01', 'Nhà bán trực tiếp — sàng lọc & duyệt mở', 'FR-97, FR-88, FR-65, S-I1, UJ-9', 'Tú sàng lọc hồ sơ mới theo Điều 25.1.b; hồ sơ trùng MST hoặc tên miền bị hệ thống chặn và chuyển Tú. Đạt thì đề xuất mở; người có Quyền duyệt mở Nhà bán (ở đây Phong) duyệt khi đủ 3 điều kiện còn lại. Nhắc sàng lọc lại sau 12 tháng hoặc khi có Yêu cầu gỡ.',
      frame({ cap: ['MT·a', 'Danh sách · Tú, 16/12'], url: 'mang-truc-tiep/nha-ban', role: 'NB', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp'], body: m01a })
      + frame({ id: 'M01-sang-loc', cap: ['MT·b', 'Tú sàng lọc Gốm Sứ Hương · chưa đối chiếu giấy nên nút Đạt khóa'], url: 'mang-truc-tiep/nha-ban/gom-su-huong/sang-loc', role: 'NB', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Gốm Sứ Hương'], body: m01b })
      + frame({ id: 'M01-duyet-mo', cap: ['MT·c', 'Phong duyệt mở Nến Thơm Lửa Nhỏ'], url: 'mang-truc-tiep/nha-ban/nen-thom-lua-nho/duyet-mo', role: 'OW', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Nến Thơm Lửa Nhỏ'], body: m01c }),
      css('M01'))
  });

  // =====================================================================
  // M02 · Hồ sơ Nhà bán trực tiếp — Trà Mộc An (S-I1, S-I10)
  // =====================================================================
  const m02page = (req) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trà Mộc An ${ST.ok('Đang mở')}</h1>
    <p class="sub"><span>${I('store')}Công ty TNHH Trà Mộc An</span><span>${I('globe')}tramocan.vn · Plugin Haravan 1.4.2</span><span>${I('tag')}Thực phẩm › Trà</span><span>${I('cal')}Mở 12/11/2026</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('history')}Nhật ký</a><a class="btn sec" href="#M01-sang-loc">${I('retry')}Sàng lọc lại</a></div></div>
  <nav class="utabs"><a class="on" href="#">Hồ sơ</a><a href="#M03">Chiến dịch <span class="n">2</span></a><a href="#M04">Tích hợp</a><a href="#">Đơn</a><a href="#">Tiền & hóa đơn</a><a href="#">Sale tham gia <span class="n">14</span></a><a href="#U03">Khiếu nại <span class="n">1</span></a></nav>
  <div class="cn w">${I('bank')}<div class="t"><b>Chị Mai yêu cầu đổi tài khoản nhận hoàn</b> sang ${req.bank} · 15/12 16:42 · chờ bạn xác minh</div><a class="btn sm" href="#M02-xac-minh">Xác minh</a></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('coin', 's16')}Số dư trả trước</span><div class="v">4.820.000đ</div><div class="d">Tạm giữ 1.320.000đ · còn dùng được 3.500.000đ</div></div>
    <div class="kpi"><span class="l">${I('mega', 's16')}Chiến dịch đang chạy</span><div class="v">1 / 2</div><div class="d">Quà Tết 2027 · 1 Nháp</div></div>
    <div class="kpi"><span class="l">${I('receipt', 's16')}Đơn 30 ngày</span><div class="v">41</div><div class="d">Hủy 32% · trên ngưỡng 30%</div></div>
    <div class="kpi"><span class="l">${I('scale', 's16')}Tranh chấp đang mở</span><div class="v">2</div><div class="d">GDBT-2612-004 · KN-2612-0093</div></div>
  </div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('doc')}Giấy tờ & xác minh</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">Giấy chứng nhận đăng ký doanh nghiệp</span><span class="s2">MST <span class="masked">••••••0388</span> · tải 02/11</span></td><td class="w0"><a class="btn sm txt" href="#">${I('eye')}Xem</a></td><td class="w0">${ST.ok('Đã đối chiếu')}</td></tr>
          <tr><td><span class="nm">Giấy chứng nhận cơ sở đủ điều kiện ATTP</span><span class="s2">Hạn 15/08/2028 · tải 05/11</span></td><td class="w0"><a class="btn sm txt" href="#">${I('eye')}Xem</a></td><td class="w0">${ST.ok('Đã đối chiếu')}</td></tr>
          <tr><td><span class="nm">Xác minh tên miền tramocan.vn</span><span class="s2">Bản ghi DNS TXT · 03/11</span></td><td class="w0"></td><td class="w0">${ST.ok('Đạt')}</td></tr>
          <tr><td><span class="nm">Tài khoản nhận hoàn</span><span class="s2">Vietcombank •••• 2468 · Tú Hoàng xác minh 03/11</span></td><td class="w0"><a class="btn sm txt" href="#">${I('eye')}Chứng từ</a></td><td class="w0">${ST.ok('Đã xác minh')}</td></tr>
        </tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('check')}Checklist Đang mở</h2><span class="sp"></span>${ST.ok('4/4')}</div><div class="pn-b">
        <ul class="chk2 m2-ck">
          <li>${I('check')}<span>Đạt sàng lọc<small>Tú Hoàng · 06/11/2026</small></span></li>
          <li>${I('check')}<span>Hình thức thu tiền hiệu lực<small>Tài khoản trả trước · chọn 02/11</small></span></li>
          <li>${I('check')}<span>Kiểm tra tích hợp đạt 8/8<small>Plugin Haravan 1.4.2 · 10/11 · định kỳ 01/12 đạt</small></span></li>
          <li>${I('check')}<span>Duyệt mở<small>Phong Trần · 12/11/2026</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử sàng lọc</h2></div>
        <table class="tb"><thead><tr><th>Ngày</th><th>Người sàng lọc</th><th>Căn cứ</th><th>Kết quả</th></tr></thead><tbody>
          <tr><td class="nw">06/11/2026</td><td>Tú Hoàng</td><td class="wrap">Điều 25.1.b · danh sách chặn · Hồ sơ pháp lý Ngành hàng Trà · đã có giấy ATTP</td><td class="w0">${ST.ok('Đạt')}</td></tr>
          <tr><td class="nw">04/11/2026</td><td>Tú Hoàng</td><td class="wrap">Thiếu giấy chứng nhận ATTP · Nhà bán nhận lý do, bổ sung 05/11</td><td class="w0">${ST.bad('Không đạt')}</td></tr>
        </tbody></table>
        <div class="pn-f">${I('cal', 's16')}<span>Sàng lọc lại trước 06/11/2027, hoặc ngay khi có Yêu cầu gỡ liên quan</span></div>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('coin')}Hình thức thu tiền</h2></div><div class="pn-b">
        ${kv([['Hình thức', 'Tài khoản trả trước'], ['Số dư trả trước', '<b>4.820.000đ</b>'], ['Tạm giữ', '1.320.000đ · 22 đơn chờ duyệt'], ['Còn dùng được', '3.500.000đ'],['Nạp tiền gần đây', '10/12 · 3.000.000đ']], 'num')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('bank')}Tài khoản nhận hoàn</h2></div><div class="pn-b">
        ${kv([['Đang dùng', '<span class="masked">Vietcombank •••• 2468</span>'], ['Chủ tài khoản', '<span class="mono">CONG TY TNHH TRA MOC AN</span>'], ['Yêu cầu đổi', `<span class="masked">${req.bank}</span><br><span class="flg w">${I('clock')}Chờ bạn xác minh</span>`]])}
      </div><div class="pn-f">${I('lock', 's16')}<span>Đổi xong 7 ngày không tạo được Yêu cầu hoàn tiền</span></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('users')}Tài khoản Cổng Nhà bán</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">Chị Mai</span><span class="s2">Chủ Nhà bán · 2FA bật</span></td><td class="r"><span class="mute">Hôm nay 08:40</span></td></tr>
          <tr><td><span class="nm">Thu</span><span class="s2">Kế toán Nhà bán · 2FA bật</span></td><td class="r"><span class="mute">14/12</span></td></tr>
        </tbody></table>
      </section>
    </div>
  </div>
</div>`;

  const REQ_OK = { bank: 'Techcombank •••• 5512' };
  const REQ_BAD = { bank: 'ACB •••• 9032' };
  const m02dlgOk = m02page(REQ_OK) + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Xác minh đổi tài khoản nhận hoàn">
  <div class="dlg-h"><h2>${I('bank')}Xác minh đổi tài khoản nhận hoàn</h2><a class="icbtn" href="#M02" aria-label="Đóng">${I('close')}</a></div>
  <div class="g-2" style="gap:16px">
    <section class="pn"><div class="pn-h"><h3>Đang dùng</h3></div><div class="pn-b">${kv([['Ngân hàng', 'Vietcombank'], ['Số tài khoản', '<span class="masked">•••• 2468</span>'], ['Chủ tài khoản', '<span class="mono">CONG TY TNHH TRA MOC AN</span>']])}</div></section>
    <section class="pn"><div class="pn-h"><h3>Đổi sang</h3></div><div class="pn-b">${kv([['Ngân hàng', 'Techcombank'], ['Số tài khoản', `<span class="masked">•••• 5512</span> <a class="btn sm txt" href="#Q05">${I('eye')}Xem đầy đủ</a>`], ['Chủ tài khoản', '<span class="mono">CONG TY TNHH TRA MOC AN</span>']])}</div></section>
  </div>
  <ul class="chk2" style="margin-top:14px">
    <li>${I('check')}<span>Tên chủ tài khoản khớp tên doanh nghiệp đã sàng lọc<small>Công ty TNHH Trà Mộc An · sàng lọc 06/11/2026</small></span></li>
    <li>${I('check')}<span>Chủ Nhà bán đã xác thực lại<small>Chị Mai · 2FA · 15/12 16:41</small></span></li>
    <li>${I('check')}<span>Đã báo mọi Chủ Nhà bán và email đăng ký<small>15/12 16:42</small></span></li>
    <li>${I('doc')}<span>Chứng từ: Giấy xác nhận thông tin tài khoản · Techcombank<small>PDF 1 trang · chị Mai tải 15/12 16:40 · <a class="lk" href="#">Mở</a></small></span></li>
    <li>${I('check')}<span>Bạn không khai liên quan Trà Mộc An</span></li>
  </ul>
  <div class="mx-cb" style="margin-top:14px">${cbRow(1, 'Tôi đã đối chiếu số tài khoản và tên trên chứng từ với yêu cầu')}</div>
  <div class="cn w">${I('lock')}<div class="t">Xác minh xong: tới <b>23/12/2026</b> không tạo được Yêu cầu hoàn tiền cho Trà Mộc An. Ghi Nhật ký kiểm toán.</div></div>
  <div class="btns2"><a class="btn sec" href="#M02">Hủy</a><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#M02">${I('check')}Xác minh</a></div>
</div>`;

  const m02dlgBad = m02page(REQ_BAD) + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Xác minh đổi tài khoản nhận hoàn">
  <div class="dlg-h"><h2>${I('bank')}Xác minh đổi tài khoản nhận hoàn</h2><a class="icbtn" href="#M02" aria-label="Đóng">${I('close')}</a></div>
  <div class="g-2" style="gap:16px">
    <section class="pn"><div class="pn-h"><h3>Đang dùng</h3></div><div class="pn-b">${kv([['Ngân hàng', 'Vietcombank'], ['Số tài khoản', '<span class="masked">•••• 2468</span>'], ['Chủ tài khoản', '<span class="mono">CONG TY TNHH TRA MOC AN</span>']])}</div></section>
    <section class="pn"><div class="pn-h"><h3>Đổi sang</h3></div><div class="pn-b">${kv([['Ngân hàng', 'ACB'], ['Số tài khoản', '<span class="masked">•••• 9032</span>'], ['Chủ tài khoản', '<span class="mono" style="color:var(--df)">NGUYEN THI MAI</span>']])}</div></section>
  </div>
  <ul class="chk2" style="margin-top:14px">
    <li class="d">${I('x')}<span>Tên chủ tài khoản khác tên doanh nghiệp đã sàng lọc<small>Phải là Công ty TNHH Trà Mộc An · tài khoản cá nhân không nhận hoàn được</small></span></li>
    <li>${I('check')}<span>Chủ Nhà bán đã xác thực lại<small>Chị Mai · 2FA · 15/12 16:41</small></span></li>
    <li>${I('check')}<span>Đã báo mọi Chủ Nhà bán và email đăng ký</span></li>
  </ul>
  <div class="cfld" style="margin-top:14px"><label>Lý do từ chối · bắt buộc, chị Mai thấy</label><span class="cin ta focus"><span class="tx">Tài khoản nhận hoàn phải đứng tên Công ty TNHH Trà Mộc An. Vui lòng gửi tài khoản doanh nghiệp kèm giấy xác nhận của ngân hàng.</span></span></div>
  <div class="cn">${I('info')}<div class="t">Từ chối thì tài khoản Vietcombank •••• 2468 vẫn dùng, không khóa hoàn 7 ngày.</div></div>
  <div class="btns2"><span class="mute" style="margin-right:auto;align-self:center;display:inline-flex;gap:6px;align-items:center">${I('lock', 's16')}Tên không khớp nên không xác minh được</span><a class="btn sec" href="#M02">Hủy</a><a class="btn lock" aria-disabled="true">${I('check')}Xác minh</a><a class="btn danger" href="#">${I('x')}Từ chối</a></div>
</div>`;

  out.push({
    id: 'M02', html: screen('M02', 'Hồ sơ Nhà bán trực tiếp', 'FR-97, FR-98, FR-109, FR-118, S-I1, S-I10, UJ-9', 'Một trang cho Trà Mộc An: giấy tờ, xác minh tên miền, checklist Đang mở, lịch sử sàng lọc, Tài khoản trả trước. Đổi tài khoản nhận hoàn cần Tú xác minh có chứng từ, tên khớp doanh nghiệp đã sàng lọc; xác minh xong khóa Yêu cầu hoàn tiền 7 ngày.',
      frame({ cap: ['MT·a', 'Hồ sơ Trà Mộc An · Tú, 16/12'], url: 'mang-truc-tiep/nha-ban/tra-moc-an', role: 'NB', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Trà Mộc An'], body: m02page(REQ_OK) })
      + frame({ id: 'M02-xac-minh', cap: ['MT·b', 'Xác minh đổi tài khoản nhận hoàn · tên khớp, có chứng từ'], url: 'mang-truc-tiep/nha-ban/tra-moc-an/tai-khoan-nhan-hoan', role: 'NB', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Trà Mộc An'], body: m02dlgOk })
      + frame({ cap: ['MT·c', 'Ngoại lệ: tài khoản đứng tên cá nhân · chỉ Từ chối được'], url: 'mang-truc-tiep/nha-ban/tra-moc-an/tai-khoan-nhan-hoan', role: 'NB', active: 'M01', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Trà Mộc An'], body: m02dlgBad }),
      css('M02', `#M02 .dlg .pn-h{padding:10px 16px}#M02 .dlg .pn-b{padding:12px 16px}#M02 .dlg .kv{grid-template-columns:104px minmax(0,1fr)}#M02 .dlg{top:72px}#M02 .m2-ck{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px}`))
  });

  // =====================================================================
  // M03 · Chiến dịch (S-I2)
  // =====================================================================
  const cdRows = [
    // [lớp, tên, mã, NB, hoa hồng, phạm vi phụ, Sale tham gia, kỳ hiệu lực, trạng thái, phụ trạng thái, cờ]
    ['', 'Quà Tết 2027', 'CD-TMA-03', TMA, '10% Giá trị thuần', 'Ngành hàng Trà', 'Mọi Sale', '15/11/2026 → 28/02/2027', ST.ok('Đang chạy'), 'Từ 15/11', flg('Hủy 32% / 30 ngày', 'alert', 'w')],
    ['', 'Ấm chén quà biếu', 'CD-TMA-04', TMA, '12% Giá trị thuần', '6 Sản phẩm', 'Hạng Bạc trở lên', '20/12/2026 → 31/01/2027', ST.pri('Nháp'), 'Chị Mai · 14/12', ''],
    ['sel', 'IELTS cấp tốc 3 tháng', 'CD-HAN-02', HAN, '35% Giá trị thuần', '1 Sản phẩm', 'Mọi Sale', '01/12/2026 → 31/03/2027', ST.ok('Đang chạy'), 'Từ 01/12', flg('Vượt ngưỡng 20%', 'percent', 'd') + flg('Mã sale trên coupon', 'flag', 'd')],
    ['', 'Giao tiếp 1-1', 'CD-HAN-01', HAN, '10% Giá trị thuần', 'Cả website', 'Mọi Sale', '10/01/2026 → 31/12/2026', ST.ok('Đang chạy'), 'Từ 15/01', ''],
    ['', 'Ưu đãi khai giảng T11', 'CD-HAN-03', HAN, '15% Giá trị thuần', '3 Sản phẩm', 'Chỉ Sale Nhà bán duyệt', '01/11/2026 → 30/11/2026', ST.gray('Đã kết thúc', 'check'), 'Hết Kỳ hiệu lực', ''],
    ['', 'Phòng cuối tuần Đà Lạt', 'CD-DPX-01', DPX, '8% Giá trị thuần', 'Cả website', 'Mọi Sale', '01/10/2026 → 31/03/2027', ST.wait('Tạm dừng do thanh toán'), 'Hệ thống · 14/12', flg('Bù trừ 12%', 'scale', 'w')],
    ['', 'Phòng Sa Pa mùa đông', 'CD-DPX-02', DPX, '50.000đ mỗi đơn', 'Ngành hàng Homestay', 'Theo Hạng sale', '01/11/2026 → 28/02/2027', ST.bad('Nền tảng tạm dừng'), 'Tú · 15/12 · Yêu cầu gỡ', ''],
    ['', 'Tết 2027', 'CD-DPX-03', DPX, '8% Giá trị thuần', 'Cả website', 'Mọi Sale', '15/12/2026 → 15/02/2027', ST.gray('Nhà bán tạm dừng'), 'Chủ Nhà bán · 15/12', ''],
    ['', 'Nến Giáng sinh', 'CD-LN-01', LN, '12% Giá trị thuần', 'Cả website', 'Mọi Sale', '18/12/2026 → 31/12/2026', ST.pri('Nháp'), 'Chờ Nhà bán Đang mở', ''],
  ];
  const cdTr = cdRows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk" href="${r[2] === 'CD-HAN-02' ? '#M03-chi-tiet' : '#'}"><span class="nm">${r[1]}</span></a><span class="s2 mono">${r[2]}</span></td><td>${r[3]}</td>
<td><span class="nm" style="font-weight:400">${r[4]}</span><span class="s2">${r[5]}</span></td><td><span class="nw">${r[6]}</span><span class="s2 nw num">${r[7]}</span></td>
<td class="w0">${r[8]}<span class="s2">${r[9]}</span></td><td><div class="flgs">${r[10] || '<span class="mute">—</span>'}</div></td></tr>`).join('');
  const m03a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chiến dịch</h1>
    <p class="sub"><span>${I('store')}Chủ Nhà bán tạo trong Cổng Nhà bán</span><span>${I('eye')}Bạn rà và tạm dừng khi vi phạm</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('play', 's16')}Đang chạy</span><div class="v">3</div><div class="d">3 Nhà bán trực tiếp</div></div>
    <div class="kpi"><span class="l">${I('coin', 's16')}Tạm dừng do thanh toán</span><div class="v">1</div><div class="d">Đặt Phòng Xanh · từ 14/12</div></div>
    <div class="kpi"><span class="l">${I('pause', 's16')}Nền tảng tạm dừng</span><div class="v">1</div><div class="d">Phòng Sa Pa mùa đông</div></div>
    <div class="kpi hi"><span class="l">${I('alert', 's16')}Có cảnh báo bất thường</span><div class="v">3</div><div class="d">2 Chiến dịch đang chạy</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">9</span></a><a href="#">Nháp <span class="n">2</span></a><a href="#">Đang chạy <span class="n">3</span></a><a href="#">Tạm dừng do thanh toán <span class="n">1</span></a><a href="#">Nhà bán tạm dừng <span class="n">1</span></a><a href="#">Nền tảng tạm dừng <span class="n">1</span></a><a href="#">Đã kết thúc <span class="n">1</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Tên, mã Chiến dịch</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Cảnh báo</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Sale tham gia</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">9 Chiến dịch</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Chiến dịch</th><th>Nhà bán</th><th>Hoa hồng · phạm vi</th><th>Sale tham gia · Kỳ hiệu lực</th><th>Trạng thái</th><th>Cảnh báo</th></tr></thead>
      <tbody>${cdTr}</tbody>
    </table>
    <div class="pn-f">${I('info', 's16')}<span>Cookie mặc định 30 ngày, tối đa 90 · Quy tắc hoa hồng do Chủ Nhà bán đặt, không qua duyệt cấu hình tài chính</span></div>
  </section>
</div>`;

  const m03page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>IELTS cấp tốc 3 tháng ${ST.ok('Đang chạy')}</h1>
    <p class="sub"><span class="mono">CD-HAN-02</span><span>${I('store')}Học Anh Ngữ Online</span><span>${I('user')}Chủ Nhà bán tạo 28/11 · chạy 01/12</span><span>${I('link')}Mã nhúng JavaScript 2.0</span></p></div>
    <div class="acts"><a class="btn sec" href="#M04-ma-nhung">${I('check')}Kiểm tra tích hợp</a><a class="btn sec" href="#">${I('receipt')}Đơn của Chiến dịch</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Lượt click · 16 ngày</span><div class="v">3.412</div><div class="d">Qua 14 Sale</div></div>
    <div class="kpi"><span class="l">Đơn</span><div class="v">28</div><div class="d">Hủy 10 · 36%</div></div>
    <div class="kpi"><span class="l">Tổng Nhà bán trả</span><div class="v">18.900.000đ</div><div class="d">Hoa hồng gốc + Phí dịch vụ</div></div>
    <div class="kpi"><span class="l">Đơn quá hạn duyệt</span><div class="v">2</div><div class="d">Mã nhúng · chờ Nhà bán xác nhận</div></div>
  </div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('alert')}Cảnh báo bất thường</h2><span class="sp"></span><span class="mute">4</span></div>
        <div class="arow d">${I('percent')}<div class="t">Hoa hồng 35% Giá trị thuần vượt ngưỡng bất thường của Ngành hàng Ngoại ngữ (20%)<small>Chủ Nhà bán đặt 28/11 · không phải thay đổi cấu hình tài chính</small></div><span class="tm2">01/12</span></div>
        <div class="arow d">${I('flag')}<div class="t">Mã sale IELTS35 xuất hiện trên 3 trang coupon<small>Chiến dịch cấm trang coupon (M13) · Kiểm soát rủi ro báo · Sale Hồ Gia Bảo đã Tạm khóa</small></div><span class="tm2">15/12</span></div>
        <div class="arow">${I('x')}<div class="t">Tỉ lệ hủy 36% trong 30 ngày · 28 đơn<small>Ngưỡng 30% với từ 20 đơn</small></div><span class="tm2">16/12</span></div>
        <div class="arow i">${I('swap')}<div class="t">2 đơn có campaign_id khác Chiến dịch của click_id<small>HAN-31022, HAN-31047 · vẫn dùng Chiến dịch theo click_id</small></div><span class="tm2">12/12</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử trạng thái</h2></div>
        <table class="tb"><thead><tr><th>Thời điểm</th><th>Chuyển</th><th>Do</th><th>Lý do</th></tr></thead><tbody>
          <tr><td class="nw">28/11 14:02</td><td class="nw">— → ${ST.pri('Nháp')}</td><td>Chủ Nhà bán</td><td class="mute">Tạo trên Cổng Nhà bán</td></tr>
          <tr><td class="nw">28/11 15:40</td><td class="nw"><span class="flg">${I('check')}Kiểm tra tích hợp đạt</span></td><td>Chủ Nhà bán</td><td class="mute">Chạy với Chiến dịch Nháp</td></tr>
          <tr><td class="nw">01/12 00:00</td><td class="nw">Nháp → ${ST.ok('Đang chạy')}</td><td>Chủ Nhà bán</td><td class="mute">Tới Kỳ hiệu lực · Số dư trả trước đủ tạm giữ</td></tr>
        </tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Cấu hình</h2><span class="sp"></span>${HAN}</div><div class="pn-b">
        ${kv([['Phạm vi', 'Sản phẩm · Khóa IELTS cấp tốc 3 tháng'], ['Quy tắc hoa hồng', '<b style="color:var(--df)">35% Giá trị thuần</b> · mẫu M1'], ['Cookie window', '30 ngày'], ['Thời hạn trả hàng', '7 ngày từ ngày đặt'], ['Thời hạn khóa đơn', '14 ngày'], ['Tự duyệt', 'Bật · không áp đơn Mã nhúng'], ['Kỳ hiệu lực', '01/12/2026 → 31/03/2027'], ['Sale tham gia', 'Mọi Sale · 14 đang tham gia'], ['Nguồn traffic', 'Cấm brand bidding, cấm trang coupon']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('coin')}Thu tiền</h2></div><div class="pn-b">
        ${kv([['Hình thức', 'Tài khoản trả trước'], ['Số dư trả trước', '2.150.000đ'], ['Còn dùng được', '1.400.000đ']], 'num')}
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Chiến dịch không phải Đã kết thúc thì chuyển được sang Nền tảng tạm dừng</span>
  <a class="btn sec" href="#">${I('msg')}Nhắn Chủ Nhà bán</a><a class="btn danger" href="#M03-tam-dung">${I('pause')}Nền tảng tạm dừng…</a></div>`;

  const m03dlg = m03page + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Nền tảng tạm dừng Chiến dịch">
  <div class="dlg-h"><h2>${I('pause')}Nền tảng tạm dừng</h2><a class="icbtn" href="#M03-chi-tiet" aria-label="Đóng">${I('close')}</a></div>
  <div class="mx-stack">
    ${kv([['Chiến dịch', 'IELTS cấp tốc 3 tháng · CD-HAN-02'], ['Chuyển', `${ST.ok('Đang chạy')} → ${ST.bad('Nền tảng tạm dừng')}`], ['Khi khắc phục', 'Bạn đưa về Đang chạy']])}
    <div class="cfld"><label>Loại lý do</label><span class="cin ok"><span class="tx">Nghi gian lận · chờ Kiểm soát rủi ro rà</span>${I('chev-d')}</span></div>
    <div class="cfld"><label>Lý do · bắt buộc, Chủ Nhà bán và Sale thấy</label><span class="cin ta focus"><span class="tx">Hoa hồng 35% gần gấp đôi ngưỡng Ngành hàng, tỉ lệ hủy 36%, Mã sale trên trang coupon. Tạm dừng để rà đơn từ 01/12.</span></span></div>
  </div>
  <ul class="chk2" style="margin-top:14px">
    <li class="i">${I('link')}<span>Link sale vẫn đưa người mua tới trang của Nhà bán<small>Lượt click mới không tính Hoa hồng gốc</small></span></li>
    <li class="i">${I('receipt')}<span>Đơn từ click trước lúc dừng vẫn ghi nhận<small>Trong cookie window 30 ngày</small></span></li>
    <li class="i">${I('bell')}<span>Chủ Nhà bán và 14 Sale nhận thông báo kèm lý do</span></li>
  </ul>
  <div class="btns2" style="margin-top:16px"><a class="btn sec" href="#M03-chi-tiet">Hủy</a><a class="btn danger" href="#">${I('pause')}Tạm dừng Chiến dịch</a></div>
</div>`;

  out.push({
    id: 'M03', html: screen('M03', 'Chiến dịch', 'FR-99, FR-65, FR-109, FR-110, S-I2', 'Tú rà Chiến dịch của mọi Nhà bán trực tiếp theo 6 trạng thái. Cảnh báo bất thường: hoa hồng vượt ngưỡng Ngành hàng, campaign_id khác click_id, tỉ lệ hủy, Giao dịch bù trừ. Tú chuyển Chiến dịch sang Nền tảng tạm dừng kèm lý do; khắc phục xong đưa về trạng thái trước.',
      frame({ cap: ['MT·a', 'Danh sách · Tú, 16/12'], url: 'mang-truc-tiep/chien-dich', role: 'NB', active: 'M03', crumbs: ['Mạng trực tiếp', 'Chiến dịch'], body: m03a })
      + frame({ id: 'M03-chi-tiet', cap: ['MT·b', 'Chi tiết CD-HAN-02 · 4 cảnh báo bất thường'], url: 'mang-truc-tiep/chien-dich/CD-HAN-02', role: 'NB', active: 'M03', crumbs: ['Mạng trực tiếp', 'Chiến dịch', 'CD-HAN-02'], body: m03page })
      + frame({ id: 'M03-tam-dung', cap: ['MT·c', 'Chuyển sang Nền tảng tạm dừng · lý do bắt buộc'], url: 'mang-truc-tiep/chien-dich/CD-HAN-02', role: 'NB', active: 'M03', crumbs: ['Mạng trực tiếp', 'Chiến dịch', 'CD-HAN-02'], body: m03dlg }),
      css('M03', `#M03 .dlg .kv{grid-template-columns:112px minmax(0,1fr)}#M03 .dlg{top:72px}`))
  });

  // =====================================================================
  // M04 · Kiểm tra tích hợp (S-I3)
  // =====================================================================
  const m04a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kiểm tra tích hợp</h1>
    <p class="sub"><span>${I('retry')}Chạy lại khi đổi cách ghi nhận, khi có plugin mới, định kỳ mỗi tháng</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="cn d">${I('wifi-off')}<div class="t"><b>Đặt Phòng Xanh: tích hợp có thể đã hỏng.</b> 412 lượt click từ 08/12 21:40, không có postback nào</div><a class="btn sm sec" href="#M04-chi-tiet">Xem</a></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('check', 's16')}Đạt</span><div class="v">3</div><div class="d">Lần chạy gần đây</div></div>
    <div class="kpi hi"><span class="l">${I('x', 's16')}Không đạt</span><div class="v">1</div><div class="d">Hạn khắc phục 29/12</div></div>
    <div class="kpi"><span class="l">${I('wifi-off', 's16')}Có thể đã hỏng</span><div class="v">1</div><div class="d">7 ngày không có postback</div></div>
    <div class="kpi"><span class="l">${I('clock', 's16')}Chưa chạy</span><div class="v">1</div><div class="d">Mỹ Phẩm Thảo Mộc Sen</div></div>
  </div>
  <div class="fbar">
    <span class="fsrch">${I('search')}Nhà bán</span>
    <span class="fsel"><small>Bộ kết nối</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Kết quả</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Loại lần chạy</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">5 Nhà bán trực tiếp</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Nhà bán</th><th>Bộ kết nối · phiên bản</th><th>Lần chạy gần đây</th><th>Kết quả</th><th>Postback cuối</th><th>Hạn khắc phục</th><th>Chương trình</th></tr></thead>
      <tbody>
        <tr class="sel"><td>${DPX}</td><td><span class="nm" style="font-weight:400">Plugin WooCommerce</span><span class="s2">1.3.0</span></td><td><a class="lk nw" href="#M04-chi-tiet">16/12 08:30</a><span class="s2">Đầy đủ · Chủ Nhà bán chạy</span></td><td>${ST.bad('Không đạt 2 bước')}<span class="s2">Bước 2, 8</span></td><td><span class="nw">08/12 21:40</span><span class="s2">${flg('8 ngày', 'wifi-off', 'd')}</span></td><td><b class="nw">29/12</b><span class="s2">Còn 13 ngày</span></td><td class="w0">${ST.ok('Đang mở')}</td></tr>
        <tr><td>${TMA}</td><td><span class="nm" style="font-weight:400">Plugin Haravan</span><span class="s2">1.4.2</span></td><td><span class="nw">01/12 02:00</span><span class="s2">Định kỳ · bước 1, 2</span></td><td>${ST.ok('Đạt 2/2')}<span class="s2">click_id hợp lệ 98%</span></td><td class="nw">16/12 09:12</td><td class="mute">—</td><td class="w0">${ST.ok('Đang mở')}</td></tr>
        <tr><td>${HAN}</td><td><span class="nm" style="font-weight:400">Mã nhúng JavaScript</span><span class="s2">2.0</span></td><td><a class="lk nw" href="#M04-ma-nhung">01/12 02:00</a><span class="s2">Định kỳ · đầy đủ 28/11</span></td><td>${ST.ok('Đạt 2/2')}<span class="s2">click_id hợp lệ 95%</span></td><td class="nw">16/12 08:40</td><td class="mute">—</td><td class="w0">${ST.ok('Đang mở')}</td></tr>
        <tr><td>${LN}</td><td><span class="nm" style="font-weight:400">Plugin WooCommerce</span><span class="s2">1.3.0</span></td><td><span class="nw">14/12 15:20</span><span class="s2">Đầy đủ · Chủ Nhà bán chạy</span></td><td>${ST.ok('Đạt 8/8')}</td><td class="mute">Chưa có đơn thật</td><td class="mute">—</td><td class="w0">${ST.info('Chờ duyệt mở')}</td></tr>
        <tr><td>${nb('Mỹ Phẩm Thảo Mộc Sen')}</td><td><span class="nm" style="font-weight:400">Postback S2S</span><span class="s2">—</span></td><td class="mute">Chưa chạy</td><td class="mute">—</td><td class="mute">—</td><td class="mute">—</td><td class="w0">${ST.wait('Chờ sàng lọc')}</td></tr>
      </tbody>
    </table>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('bell')}Cảnh báo tích hợp</h2></div>
      <div class="arow d">${I('wifi-off')}<div class="t">Đặt Phòng Xanh · tích hợp có thể đã hỏng<small>Có click, 7 ngày không có postback · Chủ Nhà bán đã nhận</small></div><span class="tm2">15/12</span></div>
      <div class="arow d">${I('x')}<div class="t">Đặt Phòng Xanh · định kỳ không đạt bước 2<small>Hạn khắc phục 14 ngày · quá hạn Chương trình sang Tạm dừng</small></div><span class="tm2">15/12</span></div>
      <div class="arow i">${I('lock')}<div class="t">Trà Mộc An · plugin mất quyền truy cập<small>Chạy cách dự phòng 3 giờ · chị Mai cấp lại quyền 03/12</small></div><span class="tm2">03/12</span></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>${I('layers')}Phiên bản Bộ kết nối</h2></div>
      <table class="tb"><tbody>
        <tr><td><span class="nm">Plugin WooCommerce 1.3.0</span><span class="s2">Phát hành 10/12 · đạt trên cửa hàng thử</span></td><td class="r">2 Nhà bán</td></tr>
        <tr><td><span class="nm">Plugin Haravan 1.4.2</span><span class="s2">Phát hành 28/10</span></td><td class="r">1 Nhà bán</td></tr>
        <tr><td><span class="nm">Mã nhúng JavaScript 2.0</span><span class="s2">Đơn thật cần Nhà bán xác nhận mới khóa</span></td><td class="r">1 Nhà bán</td></tr>
      </tbody></table>
    </section>
  </div>
</div>`;

  const stepRow = (n, name, res, why, fix) => `<tr><td class="w0 num">${n}</td><td class="wrap"><span class="nm" style="font-weight:400">${name}</span></td><td class="w0">${res}</td><td class="wrap">${why}${fix ? `<span class="s2 m4-fix">${I('edit', 's16')}${fix}</span>` : ''}</td></tr>`;
  const NA = `<span class="cst">${I('minus')}Không áp dụng</span>`;
  const m04b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đặt Phòng Xanh ${ST.bad('Không đạt')}</h1>
    <p class="sub"><span>${I('link')}Plugin WooCommerce 1.3.0</span><span>${I('play')}Đầy đủ · Chủ Nhà bán chạy 16/12 08:30</span><span>${I('clock')}Hạn khắc phục 29/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('msg')}Nhắn Chủ Nhà bán</a></div></div>
  <div class="cn d">${I('wifi-off')}<div class="t"><b>Tích hợp có thể đã hỏng:</b> 412 lượt click từ 08/12 21:40, không có postback · đơn thật thiếu click_id vì bước 2 không đạt</div></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Kết quả 8 bước</h2><span class="sp"></span><span class="seg2"><span class="on">16/12 · Đầy đủ</span><span>15/12 · Định kỳ</span><span>10/12 · Phiên bản mới</span></span></div>
      <table class="tb m4-steps"><thead><tr><th class="w0">#</th><th>Bước</th><th>Kết quả</th><th>Lý do · gợi ý sửa</th></tr></thead><tbody>
        ${stepRow(1, 'Lượt click thử tới trang đích', ST.ok('Đạt'), 'click_id có trên địa chỉ trang đích sau 1,2 giây')}
        ${stepRow(2, 'Lưu click_id bằng cookie', ST.bad('Không đạt'), 'Cookie mlv_click bị xóa khi tải trang thứ hai. Plugin bộ nhớ đệm bật ngày 08/12 bỏ cookie lạ.', 'Loại trừ cookie mlv_click khỏi bộ nhớ đệm, rồi chạy lại')}
        ${stepRow(3, 'Đơn thử: postback tới, xác thực, đủ trường, khớp click thử', ST.ok('Đạt'), 'Chữ ký HMAC đạt · đủ 14 trường · công cụ gắn click_id thử vào đơn')}
        ${stepRow(4, 'Gửi lại đơn thử không tạo đơn trùng', ST.ok('Đạt'), 'Lần gửi thứ hai trả "đã có"')}
        ${stepRow(5, 'Hủy đơn thử, trạng thái mới tới nền tảng', ST.ok('Đạt'), 'Postback cancelled tới sau 40 giây')}
        ${stepRow(6, 'Trường channel đúng giá trị', ST.ok('Đạt'), 'channel = affiliate')}
        ${stepRow(7, 'Dòng đơn có mã Sản phẩm khớp danh sách', NA, 'Chiến dịch tính trên cả website')}
        ${stepRow(8, 'Tùy chọn: click_id còn sau 24 giờ', ST.bad('Không đạt'), 'Hệ quả của bước 2', 'Sửa bước 2, chạy lại sau 24 giờ')}
      </tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Đơn thử không tạo Đơn ghi nhận, không sinh Bút toán, không tạm giữ Số dư trả trước</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('hourglass')}Hạn khắc phục</h2></div><div class="pn-b mx-stack">
        <div><div class="mx-big">Còn 13 ngày</div><span class="mute">Tới 29/12/2026 · quá hạn Chương trình sang Tạm dừng</span></div>
        <ul class="chk2">
          <li>${I('check')}<span>Chủ Nhà bán đã nhận cảnh báo<small>Cổng Nhà bán, email · 15/12 02:05</small></span></li>
          <li>${I('check')}<span>Bạn đã nhận cảnh báo<small>Trong CMS, email, Telegram</small></span></li>
          <li class="w">${I('clock')}<span>Chưa có lần chạy đạt sau cảnh báo</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Chỉ số click_id</h2></div><div class="pn-b">
        ${kv([['Đơn có click_id hợp lệ', '<b style="color:var(--df)">41%</b> · 30 ngày'], ['Tháng 11', '97%'], ['Click từ 08/12', '412'], ['Postback cuối', '08/12 21:40']], 'num')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Các lần chạy</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nw">16/12</span><span class="s2">Đầy đủ · 1.3.0</span></td><td class="w0">${ST.bad('Không đạt')}</td></tr>
          <tr><td><span class="nw">15/12</span><span class="s2">Định kỳ · 1.3.0</span></td><td class="w0">${ST.bad('Không đạt')}</td></tr>
          <tr><td><span class="nw">10/12</span><span class="s2">Phiên bản mới · 1.3.0</span></td><td class="w0">${ST.ok('Đạt 7/7')}</td></tr>
          <tr><td><span class="nw">01/11</span><span class="s2">Định kỳ · 1.2.0</span></td><td class="w0">${ST.ok('Đạt 2/2')}</td></tr>
        </tbody></table>
      </section>
    </div>
  </div>
</div>`;

  const m04c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Học Anh Ngữ Online ${ST.ok('Đạt')}</h1>
    <p class="sub"><span>${I('link')}Mã nhúng JavaScript 2.0</span><span>${I('play')}Đầy đủ · Chủ Nhà bán chạy 28/11 15:40</span><span>${I('mega')}Với Chiến dịch Nháp CD-HAN-02</span></p></div></div>
  <div class="cn">${I('info')}<div class="t"><b>Mã nhúng:</b> đơn thật phải được Chủ Nhà bán xác nhận trong Cổng Nhà bán mới khóa · cờ tự duyệt không áp</div></div>
  <section class="pn"><div class="pn-h"><h2>Kết quả 8 bước</h2><span class="sp"></span>${ST.ok('7/7 bước áp dụng')}</div>
    <table class="tb m4-steps"><thead><tr><th class="w0">#</th><th>Bước</th><th>Kết quả</th><th>Lý do</th></tr></thead><tbody>
      ${stepRow(1, 'Lượt click thử tới trang đích', ST.ok('Đạt'), 'click_id có trên trang đích')}
      ${stepRow(2, 'Lưu click_id bằng cookie', ST.ok('Đạt'), 'Cookie mlv_click lưu 30 ngày')}
      ${stepRow(3, 'Đơn thử: postback tới, xác thực, đủ trường, khớp click thử', ST.ok('Đạt'), 'Mã nhúng gửi đơn thử từ trang cảm ơn')}
      ${stepRow(4, 'Gửi lại đơn thử không tạo đơn trùng', ST.ok('Đạt'), 'Lần gửi thứ hai trả "đã có"')}
      ${stepRow(5, 'Hủy đơn thử, trạng thái mới tới nền tảng', NA, 'Mã nhúng không gửi được hủy, hoàn tiền · Nhà bán đổi trạng thái trong Cổng Nhà bán')}
      ${stepRow(6, 'Trường channel đúng giá trị', ST.ok('Đạt'), 'channel = affiliate')}
      ${stepRow(7, 'Dòng đơn có mã Sản phẩm khớp danh sách', ST.ok('Đạt'), 'IELTS-3M khớp danh sách Sản phẩm')}
      ${stepRow(8, 'Tùy chọn: click_id còn sau 24 giờ', ST.ok('Đạt'), 'Kiểm lại 29/11 15:52')}
    </tbody></table>
  </section>
</div>`;

  out.push({
    id: 'M04', html: screen('M04', 'Kiểm tra tích hợp', 'FR-107, FR-104, FR-105, FR-102, S-I3, UJ-9', 'Tú xem kết quả của mọi Nhà bán trực tiếp, lưu theo ngày, Bộ kết nối, phiên bản plugin. Mỗi bước đạt / không đạt kèm lý do và gợi ý sửa, hoặc "không áp dụng". Định kỳ không đạt thì hạn khắc phục 14 ngày; 7 ngày có click mà không có postback thì cảnh báo "tích hợp có thể đã hỏng".',
      frame({ cap: ['MT·a', 'Tổng quan mọi Nhà bán · Tú, 16/12'], url: 'mang-truc-tiep/kiem-tra-tich-hop', role: 'NB', active: 'M04', crumbs: ['Mạng trực tiếp', 'Kiểm tra tích hợp'], body: m04a })
      + frame({ id: 'M04-chi-tiet', cap: ['MT·b', 'Đặt Phòng Xanh · không đạt bước 2, 8 · còn 13 ngày khắc phục'], url: 'mang-truc-tiep/kiem-tra-tich-hop/dat-phong-xanh', role: 'NB', active: 'M04', crumbs: ['Mạng trực tiếp', 'Kiểm tra tích hợp', 'Đặt Phòng Xanh'], body: m04b })
      + frame({ id: 'M04-ma-nhung', cap: ['MT·c', 'Mã nhúng · bước 5 không áp dụng'], url: 'mang-truc-tiep/kiem-tra-tich-hop/hoc-anh-ngu-online', role: 'NB', active: 'M04', crumbs: ['Mạng trực tiếp', 'Kiểm tra tích hợp', 'Học Anh Ngữ Online'], body: m04c }),
      css('M04', `#M04 .tb td.wrap .s2{white-space:normal}#M04 .m4-steps .nm{white-space:normal}#M04 .m4-steps td:nth-child(2){width:230px}#M04 .m4-fix{display:flex;gap:6px;align-items:flex-start;margin-top:4px;color:var(--ink)}#M04 .m4-fix svg{flex:none;margin-top:2px;color:var(--primary)}`))
  });

  // =====================================================================
  // M05 · Hồ sơ Sale (S-I4)
  // =====================================================================
  const svRows = [
    // [lớp, họ tên, Tên hiển thị, loại, kênh, Số định danh, cờ, gửi]
    ['sel', 'Phan Minh Khôi', 'Khôi Review', 'Cá nhân', 'TikTok @khoireview', '••••••••5208', flg('Trùng TK nhận tiền', 'bank', 'd'), '15/12 21:04'],
    ['', 'Ngô Bảo Ngọc', 'Ngọc Săn Sale', 'Cá nhân', 'Nhóm Zalo · 2.000 người', '<span class="mute">Chưa khai</span>', flg('Trùng SĐT Thành viên khác', 'phone', 'd'), '15/12 18:30'],
    ['', 'Hộ kinh doanh Quà Quê Hà Giang', 'Quà Quê HG', 'Hộ kinh doanh', 'Website quaquehg.vn', '••••••2290', flg('Kênh giống trang coupon', 'ticket', 'w'), '14/12 09:12'],
    ['', 'Đinh Thu Trang', 'Trang Mẹ Bỉm', 'Cá nhân', 'Facebook nhóm', '••••••••7714', flg('Thiết bị dùng chung', 'device', 'w'), '13/12 22:47'],
  ];
  const svTr = svRows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk" href="#"><span class="nm">${r[1]}</span></a><span class="s2">Tên hiển thị: ${r[2]}</span></td>
<td><span class="nw">${r[3]}</span><span class="s2 nw">${r[4]}</span></td><td><span class="masked nw">${r[5]}</span><span class="s2">Gửi ${r[7]}</span></td><td><div class="flgs">${r[6]}</div></td></tr>`).join('');
  const m05a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Hồ sơ Sale</h1>
    <p class="sub"><span>${I('check')}Không cờ thì tự duyệt</span><span>${I('flag')}Có cờ chờ bạn duyệt tay</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <nav class="utabs"><a class="on" href="#">Chờ duyệt <span class="n">4</span></a><a href="#M05-vy">Đã duyệt <span class="n">126</span></a><a href="#">Bị từ chối <span class="n">3</span></a><a href="#">Tạm khóa <span class="n">2</span></a><a href="#">Khóa vĩnh viễn <span class="n">0</span></a><a href="#">Đã đóng <span class="n">5</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Họ tên, Tên hiển thị, SĐT</span>
    <span class="fsel"><small>Loại Sale</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Cờ</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">4 hồ sơ có cờ</span>
  </div>
  <div class="g-2-1">
    <section class="pn">
      <table class="tb">
        <thead><tr><th>Sale</th><th>Loại · kênh</th><th>Số định danh · gửi</th><th>Cờ</th></tr></thead>
        <tbody>${svTr}</tbody>
      </table>
      <div class="pn-f">${I('eye-off', 's16')}<span>Số định danh luôn che với Quản lý Nhà bán trực tiếp</span></div>
    </section>
    <section class="pn m5-side"><div class="pn-h"><h2>Phan Minh Khôi</h2><span class="sp"></span>${ST.wait('Chờ duyệt')}</div>
      <div class="pn-b mx-stack">
        ${kv([['Tên hiển thị', 'Khôi Review'], ['Loại Sale', 'Cá nhân'], ['Kênh bán hàng', 'TikTok · @khoireview'], ['SĐT', '<span class="masked">09•• ••• 482</span>'], ['Số định danh', '<span class="masked">••••••••5208</span> · CCCD'], ['TK nhận tiền', '<span class="masked">MB •••• 7710</span> · TK riêng'], ['Thành viên từ', '03/2026 · 14 đơn hoàn tiền']])}
        <ul class="chk2">
          <li class="d">${I('bank')}<span>TK nhận tiền trùng Sale Hồ Gia Bảo<small>Hồ Gia Bảo Tạm khóa 15/12 · đăng Mã sale lên trang coupon · cờ chặn chi Sổ hoa hồng sale</small></span></li>
          <li>${I('check')}<span>SĐT, Số định danh không trùng</span></li>
          <li>${I('check')}<span>Bạn không khai liên quan Sale này</span></li>
        </ul>
        <div class="cfld"><label>Hạng sale khi duyệt</label><span class="cin"><span class="tx">Mới · mặc định</span>${I('chev-d')}</span><span class="h">Chọn hạng khác Phí với Mới thì cần duyệt cấu hình tài chính</span></div>
      </div>
      <div class="pn-f"><span class="mute" style="flex:1">Duyệt vẫn giữ cờ</span><a class="btn sm danger" href="#">${I('x')}Từ chối…</a><a class="btn sm" href="#">${I('check')}Duyệt</a></div>
    </section>
  </div>
</div>`;

  const m05page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trần Thảo Vy ${ST.ok('Đã duyệt')}</h1>
    <p class="sub"><span>${I('user')}Sale cá nhân · Tên hiển thị "Vy"</span><span>${I('star')}Hạng Bạc</span><span>${I('check')}Tự duyệt 05/11/2026 · không cờ</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Sổ hoa hồng sale</a><a class="btn sec" href="#U03">${I('msg')}Khiếu nại <b>1</b></a></div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hồ sơ</h2><span class="sp"></span><span class="mute">Sale tự khai</span></div><div class="pn-b">
        ${kv([['Họ tên', 'Trần Thảo Vy'], ['SĐT · email', '<span class="masked">09•• ••• 517</span> · <span class="masked">vy•••@gmail.com</span>'], ['Tên hiển thị', 'Vy'], ['Loại Sale', 'Cá nhân'], ['Số định danh', `<span class="masked">••••••••4521</span> · CCCD · khai 28/11 <span class="mute">· vai trò bạn không có Quyền xem đầy đủ</span>`], ['TK nhận tiền', '<span class="masked">Vietcombank •••• 6789</span> · dùng TK Thành viên'], ['eKYC', '<span class="mute">Chưa dùng · công tắc eKYC Sale đang tắt</span>'], ['Hợp đồng lao động / tiền công', 'Không · Kế toán đặt']])}
      </div></section>
      <div class="g-2">
        <section class="pn"><div class="pn-h"><h2>Kênh bán hàng</h2></div>
          <table class="tb"><tbody>
            <tr><td><span class="nm">Facebook</span><span class="s2">Vy Trà Xanh</span></td></tr>
            <tr><td><span class="nm">TikTok</span><span class="s2">@vytraxanh</span></td></tr>
          </tbody></table>
        </section>
        <section class="pn"><div class="pn-h"><h2>${I('store')}Nhà bán thấy</h2></div><div class="pn-b">
          <div class="m5-card"><b>Vy</b><span>Facebook · Vy Trà Xanh</span><span>TikTok · @vytraxanh</span></div>
          <p class="mute" style="font-size:13px;margin-top:8px">Không thấy họ tên, SĐT, Số định danh, TK</p>
        </div></section>
      </div>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('star')}Hạng & tham gia</h2></div><div class="pn-b">
        ${kv([['Hạng sale', 'Bạc · Tú gán 20/11'], ['Chiến dịch', 'Quà Tết 2027 · Mã sale VY50'], ['Đơn Đã duyệt · 60 ngày', '38 · hủy 4%']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Chặn & cờ</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không có cờ chặn chi</span></li>
          <li class="w">${I('scale')}<span>1 đơn đang tranh chấp<small>TMA10482 · 50.000đ về chờ</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Tạm khóa: Sale không lấy link mới, Link sale cũ ngừng tính Hoa hồng gốc, chặn Sổ hoa hồng sale</span>
  <a class="btn danger" href="#">${I('lock')}Tạm khóa…</a><a class="btn sec" href="#">Đề xuất khóa vĩnh viễn…</a><a class="btn" href="#M05-vy">${I('star')}Đổi Hạng sale</a></div>`;

  const rk = (on, name, fee, note) => `<label class="m5-rk${on ? ' on' : ''}"><span class="m5-rd"></span><span class="m5-rn"><b>${name}</b><small>${note}</small></span><span class="num">${fee}</span></label>`;
  const m05b = m05page + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Đổi Hạng sale">
  <div class="dlg-h"><h2>${I('star')}Đổi Hạng sale · Vy</h2><a class="icbtn" href="#M05-vy" aria-label="Đóng">${I('close')}</a></div>
  <div class="mx-stack">
    <div class="cfld"><label>Hạng mới · Phí dịch vụ trên đơn của Sale</label>
      <div class="m5-rks">
        ${rk(0, 'Mới', '20% Hoa hồng gốc', 'Mặc định')}
        ${rk(0, 'Bạc', '20% Hoa hồng gốc', 'Đang dùng')}
        ${rk(1, 'Vàng', '15% Hoa hồng gốc', 'Chính sách phí v2 · quy tắc theo Hạng sale')}
      </div></div>
    <div class="cn w" style="margin:0">${I('alert')}<div class="t"><b>Bạc và Vàng khác Phí:</b> đây là thay đổi cấu hình tài chính, cần người có Quyền duyệt cấu hình tài chính. Hiệu lực từ lúc duyệt, không áp ngược.</div></div>
    <div class="cfld"><label>Lý do · bắt buộc</label><span class="cin ta focus"><span class="tx">38 đơn Đã duyệt trong 60 ngày, tỉ lệ hủy 4%.</span></span></div>
  </div>
  <div class="btns2" style="margin-top:16px"><a class="btn sec" href="#M05-vy">Hủy</a><a class="btn" href="#">${I('send')}Gửi duyệt</a></div>
</div>`;

  // MT·c — Hà (Kế toán) kiểm MST
  const m05c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Bếp Nhà Sóc ${ST.wait('Chờ kiểm MST')}</h1>
    <p class="sub"><span>${I('store')}Sale hộ kinh doanh · Tên hiển thị "Bếp Nhà Sóc"</span><span>${I('check')}Hồ sơ Sale Đã duyệt 10/12</span><span>${I('ledger')}Sổ hoa hồng sale 1.480.000đ</span></p></div></div>
  ${flow([['done', 'Khai · Sale', 'Cổng Sale · 09/12'], ['done', 'Duyệt hồ sơ', 'Tự duyệt · 10/12'], ['now', 'Kiểm MST · Bạn', 'Kế toán · tra cứu công khai'], ['', 'Áp Loại người nhận', 'Hệ thống · Sale hộ kinh doanh']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Sale khai</h2></div><div class="pn-b">
        ${kv([['Tên hộ kinh doanh', 'Hộ kinh doanh Bếp Nhà Sóc'], ['Mã số thuế', `<span class="mono">8317204931</span> <span class="flg">${I('eye')}Đang hiện · ghi Nhật ký 10:14</span> <a class="btn sm txt" href="#">${I('eye-off')}Che</a>`], ['Địa chỉ', 'Phường Tân Định, TP. Hồ Chí Minh'], ['TK nhận tiền', '<span class="masked">ACB •••• 3390</span> · HKD BEP NHA SOC'], ['Kênh bán hàng', 'Facebook · Bếp Nhà Sóc']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('search-doc')}Kết quả tra cứu công khai</h2><span class="sp"></span><span class="mute">Bạn tra 16/12 10:16</span></div><div class="pn-b mx-stack">
        ${kv([['Tên người nộp thuế', '<span class="mono">HỘ KINH DOANH BẾP NHÀ SÓC</span>'], ['Tình trạng', 'Đang hoạt động'], ['Địa chỉ', 'Khớp phường, tỉnh đã khai']])}
        <div class="cfld"><label>Kết quả kiểm</label><span class="seg2"><span class="on">${I('check')}Khớp</span><span>Không khớp</span><span>Không tra được</span></span></div>
        <div class="cfld"><label>Ảnh chụp kết quả · bắt buộc</label><span class="cin ok">${I('img')}<span class="tx">tra-cuu-mst-1612.png · 182 KB</span>${I('check')}</span></div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Thuộc tính thuế</h2></div><div class="pn-b mx-stack">
        <div class="m5-tg"><span><b>Có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống</b><small>Sale không tự khai · bật thì áp mẫu thuế 10% cho khoản từ 5 triệu đồng/lần</small></span><span class="tgl off" role="switch" aria-checked="false" aria-label="Có hợp đồng lao động hoặc quan hệ tiền công"></span></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Loại người nhận</h2></div><div class="pn-b">
        ${kv([['Đang áp', 'Sale cá nhân · chưa kiểm MST'], ['Sau xác nhận', '<b>Sale hộ kinh doanh</b> · Chính sách thuế v1'], ['Áp từ', 'Yêu cầu chi trả chưa xác minh']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không khai liên quan Sale này</span></li>
          <li class="i">${I('history')}<span>Mỗi lần xem mã số thuế đầy đủ ghi Nhật ký</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Không khớp thì giữ Loại người nhận Sale cá nhân, Sale nhận yêu cầu sửa</span>
  <a class="btn danger" href="#">${I('x')}Không khớp…</a><a class="btn" href="#">${I('check')}Xác nhận MST</a></div>`;

  out.push({
    id: 'M05', html: screen('M05', 'Hồ sơ Sale', 'FR-100, FR-70, FR-96, FR-72, S-I4, UJ-10', 'Hồ sơ không cờ tự duyệt; có cờ thì Tú duyệt tay và gán Hạng sale. Đổi sang hạng khác Phí cần người có Quyền duyệt cấu hình tài chính. Số định danh luôn che với Tú; Nhà bán chỉ thấy Tên hiển thị và kênh. Kế toán kiểm mã số thuế Sale hộ kinh doanh, doanh nghiệp và đặt thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công".',
      frame({ cap: ['MT·a', 'Hàng chờ duyệt hồ sơ có cờ · Tú, 16/12'], url: 'mang-truc-tiep/sale?trang-thai=cho-duyet', role: 'NB', active: 'M05', crumbs: ['Mạng trực tiếp', 'Hồ sơ Sale'], body: m05a })
      + frame({ id: 'M05-vy', cap: ['MT·b', 'Hồ sơ Vy · đổi Hạng Bạc → Vàng khác Phí nên gửi duyệt'], url: 'mang-truc-tiep/sale/tran-thao-vy', role: 'NB', active: 'M05', crumbs: ['Mạng trực tiếp', 'Hồ sơ Sale', 'Trần Thảo Vy'], body: m05b })
      + frame({ cap: ['MT·c', 'Hà (Kế toán) kiểm mã số thuế Sale hộ kinh doanh'], url: 'viec-cua-toi/kiem-mst/bep-nha-soc', role: 'KT', active: 'Q02', crumbs: ['Việc của tôi', 'Kiểm MST Sale', 'Bếp Nhà Sóc'], body: m05c }),
      css('M05', `
#M05 .m5-card{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:10px;background:var(--base);font-size:13px;color:var(--ink2)}
#M05 .m5-card b{font-size:15px;color:var(--ink)}
#M05 .m5-rks{display:flex;flex-direction:column;gap:8px}
#M05 .m5-rk{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair);font-size:14px}
#M05 .m5-rk.on{box-shadow:inset 0 0 0 2px var(--primary);background:var(--ptint)}
#M05 .m5-rd{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--ink2);flex:none}
#M05 .m5-rk.on .m5-rd{box-shadow:inset 0 0 0 5px var(--primary)}
#M05 .m5-rn{flex:1;min-width:0;display:flex;flex-direction:column}
#M05 .m5-rn small{color:var(--ink2);font-size:13px}
#M05 .m5-tg{display:flex;gap:16px;align-items:flex-start;justify-content:space-between}
#M05 .m5-tg b{display:block;font-weight:600;font-size:14px;line-height:1.4}
#M05 .m5-tg small{display:block;color:var(--ink2);font-size:13px;margin-top:4px}
#M05 .m5-tg .tgl{flex:none}
#M05 .dlg{top:72px}
#M05 .m5-side .kv{grid-template-columns:116px minmax(0,1fr)}
`))
  });

  return out;
};
