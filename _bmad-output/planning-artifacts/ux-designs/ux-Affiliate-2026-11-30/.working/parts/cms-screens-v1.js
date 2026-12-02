// Màn CMS nhóm N08, N09 · V01–V05 (Kênh MXH, phân công ngành, Deal, Sản phẩm nổi bật, Voucher, Banner & chủ đề theo dịp, Trang tĩnh & FAQ).
// Nguồn: extract-cms.md S-A2, S-A8, S-B1, S-B3, S-B4, S-B5; PRD FR-11..15, FR-46/47, FR-62, FR-63, FR-76/77, FR-93, FR-114; memlog (chủ đề theo dịp, banner Đăng nhập).
// Hôm nay trong mock: 16/12/2026, khoảng 15:20. Kênh MXH khớp N01/N02/N06: Fan Page Gia dụng, Fan Page Thời trang, @mualavui, @mualavui.giadung.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  const scope = (id, css) => css.replace(/&/g, '#' + id);

  // ---------- Ảnh (đã kiểm 200, xem CONVENTIONS.md mục 7) ----------
  const U = (id, w, h, x = '') => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=70${x}`;
  const PX = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const IMG = {
    vx: (w, h = w) => U('photo-1558317374-067fb5f30001', w, h),
    air: (w, h = w) => U('photo-1765153155226-f617921051b3', w, h, '&crop=right'),
    fry: (w, h = w) => PX(35285814, w, h),
    tea: (w, h = w) => PX(31651860, w, h),
    ear: (w, h = w) => U('photo-1505740420928-5e560c06d30e', w, h),
    pb: (w, h = w) => U('photo-1760708825913-65a50b3dc39b', w, h),
    kb: (w, h = w) => U('photo-1595044426077-d36d9236d54a', w, h),
    dl: (w, h = w) => U('photo-1586595276832-b6840c79bdfc', w, h),
    lap: (w, h = w) => U('photo-1501504905252-473c47e087f8', w, h),
    bag: (w, h = w) => U('photo-1760565030346-4b947220fe3a', w, h),
  };
  const ph = (url, lab, w = 40, h = w, r = 8) => `<div class="ph${w < 64 ? ' sm' : ''}" style="width:${w}px;height:${h}px;border-radius:${r}px">${I('img')}${url ? `<i class="im" role="img" aria-label="${lab}" style="background-image:url('${url}')"></i>` : ''}</div>`;

  // ---------- Trợ giúp ----------
  const cst = (k, ic, t) => `<span class="cst${k ? ' ' + k : ''}">${I(ic)}${t}</span>`;
  const flg = (k, ic, t) => `<span class="flg${k ? ' ' + k : ''}">${I(ic)}${t}</span>`;
  const tgl = (on, lab) => `<span class="tgl sm${on ? '' : ' off'}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${lab}"></span>`;
  const cbx = on => `<span class="cbx${on ? ' on' : ''}">${on ? I('tick') : ''}</span>`;
  const dir = n => `<span class="chip mk-direct">${n}</span>`;
  const tg = t => `<span class="v-tg">${t}</span>`;
  const SPON = flg('w', 'mega', 'Được tài trợ');
  const sel = (label, val, cls = '', hint = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${val === null ? '<span class="ph2">Chọn</span>' : `<span class="tx">${val}</span>`}${I('chev-d')}</span>${hint}</div>`;
  const inp = (label, val, cls = '', hint = '', icon = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${icon ? I(icon) : ''}${val}</span>${hint}</div>`;
  const flow = steps => `<div class="flow">${steps.map((s, i) => `<div class="s${s[0] ? ' ' + s[0] : ''}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const KN = { fb: ['globe', 'Facebook'], ig: ['camera', 'Instagram'], tt: ['play', 'TikTok'] };

  // ---------- CSS dùng chung (mỗi màn tự gắn tiền tố #MÃ) ----------
  const BASE = `
& .v-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px}
& .v-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px}
& .v-g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 16px}
& .cin.ta{height:auto;min-height:72px;align-items:flex-start;padding:8px 10px}
& .cin.ta .tx{white-space:normal;line-height:1.45}
& .cin .u{color:var(--ink2);font-weight:600}
& .cin.warn{box-shadow:inset 0 0 0 1.5px var(--pf)}
& .cfld .h.warn{color:var(--pf)}
& .cfld .seg2{align-self:flex-start}
& .spc{display:flex;gap:12px;align-items:center;min-width:0}
& .spc .ph{flex:none}
& .tb .s2 .chip{height:20px;padding:0 6px;font-size:12px;vertical-align:1px}
& .tb td{padding-top:10px;padding-bottom:10px}
& .v-ord{display:inline-flex;align-items:center;gap:6px;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
& .v-ord svg{width:16px;height:16px}
& .v-ord .v-pin{color:var(--primary)}
& .v-ki{width:32px;height:32px;border-radius:8px;background:var(--field);display:grid;place-items:center;flex:none}
& .v-ki svg{width:18px;height:18px}
& .v-mt{height:6px;border-radius:3px;background:var(--field);overflow:hidden;width:112px;margin-top:6px}
& .v-mt i{display:block;height:100%;background:var(--primary);border-radius:3px}
& .v-mt.full i{background:var(--df)}
& .v-tg{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:6px;background:var(--field);font-size:13px;white-space:nowrap}
& .v-tg small{color:var(--ink2);font-size:13px}
& .v-tg.d{background:var(--db);color:var(--df)}
& .v-tgs{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}
& .v-lst>div{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--hair)}
& .v-lst>div:first-child{border-top:0;padding-top:0}
& .v-lst .v-t{flex:1;min-width:0}
& .v-lst .v-t b{font-weight:600}
& .v-lst .v-t small{display:block;font-size:13px;color:var(--ink2)}
& .v-lst>div>svg{color:var(--ink2);margin-top:2px;flex:none}
& .v-rw{display:flex;align-items:center;gap:10px}
& .v-rw .sp{flex:1}
& .shd{font-size:13px;font-weight:600;color:var(--ink2);margin:16px 0 10px;padding-top:14px;border-top:1px solid var(--hair)}
& .shd:first-child{margin-top:0;padding-top:0;border-top:0}
& .flg.ok{color:var(--of)}
& .tb .s2.w{color:var(--pf)}
& .tb .s2.d{color:var(--df)}
& .dlg .btns2{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:20px}
& .dlg .btns2 .mute{margin-right:auto;display:inline-flex;gap:6px;align-items:center}
& .dlg .kv{grid-template-columns:150px minmax(0,1fr)}
& .dlg .cn{margin-top:16px}
& .wrap{white-space:normal}
& td .tgl{display:inline-block;vertical-align:middle}
`;

  // =====================================================================
  // N08 · Kênh MXH
  // =====================================================================
  const meter = (used, max) => `<span class="nw"><b>${used >= max ? 'Hết' : 'Còn ' + (max - used)}</b><span class="mute"> · đã dùng ${used}/${max}</span></span><div class="v-mt${used >= max ? ' full' : ''}"><i style="width:${Math.round(used / max * 100)}%"></i></div>`;
  const n08rows = [
    // [kênh, tên, phụ, trạng thái, hạn token, phụ hạn, đã dùng, hạn mức, chương trình, đăng lần cuối, cảnh báo token]
    ['fb', 'Fan Page · Gia dụng', 'Facebook · id 1029…4471', cst('ok', 'check', 'Đã kết nối'), '14/02/2027', 'còn 60 ngày', 3, 5, ['Shopee', 'Lazada', 'TikTok Shop'], '12:00', ''],
    ['fb', 'Fan Page · Thời trang', 'Facebook · kết nối lại 08:40 hôm nay', cst('ok', 'check', 'Đã kết nối'), '14/02/2027', 'còn 60 ngày', 2, 5, ['Shopee', 'TikTok Shop'], '10:00', ''],
    ['fb', 'Fan Page · Mẹ & Bé', 'Facebook · kết nối 15/12', cst('wait', 'alert', 'Chưa khai báo'), '13/02/2027', 'còn 59 ngày', 0, 5, [], '', ''],
    ['ig', '@mualavui', 'Instagram Business · qua Fan Page Gia dụng', cst('wait', 'clock', 'Token sắp hết hạn'), '21/12/2026', 'còn 5 ngày', 5, 5, ['Shopee', 'Lazada'], '11:00', 'w'],
    ['tt', '@mualavui.giadung', 'TikTok · đăng tay bằng gói tải về', cst('ok', 'check', 'Đã kết nối'), '28/02/2027', 'còn 74 ngày', 2, 3, ['Shopee', 'TikTok Shop'], '15:00', ''],
  ];
  const n08tr = (role) => n08rows.map(r => `<tr${r[10] === 'w' ? ' class="sel"' : ''}>
<td><div class="spc"><span class="v-ki">${I(KN[r[0]][0])}</span><div><span class="nm">${r[1]}</span><span class="s2">${r[2]}</span></div></div></td>
<td>${r[3]}<span class="s2 nw">${r[9] ? 'Đăng lần cuối ' + r[9] : 'Chưa đăng bài nào'}</span></td>
<td><span class="nw num">${r[4]}</span><span class="s2${r[10] ? ' w' : ''}">${r[5]}</span></td>
<td>${meter(r[6], r[7])}</td>
<td>${r[8].length ? `<div class="v-tgs">${r[8].map(tg).join('')}</div>` : `<span class="flg w">${I('lock')}Chưa đăng được</span>`}</td>
<td class="w0 r">${role === 'SA'
      ? (r[10] === 'w' ? `<a class="btn sm" href="#N08">${I('retry')}Kết nối lại</a>` : `<a class="btn sm sec" href="#N08">${I('retry')}Kết nối lại</a>`)
      : `<a class="btn sm${r[8].length ? ' sec' : ''}" href="#N08-khai-bao">${I('check')}Khai báo</a>`}</td></tr>`).join('');
  const n08page = (role, dlg = '') => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kênh MXH</h1>
    <p class="sub"><span>${I('globe')}5 kênh · 3 Fan Page, 1 Instagram, 1 TikTok</span><span>${I('clock')}Hạn mức đặt lại lúc 00:00</span></p></div>
    <div class="acts">${role === 'SA' ? `<a class="btn" href="#N08-ket-noi">${I('plus')}Kết nối kênh</a>` : `<span class="mute" style="display:inline-flex;gap:6px;align-items:center">${I('lock', 's16')}Kết nối do Super Admin hoặc Owner</span>`}</div></div>
  ${role === 'SA'
      ? `<div class="cn w">${I('clock')}<div class="t"><b>Token @mualavui hết hạn 21/12 15:00.</b> Sau giờ đó bài đã lên lịch trên kênh này chuyển Đăng lỗi. Đã báo bạn 14/12 qua CMS, email, Telegram.</div><a class="btn sm" href="#N08">${I('retry')}Kết nối lại</a></div>`
      : `<div class="cn w">${I('alert')}<div class="t"><b>Fan Page Mẹ & Bé chưa khai báo Chương trình nào</b> · chưa đăng được bài lên kênh này.</div><a class="btn sm" href="#N08-khai-bao">Khai báo</a></div>`}
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Kênh MXH</th><th>Trạng thái</th><th>Hạn token</th><th>Hạn mức đăng hôm nay</th><th>Chương trình đã khai báo</th><th class="w0"></th></tr></thead>
      <tbody>${n08tr(role)}</tbody>
    </table>
    <div class="pn-f">${I('bell', 's16')}<span>Token còn 7 ngày: báo Super Admin qua kênh mỗi người tự chọn</span><span class="sp" style="flex:1"></span><a class="lk" href="#Q06">Kênh nhận cảnh báo của tôi</a></div>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử kết nối</h2><span class="sp"></span><a class="more" href="#Z07">Nhật ký kiểm toán</a></div>
      <div class="arow i">${I('retry')}<div class="t">Sơn Ngô kết nối lại Fan Page Thời trang<small>Token mới hết hạn 14/02/2027</small></div><span class="tm2">08:40</span></div>
      <div class="arow d">${I('alert')}<div class="t">Token Fan Page Thời trang hết hạn<small>1 bài Đăng lỗi: BD-1215-030 · đã thử 3/3</small></div><span class="tm2">15/12 18:00</span></div>
      <div class="arow i">${I('plus')}<div class="t">Sơn Ngô kết nối Fan Page Mẹ & Bé<small>Chờ Admin vận hành khai báo Chương trình</small></div><span class="tm2">15/12 14:20</span></div>
      <div class="arow">${I('clock')}<div class="t">Token @mualavui còn 7 ngày<small>Đã báo Sơn Ngô · CMS, email, Telegram</small></div><span class="tm2">14/12 15:00</span></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>${I('shield')}Quy tắc đăng</h2></div><div class="pn-b">
      <ul class="chk2">
        <li>${I('check')}<span>Chỉ đăng lên kênh đã khai báo với Chương trình của Sản phẩm<small>Admin vận hành đánh dấu, mỗi lần ghi Nhật ký</small></span></li>
        <li>${I('check')}<span>5 bài/ngày mỗi Fan Page và Instagram · 3 bài/ngày TikTok<small>Đủ hạn mức thì chặn đăng · đổi ở <a class="lk" href="#V07">Ngưỡng hiển thị</a></small></span></li>
        <li>${I('check')}<span>Token hết hạn: bài đã lên lịch chuyển Đăng lỗi, giữ nguyên nội dung<small>Kết nối lại xong, Admin vận hành đặt lại giờ</small></span></li>
      </ul></div></section>
  </div>
</div>${dlg}`;

  const n08connect = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Kết nối Kênh MXH">
  <div class="dlg-h"><h2>${I('plus')}Kết nối Kênh MXH</h2><a class="icbtn" href="#N08" aria-label="Đóng">${I('close')}</a></div>
  <div class="cfld"><label>Loại kênh</label><span class="seg2"><span class="on">${I('globe')}Fan Page Facebook</span><span>${I('camera')}Instagram Business</span><span>${I('play')}TikTok</span></span></div>
  <div class="cn ok" style="margin:16px 0">${I('check')}<div class="t">Đã đăng nhập Facebook bằng tài khoản quản trị trang <b>son.ngo.mlv</b> · 5 trang có quyền</div></div>
  <div class="v-lst">
    <div class="n8-had">${cbx(0)}<span class="v-t"><b>Mualavui Gia dụng</b><small>Đã kết nối · token tới 14/02/2027</small></span>${cst('ok', 'check', 'Đã có')}</div>
    <div class="n8-had">${cbx(0)}<span class="v-t"><b>Mualavui Thời trang</b><small>Đã kết nối lại 08:40 hôm nay</small></span>${cst('ok', 'check', 'Đã có')}</div>
    <div class="n8-had">${cbx(0)}<span class="v-t"><b>Mualavui Mẹ & Bé</b><small>Đã kết nối 15/12</small></span>${cst('ok', 'check', 'Đã có')}</div>
    <div>${cbx(1)}<span class="v-t"><b>Mualavui Điện máy</b><small>Cấp quyền: đăng bài, đọc số liệu bài</small></span></div>
    <div>${cbx(0)}<span class="v-t"><b>Mualavui Tuyển dụng</b><small>Không dùng cho Bài đăng</small></span></div>
  </div>
  <div class="cn">${I('info')}<div class="t">Kênh mới chưa đăng được cho tới khi Admin vận hành khai báo Chương trình.</div></div>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký kiểm toán</span><a class="btn sec" href="#N08">Hủy</a><a class="btn" href="#N08">${I('link')}Kết nối 1 trang</a></div>
</div>`;

  const n08declare = `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Khai báo Chương trình">
  <div class="dlg-h"><h2>${I('check')}Khai báo · Fan Page Mẹ & Bé</h2><a class="icbtn" href="#N08" aria-label="Đóng">${I('close')}</a></div>
  <p class="mute" style="margin-bottom:12px">Đánh dấu Chương trình đã nhận khai báo kênh này</p>
  <div class="v-lst">
    <div>${cbx(1)}<span class="v-t"><b>Shopee</b><small>Chương trình Shopee Affiliate · Đang mở</small></span><span class="mute nw">khai báo 16/12</span></div>
    <div>${cbx(0)}<span class="v-t"><b>Lazada</b><small>Chương trình Lazada Affiliate · Tạm dừng</small></span></div>
    <div>${cbx(1)}<span class="v-t"><b>TikTok Shop</b><small>Chương trình TikTok Shop Affiliate · Đang mở</small></span><span class="mute nw">khai báo 16/12</span></div>
  </div>
  <div class="cfld" style="margin-top:16px"><label>Căn cứ · tùy chọn</label><span class="cin ok">${I('img')}<span class="tx">shopee-khai-bao-kenh-me-be.png</span>${I('close')}</span><span class="h">Ảnh chụp trang khai báo kênh bên Chương trình</span></div>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký</span><a class="btn sec" href="#N08">Hủy</a><a class="btn" href="#N08">Lưu khai báo</a></div>
</div>`;

  out.push({
    id: 'N08', html: screen('N08', 'Kênh MXH', 'FR-62, FR-55, extract S-A8 · §4.3', 'Super Admin (hoặc Owner) kết nối và kết nối lại kênh; Admin vận hành không kết nối được, chỉ đánh dấu kênh đã khai báo với Chương trình nào. Kênh chưa khai báo thì không đăng được.',
      frame({ cap: ['MT·a', 'Sơn (Super Admin) · token Instagram còn 5 ngày'], url: 'noi-dung/kenh-mxh', role: 'SA', active: 'N08', crumbs: ['Nội dung & MXH', 'Kênh MXH'], body: n08page('SA') })
      + frame({ cap: ['MT·b', 'Kết nối Fan Page mới'], url: 'noi-dung/kenh-mxh/ket-noi', role: 'SA', active: 'N08', crumbs: ['Nội dung & MXH', 'Kênh MXH'], body: n08page('SA', n08connect), id: 'N08-ket-noi' })
      + frame({ cap: ['MT·c', 'Khoa (Admin vận hành) khai báo Chương trình cho Fan Page Mẹ & Bé'], url: 'noi-dung/kenh-mxh', role: 'AV', active: 'N08', crumbs: ['Nội dung & MXH', 'Kênh MXH'], body: n08page('AV', n08declare), id: 'N08-khai-bao' }),
      scope('N08', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .tb th{white-space:nowrap}
& .dlg .v-lst .cst{flex:none}
& .n8-had .cbx{opacity:.35}
& .dlg .seg2 span{gap:6px}
`))
  });

  // =====================================================================
  // N09 · Phân công Ngành phụ trách & trọng số xu hướng
  // =====================================================================
  const asg = (n, s) => `<span class="v-tg"><b>${n}</b><small>· ${s}</small></span>`;
  const n09rows = [
    ['Ngọc Phạm', 'Nội bộ', [['Gia dụng', 'mọi Nhà bán']], 1, 2, 38, '1.940.000đ'],
    ['Bảo Trâm', 'Cộng tác viên ngoài', [['Gia dụng', 'mọi Nhà bán'], ['Thời trang nữ', 'chỉ TikTok Shop']], 1, 3, 41, '2.310.000đ'],
    ['Thu Hà', 'Cộng tác viên ngoài', [['Thời trang nữ', 'chỉ TikTok Shop'], ['Thời trang nam', 'chỉ Shopee']], 1, 1, 22, '860.000đ'],
    ['Đức Minh', 'Nội bộ', [['Công nghệ', 'mọi Nhà bán'], ['Gia dụng', 'chỉ Lazada']], 0, 0, 15, '1.120.000đ'],
    ['Lan Chi', 'Cộng tác viên ngoài', [['Mỹ phẩm', 'chỉ Shopee']], 1, 1, 9, '410.000đ'],
  ];
  const n09tr = n09rows.map((r, i) => `<tr${i === 1 ? ' class="sel"' : ''}>
<td><a class="lk nm" href="#N09-sua">${r[0]}</a><span class="s2 nw">${r[1]}</span><span class="s2">${r[4] ? r[4] + " bài đang soạn" : "Không có bài đang soạn"}</span></td>
<td><div class="v-tgs" style="flex-direction:column;align-items:flex-start">${r[2].map(a => asg(a[0], a[1])).join('')}</div></td>
<td><span class="v-rw">${tgl(r[3], 'Chỉ tạo bài trong Ngành phụ trách')}<span class="nw${r[3] ? '' : ' mute'}">${r[3] ? 'Chỉ trong ngành' : 'Mọi ngành'}</span></span></td>
<td class="r num"><b>${r[5]} bài</b><span class="s2">Hoa hồng ${r[6]}</span></td></tr>`).join('');
  const cov = [['Gia dụng', 3, 'Ngọc, Bảo Trâm, Đức Minh (Lazada)'], ['Thời trang nữ', 2, 'Bảo Trâm, Thu Hà · chỉ TikTok Shop'], ['Thời trang nam', 1, 'Thu Hà · chỉ Shopee'], ['Công nghệ', 1, 'Đức Minh'], ['Mỹ phẩm', 1, 'Lan Chi · chỉ Shopee'], ['Mẹ & Bé', 0, 'Chưa có ai · Fan Page mới kết nối 15/12']];
  const n09tabs = on => `<nav class="utabs"><a${on === 0 ? ' class="on"' : ''} href="#N09">Phân công Ngành phụ trách <span class="n">5</span></a><a${on === 1 ? ' class="on"' : ''} href="#N09-trong-so">Trọng số xu hướng</a></nav>`;
  const n09page = (dlg = '') => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Phân công ngành</h1>
    <p class="sub"><span>${I('users')}5 Biên tập viên · 3 cộng tác viên ngoài</span><span>${I('grid')}6 Ngành hàng có người phụ trách</span></p></div>
    <div class="acts"><a class="btn" href="#N09-sua">${I('plus')}Thêm phân công</a></div></div>
  ${n09tabs(0)}
  <div class="g-2-1">
    <section class="pn">
      <table class="tb">
        <thead><tr><th>Biên tập viên</th><th>Ngành phụ trách · giới hạn Nhà bán</th><th>Giới hạn tạo bài</th><th class="r">30 ngày qua</th></tr></thead>
        <tbody>${n09tr}</tbody>
      </table>
      <div class="pn-f">${I('info', 's16')}<span>Bỏ phân công không đụng tới bài đang soạn · mọi thay đổi ghi Nhật ký kiểm toán</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Theo Ngành hàng</h2></div><div class="pn-b"><div class="v-lst">
        ${cov.map(c => `<div>${c[1] ? I('users') : I('alert')}<span class="v-t"><b>${c[0]}</b><small${c[1] ? '' : ' style="color:var(--pf)"'}>${c[2]}</small></span><span class="num${c[1] ? '' : ' mute'}">${c[1]}</span></div>`).join('')}
      </div></div></section>
      <div class="cn">${I('eye')}<div class="t">Cùng ngành, mỗi Biên tập viên thấy sản phẩm người khác đang soạn hoặc đã đăng để tránh trùng bài.</div></div>
    </div>
  </div>
</div>${dlg}`;
  const n09dlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Sửa phân công">
  <div class="dlg-h"><h2>${I('users')}Phân công · Bảo Trâm</h2><a class="icbtn" href="#N09" aria-label="Đóng">${I('close')}</a></div>
  <p class="mute" style="margin-bottom:8px">Cộng tác viên ngoài · tram.btv</p>
  <div class="v-lst">
    <div>${I('grid')}<span class="v-t"><b>Gia dụng</b><small>Mọi Nhà bán · từ 02/09/2026</small></span><a class="btn sm txt" href="#">${I('trash')}Bỏ</a></div>
    <div style="opacity:.6">${I('grid')}<span class="v-t"><b style="text-decoration:line-through">Thời trang nữ</b><small>Chỉ TikTok Shop · sẽ bỏ khi lưu</small></span><a class="btn sm txt" href="#">${I('retry')}Hoàn tác</a></div>
  </div>
  <div class="v-g3" style="margin-top:12px;grid-template-columns:1fr 1fr auto;align-items:end">
    ${sel('Thêm Ngành hàng', 'Mẹ & Bé', 'focus')}
    ${sel('Giới hạn Nhà bán', 'Mọi Nhà bán')}
    <a class="btn sec" href="#">${I('plus')}Thêm</a>
  </div>
  <div class="v-rw" style="margin-top:16px">${tgl(1, 'Chỉ tạo bài trong Ngành phụ trách')}<span><b>Chỉ tạo bài trong Ngành phụ trách</b><span class="mute"> · tắt để Bảo Trâm tạo bài mọi ngành</span></span></div>
  <div class="cn w">${I('alert')}<div class="t">Bỏ <b>Thời trang nữ</b>: 1 bài đang soạn (BD-1216-037 Áo len cổ lọ) giữ nguyên, Bảo Trâm vẫn sửa và gửi duyệt được.</div></div>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký kiểm toán</span><a class="btn sec" href="#N09">Hủy</a><a class="btn" href="#N09">Lưu phân công</a></div>
</div>`;
  const W = [
    ['Lượng bán 7 ngày', 'Shopee, TikTok Shop', 25, 30],
    ['Tốc độ tăng', 'So với 7 ngày trước', 20, 20],
    ['Mức giảm giá', 'So với giá trung bình 30 ngày', 15, 10],
    ['Đang là Deal', 'Có trong Deal đang hiện', 10, 10],
    ['Tỉ lệ Hoa hồng', 'Theo quy tắc hoa hồng hiện hành', 10, 10],
    ['Lượt chuyển đổi', 'Nội bộ · 30 ngày', 8, 8],
    ['Đơn ghi nhận', 'Nội bộ · 30 ngày', 7, 7],
    ['Hoa hồng nội bộ', 'Nội bộ · 30 ngày', 5, 5],
  ];
  const wRows = W.map(w => `<div class="n9-w${w[2] !== w[3] ? ' chg' : ''}"><span class="v-t"><b>${w[0]}</b><small>${w[1]}</small></span>
  <span class="n9-bar"><i style="width:${w[2] * 3}%"></i><b style="left:${w[2] * 3}%"></b></span>
  <span class="cin n9-in"><span class="tx num">${w[2]}</span><span class="u">%</span></span>
  <span class="n9-was">${w[2] !== w[3] ? `trước ${w[3]}%` : ''}</span></div>`).join('');
  const rk = [['Robot hút bụi lau nhà VX-30', 1, 1], ['Nồi chiên không dầu 5,5L', 3, 2], ['Máy lọc không khí 40m²', 2, 3], ['Ấm siêu tốc thủy tinh 1,8L', 4, 4], ['Bộ nồi inox 3 đáy 5 món', 6, 5], ['Quạt sưởi gốm 2000W', 5, 6]];
  const n09w = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Phân công ngành</h1>
    <p class="sub"><span>${I('retry')}Điểm xu hướng làm mới 09:00 · lần tới 21:00</span></p></div>
    <div class="acts"><span class="fsel on"><small>Ngành hàng</small>Gia dụng${I('chev-d')}</span></div></div>
  ${n09tabs(1)}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>${I('sliders')}Trọng số tín hiệu · Gia dụng</h2><span class="sp"></span><span class="cst ok">${I('check')}Tổng 100%</span></div>
      <div class="pn-b"><div class="n9-ws">${wRows}</div></div>
      <div class="pn-f">${I('info', 's16')}<span>Lazada thiếu lượng bán và tốc độ tăng: điểm tính trên tín hiệu còn lại, gắn nhãn Tín hiệu hạn chế</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Xem trước thứ hạng</h2><span class="sp"></span><span class="mute">Top 6 · Gia dụng</span></div>
        <table class="tb"><thead><tr><th>Sản phẩm</th><th class="r">Hiện</th><th class="r">Mới</th></tr></thead><tbody>
        ${rk.map(x => `<tr><td><span class="wrap">${x[0]}</span></td><td class="r num mute">${x[1]}</td><td class="r num"><b>${x[2]}</b> ${x[2] < x[1] ? `<span class="pos">${I('up', 's16')}</span>` : x[2] > x[1] ? `<span class="neg">${I('down', 's16')}</span>` : '<span class="mute">—</span>'}</td></tr>`).join('')}
        </tbody></table>
        <div class="pn-f">${I('clock', 's16')}<span>Áp dụng từ lần làm mới kế · 21:00</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Lần đổi trước</h2></div>
        <div class="arow i">${I('sliders')}<div class="t">Khoa Lê · Tỉ lệ Hoa hồng 5% → 10%<small>Gia dụng</small></div><span class="tm2">02/12</span></div>
        <div class="arow i">${I('sliders')}<div class="t">Phong Trần · đặt trọng số ban đầu<small>Mọi Ngành hàng</small></div><span class="tm2">15/11</span></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Đổi 2 tín hiệu · ghi Nhật ký kiểm toán khi lưu</span><a class="btn sec" href="#">Về mặc định</a><a class="btn" href="#N09">Lưu trọng số</a></div>`;
  out.push({
    id: 'N09', html: screen('N09', 'Phân công Ngành phụ trách & trọng số xu hướng', 'FR-76, FR-77, extract S-A2', 'Khoa gán cho mỗi Biên tập viên một hoặc nhiều Ngành phụ trách, có thể giới hạn theo Nhà bán, và tắt giới hạn "chỉ tạo bài trong ngành" cho từng người. Tab thứ hai chỉnh trọng số tín hiệu Điểm xu hướng theo Ngành hàng, xem trước thứ hạng đổi ra sao.',
      frame({ cap: ['MT·a', 'Danh sách phân công · Mẹ & Bé chưa có người'], url: 'noi-dung/phan-cong', role: 'AV', active: 'N09', crumbs: ['Nội dung & MXH', 'Phân công ngành'], body: n09page() })
      + frame({ cap: ['MT·b', 'Sửa phân công Bảo Trâm · bỏ một ngành còn bài đang soạn'], url: 'noi-dung/phan-cong/bao-tram', role: 'AV', active: 'N09', crumbs: ['Nội dung & MXH', 'Phân công ngành', 'Bảo Trâm'], body: n09page(n09dlg), id: 'N09-sua' })
      + frame({ cap: ['MT·c', 'Trọng số xu hướng Gia dụng · đang sửa 2 tín hiệu'], url: 'noi-dung/phan-cong/trong-so?nganh=gia-dung', role: 'AV', active: 'N09', crumbs: ['Nội dung & MXH', 'Phân công ngành', 'Trọng số xu hướng'], body: n09w, id: 'N09-trong-so' }),
      scope('N09', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .n9-ws{display:flex;flex-direction:column}
& .n9-w{display:grid;grid-template-columns:210px minmax(0,1fr) 84px 64px;gap:16px;align-items:center;padding:12px 0;border-top:1px solid var(--hair)}
& .n9-w:first-child{border-top:0;padding-top:0}
& .n9-w .v-t b{display:block;font-weight:600}
& .n9-w .v-t small{display:block;font-size:13px;color:var(--ink2)}
& .n9-bar{position:relative;height:6px;border-radius:3px;background:var(--field)}
& .n9-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--primary);border-radius:3px}
& .n9-bar b{position:absolute;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--canvas);box-shadow:0 0 0 2px var(--primary)}
& .n9-in{justify-content:flex-end}
& .n9-in .tx{text-align:right}
& .n9-w.chg .n9-in{box-shadow:inset 0 0 0 2px var(--focus)}
& .n9-was{font-size:13px;color:var(--ink2);white-space:nowrap}
& .pos{color:var(--of)}
& .neg{color:var(--df)}
& .pos svg,& .neg svg{vertical-align:-3px}
& .dlg .v-g3 .cfld{min-width:0}
`))
  });

  // =====================================================================
  // V01 · Deal
  // =====================================================================
  const src = (a, b) => `<span class="nw">${a}</span><span class="s2">${b}</span>`;
  const v01rows = [
    // [ghim, ảnh, tên, sàn, giá deal, giá gốc, giảm, hoàn, khung giờ, phụ khung, đã bán, nguồn, cập nhật, hiện, cờ]
    [1, IMG.vx(80), 'Robot hút bụi lau nhà VX-30', 'shopee', '2.490.000đ', '3.040.000đ', '−18%', '17.500đ', 'Đến hết 20/12', 'theo thời gian deal', '62%', 'API chính thức', '15:10', 1, ''],
    [1, IMG.air(80), 'Máy lọc không khí 40m²', 'tiktok', '1.790.000đ', '2.240.000đ', '−20%', '100.000đ', 'Hôm nay · đến 24:00', 'flash sale', '84%', 'API chính thức', '15:10', 1, flg('w', 'clock', 'Sắp cháy hàng')],
    [0, IMG.pb(80), 'Sạc dự phòng 20.000mAh', 'shopee', '399.000đ', '650.000đ', '−39%', '6.000đ', '12:00 – 16:00 hôm nay', 'đặt riêng', '74%', 'Nhập tay · Khoa Lê', '11:55', 1, flg('', 'edit', 'Nhập tay')],
    [0, '', 'Bộ nồi inox 3 đáy 5 món', 'lazada', '1.150.000đ', '1.690.000đ', '−32%', '48.000đ', 'Đến 18/12', 'theo thời gian deal', '—', 'Feed Lazada', '14:40', 1, flg('', 'info', 'Giá lúc 14:40')],
    [0, '', 'Ấm siêu tốc thủy tinh 1,8L', 'tiktok', '329.000đ', '439.000đ', '−25%', '23.000đ', 'Luôn hiện', 'deal không có giờ kết thúc', '45%', 'API chính thức', '15:10', 1, ''],
    [0, IMG.kb(80), 'Bàn phím cơ không dây', 'lazada', '990.000đ', '1.290.000đ', '−23%', '29.700đ', 'Đến 31/12', 'theo thời gian deal', '—', 'Feed Lazada', '14:40', 0, flg('', 'eye-off', 'Ẩn tay · Khoa 09:12')],
    [0, '', 'Quạt sưởi gốm 2000W', 'shopee', '890.000đ', '1.140.000đ', '−22%', '12.400đ', 'Đến 17/12', 'theo thời gian deal', '38%', 'API chính thức', '15:10', 1, ''],
  ];
  const v01tr = v01rows.map((r, i) => `<tr${r[13] ? '' : ' style="opacity:.62"'}>
<td class="w0"><span class="v-ord">${I('menu')}${r[0] ? `<span class="v-pin">${I('pin')}</span>` : `<span class="num">${i + 1}</span>`}</span></td>
<td><div class="spc">${ph(r[1], r[2], 40)}<div><span class="nm">${r[2]}</span><span class="s2">${chip(r[3])}${r[0] ? ' · Ghim đầu' : ''}</span></div></div></td>
<td class="r"><b class="nw">${r[4]}</b><span class="s2 nw">${r[5]} · ${r[6]} · hoàn ${r[7]}</span></td>
<td><span class="nw">${r[8]}</span><span class="s2">${r[9]}</span></td>
<td class="r num">${r[10]}</td>
<td>${src(r[11], 'cập nhật ' + r[12])}</td>
<td>${r[14] ? `<div class="flgs">${r[14]}</div>` : '<span class="mute">—</span>'}</td>
<td class="w0">${tgl(r[13], 'Hiện Deal')}</td></tr>`).join('');
  const v01tabs = on => `<nav class="utabs">${[['Đang hiện', 24], ['Đã lên lịch', 6], ['Tự ẩn', 3], ['Đã ẩn tay', 5], ['Tất cả', 38]].map((t, i) => `<a${i === on ? ' class="on"' : ''} href="${i === 2 ? '#V01-tu-an' : '#V01'}">${t[0]} <span class="n">${t[1]}</span></a>`).join('')}</nav>`;
  const v01head = `<div class="pg-h"><div class="t"><h1>Deal</h1>
    <p class="sub"><span>${I('home')}Trang Deal và mục Deal trên Trang chủ</span><span>${I('retry')}Kiểm giá lần cuối 15:10</span></p></div>
    <div class="acts"><a class="btn sec" href="#V06">${I('inbox')}Đề xuất của BTV <span class="num">2</span></a><a class="btn" href="#V01-them">${I('plus')}Thêm Deal</a></div></div>`;
  const v01page = (dlg = '') => `<div class="cbd">
  ${v01head}
  <div class="cn d">${I('eye-off')}<div class="t"><b>Deal ghim "Nồi chiên không dầu 5,5L" tự ẩn 14:52</b> · giá Shopee lệch 7,2% so với Giá deal (ngưỡng 5%).</div><a class="btn sm sec" href="#V01-tu-an">Xem</a></div>
  ${v01tabs(0)}
  <div class="fbar">
    <span class="fsrch">${I('search')}Tên sản phẩm, Shop</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Nguồn</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt">Kéo ${I('menu', 's16')} để sắp thứ tự · Deal ghim luôn ở đầu</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0">Thứ tự</th><th>Sản phẩm · Nhà bán</th><th class="r">Giá deal</th><th>Khung giờ hiển thị</th><th class="r">Đã bán</th><th>Nguồn dữ liệu</th><th>Nhãn</th><th class="w0">Hiện</th></tr></thead>
      <tbody>${v01tr}</tbody>
    </table>
    <div class="pn-f">${I('history', 's16')}<span>Ghim, ẩn, sắp xếp ghi Nhật ký kiểm toán · Deal ghim vẫn tự ẩn khi hết giờ, hết hàng, lệch giá quá 5%</span><span class="sp" style="flex:1"></span><span class="num">1–7 / 24</span></div>
  </section>
</div>${dlg}`;
  const v01add = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Thêm Deal thủ công">
  <div class="dlg-h"><h2>${I('plus')}Thêm Deal thủ công</h2><a class="icbtn" href="#V01" aria-label="Đóng">${I('close')}</a></div>
  ${inp('Link sản phẩm', '<span class="tx mono">shopee.vn/tai-nghe-khong-day-chong-on-i.8812…</span>', 'ok', '', 'link')}
  <div class="v1-prd">${ph(IMG.ear(112), 'Tai nghe không dây chống ồn', 56)}<div style="flex:1;min-width:0"><b>Tai nghe không dây chống ồn</b><span class="s2">${chip('shopee')} Âm Thanh Việt Official · Ngành hàng Công nghệ</span></div>${cst('ok', 'check', 'Nhà bán Đang mở')}</div>
  <div class="v-g3">
    ${inp('Giá gốc', '<span class="tx num">1.990.000</span><span class="u">đ</span>', 'ok')}
    ${inp('Giá deal', '<span class="tx num">1.490.000</span><span class="u">đ</span>', 'focus')}
    ${inp('% giảm', '<span class="tx num">25</span><span class="u">% · tự tính</span>', '', '', '')}
    ${inp('Bắt đầu', '<span class="tx">16/12/2026 · 20:00</span>', 'ok', '', 'cal')}
    ${inp('Kết thúc · nếu có', '<span class="tx">16/12/2026 · 23:59</span>', 'ok', '<span class="h">Có giờ kết thúc thì thẻ hiện đồng hồ đếm ngược</span>', 'cal')}
    ${inp('Tỉ lệ đã bán · nếu có', '<span class="ph2">Bỏ trống</span>', '', '<span class="h">Bỏ trống thì không hiện thanh đã bán</span>')}
  </div>
  <div class="v-g2" style="margin-top:14px">
    <div class="cfld"><label>Khung giờ hiển thị</label><span class="seg2"><span class="on">Theo thời gian deal</span><span>Đặt riêng</span></span></div>
    <div class="cfld"><label>Ghim lên đầu</label><span class="v-rw" style="height:36px">${tgl(0, 'Ghim lên đầu')}<span class="mute">Không ghim · xếp thứ 8</span></span></div>
  </div>
  <div class="cn">${I('info')}<div class="t">Nguồn ghi <b>Nhập tay · Khoa Lê</b>. Giá vẫn được kiểm lại theo giá Shopee; lệch quá 5% thì tự ẩn và báo bạn.</div></div>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký kiểm toán</span><a class="btn sec" href="#V01">Hủy</a><a class="btn" href="#V01">Thêm Deal</a></div>
</div>`;
  const hid = [
    [IMG.fry(80), 'Nồi chiên không dầu 5,5L', 'shopee', 1, ['d', 'scale', 'Lệch giá 7,2%'], 'Giá deal 1.290.000đ · giá Shopee 15:10 là 1.383.000đ', '14:52', 'Sửa Giá deal'],
    ['', 'Máy xay sinh tố cầm tay', 'lazada', 0, ['w', 'box', 'Hết hàng'], 'Feed Lazada 14:40 báo hết hàng', '14:40', 'Tự hiện khi có hàng'],
    ['', 'Bình giữ nhiệt inox 750ml', 'tiktok', 0, ['', 'clock', 'Hết giờ'], 'Deal kết thúc 12:00 hôm nay', '12:00', ''],
  ];
  const v01hidden = `<div class="cbd">
  ${v01head}
  ${v01tabs(2)}
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Sản phẩm · Nhà bán</th><th>Lý do tự ẩn</th><th>Lúc</th><th>Đã báo</th><th class="w0"></th></tr></thead>
      <tbody>${hid.map(h => `<tr><td><div class="spc">${ph(h[0], h[1], 40)}<div><span class="nm">${h[1]}</span><span class="s2">${chip(h[2])}${h[3] ? ` · ${I('pin', 's16')} Ghim đầu` : ''}</span></div></div></td>
<td><div class="flgs">${flg(h[4][0], h[4][1], h[4][2])}</div><span class="s2">${h[5]}</span></td>
<td class="num">${h[6]}</td><td><span class="nw">Khoa Lê</span><span class="s2">CMS, email</span></td>
<td class="w0 r">${h[7] === 'Sửa Giá deal' ? `<a class="btn sm sec" href="#">${I('edit')}Sửa Giá deal</a> <a class="btn sm sec" href="#">${I('trash')}Bỏ Deal</a>` : h[7] ? `<span class="mute nw">${h[7]}</span>` : `<a class="btn sm sec" href="#">${I('trash')}Bỏ Deal</a>`}</td></tr>`).join('')}</tbody>
    </table>
    <div class="pn-f">${I('info', 's16')}<span>Không hiện lại tay được khi lý do còn đúng: hết giờ thì đổi Kết thúc, lệch giá thì sửa Giá deal</span></div>
  </section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('sliders')}Ngưỡng đang dùng</h2><span class="sp"></span><a class="more" href="#V07">Đổi ở Ngưỡng hiển thị</a></div><div class="pn-b">
      <dl class="kv"><dt>Lệch giá tự ẩn</dt><dd>Quá 5% so với Giá deal ở lần kiểm trước</dd><dt>Sắp cháy hàng</dt><dd>Đã bán từ 80%</dd><dt>Kiểm giá</dt><dd>Theo chu kỳ của Nguồn dữ liệu · Lazada ghi "giá lúc HH:MM"</dd></dl></div></section>
    <section class="pn"><div class="pn-h"><h2>${I('history')}Nhật ký hôm nay</h2></div>
      <div class="arow i">${I('eye-off')}<div class="t">Hệ thống tự ẩn Nồi chiên 5,5L<small>Lệch giá 7,2% · Deal đang ghim</small></div><span class="tm2">14:52</span></div>
      <div class="arow i">${I('plus')}<div class="t">Khoa Lê thêm Sạc dự phòng 20.000mAh<small>Nhập tay · khung 12:00 – 16:00</small></div><span class="tm2">11:55</span></div>
      <div class="arow i">${I('eye-off')}<div class="t">Khoa Lê ẩn Bàn phím cơ không dây<small>Shop báo đổi mẫu</small></div><span class="tm2">09:12</span></div></section>
  </div>
</div>`;
  out.push({
    id: 'V01', html: screen('V01', 'Deal', 'FR-11, FR-12, FR-14, FR-15, extract S-B1', 'Khoa quản Deal thu thập tự động và Deal nhập tay: ghim, kéo sắp thứ tự, đặt khung giờ, ẩn/hiện. Mỗi dòng ghi Nguồn dữ liệu và lúc cập nhật. Deal ghim vẫn tự ẩn khi hết giờ, hết hàng hoặc lệch giá quá 5%, và báo Khoa.',
      frame({ cap: ['MT·a', 'Đang hiện · một Deal ghim vừa tự ẩn'], url: 'hien-thi/deal', role: 'AV', active: 'V01', crumbs: ['Hiển thị trên app', 'Deal'], body: v01page() })
      + frame({ cap: ['MT·b', 'Thêm Deal thủ công từ link sản phẩm'], url: 'hien-thi/deal/them', role: 'AV', active: 'V01', crumbs: ['Hiển thị trên app', 'Deal', 'Thêm'], body: v01page(v01add), id: 'V01-them' })
      + frame({ cap: ['MT·c', 'Tab Tự ẩn · lý do từng Deal'], url: 'hien-thi/deal?tab=tu-an', role: 'AV', active: 'V01', crumbs: ['Hiển thị trên app', 'Deal'], body: v01hidden, id: 'V01-tu-an' }),
      scope('V01', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .cnt{display:inline-flex;align-items:center;gap:4px}
& .v1-prd{display:flex;gap:12px;align-items:center;padding:12px;margin:12px 0 16px;border-radius:10px;background:var(--base)}
& .v1-prd b{display:block;font-weight:600}
& .v1-prd .s2{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink2);margin-top:2px}
& .v1-prd .chip{height:20px;padding:0 6px;font-size:12px}
& .dlg>.cfld{margin-top:4px}
`))
  });

  // =====================================================================
  // V02 · Sản phẩm nổi bật
  // =====================================================================
  const v02rows = [
    // [ghim, ảnh, tên, nhà bán html, giá bán, hoàn, sau hoàn, khung, phụ khung, trạng thái, nhãn]
    [1, IMG.vx(80), 'Robot hút bụi lau nhà VX-30', chip('shopee'), '2.490.000đ', '17.500đ', '2.472.500đ', 'Đến hết 20/12', 'Khoa ghim 14/12', cst('ok', 'check', 'Đang hiện'), ''],
    [0, IMG.tea(80), 'Hộp quà trà ô long', dir('Trà Mộc An'), '500.000đ', '30.000đ', '470.000đ', '14/12 – 20/12', 'Kỳ hiệu lực · ngày 3/7', cst('ok', 'check', 'Đang hiện'), SPON],
    [0, IMG.air(80), 'Máy lọc không khí 40m²', chip('tiktok'), '1.790.000đ', '100.000đ', '1.690.000đ', 'Hôm nay · đến 24:00', 'theo flash sale', cst('ok', 'check', 'Đang hiện'), ''],
    [0, IMG.fry(80), 'Nồi chiên không dầu 5,5L', chip('shopee'), '1.290.000đ', '18.000đ', '1.272.000đ', 'Đến 20/12', '', cst('bad', 'eye-off', 'Tự ẩn 14:52'), flg('d', 'scale', 'Lệch giá 7,2%')],
    [0, IMG.ear(80), 'Tai nghe không dây chống ồn', chip('shopee'), '1.490.000đ', '31.000đ', '1.459.000đ', '20:00 – 23:59 hôm nay', '', cst('info', 'cal', 'Đã lên lịch'), ''],
    [0, IMG.kb(80), 'Bàn phím cơ không dây', chip('lazada'), '990.000đ', '29.700đ', '960.300đ', 'Đến 31/12', '', cst('ok', 'check', 'Đang hiện'), ''],
    [0, IMG.lap(80), 'Khóa IELTS online 3 tháng', dir('Học Anh Ngữ Online'), '2.400.000đ', '120.000đ', '2.280.000đ', '17/12 – 23/12', 'Kỳ hiệu lực 7 ngày', cst('info', 'cal', 'Đã lên lịch'), SPON],
  ];
  const v02tr = v02rows.map((r, i) => `<tr>
<td class="w0"><span class="v-ord">${I('menu')}${r[0] ? `<span class="v-pin">${I('pin')}</span>` : `<span class="num">${i + 1}</span>`}</span></td>
<td><div class="spc">${ph(r[1], r[2], 40)}<div><span class="nm">${r[2]}</span><span class="s2">${r[3]}</span></div></div></td>
<td class="r"><b class="nw">${r[6]}</b><span class="s2 nw">${r[4]} − hoàn ${r[5]}</span></td>
<td><span class="nw">${r[7]}</span>${r[8] ? `<span class="s2">${r[8]}</span>` : ''}</td>
<td>${r[9]}${r[10] ? `<div class="flgs" style="margin-top:4px">${r[10]}</div>` : ''}</td>
<td class="w0">${tgl(1, 'Hiện')}</td></tr>`).join('');
  const card = (img, name, mk, price, back, after, sp) => `<div class="v2-c">${sp ? `<span class="v2-sp">Được tài trợ</span>` : ''}<div class="ph" style="width:100%;height:96px;border-radius:8px">${I('img')}<i class="im" role="img" aria-label="${name}" style="background-image:url('${img}')"></i></div>
  <b class="v2-n">${name}</b><span class="v2-m">${mk}</span><span class="v2-p num">${price}</span><span class="v2-b num">Hoàn ${back}</span><span class="v2-a num">Giá sau hoàn <b>${after}</b></span></div>`;
  const v02page = (dlg = '') => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Sản phẩm nổi bật</h1>
    <p class="sub"><span>${I('home')}Trang chủ · 8 vị trí</span><span>${I('eye')}Đang hiện 5 · lên lịch 2 · tự ẩn 1</span></p></div>
    <div class="acts"><a class="btn sec" href="#V02-tai-tro">${I('mega')}Gắn SP tài trợ</a><a class="btn" href="#">${I('plus')}Chọn sản phẩm</a></div></div>
    <section class="pn">
      <table class="tb">
        <thead><tr><th class="w0">Vị trí</th><th>Sản phẩm · Nhà bán</th><th class="r">Giá sau hoàn</th><th>Khung giờ hiển thị</th><th>Trạng thái</th><th class="w0">Hiện</th></tr></thead>
        <tbody>${v02tr}</tbody>
      </table>
      <div class="pn-f">${I('history', 's16')}<span>Chọn, ghim, sắp xếp, ẩn ghi Nhật ký · tự ẩn khi hết hàng, hết khung giờ, lệch giá quá 5%</span></div>
    </section>
  <div class="g-2-1">
      <section class="pn"><div class="pn-h"><h2>${I('phone')}Xem trước Trang chủ</h2><span class="sp"></span><span class="mute">4 vị trí đầu</span></div>
        <div class="pn-b v2-grid">
          ${card(IMG.vx(240), 'Robot hút bụi lau nhà VX-30', 'Shopee', '2.490.000đ', '17.500đ', '2.472.500đ')}
          ${card(IMG.tea(240), 'Hộp quà trà ô long', 'Trà Mộc An', '500.000đ', '30.000đ', '470.000đ', 1)}
          ${card(IMG.air(240), 'Máy lọc không khí 40m²', 'TikTok Shop', '1.790.000đ', '100.000đ', '1.690.000đ')}
          ${card(IMG.kb(240), 'Bàn phím cơ không dây', 'Lazada', '990.000đ', '29.700đ', '960.300đ')}
        </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('lock')}Không chọn được</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="d">${I('x')}<span>Sản phẩm thuộc Ngành hàng bị chặn<small>Theo <a class="lk" href="#V09">Danh mục cấm</a></small></span></li>
          <li class="d">${I('x')}<span>Nhà bán không ở trạng thái Đang mở<small>Vd Đặt Phòng Xanh đang Tạm dừng</small></span></li>
        </ul></div></section>
  </div>
</div>${dlg}`;
  const v02dlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Gắn sản phẩm tài trợ">
  <div class="dlg-h"><h2>${I('mega')}Gắn SP Nhà bán trực tiếp</h2><a class="icbtn" href="#V02" aria-label="Đóng">${I('close')}</a></div>
  <div class="v-g2">
    ${sel('Nhà bán trực tiếp', 'Học Anh Ngữ Online · Đang mở', 'ok', '<span class="h">Đặt Phòng Xanh không chọn được: Tạm dừng</span>')}
    ${sel('Sản phẩm', 'Khóa IELTS online 3 tháng', 'ok', '<span class="h">Thuộc Chiến dịch Đang chạy · Ngành hàng Ngoại ngữ</span>')}
    ${sel('Vị trí', 'Vị trí 7 · Trang chủ', 'ok')}
    <div class="cfld"><label>Nhãn trên app</label><span class="v-rw" style="height:36px">${SPON}<span class="mute">Luôn bật</span></span></div>
    ${inp('Kỳ hiệu lực · từ', '<span class="tx">00:00 17/12/2026</span>', 'ok', '', 'cal')}
    ${inp('Đến trước', '<span class="tx">00:00 24/12/2026</span>', 'focus', '<span class="h">7 ngày</span>', 'cal')}
  </div>
  <div class="shd">Phí hiển thị nổi bật</div>
  <dl class="kv num"><dt>Mức phí</dt><dd>80.000đ/ngày · theo <a class="lk" href="#Y07">Chính sách phí PH-02</a></dd><dt>Cách tính</dt><dd>Theo số ngày sản phẩm thực có ở vị trí · ngày tự ẩn không tính</dd><dt>Tối đa</dt><dd><b>560.000đ</b> · 7 ngày</dd><dt>Thu từ</dt><dd>Số dư trả trước của Học Anh Ngữ Online · hiện 3.150.000đ</dd></dl>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký kiểm toán</span><a class="btn sec" href="#V02">Hủy</a><a class="btn" href="#V02">Gắn vào vị trí 7</a></div>
</div>`;
  out.push({
    id: 'V02', html: screen('V02', 'Sản phẩm nổi bật', 'FR-93, FR-114, FR-94, extract S-B3', 'Khoa chọn, ghim, sắp thứ tự và đặt khung giờ cho 8 vị trí ở Trang chủ. Sản phẩm của Nhà bán trực tiếp trả Phí hiển thị nổi bật có Kỳ hiệu lực, tính phí theo số ngày ở vị trí, và luôn mang nhãn "Được tài trợ" trên app.',
      frame({ cap: ['MT·a', '8 vị trí Trang chủ · có 2 sản phẩm tài trợ'], url: 'hien-thi/san-pham-noi-bat', role: 'AV', active: 'V02', crumbs: ['Hiển thị trên app', 'Sản phẩm nổi bật'], body: v02page() })
      + frame({ cap: ['MT·b', 'Gắn sản phẩm Nhà bán trực tiếp có Phí hiển thị nổi bật'], url: 'hien-thi/san-pham-noi-bat/tai-tro', role: 'AV', active: 'V02', crumbs: ['Hiển thị trên app', 'Sản phẩm nổi bật', 'Gắn SP tài trợ'], body: v02page(v02dlg), id: 'V02-tai-tro' }),
      scope('V02', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .tb .s2 .chip{margin-top:2px}
& .v2-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;background:var(--base);border-radius:0 0 12px 12px}
& .v2-c{position:relative;background:var(--canvas);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:2px;box-shadow:inset 0 0 0 1px var(--hair);font-size:13px}
& .v2-c .v2-n{font-weight:600;font-size:13px;line-height:1.3;margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
& .v2-c .v2-m{color:var(--ink2);font-size:12px}
& .v2-c .v2-p{color:var(--ink2)}
& .v2-c .v2-b{color:var(--money);font-weight:600}
& .v2-c .v2-a b{font-weight:600}
& .v2-sp{position:absolute;top:12px;left:12px;z-index:2;font-size:12px;font-weight:600;height:20px;padding:0 6px;border-radius:4px;display:inline-flex;align-items:center;background:var(--canvas);color:var(--ink);box-shadow:0 0 0 1px var(--hair)}
& .dlg .kv{grid-template-columns:120px minmax(0,1fr)}
`))
  });

  // =====================================================================
  // V03 · Voucher
  // =====================================================================
  const v03rows = [
    [1, 'GIADUNG50K', 'Nhập mã khi thanh toán', 'shopee', 'Giảm 50.000đ', 'Đơn từ 500.000đ', 'Gia dụng', 'Đến 23:59 hôm nay', 'w', 'API chính thức', '12:00'],
    [1, 'Mã của Shop', 'Lưu mã trong trang Shop Gia Dụng Xanh', 'shopee', 'Giảm 8%, tối đa 200.000đ', 'Đơn từ 1.000.000đ', 'Gia dụng', 'Đến 20/12 23:59', '', 'Nhập tay · Khoa Lê', '10:05'],
    [0, 'LZDTET100', 'Nhập mã khi thanh toán', 'lazada', 'Giảm 100.000đ', 'Đơn từ 999.000đ', 'Mọi ngành', 'Đến 31/12 23:59', '', 'Feed Lazada', '12:00'],
    [0, 'TTSGD15', 'Thu thập trong trang sản phẩm', 'tiktok', 'Giảm 15%, tối đa 60.000đ', 'Đơn từ 300.000đ', 'Gia dụng', 'Đến 18/12 23:59', '', 'API chính thức', '12:00'],
    [0, 'Miễn phí vận chuyển', 'Tự áp khi đủ điều kiện', 'shopee', 'Tối đa 30.000đ', 'Đơn từ 0đ', 'Mọi ngành', 'Đến 31/12 23:59', '', 'API chính thức', '12:00'],
    [0, 'MYPHAM20K', 'Nhập mã khi thanh toán', 'shopee', 'Giảm 20.000đ', 'Đơn từ 199.000đ', 'Mỹ phẩm', 'Đến 17/12 12:00', 'w', 'API chính thức', '12:00'],
  ];
  const v03tr = v03rows.map(r => `<tr>
<td class="w0">${r[0] ? `<span class="v-ord"><span class="v-pin">${I('pin')}</span></span>` : '<span class="mute">—</span>'}</td>
<td><span class="nm${/^[A-Z0-9]+$/.test(r[1]) ? ' mono' : ''}">${r[1]}</span><span class="s2">${r[2]}</span></td>
<td>${chip(r[3])}</td>
<td><span class="nw">${r[4]}</span><span class="s2">${r[5]}</span></td>
<td>${r[6]}</td>
<td><span class="nw${r[8] ? ' v3-w' : ''}">${r[8] ? I('clock', 's16') + ' ' : ''}${r[7]}</span></td>
<td>${src(r[9], 'cập nhật ' + r[10])}</td>
<td class="w0">${tgl(1, 'Hiện Voucher')}</td></tr>`).join('');
  const v03tabs = on => `<nav class="utabs">${[['Đang hiện', 46], ['Hết hạn trong 24 giờ', 7], ['Đã hết hạn', 112], ['Đã ẩn tay', 4], ['Đề xuất của BTV', 2]].map((t, i) => `<a${i === on ? ' class="on"' : ''} href="${i === 4 ? '#V03-de-xuat' : '#V03'}">${t[0]} <span class="n">${t[1]}</span></a>`).join('')}</nav>`;
  const v03head = `<div class="pg-h"><div class="t"><h1>Voucher</h1>
    <p class="sub"><span>${I('retry')}Thu thập 0:00, 9:00, 12:00, 21:00 và 15 phút trước mỗi mốc</span><span>${I('clock')}Lần kế 20:45</span></p></div>
    <div class="acts"><a class="btn" href="#V03-them">${I('plus')}Thêm Voucher</a></div></div>`;
  const v03page = (dlg = '') => `<div class="cbd">
  ${v03head}
  ${v03tabs(0)}
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã, cách nhận</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Nguồn</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">46 Voucher · 2 ghim</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0">Ghim</th><th>Mã · cách nhận</th><th>Nhà bán</th><th>Mức giảm · điều kiện</th><th>Ngành hàng</th><th>Hiệu lực</th><th>Nguồn dữ liệu</th><th class="w0">Hiện</th></tr></thead>
      <tbody>${v03tr}</tbody>
    </table>
    <div class="pn-f">${I('clock', 's16')}<span>Voucher hết hạn tự ẩn · Voucher nhập tay bắt buộc có thời gian hết hạn</span><span class="sp" style="flex:1"></span><span class="num">1–6 / 46</span></div>
  </section>
</div>${dlg}`;
  const v03add = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Thêm Voucher">
  <div class="dlg-h"><h2>${I('ticket')}Thêm Voucher</h2><a class="icbtn" href="#V03" aria-label="Đóng">${I('close')}</a></div>
  <div class="v-g2">
    ${sel('Nhà bán', 'Shopee', 'ok')}
    ${sel('Ngành hàng áp dụng', 'Gia dụng', 'ok')}
    <div class="cfld"><label>Loại</label><span class="seg2"><span class="on">Mã nhập khi thanh toán</span><span>Cách nhận khác</span></span></div>
    ${inp('Mã', '<span class="tx mono">GDX12</span>', 'ok')}
    <div class="cfld"><label>Mức giảm</label><span class="v-rw"><span class="seg2"><span>Số tiền</span><span class="on">Phần trăm</span></span><span class="cin ok" style="flex:1"><span class="tx num">12</span><span class="u">%</span></span></span></div>
    ${inp('Giảm tối đa', '<span class="tx num">150.000</span><span class="u">đ</span>', 'ok')}
    <div style="grid-column:1/-1">${inp('Điều kiện', '<span class="tx">Đơn từ 800.000đ · chỉ Shop Gia Dụng Xanh Official</span>', 'ok')}</div>
    ${inp('Bắt đầu', '<span class="tx">16/12/2026 · 15:30</span>', 'ok', '', 'cal')}
    ${inp('Hết hạn', '<span class="ph2">Chọn ngày giờ</span>', 'err', `<span class="h err">${I('alert', 's16')} Bắt buộc với Voucher nhập tay</span>`, 'cal')}
  </div>
  <div class="v-rw" style="margin-top:16px">${tgl(0, 'Ghim')}<span><b>Ghim lên đầu</b><span class="mute"> · ghim vẫn tự ẩn khi hết hạn</span></span></div>
  <div class="btns2"><span class="mute">${I('lock', 's16')}Thiếu thời gian hết hạn</span><a class="btn sec" href="#V03">Hủy</a><a class="btn lock" aria-disabled="true">Thêm Voucher</a></div>
</div>`;
  const v03prop = `<div class="cbd">
  ${v03head}
  ${v03tabs(4)}
  <div class="g-2-1">
    <section class="pn">
      <table class="tb">
        <thead><tr><th>Đề xuất · Nhà bán</th><th>Mức giảm</th><th>Biên tập viên</th><th>Trạng thái</th></tr></thead>
        <tbody>
          <tr class="sel"><td><span class="nm mono">BEPVIET15</span><span class="s2">${chip('shopee')}</span></td><td><span class="nw">Giảm 15%, tối đa 100.000đ</span><span class="s2">Đơn từ 600.000đ</span></td><td><span class="nw">Ngọc Phạm</span><span class="s2">Gia dụng · gửi 13:40</span></td><td>${cst('wait', 'clock', 'Chờ duyệt')}</td></tr>
          <tr><td><span class="nm">Mã livestream</span><span class="s2">${chip('tiktok')}</span></td><td><span class="nw">Giảm 20%, tối đa 80.000đ</span><span class="s2">Live 20:00 – 22:00 · đơn từ 250.000đ</span></td><td><span class="nw">Bảo Trâm</span><span class="s2">Gia dụng · gửi 11:05</span></td><td>${cst('wait', 'clock', 'Chờ duyệt')}</td></tr>
          <tr><td><span class="nm mono">NOICOM30K</span><span class="s2">${chip('lazada')}</span></td><td><span class="nw">Giảm 30.000đ</span><span class="s2">Đơn từ 400.000đ</span></td><td><span class="nw">Ngọc Phạm</span><span class="s2">Gia dụng · gửi 15/12</span></td><td>${cst('bad', 'back', 'Bị trả lại')}<span class="s2">Mã đã hết lượt</span></td></tr>
          <tr><td><span class="nm mono">GIADUNG50K</span><span class="s2">${chip('shopee')}</span></td><td><span class="nw">Giảm 50.000đ</span><span class="s2">Đơn từ 500.000đ</span></td><td><span class="nw">Ngọc Phạm</span><span class="s2">Gia dụng · gửi 15/12</span></td><td>${cst('ok', 'check', 'Đã duyệt')}<span class="s2">Khoa · đang hiện</span></td></tr>
        </tbody>
      </table>
      <div class="pn-f">${I('inbox', 's16')}<span>Mọi đề xuất Deal, Sản phẩm nổi bật, Voucher, trang tĩnh ở</span><a class="lk" href="#V06">Đề xuất của BTV</a></div>
    </section>
    <section class="pn"><div class="pn-h"><h2>BEPVIET15</h2><span class="sp"></span>${cst('wait', 'clock', 'Chờ duyệt')}</div><div class="pn-b">
      <dl class="kv"><dt>Nhà bán</dt><dd>Shopee · Shop Bếp Việt Official</dd><dt>Mức giảm</dt><dd>15%, tối đa 100.000đ</dd><dt>Điều kiện</dt><dd>Đơn từ 600.000đ · chỉ Shop Bếp Việt</dd><dt>Ngành hàng</dt><dd>Gia dụng</dd><dt>Hiệu lực</dt><dd>16/12 → 22/12/2026 23:59</dd><dt>Ngọc ghi</dt><dd>Shop gửi mã cho kênh affiliate, kèm ảnh chụp</dd><dt>Đính kèm</dt><dd><a class="lk" href="#">${I('img', 's16')} bepviet-ma-15.png</a></dd></dl>
      <div class="cn ok" style="margin-top:14px">${I('check')}<div class="t">Đủ thời gian hết hạn · Nhà bán Đang mở · Ngành hàng không bị chặn</div></div>
    </div>
    <div class="pn-f" style="justify-content:flex-end"><a class="btn sm danger" href="#">${I('back')}Trả lại kèm góp ý…</a><a class="btn sm" href="#V03">${I('check')}Duyệt và hiện</a></div></section>
  </div>
</div>`;
  out.push({
    id: 'V03', html: screen('V03', 'Voucher', 'FR-46, FR-47, extract S-B4 · §4.2', 'Khoa thêm, sửa, ghim, ẩn Voucher; Voucher thu thập tự động ghi nguồn và lúc cập nhật. Voucher nhập tay không lưu được khi thiếu thời gian hết hạn. Biên tập viên đề xuất, Khoa duyệt hoặc trả lại kèm góp ý.',
      frame({ cap: ['MT·a', 'Đang hiện · 2 Voucher ghim'], url: 'hien-thi/voucher', role: 'AV', active: 'V03', crumbs: ['Hiển thị trên app', 'Voucher'], body: v03page() })
      + frame({ cap: ['MT·b', 'Thêm Voucher nhập tay · thiếu thời gian hết hạn'], url: 'hien-thi/voucher/them', role: 'AV', active: 'V03', crumbs: ['Hiển thị trên app', 'Voucher', 'Thêm'], body: v03page(v03add), id: 'V03-them' })
      + frame({ cap: ['MT·c', 'Đề xuất của Biên tập viên · Khoa mở đề xuất của Ngọc'], url: 'hien-thi/voucher?tab=de-xuat', role: 'AV', active: 'V03', crumbs: ['Hiển thị trên app', 'Voucher', 'Đề xuất của BTV'], body: v03prop, id: 'V03-de-xuat' }),
      scope('V03', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .v3-w{color:var(--pf);display:inline-flex;align-items:center;gap:4px}
& .pn-b .kv{grid-template-columns:96px minmax(0,1fr)}
& .h.err{display:flex;align-items:center;gap:4px}
`))
  });

  // =====================================================================
  // V04 · Banner & chủ đề theo dịp
  // =====================================================================
  const v04tabs = on => `<nav class="utabs"><a${on === 0 ? ' class="on"' : ''} href="#V04">Banner <span class="n">9</span></a><a${on === 1 ? ' class="on"' : ''} href="#V04-chu-de">Chủ đề theo dịp <span class="n">4</span></a></nav>`;
  const bn = [
    [IMG.bag(192, 96), 'Mua sắm cuối năm · hoàn tiền mỗi đơn', '/deal', 'Trang chủ · banner lớn · 1', '01/12 – 31/12', '', 'Hệ thống', cst('ok', 'check', 'Đang hiện')],
    [IMG.air(192, 96), 'Máy lọc không khí · flash sale hôm nay', '/deal/may-loc-khong-khi-40m2', 'Trang chủ · banner lớn · 2', 'Hôm nay · đến 24:00', '', 'Hệ thống', cst('ok', 'check', 'Đang hiện')],
    [IMG.ear(192, 96), 'Tai nghe giảm 25% · tối nay', '/deal/tai-nghe-khong-day', 'Trang chủ · banner lớn · 3', '16/12 · 20:00 – 23:59', '', 'Hệ thống', cst('info', 'cal', 'Đã lên lịch')],
    [IMG.tea(192, 96), 'Quà Tết từ 500.000đ', '/nha-ban/tra-moc-an', 'Trang chủ · ô nhỏ · 1', '14/12 – 20/12', 'Kỳ hiệu lực 7 ngày', 'Trà Mộc An', cst('ok', 'check', 'Đang hiện'), 1],
    [IMG.lap(192, 96), 'Khóa IELTS online · hoàn 5%', '/nha-ban/hoc-anh-ngu-online', 'Trang chủ · ô nhỏ · 2', '17/12 – 23/12', 'Kỳ hiệu lực 7 ngày', 'Học Anh Ngữ Online', cst('info', 'cal', 'Đã lên lịch'), 1],
    [IMG.dl(192, 96), 'Đà Lạt cuối tuần · hoàn tiền phòng', '/linh-vuc/du-lich', 'Đăng nhập · nửa trái', '10/12 – 31/12', '', 'Hệ thống', cst('ok', 'check', 'Đang hiện')],
    [IMG.fry(192, 96), 'Nồi chiên 5,5L · bếp gọn ngày Tết', '/san-pham/noi-chien-5-5l', 'Trang chủ · banner lớn · 4', '18/12 – 25/12', 'Ngọc Phạm soạn 14:20', 'Hệ thống', cst('wait', 'clock', 'Nháp BTV chờ duyệt')],
  ];
  const bntr = bn.map(b => `<tr>
<td><div class="spc">${ph(b[0], b[1], 80, 40, 6)}<div><a class="lk nm" href="#">${b[1]}</a><span class="s2 mono">${b[2]}</span></div></div></td>
<td><span class="nw">${b[3]}</span></td>
<td><span class="nw">${b[4]}</span>${b[5] ? `<span class="s2">${b[5]}</span>` : ''}</td>
<td>${b[8] ? `<div class="flgs">${SPON}</div><span class="s2">${b[6]} trả phí</span>` : `<span class="mute">${b[6]}</span>`}</td>
<td>${b[7]}${/Nháp/.test(b[7]) ? `<span class="s2"><a class="lk" href="#">Xem, duyệt</a></span>` : ''}</td></tr>`).join('');
  const v04a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Banner & chủ đề</h1>
    <p class="sub"><span>${I('img')}Trang chủ máy tính, điện thoại và màn Đăng nhập</span></p></div>
    <div class="acts"><a class="btn" href="#">${I('plus')}Thêm banner</a></div></div>
  ${v04tabs(0)}
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Trang chủ · banner lớn</span><div class="v">2 <small class="mute">/ tối đa 5</small></div><div class="d">Máy tính chạy vòng · điện thoại vuốt ngang</div></div>
    <div class="kpi"><span class="l">Trang chủ · ô nhỏ</span><div class="v">1 <small class="mute">/ 2</small></div><div class="d">Chỉ máy tính · bên phải banner lớn</div></div>
    <div class="kpi"><span class="l">Đăng nhập · nửa trái</span><div class="v">1 <small class="mute">/ 3</small></div><div class="d">Khi vào Đăng nhập trực tiếp</div></div>
    <div class="kpi"><span class="l">Chờ bạn duyệt</span><div class="v">1</div><div class="d">Nháp của Biên tập viên</div></div>
  </div>
  <div class="fbar">
    <span class="fsrch">${I('search')}Tiêu đề, link đích</span>
    <span class="fsel"><small>Vị trí</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Trạng thái</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Bên trả phí</small>Tất cả${I('chev-d')}</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Banner · link đích</th><th>Vị trí</th><th>Khung giờ hiển thị</th><th>Bên trả phí</th><th>Trạng thái</th></tr></thead>
      <tbody>${bntr}</tbody>
    </table>
    <div class="pn-f">${I('lock', 's16')}<span>Banner Nhà bán trả phí luôn mang nhãn Được tài trợ · không tắt được · mọi thay đổi ghi Nhật ký</span></div>
  </section>
</div>`;

  // Bảng màu chủ đề Tết — swatch dùng token của .th-tet (CSS chung app Thành viên), không tạo màu mới.
  const sw = (v, alt) => `<span class="th-tet v4-sw" style="background:var(${v})" role="img" aria-label="${alt}"></span>`;
  const pairs = (bad) => [
    ['Nền', '--canvas', '#FFFCF5', 'Chữ trên Nền', '16,13:1', 1],
    ['Nền phụ', '--base', '#FFF5E3', 'Chữ phụ trên Nền phụ', '7,58:1', 1],
    ['Chữ phụ', '--ink2', '#634A35', 'trên Ô nhập', '6,99:1', 1],
    bad ? ['Nút chính', '--deco-b', '#E5A90E', 'Chữ trắng trên Nút chính', '2,10:1', 0] : ['Nút chính', '--btn', '#7E1420', 'Chữ trắng trên Nút chính', '10,46:1', 1],
    ['Nhấn', '--primary', '#A11D2B', 'Nhấn trên Nền', '7,52:1', 1],
    ['Link', '--link', '#1F5A8A', 'Link trên Nền', '7,10:1', 1],
    ['Tiền hoàn', '--money', '#1D6B3A', 'trên Nền tiền', '5,72:1', 1],
    ['Trạng thái lỗi', '--df', '#B3261E', 'trên Nền lỗi', '5,55:1', 1],
    ['Trạng thái chờ', '--pf', '#7A4F00', 'trên Nền chờ', '6,26:1', 1],
  ];
  const palTable = bad => `<table class="tb">
      <thead><tr><th>Vai trò màu</th><th>Mẫu · mã</th><th>Cặp kiểm</th><th class="r">Tương phản</th><th>AA</th></tr></thead>
      <tbody>${pairs(bad).map(p => `<tr${p[5] ? '' : ' class="v4-bad"'}><td><span class="nm">${p[0]}</span></td><td><span class="v-rw">${sw(p[1], p[0])}<span class="mono">${p[2]}</span></span></td><td><span class="nw">${p[3]}</span></td><td class="r num"><b>${p[4]}</b></td><td>${p[5] ? cst('ok', 'check', 'Đạt') : cst('bad', 'x', 'Chưa đạt')}</td></tr>`).join('')}</tbody>
    </table>`;
  // Xem trước một thẻ app trong chủ đề Tết (token .th-tet)
  const prevCard = (bad, cls = 'th-tet') => `<div class="${cls} v4-app">
    <div class="v4-top"><img src="assets/mualavui-logo.png" alt="Mualavui"><span class="sp"></span><span class="v4-pill num">Khả dụng 215.000đ</span></div>
    ${cls === 'th-tet' ? '<div class="v4-deco"><i></i><i></i></div>' : ''}
    <div class="v4-prd">${ph(IMG.vx(160), 'Robot hút bụi lau nhà VX-30', 72)}<div><b>Robot hút bụi lau nhà VX-30</b><span class="v4-s">Shopee · 2.490.000đ</span><span class="v4-m num">Hoàn 17.500đ</span><span class="v4-s">Giá sau hoàn <b>2.472.500đ</b></span></div></div>
    <div class="v4-st"><span class="v4-ok">${I('check', 's16')}Đã duyệt 120.000đ</span><span class="v4-w">${I('clock', 's16')}Chờ duyệt 35.000đ</span></div>
    <span class="v4-btn${bad ? ' bad' : ''}">Đi tới Shopee</span>
    <a class="v4-lk">Xem lịch sử giá</a>
  </div>`;
  const v04b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Tết Đinh Mùi 2027 <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span>${I('palette')}Chủ đề theo dịp · đổi toàn bộ bảng màu</span><span>${I('user')}Khoa Lê soạn · lưu 15:38</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('eye')}Xem trước toàn màn</a></div></div>
  ${v04tabs(1)}
  ${flow([['now', 'Soạn · Bạn', 'Admin vận hành · đang làm'], ['', 'Duyệt', 'Người có Quyền duyệt chủ đề'], ['', 'Hiệu lực', '00:00 01/02/2027'], ['', 'Hết hiệu lực', 'Về chủ đề mặc định']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('palette')}Bảng màu · kiểm tương phản AA</h2><span class="sp"></span>${cst('bad', 'x', '1 cặp chưa đạt')}</div>
        ${palTable(1)}
        <div class="pn-f">${I('info', 's16')}<span>Mọi cặp chữ trên nền phải từ 4,5:1 · trạng thái tiền luôn có chữ và icon · Thành viên tắt được chủ đề trong Giao diện</span></div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Xem trước</h2><span class="sp"></span><span class="seg2"><span class="on">${I('phone')}</span><span>${I('device')}</span></span></div>
        <div class="pn-b v4-stage">${prevCard(1)}</div>
        <div class="pn-f">${I('alert', 's16')}<span style="color:var(--df)">Chữ trắng trên nút vàng 2,10:1</span></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('cal')}Kỳ hiệu lực</h2></div><div class="pn-b"><div class="v-g2">
        ${inp('Từ', '<span class="tx">00:00 01/02/2027</span>', 'ok')}
        ${inp('Đến trước', '<span class="tx">00:00 15/02/2027</span>', 'ok')}
      </div><p class="mute" style="font-size:13px;margin-top:8px">14 ngày · app và web · không trùng chủ đề khác</p></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}1 cặp màu chưa đạt AA · chưa gửi duyệt được</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;
  const v04c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Tết Đinh Mùi 2027 <span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('cal')}00:00 01/02/2027 → trước 00:00 15/02/2027</span><span>${I('send')}Khoa Lê gửi 16:05</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('eye')}Xem trước toàn màn</a></div></div>
  ${flow([['done', 'Soạn · Khoa Lê', 'Admin vận hành · 16/12 16:05'], ['now', 'Duyệt · Bạn', 'Có Quyền duyệt chủ đề'], ['', 'Hiệu lực', '00:00 01/02/2027'], ['', 'Hết hiệu lực', 'Về chủ đề mặc định']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>So sánh</h2><span class="sp"></span><span class="seg2"><span class="on">${I('phone')}Điện thoại</span><span>${I('device')}Máy tính</span></span></div>
      <div class="pn-b v4-cmp">
        <div><p class="v4-cap">Mặc định</p>${prevCard(0, 'th-default')}</div>
        <div><p class="v4-cap">Tết Đinh Mùi 2027</p>${prevCard(0)}</div>
      </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span>${cst('ok', 'check', 'Đạt')}</div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>9/9 cặp màu đạt AA<small>Cặp thấp: 5,55:1 · trạng thái lỗi trên nền lỗi</small></span></li>
          <li>${I('check')}<span>Trạng thái tiền có chữ và icon<small>Nghĩa không phụ thuộc màu</small></span></li>
          <li>${I('check')}<span>Không trùng Kỳ hiệu lực chủ đề khác</span></li>
          <li>${I('check')}<span>Thành viên tắt được trong Giao diện</span></li>
        </ul></div></section>
      <section class="pn"><div class="pn-h"><h2>Đổi so với lần gửi trước</h2></div><div class="pn-b">
        <dl class="kv"><dt>Nút chính</dt><dd><span class="v-rw">${sw('--deco-b', 'Vàng')}<span class="mono">#E5A90E</span>${I('arrow', 's16')}${sw('--btn', 'Đỏ đô')}<span class="mono">#7E1420</span></span></dd><dt>Tương phản</dt><dd class="num">2,10:1 → 10,46:1</dd></dl></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Bạn không soạn chủ đề này nên duyệt được · duyệt xong ghi Nhật ký</span><a class="btn danger" href="#">${I('back')}Trả lại kèm góp ý…</a><a class="btn" href="#V04">${I('check')}Duyệt</a></div>`;
  out.push({
    id: 'V04', html: screen('V04', 'Banner & chủ đề theo dịp', 'FR-63, memlog chủ đề theo dịp · banner Đăng nhập', 'Banner có vị trí (Trang chủ banner lớn, ô nhỏ, Đăng nhập) và khung giờ; banner Nhà bán trả phí luôn mang nhãn "Được tài trợ". Chủ đề theo dịp đổi toàn bộ bảng màu: Admin vận hành soạn, đặt Kỳ hiệu lực, xem trước; mọi cặp màu phải đạt AA mới gửi duyệt; người có Quyền duyệt chủ đề (mặc định Owner, khác người soạn) duyệt.',
      frame({ cap: ['MT·a', 'Danh sách banner theo vị trí'], url: 'hien-thi/banner', role: 'AV', active: 'V04', crumbs: ['Hiển thị trên app', 'Banner & chủ đề'], body: v04a })
      + frame({ cap: ['MT·b', 'Khoa soạn chủ đề Tết · nút vàng chưa đạt AA'], url: 'hien-thi/chu-de/tet-2027/soan', role: 'AV', active: 'V04', crumbs: ['Hiển thị trên app', 'Chủ đề theo dịp', 'Tết Đinh Mùi 2027'], body: v04b, id: 'V04-chu-de' })
      + frame({ cap: ['MT·c', 'Phong (có Quyền duyệt chủ đề) duyệt bản đã sửa'], url: 'hien-thi/chu-de/tet-2027/duyet', role: 'OW', active: 'V04', crumbs: ['Hiển thị trên app', 'Chủ đề theo dịp', 'Tết Đinh Mùi 2027'], body: v04c, id: 'V04-duyet' }),
      scope('V04', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .kpi .v small{font-size:14px;font-weight:400}
& .pn-b .kv{grid-template-columns:96px minmax(0,1fr)}
& .v4-sw{display:inline-block;width:28px;height:20px;border-radius:5px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);flex:none}
& tr.v4-bad td{background:var(--db)}
& .v4-stage{background:var(--field);display:flex;justify-content:center;padding:20px}
& .v4-cmp{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--field);padding:20px}
& .v4-cap{font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:8px}
& .v4-app{width:300px;max-width:100%;background:var(--canvas);color:var(--ink);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 1px 3px rgba(0,0,0,.08);font-size:13px;margin:0 auto}
& .v4-top{display:flex;align-items:center;gap:8px}
& .v4-top img{height:26px}
& .v4-top .sp{flex:1}
& .v4-pill{background:var(--base);border-radius:8px;padding:4px 8px;font-size:12px;font-weight:600;color:var(--ink)}
& .v4-deco{display:flex;gap:4px;height:4px}
& .v4-deco i{flex:1;border-radius:2px;background:var(--deco-a)}
& .v4-deco i+i{background:var(--deco-b)}
& .v4-prd{display:flex;gap:10px;align-items:flex-start;background:var(--base);border-radius:10px;padding:10px}
& .v4-prd b{font-weight:600;display:block;line-height:1.3}
& .v4-s{display:block;color:var(--ink2);font-size:12px}
& .v4-s b{display:inline;color:var(--ink)}
& .v4-m{display:inline-block;color:var(--money);background:var(--mtint);font-weight:600;border-radius:4px;padding:0 4px;margin:2px 0}
& .v4-st{display:flex;gap:6px;flex-wrap:wrap}
& .v4-st span{display:inline-flex;align-items:center;gap:4px;border-radius:6px;padding:2px 6px;font-size:12px;font-weight:600}
& .v4-ok{background:var(--ob);color:var(--of)}
& .v4-w{background:var(--pb);color:var(--pf)}
& .v4-btn{display:flex;align-items:center;justify-content:center;height:40px;border-radius:10px;background:var(--btn);color:var(--on);font-weight:600}
& .v4-btn.bad{background:var(--deco-b);box-shadow:0 0 0 2px var(--canvas),0 0 0 4px var(--df)}
& .v4-lk{color:var(--link);font-weight:600;text-align:center}
`))
  });

  // =====================================================================
  // V05 · Trang tĩnh & FAQ
  // =====================================================================
  const v05tabs = on => `<nav class="utabs"><a${on === 0 ? ' class="on"' : ''} href="#V05">Trang tĩnh <span class="n">5</span></a><a${on === 1 ? ' class="on"' : ''} href="#V05">FAQ <span class="n">34</span></a></nav>`;
  const pages = [
    ['Giới thiệu', '/gioi-thieu', 'Không theo phiên bản', 'Sửa 02/11 · Khoa Lê', '', '<span class="mute">Không</span>', cst('ok', 'check', 'Đang hiện')],
    ['Điều khoản sử dụng', '/dieu-khoan', 'v3 · từ 01/09/2026', 'v4 nháp · Khoa Lê sửa 14:10', 'v4', `<span class="nw">${I('retry', 's16')} Bắt buộc</span>`, cst('wait', 'edit', 'Có bản nháp')],
    ['Chính sách hoàn tiền', '/chinh-sach-hoan-tien', 'Không theo phiên bản', 'Ngọc Phạm soạn nháp 11:30', 'btv', '<span class="mute">Không</span>', cst('wait', 'clock', 'Chờ duyệt')],
    ['Chính sách dữ liệu', '/chinh-sach-du-lieu', 'v2 · từ 15/06/2026', '—', '', `<span class="nw">${I('retry', 's16')} Bắt buộc</span>`, cst('ok', 'check', 'Đang hiện')],
    ['Thông tin chủ thể vận hành', '/chu-the-van-hanh', 'Không theo phiên bản', 'Còn 2 giá trị giữ chỗ', 'ph', '<span class="mute">Không</span>', cst('bad', 'alert', 'Thiếu thông tin')],
  ];
  const v05tr = pages.map(p => `<tr>
<td><a class="lk nm" href="${p[4] === 'v4' ? '#V05-dang' : p[4] === 'ph' ? '#V05-chu-the' : '#'}">${p[0]}</a><span class="s2 mono">mualavui.vn${p[1]}</span></td>
<td><span class="nw">${p[2]}</span><span class="s2 nw">${p[3]}</span></td>
<td>${p[5]}</td>
<td>${p[6]}${p[4] === 'v4' ? '<span class="s2"><a class="lk" href="#V05-dang">Mở bản nháp v4</a></span>' : p[4] === 'btv' ? '<span class="s2"><a class="lk" href="#">Xem, duyệt</a></span>' : p[4] === 'ph' ? '<span class="s2"><a class="lk" href="#V05-chu-the">Bổ sung</a></span>' : ''}</td></tr>`).join('');
  const faq = [['Hoàn tiền là gì', 6], ['Đơn hàng và ghi nhận', 8], ['Chi trả', 7], ['Tài khoản nhận tiền', 4], ['Giới thiệu bạn bè', 4], ['Bán hàng cùng Mualavui', 5]];
  const v05a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trang tĩnh & FAQ</h1>
    <p class="sub"><span>${I('doc')}5 trang · 34 câu hỏi</span><span>${I('retry')}Điều khoản và Chính sách dữ liệu có phiên bản</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('plus')}Thêm câu hỏi</a></div></div>
  ${v05tabs(0)}
  <div class="g-2-1">
    <section class="pn">
      <table class="tb">
        <thead><tr><th>Trang</th><th>Bản đang hiện · lần sửa cuối</th><th>Đồng ý lại</th><th>Trạng thái</th></tr></thead>
        <tbody>${v05tr}</tbody>
      </table>
      <div class="pn-f">${I('info', 's16')}<span>Đăng bản mới Điều khoản hoặc Chính sách dữ liệu: mọi Thành viên đồng ý lại ở lần truy cập kế</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('help')}FAQ theo nhóm</h2><span class="sp"></span><a class="more" href="#">Sắp xếp</a></div><div class="pn-b"><div class="v-lst">
        ${faq.map(f => `<div>${I('menu')}<span class="v-t"><b>${f[0]}</b></span><span class="num mute">${f[1]}</span></div>`).join('')}
      </div></div>
      <div class="pn-f">${I('inbox', 's16')}<span>1 câu hỏi Biên tập viên soạn chờ duyệt</span></div></section>
    </div>
  </div>
</div>`;
  const v05edit = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Điều khoản sử dụng <span class="cst">${I('edit')}Nháp v4</span></h1>
    <p class="sub"><span class="mono">mualavui.vn/dieu-khoan</span><span>${I('user')}Khoa Lê sửa 14:10</span><span>${I('doc')}Bản đang hiện v3 · từ 01/09/2026</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('eye')}Xem trước</a><a class="btn" href="#V05-dang">${I('send')}Đăng v4</a></div></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Khác biệt v3 → v4</h2><span class="sp"></span><span class="mute">3 mục đổi</span></div><div class="pn-b v5-doc">
      <p class="v5-h">5. Thu hồi khoản đã chi</p>
      <p>Khi Nhà bán hủy hoặc trả hàng sau khi khoản hoàn tiền đã được chi, Mualavui ghi Điều chỉnh âm vào Sổ hoàn tiền. <ins>Khoản âm được trừ vào lần chi kế; quá 90 ngày chưa bù đủ, Thành viên có nghĩa vụ hoàn trả.</ins></p>
      <p class="v5-h">6. Khi Chương trình đổi Quyền hoàn tiền, Tạm dừng hoặc Đóng</p>
      <p>Đơn đã ghi nhận giữ Bút toán theo Chính sách tại thời điểm đặt. <del>Mualavui có thể điều chỉnh không báo trước.</del> <ins>Bút toán chưa khả dụng bị hủy được báo cho Thành viên kèm lý do.</ins></p>
      <p class="v5-h">7. Tài khoản nhận tiền <span class="v5-new">Mục mới</span></p>
      <p><ins>Thành viên chịu trách nhiệm về thông tin Tài khoản nhận tiền đã khai. Đổi tài khoản sau thời điểm chốt Kỳ chi trả thì áp từ kỳ sau.</ins></p>
    </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Nội dung bắt buộc</h2><span class="sp"></span>${cst('ok', 'check', '3/3')}</div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Nghĩa vụ hoàn trả khoản thu hồi sau khi chi<small>Mục 5</small></span></li>
          <li>${I('check')}<span>Hệ quả khi Chương trình đổi Quyền hoàn tiền, Tạm dừng, Đóng<small>Mục 6</small></span></li>
          <li>${I('check')}<span>Trách nhiệm với Tài khoản nhận tiền<small>Mục 7</small></span></li>
        </ul></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Phiên bản</h2></div>
        <div class="arow">${I('edit')}<div class="t">v4 · nháp<small>Khoa Lê · 16/12 14:10</small></div></div>
        <div class="arow i">${I('check')}<div class="t">v3 · đang hiện<small>Khoa Lê đăng · 01/09/2026</small></div></div>
        <div class="arow i">${I('history')}<div class="t">v2<small>01/06/2026</small></div></div>
        <div class="arow i">${I('history')}<div class="t">v1<small>15/03/2026</small></div></div></section>
    </div>
  </div>
</div>`;
  const v05dlg = v05edit + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Đăng phiên bản mới">
  <div class="dlg-h"><h2>${I('send')}Đăng Điều khoản v4?</h2><a class="icbtn" href="#V05" aria-label="Đóng">${I('close')}</a></div>
  <dl class="kv"><dt>Hiệu lực</dt><dd>Ngay khi đăng · 16/12 15:20</dd><dt>Thành viên</dt><dd>Mọi Thành viên đồng ý lại ở lần truy cập kế</dd><dt>Nếu từ chối</dt><dd>Tài khoản chuyển chế độ chỉ xem; Số dư khả dụng vẫn được chi bằng Yêu cầu chi trả cuối</dd><dt>Bản v3</dt><dd>Lưu lại, xem được trong lịch sử phiên bản</dd></dl>
  <div class="cfld" style="margin-top:14px"><label>Tóm tắt thay đổi · Thành viên thấy khi đồng ý lại</label><span class="cin ta focus"><span class="tx">Bổ sung nghĩa vụ hoàn trả khoản thu hồi (mục 5), cách xử lý khi Chương trình dừng (mục 6) và trách nhiệm với Tài khoản nhận tiền (mục 7).</span></span></div>
  <div class="btns2"><span class="mute">${I('history', 's16')}Ghi Nhật ký</span><a class="btn sec" href="#V05">Chưa đăng</a><a class="btn" href="#V05">Đăng v4</a></div>
</div>`;
  const v05op = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Thông tin chủ thể vận hành <span class="cst bad">${I('alert')}Thiếu thông tin</span></h1>
    <p class="sub"><span class="mono">mualavui.vn/chu-the-van-hanh</span><span>${I('link')}Liên kết ở chân trang app và web</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('eye')}Xem trước</a></div></div>
  <div class="cn w">${I('alert')}<div class="t"><b>Còn 2 giá trị giữ chỗ.</b> Hình thức pháp lý chưa chốt (PRD §13 Q3) nên tên pháp nhân và mã số thuế chưa có.</div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('case')}Chủ hệ thống</h2></div><div class="pn-b"><div class="v-g2">
        ${inp('Tên', '<span class="tx">[Tên pháp nhân]</span>', 'warn', '<span class="h warn">Giá trị giữ chỗ</span>')}
        ${sel('Hình thức pháp lý', null, 'warn', '<span class="h warn">Chờ chốt hình thức pháp lý</span>')}
        ${inp('Mã số thuế', '<span class="tx mono">[Mã số thuế]</span>', 'warn', '<span class="h warn">Giá trị giữ chỗ</span>')}
        ${inp('Địa chỉ', '<span class="tx">Tầng 5, 12 Nguyễn Văn Bảo, Gò Vấp, TP.HCM</span>', 'ok')}
        ${inp('Điện thoại', '<span class="tx num">028 7300 1234</span>', 'ok')}
        ${inp('Email liên hệ', '<span class="tx">lienhe@mualavui.vn</span>', 'ok')}
      </div></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Đầu mối bảo vệ dữ liệu cá nhân</h2></div><div class="pn-b"><div class="v-g3">
        ${inp('Họ tên hoặc bộ phận', '<span class="tx">Bộ phận Bảo vệ dữ liệu</span>', 'ok')}
        ${inp('Email', '<span class="tx">dulieu@mualavui.vn</span>', 'ok')}
        ${inp('Điện thoại', '<span class="tx num">028 7300 1235</span>', 'ok')}
      </div></div></section>
    </div>
    <section class="pn"><div class="pn-h"><h2>Xem trước</h2><span class="sp"></span><span class="mute">mualavui.vn</span></div><div class="pn-b v5-prev">
      <b class="v5-t">Thông tin chủ thể vận hành</b>
      <dl class="kv"><dt>Tên</dt><dd class="v5-ph">[Tên pháp nhân]</dd><dt>Hình thức</dt><dd class="v5-ph">Chưa có</dd><dt>Mã số thuế</dt><dd class="v5-ph">[Mã số thuế]</dd><dt>Địa chỉ</dt><dd>Tầng 5, 12 Nguyễn Văn Bảo, Gò Vấp, TP.HCM</dd><dt>Liên hệ</dt><dd>028 7300 1234 · lienhe@mualavui.vn</dd><dt>Bảo vệ dữ liệu</dt><dd>dulieu@mualavui.vn · 028 7300 1235</dd></dl>
    </div></section>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Còn 3 trường chờ chốt · đăng được khi đủ</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">Đăng</a></div>`;
  out.push({
    id: 'V05', html: screen('V05', 'Trang tĩnh & FAQ', 'FR-63, FR-1, FR-4, §7, extract S-B5', 'Khoa quản các trang tĩnh và FAQ; Biên tập viên soạn nháp để Khoa duyệt. Điều khoản và Chính sách dữ liệu có phiên bản: đăng bản mới thì mọi Thành viên phải đồng ý lại ở lần truy cập kế. Trang chủ thể vận hành chưa đăng được khi còn giá trị giữ chỗ.',
      frame({ cap: ['MT·a', 'Danh sách trang và FAQ'], url: 'hien-thi/trang-tinh', role: 'AV', active: 'V05', crumbs: ['Hiển thị trên app', 'Trang tĩnh & FAQ'], body: v05a })
      + frame({ cap: ['MT·b', 'Đăng Điều khoản v4 · Thành viên phải đồng ý lại'], url: 'hien-thi/trang-tinh/dieu-khoan/v4', role: 'AV', active: 'V05', crumbs: ['Hiển thị trên app', 'Trang tĩnh & FAQ', 'Điều khoản sử dụng'], body: v05dlg, id: 'V05-dang' })
      + frame({ cap: ['MT·c', 'Thông tin chủ thể vận hành · còn giá trị giữ chỗ'], url: 'hien-thi/trang-tinh/chu-the-van-hanh', role: 'AV', active: 'V05', crumbs: ['Hiển thị trên app', 'Trang tĩnh & FAQ', 'Chủ thể vận hành'], body: v05op, id: 'V05-chu-the' }),
      scope('V05', BASE + `
& .tb td,& .tb th{padding-left:10px;padding-right:10px}
& .v5-doc{display:flex;flex-direction:column;gap:10px;line-height:1.6}
& .v5-doc .v5-h{font-weight:600;margin-top:6px;display:flex;align-items:center;gap:8px}
& .v5-doc .v5-h:first-child{margin-top:0}
& .v5-doc ins{text-decoration:none;background:var(--ob);color:var(--ink);border-radius:3px;padding:0 2px;box-shadow:inset 0 -2px 0 var(--of)}
& .v5-doc del{color:var(--df);background:var(--db);border-radius:3px;padding:0 2px}
& .v5-new{font-size:12px;font-weight:600;height:20px;padding:0 6px;border-radius:4px;display:inline-flex;align-items:center;background:var(--ob);color:var(--of)}
& .v5-prev{background:var(--base);border-radius:0 0 12px 12px}
& .v5-prev .v5-t{display:block;font-size:16px;font-weight:600;margin-bottom:12px}
& .v5-prev .kv{grid-template-columns:110px minmax(0,1fr)}
& .v5-ph{color:var(--pf)}
`))
  });

  return out;
};
