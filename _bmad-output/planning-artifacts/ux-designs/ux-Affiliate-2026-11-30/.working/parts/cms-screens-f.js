// Màn CMS nhóm F · Rủi ro (F01–F04) + Y06 Chính sách giới thiệu + Y08 Chính sách thuế.
// Nguồn: extract-cms.md Khu vực H (S-H1…S-H4), S-F4, S-F6; PRD FR-33, FR-70…FR-72, FR-96, FR-100, FR-116.
// Ngày "hôm nay" 16/12/2026 (Thứ Tư). Mã cảnh báo CB-MMDD-nnn. Mã phiên bản GT- (giới thiệu), TH- (thuế).
// Câu chuyện chung:
//   Đỗ Mai Anh (YC-2612-00423, 52.000đ, TPBank •••• 7781): Điểm rủi ro 62 = trùng thiết bị +45, cùng dải IP +17, với anh Đỗ Quang Huy (người giới thiệu).
//   Phan Quốc Bảo: khai MB •••• 2201 (Tài khoản của Trần Minh Quang, khai trước 28/11) ngày 14/12 → Chặn chi 15/12 09:12, hạn 18/12 09:12.
//   Sale Đinh Gia Huy: trùng Số định danh với Sale khác (Chặn chi) + đơn TMA10511 CTC 3 giây → tạm khóa 16/12 → đề xuất khóa vĩnh viễn.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  const scope = (id, css) => css.replace(/&/g, '#' + id);

  // ---------- CSS dùng chung cho nhóm (mỗi màn tự gắn tiền tố #MÃ) ----------
  const BASE = `
& .tg{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:6px;background:var(--field);font-size:13px;white-space:nowrap}
& .tg small{color:var(--ink2);font-size:13px}
& .tg b{font-weight:600}
& .tgs{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}
& .flg.ok{color:var(--of)}
& .cin.ta{height:auto;min-height:76px;align-items:flex-start;padding:8px 10px}
& .cin.ta .tx{white-space:normal}
& .cin .u{color:var(--ink2);font-weight:600}
& .cin.warn{box-shadow:inset 0 0 0 1.5px var(--pf)}
& .cfld .h.warn{color:var(--pf)}
& .fg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px}
& .fg3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px}
& .fg4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 16px}
& .shd{font-size:13px;font-weight:600;color:var(--ink2);margin:18px 0 10px;padding-top:16px;border-top:1px solid var(--hair)}
& .shd:first-child{margin-top:0;padding-top:0;border-top:0}
& .f-dd{color:var(--df);font-weight:600}
& .f-dw{color:var(--pf);font-weight:600}
& .f-ok{color:var(--of)}
& .kpi .v{font-size:22px}
& .kpi .d b{color:var(--ink);font-weight:600}
& .rl{display:flex;flex-direction:column;gap:10px}
& .rl li{display:flex;gap:10px;align-items:flex-start}
& .rl li>svg{width:18px;height:18px;color:var(--ink2);margin-top:1px;flex:none}
& .rl li small{display:block;font-size:13px;color:var(--ink2)}
& .rl li.d>svg{color:var(--df)}
& .ex{background:var(--base);border-radius:8px;padding:10px 12px;font-size:13px;display:flex;flex-direction:column;gap:2px;color:var(--ink2)}
& .ex b{color:var(--ink);font-weight:600}
& .meter{height:10px;border-radius:5px;background:var(--field);overflow:hidden}
& .meter i{display:block;height:100%;background:var(--primary);border-radius:5px}
& .meter.w i{background:var(--pf)}
& .mlab{display:flex;justify-content:space-between;font-size:13px;color:var(--ink2);margin-top:6px}
& .dlg .kv{grid-template-columns:140px minmax(0,1fr);margin-bottom:16px}
& .dlg>.cfld{margin-bottom:16px}
& .dlg>.cn{margin-bottom:20px}
& .cfld .seg2{align-self:flex-start}
& .seg2 span.dis{color:var(--ink2);opacity:.55}
& .seg2 span.dis svg{width:14px;height:14px}
& .tb .s2.w{color:var(--pf)}
& .tb .s2.d{color:var(--df)}
& .tb td .seg2{white-space:nowrap}
& .dlg .rl li{min-height:0;border-top:0;align-items:flex-start}
`;

  // ---------- Trợ giúp ----------
  const tg = (k, v) => `<span class="tg"><small>${k}</small><b>${v}</b></span>`;
  const sel = (label, val, cls = '', hint = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${val === null ? '<span class="ph2">Chọn</span>' : `<span class="tx">${val}</span>`}${I('chev-d')}</span>${hint}</div>`;
  const inp = (label, val, cls = '', hint = '', icon = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${icon ? I(icon) : ''}${val}</span>${hint}</div>`;
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s${s[0] ? ' ' + s[0] : ''}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const MD = (n) => `<span class="chip mk-direct">${n}</span>`;
  const AS = {
    new: `<span class="cst wait">${I('clock')}Mới</span>`,
    view: `<span class="cst info">${I('eye')}Đang xem</span>`,
    ok: `<span class="cst ok">${I('check')}Đã gỡ cờ</span>`,
    bad: `<span class="cst bad">${I('x')}Xác nhận gian lận</span>`,
  };
  const LV = {
    block: `<span class="flg d">${I('lock')}Chặn chi</span>`,
    score: (n) => `<span class="flg w">${I('flag')}Điểm rủi ro ${n}</span>`,
    order: `<span class="flg d">${I('flag')}Đơn Bị gắn cờ</span>`,
    locked: `<span class="flg w">${I('lock')}Đơn đã khóa</span>`,
  };

  // =====================================================================
  // F01 · Cảnh báo gian lận — hàng đợi kèm bằng chứng
  // =====================================================================
  const q = [
    // [lớp, mã, lúc, đối tượng, loại, nguồn, quy tắc, mức, bằng chứng, hạn, phụ hạn, trạng thái, phụ trạng thái]
    ['', 'CB-1211-003', '11/12 15:40', 'Ngô Thị Hạnh', 'Thành viên', 'Tài khoản liên kết', 'Trùng số điện thoại', LV.block, 'SĐT trùng Thành viên Ngô Văn Khải', '<span class="f-dd">Hôm nay 15:40</span>', 'Quá hạn báo Owner', AS.view, 'Bạn · từ 09:20'],
    ['', 'CB-1215-009', '15/12 09:12', 'Phan Quốc Bảo', 'Thành viên', 'Tài khoản liên kết', 'Trùng Tài khoản nhận tiền', LV.block, 'MB •••• 2201 · Trần Minh Quang khai trước', '<span class="f-dw">18/12 09:12</span>', 'Còn 2 ngày làm việc', AS.new, ''],
    ['', 'CB-1216-002', '16/12 02:10', 'Đinh Gia Huy', 'Sale cá nhân', 'Quy tắc Mạng trực tiếp', 'Trùng danh tính', LV.block, 'Số định danh trùng Hồ sơ Sale khác', '21/12 02:10', 'Còn 3 ngày làm việc', AS.new, ''],
    ['sel', 'CB-1216-014', '16/12 08:05', 'Đỗ Mai Anh', 'Thành viên', 'Tài khoản liên kết', 'Trùng thiết bị', LV.score(62), 'Cùng thiết bị, cùng dải IP với người giới thiệu', '<span class="mute">—</span>', 'Không chặn chi', AS.new, ''],
    ['', 'CB-1216-012', '16/12 06:00', 'Hồ Văn Tài', 'Thành viên', 'Quy tắc bất thường', 'Hơn 10 đơn trong ngày', LV.score(35), '14 đơn ngày 15/12 · 11 đơn Shopee', '<span class="mute">—</span>', 'Không chặn chi', AS.new, ''],
    ['', 'CB-1215-006', '15/12 22:47', `<span class="mono">TMA10511</span>`, 'Đơn · Sale Đinh Gia Huy', 'Quy tắc Mạng trực tiếp', 'CTC dưới 5 giây', LV.order, 'CTC 3 giây · lượt click qua proxy', '<span class="mute">—</span>', 'Chưa sinh Hoa hồng sale', AS.view, 'Bạn · từ 08:40'],
    ['', 'CB-1214-004', '14/12 10:20', `<span class="mono">2410 3381 0042</span>`, 'Đơn · Thành viên Lý Thanh Tùng', 'Đơn kênh gắn cờ', 'Shopee gắn cờ', LV.order, 'Chờ Shopee gỡ hoặc hủy', '<span class="mute">—</span>', 'Chưa có Bút toán khả dụng', AS.new, ''],
    ['', 'CB-1213-001', '13/12 16:30', `<span class="mono">HAN-30977</span>`, 'Đơn · Sale Mạc Thu Trang', 'Nhà bán báo nghi gian lận', 'Học Anh Ngữ Online', LV.locked, 'Học viên chưa vào buổi nào', '<span class="mute">—</span>', 'Đơn đã khóa 06/12', AS.new, ''],
  ];
  const qTr = q.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk mono" href="#${r[1] === 'CB-1215-009' ? 'F02-chan-chi' : r[1] === 'CB-1215-006' ? 'F01-don' : 'F02'}">${r[1]}</a><span class="s2">${r[2]}</span></td>
<td><span class="nm">${r[3]}</span><span class="s2">${r[4]}</span></td><td><span class="nm" style="font-weight:400">${r[5]}</span><span class="s2">${r[6]}</span></td>
<td><div class="flgs">${r[7]}</div></td><td>${r[8]}</td><td class="nw">${r[9]}<span class="s2">${r[10]}</span></td><td class="w0">${r[11]}${r[12] ? `<span class="s2">${r[12]}</span>` : ''}</td></tr>`).join('');

  const f01head = (tabs) => `<div class="pg-h"><div class="t"><h1>Cảnh báo gian lận</h1>
    <p class="sub"><span>${I('cal')}Thứ Tư, 16/12/2026</span><span>${I('clock')}Cờ chặn chi: hạn 3 ngày làm việc, quá hạn báo Owner</span></p></div>
    <div class="acts"><a class="btn sec" href="#F03">${I('sliders')}Quy tắc</a><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  ${tabs}`;
  const f01tabs = `<nav class="utabs"><a class="on" href="#F01">Cần xử lý <span class="n">8</span></a><a href="#">Đã gỡ cờ <span class="n">41</span></a><a href="#">Xác nhận gian lận <span class="n">12</span></a><a href="#">Tất cả <span class="n">61</span></a></nav>`;

  const f01a = `<div class="cbd">
  ${f01head(`<div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi hi"><span class="l">Cần xử lý</span><div class="v">8</div><div class="d">Mới 6 · Đang xem 2</div></div>
    <div class="kpi"><span class="l">${I('lock', 's16')}Cờ chặn chi</span><div class="v">3</div><div class="d"><b>1 hạn hôm nay</b> · quá hạn báo Owner</div></div>
    <div class="kpi"><span class="l">${I('flag', 's16')}Chấm điểm rủi ro</span><div class="v">2</div><div class="d">Không chặn chi · bỏ Thưởng giới thiệu giữa tài khoản liên quan</div></div>
    <div class="kpi"><span class="l">${I('receipt', 's16')}Đơn chờ kết luận</span><div class="v">3</div><div class="d">2 Bị gắn cờ · 1 đơn đã khóa do Nhà bán báo</div></div>
  </div>
  ${f01tabs}`)}
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã cảnh báo, tên, mã đơn</span>
    <span class="fsel"><small>Nguồn</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Mức</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Đối tượng</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Mạng</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt">8 cảnh báo · sắp theo hạn</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Cảnh báo</th><th>Đối tượng</th><th>Nguồn · quy tắc</th><th>Mức</th><th>Bằng chứng chính</th><th>Hạn xử lý</th><th>Trạng thái</th></tr></thead>
      <tbody>${qTr}</tbody>
    </table>
    <div class="pn-f">${I('store', 's16')}<span>Quy tắc phía Nhà bán do Quản lý Nhà bán trực tiếp rà · 2 cảnh báo ở hàng đợi của Tú Hoàng</span><span class="sp" style="flex:1"></span><span class="num">1–8 / 8</span></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('info', 's16')}Cảnh báo không tự khóa tài khoản, trừ quy tắc bật "Tự khóa". Mở một dòng để xem đủ bằng chứng.</p>
</div>`;

  // F01 · MT·b — xem bằng chứng đơn Mạng trực tiếp ngay trong hàng đợi
  const ql = [
    ['lock', 'Ngô Thị Hạnh', 'CB-1211-003 · Trùng SĐT · <b class="f-dd">hạn hôm nay</b>', ''],
    ['lock', 'Phan Quốc Bảo', 'CB-1215-009 · Trùng TK · hạn 18/12', ''],
    ['lock', 'Đinh Gia Huy', 'CB-1216-002 · Trùng danh tính · hạn 21/12', ''],
    ['flag', 'Đỗ Mai Anh', 'CB-1216-014 · Điểm rủi ro 62', '', ''],
    ['flag', 'Hồ Văn Tài', 'CB-1216-012 · Điểm rủi ro 35', '', ''],
    ['receipt', 'Đơn TMA10511', 'CB-1215-006 · CTC 3 giây', '', 'on'],
    ['receipt', 'Đơn 2410 3381 0042', 'CB-1214-004 · Shopee gắn cờ', '', ''],
    ['receipt', 'Đơn HAN-30977', 'CB-1213-001 · Nhà bán báo', '', ''],
  ].map(r => `<a class="qrow${r[4] ? ' on' : ''}" href="#"><span class="ic">${I(r[0])}</span><span class="t"><b>${r[1]}</b><small>${r[2]}</small></span>${r[3]}${I('chev', 'chev')}</a>`).join('');
  const f01b = `<div class="cbd">
  ${f01head(f01tabs)}
  <div class="f1-split">
    <section class="pn f1-list">${ql}</section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('receipt')}Đơn <span class="mono">TMA10511</span></h2>${MD('Trà Mộc An')}<span class="sp"></span>${LV.order}${AS.view}</div>
        <div class="pn-b"><div class="f1-kv2">
          <dl class="kv"><dt>Cảnh báo</dt><dd class="mono">CB-1215-006</dd><dt>Quy tắc</dt><dd>CTC tối thiểu · dưới 5 giây gắn cờ đơn</dd><dt>Sản phẩm</dt><dd>Hộp trà ô long 500.000đ</dd><dt>Hoa hồng gốc</dt><dd class="num">50.000đ</dd></dl>
          <dl class="kv"><dt>Sale</dt><dd>Đinh Gia Huy · Link sale</dd><dt>Đặt đơn</dt><dd>15/12 22:47</dd><dt>Trạng thái đơn</dt><dd>Bị gắn cờ · chưa sinh Hoa hồng sale</dd><dt>Nhà bán thấy</dt><dd>"Đơn đang được rà" · không thấy lý do</dd></dl>
        </div></div></section>
      <section class="pn"><div class="pn-h"><h2>Bằng chứng · lượt click tới đơn</h2><span class="sp"></span><a class="more" href="#O02">${I('doc', 's16')} Postback nguyên bản</a></div>
        <table class="tb"><thead><tr><th>Mốc</th><th>Thời điểm</th><th>Chi tiết</th><th>Dấu hiệu</th></tr></thead><tbody>
          <tr><td><span class="nm">Lượt click</span><span class="s2 mono">clk_7f3a91c2</span></td><td class="nw num">15/12 22:47:08</td><td>IP 185.•••.•••.21 · Android<span class="s2">Nguồn truy cập: không có trang giới thiệu</span></td><td><div class="flgs"><span class="flg w">${I('globe')}Proxy, IP ẩn danh</span></div></td></tr>
          <tr><td><span class="nm">Đơn tạo</span><span class="s2">event_time từ Nhà bán</span></td><td class="nw num">15/12 22:47:11</td><td>Postback nhận 22:47:12 · Mã sale không dùng</td><td><span class="mute">—</span></td></tr>
          <tr class="tot"><td>CTC</td><td class="num">3 giây</td><td>Từ lượt click tới đơn</td><td><div class="flgs"><span class="flg d">${I('clock')}Dưới 5 giây</span></div></td></tr>
        </tbody></table></section>
      <div class="g-2">
        <section class="pn"><div class="pn-h"><h2>Sale Đinh Gia Huy · 30 ngày</h2></div><div class="pn-b">
          <dl class="kv num"><dt>Lượt click</dt><dd>41 · 6 qua proxy</dd><dt>Đơn · CVR</dt><dd>4 · <b class="f-dd">9,8%</b> <span class="mute">chuẩn mạng xã hội 3%</span></dd><dt>CTC dưới 15 giây</dt><dd>3 đơn · đã cộng điểm</dd><dt>Điểm rủi ro Sale</dt><dd><b>48</b></dd><dt>Cảnh báo khác</dt><dd><a class="lk mono" href="#F01">CB-1216-002</a> · Chặn chi</dd></dl>
        </div></section>
        <section class="pn"><div class="pn-h"><h2>Kết luận</h2></div><div class="pn-b">
          <ul class="rl"><li>${I('check')}<span>Gỡ cờ đơn<small>Đơn về Chờ duyệt · Mạng trực tiếp: bạn gỡ, không cần kênh</small></span></li>
          <li class="d">${I('x')}<span>Xác nhận gian lận<small>Đơn sang Đã hủy · không sinh Hoa hồng sale · báo Sale và Nhà bán</small></span></li>
          <li>${I('lock')}<span>Khóa Sale tách riêng<small>Ở Khóa Thành viên / Sale, kèm lý do</small></span></li></ul>
        </div></section>
      </div>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Kết luận ghi Nhật ký kiểm toán kèm bằng chứng đã xem</span><a class="btn danger" href="#">${I('x')}Xác nhận gian lận…</a><a class="btn sec" href="#F04">${I('lock')}Tạm khóa Sale…</a><a class="btn" href="#">${I('check')}Gỡ cờ đơn</a></div>`;

  out.push({
    id: 'F01', html: screen('F01', 'Cảnh báo gian lận', 'FR-70, FR-71, FR-116, FR-21, FR-106', 'Minh Anh (Kiểm soát rủi ro) mở hàng đợi sáng 16/12. Năm nguồn chung một hàng đợi, sắp theo hạn: cờ chặn chi có hạn 3 ngày làm việc, chấm điểm không có hạn. Mỗi dòng có bằng chứng chính; mở ra thấy đủ lượt click, CTC, nguồn truy cập.',
      frame({ cap: ['MT·a', 'Hàng đợi · 16/12/2026 09:30'], url: 'rui-ro/canh-bao', role: 'RR', active: 'F01', crumbs: ['Rủi ro', 'Cảnh báo gian lận'], body: f01a })
      + frame({ cap: ['MT·b', 'Bằng chứng đơn Mạng trực tiếp · CTC 3 giây'], url: 'rui-ro/canh-bao/CB-1215-006', role: 'RR', active: 'F01', crumbs: ['Rủi ro', 'Cảnh báo gian lận', 'CB-1215-006'], body: f01b, id: 'F01-don' }),
      scope('F01', BASE + `
& .f1-split{display:grid;grid-template-columns:320px minmax(0,1fr);gap:16px;align-items:start}
& .f1-list .qrow.on{background:var(--ptint)}
& .f1-list .qrow.on .t b{color:var(--primary)}
& .f1-kv2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
& .f1-kv2 .kv{grid-template-columns:110px minmax(0,1fr)}
& .pn-h .cst{margin-left:6px}
`))
  });

  // =====================================================================
  // F02 · Chi tiết cảnh báo · cờ chặn chi
  // =====================================================================
  const f02a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">CB-1216-014</span>${AS.new}</h1>
    <p class="sub"><span>${I('user')}Đỗ Mai Anh · Thành viên</span><span>${I('users')}Tài khoản liên kết · trùng thiết bị</span><span>${I('flag')}Chấm điểm rủi ro · không chặn chi</span><span>${I('clock')}Phát hiện 16/12 08:05</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Xem Sổ</a><a class="btn sec" href="#">${I('history')}Lịch sử cờ</a></div></div>
  ${flow([['done', 'Phát hiện · Hệ thống', '16/12 08:05'], ['now', 'Xem xét · Bạn', 'Kiểm soát rủi ro'], ['', 'Kết luận · Bạn', 'Gỡ cờ, giữ, chặn chi hoặc khóa'], ['', 'Xác minh YC-2612-00423', 'Kế toán không phải tài khoản gỡ cờ']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Điểm rủi ro</h2><span class="sp"></span><span class="mute">Thang 0–100 · trọng số ở Quy tắc</span></div><div class="pn-b">
        <div class="f2-sc"><div class="f2-big"><b>62</b><small>/100</small></div><div style="flex:1"><div class="meter w" role="img" aria-label="Điểm rủi ro 62 trên 100"><i style="width:62%"></i></div><div class="mlab"><span>0</span><span>Chấm điểm không chặn chi</span><span>100</span></div></div></div>
        <table class="tb" style="margin-top:12px"><tbody>
          <tr><td><span class="nm">Trùng thiết bị</span><span class="s2">Samsung Galaxy A54 · mã thiết bị ••3f9c</span></td><td>Với Đỗ Quang Huy</td><td class="r num"><b>+45</b></td></tr>
          <tr><td><span class="nm">Cùng dải IP</span><span class="s2">113.161.42.0/24 · Hà Nội</span></td><td>Với Đỗ Quang Huy</td><td class="r num"><b>+17</b></td></tr>
          <tr><td><span class="nm" style="font-weight:400">Tên chủ tài khoản gần giống</span></td><td class="mute">Không khớp</td><td class="r num mute">0</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Cùng địa chỉ giao hàng</span></td><td class="mute">Kênh không báo</td><td class="r num mute">0</td></tr>
        </tbody></table>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Tài khoản liên kết</h2><span class="sp"></span><span class="mute">2 tài khoản</span></div>
        <table class="tb"><thead><tr><th>Thành viên</th><th>Đăng ký</th><th>Tài khoản nhận tiền</th><th>SĐT</th><th>Giới thiệu</th></tr></thead><tbody>
          <tr class="sel"><td><span class="nm">Đỗ Mai Anh</span><span class="s2">Đang xem</span></td><td class="nw">02/11/2026</td><td><span class="masked nw">TPBank •••• 7781</span><span class="s2 mono">DO MAI ANH</span></td><td class="nw">09•• ••• 517</td><td>Được Huy giới thiệu</td></tr>
          <tr><td><span class="nm">Đỗ Quang Huy</span><span class="s2">Thành viên từ 05/2026</span></td><td class="nw">14/05/2026</td><td><span class="masked nw">Vietcombank •••• 0458</span><span class="s2 mono">DO QUANG HUY</span></td><td class="nw">09•• ••• 204</td><td>Người giới thiệu</td></tr>
        </tbody></table>
        <div class="pn-f">${I('check', 's16')}<span>Không trùng Tài khoản nhận tiền hay SĐT nên không chặn chi</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Dấu vết thiết bị và mạng</h2><span class="sp"></span><span class="mute">30 ngày · 3 / 23 phiên</span></div>
        <table class="tb"><thead><tr><th>Thời điểm</th><th>Tài khoản</th><th>Thiết bị</th><th>IP</th><th>Hành động</th></tr></thead><tbody>
          <tr><td class="nw num">15/12 21:14</td><td>Đỗ Mai Anh</td><td>A54 · ••3f9c</td><td class="mono">113.161.42.•••</td><td>Tạo Link hoàn tiền Shopee</td></tr>
          <tr><td class="nw num">15/12 20:52</td><td>Đỗ Quang Huy</td><td>A54 · ••3f9c</td><td class="mono">113.161.42.•••</td><td>Đăng nhập</td></tr>
          <tr><td class="nw num">02/11 19:30</td><td>Đỗ Mai Anh</td><td>A54 · ••3f9c</td><td class="mono">113.161.42.•••</td><td>Đăng ký bằng mã giới thiệu của Huy</td></tr>
        </tbody></table></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Đỗ Mai Anh</h2><span class="sp"></span><span class="cst ok">${I('check')}Hoạt động</span></div><div class="pn-b">
        <dl class="kv num"><dt>Sổ hoàn tiền</dt><dd>Khả dụng 0đ · 52.000đ đã vào yêu cầu</dd><dt>Yêu cầu kỳ 12</dt><dd><a class="lk mono" href="#P03">YC-2612-00423</a> · 52.000đ · Mới, chưa ai nhận</dd><dt>Cờ khác</dt><dd>Không</dd><dt>Khiếu nại</dt><dd>Không</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Cờ này đang làm gì</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không chặn chi<small>YC-2612-00423 vẫn ở hàng đợi xác minh, kèm nhãn điểm rủi ro</small></span></li>
          <li class="w">${I('gift')}<span>Bỏ Thưởng giới thiệu giữa hai tài khoản<small>20.000đ của Đỗ Quang Huy không sinh</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <dl class="kv"><dt>Liên quan tới bạn</dt><dd class="f-ok">Không · được xử lý</dd><dt>Nếu bạn gỡ cờ</dt><dd>Tài khoản minhanh.rr không xác minh YC-2612-00423</dd><dt>Người xác minh</dt><dd>Kế toán khác, vd Hà Nguyễn</dd></dl>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Gỡ cờ thì tài khoản của bạn không xác minh Yêu cầu chi trả kế tiếp của Đỗ Mai Anh</span>
  <a class="btn danger" href="#F04">${I('lock')}Tạm khóa…</a><a class="btn sec" href="#F02-chan-chi">${I('flag')}Gắn cờ chặn chi…</a><a class="btn sec" href="#">Giữ cờ, đóng</a><a class="btn" href="#F02-go-co">${I('check')}Gỡ cờ…</a></div>`;

  const f02b = f02a + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Gỡ cờ">
  <div class="dlg-h"><h2>${I('check')}Gỡ cờ Đỗ Mai Anh?</h2><a class="icbtn" href="#F02" aria-label="Đóng">${I('close')}</a></div>
  <dl class="kv"><dt>Cờ</dt><dd>Điểm rủi ro 62 · trùng thiết bị, cùng dải IP</dd><dt>Sau khi gỡ</dt><dd>Nhãn rủi ro rời YC-2612-00423</dd><dt>Thưởng giới thiệu</dt><dd>Vẫn bỏ · hai tài khoản vẫn liên kết</dd></dl>
  <div class="cfld"><label>Lý do · ghi Nhật ký kiểm toán</label><span class="cin ta focus"><span class="tx">Hai anh em dùng chung điện thoại. Tài khoản nhận tiền, SĐT khác chủ; đơn giao hai địa chỉ khác nhau.</span></span></div>
  <div class="cn w">${I('lock')}<div class="t"><b>Tài khoản minhanh.rr sẽ không xác minh được YC-2612-00423 (52.000đ).</b> Yêu cầu ở lại hàng đợi cho Kế toán khác.</div></div>
  <div class="btns2"><a class="btn sec" href="#F02">Hủy</a><a class="btn" href="#">${I('check')}Gỡ cờ</a></div>
</div>`;

  const f02c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">CB-1215-009</span>${AS.new}${LV.block}</h1>
    <p class="sub"><span>${I('user')}Phan Quốc Bảo · Thành viên</span><span>${I('users')}Tài khoản liên kết · trùng Tài khoản nhận tiền</span><span>${I('clock')}Phát hiện 15/12 09:12</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Xem Sổ</a><a class="btn sec" href="#">${I('history')}Lịch sử cờ</a></div></div>
  ${flow([['done', 'Phát hiện · Hệ thống', '15/12 09:12'], ['done', 'Chặn chi · Hệ thống', 'Không tạo yêu cầu kỳ tháng 12'], ['now', 'Xem xét · Bạn', 'Hạn 18/12 09:12'], ['', 'Quá hạn', 'Báo Owner nếu chưa kết luận']])}
  <div class="cn w">${I('clock')}<div class="t"><b>Còn 2 ngày làm việc · hạn 18/12 09:12.</b> Chỉ tài khoản khai sau bị chặn; Trần Minh Quang khai trước, vẫn được chi.</div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>So sánh hai tài khoản</h2></div>
        <table class="tb"><thead><tr><th></th><th>Trần Minh Quang · khai trước</th><th>Phan Quốc Bảo · đang xem</th></tr></thead><tbody>
          <tr class="sel"><td><span class="nm">Tài khoản nhận tiền</span></td><td><span class="masked">MB •••• 2201</span></td><td><span class="masked">MB •••• 2201</span><div class="flgs" style="margin-top:4px"><span class="flg d">${I('lock')}Trùng</span></div></td></tr>
          <tr><td><span class="nm">Tên chủ tài khoản khai</span></td><td class="mono">TRAN MINH QUANG</td><td><span class="mono">TRAN MINH QUANG</span><span class="s2 d">Không phải tên của Bảo</span></td></tr>
          <tr><td><span class="nm">Ngày khai tài khoản</span></td><td>28/11/2026</td><td>14/12/2026</td></tr>
          <tr><td><span class="nm">Đăng ký</span></td><td>21/11/2026</td><td>13/12/2026</td></tr>
          <tr><td><span class="nm">SĐT</span></td><td>09•• ••• 662</td><td>08•• ••• 913</td></tr>
          <tr><td><span class="nm">Thiết bị</span></td><td>iPhone 13 · ••a1e0</td><td>iPhone 13 · ••a1e0<span class="s2 w">Trùng · +45 điểm</span></td></tr>
          <tr><td><span class="nm">Chi trả</span></td><td><a class="lk mono" href="#P03">YC-2612-00419</a> · 1.240.000đ<span class="s2">Giữ quyền chi trong lúc xem xét</span></td><td><b class="f-dd">Chặn</b><span class="s2">Không tạo yêu cầu kỳ tháng 12</span></td></tr>
        </tbody></table>
        <div class="pn-f">${I('eye-off', 's16')}<span>Số tài khoản che 4 số cuối · Xem đầy đủ ghi Nhật ký kiểm toán</span><span class="sp" style="flex:1"></span><a class="btn sm txt" href="#Q05">${I('eye')}Xem đầy đủ</a></div></section>
      <section class="pn"><div class="pn-h"><h2>Sổ bị chặn</h2><span class="sp"></span><span class="mute">Cờ trùng giữa hai Thành viên chặn cả hai Sổ</span></div>
        <table class="tb"><thead><tr><th>Sổ</th><th class="r">Khả dụng</th><th class="r">Chờ duyệt</th><th>Chặn</th></tr></thead><tbody>
          <tr><td>Sổ hoàn tiền</td><td class="r num">184.000đ</td><td class="r num">36.000đ</td><td><span class="flg d">${I('lock')}Chặn chi</span></td></tr>
          <tr><td>Sổ hoa hồng sale<span class="s2">Không có Hồ sơ Sale</span></td><td class="r mute">—</td><td class="r mute">—</td><td class="mute">Không áp dụng</td></tr>
        </tbody></table></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Trần Minh Quang</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không bị chặn chi<small>Khai trước · YC-2612-00419 ở hàng đợi của Hà</small></span></li>
          <li class="w">${I('flag')}<span>Điểm rủi ro 45<small>Trùng thiết bị với Bảo · không chặn chi</small></span></li>
        </ul>
      </div><div class="pn-f"><a class="btn sm sec" href="#F02">${I('flag')}Mở cảnh báo của Quang</a></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <dl class="kv"><dt>Liên quan tới bạn</dt><dd class="f-ok">Không · được xử lý</dd><dt>Nếu bạn gỡ cờ</dt><dd>Tài khoản này không xác minh yêu cầu kế tiếp của Bảo</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Nhật ký</h2></div>
        <div class="arow i">${I('lock')}<div class="t">Hệ thống gắn cờ chặn chi<small>Trùng MB •••• 2201 với Trần Minh Quang</small></div><span class="tm2">15/12 09:12</span></div>
        <div class="arow i">${I('bank')}<div class="t">Bảo khai Tài khoản nhận tiền</div><span class="tm2">14/12 22:31</span></div>
        <div class="arow i">${I('user')}<div class="t">Bảo đăng ký</div><span class="tm2">13/12 20:05</span></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('clock')}Hạn 18/12 09:12 · quá hạn báo Owner</span>
  <a class="btn sec" href="#F02-go-co">${I('check')}Gỡ cờ…</a><a class="btn danger" href="#F04-de-xuat">Đề xuất khóa vĩnh viễn…</a><a class="btn" href="#F04">${I('lock')}Tạm khóa…</a></div>`;

  out.push({
    id: 'F02', html: screen('F02', 'Chi tiết cảnh báo · cờ chặn chi', 'FR-70, FR-72, FR-39, FR-100, §4.2', 'Mai Anh: chấm điểm 62 vì dùng chung điện thoại với anh trai, người đã giới thiệu cô; không chặn chi. Gỡ cờ ghi lý do và để lại hệ quả tách quyền: tài khoản gỡ cờ không xác minh Yêu cầu chi trả kế tiếp của Thành viên đó. Bảo: cờ chặn chi vì khai Tài khoản nhận tiền của người khác; hạn 3 ngày làm việc.',
      frame({ cap: ['MT·a', 'Điểm rủi ro 62 · trùng thiết bị · Đỗ Mai Anh'], url: 'rui-ro/canh-bao/CB-1216-014', role: 'RR', active: 'F01', crumbs: ['Rủi ro', 'Cảnh báo gian lận', 'CB-1216-014'], body: f02a })
      + frame({ cap: ['MT·b', 'Gỡ cờ · lý do + hệ quả tách quyền'], url: 'rui-ro/canh-bao/CB-1216-014', role: 'RR', active: 'F01', crumbs: ['Rủi ro', 'Cảnh báo gian lận', 'CB-1216-014'], body: f02b, id: 'F02-go-co' })
      + frame({ cap: ['MT·c', 'Cờ chặn chi · trùng Tài khoản nhận tiền · còn 2 ngày làm việc'], url: 'rui-ro/canh-bao/CB-1215-009', role: 'RR', active: 'F01', crumbs: ['Rủi ro', 'Cảnh báo gian lận', 'CB-1215-009'], body: f02c, id: 'F02-chan-chi' }),
      scope('F02', BASE + `
& .f2-sc{display:flex;align-items:center;gap:20px}
& .f2-big{display:flex;align-items:baseline;gap:2px;flex:none}
& .f2-big b{font-size:40px;line-height:1;font-weight:700;color:var(--pf);font-variant-numeric:tabular-nums}
& .f2-big small{font-size:14px;color:var(--ink2)}
& .pg-h h1 .flg{margin-left:4px}
& .col .kv{grid-template-columns:128px minmax(0,1fr)}
`))
  });

  // =====================================================================
  // F03 · Quy tắc phát hiện
  // =====================================================================
  const r71 = [
    ['Nhiều đơn trong ngày', 'Hơn <b>10</b> Đơn ghi nhận/ngày/Thành viên', 'Cảnh báo, cộng điểm', 0, '', '9<span class="s2">7 gỡ cờ</span>'],
    ['Tỉ lệ hủy cao', 'Trên <b>50%</b>, từ <b>10</b> đơn trong <b>30</b> ngày', 'Cảnh báo', 0, '', '3'],
    ['Mua để bán lại', 'Từ <b>3</b> đơn cùng Sản phẩm, mỗi đơn từ <b>5.000.000đ</b>, trong <b>7</b> ngày', 'Cảnh báo', 0, '', '1'],
    ['Thưởng giới thiệu tăng vọt', 'Tháng gấp <b>3</b> lần trung bình <b>3</b> tháng trước', 'Cảnh báo', 0, '', '0'],
    ['Hoa hồng thực tế vượt ngưỡng', 'Trên <b>500.000đ</b>/đơn hoặc vượt Trần hoa hồng đã khai', 'Gắn cờ đơn trước khi Bút toán khả dụng', 0, '', '2'],
    ['Nhóm giới thiệu cùng dấu vết', 'Từ <b>3</b> Người được giới thiệu cùng thiết bị hoặc mạng', 'Cảnh báo, tạm khóa Người giới thiệu', 1, 'Bật 02/12 · Minh Anh', '0'],
  ].map((r, i) => `<tr><td class="w0 num">${i + 1}</td><td><span class="nm">${r[0]}</span><span class="s2">${r[1]}</span></td><td>${r[2]}</td><td class="nw"><span class="f3-tg"><span class="tgl sm${r[3] ? '' : ' off'}" role="switch" aria-checked="${r[3] ? 'true' : 'false'}" aria-label="Tự khóa"></span>${r[3] ? 'Tự khóa' : '<span class="mute">Tắt</span>'}</span>${r[4] ? `<span class="s2">${r[4]}</span>` : ''}</td><td class="r num">${r[5]}</td><td class="w0"><a class="btn sm txt" href="#" aria-label="Sửa quy tắc ${i + 1}">${I('edit')}</a></td></tr>`).join('');

  const f03a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Quy tắc phát hiện</h1>
    <p class="sub"><span>${I('user')}Kiểm soát rủi ro cấu hình</span><span>${I('history')}Sửa lần cuối 02/12 · Minh Anh</span></p></div>
    <div class="acts"><a class="btn sec" href="#Z07">${I('history')}Nhật ký thay đổi</a><a class="btn sec" href="#F01">${I('flag')}Cảnh báo</a></div></div>
  <nav class="utabs"><a class="on" href="#F03">Thành viên <span class="n">6</span></a><a href="#F03-mtt">Mạng trực tiếp · Sale <span class="n">9</span></a><a href="#">Phía Nhà bán <span class="n">5</span></a></nav>
  
    <section class="pn"><div class="pn-h"><h2>Quy tắc bất thường</h2><span class="mute">Ngưỡng mặc định, sửa được</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm quy tắc</a></div>
      <table class="tb"><thead><tr><th class="w0">#</th><th>Quy tắc · ngưỡng</th><th>Khi kích hoạt</th><th>Tự khóa</th><th class="r">30 ngày</th><th class="w0"></th></tr></thead>
        <tbody>${r71}</tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Bạn sửa ngưỡng quy tắc Thành viên trực tiếp · hiệu lực ngay · ghi Nhật ký kiểm toán</span></div></section>
    <div class="f3-lo">
      <section class="pn"><div class="pn-h"><h2>${I('users')}Tài khoản liên kết</h2></div><div class="pn-b f3-lb"><div>
        <p class="shd">Chặn chi · khi trùng</p>
        <ul class="rl">
          <li>${I('bank')}<span>Tài khoản nhận tiền<small>Chỉ tài khoản khai sau bị chặn</small></span></li>
          <li>${I('phone')}<span>Số điện thoại</span></li>
          <li>${I('lock')}<span>Danh sách chặn dạng băm<small>Từ tài khoản đã khóa vĩnh viễn hoặc xóa còn nợ</small></span></li>
          <li>${I('id')}<span>Sale: SĐT, Tài khoản nhận tiền, Số định danh<small>Chặn Sổ theo bảng sự kiện × Sổ</small></span></li>
        </ul></div><div>
        <p class="shd">Chấm điểm rủi ro · thang 0–100</p>
        <table class="tb"><tbody>
          <tr><td>Trùng thiết bị</td><td class="r num"><b>+45</b></td></tr>
          <tr><td>Cùng dải IP</td><td class="r num"><b>+17</b></td></tr>
          <tr><td>Tên chủ tài khoản gần giống</td><td class="r num"><b>+20</b></td></tr>
          <tr><td>Cùng địa chỉ giao hàng<span class="s2">Khi kênh báo</span></td><td class="r num"><b>+20</b></td></tr>
        </tbody></table></div>
      </div><div class="pn-f">${I('info', 's16')}<span>Chấm điểm không chặn chi · bỏ Thưởng giới thiệu giữa các tài khoản liên quan</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Hạn xử lý</h2></div><div class="pn-b">
        <dl class="kv"><dt>Cờ chặn chi</dt><dd>3 ngày làm việc</dd><dt>Quá hạn</dt><dd>Báo Owner · trong CMS, email, Telegram theo cài đặt</dd></dl>
      </div></section>
    </div>
</div>`;

  const r116 = [
    ['', 'CTC tối thiểu', 'Dưới <b>5 giây</b>: gắn cờ đơn · dưới <b>15 giây</b>: cộng điểm Sale', '', 'Đơn · Bị gắn cờ', '7'],
    ['', 'Đơn trễ', 'Trên <b>30%</b> đơn đến sau <b>24 giờ</b> từ lượt click · 30 ngày', `<span class="nm" style="font-weight:400">${MD('Đặt Phòng Xanh')} 72 giờ</span><span class="s2">Duyệt 05/12 · Phong Trần</span>`, 'Sale · cảnh báo', '2'],
    ['sel', 'CVR theo kênh', 'Mạng xã hội <b>3%</b> · coupon <b>15%</b> · email <b>25%</b>', '', 'Sale · cảnh báo', '14 · 12 gỡ cờ'],
    ['', 'Proxy, IP ẩn danh', 'Gắn cờ, cộng điểm · xem lại sau <b>1–2 tuần</b>, không chặn', '', 'Đơn · Bị gắn cờ', '11'],
    ['', 'Hủy, trả hàng theo Sale', 'Trên <b>30%</b>, từ <b>10</b> đơn trong 30 ngày · báo cáo tuần', '', 'Sale · cảnh báo', '1'],
    ['', 'Trùng danh tính', 'Trùng SĐT, Tài khoản nhận tiền hoặc Số định danh', '', 'Sale · Chặn chi theo Sổ', '1'],
    ['', 'Tự mua', 'Một trong 3 dấu hiệu · thiết bị trùng chỉ cộng điểm', '', 'Đơn · quy lại thành đơn Thành viên', '3'],
    ['', 'Mã sale tăng đột biến', '7 ngày gấp <b>3</b> lần trung bình 4 tuần trước', `<span class="nm" style="font-weight:400">Kênh coupon: gấp 5</span><span class="s2 w">Chờ duyệt · bạn đề xuất 14/12</span>`, 'Sale · cảnh báo', '0'],
    ['', 'Mã nhúng', 'Lệch giá gấp <b>5</b> · trên <b>50%</b> bị hủy "Nhà bán chưa xác nhận", từ 10 đơn/90 ngày', '', 'Đơn · Bị gắn cờ', '0'],
  ].map((r, i) => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td class="w0 num">${i + 1}</td><td><span class="nm">${r[1]}</span><span class="s2">${r[2]}</span></td><td>${r[3] || '<span class="mute">—</span>'}</td><td>${r[4]}</td><td class="r num">${r[5]}</td><td class="w0"><a class="btn sm txt" href="#F03-mtt" aria-label="Đề xuất đổi ngưỡng quy tắc ${i + 1}">${I('edit')}</a></td></tr>`).join('');

  const f03bPage = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Quy tắc phát hiện</h1>
    <p class="sub"><span>${I('user')}Kiểm soát rủi ro cấu hình</span><span>${I('clock')}1 đề xuất đổi ngưỡng chờ duyệt</span></p></div>
    <div class="acts"><a class="btn sec" href="#Z07">${I('history')}Nhật ký thay đổi</a><a class="btn sec" href="#F01">${I('flag')}Cảnh báo</a></div></div>
  <nav class="utabs"><a href="#F03">Thành viên <span class="n">6</span></a><a class="on" href="#F03-mtt">Mạng trực tiếp · Sale <span class="n">9</span></a><a href="#">Phía Nhà bán <span class="n">5</span></a></nav>
  ${flow([['now', 'Đề xuất · Bạn', 'Kiểm soát rủi ro'], ['', 'Duyệt', 'Người có Quyền duyệt ngưỡng Mạng trực tiếp'], ['', 'Hiệu lực', 'Hệ thống · ngay khi duyệt']])}
  <section class="pn"><div class="pn-h"><h2>Quy tắc gian lận Mạng trực tiếp</h2><span class="mute">Ngưỡng chỉnh theo Chiến dịch hoặc loại kênh</span></div>
    <table class="tb"><thead><tr><th class="w0">#</th><th>Quy tắc · ngưỡng mặc định</th><th>Ngoại lệ</th><th>Đối tượng · khi kích hoạt</th><th class="r">30 ngày</th><th class="w0"></th></tr></thead>
      <tbody>${r116}</tbody></table>
    <div class="pn-f">${I('lock', 's16')}<span>Đổi ngưỡng quy tắc Mạng trực tiếp là đề xuất · tài khoản khác có Quyền duyệt mới hiệu lực</span></div></section>
</div>`;

  const f03b = f03bPage + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Đề xuất đổi ngưỡng">
  <div class="dlg-h"><h2>${I('sliders')}Đề xuất đổi ngưỡng · CVR theo kênh</h2><a class="icbtn" href="#F03-mtt" aria-label="Đóng">${I('close')}</a></div>
  <div class="fg3" style="margin-bottom:16px">
    <div class="cfld"><label>Phạm vi</label><span class="seg2"><span class="on">Loại kênh</span><span>Chiến dịch</span></span></div>
    ${sel('Loại kênh bán hàng', 'Coupon', 'ok')}
    <div class="cfld"><label>Ngưỡng CVR</label><span class="f3-chg"><span class="cin" style="width:86px"><span class="tx num mute">15</span><span class="u">%</span></span>${I('arrow')}<span class="cin focus" style="width:86px"><span class="tx num">20</span><span class="u">%</span></span></span></div>
  </div>
  <div class="cfld"><label>Lý do · gửi kèm cho người duyệt</label><span class="cin ta"><span class="tx">Kênh coupon 30 ngày: 14 cảnh báo, 12 gỡ cờ sau xem xét. CVR thật của các trang coupon lớn quanh 16–18%.</span></span></div>
  <div class="ex" style="margin-bottom:16px"><b>Nếu áp 20% cho 30 ngày qua</b><span>Còn 3 cảnh báo thay vì 14 · 2 cảnh báo đã xác nhận gian lận vẫn bắt được</span></div>
  <div class="cn">${I('info')}<div class="t">Gửi tới người có Quyền duyệt ngưỡng quy tắc Mạng trực tiếp. Bạn không duyệt đề xuất của mình; ngưỡng cũ chạy tới khi duyệt.</div></div>
  <div class="btns2"><a class="btn sec" href="#F03-mtt">Hủy</a><a class="btn" href="#">${I('send')}Gửi đề xuất</a></div>
</div>`;

  out.push({
    id: 'F03', html: screen('F03', 'Quy tắc phát hiện', 'FR-70, FR-71, FR-116, §4.2', 'Quy tắc Thành viên: Kiểm soát rủi ro sửa ngưỡng trực tiếp, mỗi quy tắc có công tắc "Tự khóa" (mặc định tắt). Quy tắc Mạng trực tiếp: đổi ngưỡng là đề xuất, người có Quyền duyệt (tài khoản khác) duyệt mới hiệu lực. Nhóm phía Nhà bán do Quản lý Nhà bán trực tiếp rà.',
      frame({ cap: ['MT·a', 'Quy tắc Thành viên + tài khoản liên kết'], url: 'rui-ro/quy-tac', role: 'RR', active: 'F03', crumbs: ['Rủi ro', 'Quy tắc'], body: f03a })
      + frame({ cap: ['MT·b', 'Mạng trực tiếp · đề xuất đổi ngưỡng CVR coupon'], url: 'rui-ro/quy-tac?nhom=mang-truc-tiep', role: 'RR', active: 'F03', crumbs: ['Rủi ro', 'Quy tắc', 'Mạng trực tiếp'], body: f03b, id: 'F03-mtt' }),
      scope('F03', BASE + `
& .f3-tg{display:inline-flex;align-items:center;gap:8px}
& .f3-chg{display:flex;align-items:center;gap:8px}
& .f3-chg>svg{width:16px;height:16px;color:var(--ink2)}
& .tb .s2 b{color:var(--ink);font-weight:600}
& .f3-lo{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:16px;align-items:start}
& .f3-lb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}
& .f3-lo .tb td{height:40px}
`))
  });

  // =====================================================================
  // F04 · Khóa Thành viên / Sale
  // =====================================================================
  const lk = [
    ['Đinh Gia Huy', 'Thành viên · Sale cá nhân', 'Tạm khóa Thành viên', 'Trùng danh tính, CTC 3 giây', '16/12 10:05', 'Minh Anh · Rủi ro', 'Sổ hoàn tiền, Sổ hoa hồng sale', `<span class="cst wait">${I('clock')}Đề xuất khóa vĩnh viễn</span>`],
    ['Mạc Thu Trang', 'Sale cá nhân', 'Tạm khóa Hồ sơ Sale', 'Nhà bán báo nghi gian lận HAN-30977', '14/12 11:40', 'Tú Hoàng · Nhà bán trực tiếp', 'Sổ hoa hồng sale', `<span class="cst">${I('lock')}Tạm khóa</span>`],
    ['Vương Tuấn Kiệt', 'Thành viên', 'Tạm khóa Thành viên', 'Mua để bán lại: 4 điện thoại trong 7 ngày', '10/12 16:12', 'Minh Anh · Rủi ro', 'Sổ hoàn tiền', `<span class="cst">${I('lock')}Tạm khóa</span>`],
    ['Lâm Thị Ngọc', 'Thành viên', 'Tạm khóa Thành viên', 'SĐT trùng danh sách chặn', '08/12 09:30', 'Khoa Lê · Vận hành', 'Sổ hoàn tiền', `<span class="cst">${I('lock')}Tạm khóa</span>`],
  ].map(r => `<tr><td><span class="nm">${r[0]}</span><span class="s2">${r[1]}</span></td><td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">${r[3]}</span></td><td class="nw num">${r[4]}<span class="s2">${r[5]}</span></td><td>${r[6]}</td><td class="w0">${r[7]}</td><td class="w0"><a class="btn sm sec" href="#">Mở khóa</a></td></tr>`).join('');

  const f04list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Khóa Thành viên / Sale</h1>
    <p class="sub"><span>${I('lock')}Tạm khóa: kèm lý do, không cần duyệt</span><span>${I('shield')}Khóa vĩnh viễn: đề xuất, người có Quyền duyệt khóa vĩnh viễn duyệt</span></p></div>
    <div class="acts"><a class="btn" href="#F04">${I('lock')}Tạm khóa…</a></div></div>
  <nav class="utabs"><a class="on" href="#F04">Đang tạm khóa <span class="n">4</span></a><a href="#F04-de-xuat">Đề xuất khóa vĩnh viễn <span class="n">1</span></a><a href="#">Đã khóa vĩnh viễn <span class="n">9</span></a><a href="#">Đã mở khóa <span class="n">5</span></a></nav>
  <section class="pn">
    <table class="tb"><thead><tr><th>Thành viên / Sale</th><th>Loại khóa · lý do</th><th>Từ · bởi</th><th>Sổ bị chặn chi</th><th>Trạng thái</th><th class="w0"></th></tr></thead>
      <tbody>${lk}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Tạm khóa Hồ sơ Sale chỉ chặn Sổ hoa hồng sale · tạm khóa Thành viên chặn cả hai Sổ</span></div></section>
</div>`;

  const f04a = f04list + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Tạm khóa Thành viên">
  <div class="dlg-h"><h2>${I('lock')}Tạm khóa Phan Quốc Bảo</h2><a class="icbtn" href="#F04" aria-label="Đóng">${I('close')}</a></div>
  <dl class="kv"><dt>Đối tượng</dt><dd>Phan Quốc Bảo · Thành viên</dd><dt>Từ cảnh báo</dt><dd><a class="lk mono" href="#F02-chan-chi">CB-1215-009</a> · chặn chi, trùng Tài khoản nhận tiền</dd></dl>
  <div class="cfld"><label>Lý do · bắt buộc · ghi Nhật ký kiểm toán</label><span class="cin ta focus"><span class="tx">Khai Tài khoản nhận tiền đứng tên Trần Minh Quang; cùng thiết bị với Quang.</span></span></div>
  <p class="shd" style="margin-top:0;padding-top:0;border-top:0">Hệ quả</p>
  <ul class="rl" style="margin-bottom:20px">
    <li>${I('link')}<span>Không tạo được Link hoàn tiền mới</span></li>
    <li>${I('bank')}<span>Không tạo Yêu cầu chi trả · Sổ hoàn tiền</span></li>
    <li>${I('retry')}<span>Yêu cầu chưa Đã chuyển sang Cần xác minh lại<small>Bảo hiện không có yêu cầu nào</small></span></li>
    <li>${I('eye')}<span>Vẫn xem Sổ hoàn tiền, gửi được Khiếu nại</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#F04">Hủy</a><a class="btn danger" href="#">${I('lock')}Tạm khóa</a></div>
</div>`;

  const f04b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Khóa vĩnh viễn Đinh Gia Huy <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span>${I('user')}Thành viên · Sale cá nhân</span><span>${I('lock')}Đang tạm khóa từ 16/12 10:05</span><span>${I('user')}Bạn soạn · lưu 11:12</span></p></div>
    <div class="acts"><a class="btn sec" href="#F01">${I('flag')}2 cảnh báo</a><a class="btn sec" href="#P11">${I('ledger')}Xem Sổ</a></div></div>
  ${flow([['now', 'Đề xuất · Bạn', 'Kiểm soát rủi ro'], ['', 'Duyệt', 'Người có Quyền duyệt khóa vĩnh viễn'], ['', 'Hiệu lực', 'Hệ thống · ngay khi duyệt'], ['', 'Danh sách chặn', 'SĐT, Tài khoản nhận tiền dạng băm']])}
  <section class="pn"><div class="pn-h"><h2>Quyết định Số dư từng Sổ</h2><span class="mute">Áp cả Bút toán chờ duyệt, Chờ nhãn hàng thanh toán (0đ)</span></div>
        <table class="tb"><thead><tr><th>Sổ</th><th class="r">Số dư</th><th>Quyết định</th></tr></thead><tbody>
          <tr><td><span class="nm">Sổ hoàn tiền</span><span class="s2">7 đơn</span></td><td class="r num"><b>43.000đ</b><span class="s2">Khả dụng 31.000đ · chờ duyệt 12.000đ</span></td><td><span class="seg2"><span class="on">Giữ để chi</span><span class="dis">${I('lock')}Hủy theo điều khoản</span></span><span class="s2">Điều khoản Thành viên chưa có điều tương ứng</span></td></tr>
          <tr class="sel"><td><span class="nm">Sổ hoa hồng sale</span><span class="s2">5 đơn · không tính TMA10511 Bị gắn cờ</span></td><td class="r num"><b>400.000đ</b><span class="s2">Khả dụng 150.000đ · chờ duyệt 250.000đ</span></td><td><span class="seg2"><span>Giữ để chi</span><span class="on">Hủy theo điều khoản</span></span><span class="s2">Điều khoản Sale v2 · mục 8.3</span></td></tr>
        </tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Giữ để chi: mỗi khi có Bút toán khả dụng mới, tạo một Yêu cầu chi trả cuối, miễn ngưỡng, vẫn qua xác minh</span></div></section>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Lý do và bằng chứng</h2></div><div class="pn-b">
        <div class="cfld"><label>Lý do · gửi kèm cho người duyệt</label><span class="cin ta"><span class="tx">Hồ sơ Sale trùng Số định danh với Sale khác. Đơn TMA10511 CTC 3 giây qua proxy; CVR 30 ngày 9,8% so với chuẩn 3% của kênh mạng xã hội.</span></span></div>
      </div>
        <a class="qrow" href="#F01"><span class="ic">${I('lock')}</span><span class="t"><b>CB-1216-002 · Trùng danh tính</b><small>Chặn chi · Số định danh ••••••••4471 trùng Hồ sơ Sale khác</small></span>${I('chev', 'chev')}</a>
        <a class="qrow" href="#F01-don"><span class="ic">${I('receipt')}</span><span class="t"><b>CB-1215-006 · CTC 3 giây</b><small>Đơn TMA10511 · Trà Mộc An · lượt click qua proxy</small></span>${I('chev', 'chev')}</a></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hệ quả khi được duyệt</h2></div><div class="pn-b">
        <ul class="rl">
          <li>${I('link')}<span>Link sale cũ ngừng tính Hoa hồng gốc<small>Không tạo Link hoàn tiền, Link sale mới</small></span></li>
          <li>${I('bank')}<span>Không tạo Yêu cầu chi trả thường<small>Trừ yêu cầu cuối của Sổ "giữ để chi"</small></span></li>
          <li>${I('retry')}<span>Yêu cầu chưa Đã chuyển sang Cần xác minh lại<small>Hiện không có</small></span></li>
          <li class="d">${I('lock')}<span>SĐT, Tài khoản nhận tiền vào danh sách chặn dạng băm<small>Đăng ký hoặc khai lại bị gắn cờ chặn chi</small></span></li>
          <li>${I('eye')}<span>Vẫn xem Sổ, gửi được Khiếu nại</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <dl class="kv"><dt>Người đề xuất</dt><dd>Bạn · Kiểm soát rủi ro</dd><dt>Người duyệt</dt><dd>Tài khoản khác có Quyền duyệt khóa vĩnh viễn</dd><dt>Liên quan tới bạn</dt><dd class="f-ok">Không</dd></dl>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Bạn đề xuất nên không duyệt được · Huy vẫn tạm khóa trong lúc chờ</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#F04-duyet">${I('send')}Gửi đề xuất</a></div>`;

  const f04c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Khóa vĩnh viễn Đinh Gia Huy <span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('user')}Thành viên · Sale cá nhân</span><span>${I('send')}Minh Anh gửi 16/12 11:20</span><span>${I('lock')}Đang tạm khóa từ 16/12 10:05</span></p></div>
    <div class="acts"><a class="btn sec" href="#F01">${I('flag')}2 cảnh báo</a><a class="btn sec" href="#P11">${I('ledger')}Xem Sổ</a></div></div>
  ${flow([['done', 'Đề xuất · Minh Anh', 'Kiểm soát rủi ro · 16/12 11:20'], ['now', 'Duyệt · Bạn', 'Người có Quyền duyệt khóa vĩnh viễn'], ['', 'Hiệu lực', 'Hệ thống · ngay khi duyệt'], ['', 'Danh sách chặn', 'SĐT, Tài khoản nhận tiền dạng băm']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số dư sau khi duyệt</h2></div>
        <table class="tb"><thead><tr><th>Sổ</th><th class="r">Số dư</th><th>Quyết định</th><th>Điều xảy ra</th></tr></thead><tbody>
          <tr><td><span class="nm">Sổ hoàn tiền</span><span class="s2">Khả dụng 31.000đ · chờ 12.000đ</span></td><td class="r num"><b>43.000đ</b></td><td><span class="cst ok">${I('check')}Giữ để chi</span></td><td>Yêu cầu cuối 31.000đ, miễn ngưỡng<span class="s2">12.000đ chi khi khả dụng · qua xác minh</span></td></tr>
          <tr><td><span class="nm">Sổ hoa hồng sale</span><span class="s2">Khả dụng 150.000đ · chờ 250.000đ</span></td><td class="r num"><b>400.000đ</b></td><td><span class="cst bad">${I('x')}Hủy theo điều khoản</span></td><td>Bút toán hủy, ghi Nhật ký<span class="s2">Điều khoản Sale v2 · mục 8.3</span></td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Bằng chứng</h2><span class="sp"></span><a class="more" href="#F01">Mở hàng đợi</a></div>
        <div class="arow d">${I('lock')}<div class="t">CB-1216-002 · Trùng danh tính<small>Số định danh ••••••••4471 trùng Hồ sơ Sale khác · chặn chi</small></div><span class="tm2">16/12 02:10</span></div>
        <div class="arow">${I('flag')}<div class="t">CB-1215-006 · Đơn TMA10511 CTC 3 giây<small>Lượt click qua proxy · Trà Mộc An</small></div><span class="tm2">15/12 22:47</span></div>
        <div class="arow i">${I('chart')}<div class="t">CVR 30 ngày 9,8%<small>Chuẩn kênh mạng xã hội 3% · 41 lượt click, 4 đơn</small></div><span class="tm2">30 ngày</span></div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Lý do của Minh Anh</h2></div><div class="pn-b">
        <p>Hồ sơ Sale trùng Số định danh với Sale khác. Đơn TMA10511 CTC 3 giây qua proxy; CVR 30 ngày 9,8% so với chuẩn 3% của kênh mạng xã hội.</p>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <dl class="kv"><dt>Người đề xuất</dt><dd>Minh Anh · Kiểm soát rủi ro</dd><dt>Bạn</dt><dd class="f-ok">Không đề xuất, không liên quan Sale này · được duyệt</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Hệ quả</h2></div><div class="pn-b">
        <ul class="rl">
          <li>${I('link')}<span>Link sale cũ ngừng tính Hoa hồng gốc</span></li>
          <li class="d">${I('lock')}<span>SĐT, Tài khoản nhận tiền vào danh sách chặn dạng băm</span></li>
          <li>${I('bell')}<span>Báo Huy kèm quyết định Số dư từng Sổ</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Duyệt hay trả lại đều ghi Nhật ký kiểm toán</span><a class="btn danger" href="#">${I('back')}Trả lại kèm góp ý…</a><a class="btn" href="#">${I('check')}Duyệt khóa vĩnh viễn</a></div>`;

  out.push({
    id: 'F04', html: screen('F04', 'Khóa Thành viên / Sale', 'FR-72, FR-100, FR-116, §13 Q15', 'Tạm khóa: Kiểm soát rủi ro, Admin vận hành hoặc Owner, bắt buộc lý do, hiện hệ quả trước khi bấm. Khóa vĩnh viễn: đề xuất kèm quyết định Số dư từng Sổ; "Hủy theo điều khoản" chỉ mở khi Điều khoản đã có điều tương ứng. Người duyệt là tài khoản khác có Quyền duyệt khóa vĩnh viễn (ở đây Phong).',
      frame({ cap: ['MT·a', 'Tạm khóa Phan Quốc Bảo · lý do + hệ quả'], url: 'rui-ro/khoa', role: 'RR', active: 'F04', crumbs: ['Rủi ro', 'Khóa Thành viên / Sale'], body: f04a })
      + frame({ cap: ['MT·b', 'Đề xuất khóa vĩnh viễn Sale · quyết định Số dư từng Sổ'], url: 'rui-ro/khoa/de-xuat/KVV-2612-002', role: 'RR', active: 'F04', crumbs: ['Rủi ro', 'Khóa Thành viên / Sale', 'KVV-2612-002'], body: f04b, id: 'F04-de-xuat' })
      + frame({ cap: ['MT·c', 'Phong duyệt khóa vĩnh viễn · 16/12 14:05'], url: 'rui-ro/khoa/de-xuat/KVV-2612-002/duyet', role: 'OW', active: 'F04', crumbs: ['Rủi ro', 'Khóa Thành viên / Sale', 'KVV-2612-002'], body: f04c, id: 'F04-duyet' }),
      scope('F04', BASE + `
& .tb td .seg2 span{padding:0 10px}
& .tb td .seg2+.s2{margin-top:4px}
& .col .kv{grid-template-columns:120px minmax(0,1fr)}
& .pn-b>p{margin:0}
`))
  });

  // =====================================================================
  // Y06 · Chính sách giới thiệu
  // =====================================================================
  const ST = {
    draft: `<span class="cst">${I('edit')}Nháp</span>`,
    live: `<span class="cst ok">${I('check')}Đang hiệu lực</span>`,
    end: `<span class="cst">${I('history')}Hết hiệu lực</span>`,
  };
  const y6rule = (code, on, title, desc, field) => `<div class="y6-r${on ? '' : ' off'}"><span class="tgl sm${on ? '' : ' off'}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="Áp quy tắc ${code}"></span><div><b>(${code}) ${title}</b><small>${desc}</small></div><div class="y6-f">${field}</div></div>`;

  const y06a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách giới thiệu v3 ${ST.live}</h1>
    <p class="sub"><span class="mono">GT-03</span><span>${I('layers')}Lớp nền</span><span>${I('cal')}Từ 01/09/2026 00:00</span><span>${I('check')}Phong Trần duyệt 25/08</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y03">${I('chart')}Mô phỏng</a><a class="btn" href="#Y06-soan">${I('plus')}Phiên bản mới</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Quan hệ giới thiệu trong hạn</span><div class="v">3.412</div><div class="d">Thời hạn 90 ngày từ khi đăng ký</div></div>
    <div class="kpi hi"><span class="l">Thưởng tháng 12</span><div class="v">6.840.000đ</div><div class="d">342 lượt · tới 16/12</div></div>
    <div class="kpi"><span class="l">Bị cắt theo Trần tiền ghi mỗi đơn</span><div class="v">23 lượt</div><div class="d">−260.000đ · phần giữ lại không đủ</div></div>
    <div class="kpi"><span class="l">Bỏ do tài khoản liên kết</span><div class="v">4 lượt</div><div class="d">80.000đ · có Đỗ Quang Huy</div></div>
  </div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quy tắc</h2><span class="mute">3 loại, kết hợp được</span><span class="sp"></span><span class="mute">${I('lock', 's16')} Đã phê duyệt, không sửa</span></div><div class="pn-b">
        ${y6rule('a', 1, 'Thưởng cố định', 'Khi Người được giới thiệu có đơn Đã duyệt đầu tiên', `<b class="num">20.000đ</b>`)}
        ${y6rule('b', 0, 'Theo phần giữ lại của đơn đầu tiên', 'Toàn bộ hoặc một tỉ lệ phần Hoa hồng Chủ hệ thống giữ lại', '<span class="mute">Không áp</span>')}
        ${y6rule('c', 0, 'Theo % Hoa hồng mọi đơn', 'X% Hoa hồng Chủ hệ thống nhận, mọi đơn Đã duyệt trong thời hạn', '<span class="mute">Không áp</span>')}
      </div><div class="pn-f">${I('info', 's16')}<span>(a) và (b) mỗi Quan hệ tối đa một lần · đơn đầu tiên bị thu hồi thì thưởng bị đảo, đơn kế tiếp được xét</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Tham số</h2></div><div class="pn-b">
        <div class="fg4">
          <div class="y6-p"><small>Thời hạn Quan hệ giới thiệu</small><b>90 ngày</b><span>Từ khi đăng ký</span></div>
          <div class="y6-p"><small>Trần mỗi Quan hệ</small><b>20.000đ</b><span>Cộng mọi quy tắc</span></div>
          <div class="y6-p"><small>Trần mỗi Người giới thiệu</small><b>200.000đ/tháng</b><span>Theo Thời điểm đặt đơn</span></div>
          <div class="y6-p"><small>Khách mới của Nhà bán</small><b>Không áp</b><span>Chỉ khi kênh báo được</span></div>
        </div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Ràng buộc cố định</h2></div><div class="pn-b">
        <ul class="rl">
          <li>${I('layers')}<span>Một cấp<small>Không thưởng từ người mà Người được giới thiệu giới thiệu tiếp</small></span></li>
          <li>${I('x')}<span>Không quy tắc thu phí Thành viên</span></li>
          <li>${I('percent')}<span>Trích từ phần Chủ hệ thống giữ lại<small>Không giảm tiền hoàn của Người được giới thiệu</small></span></li>
          <li>${I('scale')}<span>Thiếu phần giữ lại: Thưởng giới thiệu bị cắt trước</span></li>
          <li>${I('users')}<span>Tài khoản liên kết không sinh thưởng</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Phiên bản</h2><span class="sp"></span><a class="more" href="#Y01">Dòng thời gian</a></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">v3</span><span class="s2">GT-03 · 20.000đ · từ 01/09/2026</span></td><td class="w0">${ST.live}</td></tr>
          <tr><td><span class="nm">v2</span><span class="s2">GT-02 · 15.000đ · 01/05 → 01/09</span></td><td class="w0">${ST.end}</td></tr>
          <tr><td><span class="nm">v1</span><span class="s2">GT-01 · 10.000đ · 01/02 → 01/05</span></td><td class="w0">${ST.end}</td></tr>
        </tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Thời hạn Quan hệ lấy theo phiên bản lúc người đó đăng ký</span></div></section>
    </div>
  </div>
</div>`;

  const y06b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách giới thiệu v4 ${ST.draft}</h1>
    <p class="sub"><span class="mono">GT-04</span><span>${I('layers')}Lớp nền · thay v3</span><span>${I('user')}Bạn soạn · lưu 16/12 10:20</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y06">${I('swap')}So với v3</a></div></div>
  ${flow([['now', 'Soạn · Bạn', 'Quản lý chính sách'], ['', 'Mô phỏng · Bạn', 'Bắt buộc trước khi gửi'], ['', 'Duyệt', 'Người có Quyền duyệt Chính sách'], ['', 'Hiệu lực', 'Hệ thống · 00:00 01/01/2027']])}
  <div class="cn w">${I('alert')}<div class="t"><b>Quy tắc (c) thưởng theo % Hoa hồng có rủi ro bị coi là dấu hiệu đa cấp.</b> Giữ một cấp, không thu phí; người duyệt thấy cảnh báo này.</div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quy tắc</h2><span class="mute">Bật loại muốn kết hợp</span></div><div class="pn-b">
        ${y6rule('a', 1, 'Thưởng cố định', 'Khi Người được giới thiệu có đơn Đã duyệt đầu tiên', `<span class="cin ok"><span class="tx num">20.000</span><span class="u">đ</span></span>`)}
        ${y6rule('b', 0, 'Theo phần giữ lại của đơn đầu tiên', 'Toàn bộ hoặc một tỉ lệ phần Hoa hồng Chủ hệ thống giữ lại', `<span class="seg2"><span>Toàn bộ</span><span>Tỉ lệ</span></span>`)}
        ${y6rule('c', 1, 'Theo % Hoa hồng mọi đơn', 'X% Hoa hồng Chủ hệ thống nhận, mọi đơn Đã duyệt trong thời hạn', `<span class="cin focus"><span class="tx num">5</span><span class="u">%</span></span>`)}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Tham số</h2></div><div class="pn-b">
        <div class="fg4">
          ${inp('Thời hạn Quan hệ', '<span class="tx num">60</span><span class="u">ngày</span>', 'warn', '<span class="h warn">Từ 90 ngày · chỉ cho người đăng ký từ 01/01/2027</span>')}
          ${inp('Trần mỗi Quan hệ', '<span class="tx num">50.000</span><span class="u">đ</span>', 'ok')}
          ${inp('Trần mỗi Người giới thiệu', '<span class="tx num">300.000</span><span class="u">đ/tháng</span>', 'ok')}
          <div class="cfld"><label>Khách mới của Nhà bán</label><span class="y6-cb"><span class="cbx"></span>Chỉ đơn khách mới</span><span class="h">Áp khi kênh báo được</span></div>
        </div>
        <div class="fg4" style="margin-top:14px">
          ${inp('Bắt đầu', '<span class="tx">01/01/2027 00:00</span>', '', '', 'cal')}
          ${inp('Kết thúc', '<span class="ph2">Không hạn</span>', '', '', 'cal')}
        </div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Tính thử</h2></div><div class="pn-b">
        <div class="ex"><b>Lan giới thiệu Minh · Minh có 3 đơn Đã duyệt trong 60 ngày</b>
          <span>Đơn 1 · Hoa hồng 60.000đ → (a) 20.000đ + (c) 3.000đ</span>
          <span>Đơn 2 · Hoa hồng 40.000đ → (c) 2.000đ</span>
          <span>Đơn 3 · Hoa hồng 24.000đ → (c) 1.200đ</span>
          <span>Lan nhận <b>26.200đ</b> · dưới trần 50.000đ</span></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Một cấp · không quy tắc thu phí</span></li>
          <li>${I('check')}<span>Bắt đầu sau thời điểm hiện tại<small>Không hồi tố</small></span></li>
          <li class="w">${I('alert')}<span>Quy tắc (c) theo % Hoa hồng<small>Cảnh báo, không chặn</small></span></li>
          <li class="w">${I('clock')}<span>Chưa mô phỏng<small>Bắt buộc trước khi gửi duyệt</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Gửi duyệt mở sau khi mô phỏng · bạn soạn bản này nên không duyệt được nó</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a><a class="btn" href="#Y03">${I('chart')}Mô phỏng</a></div>`;

  out.push({
    id: 'Y06', html: screen('Y06', 'Chính sách giới thiệu', 'FR-33, FR-34, FR-35, FR-36, FR-39, FR-70', 'Quân (Quản lý chính sách) xem v3 đang chạy (thưởng cố định 20.000đ, khớp P03), rồi soạn v4 kết hợp (a) cố định và (c) theo % Hoa hồng. Ba loại quy tắc là công tắc; tham số chung một hàng. Ràng buộc một cấp, không thu phí là cố định, không sửa.',
      frame({ cap: ['MT·a', 'v3 đang hiệu lực · 16/12/2026'], url: 'chinh-sach/gioi-thieu/GT-03', role: 'QC', active: 'Y06', crumbs: ['Chính sách', 'Chính sách giới thiệu', 'GT-03'], body: y06a })
      + frame({ cap: ['MT·b', 'Soạn v4 · kết hợp (a) + (c)'], url: 'chinh-sach/gioi-thieu/GT-04/soan', role: 'QC', active: 'Y06', crumbs: ['Chính sách', 'Chính sách giới thiệu', 'GT-04'], body: y06b, id: 'Y06-soan' }),
      scope('Y06', BASE + `
& .y6-r{display:grid;grid-template-columns:36px minmax(0,1fr) 200px;gap:14px;align-items:center;padding:14px 0;border-top:1px solid var(--hair)}
& .y6-r:first-child{border-top:0;padding-top:0}
& .y6-r:last-child{padding-bottom:0}
& .y6-r b{display:block;font-weight:600}
& .y6-r small{display:block;font-size:13px;color:var(--ink2)}
& .y6-r.off b{color:var(--ink2)}
& .y6-f{display:flex;justify-content:flex-end}
& .y6-f .cin{width:140px}
& .y6-p{display:flex;flex-direction:column;gap:2px}
& .y6-p small{font-size:13px;color:var(--ink2)}
& .y6-p b{font-size:18px;font-weight:600;font-variant-numeric:tabular-nums}
& .y6-p span{font-size:13px;color:var(--ink2)}
& .y6-cb{display:flex;align-items:center;gap:8px;height:40px}
`))
  });

  // =====================================================================
  // Y08 · Chính sách thuế
  // =====================================================================
  const NOK = '<span class="mute">—</span>';
  const y08a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách thuế v1 ${ST.live}</h1>
    <p class="sub"><span class="mono">TH-01</span><span>${I('layers')}Lớp nền</span><span>${I('cal')}Từ 01/06/2026 00:00</span><span>${I('check')}Phong Trần duyệt 20/05</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y03">${I('chart')}Mô phỏng</a><a class="btn" href="#Y08-soan">${I('plus')}Phiên bản mới</a></div></div>
  <div class="cn">${I('info')}<div class="t"><b>Mặc định không khấu trừ cho mọi Loại người nhận.</b> Bảng kê chi trả và chứng từ chuyển khoản vẫn lưu cho mọi Yêu cầu chi trả.</div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quy tắc theo Loại người nhận</h2></div>
        <table class="tb"><thead><tr><th>Loại người nhận</th><th>Khấu trừ</th><th>Căn cứ</th></tr></thead><tbody>
          <tr><td><span class="nm">Thành viên</span><span class="s2">Tiền hoàn</span></td><td>Không khấu trừ</td><td>Tiền hoàn chưa có hướng dẫn</td></tr>
          <tr><td><span class="nm">Sale cá nhân</span><span class="s2">Mặc định khi chưa kiểm mã số thuế</span></td><td>Không khấu trừ</td><td>Chưa có nguồn buộc mạng affiliate độc lập khấu trừ thay</td></tr>
          <tr><td><span class="nm">Sale hộ kinh doanh</span><span class="s2">Áp sau khi Kế toán kiểm mã số thuế</span></td><td>Không khấu trừ</td><td>Như trên</td></tr>
          <tr><td><span class="nm">Sale doanh nghiệp</span><span class="s2">Áp sau khi Kế toán kiểm mã số thuế</span></td><td>Không khấu trừ<div class="flgs" style="margin-top:4px"><span class="flg w">${I('receipt')}Cần hóa đơn đầu vào</span></div></td><td>Chưa nhận hóa đơn thì yêu cầu không sang Đã phê duyệt</td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Mẫu dựng sẵn</h2><span class="mute">Mặc định không áp</span></div>
        <div class="y8-t"><span class="ic0">${I('doc')}</span><div><b>Khấu trừ thay 5% GTGT + 5% TNCN</b><small>Sale cá nhân, Sale hộ kinh doanh</small></div><span class="flg d">${I('lock')}Tắt tới khi có trả lời công văn</span><a class="btn sm sec" href="#Y08-soan">Soạn nháp từ mẫu</a></div>
        <div class="y8-t"><span class="ic0">${I('doc')}</span><div><b>10% cho khoản từ 5 triệu đồng/lần (tiền công)</b><small>Sale có thuộc tính "có hợp đồng lao động hoặc quan hệ tiền công" · 0 Sale</small></div><span class="flg d">${I('lock')}Tắt tới khi có trả lời công văn</span><a class="btn sm sec" href="#Y08-soan">Soạn nháp từ mẫu</a></div>
        <div class="pn-f">${I('history', 's16')}<span>Bật trước khi có công văn: bạn gửi yêu cầu, người có Quyền duyệt Chính sách thuế bật kèm lý do ghi Nhật ký</span></div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('bell')}Ngưỡng 1 tỷ đồng/năm</h2></div><div class="pn-b">
        <div class="y8-m"><div class="y8-mh"><span><b>Lê Hoàng Phúc</b><small>Sale cá nhân · ••••••••3307</small></span><span class="flg w">${I('alert')}Đạt 80%</span></div>
          <div class="meter w" role="img" aria-label="Đã chi 80% ngưỡng 1 tỷ đồng"><i style="width:80.2%"></i></div>
          <div class="mlab num"><span>802.000.000đ</span><span>1 tỷ đồng</span></div>
          <p class="y8-n">Gồm YC-2612-00421 12.400.000đ đang xác minh · báo bạn và Sale 15/12</p></div>
        <table class="tb" style="margin-top:12px"><tbody>
          <tr><td><span class="nm">Công ty TNHH Lá Xanh Media</span><span class="s2">Sale doanh nghiệp</span></td><td class="r num">412.800.000đ<span class="s2">41%</span></td></tr>
          <tr><td><span class="nm">Trần Thảo Vy</span><span class="s2">Sale cá nhân</span></td><td class="r num">96.300.000đ<span class="s2">10%</span></td></tr>
        </tbody></table>
      </div><div class="pn-f">${I('info', 's16')}<span>Cộng mọi Sổ, mọi tài khoản cùng Số định danh · cảnh báo ở 80% và khi vượt · không chặn chi</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Phiên bản</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">v2</span><span class="s2">TH-02 · Khấu trừ thay</span></td><td class="w0">${ST.draft}</td></tr>
          <tr><td><span class="nm">v1</span><span class="s2">TH-01 · Không khấu trừ</span></td><td class="w0">${ST.live}</td></tr>
        </tbody></table></section>
    </div>
  </div>
</div>`;

  const taxRows = [
    ['', 'Sale cá nhân', 'GTGT', '5%', 'Theo mẫu · chờ trả lời công văn'],
    ['sel', 'Sale cá nhân', 'TNCN', '5%', 'CV 7403/CT-TMĐT · thu nhập kinh doanh'],
    ['', 'Sale hộ kinh doanh', 'GTGT', '5%', 'Theo mẫu · chờ trả lời công văn'],
    ['', 'Sale hộ kinh doanh', 'TNCN', '5%', 'CV 7403/CT-TMĐT · thu nhập kinh doanh'],
  ].map((r, i) => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td class="w0 num">${i + 1}</td><td>${r[1]}</td><td>${r[2]}</td><td class="r num"><b>${r[3]}</b></td><td class="nw">Không ngưỡng</td><td class="nw">Mỗi lần chi</td><td>${r[4]}</td></tr>`).join('');

  const y08b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách thuế v2 ${ST.draft}</h1>
    <p class="sub"><span class="mono">TH-02</span><span>${I('doc')}Từ mẫu "Khấu trừ thay 5% GTGT + 5% TNCN"</span><span>${I('user')}Bạn soạn · lưu 16/12 14:10</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y08">${I('swap')}So với v1</a></div></div>
  ${flow([['now', 'Soạn · Bạn', 'Kế toán'], ['', 'Mô phỏng · Bạn', 'Yêu cầu chi trả kỳ đã qua'], ['', 'Mở khóa mẫu', 'Khi có trả lời công văn'], ['', 'Duyệt', 'Quyền duyệt Chính sách thuế'], ['', 'Hiệu lực', 'Hệ thống · 00:00 01/02/2027']])}
  <div class="cn w">${I('lock')}<div class="t"><b>Mẫu khấu trừ thay đang tắt tới khi có trả lời công văn.</b> Lưu nháp, mô phỏng được; chưa gửi duyệt được.</div><a class="btn sm sec" href="#">Yêu cầu bật trước…</a></div>
  <section class="pn"><div class="pn-h"><h2>Quy tắc</h2><span class="mute">4 quy tắc · Thành viên và Sale doanh nghiệp vẫn không khấu trừ</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm quy tắc</a></div>
    <table class="tb"><thead><tr><th class="w0">#</th><th>Loại người nhận</th><th>Loại thuế</th><th class="r">Tỉ lệ</th><th>Ngưỡng</th><th>Cơ sở</th><th>Căn cứ pháp lý</th></tr></thead>
      <tbody>${taxRows}</tbody></table></section>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>${I('edit')}Quy tắc 2</h2><span class="mute">Đủ 8 trường mỗi quy tắc</span><span class="sp"></span><a class="btn sm txt" href="#">${I('trash')}Xóa</a></div><div class="pn-b">
      <div class="fg4">
        ${sel('Loại người nhận', 'Sale cá nhân', 'ok')}
        <div class="cfld"><label>Loại thuế</label><span class="seg2"><span class="on">TNCN</span><span>GTGT</span></span></div>
        ${inp('Tỉ lệ', '<span class="tx num">5</span><span class="u">%</span>', 'ok')}
        ${inp('Ngưỡng', '<span class="tx num">0</span><span class="u">đ</span>', '', '<span class="h">0đ = không ngưỡng</span>')}
      </div>
      <div class="fg2" style="margin-top:14px">
        <div class="cfld"><label>Cách áp ngưỡng</label><span class="seg2"><span class="on">Trên toàn bộ số tiền</span><span>Chỉ phần vượt ngưỡng</span></span></div>
        <div class="cfld"><label>Cơ sở tính</label><span class="seg2"><span class="on">Mỗi lần chi</span><span>Cộng dồn năm dương lịch</span></span><span class="h">Cộng dồn tính theo Số định danh, mọi Sổ</span></div>
      </div>
      <div class="fg2" style="margin-top:14px">
        ${inp('Kỳ hiệu lực · bắt đầu', '<span class="tx">01/02/2027 00:00</span>', '', '', 'cal')}
        ${inp('Căn cứ pháp lý', '<span class="tx">CV 7403/CT-TMĐT · thu nhập kinh doanh 5%</span>', 'ok', '<span class="h">Đính văn bản · người duyệt mở được</span>', 'doc')}
      </div>
    </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Mô phỏng · Kỳ tháng 11</h2><span class="sp"></span><span class="mute">14:08</span></div><div class="pn-b">
        <dl class="kv num"><dt>Yêu cầu chịu quy tắc</dt><dd>19 · Sale cá nhân, hộ kinh doanh</dd><dt>Tổng yêu cầu</dt><dd>18.240.000đ</dd><dt>Khấu trừ GTGT</dt><dd>912.000đ</dd><dt>Khấu trừ TNCN</dt><dd>912.000đ</dd><hr><dt>Thực chuyển</dt><dd class="big">16.416.000đ</dd></dl>
      </div><div class="pn-f">${I('info', 's16')}<span>Không sinh Bút toán thật · đính vào yêu cầu duyệt</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Không đổi</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Thành viên: không khấu trừ</span></li>
          <li>${I('check')}<span>Sale doanh nghiệp: không khấu trừ<small>Vẫn cần hóa đơn đầu vào</small></span></li>
          <li>${I('check')}<span>Cảnh báo 80% và 1 tỷ đồng/năm</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Chính sách thuế không áp chế độ đội nhỏ · tài khoản khác duyệt</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;

  out.push({
    id: 'Y08', html: screen('Y08', 'Chính sách thuế', 'FR-96, FR-89, FR-100, FR-35, §9.3 ĐK-13', 'Hà (Kế toán) soạn, người có Quyền duyệt Chính sách thuế duyệt; không có chế độ đội nhỏ. v1 mặc định không khấu trừ. Hai mẫu dựng sẵn tắt tới khi có trả lời công văn: soạn nháp và mô phỏng được, chưa gửi duyệt được. Cảnh báo 80% / 1 tỷ đồng/năm theo Số định danh, không chặn chi.',
      frame({ cap: ['MT·a', 'v1 đang hiệu lực · Lê Hoàng Phúc đạt 80%'], url: 'chinh-sach/thue/TH-01', role: 'KT', active: 'Y08', crumbs: ['Chính sách', 'Chính sách thuế', 'TH-01'], body: y08a })
      + frame({ cap: ['MT·b', 'Nháp v2 từ mẫu khấu trừ thay · chưa gửi duyệt được'], url: 'chinh-sach/thue/TH-02/soan', role: 'KT', active: 'Y08', crumbs: ['Chính sách', 'Chính sách thuế', 'TH-02'], body: y08b, id: 'Y08-soan' }),
      scope('Y08', BASE + `
& .y8-t{display:grid;grid-template-columns:36px minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:14px 20px;border-top:1px solid var(--hair)}
& .y8-t:first-of-type{border-top:0}
& .y8-t b{display:block;font-weight:600}
& .y8-t small{display:block;font-size:13px;color:var(--ink2)}
& .y8-t .ic0{width:36px;height:36px;border-radius:8px;background:var(--field);display:inline-flex;align-items:center;justify-content:center;color:var(--ink2)}
& .y8-t .ic0 svg{width:18px;height:18px}
& .y8-m{display:flex;flex-direction:column;gap:8px}
& .y8-mh{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
& .y8-mh b{display:block;font-weight:600}
& .y8-mh small{display:block;font-size:13px;color:var(--ink2)}
& .y8-n{font-size:13px;color:var(--ink2);margin:0}
& .mlab span:first-child{color:var(--ink);font-weight:600}
& .col .kv{grid-template-columns:150px minmax(0,1fr)}
`))
  });

  return out;
};
