// Màn CMS nhóm K · Lĩnh vực – Nhà bán – Chương trình — K01…K09.
// Nguồn: extract-cms.md Khu vực C (S-C1…S-C8); PRD FR-80…FR-88, FR-92, FR-69.
// Ngày trong mock: 16/12/2026. Câu chuyện: Bộ kết nối TikTok Shop không đạt kiểm thử sau khi kênh đổi API 15/12
// → Khoa tạm dừng Chương trình TikTok Shop Affiliate lúc 10:42 (K01 → K07 → K09). Trip.com đang Thử nghiệm nội bộ (K06, K08).
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  const scope = (id, css) => css.replace(/&/g, '#' + id);

  // ---------- CSS dùng chung nhóm K (mọi lớp mới có tiền tố k-) ----------
  const BASE = `
& .flg.ok{color:var(--of)}
& span.tgl{display:inline-block;vertical-align:middle}
& .k-tg{display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 9px;border-radius:6px;background:var(--field);font-size:13px;white-space:nowrap}
& .k-tg svg{width:14px;height:14px}
& .k-tg.on{background:var(--ptint);color:var(--primary);font-weight:600}
& .k-tg.off{background:transparent;box-shadow:inset 0 0 0 1px var(--hair);color:var(--ink2)}
& .k-tg.d{background:var(--db);color:var(--df)}
& .k-tg.w{background:var(--pb);color:var(--pf)}
& .k-tgs{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
& .k-fg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px}
& .k-fg3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px}
& .k-span{grid-column:1/-1}
& .k-shd{font-size:13px;font-weight:600;color:var(--ink2);margin:16px 0 8px}
& .k-shd:first-child{margin-top:0}
& .k-y,& .k-n{display:inline-flex;width:20px;height:20px;align-items:center;justify-content:center}
& .k-y svg,& .k-n svg{width:18px;height:18px}
& .k-y{color:var(--of)} & .k-n{color:var(--ink2);opacity:.6}
& .k-x{color:var(--df)}
& .cin.k-ta{height:auto;min-height:64px;align-items:flex-start;padding:8px 10px}
& .cin.k-ta .tx{white-space:normal}
& .tb .s2.w{color:var(--pf)} & .tb .s2.d{color:var(--df)} & .tb .s2.ok{color:var(--of)}
& .tb td.c,& .tb th.c{text-align:center}
& .tb tr.k-mut td{color:var(--ink2)}
& .tb tr.k-mut .nm{color:var(--ink2);font-weight:400}
& .k-row{display:flex;align-items:center;gap:12px;padding:10px 0}
& .k-row+.k-row{border-top:1px solid var(--hair)}
& .k-row .k-tx{flex:1;min-width:0}
& .k-row .k-tx b{display:block;font-weight:600}
& .k-row .k-tx small{display:block;font-size:13px;color:var(--ink2)}
& .dlg .chk2{margin:0 0 16px} & .dlg .chk2 li{min-height:0;border-top:0;align-items:flex-start}
& .dlg .kv{grid-template-columns:140px minmax(0,1fr);margin:4px 0 16px}
& .dlg>.cfld{margin-bottom:16px}
& .chk2 li.n>svg{color:var(--inf)}
`;

  // ---------- Trợ giúp ----------
  const S = {
    draft: `<span class="cst">${I('edit')}Nháp</span>`,
    rev: `<span class="cst info">${I('search-doc')}Đang rà soát</span>`,
    test: `<span class="cst pri">${I('eye')}Thử nghiệm nội bộ</span>`,
    open: `<span class="cst ok">${I('check')}Đang mở</span>`,
    pause: `<span class="cst wait">${I('pause')}Tạm dừng</span>`,
    closed: `<span class="cst">${I('lock')}Đã đóng</span>`,
  };
  const allow = `<span class="flg ok">${I('check')}Cho phép</span>`;
  const ban = `<span class="flg d">${I('x')}Cấm</span>`;
  const recheck = (d = '') => `<span class="flg w">${I('history')}Cần kiểm tra lại${d ? ' · ' + d : ''}</span>`;
  const Y = `<span class="k-y" aria-label="Có">${I('check')}</span>`;
  const N = `<span class="k-n" aria-label="Không">${I('minus')}</span>`;
  const X = `<span class="k-y k-x" aria-label="Không đạt">${I('x')}</span>`;
  const cb = (on) => on ? `<span class="cbx on">${I('tick')}</span>` : `<span class="cbx"></span>`;
  const tg = (t, c = '', ic = '') => `<span class="k-tg${c ? ' ' + c : ''}">${ic ? I(ic) : ''}${t}</span>`;
  const fld = (label, val, cls = '', hint = '', icon = '', chev = false) => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${icon ? I(icon) : ''}<span class="tx">${val}</span>${chev ? I('chev-d') : ''}</span>${hint}</div>`;
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s${s[0] ? ' ' + s[0] : ''}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const dlgHead = (icon, title) => `<div class="dlg-h"><h2>${I(icon)}${title}</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>`;
  const direct = (n) => `<span class="chip mk-direct">${n}</span>`;

  // =====================================================================
  // K01 · Danh mục: cây Lĩnh vực › Nhà bán › Chương trình
  // =====================================================================
  // [cấp, mở/đóng, icon, tên, dòng phụ, trạng thái, Quyền hoàn tiền, checklist, dòng phụ checklist, kết nối, cờ, id dòng]
  const tree = [
    [0, 'o', 'grid', 'Mua sắm', 'Lĩnh vực · 4 Ngành hàng · 5 Nhà bán', S.open, '', '4/4', '', '', ''],
    [1, 'c', 'store', chip('shopee'), 'Nhà bán · 2 Chương trình', S.open, '', '4/4', '', '', `<span class="flg">${I('users')}Sale lấy link · MCN</span>`],
    [1, 'o', 'store', chip('lazada'), 'Nhà bán · 2 Chương trình', S.open, '', '4/4', '', '', `<span class="flg">${I('eye-off')}Không dùng logo</span>`],
    [2, '', 'link', 'Lazada Affiliate', 'Chương trình · Ưu tiên 1', S.open, allow, '8/8', '', 'Lazada Open API', recheck()],
    [2, '', 'link', 'Lazada · Involve Asia', 'Chương trình · Ưu tiên 2', S.rev, allow, '5/8', 'Chờ hỏi kênh', 'Involve Asia', ''],
    [1, 'o', 'store', chip('tiktok'), 'Nhà bán · 1 Chương trình', S.open, '', '4/4', '', '', ''],
    [2, '', 'link', 'TikTok Shop Affiliate', 'Chương trình · Ưu tiên 1', S.open, allow, '8/8', '', 'TikTok Shop API', `<span class="flg d">${I('alert')}Kiểm thử hợp đồng 36/41</span><span class="flg">${I('users')}Sale lấy link · TAP</span>`, 'tt'],
    [1, 'c', 'store', direct('Trà Mộc An'), 'Nhà bán trực tiếp · 1 Chương trình', S.open, '', '4/4', '', 'Plugin Haravan', ''],
    [1, '', 'store', 'Tiki', 'Nhà bán · chưa có Chương trình', S.draft, '', '0/4', '', '—', `<span class="flg">${I('eye-off')}Không hiện ở bề mặt nào</span>`],
    [0, 'o', 'plane', 'Du lịch', 'Lĩnh vực · 3 Ngành hàng · 2 Nhà bán', S.open, '', '4/4', '', '', ''],
    [1, 'o', 'store', 'Trip.com', 'Nhà bán · 1 Chương trình', S.test, '', '2/4', 'Mục 9 chưa đạt', '', `<span class="flg">${I('users')}12 Thành viên thử</span>`],
    [2, '', 'link', 'Trip.com · Involve Asia', 'Chương trình · Ưu tiên 1', S.test, allow, '7/8', 'Chờ duyệt mở', 'Involve Asia', ''],
    [1, 'c', 'store', direct('Đặt Phòng Xanh'), 'Nhà bán trực tiếp · 1 Chương trình', S.open, '', '4/4', '', 'Postback S2S', ''],
    [0, 'c', 'book', 'Giáo dục', 'Lĩnh vực · 1 Ngành hàng · 1 Nhà bán', S.open, '', '4/4', '', '', ''],
    [0, '', 'shield', 'Tài chính', 'Lĩnh vực · Pháp lý: Chặn cho tới khi rà soát', S.rev, '', '0/4', 'Mục 1 chưa đạt', '', `<span class="flg d">${I('lock')}Không bật được Nhà bán</span>`],
  ];
  const k01rows = (selId) => tree.map(r => {
    const [lv, oc, ic, nm, s2, st, rq, ck, ck2, conn, fl, id] = r;
    const twi = oc === 'o' ? I('chev-d', 's16') : oc === 'c' ? I('chev', 's16') : '';
    const ckc = ck.startsWith('0') ? 'bad' : ck.split('/')[0] === ck.split('/')[1] ? 'ok' : 'wait';
    return `<tr class="${id && id === selId ? 'sel' : ''}${lv === 0 ? ' k-lv' : ''}"><td><div class="k-tn l${lv}"><span class="k-tw">${twi}</span><span class="k-ty">${I(ic)}</span><span class="k-nmw"><span class="nm">${nm}</span><span class="s2">${s2}</span></span></div></td>
<td>${st}</td><td>${rq || '<span class="mute">—</span>'}</td><td class="nw"><span class="k-ck ${ckc}">${ck}</span>${ck2 ? `<span class="s2${ckc === 'bad' ? ' d' : ckc === 'wait' ? ' w' : ''}">${ck2}</span>` : ''}</td>
<td class="nw">${conn || '<span class="mute">—</span>'}</td><td><div class="flgs">${fl || '<span class="mute">—</span>'}</div></td>
<td class="w0"><a class="btn sm sec${id && id === selId ? ' k-on' : ''}" href="#" aria-label="Thao tác">${I('more')}</a></td></tr>`;
  }).join('');
  const LC = [['draft', 'Nháp', 1, ''], ['rev', 'Đang rà soát', 2, ''], ['test', 'Thử nghiệm nội bộ', 2, ''], ['open', 'Đang mở', 15, ''], ['pause', 'Tạm dừng', 0, ''], ['closed', 'Đã đóng', 1, '']];
  const k01body = (selId = '') => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Danh mục</h1><p class="sub"><span>${I('layers')}Lĩnh vực › Nhà bán › Chương trình</span><span>${I('cal')}16/12/2026</span></p></div>
    <div class="acts"><a class="btn sec" href="#K08">${I('scale')}So sánh ứng viên</a><a class="btn sec" href="#K09">${I('link')}Bộ kết nối</a><a class="btn" href="#K02">${I('plus')}Thêm Lĩnh vực</a></div></div>
  <section class="pn"><div class="pn-b"><div class="k-lc">${LC.map((x, i) => `<a class="k-lcs" href="#"><span class="k-lch">${S[x[0]]}</span><b class="num">${x[2]}</b></a>${i < 3 ? `<span class="k-arr">${I('arrow')}</span>` : i === 3 ? `<span class="k-arr">${I('swap')}</span>` : i === 4 ? '<span class="k-arr k-sl">/</span>' : ''}`).join('')}</div></div><div class="pn-f">${I('lock', 's16')}<span>Sang Đang mở, kể cả từ Tạm dừng, cần người có Quyền duyệt mở · Thử nghiệm nội bộ: chỉ Tài khoản quản trị và Thành viên được chỉ định thấy</span></div></section>
  <div class="fbar">
    <span class="fsrch">${I('search')}Tên Lĩnh vực, Nhà bán, Chương trình</span>
    <span class="fsel"><small>Trạng thái</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Quyền hoàn tiền</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Bộ kết nối</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Cờ</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">4 Lĩnh vực · 8 Nhà bán · 9 Chương trình</span>
  </div>
  <section class="pn">
    <table class="tb"><thead><tr><th>Tên</th><th>Vòng đời</th><th>Quyền hoàn tiền</th><th>Checklist</th><th>Bộ kết nối</th><th>Cờ</th><th class="w0"></th></tr></thead>
      <tbody>${k01rows(selId)}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Nhà bán chỉ hiện với Thành viên khi Đang mở, có Chương trình Đang mở và đạt kiểm thử attribution</span></div>
  </section>
</div>`;
  const K01CSS = `
& .k-lc{display:flex;align-items:stretch;gap:6px}
& .k-lcs{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px 8px 8px;border-radius:10px;background:var(--base);color:var(--ink)}
& .k-lcs b{font-size:20px;font-weight:600;line-height:1.2}
& .k-lch .cst{white-space:nowrap}
& .k-arr{display:flex;align-items:center;color:var(--ink2);flex:none}
& .k-arr svg{width:16px;height:16px}
& .k-sl{font-size:18px}
& .k-tn{display:flex;align-items:center;gap:8px;min-width:0}
& .k-tn.l1{padding-left:26px} & .k-tn.l2{padding-left:52px}
& .k-tw{width:16px;flex:none;display:inline-flex;color:var(--ink2)}
& .k-ty{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:var(--field);color:var(--ink2);flex:none}
& .k-ty svg{width:16px;height:16px}
& tr.k-lv .k-ty{background:var(--ptint);color:var(--primary)}
& tr.k-lv .nm{font-weight:600}
& .k-nmw{min-width:0}
& .k-ck{font-variant-numeric:tabular-nums;font-weight:600}
& .k-ck.ok{color:var(--of)} & .k-ck.wait{color:var(--pf)} & .k-ck.bad{color:var(--df)}
& .tb td{padding-top:6px;padding-bottom:6px}
& .btn.k-on{box-shadow:inset 0 0 0 2px var(--focus)}
& .k-menu a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;color:var(--ink)}
& .k-menu a svg{width:18px;height:18px;color:var(--ink2)}
& .k-menu a.on{background:var(--ptint)}
& .k-menu a.dn,& .k-menu a.dn svg{color:var(--df)}
& .k-menu hr{border:0;border-top:1px solid var(--hair);margin:6px 0}
& .k-menu small{display:block;font-size:12px;color:var(--ink2);padding:4px 10px 2px}
`;
  const k01menu = `<div class="cpop k-menu" style="top:__TOP__px;right:72px;width:276px" role="menu" aria-label="Thao tác TikTok Shop Affiliate">
  <a href="#K04">${I('eye')}Mở hồ sơ Chương trình</a>
  <a href="#K06">${I('check')}Checklist mở</a>
  <a href="#K06">${I('play')}Chạy kiểm thử attribution</a>
  <hr><small>Đổi trạng thái</small>
  <a class="on" href="#K07">${I('pause')}Tạm dừng…</a>
  <a href="#K07">${I('lock')}Đã đóng…</a>
  <hr>
  <a class="dn" href="#K04-cam">${I('x')}Đổi Quyền hoàn tiền sang Cấm…</a>
</div>`;

  out.push({
    id: 'K01', html: screen('K01', 'Danh mục Lĩnh vực – Nhà bán – Chương trình', 'FR-88, FR-80, FR-85, S-C6', 'Khoa (Admin vận hành) xem cả cây trên một bảng. Mọi bản ghi đi chung vòng đời; sang Đang mở, kể cả từ Tạm dừng, cần người có Quyền duyệt mở.',
      frame({ cap: ['MT·a', 'Cây danh mục · 16/12/2026'], url: 'danh-muc', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lĩnh vực & Nhà bán'], body: k01body() })
      + frame({ cap: ['MT·b', 'Menu thao tác một Chương trình (TikTok Shop Affiliate)'], id: 'K01-menu', url: 'danh-muc', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lĩnh vực & Nhà bán'], body: k01body('tt') + k01menu.replace('__TOP__', '792') }),
      scope('K01', BASE + K01CSS))
  });

  // =====================================================================
  // K02 · Hồ sơ Lĩnh vực — Du lịch
  // =====================================================================
  const attrs = [
    ['Tên khách sạn', 'Văn bản', 0, 0, 1, 1],
    ['Hạng sao', 'Số nguyên', 1, 1, 0, 1],
    ['Điểm đánh giá', 'Số thập phân', 1, 1, 0, 1],
    ['Giá mỗi đêm', 'Tiền · VND', 1, 1, 0, 1],
    ['Thành phố', 'Chọn một', 1, 0, 1, 0],
    ['Địa chỉ', 'Văn bản', 0, 0, 1, 0],
    ['Tiện ích', 'Chọn nhiều', 1, 1, 0, 0],
    ['Hủy miễn phí', 'Đúng/sai', 1, 1, 0, 1],
    ['Ngày bay', 'Ngày', 1, 0, 0, 1],
    ['Ảnh', 'Ảnh', 0, 0, 0, 1],
  ].map(a => `<tr><td><span class="nm" style="font-weight:400">${a[0]}</span></td><td class="nw">${a[1]}</td><td class="c">${cb(a[2])}</td><td class="c">${cb(a[3])}</td><td class="c">${cb(a[4])}</td><td class="c">${cb(a[5])}</td><td class="w0"><a class="btn sm txt" href="#" aria-label="Sửa">${I('edit')}</a></td></tr>`).join('')
    + `<tr class="k-mut"><td><span class="nm">Loại giường</span><span class="s2">Bỏ ở v2 · ẩn, dữ liệu giữ</span></td><td class="nw">Chọn một</td><td class="c" colspan="4"><span class="mute">Đã ẩn</span></td><td class="w0"><a class="btn sm txt" href="#">Hiện lại</a></td></tr>`;
  const k02head = (dirty) => `<div class="pg-h"><div class="t"><h1>Du lịch ${S.open}${dirty ? ` <span class="cst wait">${I('edit')}Có thay đổi chưa lưu</span>` : ''}</h1>
    <p class="sub"><span>${I('layers')}Hồ sơ v3 · dùng từ 14/12</span><span>${I('store')}2 Nhà bán</span><span>${I('user')}Khoa Lê sửa lần cuối</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('history')}Phiên bản</a><a class="btn sec" href="#K06">${I('check')}Checklist</a></div></div>
  <nav class="utabs">${['Định danh', 'Thuộc tính', 'Tìm kiếm & giá', 'Hành động', 'Vòng đời đơn', 'Pháp lý', 'Hiển thị'].map((t, i) => `<a${(dirty ? i === 4 : i === 0) ? ' class="on"' : ''} href="#">${t}</a>`).join('')}</nav>`;
  const k02a = `<div class="cbd">
  ${k02head(false)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Định danh</h2></div><div class="pn-b"><div class="k-fg3">
        ${fld('Tên', 'Du lịch')}
        ${fld('Biểu tượng', 'Máy bay', '', '', 'plane', true)}
        ${fld('Thứ tự hiển thị', '2')}
        <div class="k-span">${fld('Mô tả', 'Khách sạn, vé máy bay, tour trong và ngoài nước')}</div>
        <div class="cfld k-span"><label>Ngành hàng</label><div class="k-tgs">${tg('Khách sạn', 'on')}${tg('Vé máy bay', 'on')}${tg('Tour', 'on')}<a class="btn sm txt" href="#">${I('plus')}Thêm</a></div></div>
      </div></div></section>
      <section class="pn"><div class="pn-h"><h2>Lược đồ thuộc tính Sản phẩm</h2><span class="mute">10 thuộc tính · 1 đã ẩn</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm thuộc tính</a></div>
        <table class="tb"><thead><tr><th>Thuộc tính</th><th>Kiểu dữ liệu</th><th class="c">Lọc</th><th class="c">So sánh</th><th class="c">Ghép nhóm</th><th class="c">Trên thẻ</th><th class="w0"></th></tr></thead>
          <tbody>${attrs}</tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>12 kiểu dữ liệu cố định · cần kiểu khác phải phát hành phiên bản mới</span></div>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Tham số tìm kiếm & giá</h2></div>
        <table class="tb"><thead><tr><th>Tham số</th><th class="c">Bắt buộc</th><th>Mặc định</th></tr></thead><tbody>
          <tr><td><span class="nm" style="font-weight:400">Điểm đến</span><span class="s2">Điểm đến/vị trí</span></td><td class="c">${Y}</td><td class="mute">—</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Nhận – trả phòng</span><span class="s2">Khoảng ngày</span></td><td class="c">${Y}</td><td>Hôm nay → mai</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Số khách</span><span class="s2">Số nguyên 1–20</span></td><td class="c">${Y}</td><td class="num">2</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Số phòng</span><span class="s2">Số nguyên 1–9</span></td><td class="c">${N}</td><td class="num">1</td></tr>
        </tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Thiếu tham số bắt buộc thì app hỏi trước khi hiện giá</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>Hành động chuyển đổi</h2></div><div class="pn-b">
        <div class="k-tgs">${tg('Đặt chỗ', 'on', 'check')}${tg('Đơn hàng', 'on', 'check')}${tg('Đăng ký khóa học', 'off')}${tg('Thuê bao', 'off')}${tg('Lead', 'off')}${tg('Cài app', 'off')}</div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Chính sách hoàn tiền mặc định</h2></div><div class="pn-b">
        <dl class="kv"><dt>Phiên bản</dt><dd><a class="lk" href="#Y01">Lớp nền v2 · HT-05</a></dd><dt>Trạng thái</dt><dd>Đang hiệu lực</dd></dl>
      </div><div class="pn-f">${I('info', 's16')}<span>Hồ sơ không chứa Tỉ lệ chia riêng</span></div></section>
    </div>
  </div>
</div>`;
  const IMG_DL = "https://images.unsplash.com/photo-1586595276832-b6840c79bdfc?w=640&h=320&fit=crop&auto=format&q=70";
  const k02b = `<div class="cbd">
  ${k02head(true)}
  <section class="pn"><div class="pn-h"><h2>Mẫu vòng đời đơn</h2><span class="mute">Chương trình ghi đè được · đổi chỉ áp cho đơn mới</span></div><div class="pn-b">
    <div class="k-fg4">
      <div class="cfld"><label>Mốc ngày có nghĩa</label><div class="k-tgs">${tg('Ngày đặt', 'on')}${tg('Nhận phòng', 'on')}${tg('Trả phòng', 'on')}${tg('Ngày bay', 'on')}</div></div>
      ${fld('Thời gian duyệt dự kiến tính từ', 'Ngày dùng dịch vụ (trả phòng, bay)', '', '<span class="h">Dự kiến 30–60 ngày</span>', 'cal', true)}
      ${fld('Mốc chọn Chính sách', 'Ngày đặt (mặc định)', '', '', 'percent', true)}
      <div class="cfld"><label>Điều chỉnh sau duyệt</label><span class="seg2"><span class="on">Không</span><span>Có</span></span></div>
    </div>
    <div class="tl" style="margin-top:18px" aria-label="Một đơn khách sạn đi qua các mốc">
      <div class="p done"><i></i><b>Đặt</b><small>02/12 · chọn Chính sách</small></div>
      <div class="p done"><i></i><b>Nhận phòng</b><small>20/12</small></div>
      <div class="p now"><i></i><b>Trả phòng</b><small>22/12 · bắt đầu đếm</small></div>
      <div class="p"><i></i><b>Dự kiến duyệt</b><small>21/01 – 20/02/2027</small></div>
    </div>
  </div></section>

  <section class="pn"><div class="pn-h"><h2>Hồ sơ pháp lý</h2><span class="mute">Ngành hàng ghi đè cấp Lĩnh vực</span></div>
    <table class="tb"><thead><tr><th>Phạm vi</th><th>Mức rủi ro</th><th>Quyết định</th><th>Giấy tờ Nhà bán</th><th>Cảnh báo cho Thành viên</th></tr></thead><tbody>
      <tr><td><span class="nm">Du lịch</span><span class="s2">Cấp Lĩnh vực</span></td><td>Trung bình</td><td><span class="flg w">${I('search-doc')}Cho phép kèm kiểm tra</span></td><td>Giấy đăng ký kinh doanh</td><td>Giá phòng có thể đổi theo ngày</td></tr>
      <tr class="k-mut"><td><span class="nm">Khách sạn</span><span class="s2">Ngành hàng</span></td><td>Theo Lĩnh vực</td><td>Theo Lĩnh vực</td><td>Theo Lĩnh vực</td><td>Theo Lĩnh vực</td></tr>
      <tr><td><span class="nm">Vé máy bay</span><span class="s2">Ngành hàng</span></td><td>Thấp</td><td>${allow}</td><td>Hợp đồng đại lý vé</td><td>Giá vé chưa gồm hành lý ký gửi</td></tr>
      <tr class="sel"><td><span class="nm">Tour</span><span class="s2 w">Bạn vừa sửa</span></td><td><b>Cao</b><span class="s2">Trước: Trung bình</span></td><td><span class="flg w">${I('search-doc')}Cho phép kèm kiểm tra</span></td><td>Giấy phép lữ hành quốc tế</td><td>Kiểm tra giấy phép lữ hành trước khi đặt</td></tr>
    </tbody></table>
    <div class="pn-b"><div class="k-fg3">
      ${fld('Căn cứ', 'Luật Du lịch 2017 · kinh doanh lữ hành')}
      ${fld('Nhãn bắt buộc trên quảng cáo, Bài đăng', 'Giá tham khảo tại thời điểm đăng')}
      ${fld('Tên cấm theo Kênh MXH', 'Mọi kênh: "tour visa bao đậu"', '', '', '', true)}
    </div></div>
  </section>

  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>Mẫu hiển thị</h2><span class="sp"></span><span class="seg2"><span class="on">Thẻ Sản phẩm</span><span>Cửa hàng</span><span>Deal</span></span></div><div class="pn-b k-mh">
      <div class="k-card"><div class="ph" style="width:100%;height:96px">${I('img')}<i class="im" role="img" aria-label="Khách sạn Đà Lạt" style="background-image:url('${IMG_DL}')"></i></div>
        <div class="k-cb"><b>Khách sạn Đồi Thông · Đà Lạt</b><small>★ 4 · 8,6 điểm · Hủy miễn phí</small><span class="num"><b>1.250.000đ</b>/đêm</span></div></div>
      <div class="col" style="gap:12px;min-width:0">
        <div class="cfld"><label>Lên thẻ</label><div class="k-tgs">${tg('Hạng sao', 'on')}${tg('Điểm', 'on')}${tg('Giá mỗi đêm', 'on')}${tg('Hủy miễn phí', 'on')}</div></div>
        <div class="cfld"><label>Câu điều kiện hoàn tiền mặc định</label><span class="cin k-ta"><span class="tx">Hoàn tiền duyệt 30–60 ngày sau ngày trả phòng. Đơn hủy hoặc đổi ngày không được hoàn.</span></span></div>
      </div>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Phiên bản</h2></div>
      <table class="tb"><tbody>
        <tr class="sel"><td><span class="nm">v4 · Nháp</span><span class="s2">Tour: mức rủi ro Trung bình → Cao</span></td><td class="nw">Bạn · 10:05</td></tr>
        <tr><td><span class="nm">v3 · Đang dùng</span><span class="s2">Thêm Ngành hàng Vé máy bay</span></td><td class="nw">Khoa · 14/12</td></tr>
        <tr><td><span class="nm">v2</span><span class="s2">Bỏ thuộc tính Loại giường</span></td><td class="nw">Khoa · 01/10</td></tr>
      </tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Đơn đang chờ giữ phiên bản có hiệu lực lúc tạo đơn</span></div>
    </section>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Đổi Pháp lý, Vòng đời đơn ghi Nhật ký kiểm toán</span><a class="btn sec" href="#K02">Bỏ thay đổi</a><a class="btn" href="#K02">${I('check')}Lưu phiên bản 4</a></div>`;
  out.push({
    id: 'K02', html: screen('K02', 'Hồ sơ Lĩnh vực', 'FR-84, FR-83, S-C1', 'Khoa sửa Hồ sơ Lĩnh vực Du lịch. Mọi bề mặt của app dựng từ hồ sơ này; lưu tạo phiên bản mới, bỏ thuộc tính chỉ ẩn, không xóa dữ liệu.',
      frame({ cap: ['MT·a', 'Đầu trang: định danh, thuộc tính, tham số tìm kiếm'], url: 'danh-muc/linh-vuc/du-lich', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Du lịch'], body: k02a })
      + frame({ cap: ['MT·b', 'Cuộn xuống: vòng đời đơn, pháp lý, hiển thị · đang sửa Tour'], id: 'K02-phap-ly', url: 'danh-muc/linh-vuc/du-lich#phap-ly', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Du lịch'], body: k02b }),
      scope('K02', BASE + `
& .k-fg4{display:grid;grid-template-columns:1.3fr 1.2fr 1fr .8fr;gap:14px 16px}
& .k-fg4 .cfld .seg2{align-self:flex-start}
& .k-mh{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;align-items:start}
& .k-card{border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--hair);background:var(--canvas)}
& .k-card .ph{border-radius:0}
& .k-cb{padding:10px 12px;display:flex;flex-direction:column;gap:2px}
& .k-cb b{font-weight:600}
& .k-cb small{font-size:13px;color:var(--ink2)}
& .tb tr.sel td b{font-weight:600}
`))
  });

  // =====================================================================
  // K03 · Nhà bán — Lazada
  // =====================================================================
  const k03head = (tab) => `<div class="pg-h"><div class="t"><h1>Lazada ${S.open}</h1>
    <p class="sub"><span>${I('grid')}Lĩnh vực Mua sắm</span><span>${I('link')}2 Chương trình</span><span>${I('user')}Khoa Lê phụ trách</span></p></div>
    <div class="acts"><a class="btn sec" href="#K06">${I('check')}Checklist mở</a><a class="btn sec" href="#K07">${I('pause')}Đổi trạng thái</a></div></div>
  <nav class="utabs">${[['Hồ sơ'], ['Chương trình', 2], ['Năng lực'], ['Lịch sử']].map((t, i) => `<a${i === tab ? ' class="on"' : ''} href="#">${t[0]}${t[1] ? ` <span class="n">${t[1]}</span>` : ''}</a>`).join('')}</nav>`;
  const k03a = `<div class="cbd">
  ${k03head(0)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Nhận diện</h2></div><div class="pn-b">
        <div class="k-row"><span class="k-lg0">${I('img')}</span><div class="k-tx"><b>Chưa có logo do Lazada cấp</b><small>Mọi bề mặt dùng tên chữ: ${chip('lazada')}</small></div><a class="btn sm sec" href="#">${I('upload')}Tải lên</a></div>
        <div class="k-row"><span class="tgl off"></span><div class="k-tx"><b>Được phép dùng logo</b><small>Tắt theo khoản 59 điều khoản Lazada · mặc định tắt</small></div></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Mẫu link nhận diện</h2><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm mẫu</a></div>
        <table class="tb"><thead><tr><th>Mẫu</th><th>Loại</th><th class="r">Link gốc 30 ngày</th></tr></thead><tbody>
          <tr><td class="mono">lazada.vn/products/*</td><td>Tên miền</td><td class="r num">18.420</td></tr>
          <tr><td class="mono">s.lazada.vn/s.*</td><td>Link rút gọn</td><td class="r num">2.315</td></tr>
          <tr><td class="mono">c.lazada.vn/t/*</td><td>Link rút gọn</td><td class="r num">640</td></tr>
        </tbody></table>
        <div class="arow i">${I('info')}<div class="t">Thành viên dán tên miền chưa khai: <span class="mono">lzd.co</span> 41 lần<small>Ghi lại từ 01/12 · chưa tạo Link hoàn tiền</small></div><a class="btn sm sec" href="#">Xem xét</a></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>Ánh xạ danh mục sang Ngành hàng</h2><span class="mute">1 chưa ánh xạ</span><span class="sp"></span><a class="btn sm sec" href="#">${I('upload')}Nhập file</a></div>
        <table class="tb"><thead><tr><th>Danh mục Lazada</th><th>Ngành hàng Mualavui</th><th class="r">Sản phẩm</th></tr></thead><tbody>
          <tr><td>Thời trang nữ › Áo khoác</td><td>Thời trang</td><td class="r num">12.480</td></tr>
          <tr><td>Đồ gia dụng › Nồi chiên</td><td>Gia dụng</td><td class="r num">3.210</td></tr>
          <tr><td>Sức khỏe & Làm đẹp › Chăm sóc da</td><td>Làm đẹp</td><td class="r num">8.904</td></tr>
          <tr><td>Điện thoại & Máy tính bảng</td><td>Điện thoại + Máy tính</td><td class="r num">2.776</td></tr>
          <tr><td>Thực phẩm chức năng</td><td><span class="flg d">${I('lock')}Ngành hàng bị chặn</span></td><td class="r num">1.120</td></tr>
          <tr class="sel"><td>LazMall › Choice</td><td><span class="cin err" style="height:32px;max-width:220px"><span class="ph2">Chọn Ngành hàng</span>${I('chev-d')}</span></td><td class="r num">640</td></tr>
        </tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Điều kiện hoàn tiền hiển thị</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="n">${I('info')}<span>Không tính hàng Choice/Retail của Lazada</span></li>
          <li class="n">${I('info')}<span>Chỉ tính đơn đã giao, không đổi trả</span></li>
          <li class="n">${I('info')}<span>Duyệt sau 30–45 ngày</span></li>
        </ul>
      </div><div class="pn-f">${I('eye', 's16')}<span>Thành viên thấy ở Cửa hàng hoàn tiền Lazada</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Giấy tờ pháp lý</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm" style="font-weight:400">Đăng ký kinh doanh</span><span class="s2">Kiểm 12/10/2026 · Khoa</span></td><td class="w0"><span class="flg ok">${I('check')}Còn hạn</span></td></tr>
          <tr><td><span class="nm" style="font-weight:400">Điều khoản affiliate 2026</span><span class="s2">Kiểm 02/05/2026 · Khoa</span></td><td class="w0">${recheck('228 ngày')}</td></tr>
        </tbody></table>
        <div class="pn-f"><a class="btn sm sec" href="#">${I('retry')}Kiểm lại</a><span>Quá 180 ngày tự gắn nhãn</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>Chương trình · thứ tự ưu tiên</h2></div><div class="pn-b">
        <div class="k-row"><span class="k-drag">${I('menu')}</span><b class="num">1</b><div class="k-tx"><b>Lazada Affiliate</b><small>Lazada Open API</small></div>${S.open}</div>
        <div class="k-row"><span class="k-drag">${I('menu')}</span><b class="num">2</b><div class="k-tx"><b>Lazada · Involve Asia</b><small>Involve Asia</small></div>${S.rev}</div>
      </div><div class="pn-f">${I('info', 's16')}<span>Lượt chuyển đổi đi qua Chương trình Đang mở xếp trên</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Media</h2></div><div class="pn-b">
        <div class="k-row"><span class="tgl sm"></span><div class="k-tx"><b>Dòng ghi nguồn media</b></div></div>
        <div class="k-row"><span class="tgl sm"></span><div class="k-tx"><b>Media Shop · Facebook</b></div></div>
        <div class="k-row"><span class="tgl sm off"></span><div class="k-tx"><b>Media Shop · TikTok</b></div></div>
      </div></section>
    </div>
  </div>
</div>`;
  const tglOn = `<span class="tgl sm"></span>`, tglOff = `<span class="tgl sm off"></span>`, tglLk = `<span class="tgl sm off lock" title="Không bật được"></span>`;
  const capRes = { y: `<span class="cst ok">${I('check')}Có</span>`, n: `<span class="cst">${I('minus')}Không</span>`, h: `<span class="cst wait">${I('eye-off')}Tự ẩn</span>` };
  const caps = [
    ['Hoàn tiền', Y, '', Y, 'Quyền hoàn tiền Cho phép', tglOn, 'y'],
    ['Thông tin Sản phẩm', Y, '', Y, '', tglOn, 'y'],
    ['Giá thời gian thực', Y, '', Y, '', tglOn, 'h', 'API ngừng trả giá từ 15/12 22:10'],
    ['Tìm kiếm & so sánh giá', Y, '', Y, 'Chỉ qua API', tglOn, 'y'],
    ['Deal', Y, '', Y, '', tglOn, 'y'],
    ['Lịch sử giá & Cảnh báo giá', Y, '', N, 'Khoản 43(6) cấm lưu giá', tglLk, 'n'],
    ['Voucher', Y, '', Y, '', tglOff, 'n', 'Bạn tắt 02/12 · mã hết hạn sai'],
    ['Sản phẩm xu hướng & media', Y, '', Y, '', tglOn, 'y'],
    ['Mở app', Y, '', Y, '', tglOn, 'y'],
    ['Deeplink trang cụ thể', Y, '', Y, '', tglOn, 'y'],
    ['Postback', N, 'Kéo theo lịch 30 phút', Y, '', tglLk, 'n'],
  ].map(c => `<tr${c[6] === 'h' ? ' class="sel"' : ''}><td><span class="nm" style="font-weight:400">${c[0]}</span>${c[7] ? `<span class="s2${c[6] === 'h' ? ' w' : ''}">${c[7]}</span>` : ''}</td><td><span class="k-mk">${c[1]}${c[2] ? `<small>${c[2]}</small>` : ''}</span></td><td><span class="k-mk">${c[3]}${c[4] ? `<small>${c[4]}</small>` : ''}</span></td><td>${c[5]}</td><td class="w0">${capRes[c[6]]}</td></tr>`).join('');
  const k03b = `<div class="cbd">
  ${k03head(2)}
  <div class="arow d">${I('alert')}<div class="t">Giá thời gian thực của Lazada Affiliate ngừng trả từ 15/12 22:10<small>Tính năng giá đã tự ẩn · đã báo bạn và Sơn Ngô</small></div><a class="btn sm sec" href="#K09">Xem Bộ kết nối</a></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Năng lực theo Chương trình</h2><span class="sp"></span><span class="fsel on"><small>Chương trình</small>Lazada Affiliate${I('chev-d')}</span></div>
      <table class="tb"><thead><tr><th>Năng lực</th><th>Bộ kết nối</th><th>Điều khoản</th><th>Bật</th><th class="w0">Kết quả</th></tr></thead><tbody>${caps}</tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Kết quả = Bộ kết nối hỗ trợ ∩ điều khoản cho phép ∩ bạn bật</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Năng lực Nhà bán Lazada</h2></div><div class="pn-b">
        <p class="mute" style="margin-bottom:10px">Hợp năng lực các Chương trình Đang mở (1)</p>
        <div class="k-shd">Đang hiện cho Thành viên</div>
        <div class="k-tgs">${tg('Cửa hàng hoàn tiền', 'on')}${tg('Link hoàn tiền', 'on')}${tg('So sánh giá', 'on')}${tg('Deal', 'on')}${tg('Bài đăng', 'on')}${tg('Mở app', 'on')}</div>
        <div class="k-shd">Đang ẩn</div>
        <div class="k-tgs">${tg('Giá thời gian thực', 'w')}${tg('Lịch sử giá', 'off')}${tg('Cảnh báo giá', 'off')}${tg('Voucher', 'off')}</div>
      </div><div class="pn-f">${I('info', 's16')}<span>Thiếu năng lực thì tính năng không hiện, không báo lỗi</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Lịch sử bật tắt</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm" style="font-weight:400">Giá thời gian thực tự ẩn</span><span class="s2">Hệ thống · nguồn dữ liệu mất năng lực</span></td><td class="nw r">15/12 22:10</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Tắt Voucher</span><span class="s2">Khoa Lê</span></td><td class="nw r">02/12 15:30</td></tr>
          <tr><td><span class="nm" style="font-weight:400">Tạo theo checklist mục 7</span><span class="s2">Khoa Lê</span></td><td class="nw r">05/03 09:00</td></tr>
        </tbody></table></section>
    </div>
  </div>
</div>`;
  out.push({
    id: 'K03', html: screen('K03', 'Nhà bán', 'FR-80, FR-81, FR-78, FR-5, S-C2, S-C5', 'Khoa mở Nhà bán Lazada. Cờ "Được phép dùng logo" tắt nên mọi bề mặt dùng tên chữ; tab Năng lực cho thấy vì sao mỗi tính năng hiện hay ẩn.',
      frame({ cap: ['MT·a', 'Hồ sơ Nhà bán Lazada'], url: 'danh-muc/nha-ban/lazada', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Mua sắm', 'Lazada'], body: k03a })
      + frame({ cap: ['MT·b', 'Tab Năng lực · giá thời gian thực vừa tự ẩn'], id: 'K03-nang-luc', url: 'danh-muc/nha-ban/lazada/nang-luc', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Mua sắm', 'Lazada'], body: k03b }),
      scope('K03', BASE + `
& .k-lg0{width:56px;height:56px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);color:var(--ink2);flex:none}
& .k-drag{color:var(--ink2);display:inline-flex;cursor:grab}
& .k-drag svg{width:18px;height:18px}
& .k-mk{display:inline-flex;align-items:center;gap:6px}
& .k-mk small{font-size:13px;color:var(--ink2)}
& .tb tr.sel td{background:var(--pb)}
& .arow{border-radius:12px;background:var(--canvas);box-shadow:inset 0 0 0 1px var(--hair)}
& .pn .arow{border-radius:0;box-shadow:none;border-top:1px solid var(--hair)}
`))
  });

  // =====================================================================
  // K04 · Chương trình — Lazada Affiliate
  // =====================================================================
  const k04head = (tab) => `<div class="pg-h"><div class="t"><h1>Lazada Affiliate ${S.open}</h1>
    <p class="sub"><span>${I('store')}Nhà bán Lazada</span><span>${I('link')}Bộ kết nối Lazada Open API</span><span>${I('sort')}Ưu tiên 1</span><span>${I('cal')}Mở từ 05/03/2026</span></p></div>
    <div class="acts"><a class="btn sec" href="#K06">${I('check')}Checklist</a><a class="btn sec" href="#K07">${I('pause')}Đổi trạng thái</a></div></div>
  <nav class="utabs">${['Điều khoản', 'Hoa hồng & tracking', 'Năng lực', 'Lịch sử'].map((t, i) => `<a${i === tab ? ' class="on"' : ''} href="#">${t}</a>`).join('')}</nav>`;
  const terms = [
    ['Cấm lưu, sao chép nội dung và giá', '43(6)', 'Tắt Lịch sử giá, Cảnh báo giá', ''],
    ['Cấm cào dữ liệu', '43(11)', 'Chỉ lấy dữ liệu qua API', ''],
    ['Cấm mua từ khóa thương hiệu', '50', 'Không chạy quảng cáo tìm kiếm tên Lazada', ''],
    ['Chỉ dùng mã giảm giá Lazada cấp', '50A', 'Voucher chỉ lấy từ API', ''],
    ['Người đặt phải là người trả tiền', '56', '—', 'Đơn mua hộ có thể không được hoàn'],
    ['Cấm sao chép logo, nhận diện', '59', 'Tắt "Được phép dùng logo"', ''],
  ].map(t => `<tr><td><span class="nm" style="font-weight:400">${t[0]}</span><span class="s2">Khoản ${t[1]}</span></td><td>${t[2]}</td><td>${t[3] ? `<span class="flg w">${I('alert')}${t[3]}</span>` : '<span class="mute">—</span>'}</td></tr>`).join('');
  const k04a = `<div class="cbd">
  ${k04head(0)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quyền hoàn tiền</h2><span class="sp"></span><a class="btn sm danger" href="#K04-cam">${I('x')}Đổi sang Cấm…</a></div><div class="pn-b">
        <div class="k-qh">${allow}<span>Hiệu lực từ 10/05/2026 09:30</span></div>
        <div class="k-shd">Bằng chứng</div>
        <div class="k-row"><span class="k-ev">${I('mail')}</span><div class="k-tx"><b>Email Lazada xác nhận publisher loại Cashback</b><small>Kiểm 10/05/2026 · Khoa Lê</small></div>${recheck('220 ngày')}<a class="btn sm sec" href="#">Kiểm lại</a></div>
        <div class="k-row"><span class="k-ev">${I('doc')}</span><div class="k-tx"><b>Cờ promotion method: Cashback</b><small>Trang publisher · kiểm 10/05/2026 · Khoa Lê</small></div>${recheck('220 ngày')}</div>
        <div class="k-shd">Lịch sử</div>
        <table class="tb"><tbody>
          <tr><td class="nw">10/05/2026 09:30</td><td>${allow}</td><td><span class="nm" style="font-weight:400">Khoa Lê</span><span class="s2">Có email xác nhận</span></td></tr>
          <tr><td class="nw">18/04/2026 14:00</td><td>${ban}</td><td><span class="nm" style="font-weight:400">Khoa Lê</span><span class="s2">Offer LazMall ghi cấm cashback · giữ Bút toán (Phong)</span></td></tr>
          <tr><td class="nw">02/03/2026 10:00</td><td>${allow}</td><td><span class="nm" style="font-weight:400">Hệ thống</span><span class="s2">Mặc định khi tạo Chương trình</span></td></tr>
        </tbody></table>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Giới hạn điều khoản</h2><span class="mute">6 giới hạn · 1 cảnh báo cho Thành viên</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm</a></div>
        <table class="tb"><thead><tr><th>Giới hạn</th><th>Hệ thống áp</th><th>Cảnh báo cho Thành viên</th></tr></thead><tbody>${terms}</tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Cho Sale lấy link</h2><span class="sp"></span><span class="tgl off lock"></span></div><div class="pn-b">
        <ul class="chk2">
          <li class="d">${I('x')}<span>Chưa có căn cứ<small>Văn bản chấp thuận Bên Liên Kết Thứ Cấp của Lazada, hoặc ghi chú chấp nhận rủi ro</small></span></li>
          <li class="d">${I('x')}<span>Chưa có quy tắc Phí phía Sale phạm vi Chương trình</span></li>
          <li class="n">${I('lock')}<span>Người có Quyền bật Cho Sale lấy link mới bật được<small>Tài khoản của bạn chưa có Quyền này</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Quyền truy cập API</h2></div><div class="pn-b">
        <dl class="kv"><dt>Trạng thái</dt><dd><span class="flg ok">${I('check')}Đã cấp</span></dd><dt>Phạm vi</dt><dd>Link, Sản phẩm, Đơn, Hoa hồng</dd><dt>Bằng chứng</dt><dd><a class="lk" href="#">Ảnh trang quản lý API</a> · 02/03/2026</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Yêu cầu xác nhận</h2><span class="sp"></span><a class="btn sm sec" href="#">${I('send')}Gửi hỏi</a></div><div class="pn-b">
        <div class="k-row"><div class="k-tx"><b>Hàng Choice có tính hoa hồng?</b><small>Gửi 01/12 · quản lý tài khoản Lazada</small></div><span class="cst wait">${I('clock')}Chờ 15 ngày</span></div>
        <div class="k-row"><div class="k-tx"><b>Cashback cho offer LazMall</b><small>Gửi 20/04 · trả lời 10/05</small></div><span class="cst ok">${I('check')}Đã trả lời</span></div>
      </div><div class="pn-f">${I('bell', 's16')}<span>Quá 14 ngày chưa trả lời · đã nhắc bạn</span></div></section>
    </div>
  </div>
</div>`;
  const fin = [
    ['Mô hình hoa hồng', '<a class="lk" href="#K05">M2 theo Ngành hàng + Loại trừ Choice/Retail</a>', 'API · 16/12 05:10', ''],
    ['Trần hoa hồng', '1.000.000đ mỗi dòng đơn', 'Nhập tay · Hà · 01/09', recheck()],
    ['Phân bổ trần', 'Theo tỉ lệ giá trị dòng', 'Nhập tay · Hà · 01/09', ''],
    ['Hạng đối tác', 'Standard · từ 01/09/2026', 'API · 16/12 05:10', ''],
    ['Tiền tệ · Tỉ giá', 'VND · không quy đổi', 'API · 16/12 05:10', ''],
    ['Thanh toán kênh (M12)', 'Ngưỡng 500.000đ · phí 0đ · ngày 20 hằng tháng', 'Nhập tay · Hà · 02/12', ''],
    ['Thời hạn thu hồi tối đa', '90 ngày', 'Nhập tay · Hà · 02/03', recheck()],
  ].map(r => `<tr><td class="nw">${r[0]}</td><td><span class="nm" style="font-weight:400">${r[1]}</span><span class="s2">${r[2]}</span>${r[3] ? `<div class="flgs" style="margin-top:4px">${r[3]}</div>` : ''}</td></tr>`).join('');
  const stmap = [
    ['Pending', 'Chờ duyệt', 'wait', 'Ngày đặt', '6.412'],
    ['Delivered', 'Chờ duyệt', 'wait', 'Ngày giao', '3.880'],
    ['Validated', 'Đã duyệt', 'ok', 'Ngày duyệt', '9.204'],
    ['Invalid', 'Đã hủy', '', 'Ngày hủy', '1.106'],
    ['Returned', 'Đã hủy', '', 'Ngày trả hàng', '412'],
    ['Clawback', 'Bị thu hồi', 'bad', 'Ngày thu hồi', '37'],
    ['Fraud review', 'Bị gắn cờ', 'bad', '—', '9'],
  ].map(s => `<tr><td class="mono">${s[0]}</td><td><span class="cst ${s[2]}">${s[2] === 'ok' ? I('check') : s[2] === 'wait' ? I('clock') : s[2] === 'bad' ? I('flag') : I('x')}${s[1]}</span></td><td>${s[3]}</td><td class="r num">${s[4]}</td></tr>`).join('')
    + `<tr class="sel"><td class="mono">On hold review</td><td><span class="flg d">${I('alert')}Chưa ánh xạ</span></td><td><span class="s2 d" style="margin:0">4 đơn tạo ở Chờ duyệt kèm cờ · Sơn đã nhận cảnh báo</span></td><td class="r num">4</td></tr>`;
  const k04b = `<div class="cbd">
  ${k04head(1)}
  <div class="cn">${I('lock')}<div class="t"><b>Trường có khóa là cấu hình tài chính.</b> Sửa tạo đề xuất; người có Quyền duyệt cấu hình tài chính duyệt.</div></div>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('lock')}Hoa hồng & thanh toán</h2><span class="sp"></span><a class="btn sm sec" href="#K05">${I('edit')}Đề xuất sửa</a></div>
      <table class="tb"><thead><tr><th>Trường</th><th>Giá trị · nguồn · cập nhật</th></tr></thead><tbody>${fin}</tbody></table>
    </section>
    <section class="pn"><div class="pn-h"><h2>Tracking & attribution</h2></div><div class="pn-b">
      <dl class="kv"><dt>Cookie</dt><dd>7 ngày · click cuối</dd><dt>Tham số Sub_id</dt><dd class="mono">sub_aff_id</dd>
        <dt>Bỏ tracking bên thứ ba</dt><dd><span class="tgl sm"></span></dd><dt>Mẫu link</dt><dd>Không dùng · sinh link qua API</dd>
        <dt>Lấy đơn</dt><dd>Kéo theo lịch 30 phút</dd><dt>Xác thực postback</dt><dd class="mute">Không dùng postback</dd>
        <dt>Múi giờ dữ liệu kênh</dt><dd>GMT+8 · quy về giờ Việt Nam</dd><dt>Hành động được trả</dt><dd>Đơn hàng · sự kiện <span class="mono">order</span></dd>
        <hr><dt>Vòng đời đơn (ghi đè)</dt><dd>Tạm giữ 15 ngày sau giao · duyệt dự kiến 30–45 ngày</dd><dt>Điều chỉnh sau duyệt</dt><dd>Không</dd></dl>
    </div></section>
  </div>
  <section class="pn"><div class="pn-h"><h2>${I('lock')}Bảng ánh xạ trạng thái</h2><span class="mute">Kênh → Trạng thái đơn và mốc ngày</span><span class="sp"></span><a class="btn sm sec" href="#">${I('edit')}Đề xuất sửa</a></div>
    <table class="tb"><thead><tr><th>Trạng thái Lazada</th><th>Trạng thái đơn</th><th>Mốc ngày</th><th class="r">Đơn 30 ngày</th></tr></thead><tbody>${stmap}</tbody></table>
  </section>
</div>`;
  const k04dlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Đổi Quyền hoàn tiền sang Cấm" style="top:72px">
  ${dlgHead('x', 'Đổi Lazada Affiliate sang Cấm hoàn tiền?')}
  <p class="mute" style="margin:-4px 0 16px">Hiệu lực ngay khi bấm · đơn đặt từ lúc này không được hoàn tiền</p>
  <div class="k-fg2" style="margin-bottom:16px">
    <div class="cfld"><label>Lý do (bắt buộc)</label><span class="cin k-ta focus"><span class="tx">Lazada báo 15/12: offer hiện tại không nhận publisher cashback.</span></span></div>
    <div class="cfld"><label>Bằng chứng (tùy chọn)</label><span class="cin ok">${I('doc')}<span class="tx">email-lazada-15-12.pdf</span></span><span class="h">Ngày kiểm 16/12 · người kiểm: bạn</span></div>
  </div>
  <table class="tb k-imp"><thead><tr><th>Đối tượng</th><th class="r">Số lượng</th><th>Hệ quả</th></tr></thead><tbody>
    <tr class="sel"><td>Bút toán chờ duyệt</td><td class="r num"><b>2.146</b><span class="s2">1.583 Thành viên · 48.360.000đ</span></td><td>Người có Quyền quyết định Bút toán chọn giữ hoặc hủy trong 7 ngày (đến 23/12)</td></tr>
    <tr><td>Cửa hàng hoàn tiền</td><td class="r num">1</td><td>Ẩn</td></tr>
    <tr><td>Deal · Sản phẩm nổi bật</td><td class="r num">24 · 3</td><td>Ẩn, trừ khi mở ở dạng không hoàn tiền</td></tr>
    <tr><td>Bài đăng đã đăng</td><td class="r num">52</td><td>Giữ, link vẫn chạy</td></tr>
    <tr><td>Cảnh báo giá</td><td class="r num">0</td><td class="mute">Năng lực đã tắt theo khoản 43(6)</td></tr>
  </tbody></table>
  <ul class="chk2" style="margin-top:14px">
    <li class="w">${I('alert')}<span>Nhà bán Lazada không còn Chương trình hoàn tiền Đang mở</span></li>
    <li class="n">${I('history')}<span>Ghi Nhật ký kiểm toán · trở lại Cho phép không cần duyệt</span></li>
  </ul>
  <div class="k-row" style="padding-top:0;margin-bottom:16px">${cb(false)}<div class="k-tx"><b>Mở ở dạng không hoàn tiền</b><small>Cần bằng chứng kênh cho phép nguồn traffic deal, nội dung, so sánh giá</small></div></div>
  <div class="btns2"><a class="btn sec" href="#K04">Hủy</a><a class="btn danger" href="#K04">${I('x')}Đổi sang Cấm</a></div>
</div>`;
  out.push({
    id: 'K04', html: screen('K04', 'Chương trình', 'FR-85, FR-22, FR-69, FR-92, S-C3', 'Khoa mở Chương trình Lazada Affiliate. Bằng chứng quá 180 ngày và giá trị nhập tay quá 30 ngày mang nhãn "Cần kiểm tra lại"; trường có khóa đổi qua đề xuất.',
      frame({ cap: ['MT·a', 'Tab Điều khoản · Khoa chưa có Quyền bật Cho Sale lấy link'], url: 'danh-muc/chuong-trinh/lazada-affiliate', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lazada', 'Lazada Affiliate'], body: k04a })
      + frame({ cap: ['MT·b', 'Tab Hoa hồng & tracking · 1 trạng thái kênh chưa ánh xạ'], id: 'K04-hoa-hong', url: 'danh-muc/chuong-trinh/lazada-affiliate/hoa-hong', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lazada', 'Lazada Affiliate'], body: k04b })
      + frame({ cap: ['MT·c', 'Đổi Quyền hoàn tiền sang Cấm · hệ quả trước khi bấm'], id: 'K04-cam', url: 'danh-muc/chuong-trinh/lazada-affiliate', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lazada', 'Lazada Affiliate'], body: k04a + k04dlg }),
      scope('K04', BASE + `
& .k-qh{display:flex;align-items:center;gap:12px;font-size:13px;color:var(--ink2)}
& .k-qh .flg{font-size:15px}
& .k-ev{width:32px;height:32px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:var(--base);color:var(--ink2);flex:none}
& .k-ev svg{width:16px;height:16px}
& .pn-h h2 svg{width:16px;height:16px;color:var(--ink2);margin-right:6px;vertical-align:-2px}
& .tb tr.sel td{background:var(--db)}
& .dlg .tb tr.sel td{background:var(--pb)}
& .k-imp td{vertical-align:top}
& .k-imp td:first-child{white-space:nowrap}
& .dlg .k-row{padding:0}
`))
  });

  // =====================================================================
  // K05 · Quy tắc hoa hồng M1–M13
  // =====================================================================
  const ST5 = {
    live: `<span class="cst ok">${I('check')}Đang hiệu lực</span>`,
    wait: `<span class="cst wait">${I('clock')}Chờ duyệt</span>`,
    end: `<span class="cst">${I('history')}Hết hiệu lực</span>`,
  };
  const rules = [
    ['', 'QT-SP-01', 'Theo Ngành hàng', 'M2', 'Thời trang 8% · Làm đẹp 7% · Mẹ & bé 5% · +4', 'API', 'Hệ thống · 16/12 05:10', '', 'Từ 01/11', ST5.live],
    ['', 'QT-SP-02', 'Khách mới', 'M6', '+3% · Shopee xác định khách mới', 'Nhập tay', 'Quân · 02/11', recheck('44 ngày'), 'Từ 01/11', ST5.live],
    ['', 'QT-SP-03', 'Loại trừ livestream', 'Loại trừ · kênh bán', 'Đơn livestream → 0đ', 'Nhập tay', 'Hà · 20/11', '', 'Từ 20/11', ST5.live],
    ['', 'QT-SP-04', 'Loại trừ nhóm Shop', 'Loại trừ · nhóm Shop', '14 Shop', 'Nhập tay', 'Quân · 10/10', recheck('67 ngày'), 'Từ 10/10', ST5.live],
    ['', 'QT-SP-06', 'Tạm giữ rồi duyệt', 'M10', 'Tạm giữ 7 ngày · cửa sổ hoàn 15 ngày', 'API', 'Hệ thống · 16/12 05:10', '', 'Từ 01/11', ST5.live],
    ['sel', 'QT-SP-05', 'Kết hợp cuối năm', 'M8', '3 quy tắc con · cộng dồn', 'Nhập tay', 'Bạn · 16/12 10:20', '', 'Từ 18/12', ST5.wait],
    ['k-mut', 'QT-SP-00', 'Theo Ngành hàng v1', 'M2', 'Thời trang 7% · +6', 'API', 'Hệ thống · 31/10', '', '01/06 → 01/11', ST5.end],
  ].map(r => `<tr class="${r[0]}"><td><span class="nm">${r[2]}</span><span class="s2 mono">${r[1]}</span></td><td class="nw">${r[3].replace(' · ', '<span class="s2">') + (r[3].includes(' · ') ? '</span>' : '')}</td><td>${r[4]}${r[7] ? `<div class="flgs" style="margin-top:4px">${r[7]}</div>` : ''}</td><td><span class="nm" style="font-weight:400">${r[5]}</span><span class="s2">${r[6]}</span></td><td class="w0">${r[9]}<span class="s2">${r[8]}</span></td></tr>`).join('');
  const lib = [
    ['M1', '% cố định'], ['M2', '% theo Ngành hàng/Sản phẩm'], ['M3', '% theo loại publisher'], ['M4', 'Bậc theo sản lượng'], ['M5', 'Chỉ kỳ thuê bao đầu'], ['M6', 'Chỉ khách mới'],
    ['M7', 'Số tiền cố định mỗi hành động'], ['M8', 'Kết hợp nhiều quy tắc'], ['M9', 'Cài app, sự kiện trong app', 'Cần MMP: chưa hỗ trợ'], ['M10', 'Tạm giữ rồi duyệt'], ['M11', 'Duyệt sau ngày dùng dịch vụ'],
    ['M12', 'Ngưỡng, chu kỳ thanh toán kênh', 'Trường của Chương trình'], ['M13', 'Giới hạn nguồn traffic', 'Trường của Chương trình'],
  ].map(m => `<div class="k-lib${m[2] ? ' off' : ''}"><b class="mono">${m[0]}</b><span>${m[1]}${m[2] ? `<small>${m[2]}</small>` : ''}</span></div>`).join('');
  const k05a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Quy tắc hoa hồng</h1><p class="sub"><span>${I('link')}Shopee Affiliate</span><span>${I('info')}Quy tắc cụ thể hơn thắng</span></p></div>
    <div class="acts"><a class="btn" href="#K05-de-xuat">${I('plus')}Đề xuất quy tắc</a></div></div>
  <div class="fbar">
    <span class="fsel on"><small>Chương trình</small>Shopee Affiliate${I('chev-d')}</span>
    <span class="fsel"><small>Trạng thái</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Nguồn</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Nhãn</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt">7 quy tắc · 2 cần kiểm tra lại</span>
  </div>
  <div class="g-2-1">
    <section class="pn">
      <table class="tb"><thead><tr><th>Quy tắc</th><th>Mẫu</th><th>Giá trị</th><th>Nguồn · cập nhật</th><th class="w0">Trạng thái · hiệu lực</th></tr></thead><tbody>${rules}</tbody></table>
      <div class="pn-f">${I('history', 's16')}<span>Nhập tay quá 30 ngày tự gắn "Cần kiểm tra lại" · đổi quy tắc không sửa Lượt chuyển đổi đã có</span></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>Thư viện mẫu</h2><span class="mute">13 mẫu + loại trừ</span></div><div class="pn-b k-libs">${lib}
      <div class="k-lib"><b class="mono">LT</b><span>Loại trừ<small>Loại hàng · kênh bán · nhóm Shop → 0đ</small></span></div></div>
      <div class="pn-f">${I('info', 's16')}<span>Thêm mẫu mới là thay đổi code</span></div></section>
  </div>
</div>`;
  const k05flow = (v) => flow(v === 'b'
    ? [['now', 'Đề xuất · Bạn', 'Quản lý chính sách · đang soạn'], ['', 'Duyệt', 'Người có Quyền duyệt cấu hình tài chính'], ['', 'Hiệu lực', 'Hệ thống · 18/12 00:00']]
    : [['done', 'Đề xuất · Quân Đỗ', 'Quản lý chính sách · 16/12 10:20'], ['now', 'Duyệt · Bạn', 'Quyền duyệt cấu hình tài chính'], ['', 'Hiệu lực', 'Hệ thống · 18/12 00:00']]);
  const subs = (src) => `<table class="tb"><thead><tr><th class="w0">#</th><th>Quy tắc con</th><th>Giá trị</th>${src ? '<th>Nguồn · người · thời điểm</th>' : ''}</tr></thead><tbody>
    <tr><td class="w0 num">1</td><td><span class="nm">Theo Ngành hàng</span><span class="s2">M2 · dùng QT-SP-01</span></td><td>Thời trang 8% · +6</td>${src ? '<td><span class="nm" style="font-weight:400">API</span><span class="s2">Hệ thống · 16/12 05:10</span></td>' : ''}</tr>
    <tr><td class="w0 num">2</td><td><span class="nm">Khách mới</span><span class="s2">M6 · Shopee xác định</span></td><td>+3%</td>${src ? '<td><span class="nm" style="font-weight:400">Nhập tay</span><span class="s2">Quân Đỗ · 16/12 10:12</span></td>' : ''}</tr>
    <tr><td class="w0 num">3</td><td><span class="nm">Thưởng Thời trang cuối năm</span><span class="s2">M1 · trên Giá trị thuần · VND</span></td><td>2%</td>${src ? '<td><span class="nm" style="font-weight:400">Nhập tay</span><span class="s2">Quân Đỗ · 16/12 10:14</span></td>' : ''}</tr>
  </tbody></table>`;
  const k05b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đề xuất quy tắc ${S.draft}</h1><p class="sub"><span>${I('link')}Shopee Affiliate</span><span>${I('layers')}M8 Kết hợp nhiều quy tắc</span><span>${I('user')}Bạn soạn · 10:20</span></p></div></div>
  ${k05flow('b')}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quy tắc</h2></div><div class="pn-b"><div class="k-fg3">
        ${fld('Mẫu', 'M8 · Kết hợp', '', '', 'layers', true)}
        ${fld('Tên', 'Kết hợp cuối năm')}
        ${fld('Hiệu lực từ', '18/12/2026 00:00', '', '', 'cal')}
      </div></div></section>
      <section class="pn"><div class="pn-h"><h2>Quy tắc con</h2><span class="mute">3</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm</a></div>${subs(false)}</section>
      <section class="pn"><div class="pn-h"><h2>Cách kết hợp</h2><span class="mute">bắt buộc</span></div><div class="pn-b">
        <div class="k-opts">
          <div class="k-op"><span class="k-rd"></span><div><b>Khớp đầu tiên</b><small>Theo thứ tự quy tắc con</small></div></div>
          <div class="k-op"><span class="k-rd"></span><div><b>Lấy mức tối đa</b><small>So các quy tắc con khớp</small></div></div>
          <div class="k-op"><span class="k-rd"></span><div><b>Cộng dồn</b><small>Cộng mọi quy tắc con khớp</small></div></div>
        </div>
        <p class="h err k-err">${I('x', 's16')}Chưa chọn cách kết hợp · không lưu được</p>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Thử trên đơn mẫu</h2></div><div class="pn-b">
        <p class="mute" style="margin-bottom:10px">Đơn Thời trang 690.000đ · khách mới</p>
        <dl class="kv num"><dt>Quy tắc con 1 · 8%</dt><dd>55.200đ</dd><dt>Quy tắc con 2 · 3%</dt><dd>20.700đ</dd><dt>Quy tắc con 3 · 2%</dt><dd>13.800đ</dd><hr>
          <dt>Khớp đầu tiên</dt><dd>55.200đ</dd><dt>Lấy mức tối đa</dt><dd>55.200đ</dd><dt>Cộng dồn</dt><dd>89.700đ</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="d">${I('x')}<span>Chưa khai cách kết hợp</span></li>
          <li>${I('check')}<span>Quy tắc con đủ tham số bắt buộc</span></li>
          <li class="w">${I('alert')}<span>M6 không biết trước khách mới<small>Hoàn tiền dự kiến dùng mức thấp</small></span></li>
          <li class="n">${I('lock')}<span>Bạn đề xuất nên không duyệt được quy tắc này</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Chọn cách kết hợp để lưu</span><a class="btn lock" aria-disabled="true">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;
  const k05c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kết hợp cuối năm ${ST5.wait}</h1><p class="sub"><span class="mono">QT-SP-05</span><span>${I('link')}Shopee Affiliate</span><span>${I('layers')}M8 · cộng dồn</span><span>${I('user')}Quân Đỗ đề xuất</span></p></div>
    <div class="acts"><a class="btn sec" href="#K05">${I('history')}Phiên bản</a></div></div>
  ${k05flow('c')}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Quy tắc con</h2><span class="sp"></span><span class="k-tg on">${I('layers')}Cách kết hợp: Cộng dồn</span></div>${subs(true)}</section>
      <section class="pn"><div class="pn-h"><h2>Ảnh hưởng ước tính</h2><span class="mute">theo 30 ngày qua</span></div><div class="pn-b">
        <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
          <div class="kpi"><span class="l">Đơn khớp</span><div class="v num">4.120</div><div class="d">Thời trang · khách mới</div></div>
          <div class="kpi"><span class="l">Hoa hồng ước tính thêm</span><div class="v num">+18.400.000đ</div><div class="d">So với QT-SP-01 + 02</div></div>
          <div class="kpi"><span class="l">Sản phẩm đổi Hoàn tiền dự kiến</span><div class="v num">12.480</div><div class="d">Trên app từ 18/12</div></div>
        </div>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Đã khai cách kết hợp</span></li>
          <li>${I('check')}<span>Mỗi giá trị có nguồn, người, thời điểm</span></li>
          <li>${I('check')}<span>Người đề xuất là Quân Đỗ, khác bạn</span></li>
          <li class="w">${I('alert')}<span>M6 không biết trước khách mới<small>Hoàn tiền dự kiến dùng mức thấp</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Duyệt xong ghi Nhật ký · hiệu lực 18/12 00:00, không hồi tố</span><a class="btn danger" href="#">${I('back')}Trả lại…</a><a class="btn" href="#K05">${I('check')}Duyệt</a></div>`;
  out.push({
    id: 'K05', html: screen('K05', 'Quy tắc hoa hồng', 'FR-87, FR-69, FR-85, S-C4', 'Quân (Quản lý chính sách) hoặc Kế toán đề xuất bằng mẫu M1–M13; người có Quyền duyệt cấu hình tài chính duyệt. Mỗi giá trị ghi nguồn API hay nhập tay, người cập nhật, thời điểm.',
      frame({ cap: ['MT·a', 'Quy tắc của Chương trình Shopee Affiliate'], url: 'danh-muc/quy-tac-hoa-hong?ct=shopee-affiliate', role: 'QC', active: 'K05', crumbs: ['Danh mục', 'Quy tắc hoa hồng'], body: k05a })
      + frame({ cap: ['MT·b', 'Soạn M8 · chưa khai cách kết hợp nên không lưu được'], id: 'K05-de-xuat', url: 'danh-muc/quy-tac-hoa-hong/moi', role: 'QC', active: 'K05', crumbs: ['Danh mục', 'Quy tắc hoa hồng', 'Đề xuất mới'], body: k05b })
      + frame({ cap: ['MT·c', 'Phong duyệt đề xuất của Quân'], id: 'K05-duyet', url: 'danh-muc/quy-tac-hoa-hong/QT-SP-05', role: 'OW', active: 'K05', crumbs: ['Lĩnh vực & Nhà bán', 'Quy tắc hoa hồng', 'QT-SP-05'], body: k05c }),
      scope('K05', BASE + `
& .k-libs{display:flex;flex-direction:column;gap:2px;padding-top:8px;padding-bottom:8px}
& .k-lib{display:flex;gap:10px;align-items:flex-start;padding:5px 0}
& .k-lib b{width:36px;flex:none;font-weight:600;color:var(--primary)}
& .k-lib small{display:block;font-size:12px;color:var(--ink2)}
& .k-lib.off b{color:var(--ink2)}
& .k-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
& .k-op{display:flex;gap:10px;align-items:flex-start;padding:12px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--df);background:var(--canvas)}
& .k-op b{display:block;font-weight:600}
& .k-op small{display:block;font-size:13px;color:var(--ink2)}
& .k-rd{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--ink2);flex:none;margin-top:2px}
& .k-err{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:13px;color:var(--df)}
& .kpi .v{font-size:20px}
`))
  });

  // =====================================================================
  // K06 · Checklist mở + duyệt Đang mở — Trip.com
  // =====================================================================
  const browsers = (ok9) => [
    ['Safari iOS', 'phone', 1], ['Chrome Android', 'phone', 1], ['PWA iOS', 'device', 1], ['PWA Android', 'device', 1],
    ['Trong Zalo', 'chat', 1], ['Trong Facebook', 'globe', 1], ['Trong Telegram', 'send', 1], ['Trong Instagram', 'camera', 1], ['Trong TikTok', 'play', ok9],
  ].map(b => `<div class="k-br${b[2] ? '' : ' bad'}">${I(b[1])}<span>${b[0]}${b[2] ? '' : `<small>${ok9 === 0 ? 'Sub_id rỗng trong báo cáo kênh' : ''}</small>`}</span>${b[2] ? Y : X}</div>`).join('');
  const k06items = (v) => {
    const it = [
      ['Pháp lý Lĩnh vực', 'NB', 1, 'Giấy đăng ký kinh doanh Trip.com · Hồ sơ Du lịch v3', 'Khoa · 09/12'],
      ['Chương trình & kênh, quyền API', 'CT', 1, 'Involve Asia duyệt offer 05/12 · API cấp 06/12', 'Khoa · 06/12'],
      ['Quyền hoàn tiền', 'CT', 1, 'Cho phép · offer ghi nhận Cashback', 'Khoa · 05/12'],
      ['Giới hạn điều khoản', 'CT', 1, '3 giới hạn · 1 cảnh báo cho Thành viên', 'Khoa · 06/12'],
      ['Mô hình hoa hồng', 'CT', 1, 'M11 duyệt sau ngày dùng dịch vụ · Phong duyệt', 'Quân · 10/12'],
      ['Vòng đời & thời gian duyệt', 'CT', 1, 'Theo Du lịch v3 · tiền tệ USD', 'Khoa · 07/12'],
      ['Năng lực dữ liệu', 'CT', 1, '6/11 năng lực', 'Khoa · 07/12'],
      ['Tracking', 'CT', 1, 'Sub_id aff_sub1 · postback token', 'Sơn · 07/12'],
      ['Kiểm thử attribution', 'NB · CT', v === 'a' ? 0 : 1, v === 'a' ? '8/9 trình duyệt · TikTok chưa thấy Sub_id' : '9/9 trình duyệt · chạy lại 16/12 09:30', v === 'a' ? 'Hệ thống · 15/12' : 'Khoa · 16/12'],
      ['Nội dung hiển thị & nhãn', 'NB', 1, 'Điều kiện hoàn tiền · được phép dùng logo', 'Khoa · 08/12'],
      ['Duyệt mở', 'Mọi loại', v === 'a' ? 2 : 3, v === 'a' ? 'Mở sau khi đạt mục 1–10' : 'Khoa gửi 16/12 09:42', ''],
    ];
    return it.map((x, i) => {
      const st = x[2] === 1 ? `<span class="flg ok">${I('check')}Đạt</span>` : x[2] === 0 ? `<span class="flg d">${I('x')}Chưa đạt</span>` : x[2] === 3 ? `<span class="flg w">${I('clock')}Chờ duyệt</span>` : `<span class="mute">Chưa tới</span>`;
      return `<tr${x[2] === 0 ? ' class="sel"' : x[2] === 3 ? ' class="k-now"' : ''}><td class="w0 num">${i + 1}</td><td><span class="nm">${x[0]}</span><span class="s2">Áp cho ${x[1]}</span></td><td class="nw">${st}</td><td>${x[2] === 1 || x[2] === 0 ? `<a class="lk" href="#">${x[3]}</a>` : `<span class="nm" style="font-weight:400">${x[3]}</span>`}${x[4] ? `<span class="s2">${x[4]}</span>` : ''}</td></tr>`;
    }).join('');
  };
  const k06body = (v) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trip.com ${S.test}</h1><p class="sub"><span>${I('plane')}Du lịch</span><span>${I('link')}Trip.com · Involve Asia</span><span>${I('cal')}Thử nghiệm từ 08/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('retry')}Chạy lại kiểm thử</a></div></div>
  ${flow(v === 'a'
    ? [['done', 'Nháp', 'Khoa · 01/12'], ['done', 'Đang rà soát', 'Khoa · 05/12'], ['now', 'Thử nghiệm nội bộ', 'Từ 08/12 · bạn chạy checklist'], ['', 'Đang mở', 'Người có Quyền duyệt mở']]
    : [['done', 'Nháp', 'Khoa · 01/12'], ['done', 'Đang rà soát', 'Khoa · 05/12'], ['done', 'Thử nghiệm nội bộ', 'Khoa gửi duyệt · 16/12 09:42'], ['now', 'Đang mở · Bạn', 'Quyền duyệt mở']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Checklist mở</h2><span class="mute">${v === 'a' ? '9/11 đạt' : '10/11 đạt · mục 11 chờ bạn'}</span></div>
      <table class="tb"><thead><tr><th class="w0">#</th><th>Mục</th><th>Trạng thái</th><th>Bằng chứng</th></tr></thead><tbody>${k06items(v)}</tbody></table>
      <div class="pn-f">${I('history', 's16')}<span>Mỗi lần chuyển trạng thái ghi Nhật ký kèm bằng chứng</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm thử attribution</h2><span class="sp"></span><span class="cst ${v === 'a' ? 'bad' : 'ok'}">${v === 'a' ? I('x') + '8/9' : I('check') + '9/9'}</span></div><div class="pn-b k-brs">${browsers(v === 'a' ? 0 : 1)}</div>
        <div class="pn-f">${I('cal', 's16')}<span>Đơn thử thật · chạy lại hằng tháng và sau mỗi lần đổi Bộ kết nối</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Thành viên thấy bản thử</h2><span class="mute">12</span></div><div class="pn-b">
        <span class="fsrch" style="width:100%;margin-bottom:6px">${I('search')}Thêm theo SĐT hoặc mã Thành viên</span>
        <div class="k-row"><span class="av sm">V</span><div class="k-tx"><b>Trần Thảo Vy</b><small>09•• ••• 321</small></div><a class="btn sm txt" href="#" aria-label="Bỏ">${I('close')}</a></div>
        <div class="k-row"><span class="av sm b">L</span><div class="k-tx"><b>Nguyễn Thị Lan</b><small>09•• ••• 118</small></div><a class="btn sm txt" href="#" aria-label="Bỏ">${I('close')}</a></div>
        <div class="k-row"><span class="av sm y">Q</span><div class="k-tx"><b>Trần Minh Quang</b><small>03•• ••• 457</small></div><a class="btn sm txt" href="#" aria-label="Bỏ">${I('close')}</a></div>
      </div><div class="pn-f"><a class="lk" href="#">Xem cả 12</a><span>· Tài khoản quản trị luôn thấy</span></div></section>
    </div>
  </div>
</div>
${v === 'a'
    ? `<div class="abar"><span class="note">${I('lock')}Mục 9 chưa đạt · Nhà bán chưa sang Đang mở được</span><a class="btn sec" href="#">Lưu</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt mở</a></div>`
    : `<div class="abar"><span class="note">${I('info')}Khoa chạy checklist, bạn duyệt · khác tài khoản</span><a class="btn danger" href="#">${I('back')}Trả lại…</a><a class="btn" href="#K06-duyet">${I('check')}Duyệt Đang mở</a></div>`}`;
  const k06dlg = `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Duyệt Đang mở" style="top:150px">
  ${dlgHead('check', 'Mở Trip.com cho mọi Thành viên?')}
  <dl class="kv"><dt>Nhà bán</dt><dd>Trip.com · Du lịch</dd><dt>Chương trình</dt><dd>Trip.com · Involve Asia</dd><dt>Gửi duyệt</dt><dd>Khoa Lê · 16/12 09:42</dd></dl>
  <ul class="chk2">
    <li class="n">${I('eye')}<span>Hiện ở Cửa hàng hoàn tiền, tìm kiếm, Deal theo 6 năng lực</span></li>
    <li class="n">${I('users')}<span>12 Thành viên thử nghiệm giữ nguyên đơn đã có</span></li>
    <li class="n">${I('history')}<span>Nhật ký ghi bằng chứng 11 mục</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#K06">Hủy</a><a class="btn" href="#K01">${I('check')}Duyệt Đang mở</a></div>
</div>`;
  out.push({
    id: 'K06', html: screen('K06', 'Checklist mở', 'FR-88, FR-9, S-C6', 'Khoa chạy checklist 11 mục cho Nhà bán Trip.com và Chương trình của nó; mỗi mục kèm bằng chứng. Người có Quyền duyệt mở (Phong) duyệt sang Đang mở, khác tài khoản người chạy checklist.',
      frame({ cap: ['MT·a', 'Khoa · kiểm thử trong TikTok chưa đạt nên chưa gửi duyệt được'], url: 'danh-muc/nha-ban/trip-com/checklist', role: 'AV', active: 'K06', crumbs: ['Danh mục', 'Du lịch', 'Trip.com', 'Checklist mở'], body: k06body('a') })
      + frame({ cap: ['MT·b', 'Phong duyệt Đang mở sau khi đạt 10/11'], id: 'K06-duyet', url: 'danh-muc/nha-ban/trip-com/checklist', role: 'OW', active: 'K06', crumbs: ['Lĩnh vực & Nhà bán', 'Checklist mở', 'Trip.com'], body: k06body('b') + k06dlg }),
      scope('K06', BASE + `
& .tb tr.sel td{background:var(--db)}
& .tb tr.k-now td{background:var(--pb)}
& .k-brs{display:grid;grid-template-columns:1fr;gap:0;padding-top:4px;padding-bottom:4px}
& .k-br{display:flex;align-items:center;gap:10px;padding:7px 0}
& .k-br+.k-br{border-top:1px solid var(--hair)}
& .k-br>svg{width:18px;height:18px;color:var(--ink2);flex:none}
& .k-br>span:not(.k-y){flex:1;min-width:0}
& .k-br small{display:block;font-size:13px;color:var(--df)}
& .k-br.bad{color:var(--df)}
& .fsrch{display:flex}
`))
  });

  // =====================================================================
  // K07 · Xác nhận Tạm dừng Chương trình + hệ quả
  // =====================================================================
  const imp = [
    ['Bút toán chờ duyệt', '1.284', '1.096 Thành viên · 31.560.000đ', 'Giữ, tiếp tục đồng bộ'],
    ['Lượt chuyển đổi mới', '0', 'Trung bình 640 mỗi ngày', 'Không sinh'],
    ['Bài đăng đã đăng', '37', 'Facebook 21 · TikTok 16', 'Đề xuất gỡ cho Admin vận hành'],
    ['Cảnh báo giá', '212', '', 'Tạm dừng · Thành viên nhận thông báo'],
    ['Deal · Sản phẩm nổi bật', '18 · 2', '', 'Ẩn'],
    ['Cửa hàng hoàn tiền', '1', '', 'Ẩn'],
    ['Hoa hồng sale đang chờ', '9', '3 Sale · 3.180.000đ', 'Giữ, xử lý tiếp'],
  ].map(r => `<tr><td>${r[0]}</td><td class="r num"><b>${r[1]}</b>${r[2] ? `<span class="s2">${r[2]}</span>` : ''}</td><td>${r[3]}</td></tr>`).join('')
    + `<tr class="k-mut"><td>Chiến dịch · Mã sale · Số dư trả trước</td><td class="r">—</td><td>Không áp · không thuộc Mạng trực tiếp</td></tr>`;
  const k07dlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Tạm dừng Chương trình" style="top:64px">
  ${dlgHead('pause', 'Tạm dừng TikTok Shop Affiliate?')}
  <p class="mute" style="margin:-4px 0 14px">Nhà bán TikTok Shop · Bộ kết nối không đạt kiểm thử hợp đồng 36/41</p>
  <table class="tb k-imp"><thead><tr><th>Đối tượng</th><th class="r">Số lượng</th><th>Hệ quả</th></tr></thead><tbody>${imp}</tbody></table>
  <div class="cn w" style="margin:14px 0">${I('alert')}<div class="t"><b>TikTok Shop không còn Chương trình Đang mở.</b> Nhà bán ẩn khỏi mọi bề mặt.</div></div>
  <div class="cfld"><label>Lý do (bắt buộc)</label><span class="cin k-ta focus"><span class="tx">Bộ kết nối không đạt kiểm thử hợp đồng sau khi TikTok đổi API 15/12.</span></span></div>
  <ul class="chk2">
    <li class="n">${I('bell')}<span>1.096 Thành viên nhận thông báo kèm hệ quả với tiền của mình</span></li>
    <li class="n">${I('lock')}<span>Mở lại cần người có Quyền duyệt mở</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#K01">Hủy</a><a class="btn danger" href="#K07-xong">${I('pause')}Tạm dừng</a></div>
</div>`;
  const k07b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>TikTok Shop Affiliate ${S.pause}</h1><p class="sub"><span>${I('store')}Nhà bán TikTok Shop · đang ẩn</span><span>${I('link')}TikTok Shop API</span><span>${I('user')}Khoa Lê tạm dừng · 10:42</span></p></div>
    <div class="acts"><a class="btn sec" href="#K09">${I('link')}Bộ kết nối</a><a class="btn" href="#">${I('send')}Gửi duyệt mở lại</a></div></div>
  <div class="cn ok">${I('check')}<div class="t"><b>Đã tạm dừng lúc 10:42.</b> 1.096 Thành viên đã nhận thông báo · 37 Bài đăng vào nhiệm vụ gỡ.</div></div>
  <nav class="utabs"><a href="#">Điều khoản</a><a href="#">Hoa hồng & tracking</a><a href="#">Năng lực</a><a class="on" href="#">Lịch sử</a></nav>
  <section class="pn"><div class="pn-h"><h2>Lịch sử trạng thái</h2><span class="mute">Ghi Nhật ký kiểm toán</span></div>
    <table class="tb"><thead><tr><th>Thời điểm</th><th>Chuyển</th><th>Người</th><th>Lý do · đối tượng bị ảnh hưởng</th></tr></thead><tbody>
      <tr class="sel"><td class="nw">16/12/2026 10:42</td><td class="nw">${S.open} → ${S.pause}</td><td>Khoa Lê</td><td><span class="nm" style="font-weight:400">Bộ kết nối không đạt kiểm thử hợp đồng sau khi TikTok đổi API 15/12</span>
        <div class="k-tgs" style="margin-top:8px">${tg('Bút toán chờ <b>1.284</b>')}${tg('Lượt chuyển đổi mới <b>0</b>')}${tg('Bài đăng <b>37</b>')}${tg('Cảnh báo giá <b>212</b>')}${tg('Deal <b>18</b>')}${tg('SP nổi bật <b>2</b>')}${tg('Cửa hàng <b>1</b>')}${tg('Hoa hồng sale chờ <b>9</b>')}</div>
        <span class="s2">Bằng chứng: kết quả kiểm thử 16/12 08:00</span></td></tr>
      <tr><td class="nw">02/09/2026 15:10</td><td class="nw">${S.test} → ${S.open}</td><td><span class="nm" style="font-weight:400">Phong Trần</span><span class="s2">Gửi: Khoa Lê</span></td><td>Checklist 11/11 · căn cứ TAP cho Sale lấy link</td></tr>
      <tr><td class="nw">20/08/2026 09:00</td><td class="nw">${S.rev} → ${S.test}</td><td>Khoa Lê</td><td>Checklist 9/11 · 8 Thành viên thử</td></tr>
      <tr><td class="nw">10/08/2026 11:20</td><td class="nw">${S.draft} → ${S.rev}</td><td>Khoa Lê</td><td class="mute">—</td></tr>
    </tbody></table>
  </section>
  <section class="pn"><div class="pn-h"><h2>Việc kéo theo</h2></div>
    <a class="qrow" href="#N06"><span class="ic">${I('trash')}</span><span class="t"><b>Gỡ 37 Bài đăng</b><small>Nhiệm vụ của Admin vận hành · hạn 17/12</small></span><span class="cnt">37</span>${I('chev', 'chev')}</a>
    <a class="qrow" href="#K09"><span class="ic">${I('link')}</span><span class="t"><b>Sửa Bộ kết nối TikTok Shop API</b><small>Sơn Ngô · 5 ca kiểm thử không đạt</small></span><span class="cnt">5</span>${I('chev', 'chev')}</a>
  </section>
</div>`;
  out.push({
    id: 'K07', html: screen('K07', 'Xác nhận đổi trạng thái', 'FR-92, FR-88, S-C7', 'Khoa tạm dừng Chương trình TikTok Shop Affiliate từ menu ở K01. Hộp xác nhận đếm sẵn số đối tượng bị ảnh hưởng từng dòng; cùng các số này ghi vào Nhật ký.',
      frame({ cap: ['MT·a', 'Hộp xác nhận Tạm dừng · số đối tượng từng dòng'], url: 'danh-muc', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'Lĩnh vực & Nhà bán'], body: k01body('tt') + k07dlg })
      + frame({ cap: ['MT·b', 'Sau khi tạm dừng · Lịch sử trạng thái kèm số đối tượng'], id: 'K07-xong', url: 'danh-muc/chuong-trinh/tiktok-shop-affiliate/lich-su', role: 'AV', active: 'K01', crumbs: ['Danh mục', 'TikTok Shop', 'TikTok Shop Affiliate'], body: k07b }),
      scope('K07', BASE + K01CSS + `
& .k-imp td{vertical-align:top}
& .k-imp td:first-child{white-space:nowrap}
& .dlg .cfld{margin-bottom:14px}
& .cbd .tb tr.sel td{background:var(--base)}
& .k-tg b{font-weight:600}
`))
  });

  // =====================================================================
  // K08 · Bảng so sánh ứng viên T1–T6
  // =====================================================================
  const m = (t, c = 'ok', s = '') => `<span class="k-sc ${c}">${c === 'ok' ? I('check') : c === 'w' ? I('alert') : c === 'd' ? I('x') : I('minus')}<span>${t}${s ? `<small>${s}</small>` : ''}</span></span>`;
  const cand = [
    ['Trip.com', 'Du lịch', S.test, [m('Trung bình', 'ok', 'Cho phép kèm kiểm tra'), m('Cho phép', 'ok', 'Offer Cashback'), m('Có', 'ok', 'Involve Asia'), m('6/11'), m('30–60 ngày', 'w', 'Ngưỡng 50 USD · USD'), m('3 đối thủ', 'ok', 'Hoàn tới 5%')], `<a class="btn sm sec" href="#K06">Checklist</a>`],
    ['Agoda', 'Du lịch', S.draft, [m('Trung bình'), m('Đang hỏi', 'w', 'Gửi 02/12'), m('Chưa', 'd', 'Cần Bộ kết nối riêng'), m('5/11 dự kiến', 'w'), m('45–60 ngày', 'w', 'USD'), m('2 đối thủ', 'ok', 'Hoàn 4–6%')], `<a class="btn sm sec" href="#">Mở</a>`],
    ['Klook', 'Du lịch', '', [m('Trung bình'), m('Cho phép'), m('Có', 'ok', 'Bộ kết nối chung'), m('3/11', 'w', 'Không có giá thời gian thực'), m('30 ngày', 'ok', 'VND'), m('1 đối thủ')], `<a class="btn sm sec" href="#">Tạo Nhà bán</a>`],
    ['Tiki', 'Mua sắm', S.draft, [m('Thấp'), m('Chưa có Chương trình', 'd'), m('Chưa', 'd'), m('Chưa rõ', 'n'), m('Chưa rõ', 'n'), m('Nhiều đối thủ', 'w')], `<a class="btn sm sec" href="#">Mở</a>`],
  ];
  const candRows = cand.map(c => `<tr><td><span class="nm">${c[0]}</span><span class="s2">${c[1]}</span>${c[2] ? `<div style="margin-top:4px">${c[2]}</div>` : ''}</td>${c[3].map(x => `<td>${x}</td>`).join('')}<td class="w0">${c[4]}</td></tr>`).join('')
    + `<tr class="k-mut"><td><span class="nm">Thẻ tín dụng</span><span class="s2">Tài chính</span><div style="margin-top:4px">${S.rev}</div></td><td>${m('Chặn', 'd', 'Tới khi rà soát')}</td><td colspan="5"><span class="k-stop">${I('lock')}Không qua T1 · không chấm tiếp</span></td><td class="w0"></td></tr>`;
  const k08 = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>So sánh ứng viên</h1><p class="sub"><span>${I('users')}5 ứng viên</span><span>${I('info')}Bạn chọn thứ tự mở · hệ thống không xếp sẵn</span></p></div>
    <div class="acts"><a class="btn" href="#">${I('plus')}Thêm ứng viên</a></div></div>
  <div class="fbar"><span class="fsel"><small>Lĩnh vực</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Trạng thái</small>Chưa Đang mở${I('chev-d')}</span><span class="sp"></span><span class="cnt">Cập nhật 15/12 · Khoa Lê</span></div>
  <section class="pn">
    <table class="tb k-cmp"><thead><tr><th>Ứng viên</th><th>T1 Rủi ro pháp lý</th><th>T2 Quyền hoàn tiền</th><th>T3 Bộ kết nối</th><th>T4 Năng lực dữ liệu</th><th>T5 Duyệt · thanh toán</th><th>T6 Đối thủ · mức hoàn</th><th class="w0"></th></tr></thead>
      <tbody>${candRows}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>T5 gồm thời gian duyệt, tạm giữ, ngưỡng thanh toán, tiền tệ · T6 gồm đối thủ đã có và mức hoàn hiển thị</span></div>
  </section>
</div>`;
  out.push({
    id: 'K08', html: screen('K08', 'So sánh ứng viên', 'FR-88, S-C6', 'Phong (Owner) xem các Lĩnh vực, Nhà bán ứng viên theo cùng 6 tiêu chí để chọn thứ tự mở. Ứng viên không qua T1 không được chấm tiếp.',
      frame({ cap: ['MT·a', '5 ứng viên · Thẻ tín dụng dừng ở T1'], url: 'danh-muc/ung-vien', role: 'OW', active: 'K01', crumbs: ['Lĩnh vực & Nhà bán', 'So sánh ứng viên'], body: k08 }),
      scope('K08', BASE + `
& .k-cmp td{vertical-align:top}
& .k-sc{display:flex;gap:6px;align-items:flex-start}
& .k-sc>svg{width:16px;height:16px;flex:none;margin-top:2px}
& .k-sc small{display:block;font-size:13px;color:var(--ink2)}
& .k-sc.ok>svg{color:var(--of)} & .k-sc.w>svg{color:var(--pf)} & .k-sc.d>svg{color:var(--df)} & .k-sc.n>svg{color:var(--ink2)}
& .k-sc.d{color:var(--df)}
& .k-stop{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:8px;background:var(--field);color:var(--ink2);font-size:13px}
& .k-stop svg{width:16px;height:16px}
`))
  });

  // =====================================================================
  // K09 · Bộ kết nối
  // =====================================================================
  const OPS = ['Nhận diện Link gốc, thông tin SP', 'Sinh Link hoàn tiền có Sub_id', 'Tìm kiếm & giá theo tham số', 'Deal, Voucher, xu hướng, media', 'Tỉ lệ Hoa hồng', 'Lấy Đơn ghi nhận', 'Sức khỏe & hạn mức'];
  const dots = (s) => `<span class="k-ops" title="${s.split('').map((c, i) => OPS[i] + ': ' + (c === '1' ? 'có' : 'không')).join(' · ')}">${s.split('').map(c => `<i class="${c === '1' ? 'on' : ''}"></i>`).join('')}<small>${s.split('').filter(c => c === '1').length}/7</small></span>`;
  const cons = [
    ['', 'Shopee Open API', 'v3.2', 'Riêng', '1111111', `<span class="flg ok">${I('check')}Đạt 44/44</span>`, 'Không dùng · kéo theo lịch', '1 Đang mở', `<span class="cst ok">${I('check')}Tốt</span>`],
    ['', 'Lazada Open API', 'v2.0', 'Riêng', '1111111', `<span class="flg ok">${I('check')}Đạt 40/40</span>`, 'Không dùng · kéo theo lịch', '1 Đang mở', `<span class="cst wait">${I('alert')}Mất giá</span>`],
    ['sel', 'TikTok Shop API', 'v2.4', 'Riêng', '1111111', `<span class="flg d">${I('x')}Không đạt 36/41</span>`, 'Chữ ký HMAC', '1 Tạm dừng', `<span class="cst bad">${I('x')}Lỗi</span>`],
    ['', 'Involve Asia', 'v1.6', 'Mạng affiliate', '1101111', `<span class="flg ok">${I('check')}Đạt 38/38</span>`, 'Token + IP', '2 · Trip.com, Lazada', `<span class="cst ok">${I('check')}Tốt</span>`],
    ['', 'AccessTrade', 'v1.3', 'Mạng affiliate', '1100111', `<span class="flg ok">${I('check')}Đạt 35/35</span>`, 'Token', '1 Đã đóng', `<span class="cst ok">${I('check')}Tốt</span>`],
    ['', 'Klook · cấu hình chung', 'link mẫu + file CSV', 'Chung', '0100010', `<span class="flg ok">${I('check')}Đạt 12/12</span>`, 'Không dùng · nhập file', 'Chưa gắn', `<span class="cst">${I('minus')}Chưa chạy</span>`],
    ['', 'Postback S2S', 'nền', 'Mạng trực tiếp', '0100011', `<span class="flg ok">${I('check')}Đạt 20/20</span>`, 'Token bắt buộc + HMAC', '2 · Đặt Phòng Xanh, Học Anh Ngữ', `<span class="cst ok">${I('check')}Tốt</span>`],
    ['', 'Plugin Haravan', '1.4.2', 'Mạng trực tiếp', '0100011', `<span class="flg ok">${I('check')}Đạt 22/22</span>`, 'Token + HMAC', '1 · Trà Mộc An', `<span class="cst ok">${I('check')}Tốt</span>`],
    ['', 'Mã nhúng JavaScript', 'web nhỏ', 'Mạng trực tiếp', '0100010', `<span class="flg ok">${I('check')}Đạt 14/14</span>`, 'Mã công khai · không coi là xác thực', 'Chưa gắn', `<span class="cst">${I('minus')}Chưa chạy</span>`],
    ['', 'Cổng Nhà bán · tải file', 'dự phòng', 'Mạng trực tiếp', '0000010', `<span class="flg ok">${I('check')}Đạt 9/9</span>`, 'Đăng nhập Cổng Nhà bán', '3 · dự phòng', `<span class="cst ok">${I('check')}Tốt</span>`],
  ].map(c => `<tr class="${c[0]}"><td><span class="nm">${c[1]}</span><span class="s2">${c[2]}</span></td><td class="nw">${c[3]}</td><td>${dots(c[4])}</td><td class="nw">${c[5]}</td><td>${c[6]}</td><td>${c[7]}</td><td class="w0">${c[8]}</td></tr>`).join('');
  const k09a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Bộ kết nối</h1><p class="sub"><span>${I('link')}10 Bộ kết nối</span><span>${I('alert')}1 không đạt kiểm thử hợp đồng</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('play')}Chạy lại tất cả kiểm thử</a><a class="btn" href="#">${I('plus')}Bộ kết nối chung</a></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">10</span></a><a href="#">Mạng affiliate <span class="n">2</span></a><a href="#">Riêng <span class="n">3</span></a><a href="#">Chung <span class="n">1</span></a><a href="#">Mạng trực tiếp <span class="n">4</span></a></nav>
  <section class="pn">
    <table class="tb"><thead><tr><th>Bộ kết nối</th><th>Loại</th><th>Thao tác hỗ trợ</th><th>Kiểm thử hợp đồng</th><th>Xác thực postback</th><th>Chương trình</th><th class="w0">Sức khỏe</th></tr></thead><tbody>${cons}</tbody></table>
    <div class="pn-f"><span class="k-leg">${OPS.map((o, i) => `<span><b>${i + 1}</b>${o}</span>`).join('')}</span></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('info', 's16')}Bộ kết nối riêng, Mạng affiliate là thay đổi code; Bộ kết nối chung chỉ cần cấu hình.</p>
</div>`;
  const opRows = [
    ['Nhận diện Link gốc, thông tin SP', 'API product/detail', '6/6', 1],
    ['Sinh Link hoàn tiền có Sub_id, link mở app', 'API link/generate', '4/6', 0],
    ['Tìm kiếm & giá theo tham số', 'API product/search', '5/5', 1],
    ['Deal, Voucher, xu hướng, media', 'API promotion, video', '7/7', 1],
    ['Tỉ lệ Hoa hồng', 'API commission', '4/4', 1],
    ['Lấy Đơn ghi nhận', 'Postback + kéo theo lịch 30 phút', '7/10', 0],
    ['Sức khỏe & hạn mức', 'API health', '3/3', 1],
  ].map(o => `<tr${o[3] ? '' : ' class="sel"'}><td><span class="nm" style="font-weight:400">${o[0]}</span><span class="s2">${o[1]}</span></td><td class="c">${Y}</td><td class="nw r"><span class="${o[3] ? 'k-pass' : 'k-fail'}">${o[3] ? I('check', 's16') : I('x', 's16')}${o[2]}</span></td></tr>`).join('');
  const k09b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>TikTok Shop API <span class="cst bad">${I('x')}Không đạt kiểm thử</span></h1><p class="sub"><span>${I('layers')}Riêng · v2.4</span><span>${I('clock')}Kiểm thử 16/12 08:00</span><span>${I('user')}Sơn Ngô phụ trách</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('history')}Lịch sử</a><a class="btn" href="#">${I('play')}Chạy lại kiểm thử</a></div></div>
  <div class="cn d">${I('alert')}<div class="t"><b>TikTok đổi API 15/12 · 5 ca không đạt.</b> Chương trình TikTok Shop Affiliate đã Tạm dừng (Khoa · 10:42).</div><a class="btn sm sec" href="#K07-xong">Xem</a></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Thao tác hỗ trợ</h2><span class="mute">7/7 khai báo</span></div>
        <table class="tb"><thead><tr><th>Thao tác</th><th class="c">Hỗ trợ</th><th class="r">Kiểm thử</th></tr></thead><tbody>${opRows}</tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Ca không đạt</h2><span class="mute">5 / 41</span></div>
        <table class="tb"><thead><tr><th>Ca kiểm thử</th><th>Mong đợi</th><th>Nhận được</th></tr></thead><tbody>
          <tr><td class="mono">link.generate · app</td><td>Link có <span class="mono">sub_id</span></td><td class="k-bad">Lỗi 400 · tham số đổi tên</td></tr>
          <tr><td class="mono">link.generate · web</td><td>Link có <span class="mono">sub_id</span></td><td class="k-bad">Lỗi 400 · tham số đổi tên</td></tr>
          <tr><td class="mono">order.list · trạng thái</td><td>Trường <span class="mono">order_status</span></td><td class="k-bad">Trường mới <span class="mono">status_v2</span></td></tr>
          <tr><td class="mono">order.list · hoa hồng</td><td>Số tiền &gt; 0</td><td class="k-bad">Rỗng</td></tr>
          <tr><td class="mono">postback · chữ ký</td><td>Chữ ký hợp lệ</td><td class="k-bad">Sai định dạng tiêu đề</td></tr>
        </tbody></table></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Xác thực postback</h2></div><div class="pn-b">
        <div class="seg2" style="margin-bottom:14px"><span class="on">Chữ ký</span><span>Token bí mật</span><span>Danh sách IP</span></div>
        <dl class="kv"><dt>Thuật toán</dt><dd>HMAC-SHA256</dd><dt>Khóa</dt><dd><span class="masked">••••••••a9f2</span> · đổi 02/09</dd><dt>URL nhận</dt><dd class="mono" style="word-break:break-all">/postback/tiktok-shop</dd>
          <hr><dt>Từ chối 24 giờ</dt><dd><b>128</b> · không xác thực, đã ghi log</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Chương trình gắn</h2></div><div class="pn-b">
        <div class="k-row"><div class="k-tx"><b>TikTok Shop Affiliate</b><small>Nhà bán TikTok Shop</small></div>${S.pause}</div>
      </div><div class="pn-f"><a class="btn sm lock" aria-disabled="true">${I('lock')}Gắn Chương trình</a><span>Chưa đạt kiểm thử · không gắn vào Chương trình đang bật</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Lịch sử kiểm thử</h2></div>
        <table class="tb"><tbody>
          <tr><td class="nw">16/12 08:00</td><td>Hằng ngày</td><td class="r"><span class="k-fail">${I('x', 's16')}36/41</span></td></tr>
          <tr><td class="nw">15/12 08:00</td><td>Hằng ngày</td><td class="r"><span class="k-pass">${I('check', 's16')}41/41</span></td></tr>
          <tr><td class="nw">02/09 14:30</td><td>Đổi khóa chữ ký</td><td class="r"><span class="k-pass">${I('check', 's16')}41/41</span></td></tr>
        </tbody></table></section>
    </div>
  </div>
</div>`;
  out.push({
    id: 'K09', html: screen('K09', 'Bộ kết nối', 'FR-86, FR-103, FR-107, S-C8', 'Sơn (Super Admin) quản lý Bộ kết nối: loại, thao tác hỗ trợ, kiểm thử hợp đồng, xác thực postback. Bộ kết nối chưa đạt kiểm thử không gắn được vào Chương trình đang bật.',
      frame({ cap: ['MT·a', 'Danh sách 10 Bộ kết nối theo 4 loại'], url: 'he-thong/bo-ket-noi', role: 'SA', active: 'K09', crumbs: ['Hệ thống', 'Tích hợp', 'Bộ kết nối'], body: k09a })
      + frame({ cap: ['MT·b', 'TikTok Shop API không đạt kiểm thử sau khi kênh đổi API'], id: 'K09-tiktok', url: 'he-thong/bo-ket-noi/tiktok-shop', role: 'SA', active: 'K09', crumbs: ['Hệ thống', 'Bộ kết nối', 'TikTok Shop API'], body: k09b }),
      scope('K09', BASE + `
& .k-ops{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}
& .k-ops i{width:10px;height:14px;border-radius:3px;background:var(--field);box-shadow:inset 0 0 0 1px var(--hair)}
& .k-ops i.on{background:var(--primary);box-shadow:none}
& .k-ops small{margin-left:6px;font-size:13px;color:var(--ink2)}
& .k-leg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--ink2)}
& .k-leg span{display:inline-flex;gap:5px}
& .k-leg b{color:var(--primary);font-weight:600}
& .tb tr.sel td{background:var(--db)}
& .k-pass,& .k-fail{display:inline-flex;align-items:center;gap:4px;font-weight:600;font-variant-numeric:tabular-nums}
& .k-pass{color:var(--of)} & .k-fail{color:var(--df)}
& .k-bad{color:var(--df)}
`))
  });

  return out;
};
