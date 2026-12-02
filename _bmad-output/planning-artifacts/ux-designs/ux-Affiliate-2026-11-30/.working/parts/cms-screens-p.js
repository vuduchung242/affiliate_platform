// Màn CMS nhóm P (chi trả): P01, P04, P05, P06, P07, P08. Dữ liệu mẫu theo UJ-6 + CMS-CONVENTIONS §4.
// Số liệu Kỳ chi trả tháng 12 (giữ khớp giữa các màn):
//   312 yêu cầu lúc chốt = 186.420.000đ (Sổ hoàn tiền 289, Sổ hoa hồng sale 23)
//   18/12: Đã xác minh 305 (Lô 01 = 302 · 181.236.500đ; Lô 02 đang soạn = 3 · 1.460.500đ) · Cần xác minh lại 2 · 2.310.000đ · Bị từ chối 4 · 1.268.000đ · Đã hủy 1 · 145.000đ
//   Lô 01: Sổ hoàn tiền 282 · 159.756.500đ + Sổ hoa hồng sale 20 · 21.480.000đ; Hà xác minh 168, Minh Anh 134
//   Phong gỡ Lá Xanh (3.600.000đ) → duyệt 301 · 177.636.500đ; 19/12 YC-2612-00433 Đã hủy (148.000đ) → còn 300 · 177.488.500đ, file v2
//   20/12: Đã chuyển 298 (Hằng Bị từ chối 86.000đ, Toàn Chuyển thất bại 58.000đ) · 177.344.500đ
//   22/12 sao kê: 294 Hoàn tất · 175.899.500đ; 5 mục lệch
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp chung ----------
  const dlgCss = (id) => `#${id} .dlg .chk2{margin:0 0 20px}#${id} .dlg .chk2 li{min-height:0;border-top:0;align-items:flex-start}
#${id} .dlg .kv{grid-template-columns:150px minmax(0,1fr);margin:4px 0 16px}#${id} .dlg .cfld{margin-bottom:16px}
#${id} .cin.ta{height:auto;min-height:72px;align-items:flex-start;padding:8px 10px}#${id} .cin.ta .tx{white-space:normal}
#${id} .cin.ro{background:var(--base)}#${id} .chk2 li.n>svg{color:var(--inf)}#${id} .s2.ok{color:var(--of)}#${id} .s2.err{color:var(--df)}`;
  const dlgHead = (icon, title) => `<div class="dlg-h"><h2>${I(icon)}${title}</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>`;
  // Mã QR mô phỏng (không phải mã thật): lưới 25×25, 3 ô định vị. Luôn tối trên nền trắng để quét được.
  const qr = (seed, px = 152) => {
    const n = 25; let s = seed;
    const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
    const inF = (x, y) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inF(x, y) && rnd() > 0.5) d += `M${x} ${y}h1v1h-1z`;
    const fin = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="${px}" height="${px}" role="img" aria-label="Mã QR chuyển khoản (mô phỏng)" style="background:#fff;border-radius:8px;flex:none;box-shadow:inset 0 0 0 1px var(--hair)"><path fill="#10302C" fill-rule="evenodd" d="${d}${fin(0, 0)}${fin(n - 7, 0)}${fin(0, n - 7)}"/></svg>`;
  };

  // =====================================================================
  // P01 · Kỳ chi trả — tổng quan (Kế toán, 18/12 10:30)
  // =====================================================================
  const stRows = [
    ['Mới', 'wait', 'clock', '0', '0', '0', '—'],
    ['Cần xác minh lại', 'wait', 'retry', '1', '1', '2', '2.310.000đ'],
    ['Đã xác minh', 'info', 'check', '284', '21', '305', '182.697.000đ', 'Trong Lô 01: 302 · Lô 02 đang soạn: 3'],
    ['Đã phê duyệt', 'pri', 'check', '0', '0', '0', '—'],
    ['Đã chuyển', 'pri', 'send', '0', '0', '0', '—'],
    ['Chuyển thất bại', 'bad', 'x', '0', '0', '0', '—'],
    ['Bị hoàn trả', 'bad', 'retry', '0', '0', '0', '—'],
    ['Hoàn tất', 'ok', 'check', '0', '0', '0', '—'],
    ['Bị từ chối', 'bad', 'x', '3', '1', '4', '1.268.000đ', 'Lý do ghi trên từng yêu cầu'],
    ['Đã hủy', '', 'x', '1', '0', '1', '145.000đ', 'Tài khoản nhận tiền đã thay đổi'],
  ];
  const stTr = stRows.map(r => `<tr${r[5] === '0' ? ' class="busy"' : ''}><td><span class="cst ${r[1]}">${I(r[2])}${r[0]}</span>${r[7] ? `<span class="s2">${r[7]}</span>` : ''}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td><td class="r"><b>${r[5] === '0' ? '<span class="mute">0</span>' : `<a class="lk" href="#P02">${r[5]}</a>`}</b></td><td class="r">${r[6]}</td></tr>`).join('');
  out.push({
    id: 'P01', html: screen('P01', 'Kỳ chi trả — tổng quan', 'FR-28, FR-29, FR-90, extract S-E1…S-E4, §4.3', 'Một trang cho cả kỳ: yêu cầu đang ở trạng thái nào, Lô nào chờ ai, việc còn tồn trước ngày chi. Bảng chia theo hai Sổ (Q40). Hà xem sáng 18/12, ngày duyệt Lô.',
      frame({
        cap: ['MT·a', 'Kế toán · 18/12 10:30, Lô đang chờ duyệt'], url: 'chi-tra/ky/2026-12', role: 'KT', active: 'P01', crumbs: ['Chi trả', 'Kỳ chi trả', 'Tháng 12/2026'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kỳ chi trả tháng 12 <span class="cst wait">${I('hourglass')}Chờ duyệt Lô</span></h1>
    <p class="sub"><span>${I('cal')}Chốt 15/12/2026 23:59</span><span>${I('bank')}Chi 20/12</span><span>${I('scale')}Đối chiếu tới 27/12</span><span>${I('clock')}Số liệu lúc 10:30</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn" href="#P04">${I('layers')}Mở Lô chi trả</a></div></div>

  <section class="pn"><div class="pn-b">
    <div class="tl">
      <div class="p done"><i></i><b>Chốt sổ</b><small>15/12 23:59 · 312 yêu cầu</small></div>
      <div class="p done"><i></i><b>Xác minh</b><small>Xong 17/12 · còn 2 cần xác minh lại</small></div>
      <div class="p now"><i></i><b>Duyệt Lô</b><small>Hôm nay · 1 Lô chờ duyệt</small></div>
      <div class="p"><i></i><b>Chuyển khoản</b><small>20/12 · còn 2 ngày</small></div>
      <div class="p"><i></i><b>Đối chiếu sao kê</b><small>21/12 → 27/12</small></div>
    </div>
  </div></section>

  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">${I('doc', 's16')}Lúc chốt</span><div class="v">186.420.000đ</div><div class="d">312 yêu cầu · hai Sổ</div></div>
    <div class="kpi"><span class="l">${I('layers', 's16')}Đã vào Lô</span><div class="v">182.697.000đ</div><div class="d">305 yêu cầu · 2 Lô</div></div>
    <div class="kpi hi"><span class="l">${I('retry', 's16')}Cần xác minh lại</span><div class="v">2.310.000đ</div><div class="d">2 yêu cầu · phải xong trước 20/12</div></div>
    <div class="kpi"><span class="l">${I('x', 's16')}Không chi kỳ này</span><div class="v">1.413.000đ</div><div class="d">4 Bị từ chối · 1 Đã hủy</div></div>
  </div>

  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Theo trạng thái</h2><span class="sp"></span><span class="mute">Bấm số để mở danh sách</span></div>
      <table class="tb">
        <thead><tr><th>Trạng thái yêu cầu</th><th class="r">Sổ hoàn tiền</th><th class="r">Sổ hoa hồng sale</th><th class="r">Số yêu cầu</th><th class="r">Thực chuyển</th></tr></thead>
        <tbody>${stTr}<tr class="tot"><td>Tổng</td><td class="r">289</td><td class="r">23</td><td class="r">312</td><td class="r">186.420.000đ</td></tr></tbody>
      </table>
    </section>

    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('layers')}Lô của kỳ</h2><span class="sp"></span><a class="more" href="#P04">Tất cả</a></div>
        <a class="qrow" href="#P05"><span class="ic">${I('hourglass')}</span><span class="t"><b class="mono">LCT-2612-01</b><small>302 yêu cầu · Hà gửi 17/12 16:40</small><small><span class="cst wait">${I('clock')}Chờ phê duyệt</span></small></span><span class="cnt" style="font-size:16px">181.236.500đ</span></a>
        <a class="qrow" href="#P04"><span class="ic">${I('edit')}</span><span class="t"><b class="mono">LCT-2612-02</b><small>3 yêu cầu xác minh sau 17/12</small><small><span class="cst">${I('edit')}Đang soạn</span></small></span><span class="cnt" style="font-size:16px">1.460.500đ</span></a>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('inbox')}Việc còn tồn</h2></div>
        <a class="qrow" href="#P02"><span class="t"><b>Cần xác minh lại</b><small>1 đơn tranh chấp · 1 đơn thu hồi</small></span><span class="due w">Trước 20/12</span><span class="cnt">2</span></a>
        <a class="qrow" href="#P04"><span class="t"><b>LCT-2612-02 chưa gửi</b><small>3 yêu cầu đang soạn</small></span><span class="due w">Hôm nay</span><span class="cnt">1</span></a>
        <a class="qrow" href="#P05"><span class="t"><b>Lô chờ duyệt</b><small>1 yêu cầu chưa có hóa đơn đầu vào</small></span><span class="due w">Hôm nay</span><span class="cnt">1</span></a>
        <a class="qrow" href="#P08"><span class="t"><b>Lệch kỳ tháng 11</b><small>Chưa thấy trên sao kê</small></span><span class="due w">Quá 7 ngày</span><span class="cnt">2</span></a>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('bell')}Cảnh báo của kỳ</h2></div>
        <div class="arow">${I('retry')}<div class="t">YC-2612-00424 sang Cần xác minh lại<small>Sale có 1 đơn đang tranh chấp · chưa vào Lô</small></div><span class="tm2">08:14</span></div>
        <div class="arow i">${I('info')}<div class="t">Chính sách thuế v1 không đổi từ lúc xác minh<small>Áp phiên bản hiệu lực lúc duyệt Lô</small></div><span class="tm2">08:00</span></div>
      </section>
    </div>
  </div>
</div>`
      }), `#P01 .qrow .t small .cst{margin-top:4px}#P01 .qrow .due{width:auto}#P01 .qrow .cnt{min-width:24px}#P01 .qrow .t b.mono{font-size:14px}`)
  });

  // =====================================================================
  // P04 · Lô chi trả — soạn, gửi duyệt (Kế toán, 17/12 16:30)
  // =====================================================================
  const lotRows = [
    ['YC-2612-00418', 'Nguyễn Thị Lan', 'Thành viên · Sổ hoàn tiền', '215.000đ', 'Techcombank •••• 6789', '', 'Hà · 16/12 09:20'],
    ['YC-2612-00419', 'Trần Minh Quang', 'Thành viên · Sổ hoàn tiền', '1.240.000đ', 'MB •••• 2201', `<span class="flg w">${I('user')}Tài khoản mới</span>`, 'Hà · 16/12 09:31'],
    ['YC-2612-00420', 'Phạm Thu Hằng', 'Thành viên · Sổ hoàn tiền', '86.000đ', 'VPBank •••• 5530', '', 'Minh Anh · 16/12 09:10'],
    ['YC-2612-00421', 'Lê Hoàng Phúc', 'Sale cá nhân · Sổ hoa hồng sale', '12.400.000đ', 'ACB •••• 4418', `<span class="flg w">${I('coin')}Từ 10.000.000đ</span><span class="flg">${I('info')}Đạt 80% ngưỡng năm</span>`, 'Minh Anh · 16/12 14:05'],
    ['YC-2612-00422', 'Công ty TNHH Lá Xanh Media', 'Sale doanh nghiệp · Sổ hoa hồng sale', '3.600.000đ', 'Vietinbank •••• 0912', `<span class="flg d">${I('receipt')}Chưa nhận hóa đơn đầu vào</span>`, 'Hà · 16/12 10:12'],
    ['YC-2612-00425', 'Vũ Đức Toàn', 'Thành viên · Sổ hoàn tiền', '58.000đ', 'BIDV •••• 3306', '', 'Minh Anh · 16/12 11:20'],
    ['YC-2612-00426', 'Hoàng Gia Linh', 'Thành viên · Sổ hoàn tiền', '64.500đ', 'Sacombank •••• 1290', `<span class="flg">${I('upload')}Nguồn file đối soát</span>`, 'Hà · 16/12 11:02'],
    ['YC-2612-00427', 'Bùi Ngọc Hân', 'Thành viên · Sổ hoàn tiền', '930.000đ', 'Techcombank •••• 8854', `<span class="flg w">${I('user')}Tài khoản mới</span>`, 'Minh Anh · 16/12 15:44'],
    ['YC-2612-00431', 'Đinh Quốc Bảo', 'Thành viên · Sổ hoàn tiền', '320.000đ', 'Vietcombank •••• 2047', '', 'Hà · 17/12 08:50'],
  ];
  const lotTr = lotRows.map(r => `<tr><td class="w0"><span class="cbx"></span></td><td><a class="lk mono" href="#P03">${r[0]}</a></td><td><span class="nm">${r[1]}</span><span class="s2">${r[2]}</span></td><td class="r"><b>${r[3]}</b></td><td><span class="masked nw">${r[4]}</span></td><td><div class="flgs">${r[5] || '<span class="mute">—</span>'}</div></td><td><span class="nw">${r[6]}</span></td><td class="w0"><a class="btn sm txt" href="#">${I('minus')}Gỡ</a></td></tr>`).join('');
  const p04body = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">LCT-2612-01</span><span class="cst">${I('edit')}Đang soạn</span></h1>
    <p class="sub"><span>${I('cal')}Kỳ chi trả tháng 12</span><span>${I('user')}Bạn tạo 17/12 15:52</span><span>${I('bank')}Chi 20/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('plus')}Thêm yêu cầu Đã xác minh</a></div></div>

  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Xác minh</b><small>Hà 168 · Minh Anh 134</small></div>
    <div class="s now"><span class="ic">2</span><b>Gom Lô · Bạn</b><small>Kế toán · đang làm</small></div>
    <div class="s"><span class="ic">3</span><b>Duyệt Lô</b><small>Người có Quyền duyệt Lô</small></div>
    <div class="s"><span class="ic">4</span><b>Đã chuyển</b><small>Kế toán · 20/12</small></div>
    <div class="s"><span class="ic">5</span><b>Hoàn tất</b><small>Khi khớp sao kê</small></div>
  </div>

  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Tổng thực chuyển</span><div class="v">181.236.500đ</div><div class="d">Khấu trừ thuế theo Chính sách thuế v1</div></div>
    <div class="kpi"><span class="l">Số yêu cầu</span><div class="v">302</div><div class="d">Sổ hoàn tiền 282 · Sổ hoa hồng sale 20</div></div>
    <div class="kpi"><span class="l">Có cờ</span><div class="v">23</div><div class="d">Tài khoản mới 9 · nguồn file 12 · khác 2</div></div>
    <div class="kpi"><span class="l">Chưa vào Lô</span><div class="v">0</div><div class="d">Đã xác minh của kỳ đều đã thêm</div></div>
  </div>

  <div class="cn w">${I('receipt')}<div class="t"><b>1 yêu cầu chưa nhận hóa đơn đầu vào.</b> Người duyệt không duyệt được yêu cầu này tới khi bạn đánh dấu đã nhận.</div><a class="btn sm sec" href="#">Đánh dấu đã nhận…</a></div>

  <nav class="utabs"><a class="on" href="#">Trong Lô <span class="n">302</span></a><a href="#">Có cờ <span class="n">23</span></a><a href="#">Đã xác minh, chưa vào Lô <span class="n">0</span></a><a href="#">Cần xác minh lại <span class="n">2</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0"><span class="cbx"></span></th><th>Mã yêu cầu</th><th>Người nhận · Sổ</th><th class="r">Thực chuyển</th><th>Tài khoản nhận tiền</th><th>Cờ & nhãn</th><th>Xác minh</th><th class="w0"></th></tr></thead>
      <tbody>${lotTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–9 / 302</span><span class="sp" style="flex:1"></span><a class="btn sm sec" href="#" aria-label="Trang trước">${I('back')}</a><a class="btn sm sec" href="#" aria-label="Trang sau">${I('chev')}</a></div>
  </section>
</div>
<div class="abar"><span class="note">${I('lock')}Bạn và Minh Anh đã xác minh yêu cầu trong Lô nên không duyệt được Lô này</span>
  <a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#P04-gui">${I('send')}Gửi duyệt</a></div>`;
  out.push({
    id: 'P04', html: screen('P04', 'Lô chi trả — soạn, gửi duyệt', 'FR-29, FR-96, extract S-E2 [A]', 'Hà gom mọi yêu cầu Đã xác minh của kỳ vào một Lô rồi gửi. Hộp gửi duyệt liệt kê ai có Quyền duyệt Lô và ai bị loại do đã xác minh.',
      frame({ cap: ['MT·a', 'Hà soạn Lô · 17/12 16:30'], url: 'chi-tra/lo/LCT-2612-01', role: 'KT', active: 'P04', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'], body: p04body })
      + frame({
        cap: ['MT·b', 'Hộp gửi duyệt'], id: 'P04-gui', url: 'chi-tra/lo/LCT-2612-01', role: 'KT', active: 'P04', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'],
        body: p04body + `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('send', 'Gửi duyệt LCT-2612-01')}
  <div class="big">181.236.500đ</div>
  <p class="mute" style="margin:-4px 0 16px">302 yêu cầu · Kỳ chi trả tháng 12 · chi 20/12</p>
  <div class="cfld"><label>Gửi tới người có Quyền duyệt Lô</label>
    <ul class="chk2">
      <li>${I('check')}<span>Phong Trần · Owner<small>Duyệt được</small></span></li>
      <li>${I('check')}<span>Duyên Lê · Kế toán công nợ<small>Được gán Quyền duyệt Lô · duyệt được</small></span></li>
      <li class="d">${I('lock')}<span>Hà Nguyễn · bạn<small>Đã xác minh 168 yêu cầu trong Lô</small></span></li>
    </ul>
  </div>
  <div class="cn w" style="margin-bottom:20px">${I('receipt')}<div class="t">YC-2612-00422 chưa có hóa đơn đầu vào: người duyệt sẽ phải gỡ khỏi Lô.</div></div>
  <div class="btns2"><a class="btn sec" href="#P04">Hủy</a><a class="btn" href="#P05">${I('send')}Gửi duyệt</a></div>
</div>`
      }), dlgCss('P04') + `#P04 .dlg .cfld .chk2{margin:4px 0 0}`)
  });

  // =====================================================================
  // P05 · Duyệt Lô (Owner Phong — hoặc người có Quyền duyệt Lô), 18/12 09:20
  // =====================================================================
  const p05rows = [
    ['blk', 'YC-2612-00422', 'Công ty TNHH Lá Xanh Media', 'Sale doanh nghiệp', '3.600.000đ', `<span class="flg d">${I('receipt')}Chưa nhận hóa đơn đầu vào</span>`, 'Hà'],
    ['', 'YC-2612-00421', 'Lê Hoàng Phúc', 'Sale cá nhân', '12.400.000đ', `<span class="flg w">${I('coin')}Từ 10.000.000đ</span><span class="flg">${I('info')}Đạt 80% ngưỡng năm</span>`, 'Minh Anh'],
    ['', 'YC-2612-00437', 'Phan Anh Khoa', 'Thành viên', '1.850.000đ', `<span class="flg w">${I('user')}Tài khoản mới</span>`, 'Hà'],
    ['', 'YC-2612-00419', 'Trần Minh Quang', 'Thành viên', '1.240.000đ', `<span class="flg w">${I('user')}Tài khoản mới</span>`, 'Hà'],
    ['', 'YC-2612-00427', 'Bùi Ngọc Hân', 'Thành viên', '930.000đ', `<span class="flg w">${I('user')}Tài khoản mới</span>`, 'Minh Anh'],
    ['', 'YC-2612-00440', 'Trịnh Mỹ Duyên', 'Thành viên', '460.000đ', `<span class="flg">${I('upload')}Nguồn file đối soát</span>`, 'Minh Anh'],
    ['', 'YC-2612-00426', 'Hoàng Gia Linh', 'Thành viên', '64.500đ', `<span class="flg">${I('upload')}Nguồn file đối soát</span>`, 'Hà'],
  ];
  const p05body = (st) => {
    const gone = st === 'b';
    const rows = (gone ? p05rows.slice(1) : p05rows).map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk mono" href="#P03">${r[1]}</a><span class="s2">${r[2]} · ${r[3]}</span></td><td class="r"><b>${r[4]}</b></td><td><div class="flgs">${r[5]}</div></td><td><span class="nw">${r[6]}</span></td><td class="w0"><a class="btn sm txt" href="#" aria-label="Gỡ khỏi Lô">${I('minus')}Gỡ</a></td></tr>`).join('');
    const n = gone ? '301' : '302', tot = gone ? '177.636.500đ' : '181.236.500đ', sale = gone ? '19 · 17.880.000đ' : '20 · 21.480.000đ';
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">LCT-2612-01</span><span class="cst wait">${I('clock')}Chờ phê duyệt</span></h1>
    <p class="sub"><span>${I('cal')}Kỳ chi trả tháng 12</span><span>${I('send')}Hà gửi 17/12 16:40</span><span>${I('bank')}Chi 20/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất danh sách</a></div></div>

  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Xác minh</b><small>Hà · Minh Anh · 16–17/12</small></div>
    <div class="s done"><span class="ic">${I('tick')}</span><b>Gom Lô · Hà</b><small>Kế toán · 17/12 16:40</small></div>
    <div class="s now"><span class="ic">3</span><b>Duyệt Lô · Bạn</b><small>Có Quyền duyệt Lô</small></div>
    <div class="s"><span class="ic">4</span><b>Đã chuyển</b><small>Kế toán khác bạn · 20/12</small></div>
    <div class="s"><span class="ic">5</span><b>Hoàn tất</b><small>Khi khớp sao kê</small></div>
  </div>

  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi hi"><span class="l">Tổng thực chuyển</span><div class="v">${tot}</div><div class="d">Chính sách thuế v1</div></div>
    <div class="kpi"><span class="l">Số yêu cầu</span><div class="v">${n}</div><div class="d">Hoàn tiền 282 · hoa hồng sale ${gone ? 19 : 20}</div></div>
    <div class="kpi"><span class="l">Có cờ</span><div class="v">${gone ? 22 : 23}</div><div class="d">Đã được Kế toán xác minh</div></div>
    <div class="kpi"><span class="l">Chặn duyệt</span><div class="v">${gone ? 0 : 1}</div><div class="d">${gone ? 'Không còn yêu cầu chặn' : 'Chưa nhận hóa đơn đầu vào'}</div></div>
  </div>

  ${gone
      ? `<div class="cn ok">${I('check')}<div class="t"><b>Đã gỡ YC-2612-00422</b> về Đã xác minh. Hà được báo; yêu cầu vào Lô sau khi có hóa đơn.</div><a class="btn sm sec" href="#">Hoàn tác</a></div>`
      : `<div class="cn d">${I('receipt')}<div class="t"><b>YC-2612-00422 chưa nhận hóa đơn đầu vào</b> nên không duyệt được. Gỡ khỏi Lô hoặc chờ Kế toán đánh dấu đã nhận.</div><a class="btn sm sec" href="#P05-duyet">${I('minus')}Gỡ khỏi Lô</a></div>`}

  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Yêu cầu có cờ</h2><span class="sp"></span><span class="seg2"><span class="on">Có cờ ${gone ? 22 : 23}</span><span>Tất cả ${n}</span></span></div>
      <table class="tb">
        <thead><tr><th>Yêu cầu</th><th class="r">Thực chuyển</th><th>Cờ & nhãn</th><th>Xác minh</th><th class="w0"></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="pn-f"><span class="num">1–${gone ? 6 : 7} / ${gone ? 22 : 23}</span><span class="sp" style="flex:1"></span><a class="more lk" href="#">Xem tất cả</a></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Tổng Lô</h2></div><div class="pn-b">
        <dl class="kv num"><dt>Sổ hoàn tiền</dt><dd>282 · 159.756.500đ</dd><dt>Sổ hoa hồng sale</dt><dd>${sale}</dd><dt>Thuế</dt><dd>Chính sách thuế v1 · không đổi từ lúc xác minh</dd><hr><dt>Thực chuyển</dt><dd class="big">${tot}</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Cờ của Lô</h2></div><div class="pn-b">
        <ul class="chk2">
          ${gone ? `<li>${I('check')}<span>Không còn yêu cầu chặn duyệt</span></li>` : `<li class="d">${I('receipt')}<span>Chưa nhận hóa đơn đầu vào · 1<small>Chặn duyệt</small></span></li>`}
          <li class="w">${I('user')}<span>Tài khoản mới · 9</span></li>
          <li class="w">${I('coin')}<span>Từ 10.000.000đ · 1</span></li>
          <li class="n">${I('info')}<span>Sale đạt 80% ngưỡng năm · 1<small>Không chặn chi</small></span></li>
          <li class="n">${I('upload')}<span>Nguồn file đối soát · 12</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}3/3 đạt</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không xác minh yêu cầu nào trong Lô</span></li>
          <li>${I('check')}<span>Không có Thành viên, Sale liên quan tới tài khoản của bạn</span></li>
          <li>${I('check')}<span>Số dư khả dụng đủ cho mọi yêu cầu</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar">${gone
      ? `<span class="note">${I('info')}Sau khi duyệt, tài khoản của bạn không ghi Đã chuyển cho Lô này</span><a class="btn danger" href="#P05-tra">${I('back')}Trả lại Lô…</a><a class="btn" href="#P05-duyet">${I('check')}Duyệt Lô</a>`
      : `<span class="note">${I('lock')}Còn 1 yêu cầu chặn duyệt: gỡ khỏi Lô hoặc chờ hóa đơn</span><a class="btn danger" href="#P05-tra">${I('back')}Trả lại Lô…</a><a class="btn lock" aria-disabled="true">${I('lock')}Duyệt Lô</a>`}</div>`;
  };
  out.push({
    id: 'P05', html: screen('P05', 'Duyệt Lô chi trả', 'FR-29, FR-89, FR-96, UJ-6 bước 2, extract S-E2', 'Phong (Owner) duyệt; người khác được gán Quyền duyệt Lô thấy cùng màn. Yêu cầu chưa có hóa đơn đầu vào chặn nút Duyệt tới khi được gỡ. Trả lại Lô bắt buộc lý do.',
      frame({ cap: ['MT·a', 'Phong mở Lô · 1 yêu cầu chặn duyệt'], url: 'chi-tra/lo/LCT-2612-01/duyet', role: 'OW', active: 'P05', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'], body: p05body('a') })
      + frame({
        cap: ['MT·b', 'Đã gỡ yêu cầu chặn · hộp xác nhận duyệt'], id: 'P05-duyet', url: 'chi-tra/lo/LCT-2612-01/duyet', role: 'OW', active: 'P05', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'],
        body: p05body('b') + `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('check', 'Duyệt LCT-2612-01?')}
  <div class="big">177.636.500đ</div>
  <p class="mute" style="margin:-4px 0 16px">301 yêu cầu · 22 có cờ · chi 20/12</p>
  <ul class="chk2">
    <li class="n">${I('bell')}<span>301 người nhận được báo Đã phê duyệt</span></li>
    <li class="n">${I('percent')}<span>Khóa Chính sách thuế v1 cho Lô này</span></li>
    <li class="n">${I('lock')}<span>Tài khoản của bạn không ghi Đã chuyển cho Lô này</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#P05">Hủy</a><a class="btn" href="#P06">${I('check')}Duyệt 301 yêu cầu</a></div>
</div>`
      })
      + frame({
        cap: ['MT·c', 'Trả lại Lô · lý do bắt buộc'], id: 'P05-tra', url: 'chi-tra/lo/LCT-2612-01/duyet', role: 'OW', active: 'P05', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'],
        body: p05body('a') + `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('back', 'Trả lại LCT-2612-01')}
  <div class="cfld"><label>Lý do (bắt buộc, Hà thấy)</label>
    <span class="cin ta focus"><span class="tx">Tách yêu cầu Sale doanh nghiệp sang Lô riêng để chờ hóa đơn; còn lại gửi lại hôm nay.</span></span>
    <span class="h">86 / 500 ký tự</span></div>
  <ul class="chk2">
    <li class="w">${I('retry')}<span>Cả 302 yêu cầu về Đã xác minh<small>Lô sang Bị trả lại · Hà soạn lại và gửi lại</small></span></li>
    <li class="n">${I('clock')}<span>Cần duyệt trước 20/12 để kịp ngày chi</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#P05">Hủy</a><a class="btn danger" href="#P04">${I('back')}Trả lại Lô</a></div>
</div>`
      }), dlgCss('P05') + `#P05 .tb tr.blk td{background:var(--db)}#P05 .g-2-1 .tb .s2{white-space:normal}`)
  });

  // =====================================================================
  // P06 · Chuyển khoản ngày 20/12 (Kế toán Hà)
  // =====================================================================
  const nm = {
    ok: (t, h = 'Khớp') => `<span class="cin ok">${I('check')}<span class="tx mono">${t}</span></span><span class="s2 ok">${h}</span>`,
    err: (t) => `<span class="cin err">${I('x')}<span class="tx mono">${t}</span></span><span class="s2 err">Không khớp tên đã khai</span>`,
    empty: () => `<span class="cin"><span class="ph2">Tên ngân hàng trả về</span></span>`,
    done: (t, h) => `<span class="mono">${t}</span><span class="s2 ok">Khớp · ${h}</span>`,
  };
  const gd = {
    done: (t) => `<span class="mono">${t}</span>`,
    focus: (t) => `<span class="cin focus"><span class="tx mono">${t}</span></span>`,
    empty: () => `<span class="cin"><span class="ph2">Mã giao dịch</span></span>`,
    na: () => `<span class="mute">Không cần</span>`,
  };
  const act = {
    done: (t) => `<span class="cst ok">${I('check')}Đã chuyển</span><span class="s2">${t}</span>`,
    go: () => `<a class="btn sm" href="#">${I('check')}Đã chuyển</a><span class="s2">Kiểm lại số dư, cờ, khóa</span>`,
    lock: (why) => `<a class="btn sm lock" aria-disabled="true">${I('lock')}Đã chuyển</a><span class="s2">${why}</span>`,
    rej: () => `<a class="btn sm danger" href="#P06-sai-ten">${I('x')}Từ chối…</a><span class="s2">Tên không khớp</span>`,
  };
  const p06rows = [
    ['', 'YC-2612-00419', 'Trần Minh Quang', 'MB •••• 2201', 'TRAN MINH QUANG', '1.240.000đ', nm.done('TRAN MINH QUANG', '10:29'), gd.done('FT26354901183'), act.done('10:31 · nhập tay')],
    ['sel', 'YC-2612-00418', 'Nguyễn Thị Lan', 'Techcombank •••• 6789', 'NGUYEN THI LAN', '215.000đ', nm.ok('NGUYEN THI LAN'), gd.focus('FT26354912047'), act.go()],
    ['hl', 'YC-2612-00420', 'Phạm Thu Hằng', 'VPBank •••• 5530', 'PHAM THU HANG', '86.000đ', nm.err('NGUYEN VAN NAM'), gd.na(), act.rej()],
    ['', 'YC-2612-00427', 'Bùi Ngọc Hân', 'Techcombank •••• 8854', 'BUI NGOC HAN', '930.000đ', nm.ok('BUI NGOC HAN'), gd.empty(), act.lock('Thiếu mã giao dịch')],
    ['', 'YC-2612-00421', 'Lê Hoàng Phúc', 'ACB •••• 4418', 'LE HOANG PHUC', '12.400.000đ', nm.empty(), gd.empty(), act.lock('Chưa kiểm tên')],
    ['', 'YC-2612-00426', 'Hoàng Gia Linh', 'Sacombank •••• 1290', 'HOANG GIA LINH', '64.500đ', nm.done('HOANG GIA LINH', 'file'), gd.done('FT26354877720'), act.done('09:52 · từ file kết quả')],
  ];
  const p06tr = p06rows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk mono" href="#P03">${r[1]}</a><span class="s2">${r[2]}</span></td><td><span class="masked nw">${r[3]}</span><span class="s2 mono">${r[4]}</span></td><td class="r"><b>${r[5]}</b></td><td>${r[6]}</td><td>${r[7]}</td><td class="w0">${r[8]}</td></tr>`).join('');
  const p06body = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chuyển khoản <span class="mono" style="font-size:22px">LCT-2612-01</span><span class="cst pri">${I('check')}Đã phê duyệt</span></h1>
    <p class="sub"><span>${I('cal')}Hôm nay 20/12 · ngày chi</span><span>${I('user')}Phong duyệt 18/12 11:05</span><span>${I('doc')}300 yêu cầu · 177.488.500đ</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('upload')}Nhập file kết quả</a><a class="btn" href="#">${I('download')}Tải file + QR v2</a></div></div>

  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Xác minh</b><small>Hà · Minh Anh</small></div>
    <div class="s done"><span class="ic">${I('tick')}</span><b>Duyệt Lô · Phong</b><small>Owner · 18/12 11:05</small></div>
    <div class="s now"><span class="ic">3</span><b>Đã chuyển · Bạn</b><small>Kế toán · đang làm</small></div>
    <div class="s"><span class="ic">4</span><b>Hoàn tất</b><small>Khi khớp sao kê · tới 27/12</small></div>
  </div>

  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">${I('check', 's16')}Đã chuyển</span><div class="v">186</div><div class="d">108.214.000đ</div></div>
    <div class="kpi hi"><span class="l">${I('clock', 's16')}Chưa chuyển</span><div class="v">113</div><div class="d">69.188.500đ · hạn cuối ngày 20/12</div></div>
    <div class="kpi"><span class="l">${I('x', 's16')}Tên không khớp</span><div class="v">1</div><div class="d">86.000đ · chờ bạn từ chối</div></div>
    <div class="kpi"><span class="l">${I('doc', 's16')}File + QR</span><div class="v">v2</div><div class="d">Tạo 19/12 16:05 · tải 2 lần</div></div>
  </div>

  <div class="cn w">${I('history')}<div class="t"><b>v1 hết hiệu lực 19/12 16:05:</b> YC-2612-00433 Đã hủy (Tài khoản nhận tiền đã thay đổi). Chỉ dùng v2.</div></div>

  <nav class="utabs"><a href="#">Chưa chuyển <span class="n">113</span></a><a href="#">Tên không khớp <span class="n">1</span></a><a href="#">Đã chuyển <span class="n">186</span></a><a class="on" href="#">Tất cả <span class="n">300</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Yêu cầu</th><th>Tài khoản · tên đã khai</th><th class="r">Thực chuyển</th><th>Tên ngân hàng trả về</th><th>Mã giao dịch</th><th class="w0">Kết quả</th></tr></thead>
      <tbody>${p06tr}</tbody>
    </table>
    <div class="pn-f">${I('lock', 's16')}<span>Đã chuyển chỉ mở khi tên khớp và có mã giao dịch. Mã giao dịch không trùng toàn hệ thống.</span></div>
  </section>

  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('qr')}QR · YC-2612-00418</h2><span class="sp"></span><span class="mute">v2</span></div>
      <div class="pn-b" style="display:flex;gap:20px;align-items:flex-start">${qr(418)}
        <dl class="kv" style="grid-template-columns:96px minmax(0,1fr)"><dt>Ngân hàng</dt><dd>Techcombank</dd><dt>Số TK</dt><dd><span class="masked">•••• 6789</span> <a class="btn sm txt" href="#Q05">${I('eye')}Xem đầy đủ</a></dd><dt>Chủ TK</dt><dd class="mono">NGUYEN THI LAN</dd><dt>Số tiền</dt><dd><b>215.000đ</b></dd><dt>Nội dung</dt><dd class="mono">MLV YC261200418</dd></dl>
      </div>
      <div class="pn-f">${I('history', 's16')}<span>Mỗi lần tải file, QR hay xem đầy đủ ghi Nhật ký kiểm toán</span></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>${I('upload')}Nhập file kết quả ngân hàng</h2></div><div class="pn-b">
      <dl class="kv num" style="grid-template-columns:120px minmax(0,1fr)"><dt>Lần cuối</dt><dd><span class="mono">ketqua-2012-0950.xlsx</span> · 09:52</dd><dt>Số dòng</dt><dd>182</dd><dt>Đã chuyển</dt><dd>180</dd><dt>Không nhận</dt><dd>2 · 1 thiếu tên người nhận, 1 tên không khớp</dd></dl>
      <ul class="chk2" style="margin-top:14px">
        <li class="n">${I('info')}<span>Bắt buộc cột tên người nhận ngân hàng trả về</span></li>
        <li class="n">${I('retry')}<span>Nhập lại cùng file không sinh Bút toán mới</span></li>
      </ul>
    </div><div class="pn-f"><a class="btn sm sec" href="#">${I('download')}Tải file mẫu</a><a class="btn sm sec" href="#">${I('upload')}Nhập file kết quả</a></div></section>
  </div>
</div>`;
  out.push({
    id: 'P06', html: screen('P06', 'Chuyển khoản thủ công', 'FR-29, FR-30, UJ-6 bước 3–4, NL1, extract S-E3', 'Hà chuyển trên app ngân hàng, nhập tên ngân hàng trả về để hệ thống so (in hoa, bỏ dấu) với tên đã khai. Khớp và có mã giao dịch mới mở Đã chuyển. Hằng: ngân hàng trả NGUYEN VAN NAM.',
      frame({ cap: ['MT·a', 'Ngày chi 20/12 · 10:45, đang làm'], url: 'chi-tra/chuyen-khoan/LCT-2612-01', role: 'KT', active: 'P06', crumbs: ['Chi trả', 'Chuyển khoản', 'LCT-2612-01'], body: p06body })
      + frame({
        cap: ['MT·b', 'Tên không khớp · xác nhận Bị từ chối'], id: 'P06-sai-ten', url: 'chi-tra/chuyen-khoan/LCT-2612-01', role: 'KT', active: 'P06', crumbs: ['Chi trả', 'Chuyển khoản', 'LCT-2612-01'],
        body: p06body + `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('x', 'Từ chối YC-2612-00420')}
  <dl class="kv"><dt>Người nhận</dt><dd>Phạm Thu Hằng · 86.000đ</dd><dt>Tài khoản</dt><dd class="masked">VPBank •••• 5530</dd><dt>Tên đã khai</dt><dd class="mono">PHAM THU HANG</dd><dt>Ngân hàng trả về</dt><dd class="mono" style="color:var(--df)">NGUYEN VAN NAM</dd></dl>
  <div class="cfld"><label>Lý do</label><span class="cin ro">${I('lock')}<span class="tx">Tên chủ tài khoản không khớp</span></span><span class="h">Lý do cố định cho trường hợp này</span></div>
  <ul class="chk2">
    <li class="n">${I('coin')}<span>86.000đ về Số dư khả dụng, chi ở Kỳ chi trả tháng 1</span></li>
    <li class="n">${I('mail')}<span>Hằng nhận email và thông báo, được yêu cầu sửa Tài khoản nhận tiền</span></li>
    <li class="w">${I('flag')}<span>Tài khoản mang nhãn "cần kiểm tra"<small>Không tạo yêu cầu mới tới khi Hằng sửa hoặc xác nhận lại</small></span></li>
    <li class="n">${I('doc')}<span>File và QR tạo lại bản v3 không có yêu cầu này</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#P06">Hủy</a><a class="btn danger" href="#P06">${I('x')}Từ chối yêu cầu</a></div>
</div>`
      }), dlgCss('P06') + `#P06 .tb .cin{width:176px;height:32px}#P06 .tb tr.hl td{background:var(--db)}#P06 .tb td.w0 .btn{width:100%;justify-content:center}`)
  });

  // =====================================================================
  // P07 · Chuyển thất bại · Bị hoàn trả · Sự cố chi trả (20/12)
  // =====================================================================
  const shot = `<div class="shot" role="img" aria-label="Ảnh chụp thông báo lỗi của app ngân hàng">
    <span class="sic">${I('alert')}</span><b>Giao dịch không thành công</b><small>Tài khoản thụ hưởng không tồn tại hoặc đã đóng</small>
    <dl><dt>Số tiền</dt><dd>58.000 VND</dd><dt>Đến</dt><dd>BIDV ••••3306</dd><dt>Lúc</dt><dd>20/12/2026 14:02</dd><dt>Mã lỗi</dt><dd>E-1203</dd></dl></div>`;
  const p07body = (st) => {
    const me = st === 'c' ? 'OW' : 'KT';
    const chip = st === 'a' ? `<span class="cst pri">${I('check')}Đã phê duyệt</span>` : `<span class="cst wait">${I('clock')}Chờ xác nhận thất bại</span>`;
    const s3 = st === 'a'
      ? `<div class="s now"><span class="ic">3</span><b>Ghi thất bại · Bạn</b><small>Kế toán · đang ghi</small></div>`
      : `<div class="s done"><span class="ic">${I('tick')}</span><b>Ghi thất bại · Hà</b><small>Kế toán · 20/12 14:10</small></div>`;
    const s4 = st === 'c'
      ? `<div class="s now"><span class="ic">4</span><b>Xác nhận · Bạn</b><small>Owner · tài khoản khác Hà</small></div>`
      : `<div class="s"><span class="ic">4</span><b>Xác nhận</b><small>Tài khoản khác người ghi</small></div>`;
    const evid = st === 'a' ? '' : `<section class="pn"><div class="pn-h"><h2>${I('img')}Bằng chứng</h2><span class="sp"></span><span class="mute">Hà tải lên 14:09</span></div>
        <div class="pn-b" style="display:flex;gap:20px;align-items:flex-start">${shot}
          <dl class="kv" style="grid-template-columns:120px minmax(0,1fr);flex:1"><dt>Ngân hàng báo</dt><dd>Tài khoản thụ hưởng không tồn tại hoặc đã đóng</dd><dt>Tệp</dt><dd class="mono">loi-bidv-2012-1402.png</dd><dt>Ghi chú của Hà</dt><dd>Chuyển lại 14:05 vẫn lỗi. Tiền không bị trừ khỏi tài khoản chi trả.</dd></dl>
        </div></section>`;
    const right = st === 'c'
      ? `<section class="pn"><div class="pn-h"><h2>${I('inbox')}Chờ bạn xác nhận</h2></div>
        <a class="qrow" href="#P07"><span class="t"><b>Chuyển thất bại</b><small>YC-2612-00425 · đang mở</small></span><span class="cnt">1</span></a>
        <a class="qrow" href="#P08"><span class="t"><b>Bị hoàn trả</b><small>Kỳ tháng 11 · có dòng ghi có trả về</small></span><span class="cnt">1</span></a>
        <a class="qrow" href="#P08"><span class="t"><b>Sự cố chi trả</b><small>Kỳ tháng 11 · chuyển thừa 40.000đ</small></span><span class="cnt">1</span></a>
      </section>` : '';
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">YC-2612-00425</span>${chip}</h1>
    <p class="sub"><span>${I('user')}Vũ Đức Toàn · Thành viên</span><span>${I('ledger')}Sổ hoàn tiền</span><span>${I('layers')}LCT-2612-01</span><span>${I('cal')}Kỳ chi trả tháng 12</span></p></div>
    <div class="acts"><a class="btn sec" href="#P06">${I('back')}Về danh sách chuyển khoản</a></div></div>

  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Xác minh · Minh Anh</b><small>Kế toán · 16/12 11:20</small></div>
    <div class="s done"><span class="ic">${I('tick')}</span><b>Duyệt Lô · Phong</b><small>Owner · 18/12 11:05</small></div>
    ${s3}${s4}
  </div>

  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Lần chuyển</h2></div><div class="pn-b">
        <dl class="kv num"><dt>Thực chuyển</dt><dd><b>58.000đ</b></dd><dt>Tài khoản</dt><dd><span class="masked">BIDV •••• 3306</span></dd><dt>Tên đã khai</dt><dd class="mono">VU DUC TOAN</dd><dt>Ngân hàng trả về</dt><dd><span class="mono">VU DUC TOAN</span> <span class="cst ok">${I('check')}Khớp 13:58</span></dd><dt>Nội dung CK</dt><dd class="mono">MLV YC261200425</dd><dt>Kết quả</dt><dd style="color:var(--df)">Ngân hàng báo lỗi 14:02 · không có mã giao dịch</dd></dl>
      </div></section>
      ${evid}
    </div>
    <div class="col">
      ${right}
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử yêu cầu</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">Mới</span><span class="s2">Hệ thống</span></td><td class="r nw">15/12 23:59</td></tr>
          <tr><td><span class="nm">Đã xác minh</span><span class="s2">Minh Anh</span></td><td class="r nw">16/12 11:20</td></tr>
          <tr><td><span class="nm">Đã phê duyệt</span><span class="s2">Phong · theo Lô</span></td><td class="r nw">18/12 11:05</td></tr>
          ${st === 'a' ? '' : `<tr><td><span class="nm">Ghi Chuyển thất bại</span><span class="s2">Hà · chờ tài khoản khác</span></td><td class="r nw">20/12 14:10</td></tr>`}
        </tbody></table>
      </section>
      ${st === 'a' ? '' : `<section class="pn"><div class="pn-h"><h2>Khi xác nhận</h2></div><div class="pn-b"><ul class="chk2">
        <li class="n">${I('coin')}<span>58.000đ về Số dư khả dụng, chi ở Kỳ chi trả tháng 1</span></li>
        <li class="n">${I('bell')}<span>Toàn được yêu cầu kiểm tra Tài khoản nhận tiền</span></li>
        <li class="w">${I('flag')}<span>Tài khoản mang nhãn "cần kiểm tra"</span></li>
      </ul></div></section>`}
    </div>
  </div>
</div>
${st === 'a' ? `<div class="abar"><span class="note">${I('info')}Ghi xong cần một tài khoản khác xác nhận</span><a class="btn danger" href="#">${I('x')}Ghi Chuyển thất bại…</a><a class="btn sec" href="#P06">Thử chuyển lại</a></div>`
      : st === 'b' ? `<div class="abar"><span class="note">${I('lock')}Bạn đã ghi Chuyển thất bại nên không tự xác nhận. Đã báo Phong Trần và Kế toán khác.</span><a class="btn sec" href="#">Rút lại ghi nhận</a><a class="btn lock" aria-disabled="true">${I('lock')}Xác nhận thất bại</a></div>`
        : `<div class="abar"><span class="note">${I('info')}Không xác nhận: yêu cầu về Đã phê duyệt để Hà chuyển lại</span><a class="btn danger" href="#">${I('x')}Không xác nhận…</a><a class="btn" href="#">${I('check')}Xác nhận thất bại</a></div>`}`;
  };
  out.push({
    id: 'P07', html: screen('P07', 'Chuyển thất bại · Bị hoàn trả · Sự cố', 'FR-29, FR-30, UJ-6 NL2, extract S-E3', 'Hà ghi Chuyển thất bại kèm ảnh lỗi ngân hàng; một tài khoản khác (Phong) xác nhận. Bị hoàn trả và Sự cố chi trả đi cùng luồng ghi → tài khoản khác duyệt, mở từ hàng đợi lệch (P08).',
      frame({
        cap: ['MT·a', 'Hà ghi Chuyển thất bại · 20/12 14:08'], url: 'chi-tra/yeu-cau/YC-2612-00425', role: 'KT', active: 'P06', crumbs: ['Chi trả', 'Chuyển khoản', 'YC-2612-00425'],
        body: p07body('a') + `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('x', 'Ghi Chuyển thất bại')}
  <div class="cfld"><label>Ngân hàng báo</label><span class="cin"><span class="tx">Tài khoản thụ hưởng không tồn tại hoặc đã đóng</span>${I('chev-d')}</span></div>
  <div class="cfld"><label>Bằng chứng (bắt buộc)</label>
    <div style="display:flex;gap:12px;align-items:center"><span class="thumb">${I('img')}</span><span style="flex:1;min-width:0"><span class="mono" style="display:block">loi-bidv-2012-1402.png</span><span class="mute">Ảnh chụp app ngân hàng · 412 KB</span></span><a class="btn sm txt" href="#">Đổi ảnh</a></div></div>
  <div class="cfld"><label>Ghi chú</label><span class="cin ta"><span class="tx">Chuyển lại 14:05 vẫn lỗi. Tiền không bị trừ khỏi tài khoản chi trả.</span></span></div>
  <ul class="chk2">
    <li class="n">${I('users')}<span>Cần tài khoản khác bạn xác nhận<small>Owner hoặc Kế toán khác · đã báo trong CMS</small></span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#P07">Hủy</a><a class="btn danger" href="#P07-cho">${I('send')}Ghi và gửi xác nhận</a></div>
</div>`
      })
      + frame({ cap: ['MT·b', 'Hà xem lại · nút xác nhận khóa'], id: 'P07-cho', url: 'chi-tra/yeu-cau/YC-2612-00425', role: 'KT', active: 'P06', crumbs: ['Chi trả', 'Chuyển khoản', 'YC-2612-00425'], body: p07body('b') })
      + frame({ cap: ['MT·c', 'Phong xác nhận · 20/12 15:30'], id: 'P07-xac-nhan', url: 'chi-tra/yeu-cau/YC-2612-00425', role: 'OW', active: 'P06', crumbs: ['Chi trả', 'Chuyển khoản', 'YC-2612-00425'], body: p07body('c') }),
      dlgCss('P07') + `#P07 .shot{width:240px;flex:none;border-radius:12px;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);padding:16px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}
#P07 .shot .sic{width:40px;height:40px;border-radius:50%;background:var(--db);color:var(--df);display:flex;align-items:center;justify-content:center;margin-bottom:4px}
#P07 .shot b{font-weight:600}#P07 .shot small{font-size:13px;color:var(--ink2)}
#P07 .shot dl{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;font-size:12px;text-align:left;margin-top:8px;width:100%;padding-top:8px;border-top:1px solid var(--hair)}#P07 .shot dt{color:var(--ink2)}#P07 .shot dd{margin:0;text-align:right}
#P07 .thumb{width:56px;height:56px;border-radius:8px;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);display:flex;align-items:center;justify-content:center;color:var(--ink2);flex:none}`)
  });

  // =====================================================================
  // P08 · Đối chiếu sao kê + hàng đợi lệch (Kế toán, 22/12 09:40)
  // =====================================================================
  const lech = [
    ['sel', 'Chuyển hai lần', 'Một yêu cầu khớp 2 dòng', 'YC-2612-00431', 'Đinh Quốc Bảo', '2 dòng × 320.000đ', '20/12 10:12 · 10:14', '320.000đ', '+320.000đ', 'Sự cố chi trả'],
    ['', 'Lệch số tiền', 'Đúng mã, sai số tiền', 'YC-2612-00427', 'Bùi Ngọc Hân', '390.000đ', '20/12 11:40', '930.000đ', '−540.000đ', 'Sự cố chi trả'],
    ['', 'Dòng ghi có trả về', 'Ngân hàng trả tiền lại', 'YC-2612-00448', 'Ngô Thanh Tâm', '+120.000đ ghi có', '21/12 08:05', '120.000đ Đã chuyển', '—', 'Bị hoàn trả'],
    ['', 'Không thấy trên sao kê', 'Đã chuyển, chưa có dòng', 'YC-2612-00452', 'Lý Hải Yến', '—', 'Sao kê tới 21/12 23:59', '75.000đ', '−75.000đ', 'Chờ sao kê tiếp'],
    ['', 'Dòng không có yêu cầu', 'Nội dung thiếu mã yêu cầu', '', 'CK MUALAVUI T12', '500.000đ', '20/12 15:40', '—', '+500.000đ', 'Ghi chú giải thích'],
  ];
  const lechTr = lech.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><span class="nm">${r[1]}</span><span class="s2">${r[2]}</span></td>
<td>${r[3] ? `<a class="lk mono" href="#P03">${r[3]}</a><span class="s2">${r[4]}</span>` : `<span class="mono">${r[4]}</span><span class="s2">Dòng sao kê</span>`}</td>
<td class="r"><span class="nw">${r[5]}</span><span class="s2">${r[6]}</span></td><td class="r">${r[7]}</td><td class="r"><b>${r[8]}</b></td><td><span class="mute nw">${r[9]}</span></td>
<td class="w0"><span class="cst wait">${I('clock')}Cần kết luận</span><span class="s2">${I('bell', 's16')} Đã báo Owner</span></td><td class="w0"><a class="btn sm sec" href="#P08-ket-luan">Kết luận…</a></td></tr>`).join('');
  const p08body = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đối chiếu sao kê <span class="cst pri">${I('cal')}Kỳ tháng 12</span></h1>
    <p class="sub"><span>${I('bank')}Tài khoản chi trả Techcombank •••• 0088</span><span>${I('layers')}LCT-2612-01</span><span>${I('clock')}Hạn 27/12 · còn 5 ngày</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('history')}Các lần nhập</a><a class="btn" href="#">${I('upload')}Nhập sao kê</a></div></div>

  <section class="pn"><div class="pn-b" style="display:flex;align-items:center;gap:12px">
    <span class="fic">${I('doc')}</span><span style="flex:1;min-width:0"><b class="mono">saoke-chitra-2012-2112.xlsx</b><span class="mute" style="display:block">Hà nhập 22/12 09:32 · 300 dòng (299 ghi nợ, 1 ghi có) · từ 20/12 00:00 tới 21/12 23:59</span></span>
    <span class="cst ok">${I('check')}Đọc xong</span>
  </div><div class="pn-f">${I('info', 's16')}<span>Khớp theo mã yêu cầu trong nội dung chuyển khoản · nhập lại cùng sao kê không khớp trùng</span></div></section>

  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Đã chuyển của kỳ</span><div class="v">298</div><div class="d">177.344.500đ</div></div>
    <div class="kpi"><span class="l">${I('check', 's16')}Khớp → Hoàn tất</span><div class="v">294</div><div class="d">175.899.500đ · tự động</div></div>
    <div class="kpi hi"><span class="l">${I('alert', 's16')}Lệch cần kết luận</span><div class="v">5</div><div class="d">Mỗi mục đã báo Owner</div></div>
    <div class="kpi"><span class="l">${I('clock', 's16')}Chưa khớp quá 7 ngày</span><div class="v">0</div><div class="d">Tới 27/12 báo lại Owner</div></div>
  </div>

  <nav class="utabs"><a class="on" href="#">Cần kết luận <span class="n">5</span></a><a href="#">Đã đóng <span class="n">0</span></a><a href="#">Hoàn tất <span class="n">294</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Loại lệch</th><th>Yêu cầu / dòng</th><th class="r">Sao kê</th><th class="r">Hệ thống</th><th class="r">Chênh</th><th>Gợi ý</th><th class="w0">Trạng thái</th><th class="w0"></th></tr></thead>
      <tbody>${lechTr}</tbody>
    </table>
    <div class="pn-f">${I('lock', 's16')}<span>Chỉ đóng mục khi có kết luận: Sự cố chi trả, Bị hoàn trả hoặc ghi chú giải thích</span></div>
  </section>
</div>`;
  out.push({
    id: 'P08', html: screen('P08', 'Đối chiếu sao kê', 'FR-90, FR-29, extract S-E4, §4.3', 'Hà nhập sao kê tài khoản chi trả. Khớp đúng một dòng, đúng số tiền → tự Hoàn tất. Mỗi loại lệch là một mục hàng đợi của Kế toán và một cảnh báo cho Owner; đóng mục phải có kết luận.',
      frame({ cap: ['MT·a', 'Sau nhập sao kê · 22/12 09:40'], url: 'chi-tra/doi-chieu/2026-12', role: 'KT', active: 'P08', crumbs: ['Chi trả', 'Đối chiếu sao kê', 'Kỳ tháng 12'], body: p08body })
      + frame({
        cap: ['MT·b', 'Kết luận mục "Chuyển hai lần"'], id: 'P08-ket-luan', url: 'chi-tra/doi-chieu/2026-12', role: 'KT', active: 'P08', crumbs: ['Chi trả', 'Đối chiếu sao kê', 'Kỳ tháng 12'],
        body: p08body + `<div class="dscrim"></div><div class="dlg wide">
  ${dlgHead('scale', 'Kết luận · Chuyển hai lần')}
  <p class="mute" style="margin:-4px 0 12px"><span class="mono">YC-2612-00431</span> · Đinh Quốc Bảo · 320.000đ · bạn ghi Đã chuyển 20/12 10:12</p>
  <table class="tb" style="margin-bottom:16px;box-shadow:inset 0 0 0 1px var(--hair);border-radius:8px">
    <thead><tr><th>Dòng sao kê</th><th>Nội dung</th><th>Mã giao dịch</th><th class="r">Số tiền</th></tr></thead>
    <tbody><tr><td>20/12 10:12</td><td class="mono">MLV YC261200431</td><td class="mono">FT26354903310</td><td class="r">−320.000đ</td></tr>
    <tr><td>20/12 10:14</td><td class="mono">MLV YC261200431</td><td class="mono">FT26354903388</td><td class="r">−320.000đ</td></tr></tbody>
  </table>
  <div class="cfld"><label>Kết luận</label>
    <div class="opts">
      <a class="opt on" href="#"><span class="box rad"></span><span class="t"><b>Ghi Sự cố chi trả</b><small>Chuyển thừa, sai số tiền, sai người nhận</small></span></a>
      <a class="opt dis" href="#"><span class="box rad"></span><span class="t"><b>Ghi Bị hoàn trả</b><small>Cần dòng ghi có trả về · mục này không có</small></span></a>
      <a class="opt" href="#"><span class="box rad"></span><span class="t"><b>Ghi chú giải thích</b><small>Lệch không phải lỗi chi</small></span></a>
    </div></div>
  <div class="g-2" style="gap:12px 16px">
    <div class="cfld"><label>Loại sự cố</label><span class="cin"><span class="tx">Chuyển thừa · chuyển hai lần</span>${I('chev-d')}</span></div>
    <div class="cfld"><label>Người chịu trách nhiệm</label><span class="cin"><span class="tx">Hà Nguyễn (bạn)</span>${I('chev-d')}</span></div>
    <div class="cfld"><label>Số tổn thất</label><span class="cin"><span class="tx num">320.000đ</span></span></div>
    <div class="cfld"><label>Thu lại</label><span class="cin" style="justify-content:space-between"><span class="tx">Đề xuất Điều chỉnh âm −320.000đ</span><span class="tgl sm"></span></span></div>
  </div>
  <div class="cn" style="margin:16px 0 20px">${I('info')}<div class="t">Bảo vẫn được chi đúng 320.000đ. Điều chỉnh âm cần tài khoản khác bạn duyệt.</div></div>
  <div class="btns2"><a class="btn sec" href="#P08">Hủy</a><a class="btn" href="#P08">${I('check')}Ghi sự cố, đóng mục</a></div>
</div>`
      }), dlgCss('P08') + `#P08 .fic{width:40px;height:40px;border-radius:8px;background:var(--base);color:var(--ink2);display:flex;align-items:center;justify-content:center;flex:none}
#P08 .tb .s2 svg{vertical-align:-3px}#P08 .dlg .opt{min-height:48px}#P08 .dlg .opt .t b{font-size:14px}#P08 .dlg .opt .t small{font-size:13px}#P08 .dlg .opt.dis{color:var(--ink2)}#P08 .dlg .opt.dis .t small{color:var(--ink2)}#P08 .dlg .opt.dis .box{opacity:.5}#P08 .dlg .tb td{height:40px}`)
  });

  return out;
};
