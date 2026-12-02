// Màn CMS nhóm Y · Chính sách — Y01, Y02, Y03, Y04, Y05, Y07.
// Dữ liệu mẫu theo UJ-7 (PRD L157–166), FR-31…FR-37, FR-94; extract-cms.md Khu vực F.
// Mã phiên bản: HT = Chính sách hoàn tiền, KM = Thưởng khuyến mại, GT = giới thiệu, PH = phí, TH = thuế.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  const scope = (id, css) => css.replace(/&/g, '#' + id);

  // ---------- CSS dùng chung cho nhóm Y (mỗi màn tự gắn tiền tố #MÃ) ----------
  const BASE = `
& .tg{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:6px;background:var(--field);font-size:13px;white-space:nowrap}
& .tg small{color:var(--ink2);font-size:13px}
& .tg b{font-weight:600}
& .tg.d{background:var(--db);color:var(--df)}
& .tg.d small{color:var(--df)}
& .tgs{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}
& .flg.ok{color:var(--of)}
& .cin.warn{box-shadow:inset 0 0 0 1.5px var(--pf)}
& .cin.warn svg{color:var(--pf)}
& .cfld .h.warn{color:var(--pf)}
& .cin.ta{height:auto;min-height:76px;align-items:flex-start;padding:8px 10px}
& .cin.ta .tx{white-space:normal}
& .cin .u{color:var(--ink2);font-weight:600}
& .fg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px}
& .fg3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 16px}
& .fg4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 16px}
& .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
& .shd{font-size:13px;font-weight:600;color:var(--ink2);margin:18px 0 10px;padding-top:16px;border-top:1px solid var(--hair)}
& .shd:first-child{margin-top:0;padding-top:0;border-top:0}
& .neg{color:var(--df)}
& .pos{color:var(--of)}
& .tb .s2.w{color:var(--pf)}
& .kpi .d b{color:var(--ink);font-weight:600}
& .cbl{display:flex;align-items:center;gap:10px;min-height:36px}
& .ex{background:var(--base);border-radius:8px;padding:10px 12px;font-size:13px;display:flex;flex-direction:column;gap:2px;color:var(--ink2)}
& .ex b{color:var(--ink);font-weight:600}
& .rl{display:flex;flex-direction:column;gap:10px}
& .rl li{display:flex;gap:10px;align-items:flex-start}
& .rl li>svg{width:18px;height:18px;color:var(--ink2);margin-top:1px;flex:none}
& .rl li small{display:block;font-size:13px;color:var(--ink2)}
& .lg{display:inline-flex;align-items:center;gap:6px 14px;font-size:13px;color:var(--ink2);flex-wrap:wrap}
& .lg span{display:inline-flex;align-items:center;gap:6px}
& .lg i{width:16px;height:10px;border-radius:3px;display:inline-block}
& .lg i.ok,& .gb.ok{background:var(--ob);box-shadow:inset 0 0 0 1px var(--of)}
& .lg i.sch,& .gb.sch{background:var(--ib);box-shadow:inset 0 0 0 1px var(--inf)}
& .lg i.dr,& .gb.dr{background:var(--canvas);box-shadow:inset 0 0 0 1.5px var(--ink2)}
& .lg i.end,& .gb.end{background:var(--field);box-shadow:inset 0 0 0 1px var(--hair)}
& .meter{height:12px;border-radius:6px;background:var(--field);overflow:hidden}
& .meter i{display:block;height:100%;background:var(--primary);border-radius:6px}
& .mlab{display:flex;justify-content:space-between;font-size:13px;color:var(--ink2);margin-top:6px}
& .dlg .kv{grid-template-columns:150px minmax(0,1fr);margin-bottom:16px}
& .dlg>.cfld{margin-bottom:20px}
& .cfld .seg2{align-self:flex-start}
`;

  // ---------- Trợ giúp ----------
  const ST = {
    draft: `<span class="cst">${I('edit')}Nháp</span>`,
    wait: `<span class="cst wait">${I('clock')}Chờ duyệt</span>`,
    sch: `<span class="cst info">${I('cal')}Đã lên lịch</span>`,
    live: `<span class="cst ok">${I('check')}Đang hiệu lực</span>`,
    end: `<span class="cst">${I('history')}Hết hiệu lực</span>`,
    ret: `<span class="cst bad">${I('back')}Bị trả lại</span>`,
  };
  const tg = (k, v, d) => `<span class="tg${d ? ' d' : ''}"><small>${k}</small><b>${v}</b></span>`;
  const sel = (label, val, cls = '', hint = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${val === null ? '<span class="ph2">Tất cả</span>' : `<span class="tx">${val}</span>`}${I('chev-d')}</span>${hint}</div>`;
  const inp = (label, val, cls = '', hint = '', icon = '') => `<div class="cfld"><label>${label}</label><span class="cin${cls ? ' ' + cls : ''}">${icon ? I(icon) : ''}${val}</span>${hint}</div>`;
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s${s[0] ? ' ' + s[0] : ''}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;

  // =====================================================================
  // Y01 · Chính sách — 5 loại + dòng thời gian phiên bản
  // =====================================================================
  // Trục: 01/11/2026 → 01/02/2027 = 92 ngày. 11/11 = 10.87% · 03/12 = 34.78% · 12/12 = 44.57% · 24/12 = 57.61%
  const verRows = [
    ['sel', 'Kỳ 12.12', 'HT-09 · 1 quy tắc', 'Lớp theo kỳ', '12/12 00:00 → 13/12 00:00', ST.draft, 'Quân Đỗ', 'Chưa gửi duyệt', '03/12 10:42', `<a class="btn sm" href="#Y02">${I('edit')}Soạn tiếp</a>`],
    ['', 'Kỳ Giáng sinh', 'HT-08 · 2 quy tắc', 'Lớp theo kỳ', '24/12 00:00 → 26/12 00:00', ST.sch, 'Quân Đỗ', 'Phong Trần', '01/12 16:20', `<a class="btn sm sec" href="#">Mở</a>`],
    ['', 'Lớp nền v3', 'HT-07 · 9 quy tắc', 'Lớp nền', 'Từ 01/01/2027 00:00', `${ST.ret}<span class="s2">Thiếu mô phỏng đơn thật</span>`, 'Quân Đỗ', 'Trả lại: Phong Trần', '28/11 17:05', `<a class="btn sm sec" href="#">Sửa, gửi lại</a>`],
    ['', 'Kỳ 11.11', 'HT-06 · 2 quy tắc', 'Lớp theo kỳ', '11/11 00:00 → 12/11 00:00', ST.end, 'Quân Đỗ', 'Phong Trần', '12/11 00:00', `<a class="btn sm sec" href="#">Tạo bản sao</a>`],
    ['', 'Lớp nền v2', 'HT-05 · 8 quy tắc', 'Lớp nền', 'Từ 01/10/2026 00:00', ST.live, 'Quân Đỗ', 'Phong Trần', '24/09 10:12', `<a class="btn sm sec" href="#">Mở</a>`],
    ['', 'Lớp nền v1', 'HT-04 · 6 quy tắc', 'Lớp nền', '01/06 → 01/10/2026', ST.end, 'Quân Đỗ', 'Phong Trần', '01/10 00:00', `<a class="btn sm sec" href="#">Mở</a>`],
  ].map(r => `<tr class="${r[0]}"><td><span class="nm">${r[1]}</span><span class="s2 mono">${r[2]}</span></td><td class="nw">${r[3]}</td><td class="nw num">${r[4]}</td><td>${r[5]}</td><td><span class="nm" style="font-weight:400">${r[6]}</span><span class="s2">${/:/.test(r[7]) || r[7].startsWith('Chưa') ? r[7] : 'Duyệt: ' + r[7]}</span></td><td class="nw num">${r[8]}</td><td class="w0">${r[9]}</td></tr>`).join('');

  out.push({
    id: 'Y01', html: screen('Y01', 'Chính sách', 'FR-31…FR-37, FR-94, FR-96, UJ-7 bước 1', 'Quân (Quản lý chính sách) mở danh sách sáng 03/12 trước khi soạn đợt 12.12. Mỗi loại có hai lớp: lớp nền và lớp theo kỳ; dòng thời gian cho thấy lớp nào chạy lúc nào.',
      frame({
        cap: ['MT·a', 'Chính sách hoàn tiền · 03/12/2026'], url: 'chinh-sach?loai=hoan-tien', role: 'QC', active: 'Y01', crumbs: ['Chính sách', 'Chính sách hoàn tiền'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách</h1><p class="sub"><span>${I('cal')}Thứ Năm, 03/12/2026</span><span>${I('clock')}Kỳ hiệu lực tính theo giờ Việt Nam</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y03">${I('chart')}Mô phỏng</a><a class="btn" href="#Y02">${I('plus')}Phiên bản mới</a></div></div>

  <div class="ty">
    <a class="kpi hi" href="#Y01"><span class="l">${I('percent')}Chính sách hoàn tiền</span><div class="v">Lớp nền v2</div><div class="d">Đang hiệu lực · <b>1 Nháp</b> · 1 Đã lên lịch</div></a>
    <a class="kpi" href="#Y05"><span class="l">${I('gift')}Thưởng khuyến mại</span><div class="v">Không có đợt chạy</div><div class="d"><b>1 Nháp</b> · Thưởng 12.12</div></a>
    <a class="kpi" href="#Y06"><span class="l">${I('users')}Chính sách giới thiệu</span><div class="v">v3</div><div class="d">Đang hiệu lực · không có bản chờ</div></a>
    <a class="kpi" href="#Y07"><span class="l">${I('receipt')}Chính sách phí</span><div class="v">v2</div><div class="d">Đang hiệu lực · <b>1 Nháp</b> tăng Phí</div></a>
    <div class="kpi lk0"><span class="l">${I('lock')}Chính sách thuế</span><div class="v">v1</div><div class="d">Kế toán soạn · bạn không có Quyền mở</div></div>
  </div>

  <section class="pn"><div class="pn-h"><h2>${I('percent')}Chính sách hoàn tiền</h2><span class="mute">11/2026 – 01/2027</span><span class="sp"></span>
      <span class="lg"><span><i class="ok"></i>Đang hiệu lực</span><span><i class="sch"></i>Đã lên lịch</span><span><i class="dr"></i>Nháp</span><span><i class="end"></i>Hết hiệu lực</span></span></div>
    <div class="pn-b"><div class="gt">
      <div></div><div class="gt-ax"><span>Tháng 11</span><span>Tháng 12</span><span>Tháng 1/2027</span></div>
      <div class="gt-l">Lớp nền<small>Một bản mỗi lúc</small></div>
      <div class="gt-t"><i class="ml" style="left:32.61%"></i><i class="ml" style="left:66.3%"></i>
        <span class="gb ok" style="left:0;right:0">${I('check')}Lớp nền v2 · HT-05 · từ 01/10/2026, không hạn</span><i class="now"></i></div>
      <div class="gt-l">Lớp theo kỳ<small>Thắng lớp nền</small></div>
      <div class="gt-t"><i class="ml" style="left:32.61%"></i><i class="ml" style="left:66.3%"></i>
        <span class="gb end sd" style="left:10.87%;width:1.09%"><span class="lb">11.11</span></span>
        <span class="gb dr sd" style="left:44.57%;width:1.09%"><span class="lb">12.12 · Nháp</span></span>
        <span class="gb sch sd" style="left:57.61%;width:2.17%"><span class="lb">Giáng sinh 24–25/12</span></span><i class="now"></i></div>
      <div></div><div class="gt-f"><span class="nowlb" style="left:34.78%">Hôm nay 03/12</span></div>
    </div></div>
  </section>

  <section class="pn"><div class="pn-h"><h2>Phiên bản</h2><span class="sp"></span><span class="fsel"><small>Lớp</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Trạng thái</small>Tất cả${I('chev-d')}</span></div>
    <table class="tb"><thead><tr><th>Phiên bản</th><th>Lớp</th><th>Kỳ hiệu lực</th><th>Trạng thái</th><th>Người soạn · duyệt</th><th>Cập nhật</th><th class="w0"></th></tr></thead>
      <tbody>${verRows}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Đã phê duyệt gồm Đã lên lịch, Đang hiệu lực, Hết hiệu lực · không sửa được, muốn đổi thì tạo phiên bản mới</span></div>
  </section>
</div>`
      }),
      scope('Y01', BASE + `
& .ty{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
& .ty .kpi{display:block;color:var(--ink);padding:14px 16px}
& .ty .kpi .l{font-size:13px;font-weight:600}
& .ty .kpi .l svg{width:16px;height:16px}
& .ty .kpi .v{font-size:18px;margin-top:6px}
& .ty .kpi.lk0{background:var(--base);box-shadow:inset 0 0 0 1px var(--hair)}
& .ty .kpi.lk0 .l,& .ty .kpi.lk0 .v{color:var(--ink2)}
& .gt{display:grid;grid-template-columns:132px minmax(0,1fr)}
& .gt-ax{display:grid;grid-template-columns:30fr 31fr 31fr;border-bottom:1px solid var(--hair)}
& .gt-ax span{font-size:13px;color:var(--ink2);padding:0 0 6px 8px;border-left:1px solid var(--hair)}
& .gt-l{display:flex;flex-direction:column;justify-content:center;height:60px;font-weight:600;border-bottom:1px solid var(--hair)}
& .gt-l small{font-size:13px;font-weight:400;color:var(--ink2)}
& .gt-t{position:relative;height:60px;border-bottom:1px solid var(--hair)}
& .gt-t .ml{position:absolute;top:0;bottom:0;width:1px;background:var(--hair)}
& .gt-t .now{position:absolute;top:0;bottom:0;left:34.78%;width:2px;background:var(--primary);z-index:2}
& .gb{position:absolute;top:16px;height:28px;border-radius:6px;display:flex;align-items:center;gap:6px;padding:0 10px;font-size:13px;font-weight:600;white-space:nowrap;color:var(--ink)}
& .gb svg{width:14px;height:14px;color:var(--of)}
& .gb.sd{padding:0;min-width:10px}
& .gb .lb{position:absolute;left:calc(100% + 6px);top:50%;transform:translateY(-50%);font-weight:600}
& .gt-f{position:relative;height:24px}
& .nowlb{position:absolute;top:4px;transform:translateX(-50%);font-size:13px;font-weight:600;color:var(--primary);white-space:nowrap}
`))
  });

  // =====================================================================
  // Y02 · Soạn Chính sách hoàn tiền (UJ-7) — 3 trạng thái
  // =====================================================================
  const RANK = ['Sản phẩm', 'Chương trình + Ngành hàng', 'Chương trình', 'Nhà bán + Ngành hàng', 'Ngành hàng', 'Nhà bán', 'Lĩnh vực', 'Mặc định'];
  function y02(v) {
    const r1 = v === 'c'
      ? `<tr><td class="w0 num">1</td><td><div class="tgs">${tg('Nhà bán', 'Shopee', 1)}${tg('Ngành hàng', 'Thời trang', 1)}</div></td><td><span class="nm">Cấp 4</span><span class="s2">Nhà bán + Ngành hàng</span></td><td class="r num"><b>80%</b></td><td><span class="flg d">${I('x')}Trùng cấp với quy tắc 2</span></td></tr>`
      : `<tr${v === 'a' ? ' class="sel"' : ''}><td class="w0 num">1</td><td><div class="tgs">${tg('Nhà bán', 'Shopee')}${tg('Ngành hàng', 'Thời trang')}</div></td><td><span class="nm">Cấp 4</span><span class="s2">Nhà bán + Ngành hàng</span></td><td class="r num"><b>80%</b></td><td><span class="flg ok">${I('check')}Trong dải 60–80%</span></td></tr>`;
    const r2 = v === 'b'
      ? `<tr class="sel"><td class="w0 num">2</td><td><div class="tgs">${tg('Sản phẩm', 'Áo khoác phao nữ dáng dài')}</div><span class="s2">Shopee · Thời trang</span></td><td><span class="nm">Cấp 1</span><span class="s2">Sản phẩm</span></td><td class="r num"><b>85%</b></td><td><span class="flg w">${I('alert')}Ngoài dải 60–80%</span></td></tr>`
      : v === 'c'
        ? `<tr class="sel"><td class="w0 num">2</td><td><div class="tgs">${tg('Nhà bán', 'Shopee', 1)}${tg('Ngành hàng', 'Thời trang', 1)}</div></td><td><span class="nm">Cấp 4</span><span class="s2">Nhà bán + Ngành hàng</span></td><td class="r num"><b>75%</b></td><td><span class="flg d">${I('x')}Trùng cấp với quy tắc 1</span></td></tr>`
        : '';
    const nRules = v === 'a' ? 1 : 2;
    const banner = v === 'b'
      ? `<div class="cn w">${I('alert')}<div class="t"><b>Quy tắc 2 · 85% ngoài dải tham chiếu 60–80%.</b> Chỉ cảnh báo, vẫn mô phỏng và gửi duyệt được.</div></div>`
      : v === 'c'
        ? `<div class="cn d">${I('x')}<div class="t"><b>Quy tắc 1 và 2 cùng cấp, cùng khớp đơn Thời trang Shopee.</b> Không phê duyệt được.</div><a class="btn sm sec" href="#">${I('trash')}Xóa quy tắc 2</a></div>`
        : '';
    // Khung sửa quy tắc
    let ed;
    if (v === 'a') ed = { n: 1, f: [null, 'Shopee', null, 'Thời trang', null, null], fc: ['', 'ok', '', 'ok', '', ''], rate: '80', rc: '', rh: `<span class="h ok">Trong dải tham chiếu 60–80%</span>`,
      ex: `<b>Đơn Thời trang trên Shopee</b><span>Đặt trong ngày 12/12 → <b>80%</b> · Kỳ 12.12 thắng lớp nền</span><span>Đặt 13/12 → 70% · lớp nền: Ngành hàng Thời trang đứng trước Nhà bán Shopee 65%</span>` };
    if (v === 'b') ed = { n: 2, f: [null, 'Shopee', null, null, 'Áo khoác phao nữ dáng dài', null], fc: ['', 'ok', '', '', 'ok', ''], rate: '85', rc: 'warn', rh: `<span class="h warn">Ngoài dải 60–80% · không chặn, người duyệt thấy cảnh báo</span>`,
      ex: `<b>Áo khoác phao nữ dáng dài</b><span>Đặt trong ngày 12/12 → <b>85%</b> · cấp Sản phẩm thắng quy tắc 1</span><span>Hoàn tiền cộng Thưởng giới thiệu vượt Hoa hồng thì bị cắt theo Trần tiền ghi mỗi đơn</span>` };
    if (v === 'c') ed = { n: 2, f: [null, 'Shopee', null, 'Thời trang', null, null], fc: ['', 'err', '', 'err', '', ''], rate: '75', rc: '', rh: '',
      ex: `<b>Đơn Thời trang Shopee 12/12: 80% hay 75%?</b><span>Sửa: xóa một quy tắc, đổi bộ chọn, hoặc thêm lọc Hành động chuyển đổi để tách cấp</span>` };
    const dims = ['Lĩnh vực', 'Nhà bán', 'Chương trình', 'Ngành hàng', 'Sản phẩm', 'Hành động chuyển đổi'];
    const edGrid = dims.map((d, i) => sel(d, ed.f[i], ed.fc[i])).join('');
    const rank = RANK.map((x, i) => {
      let cls = '', tag = '';
      if (i === 3) { cls = v === 'c' ? 'd' : 'on'; tag = v === 'c' ? 'Quy tắc 1, 2' : 'Quy tắc 1'; }
      if (i === 0 && v === 'b') { cls = 'on'; tag = 'Quy tắc 2'; }
      return `<li${cls ? ` class="${cls}"` : ''}><i>${i + 1}</i>${x}${tag ? `<span class="x">${tag}</span>` : ''}</li>`;
    }).join('');
    const checks = [
      `<li>${I('check')}<span>Không chồng Kỳ hiệu lực với lớp theo kỳ khác trên cùng bộ chọn<small>Kỳ Giáng sinh 24–25/12 khác ngày</small></span></li>`,
      `<li>${I('check')}<span>Bắt đầu sau thời điểm hiện tại<small>Còn 8 ngày 13 giờ · không hồi tố</small></span></li>`,
      v === 'c' ? `<li class="d">${I('x')}<span>Quy tắc 1 và 2 trùng cấp, cùng khớp một đơn<small>Không phê duyệt được</small></span></li>`
        : `<li>${I('check')}<span>Không có hai quy tắc cùng cấp khớp cùng đơn</span></li>`,
      v === 'b' ? `<li class="w">${I('alert')}<span>Quy tắc 2 · 85% ngoài dải 60–80%<small>Cảnh báo, không chặn</small></span></li>`
        : `<li>${I('check')}<span>Tỉ lệ chia trong dải tham chiếu 60–80%</span></li>`,
      `<li class="w">${I('clock')}<span>Chưa mô phỏng<small>Bắt buộc trước khi gửi duyệt</small></span></li>`,
    ].join('');
    const abar = v === 'c'
      ? `<div class="abar"><span class="note">${I('lock')}Sửa xung đột quy tắc trước khi mô phỏng</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a><a class="btn lock" aria-disabled="true">${I('chart')}Mô phỏng</a></div>`
      : `<div class="abar"><span class="note">${I('lock')}Gửi duyệt mở sau khi mô phỏng · bạn soạn bản này nên không duyệt được nó</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a><a class="btn" href="#Y03">${I('chart')}Mô phỏng</a></div>`;
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kỳ 12.12 ${ST.draft}</h1>
    <p class="sub"><span class="mono">HT-09</span><span>${I('percent')}Chính sách hoàn tiền</span><span>${I('layers')}Lớp theo kỳ</span><span>${I('user')}Bạn soạn · lưu 10:42</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y01">${I('history')}Dòng thời gian</a><a class="btn sec" href="#">${I('eye')}Xem lớp nền v2</a></div></div>
  ${flow([['now', 'Soạn · Bạn', 'Quản lý chính sách · đang soạn'], ['', 'Mô phỏng · Bạn', 'Bắt buộc trước khi gửi'], ['', 'Duyệt', 'Người có Quyền duyệt Chính sách'], ['', 'Hiệu lực', 'Hệ thống · 00:00 12/12'], ['', 'Về lớp nền', 'Hệ thống · 00:00 13/12']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Phiên bản</h2><span class="sp"></span><span class="tgl sm"></span><span>Công khai lịch cho Thành viên</span></div><div class="pn-b"><div class="fg3">
        <div class="cfld"><label>Lớp</label><span class="seg2"><span>Lớp nền</span><span class="on">Lớp theo kỳ</span></span></div>
        ${inp('Bắt đầu', '<span class="tx">12/12/2026 00:00</span>', '', '', 'cal')}
        ${inp('Kết thúc (không gồm)', '<span class="tx">13/12/2026 00:00</span>', '', '<span class="h">Kỳ 24 giờ · giờ Việt Nam</span>', 'cal')}
      </div></div></section>
      ${banner}
      <section class="pn"><div class="pn-h"><h2>Quy tắc</h2><span class="mute">${nRules} quy tắc</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm quy tắc</a></div>
        <table class="tb"><thead><tr><th class="w0">#</th><th>Bộ chọn</th><th>Cấp thắng</th><th class="r">Tỉ lệ chia</th><th>Kiểm tra</th></tr></thead>
          <tbody>${r1}${r2}<tr><td class="w0 mute">—</td><td colspan="4"><span class="nm">Quy tắc mặc định</span><span class="s2">Lớp theo kỳ không đặt · đơn không khớp quy tắc nào dùng lớp nền v2</span></td></tr></tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('edit')}Quy tắc ${ed.n}</h2><span class="mute">Bộ chọn 6 chiều · để trống là Tất cả</span><span class="sp"></span><a class="btn sm txt" href="#">${I('trash')}Xóa</a></div>
        <div class="pn-b"><div class="fg3">${edGrid}</div>
          ${v === 'c' ? `<p class="h" style="color:var(--df);font-size:13px;margin-top:8px;display:flex;gap:6px;align-items:center">${I('x', 's16')}Trùng bộ chọn với quy tắc 1: Nhà bán Shopee + Ngành hàng Thời trang, không lọc Hành động chuyển đổi</p>` : ''}
          <div class="rrow">${inp('Tỉ lệ chia', `<span class="tx num">${ed.rate}</span><span class="u">%</span>`, ed.rc, ed.rh)}<div class="ex">${ed.ex}</div></div>
        </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Thứ tự thắng</h2></div><div class="pn-b">
        <ol class="rank">${rank}</ol>
        <p class="mute" style="font-size:13px;margin-top:10px">Cùng cấp: quy tắc có lọc Hành động chuyển đổi thắng. Lớp theo kỳ thắng lớp nền khi có quy tắc khớp.</p>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b"><ul class="chk2">${checks}</ul></div></section>
      <section class="pn"><div class="pn-h"><h2>Đi cùng đợt 12.12</h2></div>
        <a class="qrow" href="#Y05"><span class="ic">${I('gift')}</span><span class="t"><b>Thưởng 12.12 · KM-03</b><small>+5.000đ/đơn · Nháp · duyệt riêng</small></span>${I('chev', 'chev')}</a></section>
    </div>
  </div>
</div>
${abar}`;
  }
  out.push({
    id: 'Y02', html: screen('Y02', 'Soạn Chính sách hoàn tiền', 'FR-31, FR-34, FR-37, UJ-7 bước 1', 'Quân tạo phiên bản lớp theo kỳ cho 12.12: Shopee + Thời trang 80% trong 24 giờ. Thứ tự thắng bên phải sáng đúng cấp của quy tắc đang sửa. Ngoài dải 60–80% chỉ cảnh báo; hai quy tắc cùng cấp chồng nhau thì chặn.',
      frame({ cap: ['MT·a', 'Quân soạn Kỳ 12.12 · 1 quy tắc 80%'], url: 'chinh-sach/hoan-tien/HT-09/soan', role: 'QC', active: 'Y02', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09'], body: y02('a') })
      + frame({ cap: ['MT·b', 'Thêm quy tắc Sản phẩm 85% · cảnh báo, không chặn'], url: 'chinh-sach/hoan-tien/HT-09/soan', role: 'QC', active: 'Y02', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09'], body: y02('b'), id: 'Y02-ngoai-dai' })
      + frame({ cap: ['MT·c', 'Hai quy tắc cùng cấp cùng khớp một đơn · chặn'], url: 'chinh-sach/hoan-tien/HT-09/soan', role: 'QC', active: 'Y02', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09'], body: y02('c'), id: 'Y02-trung-cap' }),
      scope('Y02', BASE + `
& .rrow{display:grid;grid-template-columns:200px minmax(0,1fr);gap:16px;margin-top:16px;padding-top:16px;border-top:1px solid var(--hair);align-items:start}
& .rank{display:flex;flex-direction:column;gap:2px}
& .rank li{display:flex;align-items:center;gap:10px;height:32px;padding:0 8px;border-radius:8px;color:var(--ink2)}
& .rank li i{font-style:normal;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--hair);display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;flex:none}
& .rank li .x{margin-left:auto;font-size:13px}
& .rank li.on{background:var(--ptint);color:var(--primary);font-weight:600}
& .rank li.on i{background:var(--primary);color:#fff;box-shadow:none}
& .rank li.d{background:var(--db);color:var(--df);font-weight:600}
& .rank li.d i{background:var(--df);color:#fff;box-shadow:none}
`))
  });

  // =====================================================================
  // Y03 · Mô phỏng — 3 đơn mẫu / đơn thật kỳ đã qua
  // =====================================================================
  function y03(v) {
    const real = v === 'b';
    const fbar = `<div class="fbar">
    <span class="seg2"><span${real ? '' : ' class="on"'}>${I('doc')}3 đơn mẫu</span><span${real ? ' class="on"' : ''}>${I('receipt')}Đơn thật kỳ đã qua</span></span>
    ${real ? `<span class="fsel on"><small>Kỳ</small>Đơn đặt 11/11/2026${I('chev-d')}</span>` : ''}
    <span class="fsel"><small>So với</small>Lớp nền v2${I('chev-d')}</span>
    <span class="fsel on"><small>Thưởng khuyến mại</small>Thưởng 12.12${I('chev-d')}</span>
    <span class="fsel"><small>Giới thiệu</small>v3${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">${real ? '2.460 đơn · chạy 11:02' : '3 đơn · chạy 10:58'}</span></div>`;
    const k = real
      ? [['Tiền ghi cho Thành viên', '43.866.000đ', '<b>+2.232.000đ</b> so với 41.634.000đ'], ['Thưởng giới thiệu', '1.150.000đ', '<b>−90.000đ</b> so với 1.240.000đ'], ['Chủ hệ thống giữ lại', '16.484.000đ', '<b>−2.142.000đ</b> so với 18.626.000đ'], ['Thưởng khuyến mại', '4.370.000đ', 'Chi phí riêng · 22% ngân sách']]
      : [['Tiền ghi cho Thành viên', '83.600đ', '<b>+8.500đ</b> so với 75.100đ'], ['Thưởng giới thiệu', '5.000đ', '<b>−2.500đ</b> so với 7.500đ · bị cắt theo Trần'], ['Chủ hệ thống giữ lại', '20.400đ', '<b>−6.000đ</b> so với 26.400đ'], ['Thưởng khuyến mại', '10.000đ', 'Chi phí riêng · ngân sách 20.000.000đ']];
    const kpis = `<div class="kpis" style="grid-template-columns:repeat(4,1fr)">${k.map((x, i) => `<div class="kpi${i === 2 ? ' hi' : ''}"><span class="l">${x[0]}</span><div class="v">${x[1]}</div><div class="d">${x[2]}</div></div>`).join('')}</div>`;
    const tbl = real
      ? `<section class="pn"><div class="pn-h"><h2>Theo quy tắc áp dụng</h2><span class="sp"></span><a class="more" href="#">${I('download', 's16')} Xuất CSV</a></div>
      <table class="tb"><thead><tr><th>Quy tắc áp</th><th class="r">Đơn</th><th class="r">Hoa hồng</th><th class="r">Tiền ghi cho Thành viên</th><th class="r">Thưởng giới thiệu</th><th class="r">Chủ hệ thống giữ lại</th><th class="r">Thưởng khuyến mại</th></tr></thead><tbody>
        <tr><td><span class="nm">Kỳ 12.12 · quy tắc 1 · 80%</span><span class="s2">Trước: lớp nền · Ngành hàng Thời trang 70%</span></td><td class="r num">930</td><td class="r num">22.320.000đ</td><td class="r num"><b>17.856.000đ</b><span class="s2">trước 15.624.000đ</span></td><td class="r num"><b>410.000đ</b><span class="s2 w">trước 500.000đ · cắt theo Trần</span></td><td class="r num"><b>4.054.000đ</b><span class="s2">trước 6.196.000đ</span></td><td class="r num"><b>4.370.000đ</b><span class="s2">874 đơn</span></td></tr>
        <tr><td><span class="nm">Lớp nền v2 · không đổi</span><span class="s2">Mọi quy tắc khác</span></td><td class="r num">1.530</td><td class="r num">39.180.000đ</td><td class="r num">26.010.000đ</td><td class="r num">740.000đ</td><td class="r num">12.430.000đ</td><td class="r mute">—</td></tr>
        <tr class="tot"><td>Tổng</td><td class="r num">2.460</td><td class="r num">61.500.000đ</td><td class="r num">43.866.000đ</td><td class="r num">1.150.000đ</td><td class="r num">16.484.000đ</td><td class="r num">4.370.000đ</td></tr>
      </tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Giữ lại sau Thưởng khuyến mại: <b style="color:var(--ink)">12.114.000đ</b> · trước 18.626.000đ</span></div></section>`
      : `<section class="pn"><div class="pn-h"><h2>Từng đơn mẫu</h2><span class="sp"></span><a class="more" href="#">${I('edit', 's16')} Sửa đơn mẫu</a></div>
      <table class="tb"><thead><tr><th>Đơn mẫu</th><th class="r">Hoa hồng</th><th class="r">Tỉ lệ chia</th><th class="r">Hoàn tiền đơn</th><th class="r">Thưởng giới thiệu</th><th class="r">Giữ lại</th><th class="r">Thưởng KM</th><th class="r">Giữ lại sau KM</th></tr></thead><tbody>
        <tr><td><span class="nm">1 · Áo khoác phao nữ dáng dài</span><span class="s2">Shopee · Thời trang · 890.000đ</span></td><td class="r num">60.000đ</td><td class="r num"><b>80%</b><span class="s2">trước 70%</span></td><td class="r num"><b>48.000đ</b><span class="s2">trước 42.000đ</span></td><td class="r mute">—</td><td class="r num"><b>12.000đ</b><span class="s2">trước 18.000đ</span></td><td class="r num">+5.000đ</td><td class="r num">7.000đ</td></tr>
        <tr><td><span class="nm">2 · Váy liền công sở</span><span class="s2">Shopee · Thời trang · 420.000đ · có người giới thiệu</span></td><td class="r num">25.000đ</td><td class="r num"><b>80%</b><span class="s2">trước 70%</span></td><td class="r num"><b>20.000đ</b><span class="s2">trước 17.500đ</span></td><td class="r num"><b>5.000đ</b><span class="s2 w">trước 7.500đ · bị cắt</span></td><td class="r num"><b>0đ</b><span class="s2">trước 0đ</span></td><td class="r num">+5.000đ</td><td class="r num neg">−5.000đ</td></tr>
        <tr><td><span class="nm">3 · Nồi chiên không dầu 5,5L</span><span class="s2">Shopee · Gia dụng · 1.290.000đ</span></td><td class="r num">24.000đ</td><td class="r num"><b>65%</b><span class="s2">Nhà bán Shopee</span></td><td class="r num">15.600đ</td><td class="r mute">—</td><td class="r num">8.400đ</td><td class="r mute">—</td><td class="r num">8.400đ</td></tr>
        <tr class="tot"><td>Tổng 3 đơn</td><td class="r num">109.000đ</td><td></td><td class="r num">83.600đ</td><td class="r num">5.000đ</td><td class="r num">20.400đ</td><td class="r num">10.000đ</td><td class="r num">10.400đ</td></tr>
      </tbody></table></section>`;
    const cut = real
      ? `<div class="arow">${I('alert')}<div class="t">Kỳ 12.12 quy tắc 1 (80%) + Giới thiệu v3 quy tắc (a) 20.000đ<small>41 đơn có Hoàn tiền cộng thưởng lớn hơn Hoa hồng · Thưởng giới thiệu bị cắt trước</small></div><span class="tm2">41 đơn</span></div>
        <div class="arow i">${I('check')}<div class="t">Quy tắc khác của Kỳ 12.12 và lớp nền v2<small>Không có tổ hợp mới vượt Hoa hồng</small></div><span class="tm2">0 đơn</span></div>`
      : `<div class="arow">${I('alert')}<div class="t">Đơn mẫu 2 · Kỳ 12.12 quy tắc 1 (80%) + Giới thiệu v3 quy tắc (a) 20.000đ<small>Hoàn 20.000đ + thưởng 20.000đ lớn hơn Hoa hồng 25.000đ · Thưởng giới thiệu cắt trước, còn 5.000đ</small></div><span class="tm2">1 đơn</span></div>`;
    const km = real
      ? `<dl class="kv num"><dt>Quy tắc</dt><dd>Thưởng 12.12 · +5.000đ/đơn</dd><dt>Đơn trong phạm vi</dt><dd>930</dd><dt>Đạt giá trị tối thiểu</dt><dd>905 · từ 150.000đ</dd><dt>Sau trần mỗi Thành viên</dt><dd>874 · trần 15.000đ</dd><hr><dt>Chi phí mô phỏng</dt><dd class="big">4.370.000đ</dd><dt>Tổng ngân sách</dt><dd>20.000.000đ · dùng 22%</dd></dl>`
      : `<dl class="kv num"><dt>Quy tắc</dt><dd>Thưởng 12.12 · +5.000đ/đơn</dd><dt>Đơn khớp</dt><dd>2/3 · đơn 3 ngoài phạm vi</dd><hr><dt>Chi phí mô phỏng</dt><dd class="big">10.000đ</dd><dt>Tổng ngân sách</dt><dd>20.000.000đ</dd><dt>Lưu ý</dt><dd>Đơn mẫu 2 có phần giữ lại âm −5.000đ</dd></dl>`;
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Mô phỏng Kỳ 12.12 <span class="cst info">${I('info')}Không sinh Bút toán thật</span></h1>
    <p class="sub"><span class="mono">HT-09</span><span>${I('percent')}Chính sách hoàn tiền · lớp theo kỳ</span><span>${I('swap')}So với Lớp nền v2</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y02">${I('back')}Về phiên bản</a><a class="btn sec" href="#">${I('retry')}Chạy lại</a></div></div>
  ${flow([['done', 'Soạn · Bạn', 'Quản lý chính sách · 10:42'], ['now', 'Mô phỏng · Bạn', real ? 'Lần chạy 2 · đơn thật' : 'Lần chạy 1 · đơn mẫu'], ['', 'Duyệt', 'Người có Quyền duyệt Chính sách'], ['', 'Hiệu lực', 'Hệ thống · 00:00 12/12']])}
  ${fbar}
  ${kpis}
  ${tbl}
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('alert')}Vượt Hoa hồng · cắt theo Trần tiền ghi mỗi đơn</h2></div>${cut}</section>
    <section class="pn"><div class="pn-h"><h2>${I('gift')}Thưởng khuyến mại · chi phí riêng</h2><span class="sp"></span><a class="more" href="#Y05">Mở</a></div><div class="pn-b">${km}</div>
      <div class="pn-f">${I('info', 's16')}<span>Ngoài Tỉ lệ chia, không chịu Trần · có thể làm phần giữ lại âm</span></div></section>
  </div>
</div>
<div class="abar"><span class="note">${I('link')}Gửi duyệt sẽ đính ${real ? '2 lần chạy' : 'lần chạy này'} vào yêu cầu duyệt</span><a class="btn sec" href="#">${I('download')}Tải kết quả</a><a class="btn" href="#Y04">${I('send')}Gửi duyệt</a></div>`;
  }
  out.push({
    id: 'Y03', html: screen('Y03', 'Mô phỏng Chính sách', 'FR-35, FR-32, FR-24, UJ-7 bước 2', 'Quân chạy Kỳ 12.12 trên 3 đơn mẫu, rồi trên đơn thật ngày 11/11. Số chính là chênh lệch so với phiên bản đang hiệu lực; Thưởng khuyến mại tách thành chi phí riêng kèm ngân sách.',
      frame({ cap: ['MT·a', '3 đơn mẫu · 10:58'], url: 'chinh-sach/hoan-tien/HT-09/mo-phong', role: 'QC', active: 'Y03', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09', 'Mô phỏng'], body: y03('a') })
      + frame({ cap: ['MT·b', 'Đơn thật ngày 11/11 · 2.460 đơn'], url: 'chinh-sach/hoan-tien/HT-09/mo-phong?nguon=11-11', role: 'QC', active: 'Y03', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09', 'Mô phỏng'], body: y03('b'), id: 'Y03-don-that' }),
      scope('Y03', BASE + `
& .kpi .v{font-size:22px}
& .arow .tm2{font-weight:600;color:var(--ink)}
`))
  });

  // =====================================================================
  // Y04 · Phê duyệt · Dừng khẩn cấp · Hủy lịch (Owner hoặc người có Quyền duyệt Chính sách)
  // =====================================================================
  const y04a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kỳ 12.12 ${ST.wait}</h1>
    <p class="sub"><span class="mono">HT-09</span><span>${I('percent')}Chính sách hoàn tiền · lớp theo kỳ</span><span>${I('send')}Quân Đỗ gửi 03/12 11:05</span><span>${I('cal')}Hiệu lực 00:00 12/12 → 00:00 13/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y03">${I('chart')}Mở mô phỏng</a><a class="btn sec" href="#Y01">${I('history')}Dòng thời gian</a></div></div>
  ${flow([['done', 'Soạn · Quân', 'Quản lý chính sách · 03/12 10:42'], ['done', 'Mô phỏng · Quân', '2 lần chạy · đã đính kèm'], ['now', 'Duyệt · Bạn', 'Người có Quyền duyệt Chính sách'], ['', 'Hiệu lực', 'Hệ thống · 00:00 12/12'], ['', 'Về lớp nền', 'Hệ thống · 00:00 13/12']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Khác biệt so với phiên bản đang hiệu lực</h2></div>
        <table class="tb"><thead><tr><th>Bộ chọn</th><th class="r">Lớp nền v2 · đang áp</th><th class="r">Kỳ 12.12</th><th class="r">Chênh</th></tr></thead><tbody>
          <tr class="sel"><td><div class="tgs">${tg('Nhà bán', 'Shopee')}${tg('Ngành hàng', 'Thời trang')}</div><span class="s2">Quy tắc mới · cấp 4 Nhà bán + Ngành hàng</span></td><td class="r num">70%<span class="s2">theo Ngành hàng Thời trang</span></td><td class="r num"><b>80%</b><span class="s2">trong dải 60–80%</span></td><td class="r num"><b>+10 điểm</b></td></tr>
          <tr><td><span class="nm" style="font-weight:400">Mọi bộ chọn khác</span><span class="s2">8 quy tắc lớp nền v2</span></td><td class="r">Như hiện tại</td><td class="r mute">Không đổi</td><td class="r mute">—</td></tr>
        </tbody></table>
        <div class="pn-f">${I('check', 's16')}<span>Không chồng lấn lớp theo kỳ khác · bắt đầu sau hiện tại · không có quy tắc trùng cấp</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Kết quả mô phỏng</h2><span class="mute">Đính kèm 2 lần chạy</span><span class="sp"></span><span class="seg2"><span class="on">Đơn thật 11/11 · 2.460 đơn</span><span>3 đơn mẫu</span></span></div>
        <table class="tb"><thead><tr><th>Khoản</th><th class="r">Lớp nền v2</th><th class="r">Kỳ 12.12</th><th class="r">Chênh</th></tr></thead><tbody>
          <tr><td>Tiền ghi cho Thành viên</td><td class="r num">41.634.000đ</td><td class="r num">43.866.000đ</td><td class="r num"><b>+2.232.000đ</b></td></tr>
          <tr><td>Thưởng giới thiệu<span class="s2 w">41 đơn bị cắt theo Trần tiền ghi mỗi đơn</span></td><td class="r num">1.240.000đ</td><td class="r num">1.150.000đ</td><td class="r num"><b>−90.000đ</b></td></tr>
          <tr><td>Chủ hệ thống giữ lại</td><td class="r num">18.626.000đ</td><td class="r num">16.484.000đ</td><td class="r num"><b>−2.142.000đ</b></td></tr>
          <tr><td>Thưởng khuyến mại<span class="s2">Chi phí riêng · Thưởng 12.12</span></td><td class="r mute">—</td><td class="r num">4.370.000đ</td><td class="r num"><b>+4.370.000đ</b></td></tr>
          <tr class="tot"><td>Giữ lại sau Thưởng khuyến mại</td><td class="r num">18.626.000đ</td><td class="r num">12.114.000đ</td><td class="r num">−6.512.000đ</td></tr>
        </tbody></table></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('gift')}Thưởng khuyến mại đi kèm</h2></div><div class="pn-b">
        <dl class="kv num"><dt>Tổng ngân sách</dt><dd class="big">20.000.000đ</dd><dt>Quy tắc</dt><dd>Thưởng 12.12 · KM-03 · +5.000đ/đơn</dd><dt>Trần</dt><dd>15.000đ mỗi Thành viên</dd><dt>Ước tính dùng</dt><dd>4.370.000đ · 22% · theo đơn 11/11</dd><dt>Trạng thái</dt><dd>${ST.wait}</dd></dl>
      </div><div class="pn-f"><span>Duyệt riêng</span><span class="sp" style="flex:1"></span><a class="btn sm sec" href="#Y05">Mở KM-03</a></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <dl class="kv"><dt>Người soạn</dt><dd>Quân Đỗ · Quản lý chính sách</dd><dt>Sửa sau khi gửi</dt><dd>Không ai</dd><dt>Bạn</dt><dd style="color:var(--of)">Không soạn, không sửa · được duyệt</dd><dt>Chế độ đội nhỏ</dt><dd>Tắt</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Nhật ký</h2></div>
        <div class="arow i">${I('send')}<div class="t">Quân gửi duyệt kèm 2 lần mô phỏng</div><span class="tm2">03/12 11:05</span></div>
        <div class="arow i">${I('chart')}<div class="t">Mô phỏng đơn thật 11/11</div><span class="tm2">03/12 11:02</span></div>
        <div class="arow i">${I('edit')}<div class="t">Quân tạo nháp</div><span class="tm2">03/12 10:40</span></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Duyệt xong không sửa được · tự hiệu lực 00:00 12/12, tự về lớp nền 00:00 13/12</span><a class="btn danger" href="#">${I('back')}Trả lại kèm góp ý…</a><a class="btn" href="#Y04-dang-hieu-luc">${I('check')}Phê duyệt</a></div>`;

  const y04b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kỳ 12.12 ${ST.live}</h1>
    <p class="sub"><span class="mono">HT-09</span><span>${I('percent')}Chính sách hoàn tiền · lớp theo kỳ</span><span>${I('clock')}Còn 13 giờ 45 phút · về Lớp nền v2 lúc 00:00 13/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('copy')}Tạo bản sao</a><a class="btn danger" href="#Y04-dung-khan-cap">${I('pause')}Dừng khẩn cấp</a></div></div>
  ${flow([['done', 'Soạn · Quân', '03/12 10:42'], ['done', 'Mô phỏng · Quân', '03/12 11:02'], ['done', 'Duyệt · Phong', 'Owner · 04/12 09:31'], ['now', 'Đang hiệu lực', 'Hệ thống · từ 00:00:00 12/12'], ['', 'Về lớp nền', 'Hệ thống · 00:00 13/12']])}
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Đơn khớp từ 00:00</span><div class="v">612</div><div class="d">Shopee · Thời trang</div></div>
    <div class="kpi"><span class="l">Hoàn tiền đang ghi theo 80%</span><div class="v">14.688.000đ</div><div class="d">Theo lớp nền 70%: 10.281.600đ</div></div>
    <div class="kpi"><span class="l">Thưởng khuyến mại đã giữ chỗ</span><div class="v">2.950.000đ</div><div class="d">590 đơn · ngân sách 20.000.000đ</div></div>
    <div class="kpi"><span class="l">Cảnh báo</span><div class="v">0</div><div class="d">Không có tổ hợp vượt Hoa hồng mới</div></div>
  </div>
  <section class="pn"><div class="pn-h"><h2>Phiên bản khác của Chính sách hoàn tiền</h2><span class="sp"></span><a class="more" href="#Y01">Dòng thời gian</a></div>
      <table class="tb"><thead><tr><th>Phiên bản</th><th>Kỳ hiệu lực</th><th>Trạng thái</th><th class="w0"></th></tr></thead><tbody>
        <tr><td><span class="nm">Lớp nền v2</span><span class="s2 mono">HT-05 · lớp nền</span></td><td class="nw num">Từ 01/10/2026 00:00<span class="s2">Kỳ 12.12 đang thắng trên Shopee + Thời trang</span></td><td>${ST.live}</td><td class="w0"><a class="btn sm sec" href="#">${I('pause')}Dừng khẩn cấp</a></td></tr>
        <tr><td><span class="nm">Kỳ Giáng sinh</span><span class="s2 mono">HT-08 · lớp theo kỳ</span></td><td class="nw num">24/12 00:00 → 26/12 00:00<span class="s2">Duyệt 01/12 16:20 · chưa hiệu lực</span></td><td>${ST.sch}</td><td class="w0"><a class="btn sm sec" href="#">${I('x')}Hủy lịch</a></td></tr>
        <tr><td><span class="nm">Thưởng 12.12</span><span class="s2 mono">KM-03 · Thưởng khuyến mại</span></td><td class="nw num">12/12 00:00 → 13/12 00:00<span class="s2">Chính sách riêng · dừng riêng</span></td><td>${ST.live}</td><td class="w0"><a class="btn sm sec" href="#Y05">Mở</a></td></tr>
      </tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Dừng khẩn cấp: kết thúc ngay. Hủy lịch: chỉ cho bản Đã lên lịch chưa hiệu lực.</span></div></section>
  <div class="g-2">
    
    <section class="pn"><div class="pn-h"><h2>Khi Dừng khẩn cấp</h2></div><div class="pn-b"><ul class="rl"><li>${I('pause')}<span>Kỳ hiệu lực kết thúc ngay lúc bấm<small>Đơn đặt sau đó về Lớp nền v2</small></span></li><li>${I('lock')}<span>Đơn đã đặt giữ phiên bản đang áp<small>Sửa chỉ qua Bút toán Điều chỉnh có duyệt</small></span></li><li>${I('bell')}<span>Báo Quân Đỗ · Quản lý chính sách<small>Ghi Nhật ký kiểm toán kèm lý do</small></span></li></ul></div></section>
    <section class="pn"><div class="pn-h"><h2>Nhật ký</h2></div>
      <div class="arow i">${I('play')}<div class="t">Bắt đầu hiệu lực<small>Hệ thống · thời điểm thực tế</small></div><span class="tm2">12/12 00:00:00</span></div>
      <div class="arow i">${I('check')}<div class="t">Phong Trần phê duyệt<small>Owner · không có góp ý</small></div><span class="tm2">04/12 09:31</span></div>
      <div class="arow i">${I('send')}<div class="t">Quân Đỗ gửi duyệt<small>Kèm 2 lần mô phỏng</small></div><span class="tm2">03/12 11:05</span></div>
      <div class="arow i">${I('edit')}<div class="t">Quân Đỗ tạo nháp</div><span class="tm2">03/12 10:40</span></div></section>
  </div>
</div>`;

  const y04c = y04b + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Dừng khẩn cấp">
  <div class="dlg-h"><h2>${I('pause')}Dừng khẩn cấp Kỳ 12.12?</h2><a class="icbtn" href="#Y04-dang-hieu-luc" aria-label="Đóng">${I('close')}</a></div>
  <dl class="kv"><dt>Kết thúc</dt><dd>Ngay khi bấm · 12/12 10:16</dd><dt>Đơn đặt sau đó</dt><dd>Về Lớp nền v2 · Thời trang 70%</dd><dt>Đơn đã đặt</dt><dd>612 đơn giữ 80% · sửa chỉ qua Bút toán Điều chỉnh có duyệt</dd><dt>Thưởng 12.12</dt><dd>Không dừng theo · dừng riêng ở KM-03</dd><dt>Báo cho</dt><dd>Quân Đỗ · Quản lý chính sách</dd></dl>
  <div class="cfld"><label>Lý do · ghi Nhật ký kiểm toán</label><span class="cin ta focus"><span class="tx">Shopee báo giảm hoa hồng ngành Thời trang từ 10:00 hôm nay</span></span></div>
  <div class="btns2"><a class="btn sec" href="#Y04-dang-hieu-luc">Không dừng</a><a class="btn danger" href="#">${I('pause')}Dừng khẩn cấp</a></div>
</div>`;

  out.push({
    id: 'Y04', html: screen('Y04', 'Phê duyệt Chính sách', 'FR-36, FR-34, FR-35, §4.2, UJ-7 bước 3', 'Người duyệt (ở đây Phong · Owner) là người có Quyền duyệt Chính sách và không soạn bản này. Thấy khác biệt, mô phỏng và tổng ngân sách Thưởng khuyến mại trước khi bấm. Khi bản đang chạy: Dừng khẩn cấp; bản Đã lên lịch: Hủy lịch.',
      frame({ cap: ['MT·a', 'Phong duyệt Kỳ 12.12 · 04/12 09:20'], url: 'chinh-sach/hoan-tien/HT-09/duyet', role: 'OW', active: 'Y04', crumbs: ['Chờ bạn duyệt', 'Chính sách', 'HT-09'], body: y04a })
      + frame({ cap: ['MT·b', 'Đang hiệu lực · 12/12 10:15'], url: 'chinh-sach/hoan-tien/HT-09', role: 'OW', active: 'Y04', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09'], body: y04b, id: 'Y04-dang-hieu-luc' })
      + frame({ cap: ['MT·c', 'Xác nhận Dừng khẩn cấp'], url: 'chinh-sach/hoan-tien/HT-09', role: 'OW', active: 'Y04', crumbs: ['Chính sách', 'Chính sách hoàn tiền', 'HT-09'], body: y04c, id: 'Y04-dung-khan-cap' }),
      scope('Y04', BASE + `
& .kpi .v{font-size:22px}
& .dlg .kv{grid-template-columns:132px minmax(0,1fr)}
`))
  });

  // =====================================================================
  // Y05 · Thưởng khuyến mại
  // =====================================================================
  const y05a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Thưởng 12.12 ${ST.draft}</h1>
    <p class="sub"><span class="mono">KM-03</span><span>${I('gift')}Thưởng khuyến mại</span><span>${I('user')}Bạn soạn · lưu 10:31</span></p></div>
    <div class="acts"><a class="btn sec" href="#Y01">${I('history')}Phiên bản trước</a></div></div>
  ${flow([['now', 'Soạn · Bạn', 'Quản lý chính sách'], ['', 'Mô phỏng · Bạn', 'Cùng Kỳ 12.12'], ['', 'Duyệt', 'Người có Quyền duyệt Chính sách'], ['', 'Hiệu lực', 'Hệ thống · 00:00 12/12'], ['', 'Tự dừng', 'Hết ngân sách hoặc hết kỳ']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Quy tắc 1</h2><span class="mute">Mỗi đơn tối đa một Thưởng khuyến mại</span><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm quy tắc</a></div>
      <div class="pn-b">
        <p class="shd">Số tiền và Kỳ hiệu lực</p>
        <div class="fg3">
          ${inp('Số tiền mỗi đơn', '<span class="tx num">5.000</span><span class="u">đ</span>', 'ok')}
          ${inp('Bắt đầu', '<span class="tx">12/12/2026 00:00</span>', '', '', 'cal')}
          ${inp('Kết thúc (không gồm)', '<span class="tx">13/12/2026 00:00</span>', '', '', 'cal')}
        </div>
        <p class="shd">Phạm vi</p>
        <div class="fg4">${sel('Lĩnh vực', null)}${sel('Nhà bán', 'Shopee', 'ok')}${sel('Ngành hàng', 'Thời trang', 'ok')}${sel('Sản phẩm', null)}</div>
        <p class="shd">Điều kiện · tùy chọn</p>
        <div class="cbl"><span class="cbx"></span><span>Chỉ đơn Đã duyệt đầu tiên của Thành viên mới</span></div>
        <div class="cbl"><span class="cbx on">${I('tick')}</span><span>Giá trị đơn tối thiểu</span><span class="cin" style="width:160px"><span class="tx num">150.000</span><span class="u">đ</span></span></div>
        <p class="shd">Trần và ngân sách</p>
        <div class="fg3">
          ${inp('Trần mỗi Thành viên', '<span class="tx num">15.000</span><span class="u">đ</span>', '', '<span class="h">Bằng 3 đơn</span>')}
          ${inp('Tổng ngân sách', '<span class="ph2">Nhập số tiền</span><span class="u">đ</span>', 'err', '<span class="h err">Bắt buộc để phê duyệt</span>')}
        </div>
      </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Cách áp</h2></div><div class="pn-b"><ul class="rl">
        <li>${I('plus')}<span>Cộng thêm, ngoài Tỉ lệ chia<small>Không chịu Trần tiền ghi mỗi đơn</small></span></li>
        <li>${I('layers')}<span>Nhiều quy tắc khớp: phạm vi cụ thể hơn thắng<small>Theo thứ tự của Chính sách hoàn tiền</small></span></li>
        <li>${I('lock')}<span>Giữ chỗ ngân sách khi sinh Bút toán<small>Trả lại khi Bút toán bị đảo</small></span></li>
        <li>${I('pause')}<span>Hết ngân sách: quy tắc tự dừng<small>Bạn nhận thông báo</small></span></li>
      </ul></div></section>
      <section class="pn"><div class="pn-h"><h2>Ước tính chi phí</h2></div><div class="pn-b">
        <p class="mute">Chưa có. Mô phỏng cùng Kỳ 12.12 để thấy chi phí trên đơn thật.</p>
      </div><div class="pn-f"><a class="btn sm sec" href="#Y03">${I('chart')}Mô phỏng</a></div></section>
      <section class="pn"><div class="pn-h"><h2>Đi cùng đợt 12.12</h2></div>
        <a class="qrow" href="#Y02"><span class="ic">${I('percent')}</span><span class="t"><b>Kỳ 12.12 · HT-09</b><small>Shopee + Thời trang 80% · Nháp</small></span>${I('chev', 'chev')}</a></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Thiếu tổng ngân sách nên chưa gửi duyệt được</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;

  const y05b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Thưởng 12.12 ${ST.live}</h1>
    <p class="sub"><span class="mono">KM-03</span><span>${I('gift')}Thưởng khuyến mại</span><span>${I('check')}Phong Trần duyệt 04/12 09:33</span><span>${I('clock')}Kết thúc 00:00 13/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('copy')}Tạo phiên bản mới</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi hi"><span class="l">Đã dùng</span><div class="v">9.850.000đ</div><div class="d">49% của 20.000.000đ</div></div>
    <div class="kpi"><span class="l">Còn lại</span><div class="v">10.150.000đ</div><div class="d">Hết thì quy tắc tự dừng</div></div>
    <div class="kpi"><span class="l">Đơn được thưởng</span><div class="v">1.970</div><div class="d">64 đơn bị đảo, đã trả lại ngân sách</div></div>
    <div class="kpi"><span class="l">Thành viên</span><div class="v">1.412</div><div class="d">38 người chạm trần 15.000đ</div></div>
  </div>
  <section class="pn"><div class="pn-h"><h2>Ngân sách</h2><span class="sp"></span><span class="mute">Cập nhật 14:30 · giữ chỗ khi sinh Bút toán</span></div><div class="pn-b">
    <div class="meter" role="img" aria-label="Đã dùng 49% ngân sách"><i style="width:49.25%"></i></div>
    <div class="mlab num"><span>0đ</span><span>Đã dùng 9.850.000đ · 49%</span><span>20.000.000đ</span></div>
  </div></section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>Quy tắc 1</h2><span class="sp"></span><span class="mute">${I('lock', 's16')} Đã phê duyệt, không sửa</span></div><div class="pn-b">
      <dl class="kv num"><dt>Số tiền mỗi đơn</dt><dd><b>5.000đ</b></dd><dt>Kỳ hiệu lực</dt><dd>12/12 00:00 → 13/12 00:00</dd><dt>Phạm vi</dt><dd><div class="tgs">${tg('Nhà bán', 'Shopee')}${tg('Ngành hàng', 'Thời trang')}</div></dd><dt>Điều kiện</dt><dd>Giá trị đơn từ 150.000đ</dd><dt>Trần mỗi Thành viên</dt><dd>15.000đ</dd><dt>Tổng ngân sách</dt><dd>20.000.000đ</dd></dl>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Giữ chỗ theo Bút toán</h2></div>
      <table class="tb"><thead><tr><th>Bút toán Thưởng khuyến mại</th><th class="r">Đơn</th><th class="r">Số tiền</th></tr></thead><tbody>
        <tr><td>Đã sinh<span class="s2">Chờ duyệt cùng Hoàn tiền đơn</span></td><td class="r num">2.034</td><td class="r num">10.170.000đ</td></tr>
        <tr><td>Bị đảo theo đơn hủy<span class="s2">Trả lại ngân sách</span></td><td class="r num">64</td><td class="r num">−320.000đ</td></tr>
        <tr class="tot"><td>Đang giữ chỗ</td><td class="r num">1.970</td><td class="r num">9.850.000đ</td></tr>
      </tbody></table>
      <div class="pn-f">${I('bell', 's16')}<span>Bạn nhận thông báo khi hết ngân sách và quy tắc tự dừng</span></div></section>
  </div>
</div>`;

  out.push({
    id: 'Y05', html: screen('Y05', 'Thưởng khuyến mại', 'FR-32, FR-35, FR-36', 'Thưởng +5.000đ/đơn cho Shopee Thời trang ngày 12/12, đi cùng Kỳ 12.12 nhưng là Chính sách riêng. Bản nháp thiếu tổng ngân sách thì không gửi duyệt được; khi chạy, trang cho thấy đã dùng bao nhiêu.',
      frame({ cap: ['MT·a', 'Soạn · thiếu tổng ngân sách · 03/12 10:31'], url: 'chinh-sach/thuong-khuyen-mai/KM-03/soan', role: 'QC', active: 'Y05', crumbs: ['Chính sách', 'Thưởng khuyến mại', 'KM-03'], body: y05a })
      + frame({ cap: ['MT·b', 'Đang hiệu lực · đã dùng 49% · 12/12 14:30'], url: 'chinh-sach/thuong-khuyen-mai/KM-03', role: 'QC', active: 'Y05', crumbs: ['Chính sách', 'Thưởng khuyến mại', 'KM-03'], body: y05b, id: 'Y05-dang-chay' }),
      scope('Y05', BASE + `
& .kpi .v{font-size:22px}
& .cbl+.cbl{margin-top:4px}
`))
  });

  // =====================================================================
  // Y07 · Chính sách phí — 7 trường + tham số chi trả
  // =====================================================================
  const NA = '<span class="mute">không áp dụng</span>';
  const feeRows = [
    ['', 'Phí dịch vụ', 'Mặc định · phía Nhà bán', 'Nhà bán trực tiếp', 'Đơn Đã duyệt', 'Phần trăm · 20%', '', 'Hoa hồng gốc', NA, 'Có'],
    ['sel', 'Phí dịch vụ', 'Lĩnh vực Giáo dục', 'Nhà bán trực tiếp', 'Đơn Đã duyệt', 'Phần trăm · <b>25%</b>', `<span class="s2 w">Tăng từ 20%</span>`, 'Hoa hồng gốc', NA, 'Có'],
    ['', 'Phí dịch vụ', 'Nhà bán trực tiếp Đặt Phòng Xanh', 'Nhà bán trực tiếp', 'Đơn Đã duyệt', 'Phần trăm · 3%', '', 'Giá trị thuần', 'Tối thiểu 5.000đ/lần', 'Có'],
    ['', 'Thuê bao', 'Mặc định', 'Nhà bán trực tiếp', 'Định kỳ hằng tháng', 'Cố định · 0đ', '', NA, NA, 'Không'],
    ['', 'Phí nền tảng', 'Mặc định · phía Sale', 'Sale', 'Đơn Đã duyệt', 'Phần trăm · 0%', '', 'Hoa hồng gốc', NA, 'Có'],
    ['', 'Phí chi trả', 'Mặc định', 'Sale', 'Chi trả', 'Cố định · 0đ', '', 'Số tiền chi', NA, 'Không'],
    ['', 'Phí chuyển khoản', 'Mặc định', 'Thành viên', 'Chi trả', 'Cố định · 0đ', '', 'Số tiền chi', NA, 'Không'],
  ].map((r, i) => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td class="w0 num">${i + 1}</td><td><span class="nm">${r[1]}</span><span class="s2">${r[2]}</span></td><td class="nw">${r[3]}</td><td class="nw">${r[4]}</td><td class="nw num">${r[5]}${r[6]}</td><td class="nw">${r[7]}</td><td class="nw">${r[8]}</td><td class="nw">${r[9]}</td><td class="w0"><a class="btn sm txt" href="#Y07-sua-quy-tac" aria-label="Sửa quy tắc ${i + 1}">${I('edit')}</a></td></tr>`).join('');

  const y07page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Chính sách phí ${ST.draft}</h1>
    <p class="sub"><span class="mono">PH-03</span><span>${I('layers')}Lớp nền · thay v2</span><span>${I('user')}Bạn soạn · lưu 15:20</span><span><span class="flg w">${I('alert')}Tăng Phí 1 quy tắc</span></span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('swap')}So với v2</a><a class="btn sec" href="#Y03">${I('chart')}Mô phỏng</a></div></div>
  ${flow([['now', 'Soạn · Bạn', 'Quản lý chính sách'], ['', 'Mô phỏng · Bạn', 'Đủ 4 con số mỗi đơn'], ['', 'Duyệt', 'Người có Quyền duyệt Chính sách phí'], ['', 'Báo bên chịu phí', 'Hệ thống · ngay khi duyệt'], ['', 'Hiệu lực', 'Hệ thống · 00:00 01/01/2027']])}
  <div class="cn w">${I('clock')}<div class="t"><b>Phiên bản tăng Phí phải bắt đầu từ 7 ngày sau khi duyệt trở đi.</b> Bắt đầu 01/01/2027 00:00 nên cần duyệt trước 25/12/2026 00:00.</div></div>
  <section class="pn"><div class="pn-h"><h2>Quy tắc phí</h2><span class="mute">7 trường bắt buộc mỗi quy tắc</span><span class="sp"></span><a class="btn sm sec" href="#Y07-sua-quy-tac">${I('plus')}Thêm quy tắc</a></div>
    <table class="tb"><thead><tr><th class="w0">#</th><th>Loại Phí · Phạm vi</th><th>Bên chịu</th><th>Sự kiện</th><th>Cách tính</th><th>Cơ sở</th><th>Giới hạn</th><th>Hoàn được</th><th class="w0"></th></tr></thead>
      <tbody>${feeRows}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Trường không dùng ghi "không áp dụng" · hai quy tắc cùng cấp phạm vi, cùng bên chịu, cùng sự kiện thì không phê duyệt được</span></div></section>
  <div class="g3">
    <section class="pn"><div class="pn-h"><h2>Tham số chi trả</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
      ${inp('Ngưỡng chi trả Thành viên', '<span class="tx num">50.000</span><span class="u">đ</span>', 'ok')}
      ${inp('Ngưỡng chi trả Sale', '<span class="tx num">200.000</span><span class="u">đ</span>', 'ok')}
      <dl class="kv"><dt>Phí chuyển khoản</dt><dd>0đ · quy tắc 7</dd></dl>
    </div><div class="pn-f">${I('lock', 's16')}<span>Thiếu một ngưỡng thì không phê duyệt được</span></div></section>
    <section class="pn"><div class="pn-h"><h2>Kỳ hiệu lực</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
      ${inp('Bắt đầu', '<span class="tx">01/01/2027 00:00</span>', '', '<span class="h warn">Nếu duyệt ngay, bắt đầu được từ 09/12/2026 15:20</span>', 'cal')}
      ${inp('Kết thúc', '<span class="ph2">Không hạn · lớp nền</span>', '', '', 'cal')}
      <dl class="kv"><dt>Báo khi duyệt</dt><dd>Học Anh Ngữ Online</dd></dl>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Mô phỏng · 4 con số</h2><span class="sp"></span><span class="mute">15:12</span></div><div class="pn-b">
      <p class="mute" style="font-size:13px;margin-bottom:10px">Khóa học 2.000.000đ · Hoa hồng gốc 200.000đ · có Sale</p>
      <dl class="kv num"><dt>Nhà bán trực tiếp trả</dt><dd><b>250.000đ</b> <span class="mute">· trước 240.000đ</span></dd><dt>Sale nhận</dt><dd>200.000đ</dd><dt>Thành viên được hoàn</dt><dd>0đ</dd><dt>Chủ hệ thống giữ lại</dt><dd><b>50.000đ</b> <span class="mute">· trước 40.000đ</span></dd></dl>
    </div></section>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Chính sách phí không áp chế độ đội nhỏ · tài khoản khác duyệt</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#">${I('send')}Gửi duyệt</a></div>`;

  const y07dlg = y07page + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Sửa quy tắc phí">
  <div class="dlg-h"><h2>${I('edit')}Quy tắc 2 · Phí dịch vụ</h2><a class="icbtn" href="#Y07" aria-label="Đóng">${I('close')}</a></div>
  <div class="fg2">
    ${sel('1 · Bên chịu phí', 'Nhà bán trực tiếp', 'ok')}
    ${sel('2 · Sự kiện tính phí', 'Đơn Đã duyệt', 'ok')}
    <div class="cfld"><label>3 · Cách tính và mức</label><span class="seg2"><span class="on">Phần trăm</span><span>Cố định</span><span>Theo bậc</span><span>Kết hợp</span></span><span class="cin ok" style="width:120px"><span class="tx num">25</span><span class="u">%</span></span></div>
    ${sel('4 · Cơ sở tính', 'Hoa hồng gốc', 'ok', '<span class="h">Hoặc Giá trị thuần, Hoa hồng thực tế, số tiền chi</span>')}
    <div class="cfld"><label>5 · Giới hạn</label><span class="cin err"><span class="ph2">Chọn mức hoặc "không áp dụng"</span>${I('chev-d')}</span><span class="h err">Bắt buộc · không dùng thì chọn "không áp dụng"</span></div>
    ${sel('6 · Phạm vi', 'Lĩnh vực › Giáo dục', 'ok', '<span class="h">Mặc định → Lĩnh vực → Chương trình → Nhà bán trực tiếp → Ngành hàng → Sản phẩm</span>')}
    <div class="cfld"><label>7 · Hoàn được</label><span class="seg2"><span class="on">Có</span><span>Không</span></span><span class="h">Hoàn Phí khi khoản nguồn bị hủy hoặc bị đảo</span></div>
  </div>
  <div class="cn w" style="margin:16px 0 20px">${I('alert')}<div class="t">Mức 25% cao hơn v2 (20%): phiên bản thành <b>tăng Phí</b>, bắt đầu từ 7 ngày sau khi duyệt trở đi.</div></div>
  <div class="btns2"><span class="mute" style="margin-right:auto;align-self:center">${I('lock', 's16')} Thiếu 1/7 trường</span><a class="btn sec" href="#Y07">Hủy</a><a class="btn lock" aria-disabled="true">Lưu quy tắc</a></div>
</div>`;

  out.push({
    id: 'Y07', html: screen('Y07', 'Chính sách phí', 'FR-94, FR-95, FR-35, FR-28, FR-29', 'Quân soạn phiên bản phí mới: tăng Phí dịch vụ Lĩnh vực Giáo dục 20% → 25%. Mỗi quy tắc đủ 7 trường; tham số chi trả bắt buộc. Bản tăng Phí phải bắt đầu từ 7 ngày sau khi duyệt trở đi, hệ thống tự báo bên chịu phí.',
      frame({ cap: ['MT·a', 'Bản nháp PH-03 · 02/12/2026 15:20'], url: 'chinh-sach/phi/PH-03/soan', role: 'QC', active: 'Y07', crumbs: ['Chính sách', 'Chính sách phí', 'PH-03'], body: y07page })
      + frame({ cap: ['MT·b', 'Sửa quy tắc phí · thiếu 1 trường bắt buộc'], url: 'chinh-sach/phi/PH-03/soan', role: 'QC', active: 'Y07', crumbs: ['Chính sách', 'Chính sách phí', 'PH-03'], body: y07dlg, id: 'Y07-sua-quy-tac' }),
      scope('Y07', BASE + `
& .g3 .kv{grid-template-columns:132px minmax(0,1fr)}
& .dlg .seg2 span{padding:0 10px}
& .dlg .fg2{gap:16px 20px}
& .dlg .btns2 .mute{display:inline-flex;gap:6px;align-items:center}
`))
  });

  return out;
};
