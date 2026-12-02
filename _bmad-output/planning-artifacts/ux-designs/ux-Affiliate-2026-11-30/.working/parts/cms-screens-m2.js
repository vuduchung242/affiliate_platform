// Màn CMS nhóm Mạng trực tiếp (tiền): M07 Tiền vào, M08 Hóa đơn & công nợ, M09 Xử lý nợ,
// M10 Chuyển hình thức · hoàn tiền Nhà bán trực tiếp · chấm dứt, M11 Xuất cho cơ quan quản lý.
// PRD FR-109, FR-110, FR-111, FR-115, FR-117, FR-118, FR-119, FR-120; extract-cms.md S-I6…S-I9, S-I11, S-I12.
// Số liệu dùng chung (giữ khớp giữa các màn):
//   TK nhận tiền nạp + thanh toán hóa đơn: Vietcombank •••• 2468. Mã nạp Trà Mộc An: MLVN0217.
//   Đặt Phòng Xanh (Hợp đồng đối soát, Hạn mức 40.000.000đ, Phí 3% Giá trị thuần, tối thiểu 5.000đ):
//     HDDS-2611-002 = 180 đơn · Giá trị thuần 162.400.000đ · Hoa hồng gốc 12.992.000đ · Phí 4.872.000đ
//     · Hoa hồng sale 12.364.000đ · Tổng Nhà bán trả 17.864.000đ · Doanh thu nền tảng 5.500.000đ · thuế 550.000đ
//     → phải trả 18.414.000đ. Trả 09/12 15:22 (FT26343812290) thiếu mã hóa đơn → hàng đợi; Duyên khớp tay 16/12 10:05, Phong xác nhận 10:40.
//   Học Anh Ngữ Online (Hợp đồng đối soát, Hạn mức 20.000.000đ): 3 hóa đơn quá hạn = 10.860.000đ
//     (HDDS-2608-005 6.240.000đ 97 ngày · HDDS-2609-006 3.440.000đ 67 ngày · HDDS-2610-007 1.180.000đ 36 ngày),
//     Hoa hồng sale đang chờ 8.400.000đ · 42 đơn · 7 Sale. Chiến dịch Tạm dừng do thanh toán từ 11/09.
//   Trà Mộc An (Tài khoản trả trước): nạp trùng 2 × 3.000.000đ 14/12 → YCHT-2612-002 hoàn 3.000.000đ → Số dư trả trước 4.820.000đ (khớp U03).
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp chung ----------
  const TMA = '<span class="chip mk-direct">Trà Mộc An</span>';
  const DPX = '<span class="chip mk-direct">Đặt Phòng Xanh</span>';
  const HAN = '<span class="chip mk-direct">Học Anh Ngữ Online</span>';
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s${s[0] ? ' ' + s[0] : ''}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const kv = (rows, cls = '', st = '') => `<dl class="kv${cls ? ' ' + cls : ''}"${st ? ` style="${st}"` : ''}>${rows.map(r => r === 'hr' ? '<hr>' : `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const inp = (label, val, cls = '', hint = '', icon = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${icon ? I(icon) : ''}${val}</span>${hint}</div>`;
  const opt = (on, b, small, dis = false) => `<a class="opt${on ? ' on' : ''}${dis ? ' dis' : ''}" href="#"><span class="box rad"></span><span class="t"><b>${b}</b>${small ? `<small>${small}</small>` : ''}</span></a>`;
  const dlgHead = (icon, title) => `<div class="dlg-h"><h2>${I(icon)}${title}</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>`;
  const qr = (seed, px = 132) => {
    const n = 25; let s = seed;
    const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
    const inF = (x, y) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inF(x, y) && rnd() > 0.5) d += `M${x} ${y}h1v1h-1z`;
    const fin = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="${px}" height="${px}" role="img" aria-label="Mã QR chuyển khoản (mô phỏng)" style="background:#fff;border-radius:8px;flex:none;box-shadow:inset 0 0 0 1px var(--hair)"><path fill="#10302C" fill-rule="evenodd" d="${d}${fin(0, 0)}${fin(n - 7, 0)}${fin(0, n - 7)}"/></svg>`;
  };
  const css = (id) => `
#${id} .opts .opt{min-height:48px}#${id} .opt .t b{font-size:14px;white-space:normal}#${id} .opt .t small{font-size:13px}
#${id} .opt.dis{color:var(--ink2)}#${id} .opt.dis .t small{color:var(--ink2)}#${id} .opt.dis .box{opacity:.5}
#${id} .cin.ta{height:auto;min-height:72px;align-items:flex-start;padding:8px 10px}#${id} .cin.ta .tx{white-space:normal;line-height:1.45}
#${id} .cin.ro{background:var(--base)}
#${id} .chk2 li span{min-width:0}#${id} .chk2 li.i>svg{color:var(--inf)}
#${id} .s2.ok{color:var(--of)}#${id} .s2.err{color:var(--df)}#${id} .s2.wn{color:var(--pf)}
#${id} .tb td.wrap{white-space:normal}
#${id} .dlg .kv{grid-template-columns:150px minmax(0,1fr);margin:4px 0 16px}#${id} .dlg .chk2{margin:0 0 16px}#${id} .dlg .chk2 li{min-height:0;border-top:0;align-items:flex-start}#${id} .dlg .cfld{margin-bottom:16px}
#${id} .xf{display:flex;flex-direction:column;gap:14px}
#${id} .xf .g-2{gap:14px 16px}
#${id} .red{color:var(--df)}
`;

  // =====================================================================
  // M07 · Tiền vào: sao kê, khớp, hàng đợi (Kế toán công nợ Duyên, 16/12)
  // =====================================================================
  const files = [
    ['saoke-nhantien-1512.xlsx', '15/12 00:00–23:59', '9 dòng · 24.630.000đ', 'Bạn · 16/12 08:40', `<span class="cst wait">${I('clock')}Chờ duyệt</span><span class="s2">Chưa cộng tiền</span>`, `<a class="btn sm lock" aria-disabled="true">${I('lock')}Duyệt</a><span class="s2">Bạn nhập file này</span>`],
    ['saoke-nhantien-1412.xlsx', '14/12 00:00–23:59', '12 dòng · 41.204.000đ', 'Bạn · 15/12 08:35', `<span class="cst ok">${I('check')}Đã duyệt</span><span class="s2">Phong Trần · 15/12 09:10</span>`, '<span class="nw">Khớp 8 · hàng đợi 4</span>'],
    ['saoke-nhantien-0912.xlsx', '09/12 00:00–23:59', '7 dòng · 52.118.000đ', 'Bạn · 10/12 08:30', `<span class="cst ok">${I('check')}Đã duyệt</span><span class="s2">Phong Trần · 10/12 09:02</span>`, '<span class="nw">Khớp 6 · hàng đợi 1</span>'],
  ].map(r => `<tr><td><span class="mono nw">${r[0]}</span><span class="s2">${r[1]}</span></td><td class="r num">${r[2]}</td><td class="nw">${r[3]}</td><td class="w0">${r[4]}</td><td class="w0">${r[5]}</td></tr>`).join('');

  const q = [
    // [lớp, ngày giờ, mã GD, người chuyển, nội dung, số tiền, cờ, gợi ý, trạng thái, nút]
    ['sel', '09/12 15:22', 'FT26343812290', 'CONG TY CP DAT PHONG XANH', 'DPX THANH TOAN T11', '18.414.000đ', `<span class="flg w">${I('receipt')}Thiếu mã hóa đơn</span>`,
      `Gợi ý <span class="mono">HDDS-2611-002</span> · đúng số tiền, đúng tên`,
      `<span class="cst info">${I('hourglass')}Chờ xác nhận khớp tay</span><span class="s2">Bạn khớp 10:05</span>`, `<a class="btn sm sec" href="#M07-khop">Mở</a>`],
    ['', '14/12 09:12 · 09:51', '2 dòng', 'CONG TY TNHH TRA MOC AN', 'MLVN0217', '2 × 3.000.000đ', `<span class="flg w">${I('copy')}Có thể nạp trùng</span>`,
      `Đã cộng cả hai · đã báo chị Mai`,
      `<span class="cst wait">${I('clock')}Chờ Nhà bán trả lời</span>`, `<a class="btn sm sec" href="#">Kết luận…</a>`],
    ['', '14/12 15:02', 'FT26348120577', 'NGUYEN VAN HUNG', 'MLVN0217 NAP HO', '2.000.000đ', `<span class="flg d">${I('user')}Tên người chuyển không khớp</span>`,
      `Không cộng · không có văn bản ủy quyền`,
      `<span class="cst bad">${I('retry')}Chờ hoàn trả</span><span class="s2">Hạn 21/12</span>`, `<a class="btn sm sec" href="#M10-hoan">Hoàn trả…</a>`],
    ['', '14/12 16:40', '<span class="mute">Không có</span>', 'NOP TIEN MAT TAI QUAY', 'HOC ANH NGU TT', '850.000đ', `<span class="flg w">${I('alert')}Không có mã giao dịch</span>`,
      `Gợi ý <span class="mono">HDDS-2608-005</span> · trả một phần`,
      `<span class="cst wait">${I('clock')}Cần kết luận</span>`, `<a class="btn sm sec" href="#">Khớp tay…</a>`],
    ['', '10/12 11:18', 'FT26344577012', 'TRAN THI BICH', 'chuyen tien', '1.500.000đ', `<span class="flg">${I('help')}Không có Mã nạp, mã hóa đơn</span>`,
      `Tiền chưa xác định · không Nhà bán nào trùng tên`,
      `<span class="cst wait">${I('clock')}Cần kết luận</span><span class="s2 err">Quá 3 ngày · đã báo Owner lần 2</span>`, `<a class="btn sm sec" href="#">Kết luận…</a>`],
  ];
  const qTr = q.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><span class="nw">${r[1]}</span><span class="s2 mono">${r[2]}</span></td>
<td><span class="nm mono" style="font-weight:500">${r[3]}</span><span class="s2 mono">${r[4]}</span></td><td class="r"><b class="nw">${r[5]}</b></td>
<td><div class="flgs">${r[6]}</div><span class="s2">${r[7]}</span></td><td class="w0">${r[8]}</td><td class="w0">${r[9]}</td></tr>`).join('');

  const m07list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Tiền vào</h1>
    <p class="sub"><span>${I('bank')}TK nhận tiền nạp Vietcombank •••• 2468</span><span>${I('link')}Khớp theo Mã nạp hoặc mã hóa đơn</span><span>${I('cal')}Thứ Tư, 16/12/2026</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('retry')}Đề xuất đảo khớp…</a><a class="btn" href="#">${I('upload')}Nhập sao kê</a></div></div>

  <section class="pn"><div class="pn-h"><h2>${I('doc')}File sao kê</h2><span class="sp"></span><a class="more" href="#">Tất cả</a></div>
    <table class="tb"><thead><tr><th>File · khoảng ngày</th><th class="r">Ghi có</th><th>Người nhập</th><th class="w0">Trạng thái</th><th class="w0"></th></tr></thead>
      <tbody>${files}</tbody></table>
    <div class="pn-f">${I('lock', 's16')}<span>File chưa duyệt không cộng tiền vào Số dư trả trước và không làm đơn nào khả dụng · người duyệt khác người nhập</span></div>
  </section>

  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi hi"><span class="l">${I('inbox', 's16')}Cần xử lý</span><div class="v">5</div><div class="d">1 mục quá 3 ngày làm việc</div></div>
    <div class="kpi"><span class="l">${I('check', 's16')}Khớp tự động · tháng 12</span><div class="v">38</div><div class="d">312.400.000đ</div></div>
    <div class="kpi"><span class="l">${I('help', 's16')}Tiền chưa xác định</span><div class="v">2.350.000đ</div><div class="d">2 dòng · không cộng Số dư trả trước</div></div>
    <div class="kpi"><span class="l">${I('retry', 's16')}Chờ hoàn trả</span><div class="v">2.000.000đ</div><div class="d">1 dòng · hạn 21/12</div></div>
  </div>

  <nav class="utabs"><a class="on" href="#">Cần xử lý <span class="n">5</span></a><a href="#">Chờ xác nhận khớp tay <span class="n">1</span></a><a href="#">Chờ hoàn trả <span class="n">1</span></a><a href="#">Đã đóng <span class="n">42</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Dòng sao kê</th><th>Người chuyển · nội dung</th><th class="r">Số tiền</th><th>Loại · gợi ý</th><th class="w0">Trạng thái</th><th class="w0"></th></tr></thead>
      <tbody>${qTr}</tbody>
    </table>
    <div class="pn-f">${I('lock', 's16')}<span>Chỉ đóng mục khi có kết luận: khớp tay có xác nhận, chờ hoàn trả, Sự cố hoặc ghi chú giải thích</span></div>
  </section>
</div>`;

  const m07match = (asMatcher) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Khớp tay <span class="mono" style="font-size:22px">FT26343812290</span><span class="cst info">${I('hourglass')}Chờ xác nhận</span></h1>
    <p class="sub"><span>${I('store')}Đặt Phòng Xanh</span><span>${I('receipt')}<span class="mono">HDDS-2611-002</span></span><span>${I('user')}Khớp: ${asMatcher ? 'Bạn' : 'Duyên Lê'} · 16/12 10:05</span></p></div>
    <div class="acts"><a class="btn sec" href="#U01">${I('msg')}KN-2612-0094</a></div></div>
  ${flow([['done', 'Nhập sao kê · Duyên', 'Kế toán công nợ · 10/12'], ['done', 'Duyệt file · Phong', 'Khác người nhập · 10/12'], ['done', asMatcher ? 'Khớp tay · Bạn' : 'Khớp tay · Duyên', 'Kế toán công nợ · 16/12'], ['now', asMatcher ? 'Xác nhận · người khác' : 'Xác nhận · Bạn', 'Tài khoản khác người khớp'], ['', 'Ghi thanh toán', 'Hệ thống · ngay khi xác nhận']])}
  <div class="cn w">${I('pause')}<div class="t"><b>Chiến dịch của Đặt Phòng Xanh Tạm dừng do thanh toán từ 11/12</b> · hệ thống chưa thấy thanh toán hóa đơn tháng 11</div></div>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('bank')}Dòng sao kê</h2><span class="sp"></span><span class="mute">saoke-nhantien-0912.xlsx</span></div><div class="pn-b">
      ${kv([['Ngày', '09/12/2026 15:22'], ['Mã giao dịch', '<span class="mono">FT26343812290</span>'], ['Người chuyển', '<span class="mono">CONG TY CP DAT PHONG XANH</span>'], ['Nội dung', '<span class="mono">DPX THANH TOAN T11</span>'], 'hr', ['Số tiền', '<span class="big">18.414.000đ</span>']], 'num')}
    </div></section>
    <section class="pn"><div class="pn-h"><h2>${I('receipt')}Hóa đơn được khớp</h2><span class="sp"></span><span class="cst bad">${I('x')}Quá hạn 6 ngày</span></div><div class="pn-b">
      ${kv([['Mã', '<span class="mono">HDDS-2611-002</span> · Hóa đơn đối soát'], ['Nhà bán', 'Đặt Phòng Xanh · Hợp đồng đối soát'], ['Kỳ', 'Đơn khóa tháng 11 · 180 đơn'], ['Lập · hạn', '01/12 · 10/12/2026'], 'hr', ['Phải trả', '<span class="big">18.414.000đ</span>']], 'num')}
    </div></section>
  </div>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}4/4 đạt</span></div><div class="pn-b">
      <ul class="chk2">
        <li>${I('check')}<span>Đúng số tiền hóa đơn<small>18.414.000đ = 18.414.000đ</small></span></li>
        <li>${I('check')}<span>Tên người chuyển khớp tên doanh nghiệp đã sàng lọc</span></li>
        <li>${I('check')}<span>Hóa đơn chưa có thanh toán nào khác</span></li>
        <li>${I('check')}<span>Mã giao dịch chưa khớp ở dòng nào khác</span></li>
        <li class="i">${I('msg')}<span>Ghi chú của người khớp<small>"Nhà bán gửi ủy nhiệm chi qua KN-2612-0094, nội dung ghi T11 thay mã hóa đơn"</small></span></li>
      </ul>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Khi xác nhận</h2></div><div class="pn-b">
      <ul class="chk2">
        <li class="i">${I('receipt')}<span>HDDS-2611-002 → Đã thanh toán ngày 09/12<small>Theo ngày trên sao kê, trước hạn 10/12 · không tính Phí trả chậm</small></span></li>
        <li class="i">${I('coin')}<span>180 đơn đạt Điều kiện khả dụng<small>Hoa hồng sale 12.364.000đ chuyển khả dụng</small></span></li>
        <li class="i">${I('play')}<span>Chiến dịch của Đặt Phòng Xanh chạy lại</span></li>
        <li class="i">${I('bell')}<span>Báo Nhà bán và trả lời KN-2612-0094</span></li>
      </ul>
    </div></section>
  </div>
  <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
    <ul class="chk2">
      ${asMatcher ? `<li class="d">${I('x')}<span>Bạn là người khớp tay dòng này<small>Khớp tay cần một tài khoản khác xác nhận</small></span></li>` : `<li>${I('check')}<span>Bạn không phải người khớp<small>Người khớp: Duyên Lê · Kế toán công nợ</small></span></li>`}
      <li>${I('check')}<span>Không liên quan Đặt Phòng Xanh<small>Theo danh sách ${asMatcher ? 'bạn' : 'Phong'} tự khai</small></span></li>
    </ul>
  </div></section>
</div>
${asMatcher
      ? `<div class="abar"><span class="note">${I('lock')}Bạn khớp tay dòng này nên không xác nhận được · cần tài khoản khác có Quyền xác nhận khớp tay</span>
  <a class="btn sec" href="#">Hủy khớp</a><a class="btn lock" aria-disabled="true">${I('check')}Xác nhận khớp</a></div>`
      : `<div class="abar"><span class="note">${I('info')}Xác nhận xong, đổi lại phải qua đề xuất đảo khớp</span>
  <a class="btn danger" href="#">${I('x')}Không xác nhận…</a><a class="btn" href="#M08">${I('check')}Xác nhận khớp</a></div>`}`;

  out.push({
    id: 'M07', html: screen('M07', 'Tiền vào: sao kê, khớp, hàng đợi', 'FR-109, FR-111, FR-117, S-I6', 'Duyên nhập sao kê tài khoản nhận tiền nạp; tài khoản khác duyệt file mới cộng tiền. Dòng không khớp Mã nạp / mã hóa đơn vào hàng đợi. Khớp tay cần tài khoản khác xác nhận: Duyên thấy nút khóa, Phong xác nhận.',
      frame({ cap: ['MT·a', 'Duyên · hàng đợi tiền vào, file 15/12 chờ duyệt · 16/12 10:20'], url: 'mang-truc-tiep/tien-vao', role: 'CN', active: 'M07', crumbs: ['Mạng trực tiếp', 'Tiền vào'], body: m07list })
      + frame({ id: 'M07-khop', cap: ['MT·b', 'Duyên (người khớp) mở lại · nút Xác nhận khóa'], url: 'mang-truc-tiep/tien-vao/FT26343812290', role: 'CN', active: 'M07', crumbs: ['Mạng trực tiếp', 'Tiền vào', 'FT26343812290'], body: m07match(true) })
      + frame({ cap: ['MT·c', 'Phong xác nhận khớp tay · 16/12 10:40'], url: 'mang-truc-tiep/tien-vao/FT26343812290', role: 'OW', active: 'M07', crumbs: ['Mạng trực tiếp', 'Tiền vào', 'FT26343812290'], body: m07match(false) }),
      css('M07') + `#M07 .tb td .nm.mono{font-size:13px}#M07 .flgs{flex-wrap:nowrap}#M07 .flg{white-space:nowrap}`)
  });

  // =====================================================================
  // M08 · Hóa đơn, công nợ, Hạn mức (Duyên 16/12 15:00 · Phong duyệt Hạn mức)
  // =====================================================================
  const gauge = (pct, cls = '') => `<span class="m8-g${cls ? ' ' + cls : ''}" role="img" aria-label="${pct}% Hạn mức"><i style="width:${Math.min(pct, 100)}%"></i></span>`;
  const debt = [
    [DPX, 'Hợp đồng đối soát', '40.000.000đ', `<span class="s2 wn">Đề xuất 60.000.000đ · chờ duyệt</span>`, '26.300.000đ', 66, '', '<span class="s2">66% · dự kiến 31/12: 51.200.000đ</span>', '<span class="mute">0đ</span>', `<span class="cst ok">${I('play')}Đang chạy</span><span class="s2">Chạy lại 16/12 10:40</span>`, `<a class="btn sm sec" href="#M08-han-muc">Đề xuất</a>`],
    [HAN, 'Hợp đồng đối soát', '20.000.000đ', '', '10.860.000đ', 54, 'd', '<span class="s2">54%</span>', `<b class="red">10.860.000đ</b><span class="s2">3 hóa đơn · lâu 97 ngày</span>`, `<span class="cst bad">${I('pause')}Tạm dừng do thanh toán</span><span class="s2">Từ 11/09</span>`, `<a class="btn sm sec" href="#M09">Xử lý nợ</a>`],
    [TMA, 'Tài khoản trả trước', '<span class="mute">—</span>', `<span class="s2">Chị Mai xin chuyển · 14/12</span>`, '<span class="mute">Phải thu 0đ</span>', -1, '', '<span class="s2">Số dư trả trước 7.820.000đ</span>', '<span class="mute">0đ</span>', `<span class="cst ok">${I('play')}Đang chạy</span>`, `<a class="btn sm sec" href="#M10">Chuyển</a>`],
  ].map(r => `<tr><td>${r[0]}<span class="s2">${r[1]}</span></td><td class="r"><span class="nw">${r[2]}</span>${r[3]}</td><td class="r"><b class="nw">${r[4]}</b>${r[5] >= 0 ? gauge(r[5], r[6]) : ''}${r[7]}</td><td class="r">${r[8]}</td><td class="w0">${r[9]}</td><td class="w0">${r[10]}</td></tr>`).join('');
  const docs = [
    ['HDDS-2611-002', 'Hóa đơn đối soát', DPX, 'T11 · lập 01/12', '10/12', '18.414.000đ', '<span class="mono">1C26TMV 0000412</span><span class="s2">6.050.000đ</span>', `<span class="cst ok">${I('check')}Đã thanh toán 09/12</span><span class="s2">Khớp tay · Phong xác nhận 16/12</span>`],
    ['BK-2611-TMA', 'Bảng kê tháng', TMA, 'T11 · lập 01/12', '<span class="mute">—</span>', '3.172.000đ', '<span class="mono">1C26TMV 0000409</span><span class="s2">572.000đ</span>', `<span class="cst ok">${I('check')}Đã gửi Nhà bán</span><span class="s2">Đã trừ Số dư trả trước</span>`],
    ['CTN-2612-0032', 'Chứng từ nạp tiền', TMA, '14/12 09:51', '<span class="mute">—</span>', '3.000.000đ', '<span class="mute">Không xuất · khoản nạp</span>', `<span class="cst wait">${I('copy')}Có thể nạp trùng</span><span class="s2">Hoàn qua YCHT-2612-002</span>`],
    ['HDDS-2610-007', 'Hóa đơn đối soát', HAN, 'T10 · lập 01/11', '10/11', '1.180.000đ', '<span class="mono">1C26TMV 0000377</span><span class="s2">580.000đ</span>', `<span class="cst bad">${I('x')}Quá hạn 36 ngày</span>`],
    ['HDDS-2609-006', 'Hóa đơn đối soát', HAN, 'T9 · lập 01/10', '10/10', '3.440.000đ', '<span class="mono">1C26TMV 0000341</span><span class="s2">640.000đ</span>', `<span class="cst bad">${I('x')}Quá hạn 67 ngày</span>`],
    ['HDDS-2608-005', 'Hóa đơn đối soát', HAN, 'T8 · lập 01/09', '10/09', '6.240.000đ', '<span class="mono">1C26TMV 0000298</span><span class="s2">1.240.000đ</span>', `<span class="cst bad">${I('x')}Quá hạn 97 ngày</span><span class="s2 err">Trong hàng đợi xử lý nợ</span>`],
  ].map((r, i) => `<tr${i === 0 ? ' class="sel"' : ''}><td><a class="lk mono" href="${i === 0 ? '#M08-hoa-don' : '#'}">${r[0]}</a><span class="s2">${r[1]}</span></td><td>${r[2]}</td><td class="nw">${r[3]}</td><td class="nw">${r[4]}</td><td class="r"><b>${r[5]}</b></td><td>${r[6]}</td><td class="w0">${r[7]}</td></tr>`).join('');
  const m08list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Hóa đơn & công nợ</h1>
    <p class="sub"><span>${I('cal')}Lập hóa đơn ngày 01 · hạn thanh toán ngày 10</span><span>${I('receipt')}Hóa đơn GTGT chỉ trên Doanh thu của nền tảng</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất</a><a class="btn sec" href="#">${I('edit')}Lập hóa đơn điều chỉnh</a></div></div>

  <section class="pn"><div class="pn-h"><h2>${I('scale')}Công nợ theo Nhà bán</h2><span class="sp"></span><span class="mute">16/12 15:30</span></div>
    <table class="tb"><thead><tr><th>Nhà bán · hình thức</th><th class="r">Hạn mức công nợ</th><th class="r">Dư nợ</th><th class="r">Quá hạn</th><th class="w0">Chiến dịch</th><th class="w0"></th></tr></thead>
      <tbody>${debt}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Dư nợ = hóa đơn chưa thanh toán + Tổng Nhà bán trả tạm tính của đơn chưa lập hóa đơn · vượt Hạn mức thì Chiến dịch tự Tạm dừng do thanh toán</span></div>
  </section>

  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">6</span></a><a href="#">Hóa đơn đối soát <span class="n">4</span></a><a href="#">Hóa đơn GTGT <span class="n">5</span></a><a href="#">Bảng kê tháng <span class="n">1</span></a><a href="#">Chứng từ nạp tiền <span class="n">1</span></a><a href="#">Hóa đơn đòi tiền <span class="n">0</span></a><a href="#">Hóa đơn điều chỉnh <span class="n">0</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã chứng từ, mã đơn</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Lập</small>09/2026 → 12/2026${I('chev-d')}</span>
    <span class="fsel"><small>Trạng thái</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">6 chứng từ</span>
  </div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Chứng từ</th><th>Nhà bán</th><th>Kỳ · lập</th><th>Hạn</th><th class="r">Số tiền</th><th>Hóa đơn GTGT</th><th class="w0">Trạng thái</th></tr></thead>
      <tbody>${docs}</tbody></table>
    <div class="pn-f">${I('lock', 's16')}<span>Hóa đơn đã xuất không sửa · điều chỉnh qua hóa đơn điều chỉnh hoặc Giao dịch bù trừ ở hóa đơn kế tiếp</span></div>
  </section>
</div>`;

  const ord = [
    ['DPX-87102', '02/11 21:14', 'Trần Thảo Vy', '1.850.000đ', '148.000đ', '55.500đ', '148.000đ', '203.500đ'],
    ['DPX-87156', '04/11 10:02', 'Lê Hoàng Phúc', '2.400.000đ', '192.000đ', '72.000đ', '192.000đ', '264.000đ'],
    ['DPX-87211', '07/11 19:40', '', '650.000đ', '52.000đ', '19.500đ', '0đ', '71.500đ'],
    ['DPX-87340', '12/11 08:55', 'Trần Thảo Vy', '3.200.000đ', '256.000đ', '96.000đ', '256.000đ', '352.000đ'],
    ['DPX-87418', '18/11 22:31', 'Công ty TNHH Lá Xanh Media', '150.000đ', '12.000đ', '5.000đ', '12.000đ', '17.000đ', 'tối thiểu'],
    ['DPX-87503', '25/11 13:07', 'Lê Hoàng Phúc', '1.200.000đ', '96.000đ', '36.000đ', '96.000đ', '132.000đ'],
  ].map(r => `<tr><td><a class="lk mono" href="#O02">${r[0]}</a><span class="s2">Đặt ${r[1]}</span></td><td>${r[2] ? `<span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">Link sale</span>` : '<span class="mute">Không có Sale · qua app</span>'}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]}${r[8] ? `<span class="s2">${r[8]}</span>` : ''}</td><td class="r">${r[6]}</td><td class="r"><b>${r[7]}</b></td></tr>`).join('');
  const m08inv = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">HDDS-2611-002</span><span class="cst ok">${I('check')}Đã thanh toán</span></h1>
    <p class="sub"><span>${I('store')}Đặt Phòng Xanh · Hợp đồng đối soát</span><span>${I('cal')}Đơn khóa tháng 11 · 180 đơn</span><span>Lập 01/12 · hạn 10/12</span><span>${I('bank')}Trả 09/12 · khớp tay</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}PDF</a><a class="btn sec" href="#">${I('edit')}Hóa đơn điều chỉnh…</a></div></div>
  <section class="pn"><div class="pn-h"><h2>Đối soát từng đơn</h2><span class="sp"></span><span class="mute">Phí dịch vụ 3% Giá trị thuần, tối thiểu 5.000đ · Chính sách phí PH-02</span></div>
    <table class="tb"><thead><tr><th>Mã đơn · đặt lúc</th><th>Sale</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng gốc</th><th class="r">Phí dịch vụ</th><th class="r">Hoa hồng sale chuyển cho Sale</th><th class="r">Tổng Nhà bán trả</th></tr></thead>
      <tbody>${ord}
        <tr><td colspan="7" class="mute">… 174 đơn khác</td></tr>
        <tr class="tot"><td colspan="2">Cộng 180 đơn</td><td class="r">162.400.000đ</td><td class="r">12.992.000đ</td><td class="r">4.872.000đ</td><td class="r">12.364.000đ</td><td class="r">17.864.000đ</td></tr>
        <tr><td colspan="6"><span class="nm" style="font-weight:400">Phí không gắn đơn</span><span class="s2">Thuê bao tháng 0đ · không có Phí tối thiểu tháng</span></td><td class="r">0đ</td></tr>
        <tr><td colspan="6"><span class="nm" style="font-weight:400">Giao dịch bù trừ đã duyệt</span><span class="s2">Không có · GDBT-2611-019 bị từ chối</span></td><td class="r">0đ</td></tr>
        <tr><td colspan="6"><span class="nm" style="font-weight:400">Thuế GTGT 10% trên Doanh thu của nền tảng</span><span class="s2">5.500.000đ = 17.864.000đ − 12.364.000đ</span></td><td class="r">550.000đ</td></tr>
        <tr class="tot"><td colspan="6">Nhà bán phải trả</td><td class="r">18.414.000đ</td></tr>
      </tbody></table>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('receipt')}Hóa đơn GTGT đi kèm</h2><span class="sp"></span><span class="mono mute">1C26TMV 0000412</span></div><div class="pn-b">
      ${kv([['Phí dịch vụ', '4.872.000đ'], ['Hoa hồng gốc đơn không có Sale', '628.000đ'], ['Doanh thu của nền tảng', '<b>5.500.000đ</b>'], ['Thuế GTGT 10%', '550.000đ'], 'hr', ['Cộng hóa đơn', '<span class="big">6.050.000đ</span>']], 'num', 'grid-template-columns:220px minmax(0,1fr)')}
    </div><div class="pn-f">${I('info', 's16')}<span>Hoa hồng sale 12.364.000đ chuyển cho Sale, không lên hóa đơn GTGT</span></div></section>
    <section class="pn"><div class="pn-h"><h2>${I('bank')}Thanh toán & phân bổ</h2></div><div class="pn-b">
      ${kv([['Nhận', '09/12 15:22 · 18.414.000đ'], ['Mã giao dịch', '<span class="mono">FT26343812290</span>'], ['Khớp', 'Khớp tay · Duyên Lê 16/12 10:05<br><span class="mute">Phong Trần xác nhận 10:40</span>'], ['Phân bổ', 'Theo ngày khóa đơn tăng dần, Hoa hồng gốc trước'], ['Kết quả', '180/180 đơn khả dụng · trả thừa 0đ']], '', 'grid-template-columns:120px minmax(0,1fr)')}
    </div><div class="pn-f">${I('history', 's16')}<span>Mỗi lần phân bổ lưu vết</span></div></section>
  </div>
</div>`;

  const hist = [['T6', '12.840.000đ', '08/07'], ['T7', '14.120.000đ', '09/08'], ['T8', '15.300.000đ', '07/09'], ['T9', '13.960.000đ', '09/10'], ['T10', '16.780.000đ', '08/11'], ['T11', '18.414.000đ', '09/12 · khớp tay']]
    .map(r => `<tr><td>${r[0]}/2026</td><td class="r">${r[1]}</td><td><span class="nw" style="color:var(--of)">${I('check', 's16')} Trả ${r[2]}</span></td></tr>`).join('');
  const m08limit = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Hạn mức công nợ · Đặt Phòng Xanh <span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('user')}Đề xuất: Duyên Lê · 16/12 14:20</span><span>${I('sliders')}Thay đổi cấu hình tài chính</span></p></div>
    <div class="acts"><a class="btn sec" href="#M08">${I('receipt')}Hóa đơn của Nhà bán</a></div></div>
  ${flow([['done', 'Đề xuất · Duyên', 'Kế toán công nợ · 16/12 14:20'], ['now', 'Duyệt · Bạn', 'Người có Quyền duyệt Hạn mức'], ['', 'Hiệu lực', 'Hệ thống · từ lúc duyệt, không áp ngược']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Thay đổi</h2></div>
        <table class="tb"><thead><tr><th>Mục</th><th class="r">Hiện tại</th><th class="r">Đề xuất</th></tr></thead><tbody>
          <tr class="sel"><td><span class="nm">Hạn mức công nợ</span></td><td class="r">40.000.000đ</td><td class="r"><b>60.000.000đ</b><span class="s2 wn">+50%</span></td></tr>
          <tr><td>Hạn thanh toán hóa đơn</td><td class="r">Ngày 10</td><td class="r mute">Không đổi</td></tr>
          <tr><td>Quy tắc Phí</td><td class="r">PH-02 · 3% Giá trị thuần</td><td class="r mute">Không đổi</td></tr>
        </tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>Lý do</h2></div><div class="pn-b">
        <p>Mùa Tết, đặt phòng tháng 1–2 năm trước gấp 1,9 lần tháng 11. Sáu hóa đơn gần đây đều trả trước hạn. Giữ 40.000.000đ thì Chiến dịch tự tạm dừng khoảng 24/12.</p>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Thanh toán 6 tháng</h2></div>
        <table class="tb"><thead><tr><th>Hóa đơn</th><th class="r">Số tiền</th><th>Thanh toán</th></tr></thead><tbody>${hist}</tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Dư nợ</h2></div><div class="pn-b">
        ${kv([['Hiện tại', '<b>26.300.000đ</b>'], ['So Hạn mức cũ', `66%${gauge(66)}`], ['So Hạn mức mới', `44%${gauge(44)}`], 'hr', ['Dự kiến 31/12', '51.200.000đ<br><span class="mute">Vượt 40.000.000đ khoảng 24/12</span>']], 'num', 'grid-template-columns:130px minmax(0,1fr)')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không phải người đề xuất<small>Người đề xuất: Duyên Lê</small></span></li>
          <li>${I('check')}<span>Không liên quan Đặt Phòng Xanh<small>Theo danh sách bạn tự khai</small></span></li>
          <li class="i">${I('history')}<span>Ghi Nhật ký kiểm toán khi duyệt hoặc từ chối</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Duyệt xong áp ngay cho dư nợ hiện tại</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#M08">${I('check')}Duyệt 60.000.000đ</a></div>`;

  out.push({
    id: 'M08', html: screen('M08', 'Hóa đơn, công nợ, Hạn mức', 'FR-110, FR-111, FR-95, S-I7', 'Duyên theo dõi dư nợ từng Nhà bán so với Hạn mức công nợ và mọi chứng từ. Hóa đơn đối soát liệt kê từng đơn; hóa đơn GTGT chỉ trên Doanh thu của nền tảng. Hạn mức là thay đổi cấu hình tài chính: Duyên đề xuất, người khác có Quyền duyệt.',
      frame({ cap: ['MT·a', 'Duyên · công nợ và chứng từ · 16/12 15:30'], url: 'mang-truc-tiep/hoa-don', role: 'CN', active: 'M08', crumbs: ['Mạng trực tiếp', 'Hóa đơn & công nợ'], body: m08list })
      + frame({ id: 'M08-hoa-don', cap: ['MT·b', 'Hóa đơn đối soát tháng 11 của Đặt Phòng Xanh'], url: 'mang-truc-tiep/hoa-don/HDDS-2611-002', role: 'CN', active: 'M08', crumbs: ['Mạng trực tiếp', 'Hóa đơn & công nợ', 'HDDS-2611-002'], body: m08inv })
      + frame({ id: 'M08-han-muc', cap: ['MT·c', 'Phong duyệt đề xuất Hạn mức của Duyên'], url: 'mang-truc-tiep/han-muc/DPX', role: 'OW', active: 'M08', crumbs: ['Mạng trực tiếp', 'Hóa đơn & công nợ', 'Hạn mức · Đặt Phòng Xanh'], body: m08limit }),
      css('M08') + `#M08 .m8-g{display:block;height:6px;width:132px;margin:6px 0 2px auto;border-radius:3px;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);overflow:hidden}
#M08 .m8-g i{display:block;height:100%;background:var(--primary)}#M08 .m8-g.d i{background:var(--df)}
#M08 .kv dd .m8-g{margin:6px 0 0;width:160px}#M08 .pn-b p{line-height:1.55}`)
  });

  // =====================================================================
  // M09 · Xử lý nợ (Duyên xem hàng đợi · Phong quyết)
  // =====================================================================
  const invRows = `<tr><td><a class="lk mono" href="#M08">HDDS-2608-005</a><span class="s2">Hạn 10/09</span></td><td><b class="red">97 ngày</b></td><td class="r">6.240.000đ</td><td class="r">5.000.000đ<span class="s2">25 đơn</span></td></tr>
<tr><td><a class="lk mono" href="#M08">HDDS-2609-006</a><span class="s2">Hạn 10/10</span></td><td>67 ngày</td><td class="r">3.440.000đ</td><td class="r">2.800.000đ<span class="s2">14 đơn</span></td></tr>
<tr><td><a class="lk mono" href="#M08">HDDS-2610-007</a><span class="s2">Hạn 10/11</span></td><td>36 ngày</td><td class="r">1.180.000đ</td><td class="r">600.000đ<span class="s2">3 đơn</span></td></tr>
<tr class="tot"><td colspan="2">Cộng</td><td class="r">10.860.000đ</td><td class="r">8.400.000đ</td></tr>`;
  const m09queue = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Xử lý nợ</h1>
    <p class="sub"><span>${I('clock')}Vào hàng đợi khi hóa đơn quá hạn 90 ngày</span><span>${I('store')}Quyết định áp theo Nhà bán</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi hi"><span class="l">${I('inbox', 's16')}Chờ quyết</span><div class="v">1</div><div class="d">10.860.000đ</div></div>
    <div class="kpi"><span class="l">${I('users', 's16')}Hoa hồng sale đang chờ</span><div class="v">8.400.000đ</div><div class="d">42 đơn · 7 Sale</div></div>
    <div class="kpi"><span class="l">${I('hourglass', 's16')}Sắp vào hàng đợi</span><div class="v">0</div><div class="d">Hóa đơn quá hạn 60–89 ngày</div></div>
    <div class="kpi"><span class="l">Tổn thất đã ghi · 2026</span><div class="v">0đ</div><div class="d">Chưa có quyết định nào</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Chờ quyết <span class="n">1</span></a><a href="#">Đang đòi <span class="n">0</span></a><a href="#">Đã ghi Tổn thất <span class="n">0</span></a><a href="#">Đã thu đủ <span class="n">0</span></a></nav>
  <section class="pn">
    <table class="tb"><thead><tr><th>Nhà bán</th><th class="r">Nợ quá hạn</th><th>Hóa đơn</th><th class="r">Hoa hồng sale đang chờ</th><th>Vào hàng đợi</th><th class="w0">Trạng thái</th><th class="w0"></th></tr></thead><tbody>
      <tr class="sel"><td>${HAN}<span class="s2">Hợp đồng đối soát</span></td><td class="r"><b class="red">10.860.000đ</b><span class="s2">Lâu 97 ngày</span></td>
        <td><span class="mono">HDDS-2608-005</span><span class="s2">+ 2 hóa đơn khác</span></td><td class="r">8.400.000đ<span class="s2">42 đơn · 7 Sale</span></td>
        <td><span class="nw">09/12 · 7 ngày</span><span class="s2">Báo lại sau 30 ngày</span></td><td class="w0"><span class="cst wait">${I('clock')}Chờ quyết</span><span class="s2">Người có Quyền xử lý nợ</span></td><td class="w0"><a class="btn sm sec" href="#M09-quyet">Mở</a></td></tr>
    </tbody></table>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('history')}Đã đòi · Học Anh Ngữ Online</h2></div>
      <div class="arow i">${I('mail')}<div class="t">Nhắc nợ tự động 5 lần<small>11/09, 18/09, 10/10, 10/11, 09/12 · email + Cổng Nhà bán</small></div></div>
      <div class="arow i">${I('phone')}<div class="t">Duyên gọi Chủ Nhà bán · 14/12<small>Báo khó khăn dòng tiền, hẹn trả hóa đơn tháng 8 trong tháng 1</small></div></div>
      <div class="arow">${I('coin')}<div class="t">Nộp tiền mặt 850.000đ · 14/12<small>Không có mã giao dịch · chờ khớp tay ở Tiền vào</small></div><a class="btn sm txt" href="#M07">Mở</a></div>
      <div class="arow">${I('store-x')}<div class="t">Tú đang soạn đề xuất chấm dứt hợp đồng<small>Lý do vi phạm: không thanh toán</small></div><a class="btn sm txt" href="#M10-cham-dut">Mở</a></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>Hóa đơn chưa thanh toán</h2></div>
      <table class="tb"><thead><tr><th>Hóa đơn</th><th>Quá hạn</th><th class="r">Số tiền</th><th class="r">Hoa hồng sale</th></tr></thead><tbody>${invRows}</tbody></table>
    </section>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Kế toán công nợ chuẩn bị hồ sơ · người có Quyền xử lý nợ quyết định</span>
  <a class="btn sec" href="#">${I('edit')}Thêm ghi chú</a><a class="btn lock" aria-disabled="true">${I('check')}Quyết định…</a></div>`;

  const m09page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Học Anh Ngữ Online <span class="cst wait">${I('clock')}Chờ quyết</span></h1>
    <p class="sub"><span>${I('receipt')}Hợp đồng đối soát</span><span>${I('inbox')}Vào hàng đợi 09/12 · 7 ngày</span><span>${I('pause')}Chiến dịch Tạm dừng do thanh toán từ 11/09</span></p></div>
    <div class="acts"><a class="btn sec" href="#M08">${I('receipt')}Hóa đơn</a></div></div>
  ${flow([['done', 'Quá hạn 90 ngày', 'Hệ thống · 09/12'], ['done', 'Hồ sơ · Duyên', 'Kế toán công nợ · 14/12'], ['now', 'Quyết định · Bạn', 'Người có Quyền xử lý nợ'], ['', 'Báo Sale, Nhà bán', 'Hệ thống · ngay khi quyết']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hóa đơn chưa thanh toán</h2><span class="sp"></span><span class="mute">Áp cho mọi đơn chưa được trả của Nhà bán</span></div>
        <table class="tb"><thead><tr><th>Hóa đơn</th><th>Quá hạn</th><th class="r">Số tiền</th><th class="r">Trong đó Hoa hồng sale</th></tr></thead><tbody>${invRows}</tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>1 · Khoản nợ 10.860.000đ</h2></div><div class="pn-b"><div class="opts">
        ${opt(true, 'Tiếp tục đòi', 'Giữ trong hàng đợi, nhắc nợ tiếp · Chiến dịch vẫn tạm dừng')}
        ${opt(false, 'Ghi Tổn thất', 'Thu được sau này thì ghi giảm Tổn thất')}
      </div></div></section>
      <section class="pn"><div class="pn-h"><h2>2 · Hoa hồng sale đang chờ 8.400.000đ</h2></div><div class="pn-b"><div class="opts">
        ${opt(true, 'Chủ hệ thống tự chi · ghi Tổn thất', '42 Bút toán Hoa hồng sale chuyển khả dụng, chi ở Kỳ chi trả kế tiếp')}
        ${opt(false, 'Hủy theo Điều khoản Sale', 'Bút toán đảo, mã lý do "Nhà bán không thanh toán" · Nhà bán trả sau thì ghi lại')}
      </div></div></section>
      <div class="cn">${I('scale')}<div class="t"><b>Tổn thất ghi ngay 8.400.000đ</b> · còn đòi Nhà bán 10.860.000đ</div></div>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Sale bị ảnh hưởng</h2><span class="sp"></span><span class="mute">7 Sale</span></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm" style="font-weight:400">Trần Thảo Vy</span><span class="s2">12 đơn</span></td><td class="r">2.400.000đ</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Lê Hoàng Phúc</span><span class="s2">10 đơn</span></td><td class="r">2.000.000đ</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Công ty TNHH Lá Xanh Media</span><span class="s2">8 đơn</span></td><td class="r">1.600.000đ</td></tr>
          <tr><td><span class="nm" style="font-weight:400">4 Sale khác</span><span class="s2">12 đơn</span></td><td class="r">2.400.000đ</td></tr>
        </tbody></table>
        <div class="pn-f">${I('bell', 's16')}<span>Mỗi Sale nhận thông báo kết quả</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>Hồ sơ của Duyên</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="i">${I('mail')}<span>Nhắc nợ 5 lần từ 11/09</span></li>
          <li class="i">${I('phone')}<span>Gọi 14/12: hẹn trả trong tháng 1</span></li>
          <li class="w">${I('coin')}<span>850.000đ tiền mặt chờ khớp tay</span></li>
          <li class="w">${I('store-x')}<span>Tú đang soạn đề xuất chấm dứt</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không liên quan Nhà bán và 7 Sale<small>Theo danh sách bạn tự khai</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Quyết định ghi Nhật ký kiểm toán</span>
  <a class="btn sec" href="#M09">Để sau</a><a class="btn" href="#M09-xac-nhan">${I('check')}Quyết định…</a></div>`;
  const m09dlg = `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('scale', 'Xác nhận xử lý nợ')}
  ${kv([['Nhà bán', 'Học Anh Ngữ Online'], ['Khoản nợ', '<b>Tiếp tục đòi</b> · 10.860.000đ'], ['Hoa hồng sale', '<b>Chủ hệ thống tự chi</b> · 8.400.000đ'], ['Tổn thất ghi ngay', '<b class="red">8.400.000đ</b>']], 'num')}
  <ul class="chk2">
    <li class="i">${I('ledger')}<span>42 Bút toán Hoa hồng sale chuyển khả dụng<small>Chi ở Kỳ chi trả tháng 1</small></span></li>
    <li class="i">${I('coin')}<span>Tiền thu từ Nhà bán sau này ghi giảm Tổn thất</span></li>
    <li class="i">${I('bell')}<span>7 Sale và Chủ Nhà bán nhận thông báo</span></li>
    <li class="i">${I('clock')}<span>Mục sang Đang đòi · báo lại bạn sau 30 ngày</span></li>
  </ul>
  ${inp('Lý do', '<span class="tx">Nhà bán hẹn trả tháng 1; giữ quyền lợi Sale vì lỗi không do Sale.</span>', 'ta')}
  <div class="btns2"><a class="btn sec" href="#M09-quyet">Hủy</a><a class="btn" href="#M09">${I('check')}Xác nhận</a></div>
</div>`;

  out.push({
    id: 'M09', html: screen('M09', 'Xử lý nợ', 'FR-110, FR-109, FR-111, S-I7', 'Hóa đơn quá hạn 90 ngày vào hàng đợi. Duyên chuẩn bị hồ sơ; người có Quyền xử lý nợ chọn tiếp tục đòi hoặc ghi Tổn thất, và với Hoa hồng sale đang chờ: Chủ hệ thống tự chi hoặc hủy theo Điều khoản Sale. Quyết định áp cho mọi đơn chưa trả của Nhà bán.',
      frame({ cap: ['MT·a', 'Duyên · hàng đợi xử lý nợ, nút quyết định khóa'], url: 'mang-truc-tiep/xu-ly-no', role: 'CN', active: 'M09', crumbs: ['Mạng trực tiếp', 'Xử lý nợ'], body: m09queue })
      + frame({ id: 'M09-quyet', cap: ['MT·b', 'Phong chọn: tiếp tục đòi + Chủ hệ thống tự chi'], url: 'mang-truc-tiep/xu-ly-no/HAN', role: 'OW', active: 'M09', crumbs: ['Mạng trực tiếp', 'Xử lý nợ', 'Học Anh Ngữ Online'], body: m09page })
      + frame({ id: 'M09-xac-nhan', cap: ['MT·c', 'Hộp xác nhận · lý do bắt buộc'], url: 'mang-truc-tiep/xu-ly-no/HAN', role: 'OW', active: 'M09', crumbs: ['Mạng trực tiếp', 'Xử lý nợ', 'Học Anh Ngữ Online'], body: m09page + m09dlg }),
      css('M09') + `#M09 .arow .btn{margin-left:auto;flex:none}`)
  });

  // =====================================================================
  // M10 · Chuyển hình thức · hoàn tiền Nhà bán trực tiếp · chấm dứt
  // =====================================================================
  const m10switch = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chuyển hình thức thu tiền <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span>${I('store')}Trà Mộc An</span><span>${I('msg')}Chị Mai yêu cầu qua Cổng Nhà bán · 14/12</span><span>${I('user')}Bạn soạn · lưu 18/12 09:15</span></p></div></div>
  ${flow([['done', 'Yêu cầu · chị Mai', 'Chủ Nhà bán · 14/12'], ['now', 'Đề xuất · Bạn', 'Kế toán công nợ · đang soạn'], ['', 'Duyệt', 'Người có Quyền duyệt'], ['', 'Đang chuyển', 'Từ ngày hiệu lực'], ['', 'Xong', 'Phần còn dùng được về 0']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Đề xuất</h2></div><div class="pn-b xf">
      <div class="cfld"><label>Chiều chuyển</label><span class="seg2"><span class="on">Tài khoản trả trước → Hợp đồng đối soát</span><span>Hợp đồng đối soát → Tài khoản trả trước</span></span><span class="h">Chiều ngược lại cần: không có hóa đơn quá hạn, công tắc Tài khoản trả trước đang bật</span></div>
      <div class="g-2">
        ${inp('Ngày hiệu lực', '<span class="tx">01/01/2027 00:00</span>', 'ok', '<span class="h">Đơn đặt từ lúc này được lập hóa đơn</span>', 'cal')}
        ${inp('Hạn mức công nợ', '<span class="tx num">15.000.000đ</span>', 'focus', '<span class="h">Tổng Nhà bán trả 60 ngày qua: 11.840.000đ</span>')}
      </div>
      <div class="cfld"><label>Phần còn dùng được của Số dư trả trước</label><div class="opts">
        ${opt(true, 'Trừ dần vào hóa đơn đối soát', 'Hiện dòng "trừ tiền trả trước" trên từng hóa đơn')}
        ${opt(false, 'Hoàn cho Nhà bán', 'Tạo Yêu cầu hoàn tiền khi đơn cuối trừ trả trước đã khóa')}
      </div></div>
      ${inp('Hợp đồng đối soát', '<span class="tx">HĐĐS-TMA-2027 · đã gửi chị Mai 17/12, chưa ký</span>', 'ro', '<span class="h err">Chưa ký tới ngày hiệu lực thì Chiến dịch Tạm dừng do thanh toán</span>', 'doc')}
    </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Hiện tại</h2></div><div class="pn-b">
        ${kv([['Hình thức', 'Tài khoản trả trước'], ['Số dư trả trước', '<b>4.820.000đ</b>'], ['Đang tạm giữ', '420.000đ · 7 đơn chưa khóa'], ['Phần còn dùng được', '4.400.000đ'], ['Phải thu', '0đ']], 'num', 'grid-template-columns:150px minmax(0,1fr)')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Diễn ra thế nào</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="i">${I('cal')}<span>Tới 31/12<small>Đơn mới vẫn trừ trả trước</small></span></li>
          <li class="i">${I('swap')}<span>01/01/2027 · Đang chuyển<small>Đơn mới được lập hóa đơn, tính vào dư nợ</small></span></li>
          <li class="i">${I('lock')}<span>Khoảng 15/01 · đơn cuối trừ trả trước khóa<small>Thời hạn khóa đơn 14 ngày</small></span></li>
          <li class="i">${I('receipt')}<span>01/02 · hóa đơn đối soát đầu tiên<small>Trừ phần còn dùng được · hạn 10/02</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="w">${I('lock')}<span>Bạn đề xuất nên không duyệt</span></li>
          <li>${I('check')}<span>Không liên quan Trà Mộc An</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Mỗi lần chuyển ghi Nhật ký kiểm toán</span>
  <a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#">${I('send')}Gửi duyệt</a></div>`;

  const m10refund = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">YCHT-2612-002</span><span class="cst pri">${I('check')}Đã duyệt</span></h1>
    <p class="sub"><span>${I('store')}Trà Mộc An</span><span>${I('copy')}Hoàn khoản nạp trùng</span><span>${I('user')}Phong duyệt 17/12 09:30</span></p></div>
    <div class="acts"><a class="btn sec" href="#M07">${I('coin')}Dòng sao kê gốc</a></div></div>
  ${flow([['done', 'Đề xuất · Bạn', 'Kế toán công nợ · 16/12 15:10'], ['done', 'Duyệt · Phong', 'Người có Quyền duyệt · 17/12'], ['now', 'Đã chuyển · Bạn', 'Kế toán công nợ · đang làm'], ['', 'Hoàn tất', 'Khi khớp sao kê']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Lý do</h2><span class="sp"></span><span class="mute">Chọn khi đề xuất · không sửa sau duyệt</span></div><div class="pn-b"><div class="opts">
        ${opt(false, 'Hoàn Số dư trả trước ở Ngày quyết toán', '', true)}
        ${opt(false, 'Hoàn Số dư trả trước còn lại khi chuyển sang Hợp đồng đối soát', '', true)}
        ${opt(true, 'Hoàn khoản nạp trùng, nạp nhầm, không được phép nhận, bên thứ ba chuyển', '<span class="mono">CTN-2612-0032</span> · 14/12 09:51 · 3.000.000đ · chị Mai xác nhận nạp trùng 15/12')}
        ${opt(false, 'Hoàn Tiền Nhà bán trả thừa', '', true)}
        ${opt(false, 'Hoàn số dư có của Hợp đồng đối soát đã chấm dứt', '', true)}
      </div></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('bank')}Chuyển khoản</h2></div><div class="pn-b" style="display:flex;gap:20px;align-items:flex-start">
        ${qr(2602)}
        <div class="xf" style="flex:1;min-width:0">
          ${kv([['Tài khoản nhận', '<span class="masked">ACB •••• 7720</span>'], ['Tên DN đã sàng lọc', '<span class="mono">CONG TY TNHH TRA MOC AN</span>'], ['Số tiền', '<b>3.000.000đ</b>'], ['Nội dung', '<span class="mono">MLV HT2612002</span>']], '', 'grid-template-columns:150px minmax(0,1fr)')}
          <div class="g-2">
            <div class="cfld"><label>Tên ngân hàng trả về</label><span class="cin ok">${I('check')}<span class="tx mono">CONG TY TNHH TRA MOC AN</span></span><span class="h ok">Khớp tên doanh nghiệp đã sàng lọc</span></div>
            <div class="cfld"><label>Mã giao dịch</label><span class="cin focus"><span class="tx mono">FT26352104418</span></span><span class="h">Không trùng toàn hệ thống</span></div>
          </div>
        </div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số tiền</h2></div><div class="pn-b">
        ${kv([['Hoàn', '<span class="big">3.000.000đ</span>'], ['Số dư trả trước', '7.820.000đ → 4.820.000đ'], ['Bút toán', 'Nợ Tiền trả trước<br>Có Tiền gửi ngân hàng'], ['Hóa đơn điều chỉnh', 'Không cần · khoản nạp không xuất hóa đơn GTGT']], 'num', 'grid-template-columns:130px minmax(0,1fr)')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}4/4 đạt</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Tên khớp tên doanh nghiệp đã sàng lọc<small>Sàng lọc 02/2026 · Tú Hoàng</small></span></li>
          <li>${I('check')}<span>Tài khoản nhận hoàn không đổi trong 7 ngày<small>Khai 03/2026 · có chứng từ</small></span></li>
          <li>${I('check')}<span>Bạn không duyệt yêu cầu này<small>Người duyệt: Phong Trần</small></span></li>
          <li>${I('check')}<span>Có mã giao dịch</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Hoàn tất khi sao kê có dòng khớp nội dung MLV HT2612002</span>
  <a class="btn danger" href="#">${I('x')}Chuyển thất bại…</a><a class="btn" href="#">${I('check')}Đã chuyển</a></div>`;

  const m10end = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chấm dứt hợp đồng · Học Anh Ngữ Online <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span>${I('receipt')}Hợp đồng đối soát</span><span>${I('store')}Đang mở từ 03/2026</span><span>${I('user')}Bạn đề xuất · 16/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#M09">${I('alert')}Xử lý nợ</a></div></div>
  ${flow([['now', 'Đề xuất · Bạn', 'Quản lý Nhà bán trực tiếp'], ['', 'Duyệt', 'Người có Quyền duyệt'], ['', 'Đang chấm dứt', 'Từ ngày chấm dứt'], ['', 'Quyết toán', 'Hóa đơn cuối, hoàn số dư'], ['', 'Đã đóng', 'Link sale ngừng']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Đề xuất</h2></div><div class="pn-b xf">
      <div class="cfld"><label>Căn cứ</label><span class="seg2"><span>Chủ Nhà bán yêu cầu</span><span class="on">Nhà bán vi phạm</span></span></div>
      <div class="g-2">
        ${inp('Điều khoản vi phạm', '<span class="tx">Không thanh toán hóa đơn đúng hạn</span>' + I('chev-d'), '', '', 'doc')}
        ${inp('Ngày chấm dứt', '<span class="tx">31/12/2026</span>', 'ok', '', 'cal')}
      </div>
      ${inp('Mô tả', '<span class="tx">3 hóa đơn quá hạn, tổng 10.860.000đ, lâu 97 ngày. Nhắc 5 lần từ 11/09. Chiến dịch tạm dừng từ 11/09.</span>', 'ta')}
      <div class="m10-qt">
        <table class="tb"><tbody>
          <tr><td>Ngày chấm dứt</td><td class="r">31/12/2026</td></tr>
          <tr><td>+ Cookie window tối đa<span class="s2">Chiến dịch "Khóa IELTS 6 tháng"</span></td><td class="r">60 ngày</td></tr>
          <tr><td>+ Thời hạn khóa đơn tối đa<span class="s2">Chiến dịch "Khóa IELTS 6 tháng"</span></td><td class="r">30 ngày</td></tr>
          <tr><td>+ Thời hạn gửi Giao dịch bù trừ</td><td class="r">30 ngày</td></tr>
          <tr class="tot"><td>Ngày quyết toán</td><td class="r">30/04/2027</td></tr>
        </tbody></table>
      </div>
    </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Khi được duyệt</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="i">${I('store-x')}<span>31/12 · Nhà bán sang Đang chấm dứt<small>2 Chiến dịch → Đã kết thúc · click sau 31/12 không tính</small></span></li>
          <li class="i">${I('receipt')}<span>Tới 30/04/2027<small>Đơn từ click trước 31/12 vẫn ghi nhận, tính tiền, khóa</small></span></li>
          <li class="i">${I('scale')}<span>30/04/2027 · hóa đơn cuối<small>Nợ còn lại theo hàng đợi xử lý nợ</small></span></li>
          <li class="i">${I('link')}<span>Sau đó 38 Link sale, 6 Mã sale ngừng chuyển hướng<small>Chương trình → Đã đóng</small></span></li>
          <li class="i">${I('bell')}<span>Báo Chủ Nhà bán và 7 Sale</span></li>
        </ul>
      </div></section>
      <div class="cn">${I('info')}<div class="t"><b>Số dư có khi quyết toán: chỉ được chọn Hoàn</b> · chưa có căn cứ hợp đồng để giữ lại</div></div>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="w">${I('lock')}<span>Bạn đề xuất nên không duyệt</span></li>
          <li>${I('check')}<span>Không liên quan Học Anh Ngữ Online</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Mỗi bước ghi Nhật ký kiểm toán</span>
  <a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#">${I('send')}Gửi duyệt</a></div>`;

  out.push({
    id: 'M10', html: screen('M10', 'Chuyển hình thức · hoàn tiền · chấm dứt', 'FR-119, FR-118, FR-120, FR-98, S-I8, S-I9, S-I11', 'Ba việc đổi quan hệ tiền với Nhà bán trực tiếp. Chuyển hình thức đi cùng Hạn mức. Yêu cầu hoàn tiền đi luồng như chi trả và kiểm tên ngân hàng trả về với tên doanh nghiệp đã sàng lọc. Chấm dứt tính sẵn Ngày quyết toán.',
      frame({ cap: ['MT·a', 'Duyên soạn chuyển Trà Mộc An sang Hợp đồng đối soát · 18/12'], url: 'mang-truc-tiep/chuyen-hinh-thuc/TMA', role: 'CN', active: 'M10', crumbs: ['Mạng trực tiếp', 'Chuyển hình thức', 'Trà Mộc An'], body: m10switch })
      + frame({ id: 'M10-hoan', cap: ['MT·b', 'Yêu cầu hoàn tiền nạp trùng · Duyên ghi Đã chuyển · 17/12'], url: 'mang-truc-tiep/hoan-tien/YCHT-2612-002', role: 'CN', active: 'M10', crumbs: ['Mạng trực tiếp', 'Hoàn tiền Nhà bán', 'YCHT-2612-002'], body: m10refund })
      + frame({ id: 'M10-cham-dut', cap: ['MT·c', 'Tú đề xuất chấm dứt vì vi phạm · Ngày quyết toán tính sẵn'], url: 'mang-truc-tiep/nha-ban/HAN/cham-dut', role: 'NB', active: 'M10', crumbs: ['Mạng trực tiếp', 'Nhà bán trực tiếp', 'Học Anh Ngữ Online', 'Chấm dứt'], body: m10end }),
      css('M10') + `#M10 .m10-qt{border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair);overflow:hidden}#M10 .m10-qt .tb tr.tot td{font-size:16px}
#M10 .seg2 span{white-space:nowrap}`)
  });

  // =====================================================================
  // M11 · Xuất cho cơ quan quản lý (Owner Phong, 16/12)
  // =====================================================================
  const dt = [
    ['Hồ sơ Sale', '14 Sale', 'Ghi "do Sale tự khai, chưa xác thực" · Số định danh đầy đủ'],
    ['Link sale, Mã sale', '37 link · 5 mã', 'Thời điểm tạo, Sản phẩm, trạng thái gỡ'],
    ['Lượt click', '5.214', 'Thời điểm, Link sale, nguồn · không có dữ liệu người mua'],
    ['Đơn', '286', 'Mã đơn, Sản phẩm, giá trị, trạng thái, Sale'],
  ].map(r => `<div class="m11-dt"><span class="cbx on">${I('tick')}</span><span class="m11-n"><b>${r[0]}</b><small>${r[2]}</small></span><span class="num">${r[1]}</span></div>`).join('');
  const m11form = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Xuất cho cơ quan quản lý</h1>
    <p class="sub"><span>${I('clock')}Mục tiêu xong trong 24 giờ từ lúc nhận</span><span>${I('history')}Mỗi lần xuất ghi Nhật ký kiểm toán</span></p></div>
    <div class="acts"><a class="btn sec" href="#M11-xong">${I('history')}Các lần xuất</a></div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Yêu cầu</h2></div><div class="pn-b xf">
        <div class="g-2">
          ${inp('Cơ quan', '<span class="tx">Cục Thương mại điện tử và Kinh tế số</span>', 'ok')}
          ${inp('Số văn bản', '<span class="tx">418/TMĐT-QL</span>', 'ok')}
          ${inp('Nhận lúc', '<span class="tx">16/12/2026 09:00</span>', 'ok', '', 'cal')}
          ${inp('Văn bản yêu cầu', '<span class="tx">congvan-418.pdf · 2 trang</span>', 'ok', '', 'doc')}
        </div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Phạm vi</h2><span class="sp"></span><span class="mute">Để trống = tất cả</span></div><div class="pn-b xf">
        <div class="g-2">
          ${inp('Nhà bán', '<span class="tx">Trà Mộc An</span>' + I('chev-d'), 'ok', '', 'store')}
          ${inp('Sản phẩm', '<span class="tx">Hộp trà Shan tuyết 200g</span>' + I('chev-d'), 'ok', '', 'box')}
        </div>
        ${inp('Khoảng thời gian', '<span class="tx">01/11/2026 00:00 → 15/12/2026 23:59</span>', 'focus', '', 'cal')}
        <div class="cfld"><label>Dữ liệu</label><div class="m11-list">${dt}</div></div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('clock')}Hạn</h2></div><div class="pn-b">
        ${kv([['Nhận', '16/12 09:00'], ['Mục tiêu', '17/12 09:00'], 'hr', ['Còn lại', '<span class="big">23 giờ 40 phút</span>']], 'num', 'grid-template-columns:100px minmax(0,1fr)')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Trong file</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="w">${I('alert')}<span>Hồ sơ Sale: "do Sale tự khai, chưa xác thực"<small>eKYC Sale đang tắt</small></span></li>
          <li>${I('check')}<span>Không có họ tên, SĐT, địa chỉ người mua<small>Nền tảng không lưu</small></span></li>
          <li>${I('eye')}<span>Số định danh của Sale đầy đủ<small>Ghi Nhật ký như mỗi lần xem đầy đủ</small></span></li>
          <li class="i">${I('download')}<span>Excel, mỗi loại dữ liệu một trang</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Ghi Nhật ký: người xuất, văn bản, phạm vi, số dòng, giờ tải</span>
  <a class="btn sec" href="#">${I('eye')}Xem trước</a><a class="btn" href="#M11-xong">${I('download')}Tạo file xuất</a></div>`;

  const exp = [
    ['sel', 'XQL-2612-01', 'Cục Thương mại điện tử và Kinh tế số', '418/TMĐT-QL', 'Trà Mộc An · 1 Sản phẩm<br>01/11 → 15/12/2026', '16/12 09:00', '16/12 10:12', `<span class="cst ok">${I('check')}1 giờ 12 phút</span>`],
    ['', 'XQL-2611-02', 'Sở Công Thương TP. Hồ Chí Minh', '2210/SCT-QLTM', 'Học Anh Ngữ Online<br>01/10 → 31/10/2026', '20/11 14:00', '21/11 11:30', `<span class="cst ok">${I('check')}21 giờ 30 phút</span>`],
    ['', 'XQL-2611-01', 'Cục Thương mại điện tử và Kinh tế số', '377/TMĐT-QL', 'Tất cả Nhà bán<br>01/09 → 30/09/2026', '05/11 08:30', '06/11 10:05', `<span class="cst bad">${I('x')}25 giờ 35 phút</span><span class="s2">Quá mục tiêu · đã ghi lý do</span>`],
  ].map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><span class="mono">${r[1]}</span><span class="s2">Phong Trần</span></td><td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2 mono">${r[3]}</span></td><td class="wrap">${r[4]}</td><td class="nw">${r[5]}</td><td class="nw">${r[6]}</td><td class="w0">${r[7]}</td><td class="w0"><a class="btn sm sec" href="#">${I('download')}Tải</a></td></tr>`).join('');
  const lbl = `<span class="flg w">${I('alert')}Do Sale tự khai, chưa xác thực</span>`;
  const m11done = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Xuất cho cơ quan quản lý</h1>
    <p class="sub"><span>${I('clock')}Mục tiêu xong trong 24 giờ từ lúc nhận</span><span>${I('history')}Mỗi lần xuất ghi Nhật ký kiểm toán</span></p></div>
    <div class="acts"><a class="btn" href="#M11">${I('plus')}Yêu cầu mới</a></div></div>
  <div class="cn ok">${I('check')}<div class="t"><b>XQL-2612-01 xong lúc 10:12</b> · 1 giờ 12 phút sau khi nhận · file có 4 trang</div><a class="btn sm" href="#">${I('download')}Tải file</a></div>
  <section class="pn"><div class="pn-h"><h2>Các lần xuất</h2></div>
    <table class="tb"><thead><tr><th>Mã · người xuất</th><th>Cơ quan · văn bản</th><th>Phạm vi</th><th>Nhận</th><th>Xong</th><th class="w0">Thời gian xử lý</th><th class="w0"></th></tr></thead><tbody>${exp}</tbody></table>
  </section>
  <section class="pn"><div class="pn-h"><h2>Xem trước · Hồ sơ Sale</h2><span class="sp"></span><span class="seg2"><span class="on">Hồ sơ Sale 14</span><span>Link sale 37</span><span>Lượt click 5.214</span><span>Đơn 286</span></span></div>
    <table class="tb"><thead><tr><th>Sale</th><th>Loại</th><th>Số định danh</th><th>Kênh bán hàng</th><th class="r">Link sale</th><th>Nguồn thông tin</th></tr></thead><tbody>
      <tr><td><span class="nm">Trần Thảo Vy</span><span class="s2">Mã sale VY50</span></td><td>Sale cá nhân</td><td class="masked">••••••••1234</td><td>Facebook, Zalo</td><td class="r">6</td><td>${lbl}</td></tr>
      <tr><td><span class="nm">Lê Hoàng Phúc</span><span class="s2">Đăng ký 04/2026</span></td><td>Sale cá nhân</td><td class="masked">••••••••5071</td><td>TikTok</td><td class="r">4</td><td>${lbl}</td></tr>
      <tr><td><span class="nm">Công ty TNHH Lá Xanh Media</span><span class="s2">Đăng ký 05/2026</span></td><td>Sale doanh nghiệp</td><td class="masked">MST ••••••3398</td><td>Website</td><td class="r">9</td><td>${lbl}</td></tr>
      <tr><td colspan="6" class="mute">… 11 Sale khác</td></tr>
    </tbody></table>
    <div class="pn-f">${I('eye-off', 's16')}<span>Màn xem trước che Số định danh · file gửi cơ quan có đầy đủ</span></div>
  </section>
  <section class="pn"><div class="pn-h"><h2>${I('history')}Nhật ký · XQL-2612-01</h2></div>
    <div class="arow i">${I('download')}<div class="t">Phong Trần tải file<small>xql-2612-01.xlsx · 4 trang · 5.556 dòng</small></div><span class="tm2">10:14</span></div>
    <div class="arow i">${I('doc')}<div class="t">Hệ thống tạo file<small>Phạm vi: Trà Mộc An · Hộp trà Shan tuyết 200g · 01/11 → 15/12/2026</small></div><span class="tm2">10:12</span></div>
    <div class="arow i">${I('plus')}<div class="t">Phong Trần tạo yêu cầu<small>418/TMĐT-QL · nhận 09:00</small></div><span class="tm2">09:20</span></div>
  </section>
</div>`;

  out.push({
    id: 'M11', html: screen('M11', 'Xuất cho cơ quan quản lý', 'FR-115, S-I12', 'Khi cơ quan quản lý TMĐT yêu cầu, Phong xuất Hồ sơ Sale, Link sale, lượt click, đơn theo Nhà bán, Sản phẩm hoặc khoảng thời gian. Mục tiêu 24 giờ có đồng hồ đếm; Hồ sơ Sale mang nhãn "do Sale tự khai, chưa xác thực"; mỗi lần xuất ghi Nhật ký.',
      frame({ cap: ['MT·a', 'Phong tạo bản xuất · 16/12 09:20'], url: 'mang-truc-tiep/xuat-co-quan/moi', role: 'OW', active: 'M11', crumbs: ['Mạng trực tiếp', 'Xuất cho cơ quan quản lý', 'Yêu cầu mới'], body: m11form })
      + frame({ id: 'M11-xong', cap: ['MT·b', 'Đã tạo file · danh sách và xem trước · 16/12 10:14'], url: 'mang-truc-tiep/xuat-co-quan', role: 'OW', active: 'M11', crumbs: ['Mạng trực tiếp', 'Xuất cho cơ quan quản lý'], body: m11done }),
      css('M11') + `#M11 .m11-list{display:flex;flex-direction:column;border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair)}
#M11 .m11-dt{display:flex;align-items:center;gap:12px;padding:10px 14px;border-top:1px solid var(--hair)}#M11 .m11-dt:first-child{border-top:0}
#M11 .m11-n{flex:1;min-width:0;display:flex;flex-direction:column}#M11 .m11-n b{font-weight:600}#M11 .m11-n small{font-size:13px;color:var(--ink2)}
#M11 .m11-dt .num{font-variant-numeric:tabular-nums;white-space:nowrap}
#M11 .cn .btn{margin-left:auto}`)
  });

  return out;
};
