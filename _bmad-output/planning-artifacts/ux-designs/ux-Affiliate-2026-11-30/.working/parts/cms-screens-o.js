// Màn CMS nhóm O (Đơn & đối soát: O01, O03–O06) và P09–P11 (Điều chỉnh, Xóa nợ, Tra cứu Sổ).
// Nguồn: PRD FR-20…FR-27, FR-67, FR-86, ma trận §4.2 L450–462, ngưỡng tự duyệt L520; extract-cms.md S-D1…S-D5, S-E5…S-E7.
// Số liệu giữ khớp:
//   Lan (P03): Khả dụng 215.000đ = 5 Bút toán trong YC-2612-00418 (16.000 + 48.000 + 100.000 + 31.000 + 20.000);
//              Chờ duyệt 142.000đ (64.000 + 5.000 + 28.000 + 18.000 + 20.000 + 7.000); Đã chi 276.000đ (T11 180.000 + T10 96.000).
//   Vy (Sổ hoa hồng sale, B05): Chờ duyệt 150.000 · Khả dụng 260.000 (= YC-2612-00424) · Đã chi 1.450.000.
//   Kỳ đối soát Lazada T10: phải thu 52.400.000 − khấu trừ 262.000 − thực nhận 50.782.000 = chênh 1.356.000 (2,6%)
//                           = trả thiếu có mã đơn 318.000 + chưa trả 412.000 + không có mã đơn 626.000.
//   Ngưỡng tự duyệt Điều chỉnh của Kế toán: 200.000đ/Bút toán · 500.000đ cộng dồn 30 ngày/Thành viên, tính riêng dương và âm.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp chung ----------
  const TMA = '<span class="chip mk-direct">Trà Mộc An</span>';
  const DPX = '<span class="chip mk-direct">Đặt Phòng Xanh</span>';
  const HAN = '<span class="chip mk-direct">Học Anh Ngữ Online</span>';
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s ${s[0]}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const kv = (rows, cls = '') => `<dl class="kv${cls ? ' ' + cls : ''}">${rows.map(r => r === 'hr' ? '<hr>' : `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const dlgHead = (icon, title, back) => `<div class="dlg-h"><h2>${I(icon)}${title}</h2><a class="icbtn" href="#${back}" aria-label="Đóng">${I('close')}</a></div>`;
  const ST = {
    cho: `<span class="cst wait">${I('clock')}Chờ duyệt</span>`,
    co: `<span class="cst bad">${I('flag')}Bị gắn cờ</span>`,
    ok: `<span class="cst ok">${I('check')}Đã duyệt</span>`,
    huy: `<span class="cst">${I('x')}Đã hủy</span>`,
    thu: `<span class="cst bad">${I('retry')}Bị thu hồi</span>`,
  };
  const SRC = {
    api: `<span class="flg">${I('retry')}API kênh</span>`,
    file: `<span class="flg">${I('upload')}File đối soát</span>`,
    tay: `<span class="flg w">${I('edit')}Nhập tay</span>`,
    pb: `<span class="flg">${I('link')}Postback</span>`,
    plugin: `<span class="flg">${I('link')}Plugin Haravan</span>`,
    nhung: `<span class="flg">${I('doc')}Mã nhúng</span>`,
    ma: `<span class="flg">${I('ticket')}Mã sale</span>`,
  };
  // Thanh ngưỡng: a = đã dùng (%), b = phần của đề xuất này (%), nhãn, vượt?
  const thr = (a, b, label, over = false) => `<div class="ox-thr${over ? ' over' : ''}"><div class="ox-tk"><i style="width:${a}%"></i><i class="ox-add" style="left:${a}%;width:${Math.min(b, 100 - a)}%"></i></div><small>${label}</small></div>`;
  const css = (id) => `
#${id} .kpi.ox-d{box-shadow:inset 0 0 0 1.5px var(--df);background:var(--db)}
#${id} .kpi.ox-d .v{color:var(--df)}
#${id} .dlg .kv{grid-template-columns:150px minmax(0,1fr);margin:4px 0 16px}
#${id} .dlg .cfld{margin-bottom:16px}
#${id} .dlg .chk2{margin:0 0 20px}
#${id} .dlg .chk2 li{min-height:0;border-top:0;align-items:flex-start}
#${id} .cin.ta{height:auto;min-height:72px;align-items:flex-start;padding:8px 10px}
#${id} .cin.ta .tx{white-space:normal}
#${id} .chk2 li.n>svg{color:var(--inf)}
#${id} .chk2 li span{min-width:0}
#${id} .s2.ok{color:var(--of)}
#${id} .s2.err{color:var(--df)}
#${id} .s2.w{color:var(--pf)}
#${id} .ox-neg{color:var(--df)}
#${id} .ox-pos{color:var(--of)}
#${id} .ox-thr{display:flex;flex-direction:column;gap:5px;min-width:150px}
#${id} .ox-tk{position:relative;height:6px;border-radius:3px;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);overflow:hidden}
#${id} .ox-tk i{position:absolute;top:0;bottom:0;left:0;background:var(--primary)}
#${id} .ox-tk i.ox-add{background:var(--pf)}
#${id} .ox-thr.over .ox-tk i.ox-add{background:var(--df)}
#${id} .ox-thr small{font-size:12px;color:var(--ink2);white-space:nowrap;font-variant-numeric:tabular-nums}
#${id} .ox-thr.over small{color:var(--df);font-weight:600}
#${id} .tb td.wrap{white-space:normal}
#${id} .tb .s2 .chip{vertical-align:middle}
#${id} .pg-h h1 .mono{font-size:22px}
`;

  // =====================================================================
  // O01 · Đơn ghi nhận / bảng đối soát
  // =====================================================================
  const o1 = [
    // [mã, dòng · đặt, sản phẩm, nhà bán (chip), ngành, thuộc về, sub_id, giá trị thuần, hoa hồng, phần chia, trạng thái, mốc, nguồn]
    ['2410 1873 5521', 'Dòng 1 · đặt 06/11', 'Nồi chiên không dầu 5,5L', chip('shopee'), 'Gia dụng', 'Nguyễn Thị Lan', 'm10233-web-p5521', '1.150.000đ', '25.000đ', 'Thành viên 16.000đ', ST.ok, 'Kênh đã trả 02/12', SRC.api],
    ['2410 6011 2290', 'Dòng 1 · đặt 12/12', 'Áo khoác dạ nữ', chip('shopee'), 'Thời trang', 'Nguyễn Thị Lan', 'm10233-app-p8812', '890.000đ', '80.000đ', 'Thành viên 64.000đ', ST.cho, 'Theo kênh', SRC.api],
    ['2410 6620 4418', 'Dòng 1 · đặt 12/12', 'Túi xách da nữ', chip('shopee'), 'Thời trang', 'Bùi Ngọc Hân', 'm20871-app-p6620', '8.000.000đ', '1.200.000đ', 'Thành viên 840.000đ', ST.cho, '<span class="w">Có Điều chỉnh chờ duyệt</span>', SRC.api],
    ['2410 5872 0034', 'Dòng 1 · đặt 10/12', 'Sạc dự phòng 20.000mAh', chip('shopee'), 'Điện tử', 'Đỗ Mai Anh', 'm30544-app-s1102', '650.000đ', '19.500đ', 'Chưa sinh Bút toán', ST.co, 'Kênh gắn cờ · Rủi ro xem', SRC.api],
    ['2410 6102 7719', 'Dòng 1 · đặt 10/12', 'Máy hút ẩm 12L', chip('shopee'), 'Gia dụng', 'Bài đăng BD-1209-014', 'p-fb-1209014', '3.290.000đ', '32.900đ', 'Giữ lại toàn bộ', ST.cho, 'Link thẳng sang Shopee', SRC.api],
    ['5778 6630 1182', 'Dòng 1 · đặt 11/12', 'Kem chống nắng SPF50', chip('tiktok'), 'Làm đẹp', 'Khách chưa đăng nhập', 'g-web-7f21c0', '289.000đ', '23.100đ', 'Giữ lại toàn bộ', ST.ok, 'Kênh duyệt 15/12', SRC.api],
    ['5778 2201 4410', 'Dòng 1 · đặt 20/11', 'Bình giữ nhiệt 500ml', chip('tiktok'), 'Gia dụng', 'Trần Minh Quang', 'm3301-app-p4410', '345.000đ', '27.600đ', 'Thành viên 18.000đ', ST.ok, 'Kênh duyệt 09/12', SRC.tay + `<span class="flg d">${I('alert')}Xung đột Sub_id</span>`],
    ['6114 0228 9932', 'Dòng 2 · đặt 21/10', 'Bộ nồi inox 3 đáy 5 món', chip('lazada'), 'Gia dụng', 'Nguyễn Thị Lan', 'm10233-app-p0228', '1.390.000đ', '74.000đ', 'Thành viên 48.000đ', ST.ok, 'Kênh đã trả 28/11', SRC.file],
    ['2410 3391 0072', 'Dòng 1 · đặt 01/12', 'Bàn chải điện sạc nhanh', chip('shopee'), 'Sức khỏe', 'Lê Thu Hà', 'm41190-web-p3391', '520.000đ', '15.600đ', 'Bút toán đã đảo', ST.huy, 'Kênh hủy 09/12', SRC.api],
    ['6114 0187 3320', 'Dòng 1 · đặt 18/09', 'Máy ép chậm 200W', chip('lazada'), 'Gia dụng', 'Đinh Quốc Khánh', 'm8820-app-p0187', '2.650.000đ', '400.000đ', 'Thành viên 260.000đ', ST.thu, 'Thu hồi 10/12 · quá hạn', SRC.file],
  ];
  const o1Tr = o1.map((r, i) => `<tr${i === 0 ? ' class="sel"' : ''}><td><a class="lk mono" href="${i === 0 ? '#O02' : i === 6 ? '#O05-xung-dot' : i === 9 ? '#P09-vuot' : '#O02'}">${r[0]}</a><span class="s2">${r[1]}</span></td>
<td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">${r[3]} · ${r[4]}</span></td>
<td><span class="nm" style="font-weight:400">${r[5]}</span><span class="s2 mono">${r[6]}</span></td>
<td class="r">${r[7]}</td><td class="r"><b>${r[8]}</b><span class="s2">${r[9]}</span></td>
<td>${r[10]}<span class="s2">${r[11]}</span></td><td><div class="flgs">${r[12]}</div></td></tr>`).join('');
  const o1a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đơn ghi nhận</h1>
    <p class="sub"><span>${I('retry')}Đồng bộ lần cuối 09:10</span><span>${I('info')}Tổng không tính Đã hủy, Bị thu hồi</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn sec" href="#">${I('download')}Xuất Excel</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('receipt', 's16')}Đơn được tính</span><div class="v">17.053</div><div class="d">Giá trị thuần 4.862.300.000đ</div></div>
    <div class="kpi hi"><span class="l">${I('coin', 's16')}Tổng Hoa hồng</span><div class="v">298.640.000đ</div><div class="d">Hoa hồng thực tế · quy đổi VND</div></div>
    <div class="kpi"><span class="l">${I('users', 's16')}Phần chia Thành viên</span><div class="v">201.380.000đ</div><div class="d">Bút toán chờ duyệt và khả dụng</div></div>
    <div class="kpi"><span class="l">${I('store', 's16')}Chủ hệ thống giữ lại</span><div class="v">97.260.000đ</div><div class="d">Gồm đơn khách, đơn Bài đăng</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">18.426</span></a><a href="#">Chờ duyệt <span class="n">9.812</span></a><a href="#">Bị gắn cờ <span class="n">37</span></a><a href="#">Đã duyệt <span class="n">7.204</span></a><a href="#">Đã hủy <span class="n">1.298</span></a><a href="#">Bị thu hồi <span class="n">75</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã đơn, Sub_id</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Chương trình</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Cập nhật</small>17/11 – 16/12${I('chev-d')}</span>
    <span class="fsel"><small>Thành viên</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Nguồn</small>Tất cả${I('chev-d')}</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Mã đơn</th><th>Sản phẩm · Nhà bán</th><th>Thuộc về · Sub_id</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng</th><th>Trạng thái đơn</th><th>Nguồn</th></tr></thead>
      <tbody>${o1Tr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–10 / 18.426</span><span class="sp" style="flex:1"></span><a class="btn sm sec" href="#" aria-label="Trang trước">${I('back')}</a><a class="btn sm sec" href="#" aria-label="Trang sau">${I('chev')}</a></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('info', 's16')}Bấm mã đơn để xem lịch sử chuyển trạng thái, mốc ngày, Lượt chuyển đổi gốc.</p>
</div>`;
  const o1m = [
    // [mã, đặt · nguồn, nhà bán, người hưởng, GTT, hoa hồng gốc, sale/TV, phí, giữ lại, trạng thái, phụ, cờ]
    ['TMA10482', '18/11 · Plugin Haravan', TMA, 'Sale Trần Thảo Vy', '500.000đ', '50.000đ', 'Sale 50.000đ', '10.000đ', '10.000đ', ST.ok, 'Khóa 02/12', `<span class="flg w">${I('scale')}Đang tranh chấp</span>`],
    ['TMA10544', '10/12 · Plugin Haravan', TMA, 'Sale Trần Thảo Vy', '500.000đ', '50.000đ', 'Sale 50.000đ', '10.000đ', '10.000đ', ST.cho, 'Khóa 24/12', ''],
    ['TMA10561', '12/12 · Mã sale VY50', TMA, 'Sale Trần Thảo Vy', '500.000đ', '50.000đ', 'Sale 50.000đ', '10.000đ', '10.000đ', ST.cho, 'Khóa 26/12', ''],
    ['TMA10530', '05/12 · Plugin Haravan', TMA, 'Thành viên Vũ Đức Toàn', '500.000đ', '50.000đ', 'Hoàn 35.000đ', '10.000đ', '25.000đ', ST.cho, 'Khóa 19/12', ''],
    ['TMA10517', '01/12 · Plugin Haravan', TMA, 'Sale Trần Thảo Vy', '500.000đ', '50.000đ', 'Sale 0đ', '0đ', '0đ', ST.huy, 'Trả hàng · 06/12', `<span class="flg">${I('msg')}KN-2612-0093</span>`],
    ['DPX-88231', '22/11 · Postback', DPX, 'Sale Đặng Quốc Huy', '1.200.000đ', '120.000đ', 'Sale 120.000đ', '24.000đ', '24.000đ', ST.ok, 'Khóa 06/12', `<span class="flg w">${I('scale')}Đang tranh chấp</span>`],
    ['DPX-88302', '28/11 · Postback', DPX, 'Sale Đặng Quốc Huy', '900.000đ', '90.000đ', 'Sale 90.000đ', '18.000đ', '18.000đ', ST.cho, 'Mốc trả phòng 06/12', `<span class="flg d">${I('clock')}Quá hạn duyệt</span>`],
    ['HAN-31140', '14/12 · Mã nhúng', HAN, 'Thành viên Trịnh Mỹ Duyên', '1.500.000đ', '150.000đ', 'Hoàn 105.000đ', '15.000đ', '60.000đ', ST.cho, 'Chờ Nhà bán xác nhận', ''],
  ];
  const o1mTr = o1m.map(r => `<tr><td><a class="lk mono" href="#O02">${r[0]}</a><span class="s2">${r[1]}</span></td>
<td>${r[2]}<span class="s2">${r[3]}</span></td><td class="r">${r[4]}</td><td class="r">${r[5]}</td><td class="r">${r[6]}</td>
<td class="r">${r[7]}<span class="s2">Giữ ${r[8]}</span></td><td><div class="flgs">${r[9]}${r[11]}</div><span class="s2">${r[10]}</span></td></tr>`).join('');
  const o1b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đơn ghi nhận <span class="cst pri">${I('case')}Mạng trực tiếp</span></h1>
    <p class="sub"><span>${I('store')}3 Nhà bán trực tiếp</span><span>${I('info')}Thêm cột Hoa hồng sale, Phí</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn sec" href="#">${I('download')}Xuất Excel</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Nhà bán trực tiếp trả</span><div class="v">18.960.000đ</div><div class="d">Hoa hồng gốc 15.800.000đ + Phí 3.160.000đ</div></div>
    <div class="kpi"><span class="l">Hoa hồng sale</span><div class="v">13.420.000đ</div><div class="d">41 Sale</div></div>
    <div class="kpi"><span class="l">Thành viên được hoàn</span><div class="v">1.540.000đ</div><div class="d">Đơn qua app Mualavui</div></div>
    <div class="kpi hi"><span class="l">Chủ hệ thống giữ lại</span><div class="v">4.000.000đ</div><div class="d">Doanh thu của nền tảng · GTGT đầu ra 316.000đ</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">352</span></a><a href="#">Chờ duyệt <span class="n">118</span></a><a href="#">Bị gắn cờ <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">209</span></a><a href="#">Đã hủy <span class="n">19</span></a><a href="#">Bị thu hồi <span class="n">4</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã đơn, click_id, Mã sale</span>
    <span class="fsel on"><small>Nhà bán</small>Mạng trực tiếp · 3${I('chev-d')}</span>
    <span class="fsel"><small>Sale</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Cập nhật</small>17/11 – 16/12${I('chev-d')}</span>
    <span class="fsel"><small>Cờ</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">352 đơn</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Mã đơn</th><th>Nhà bán · người hưởng</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng gốc</th><th class="r">Sale · hoàn</th><th class="r">Phí</th><th>Trạng thái đơn</th></tr></thead>
      <tbody>${o1mTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–8 / 352</span><span class="sp" style="flex:1"></span><span class="mute">Chủ hệ thống giữ lại = Phí + Hoa hồng gốc − Hoa hồng sale − phần hoàn</span></div>
  </section>
</div>`;
  out.push({
    id: 'O01', html: screen('O01', 'Đơn ghi nhận · bảng đối soát', 'FR-21, FR-22, FR-23, FR-95, extract S-D2', 'Hà (Kế toán) lọc theo Nhà bán, Chương trình, Trạng thái đơn, thời gian, Thành viên, Sub_id, nguồn. Ba tổng theo bộ lọc; xuất CSV/Excel. Lọc Mạng trực tiếp thì thêm Hoa hồng sale, Phí, cờ tranh chấp và quá hạn duyệt.',
      frame({ cap: ['MT·a', 'Kế toán · mọi Nhà bán, 5 Trạng thái đơn, nhãn nguồn'], url: 'don?cap-nhat=17-11..16-12', role: 'KT', active: 'O01', crumbs: ['Đơn & đối soát', 'Đơn ghi nhận'], body: o1a })
      + frame({ cap: ['MT·b', 'Lọc Mạng trực tiếp · thêm Hoa hồng sale, Phí, phần giữ lại'], url: 'don?nha-ban=mang-truc-tiep', role: 'KT', active: 'O01', crumbs: ['Đơn & đối soát', 'Đơn ghi nhận', 'Mạng trực tiếp'], body: o1b }),
      css('O01') + `#O01 .tb .s2 .w{color:var(--pf)}`)
  });

  // =====================================================================
  // O03 · Kỳ đối soát
  // =====================================================================
  const kdsRows = [
    ['', 'KDS-SP-2611', 'Shopee Affiliate VN · tháng 11', '01/12', '214.880.000đ', '213.940.000đ', '940.000đ', '0,4%', '', '4.118 / 4.159', `<span class="cst info">${I('edit')}Đang phân bổ</span>`, '41 đơn chưa khớp'],
    ['sel', 'KDS-LZ-2610', 'Lazada Affiliate VN · tháng 10', '15/12', '52.400.000đ', '50.782.000đ', '1.356.000đ', '2,6% · vượt 2%', 'err', '1.213 / 1.219', `<span class="cst wait">${I('clock')}Chờ xác nhận</span>`, 'Hà gửi 10:05'],
    ['', 'KDS-TT-2610', 'TikTok Shop Affiliate · tháng 10', '—', '38.200.000đ', '—', '—', '', '', '0 / 902', `<span class="cst">${I('hourglass')}Chờ tiền về</span>`, 'Kênh hẹn 20/12'],
    ['', 'KDS-AT-2610', 'AccessTrade · Điện máy Nhà Xinh · tháng 10', '20/11', '12.600.000đ', '12.540.000đ', '60.000đ', '0,5%', '', '318 / 318', `<span class="cst ok">${I('check')}Đã xác nhận</span>`, 'Phong · 21/11'],
    ['', 'KDS-SP-2610', 'Shopee Affiliate VN · tháng 10', '02/11', '198.400.000đ', '197.620.000đ', '780.000đ', '0,4%', '', '3.902 / 3.902', `<span class="cst ok">${I('check')}Đã xác nhận</span>`, 'Phong · 04/11'],
    ['', 'KDS-LZ-2609', 'Lazada Affiliate VN · tháng 9', '14/11', '46.100.000đ', '45.300.000đ', '800.000đ', '1,7%', '', '1.088 / 1.091', `<span class="cst ok">${I('check')}Đã xác nhận</span>`, 'Phong · 17/11 · 3 đơn sang kỳ sau'],
  ];
  const kdsTr = kdsRows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk mono" href="${r[1] === 'KDS-LZ-2610' ? '#O03-nhap' : '#'}">${r[1]}</a><span class="s2">${r[2]}</span></td><td class="nw">${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]}</td>
<td class="r">${r[8] ? `<b class="ox-neg">${r[6]}</b>` : r[6]}${r[7] ? `<span class="s2${r[8] ? ' err' : ''}">${r[7]}</span>` : ''}</td><td class="r">${r[9]}</td><td class="w0">${r[10]}<span class="s2">${r[11]}</span></td></tr>`).join('');
  const o3list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kỳ đối soát</h1>
    <p class="sub"><span>${I('ledger')}Mỗi lần kênh trả tiền cho một Chương trình là một kỳ</span><span>${I('alert')}Cảnh báo khi chênh lệch trên 2%</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn" href="#O03-nhap">${I('plus')}Ghi tiền về</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi hi"><span class="l">${I('edit', 's16')}Đã nhận tiền, chưa phân bổ xong</span><div class="v">1 kỳ</div><div class="d">Shopee tháng 11 · 41 đơn</div></div>
    <div class="kpi"><span class="l">${I('clock', 's16')}Chờ xác nhận</span><div class="v">1 kỳ</div><div class="d">Lazada tháng 10</div></div>
    <div class="kpi ox-d"><span class="l">${I('alert', 's16')}Chênh lệch vượt 2%</span><div class="v">1 kỳ</div><div class="d">Lazada tháng 10 · 2,6%</div></div>
    <div class="kpi"><span class="l">${I('x', 's16')}Tổn thất năm 2026</span><div class="v">3.240.000đ</div><div class="d">Chênh lệch không có mã đơn</div></div>
  </div>
  <div class="cn">${I('bell')}<div class="t"><b>Nhắc 12/01</b>, 3 ngày trước chốt Kỳ chi trả tháng 1, nếu còn kỳ đã nhận tiền mà chưa phân bổ xong.</div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">26</span></a><a href="#">Đang phân bổ <span class="n">1</span></a><a href="#">Chờ xác nhận <span class="n">1</span></a><a href="#">Chờ tiền về <span class="n">1</span></a><a href="#">Đã xác nhận <span class="n">23</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Kỳ đối soát</th><th>Tiền về</th><th class="r">Phải thu</th><th class="r">Thực nhận</th><th class="r">Chênh lệch</th><th class="r">Đơn đã trả</th><th>Trạng thái</th></tr></thead>
      <tbody>${kdsTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–6 / 26</span><span class="sp" style="flex:1"></span><span class="mute">Đơn chưa xác nhận đã trả giữ chờ duyệt, sang kỳ sau</span></div>
  </section>
</div>`;
  const kdsKpi = (n) => `<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Tổng phải thu</span><div class="v">52.400.000đ</div><div class="d">1.219 đơn Đã duyệt</div></div>
    <div class="kpi"><span class="l">Khấu trừ đã biết</span><div class="v">−262.000đ</div><div class="d">Phí thanh toán của kênh 0,5%</div></div>
    <div class="kpi hi"><span class="l">Thực nhận</span><div class="v">50.782.000đ</div><div class="d">VND · ${n ? 'Hà nhập' : 'nhập tay'} · sao kê 15/12</div></div>
    <div class="kpi ox-d"><span class="l">${I('alert', 's16')}Chênh lệch còn lại</span><div class="v">1.356.000đ</div><div class="d">2,6% · vượt ngưỡng 2%</div></div>
  </div>`;
  const alloc = [
    ['on', '6114 0291 4410', 'Trần Minh Quang', '68.000đ', '68.000đ', '68.000đ', 'ok'],
    ['on', '6114 0298 1172', 'Bùi Ngọc Hân', '112.000đ', '112.000đ', '112.000đ', 'ok'],
    ['on', '6114 0302 5531', 'Vũ Đức Toàn', '45.000đ', '31.500đ', '31.500đ', 'thieu', '−13.500đ'],
    ['', '6114 0315 0098', 'Phạm Thu Hằng', '54.000đ', '0đ', '—', 'chua'],
    ['on', '6114 0320 7716', 'Khách chưa đăng nhập', '22.000đ', '22.000đ', '22.000đ', 'ok'],
    ['on', '6114 0333 2190', 'Hoàng Gia Linh', '96.000đ', '96.000đ', '96.000đ', 'ok'],
    ['on', '6114 0347 8823', 'Đỗ Mai Anh', '38.000đ', '28.000đ', '28.000đ', 'thieu', '−10.000đ'],
  ];
  const allocRes = {
    ok: () => `<span class="cst ok">${I('check')}Đã trả</span>`,
    thieu: (d) => `<span class="cst wait">${I('alert')}Trả thiếu ${d}</span><span class="s2">Thu hồi theo đơn</span>`,
    chua: () => `<span class="cst">${I('hourglass')}Chưa trả</span><span class="s2">Sang kỳ sau</span>`,
  };
  const allocTr = alloc.map(r => `<tr><td class="w0"><span class="cbx${r[0] ? ' on' : ''}">${r[0] ? I('tick') : ''}</span></td><td><a class="lk mono" href="#O02">${r[1]}</a><span class="s2">${r[2]}</span></td>
<td class="r">${r[3]}</td><td class="r">${r[4]}</td><td class="r"><b>${r[5]}</b></td><td class="w0">${allocRes[r[6]](r[7])}</td></tr>`).join('');
  const diffKv = kv([
    ['Trả thiếu có mã đơn', '<b>318.000đ</b> · 9 đơn<br><small class="mute">Thu hồi theo đơn</small>'],
    ['Chưa trả', '<b>412.000đ</b> · 6 đơn<br><small class="mute">Giữ chờ duyệt, sang kỳ sau</small>'],
    ['Không có mã đơn', '<b>626.000đ</b><br><small class="mute">Mặc định Chủ hệ thống chịu</small>'],
    ['Chênh tỉ giá', '0đ · tiền tệ gốc VND'],
    'hr', ['Tổng chênh', '<span class="big ox-neg">1.356.000đ</span>']], 'num');
  const o3nhap = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">KDS-LZ-2610</span><span class="cst info">${I('edit')}Đang phân bổ</span></h1>
    <p class="sub"><span>${I('store')}Lazada Affiliate VN · đơn tháng 10</span><span>${I('bank')}Tiền về 15/12</span><span>${I('user')}Bạn nhập · 09:58</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('upload')}Nhập báo cáo trả của kênh</a></div></div>
  ${flow([['now', 'Nhập & phân bổ · Bạn', 'Kế toán · đang làm'], ['', 'Xác nhận', 'Người có Quyền xác nhận Kỳ đối soát'], ['', 'Bút toán khả dụng', 'Hệ thống · đơn đã trả'], ['', 'Chi trả', 'Kỳ tháng 1 · sau chốt 15/12']])}
  ${kdsKpi(0)}
  <div class="cn w">${I('alert')}<div class="t"><b>Chênh lệch 2,6% vượt ngưỡng 2%.</b> Đã báo người có Quyền xác nhận và Kế toán qua chuông, email, Telegram.</div></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Phân bổ theo đơn</h2><span class="sp"></span><span class="seg2"><span class="on">Tất cả 1.219</span><span>Khớp đủ 1.204</span><span>Trả thiếu 9</span><span>Chưa trả 6</span></span></div>
      <table class="tb">
        <thead><tr><th class="w0"><span class="cbx mid"></span></th><th>Đơn · Thành viên</th><th class="r">Phải thu</th><th class="r">Kênh báo trả</th><th class="r">Phân bổ</th><th>Kết quả</th></tr></thead>
        <tbody>${allocTr}<tr class="tot"><td></td><td>1.219 đơn</td><td class="r">52.400.000đ</td><td class="r">51.670.000đ</td><td class="r">51.670.000đ</td><td>1.213 đánh dấu đã trả</td></tr></tbody>
      </table>
      <div class="pn-f"><span class="cbx on">${I('tick')}</span><span>Đã chọn 1.213</span><a class="btn sm sec" href="#">${I('check')}Đánh dấu đã trả</a><span class="sp" style="flex:1"></span><span class="num">1–7 / 1.219</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số thực nhận</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
        <div class="cfld"><label>Thực nhận · tiền tệ gốc</label><span class="cin ok">${I('coin')}<span class="tx num">50.782.000 VND</span></span><span class="h">Sao kê Vietcombank 15/12 · đã đính kèm</span></div>
        <div class="cfld"><label>Khấu trừ đã biết</label><span class="cin">${I('receipt')}<span class="tx num">262.000 VND · phí thanh toán của kênh</span></span></div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Chênh lệch còn lại</h2></div><div class="pn-b">${diffKv}</div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Bạn nhập kỳ này nên không xác nhận được</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#O03-xac-nhan">${I('send')}Gửi xác nhận</a></div>`;
  const o3xn = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">KDS-LZ-2610</span><span class="cst wait">${I('clock')}Chờ xác nhận</span></h1>
    <p class="sub"><span>${I('store')}Lazada Affiliate VN · đơn tháng 10</span><span>${I('bank')}Tiền về 15/12</span><span>${I('send')}Hà gửi 10:05</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('doc')}Sao kê đính kèm</a></div></div>
  ${flow([['done', 'Nhập & phân bổ · Hà', 'Kế toán · 10:05'], ['now', 'Xác nhận · Bạn', 'Có Quyền xác nhận Kỳ đối soát'], ['', 'Bút toán khả dụng', 'Hệ thống · 1.213 đơn'], ['', 'Chi trả', 'Kỳ tháng 1 · sau chốt 15/12']])}
  ${kdsKpi(1)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kết quả phân bổ</h2><span class="sp"></span><a class="more" href="#O03-nhap">Xem từng đơn</a></div>
        <table class="tb">
          <thead><tr><th>Nhóm</th><th class="r">Số đơn</th><th class="r">Phải thu</th><th class="r">Phân bổ</th><th>Sau khi xác nhận</th></tr></thead>
          <tbody>
            <tr><td><span class="cst ok">${I('check')}Khớp đủ</span></td><td class="r">1.204</td><td class="r">50.962.000đ</td><td class="r">50.962.000đ</td><td><span class="nm" style="font-weight:400">Đánh dấu đã trả</span><span class="s2">Bút toán khả dụng</span></td></tr>
            <tr><td><span class="cst wait">${I('alert')}Trả thiếu</span></td><td class="r">9</td><td class="r">1.026.000đ</td><td class="r">708.000đ</td><td><span class="nm" style="font-weight:400">Đã trả + thu hồi theo đơn</span><span class="s2">Thành viên −206.700đ · 9 Bút toán Điều chỉnh</span></td></tr>
            <tr><td><span class="cst">${I('hourglass')}Chưa trả</span></td><td class="r">6</td><td class="r">412.000đ</td><td class="r">0đ</td><td><span class="nm" style="font-weight:400">Giữ chờ duyệt</span><span class="s2">Sang kỳ đối soát sau</span></td></tr>
            <tr><td><span class="cst bad">${I('x')}Không có mã đơn</span></td><td class="r">—</td><td class="r">—</td><td class="r ox-neg">−626.000đ</td><td><span class="nm" style="font-weight:400">Theo lựa chọn bên phải</span><span class="s2">Không đổi Bút toán của đơn đã khớp</span></td></tr>
            <tr class="tot"><td>Tổng</td><td class="r">1.219</td><td class="r">52.400.000đ</td><td class="r">51.044.000đ</td><td>Bằng thực nhận + khấu trừ</td></tr>
          </tbody>
        </table>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Ghi chú của Hà</h2></div><div class="pn-b"><p>Lazada trả gộp, không kèm mã đơn cho 626.000đ. Đã hỏi kênh 15/12, chưa có trả lời.</p></div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Khoản không có mã đơn</h2><span class="sp"></span><b class="num ox-neg">626.000đ</b></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
        <span class="seg2"><span class="on">Chủ hệ thống chịu</span><span>Phân bổ cho Thành viên</span></span>
        ${kv([['Ghi vào', 'Tổn thất · Sổ cái Chủ hệ thống'], ['Thành viên', 'Không bị trừ']])}
        <p class="mute" style="font-size:13px">Phân bổ cho Thành viên cần căn cứ từ kênh và đính tài liệu.</p>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không nhập kỳ này<small>Hà Nguyễn nhập 09:58</small></span></li>
          <li>${I('check')}<span>Thực nhận khớp sao kê đính kèm</span></li>
          <li>${I('check')}<span>Phân bổ + chênh lệch = tổng phải thu</span></li>
          <li class="w">${I('alert')}<span>Chênh lệch 2,6% vượt ngưỡng 2%<small>Không chặn xác nhận</small></span></li>
          <li class="n">${I('info')}<span>Bút toán khả dụng sau chốt 15/12<small>Chi ở Kỳ chi trả tháng 1</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Xác nhận xong, 1.213 đơn sang đã trả, Bút toán của đơn khả dụng</span><a class="btn danger" href="#">${I('back')}Trả lại Hà…</a><a class="btn" href="#">${I('check')}Xác nhận</a></div>`;
  out.push({
    id: 'O03', html: screen('O03', 'Kỳ đối soát', 'FR-23, FR-25, FR-26, extract S-D3, §4.3', 'Hà nhập số thực nhận của Lazada tháng 10, phân bổ cho từng đơn, đánh dấu đã trả. Chênh lệch tách ba phần: có mã đơn → thu hồi theo đơn; chưa trả → kỳ sau; không mã đơn → mặc định Chủ hệ thống chịu. Người có Quyền xác nhận (Phong) xác nhận.',
      frame({ cap: ['MT·a', 'Danh sách kỳ · Kế toán'], url: 'doi-soat/ky', role: 'KT', active: 'O03', crumbs: ['Đơn & đối soát', 'Kỳ đối soát'], body: o3list })
      + frame({ id: 'O03-nhap', cap: ['MT·b', 'Hà nhập thực nhận, phân bổ · chênh 2,6%'], url: 'doi-soat/ky/KDS-LZ-2610', role: 'KT', active: 'O03', crumbs: ['Đơn & đối soát', 'Kỳ đối soát', 'KDS-LZ-2610'], body: o3nhap })
      + frame({ id: 'O03-xac-nhan', cap: ['MT·c', 'Phong xác nhận · chọn xử lý khoản không mã đơn'], url: 'doi-soat/ky/KDS-LZ-2610/xac-nhan', role: 'OW', active: 'O03', crumbs: ['Đơn & đối soát', 'Kỳ đối soát', 'KDS-LZ-2610'], body: o3xn }),
      css('O03') + `#O03 .g-2-1 .tb .s2{white-space:nowrap}#O03 .pn-h .seg2 span{padding:0 10px}`)
  });

  // =====================================================================
  // O04 · File đối soát: tải lên · duyệt
  // =====================================================================
  const dsRows = [
    ['', 'DS-2612-008', 'dienmay-nhaxinh_t11.xlsx', 'AccessTrade · Điện máy Nhà Xinh', 'Tháng 11', 'Bạn', '16/12 09:40 · lần tải 2', '642', '636', '6', `<span class="cst wait">${I('clock')}Chờ duyệt</span>`, `<a class="btn sm lock" aria-disabled="true">${I('lock')}Duyệt</a><span class="s2">Bạn tải lên</span>`, '#O04-cua-toi'],
    ['sel', 'DS-2612-007', 'lazada_t11.csv', 'Lazada Affiliate VN', 'Tháng 11', 'Minh Anh', '15/12 17:20', '1.284', '1.271', '13', `<span class="cst wait">${I('clock')}Chờ duyệt</span>`, `<a class="btn sm" href="#O04-duyet">${I('check')}Xem, duyệt</a>`, '#O04-duyet'],
    ['', 'DS-2611-031', 'lazada_t10.csv', 'Lazada Affiliate VN', 'Tháng 10', 'Minh Anh', '14/11 15:02', '1.236', '1.236', '0', `<span class="cst ok">${I('check')}Đã duyệt</span><span class="s2">Hà · 14/11</span>`, `<a class="btn sm sec" href="#">Mở</a>`, '#'],
    ['', 'DS-2611-029', 'dienmay-nhaxinh_t10.xlsx', 'AccessTrade · Điện máy Nhà Xinh', 'Tháng 10', 'Hà Nguyễn', '12/11 10:15', '318', '318', '0', `<span class="cst ok">${I('check')}Đã duyệt</span><span class="s2">Phong · 12/11</span>`, `<a class="btn sm sec" href="#">Mở</a>`, '#'],
    ['', 'DS-2611-027', 'lazada_t10_ban-cu.csv', 'Lazada Affiliate VN', 'Tháng 10', 'Minh Anh', '11/11 16:40', '1.236', '1.236', '0', `<span class="cst bad">${I('x')}Từ chối</span><span class="s2">Phong · sai bản báo cáo</span>`, `<a class="btn sm sec" href="#">Mở</a>`, '#'],
  ];
  const dsTr = dsRows.map(r => `<tr${r[0] ? ` class="${r[0]}"` : ''}><td><a class="lk mono" href="${r[12]}">${r[1]}</a><span class="s2 mono">${r[2]}</span></td><td><span class="nm" style="font-weight:400">${r[3]}</span><span class="s2">${r[4]}</span></td>
<td><span class="nm" style="font-weight:400">${r[5]}</span><span class="s2">${r[6]}</span></td><td class="r">${r[7]}</td><td class="r">${r[8]}</td><td class="r">${r[9] !== '0' ? `<b class="ox-neg">${r[9]}</b>` : '<span class="mute">0</span>'}</td><td class="w0">${r[10]}</td><td class="w0">${r[11]}</td></tr>`).join('');
  const o4list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>File đối soát</h1>
    <p class="sub"><span>${I('upload')}Cho Chương trình nhập file</span><span>${I('lock')}Người tải lên không duyệt file đó</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}File mẫu theo Chương trình</a></div></div>
  <div class="o4-drop">${I('upload')}<div><b>Kéo file vào đây hoặc chọn file</b><small>CSV, Excel · đọc theo bảng ánh xạ cột của Chương trình · tải lại cùng file không tạo đơn trùng</small></div><span class="fsel"><small>Chương trình</small>Chọn${I('chev-d')}</span><a class="btn sec" href="#">Chọn file</a></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">31</span></a><a href="#">Chờ duyệt <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">27</span></a><a href="#">Từ chối <span class="n">2</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>File</th><th>Chương trình · kỳ</th><th>Tải lên</th><th class="r">Dòng</th><th class="r">Hợp lệ</th><th class="r">Lỗi</th><th>Trạng thái</th><th></th></tr></thead>
      <tbody>${dsTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–5 / 31</span><span class="sp" style="flex:1"></span><span class="mute">Đơn tạo từ file mang nhãn nguồn, hiện khi xác minh chi trả</span></div>
  </section>
</div>`;
  const errRows = [
    ['57', 'AT-1129-88412', 'sub_id', 'Sub_id không đúng mẫu', '"m4821"'],
    ['103', 'AT-1129-90233', 'commission', 'Không phải số', '"12,5k"'],
    ['219', 'AT-1130-00071', 'order_time', 'Ngoài kỳ của file', '03/12/2026'],
    ['340', '—', 'order_id', 'Thiếu mã đơn', '(trống)'],
    ['412', 'AT-1130-01544', 'status', 'Trạng thái chưa ánh xạ', '"on_hold"'],
    ['588', 'AT-1130-02210', 'currency', 'Tiền tệ không hỗ trợ', '"THB"'],
  ];
  const errTr = errRows.map(r => `<tr><td class="r num">${r[0]}</td><td class="mono">${r[1]}</td><td class="mono">${r[2]}</td><td><span class="flg d">${I('x')}${r[3]}</span></td><td class="mono">${r[4]}</td></tr>`).join('');
  const o4mine = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">DS-2612-008</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('store')}AccessTrade · Điện máy Nhà Xinh · tháng 11</span><span class="mono">dienmay-nhaxinh_t11.xlsx</span><span>${I('user')}Bạn tải lên · 09:40</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Tải danh sách lỗi</a></div></div>
  ${flow([['done', 'Tải lên · Bạn', 'Kế toán · 16/12 09:40'], ['now', 'Duyệt', 'Tài khoản khác bạn · đã báo Minh Anh, Phong'], ['', 'Tạo Đơn ghi nhận', 'Hệ thống · nhãn nguồn File đối soát']])}
  <div class="cn ok">${I('check')}<div class="t"><b>Tải lại lần 2:</b> 624 dòng đã có từ lần 1 nên không tạo trùng. 12 dòng vừa sửa nay hợp lệ.</div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Tổng dòng</span><div class="v">642</div><div class="d">Lần 1 lúc 09:12 · 18 lỗi</div></div>
    <div class="kpi hi"><span class="l">Hợp lệ</span><div class="v">636</div><div class="d">598 đơn mới · 38 cập nhật</div></div>
    <div class="kpi ox-d"><span class="l">Dòng lỗi</span><div class="v">6</div><div class="d">Bỏ qua khi duyệt</div></div>
    <div class="kpi"><span class="l">Hoa hồng dòng hợp lệ</span><div class="v">18.420.000đ</div><div class="d">VND</div></div>
  </div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Dòng lỗi</h2><span class="sp"></span><span class="mute">6 dòng</span></div>
      <table class="tb">
        <thead><tr><th class="r">Dòng</th><th>Mã đơn</th><th>Cột</th><th>Lỗi</th><th>Giá trị trong file</th></tr></thead>
        <tbody>${errTr}</tbody>
      </table>
      <div class="pn-f">${I('info', 's16')}<span>Dòng 412: Super Admin đã được báo trạng thái lạ "on_hold"</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>File</h2></div><div class="pn-b">
        ${kv([['Bộ kết nối', 'Bộ kết nối chung · ánh xạ cột v3'], ['Kỳ', '01/11 – 30/11/2026'], ['Mã băm', '<span class="mono">7c1e…a04b</span>'], ['Lần tải', '2 · lần 1 lúc 09:12']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Ai duyệt được</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="d">${I('x')}<span>Bạn<small>Người tải file không duyệt file đó</small></span></li>
          <li>${I('check')}<span>Minh Anh · Kế toán<small>Đã báo 09:41</small></span></li>
          <li>${I('check')}<span>Phong Trần · Owner<small>Đã báo 09:41</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Bạn tải file này lên nên không duyệt được</span><a class="btn danger" href="#">${I('trash')}Hủy file</a><a class="btn sec" href="#">${I('upload')}Tải lại bản sửa</a><a class="btn lock" aria-disabled="true">${I('lock')}Duyệt</a></div>`;
  const prevRows = [
    ['2', '3301 7781 0042', 'm10233-app-l7781', 'Nguyễn Thị Lan', '1.390.000đ', '74.000đ', 'Delivered', ST.cho],
    ['3', '3301 7790 2215', 'm20871-web-l7790', 'Bùi Ngọc Hân', '459.000đ', '27.500đ', 'Delivered', ST.cho],
    ['4', '3301 7802 6618', 'm3301-app-l7802', 'Trần Minh Quang', '2.190.000đ', '87.600đ', 'Completed', ST.ok],
    ['5', '3301 7811 0930', 'g-web-91ac02', 'Khách chưa đăng nhập', '320.000đ', '16.000đ', 'Completed', ST.ok],
    ['6', '3301 7815 4471', 'm41190-app-l7815', 'Lê Thu Hà', '780.000đ', '31.200đ', 'Cancelled', ST.huy],
  ];
  const prevTr = prevRows.map(r => `<tr><td class="r num">${r[0]}</td><td><span class="mono">${r[1]}</span><span class="s2 mono">${r[2]}</span></td><td>${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]}</td><td><span class="nm mono" style="font-weight:400;font-size:13px">${r[6]}</span></td><td class="w0">${r[7]}</td></tr>`).join('');
  const o4review = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">DS-2612-007</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('store')}Lazada Affiliate VN · tháng 11</span><span class="mono">lazada_t11.csv</span><span>${I('user')}Minh Anh tải lên · 15/12 17:20</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Tải file gốc</a></div></div>
  ${flow([['done', 'Tải lên · Minh Anh', 'Kế toán · 15/12 17:20'], ['now', 'Duyệt · Bạn', 'Tài khoản khác người tải lên'], ['', 'Tạo Đơn ghi nhận', 'Hệ thống · nhãn nguồn File đối soát']])}
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Tổng dòng</span><div class="v">1.284</div><div class="d">Lần tải 1</div></div>
    <div class="kpi hi"><span class="l">Hợp lệ</span><div class="v">1.271</div><div class="d">1.198 đơn mới · 73 cập nhật</div></div>
    <div class="kpi ox-d"><span class="l">Dòng lỗi</span><div class="v">13</div><div class="d">Thiếu Sub_id 9 · ngoài kỳ 4</div></div>
    <div class="kpi"><span class="l">Hoa hồng dòng hợp lệ</span><div class="v">61.240.000đ</div><div class="d">VND</div></div>
  </div>
  <section class="pn"><div class="pn-h"><h2>Xem trước dòng hợp lệ</h2><span class="sp"></span><span class="mute">Trạng thái kênh → Trạng thái đơn theo bảng ánh xạ</span></div>
    <table class="tb">
      <thead><tr><th class="r">Dòng</th><th>Mã đơn · Sub_id</th><th>Thành viên</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng</th><th>Kênh báo</th><th>Trạng thái đơn</th></tr></thead>
      <tbody>${prevTr}</tbody>
    </table>
  </section>
</div>
<div class="abar"><span class="note">${I('info')}Duyệt xong, 13 dòng lỗi bị bỏ qua và Minh Anh được báo</span><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#O04-duyet">${I('check')}Duyệt file</a></div>
<div class="dscrim"></div><div class="dlg">
  ${dlgHead('check', 'Duyệt DS-2612-007?', 'O04')}
  <div class="big">1.271 dòng</div>
  <p class="mute" style="margin:-4px 0 16px">Lazada Affiliate VN · tháng 11 · Minh Anh tải lên</p>
  <ul class="chk2">
    <li class="n">${I('receipt')}<span>Tạo 1.198 Đơn ghi nhận, cập nhật 73<small>Khóa (Nhà bán, mã đơn, mã dòng) · không tạo trùng</small></span></li>
    <li class="n">${I('upload')}<span>Đơn mang nhãn nguồn File đối soát<small>Hiện khi xác minh Yêu cầu chi trả</small></span></li>
    <li class="w">${I('x')}<span>13 dòng lỗi bị bỏ qua<small>Minh Anh sửa rồi tải lại</small></span></li>
    <li class="n">${I('history')}<span>Ghi Nhật ký kiểm toán: người duyệt, thời điểm</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#O04">Hủy</a><a class="btn" href="#O04">${I('check')}Duyệt file</a></div>
</div>`;
  out.push({
    id: 'O04', html: screen('O04', 'File đối soát', 'FR-86, FR-25, FR-29, extract S-D4', 'Kế toán tải file theo bảng ánh xạ cột; hệ thống báo dòng lỗi, tải lại cùng file không tạo đơn trùng. File ở Chờ duyệt tới khi một tài khoản khác người tải lên duyệt. Hà mở file của chính mình thì nút Duyệt khóa.',
      frame({ cap: ['MT·a', 'Danh sách · Kế toán Hà'], url: 'doi-soat/file', role: 'KT', active: 'O04', crumbs: ['Đơn & đối soát', 'File đối soát'], body: o4list })
      + frame({ id: 'O04-cua-toi', cap: ['MT·b', 'Hà mở file Hà tải lên · dòng lỗi · nút Duyệt khóa'], url: 'doi-soat/file/DS-2612-008', role: 'KT', active: 'O04', crumbs: ['Đơn & đối soát', 'File đối soát', 'DS-2612-008'], body: o4mine })
      + frame({ id: 'O04-duyet', cap: ['MT·c', 'Hà duyệt file Minh Anh tải lên · hộp xác nhận'], url: 'doi-soat/file/DS-2612-007', role: 'KT', active: 'O04', crumbs: ['Đơn & đối soát', 'File đối soát', 'DS-2612-007'], body: o4review }),
      css('O04') + `
#O04 .o4-drop{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:12px;background:var(--canvas);border:1.5px dashed var(--hair)}
#O04 .o4-drop>svg{width:28px;height:28px;color:var(--primary);flex:none}
#O04 .o4-drop>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
#O04 .o4-drop small{font-size:13px;color:var(--ink2)}
#O04 .tb td .btn.sm{white-space:nowrap}`)
  });

  // =====================================================================
  // O05 · Đơn bất thường
  // =====================================================================
  const abn = [
    // [mã, đặt, nhà bán, chương trình, loại (flg), chi tiết, gtt, hoa hồng, liên quan, link]
    ['2410 4482 0931', '08/12', chip('shopee'), 'Shopee Affiliate VN', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'Thiếu Sub_id', '690.000đ', '28.000đ', `<a class="lk mono" href="#U02">KN-2612-0087</a><span class="s2">Linh Vũ đang xử lý</span>`],
    ['5778 9012 3345', '15/12', chip('tiktok'), 'TikTok Shop Affiliate', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'Thiếu Sub_id', '410.000đ', '32.800đ', `<a class="lk mono" href="#U01">KN-2612-0095</a><span class="s2">Chờ Thành viên</span>`],
    ['2410 5530 1209', '11/12', chip('shopee'), 'Shopee Affiliate VN', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'Sub_id không hợp lệ · "m4821-ap"', '1.090.000đ', '43.600đ', '<span class="mute">Chưa có Khiếu nại</span><span class="s2">Giữ tới 10/04/2027</span>'],
    ['6114 0412 7781', '09/12', chip('lazada'), 'Lazada Affiliate VN', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'Hành động "Cài app" · ngoài tập được trả', '0đ', '5.000đ', '<span class="mute">Không trả Thành viên</span><span class="s2">Kênh vẫn trả 5.000đ</span>'],
    ['TMA10590', '14/12', TMA, 'Mạng trực tiếp', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'click_id hết hạn · click 02/11, cửa sổ 30 ngày', '500.000đ', '50.000đ', '<span class="mute">Đã báo Tú Hoàng</span><span class="s2">Quản lý Nhà bán trực tiếp</span>'],
    ['DPX-88410', '13/12', DPX, 'Mạng trực tiếp', `<span class="flg w">${I('alert')}Chưa quy được</span>`, 'click_id thuộc Học Anh Ngữ Online', '1.100.000đ', '110.000đ', '<span class="mute">Đã báo Tú Hoàng</span><span class="s2">Quản lý Nhà bán trực tiếp</span>'],
    ['2410 7710 0042', '06/12', chip('shopee'), 'Shopee qua AccessTrade', `<span class="flg">${I('layers')}Trùng hai Chương trình</span>`, 'Bị loại · giữ Shopee Affiliate VN', '560.000đ', '16.800đ', '<span class="mute">Không sinh Bút toán</span><span class="s2">Lượt giữ lại muộn hơn 14 phút</span>'],
    ['2410 6655 0193', '07/12', chip('shopee'), 'Shopee Affiliate VN', `<span class="flg d">${I('store-x')}Ngành hàng bị chặn</span>`, 'Rượu vang · danh mục cấm', '1.200.000đ', '36.000đ', '<span class="mute">Không sinh Bút toán</span><span class="s2">Thành viên thấy lý do</span>'],
    ['5778 2201 4410', '20/11', chip('tiktok'), 'TikTok Shop Affiliate', `<span class="flg d">${I('alert')}Cờ xung đột</span>`, 'Ghép tay, kênh gửi Sub_id khác', '345.000đ', '27.600đ', `<a class="lk" href="#O05-xung-dot">Ghép tay từ KN-2611-0412</a><span class="s2">Không tạo Bút toán thứ hai</span>`],
  ];
  const abnTr = abn.map((r, i) => `<tr${i === 8 ? ' class="sel"' : ''}><td><a class="lk mono" href="${i === 8 ? '#O05-xung-dot' : '#O02'}">${r[0]}</a><span class="s2">Đặt ${r[1]}</span></td><td>${r[2]}<span class="s2">${r[3]}</span></td>
<td>${r[4]}<span class="s2">${r[5]}</span></td><td class="r">${r[6]}<span class="s2">Hoa hồng ${r[7]}</span></td><td>${r[8]}</td></tr>`).join('');
  const o5a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đơn bất thường</h1>
    <p class="sub"><span>${I('info')}Đơn chưa quy được giữ tới hết hạn khiếu nại 120 ngày, rồi ghi doanh thu Chủ hệ thống</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">19</span></a><a href="#">Chưa quy được <span class="n">14</span></a><a href="#">Trùng hai Chương trình <span class="n">3</span></a><a href="#">Ngành hàng bị chặn <span class="n">1</span></a><a href="#O05-xung-dot">Cờ xung đột <span class="n">1</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã đơn, Sub_id, click_id</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Lý do</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Có Khiếu nại</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">19 đơn · Hoa hồng 1.214.600đ</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Mã đơn</th><th>Nhà bán · Chương trình</th><th>Bất thường</th><th class="r">Giá trị thuần</th><th>Liên quan · xử lý</th></tr></thead>
      <tbody>${abnTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–9 / 19</span><span class="sp" style="flex:1"></span><span class="mute">Ghép tay cho Thành viên đi qua Khiếu nại (CSKH đề xuất, Kế toán duyệt)</span></div>
  </section>
</div>`;
  const side = (t, rows, foot) => `<section class="pn"><div class="pn-h"><h2>${t}</h2></div><div class="pn-b">${kv(rows)}</div>${foot ? `<div class="pn-f">${foot}</div>` : ''}</section>`;
  const o5b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">5778 2201 4410</span>${chip('tiktok')}<span class="cst bad">${I('alert')}Cờ xung đột</span></h1>
    <p class="sub"><span>${I('store')}TikTok Shop Affiliate</span><span>${I('box')}Bình giữ nhiệt 500ml · 345.000đ</span><span>${I('retry')}Gắn cờ lúc đồng bộ 15/12 22:00</span></p></div>
    <div class="acts"><a class="btn sec" href="#O02">${I('receipt')}Chi tiết đơn</a></div></div>
  <div class="cn d">${I('alert')}<div class="t"><b>Đơn đã ghép tay cho Trần Minh Quang, nay kênh gửi về Sub_id của Thành viên khác.</b> Không tạo Bút toán thứ hai.</div></div>
  <div class="g-2">
    ${side(`${I('edit')}Ghép tay · 26/11`, [['Thành viên', 'Trần Minh Quang'], ['Sub_id', '<span class="mono">m3301-app-p4410</span>'], ['Lượt chuyển đổi', '20/11 18:51 · App · trang Sản phẩm'], ['Căn cứ', 'KN-2611-0412 · ảnh đơn khớp 345.000đ'], ['Đề xuất · duyệt', 'Linh Vũ · Minh Anh'], ['Bút toán', '18.000đ · chờ duyệt, chưa vào Yêu cầu chi trả']], `${I('check', 's16')}<span>Đạt 5/5 điều kiện ghép lúc đó</span>`)}
    ${side(`${I('retry')}Kênh gửi về · 15/12`, [['Thành viên', 'Lý Thanh Tùng'], ['Sub_id', '<span class="mono">m5120-web-d0912</span>'], ['Lượt chuyển đổi', '20/11 18:40 · Web · Deal'], ['Kênh báo', 'Đã duyệt · Hoa hồng 27.600đ'], ['Khác biệt', 'Lượt sớm hơn 11 phút, cùng Sản phẩm'], ['Bút toán', 'Chưa tạo']], `${I('info', 's16')}<span>Tùng chưa gửi Khiếu nại nào về đơn này</span>`)}
  </div>
  <section class="pn"><div class="pn-h"><h2>Hướng xử lý</h2></div><div class="pn-b o5-opts">
    <div class="o5-opt on"><span class="o5-r"></span><div><b>Giữ ghép tay cho Quang</b><small>Đóng cờ kèm lý do. Bút toán 18.000đ giữ nguyên.</small></div></div>
    <div class="o5-opt"><span class="o5-r"></span><div><b>Chuyển theo Sub_id kênh</b><small>Đảo Bút toán của Quang, tạo 18.000đ cho Tùng. Báo cả hai. Đi qua duyệt Điều chỉnh.</small></div></div>
  </div>
  <div class="pn-b" style="padding-top:0"><div class="cfld"><label>Lý do (bắt buộc, ghi Nhật ký kiểm toán)</label><span class="cin ta focus"><span class="tx">Ảnh đơn và Lượt chuyển đổi của Quang khớp; lượt của Tùng ở trang Deal, khác phiên. Giữ ghép tay.</span></span></div></div></section>
</div>
<div class="abar"><span class="note">${I('info')}Hướng chuyển theo kênh cần Kế toán khác duyệt như một Điều chỉnh</span><a class="btn sec" href="#">Để sau</a><a class="btn" href="#O05">${I('check')}Giữ ghép tay</a></div>`;
  out.push({
    id: 'O05', html: screen('O05', 'Đơn bất thường', 'FR-21, FR-24, FR-67, FR-103, extract S-D5', 'Một hàng đợi của Kế toán, chia tab theo lý do: chưa quy được (Sub_id lỗi, hành động ngoài tập được trả, click_id hết hạn hoặc sai Nhà bán), trùng hai Chương trình, Ngành hàng bị chặn, cờ xung đột ghép tay. Đơn có Khiếu nại liên kết sang U01/U02.',
      frame({ cap: ['MT·a', 'Tab Tất cả · Kế toán'], url: 'doi-soat/don-bat-thuong', role: 'KT', active: 'O05', crumbs: ['Đơn & đối soát', 'Đơn bất thường'], body: o5a })
      + frame({ id: 'O05-xung-dot', cap: ['MT·b', 'Cờ xung đột ghép tay · chọn hướng xử lý'], url: 'doi-soat/don-bat-thuong/5778-2201-4410', role: 'KT', active: 'O05', crumbs: ['Đơn & đối soát', 'Đơn bất thường', '5778 2201 4410'], body: o5b }),
      css('O05') + `
#O05 .g-2 .kv{grid-template-columns:130px minmax(0,1fr)}
#O05 .o5-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#O05 .o5-opt{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--hair);background:var(--canvas)}
#O05 .o5-opt.on{box-shadow:inset 0 0 0 2px var(--primary);background:var(--ptint)}
#O05 .o5-opt>div{display:flex;flex-direction:column;gap:2px;min-width:0}
#O05 .o5-opt small{font-size:13px;color:var(--ink2)}
#O05 .o5-r{flex:none;width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--ink2);margin-top:2px}
#O05 .o5-opt.on .o5-r{box-shadow:inset 0 0 0 5px var(--primary)}`)
  });

  // =====================================================================
  // O06 · Nhật ký đồng bộ
  // =====================================================================
  const prog = [
    [chip('shopee'), 'Shopee Affiliate VN', 'API · Bộ kết nối riêng', '2 giờ', '09:10', '11:10', `<span class="cst ok">${I('check')}Đúng hạn</span>`],
    [chip('lazada'), 'Lazada Affiliate VN', 'API + file đối soát', '2 giờ', '08:55', '10:55', `<span class="cst ok">${I('check')}Đúng hạn</span>`],
    [chip('tiktok'), 'TikTok Shop Affiliate', 'API · Bộ kết nối riêng', '30 phút', '05:10', 'Thử lại 09:30', `<span class="cst bad">${I('alert')}Trễ 8 chu kỳ</span>`],
    ['<span class="chip mk-direct">Điện máy Nhà Xinh</span>', 'AccessTrade', 'API · Mạng affiliate', '2 giờ', '08:00', '10:00', `<span class="cst ok">${I('check')}Đúng hạn</span>`],
    [TMA, 'Mạng trực tiếp', 'Postback + đồng bộ bù', '6 giờ', '06:00', '12:00', `<span class="cst ok">${I('check')}Postback 09:02</span>`],
    [DPX, 'Mạng trực tiếp', 'Postback + đồng bộ bù', '6 giờ', '06:00', '12:00', `<span class="cst ok">${I('check')}Postback 08:47</span>`],
  ];
  const progTr = prog.map((r, i) => `<tr${i === 2 ? ' class="sel"' : ''}><td>${r[0]}<span class="s2">${r[1]}</span></td><td>${r[2]}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td><td>${r[5]}</td><td class="w0">${r[6]}</td><td class="w0"><a class="btn sm sec" href="#O06-chay-lai">${I('retry')}Chạy lại</a></td></tr>`).join('');
  const runs = [
    ['09:10', chip('shopee'), 'Định kỳ', '07:10 → 09:10', '412', '1.208', '0', `<span class="cst ok">${I('check')}Xong</span>`, 'Hệ thống'],
    ['09:00', chip('tiktok'), 'Định kỳ', 'từ 05:10', '0', '0', '1', `<span class="cst bad">${I('x')}Lỗi 503</span>`, 'Hệ thống'],
    ['08:55', chip('lazada'), 'Định kỳ', '06:55 → 08:55', '96', '311', '2', `<span class="cst wait">${I('alert')}Xong, có lỗi</span>`, 'Hệ thống'],
    ['08:30', chip('tiktok'), 'Định kỳ', 'từ 05:10', '0', '0', '1', `<span class="cst bad">${I('x')}Lỗi 503</span>`, 'Hệ thống'],
    ['08:00', '<span class="chip mk-direct">Điện máy Nhà Xinh</span>', 'Định kỳ', '06:00 → 08:00', '18', '40', '0', `<span class="cst ok">${I('check')}Xong</span>`, 'Hệ thống'],
    ['15/12 14:22', chip('shopee'), 'Chạy lại', '01/12 → 05/12', '0', '37', '0', `<span class="cst ok">${I('check')}Xong</span><span class="s2">Không tạo đơn trùng</span>`, 'Hà Nguyễn'],
  ];
  const runTr = runs.map(r => `<tr><td class="nw">${r[0]}</td><td>${r[1]}</td><td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">${r[8]}</span></td><td class="nw">${r[3]}</td><td class="r">${r[4]}</td><td class="r">${r[5]}</td><td class="r">${r[6] !== '0' ? `<b class="ox-neg">${r[6]}</b>` : '<span class="mute">0</span>'}</td><td class="w0">${r[7]}</td></tr>`).join('');
  const o6page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đồng bộ đơn</h1>
    <p class="sub"><span>${I('clock')}09:20, 16/12</span><span>${I('history')}Mỗi lần chạy lại ghi Nhật ký kiểm toán</span></p></div>
    <div class="acts"><a class="btn" href="#O06-chay-lai">${I('retry')}Chạy lại…</a></div></div>
  <div class="cn d">${I('alert')}<div class="t"><b>TikTok Shop trễ 8 chu kỳ</b>, lần thành công cuối 05:10, kênh trả lỗi 503. Cảnh báo từ 06:45 tới Super Admin và Kế toán.</div><a class="btn sm sec" href="#Q03">Xem cảnh báo</a></div>
  <section class="pn"><div class="pn-h"><h2>Theo Chương trình</h2><span class="sp"></span><span class="mute">Cảnh báo khi trễ quá 2 chu kỳ</span></div>
    <table class="tb">
      <thead><tr><th>Nhà bán · Chương trình</th><th>Cách lấy đơn</th><th class="r">Chu kỳ</th><th class="r">Thành công cuối</th><th>Lần kế</th><th>Trạng thái</th><th></th></tr></thead>
      <tbody>${progTr}</tbody>
    </table>
  </section>
  <section class="pn"><div class="pn-h"><h2>Nhật ký các lần chạy</h2><span class="sp"></span><span class="fsel"><small>Chương trình</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span></div>
    <table class="tb">
      <thead><tr><th>Lúc</th><th>Nhà bán</th><th>Loại · người chạy</th><th>Khoảng dữ liệu</th><th class="r">Đơn mới</th><th class="r">Cập nhật</th><th class="r">Lỗi</th><th>Kết quả</th></tr></thead>
      <tbody>${runTr}</tbody>
    </table>
    <div class="pn-f"><span class="num">1–6 / 214 hôm nay</span><span class="sp" style="flex:1"></span><span class="mute">Đồng bộ lại cùng khoảng không tạo Đơn ghi nhận trùng</span></div>
  </section>
</div>`;
  const o6dlg = `<div class="dscrim"></div><div class="dlg">
  ${dlgHead('retry', 'Chạy lại đồng bộ', 'O06')}
  <div class="cfld"><label>Chương trình</label><span class="cin">${I('store')}<span class="tx">TikTok Shop Affiliate</span>${I('chev-d')}</span></div>
  <div class="cfld"><label>Khoảng thời gian</label><span class="o6-rng"><span class="cin focus">${I('cal')}<span class="tx">16/12 05:00</span></span><span class="mute">→</span><span class="cin">${I('cal')}<span class="tx">16/12 09:20</span></span></span><span class="h">Theo thời điểm cập nhật đơn</span></div>
  <div class="cfld"><label>Lý do (ghi Nhật ký kiểm toán)</label><span class="cin ta"><span class="tx">Kênh lỗi 503 từ 05:40, hoạt động lại 09:18. Lấy bù ngay, không chờ chu kỳ.</span></span></div>
  <ul class="chk2">
    <li class="n">${I('layers')}<span>Không tạo Đơn ghi nhận trùng<small>Đơn đã có chỉ cập nhật trạng thái</small></span></li>
    <li class="n">${I('sliders')}<span>Dùng hạn mức gọi riêng của đồng bộ đơn</span></li>
  </ul>
  <div class="btns2"><a class="btn sec" href="#O06">Hủy</a><a class="btn" href="#O06">${I('retry')}Chạy lại</a></div>
</div>`;
  out.push({
    id: 'O06', html: screen('O06', 'Nhật ký đồng bộ', 'FR-20, NFR-2, NFR-6, NFR-10, extract S-D1', 'Mỗi Chương trình một chu kỳ; trễ quá 2 chu kỳ thì cảnh báo. Mỗi lần chạy ghi số đơn mới, cập nhật, lỗi. Super Admin hoặc Kế toán chạy lại cho một khoảng thời gian; không tạo đơn trùng, ghi Nhật ký kiểm toán.',
      frame({ cap: ['MT·a', 'Kế toán · TikTok Shop trễ 8 chu kỳ'], url: 'doi-soat/dong-bo', role: 'KT', active: 'O06', crumbs: ['Đơn & đối soát', 'Đồng bộ đơn'], body: o6page })
      + frame({ id: 'O06-chay-lai', cap: ['MT·b', 'Hộp thoại chạy lại cho một khoảng thời gian'], url: 'doi-soat/dong-bo', role: 'KT', active: 'O06', crumbs: ['Đơn & đối soát', 'Đồng bộ đơn'], body: o6page + o6dlg }),
      css('O06') + `#O06 .o6-rng{display:flex;align-items:center;gap:8px}#O06 .o6-rng .cin{flex:1}#O06 .pn-h .fsel{height:32px}`)
  });

  // =====================================================================
  // P09 · Điều chỉnh & ghi nhận thủ công
  // =====================================================================
  const adj = [
    // [mã, người · lúc, loại, căn cứ, Thành viên, số tiền, +/-, thanh ngưỡng, hành động, lớp]
    ['DC-2612-017', 'Linh Vũ · CSKH · 09:12', 'Điều chỉnh dương', 'KN-2612-0102 · áp sai lớp Chính sách', 'Bùi Ngọc Hân', '+120.000đ', 'pos', thr(28, 24, '260.000 / 500.000đ dương'), `<a class="btn sm" href="#P09-duyet">${I('check')}Xem, duyệt</a>`, 'sel'],
    ['GN-2612-009', 'Linh Vũ · CSKH · 09:45', 'Ghi nhận thủ công', 'KN-2612-0087 · đơn 2410 4482 0931', 'Vũ Đức Toàn', '+18.200đ', 'pos', '<span class="mute">Không tính ngưỡng</span><span class="s2">Tạo Đơn ghi nhận</span>', `<a class="btn sm sec" href="#">Xem, duyệt</a>`, ''],
    ['DC-2612-018', 'Minh Anh · Rủi ro · 08:30', 'Điều chỉnh âm', 'Đảo Thưởng giới thiệu · tự giới thiệu', 'Đỗ Mai Anh', '−35.000đ', 'neg', thr(0, 7, '35.000 / 500.000đ âm'), `<a class="btn sm sec" href="#">Xem, duyệt</a>`, ''],
    ['DC-2612-015', 'Linh Vũ · CSKH · 15/12', 'Điều chỉnh dương', 'Thưởng khuyến mại 12.12 không ghi', 'Lê Thu Hà', '+5.000đ', 'pos', thr(0, 1, '5.000 / 500.000đ dương'), `<a class="btn sm sec" href="#">Xem, duyệt</a>`, ''],
    ['DC-2612-016', 'Bạn · 15/12 17:05', 'Điều chỉnh dương', 'Phí chuyển khoản thu nhầm kỳ 11', 'Trần Minh Quang', '+60.000đ', 'pos', thr(0, 12, '60.000 / 500.000đ dương'), `<a class="btn sm lock" aria-disabled="true">${I('lock')}Bạn đề xuất</a><span class="s2">Chờ Minh Anh</span>`, 'busy'],
    ['DC-2612-019', 'Bạn · 08:40', 'Điều chỉnh âm', 'Thu hồi sau thời hạn · 6114 0187 3320', 'Đinh Quốc Khánh', '−260.000đ', 'neg', thr(0, 52, '260.000 > 200.000đ/Bút toán', true), `<span class="cst wait">${I('clock')}Vượt ngưỡng</span><span class="s2">Người có Quyền duyệt</span>`, 'busy'],
  ];
  const adjTr = adj.map(r => `<tr${r[9] ? ` class="${r[9]}"` : ''}><td><a class="lk mono" href="${r[0] === 'DC-2612-017' ? '#P09-duyet' : r[0] === 'DC-2612-019' ? '#P09-vuot' : '#'}">${r[0]}</a><span class="s2">${r[1]}</span></td>
<td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">${r[3]}</span></td><td>${r[4]}</td><td class="r"><b class="ox-${r[6]}">${r[5]}</b></td><td>${r[7]}</td><td class="w0">${r[8]}</td></tr>`).join('');
  const p9list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Điều chỉnh</h1>
    <p class="sub"><span>${I('sliders')}Bạn tự duyệt được: tới 200.000đ/Bút toán · 500.000đ cộng dồn 30 ngày/Thành viên, tính riêng dương và âm</span></p></div>
    <div class="acts"><a class="btn" href="#">${I('plus')}Đề xuất điều chỉnh</a></div></div>
  <nav class="utabs"><a class="on" href="#">Đang chờ <span class="n">6</span></a><a href="#">Chờ bạn duyệt <span class="n">4</span></a><a href="#">Bạn đề xuất <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">86</span></a><a href="#">Từ chối <span class="n">5</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã đề xuất, Thành viên, mã đơn</span>
    <span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Người đề xuất</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">6 đề xuất</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Đề xuất</th><th>Loại · căn cứ</th><th>Thành viên</th><th class="r">Số tiền</th><th>Cộng dồn 30 ngày</th><th></th></tr></thead>
      <tbody>${adjTr}</tbody>
    </table>
    <div class="pn-f">${I('info', 's16')}<span>Vượt ngưỡng: người có Quyền duyệt Điều chỉnh vượt ngưỡng duyệt. Ghi nhận thủ công: Kế toán khác người đề xuất duyệt.</span></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('users', 's16')}Đề xuất được từ Kế toán, CSKH, Kiểm soát rủi ro. Không ai duyệt đề xuất của chính mình.</p>
</div>`;
  const p9duyet = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">DC-2612-017</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('plus')}Điều chỉnh dương</span><span>${I('user')}Bùi Ngọc Hân · Thành viên</span><span>${I('msg')}Từ KN-2612-0102</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Sổ của Hân</a></div></div>
  ${flow([['done', 'Đề xuất · Linh', 'CSKH · 16/12 09:12'], ['now', 'Duyệt · Bạn', 'Kế toán khác người đề xuất'], ['', 'Ghi Bút toán', 'Hệ thống · báo Hân']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Điều chỉnh</h2><span class="sp"></span><b class="num ox-pos" style="font-size:20px">+120.000đ</b></div><div class="pn-b">
        ${kv([['Đơn liên quan', `${chip('shopee')} <a class="lk mono" href="#O02">2410 6620 4418</a> · Túi xách da nữ`], ['Đặt đơn', '12/12/2026 00:31 · Hoa hồng thực tế 1.200.000đ'], ['Đã áp', 'HT-05 · lớp nền Thời trang 70% → 840.000đ'], ['Đúng ra', 'HT-09 · Kỳ 12.12, Shopee + Thời trang 80% → 960.000đ'], ['Lý do của Linh', 'Đơn đặt sau 00:00 12/12 nhưng hệ thống áp lớp nền. Đính ảnh đơn và mô phỏng HT-09.']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Trước và sau</h2></div>
        <table class="tb">
          <thead><tr><th>Của Hân</th><th class="r">Trước</th><th class="r">Sau</th></tr></thead>
          <tbody>
            <tr><td>Hoàn tiền đơn 2410 6620 4418</td><td class="r">840.000đ</td><td class="r"><b>960.000đ</b></td></tr>
            <tr><td>Số dư chờ duyệt<span class="s2">Điều chỉnh gắn đơn chờ duyệt theo đơn</span></td><td class="r">1.140.000đ</td><td class="r"><b>1.260.000đ</b></td></tr>
            <tr><td>Số dư khả dụng<span class="s2">930.000đ trong YC-2612-00427</span></td><td class="r">930.000đ</td><td class="r">930.000đ</td></tr>
          </tbody>
        </table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Ngưỡng tự duyệt</h2><span class="sp"></span><span class="cst ok">${I('check')}Trong ngưỡng</span></div><div class="pn-b" style="display:flex;flex-direction:column;gap:16px">
        <div><div class="p9-l"><span>Mỗi Bút toán</span><b class="num">120.000 / 200.000đ</b></div>${thr(0, 60, 'Còn 80.000đ')}</div>
        <div><div class="p9-l"><span>Cộng dồn dương 30 ngày</span><b class="num">260.000 / 500.000đ</b></div>${thr(28, 24, 'Đã có 140.000đ · đề xuất này 120.000đ')}</div>
        ${kv([['17/11 → 16/12', '<span class="mono">DC-2611-088</span> · 25/11 · +140.000đ<br><small class="mute">Minh Anh duyệt</small>'], ['Âm 30 ngày', '0đ']], 'num')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}4/4 đạt</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không đề xuất điều chỉnh này</span></li>
          <li>${I('check')}<span>Hân không liên quan tới tài khoản của bạn</span></li>
          <li>${I('check')}<span>Có căn cứ đính kèm<small>Ảnh đơn · kết quả mô phỏng HT-09</small></span></li>
          <li>${I('check')}<span>Không trùng điều chỉnh khác cho đơn này</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Duyệt xong, Hân nhận thông báo kèm đơn liên quan</span><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#P09">${I('check')}Duyệt</a></div>`;
  const p9vuot = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">DC-2612-019</span><span class="cst wait">${I('clock')}Chờ duyệt vượt ngưỡng</span></h1>
    <p class="sub"><span>${I('minus')}Điều chỉnh âm</span><span>${I('user')}Đinh Quốc Khánh · Thành viên</span><span>${I('send')}Hà đề xuất 08:40</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Sổ của Khánh</a></div></div>
  ${flow([['done', 'Đề xuất · Hà', 'Kế toán · 16/12 08:40'], ['now', 'Duyệt vượt ngưỡng · Bạn', 'Có Quyền duyệt Điều chỉnh vượt ngưỡng'], ['', 'Ghi Bút toán', 'Hệ thống · trừ Số dư khả dụng']])}
  <div class="cn w">${I('alert')}<div class="t"><b>Vượt ngưỡng tự duyệt:</b> 260.000đ lớn hơn 200.000đ mỗi Bút toán, nên Kế toán không duyệt được.</div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Điều chỉnh</h2><span class="sp"></span><b class="num ox-neg" style="font-size:20px">−260.000đ</b></div><div class="pn-b">
        ${kv([['Đơn liên quan', `${chip('lazada')} <a class="lk mono" href="#O01">6114 0187 3320</a> · Máy ép chậm 200W`], ['Kênh thu hồi', '10/12/2026 · toàn phần · Hoa hồng 400.000đ'], ['Thời hạn thu hồi', 'Lazada 60 ngày · hết 24/11'], ['Hiện ghi ở', 'Sổ cái Chủ hệ thống · chưa trừ Khánh'], ['Lý do của Hà', 'Kênh trừ thẳng vào kỳ trả tháng 11. Đơn đã chi cho Khánh ở Kỳ tháng 10.']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Trước và sau</h2></div>
        <table class="tb">
          <thead><tr><th>Của Khánh</th><th class="r">Trước</th><th class="r">Sau</th></tr></thead>
          <tbody>
            <tr><td>Số dư khả dụng<span class="s2">Phần âm bù dần vào Bút toán khả dụng sau</span></td><td class="r">120.000đ</td><td class="r"><b class="ox-neg">−140.000đ</b></td></tr>
            <tr><td>Số dư chờ duyệt</td><td class="r">45.000đ</td><td class="r">45.000đ</td></tr>
            <tr><td>Đã chi</td><td class="r">1.320.000đ</td><td class="r">1.320.000đ</td></tr>
          </tbody>
        </table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Ngưỡng tự duyệt</h2><span class="sp"></span><span class="cst bad">${I('x')}Vượt</span></div><div class="pn-b" style="display:flex;flex-direction:column;gap:16px">
        <div><div class="p9-l"><span>Mỗi Bút toán</span><b class="num ox-neg">260.000 / 200.000đ</b></div>${thr(0, 100, 'Vượt 60.000đ', true)}</div>
        <div><div class="p9-l"><span>Cộng dồn âm 30 ngày</span><b class="num">260.000 / 500.000đ</b></div>${thr(0, 52, 'Chưa có điều chỉnh âm nào trước đó')}</div>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không đề xuất điều chỉnh này</span></li>
          <li>${I('check')}<span>Khánh không liên quan tới tài khoản của bạn</span></li>
          <li class="w">${I('alert')}<span>Số dư khả dụng sẽ âm −140.000đ<small>Quá 180 ngày chưa bù thì vào hàng Xóa nợ</small></span></li>
          <li class="n">${I('bell')}<span>Khánh nhận thông báo kèm đơn liên quan</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Từ chối thì Chủ hệ thống chịu 260.000đ, ghi Tổn thất</span><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#P09">${I('check')}Duyệt trừ</a></div>`;
  out.push({
    id: 'P09', html: screen('P09', 'Điều chỉnh & ghi nhận thủ công', 'FR-26, FR-67, §4.2 L456–457, L520, extract S-E5', 'Kế toán, CSKH, Kiểm soát rủi ro đề xuất. Trong ngưỡng (200.000đ/Bút toán, 500.000đ cộng dồn 30 ngày cho một Thành viên, tính riêng dương và âm) thì Kế toán khác người đề xuất duyệt; vượt ngưỡng thì người có Quyền duyệt Điều chỉnh vượt ngưỡng. Thanh ngưỡng hiện cộng dồn trên mọi màn.',
      frame({ cap: ['MT·a', 'Hàng chờ · Kế toán Hà'], url: 'chi-tra/dieu-chinh', role: 'KT', active: 'P09', crumbs: ['Chi trả', 'Điều chỉnh'], body: p9list })
      + frame({ id: 'P09-duyet', cap: ['MT·b', 'Hà duyệt đề xuất của Linh · trong ngưỡng'], url: 'chi-tra/dieu-chinh/DC-2612-017', role: 'KT', active: 'P09', crumbs: ['Chi trả', 'Điều chỉnh', 'DC-2612-017'], body: p9duyet })
      + frame({ id: 'P09-vuot', cap: ['MT·c', 'Phong duyệt đề xuất của Hà · vượt ngưỡng'], url: 'chi-tra/dieu-chinh/DC-2612-019', role: 'OW', active: 'P09', crumbs: ['Chi trả', 'Điều chỉnh vượt ngưỡng', 'DC-2612-019'], body: p9vuot }),
      css('P09') + `#P09 .p9-l{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:8px;font-size:14px}#P09 .p9-l span{color:var(--ink2)}#P09 .tb .ox-thr{min-width:170px}#P09 .col .kv{grid-template-columns:120px minmax(0,1fr)}`)
  });

  // =====================================================================
  // P10 · Xóa nợ
  // =====================================================================
  const debt = [
    ['', 'Phan Thị Hoa', 'm2210', '−212.000đ', '20/05/2026', '210 ngày', 'Thu hồi đơn Lazada', '6114 9920 1180', 'Đăng nhập cuối 03/2026', `<span class="cst wait">${I('clock')}Đã đề xuất</span><span class="s2">XN-2612-002</span>`],
    ['', 'Lý Minh Đức', 'm1804', '−36.500đ', '11/05/2026', '219 ngày', 'Đảo Thưởng giới thiệu', 'GT-02', 'Không hoạt động', `<span class="cst wait">${I('clock')}Đã đề xuất</span><span class="s2">XN-2612-002</span>`],
    ['', 'Ngô Thanh Tâm', 'm3377', '−84.000đ', '02/06/2026', '197 ngày', 'Thu hồi đơn Shopee', '2410 0912 7731', 'Đơn cuối 04/2026', `<span class="cst wait">${I('clock')}Đã đề xuất</span><span class="s2">XN-2612-002</span>`],
    ['on', 'Trương Văn Lực', 'm4120', '−72.000đ', '08/06/2026', '191 ngày', 'Điều chỉnh âm', 'DC-2606-011', 'Không hoạt động', `<span class="cst info">${I('check')}Đủ điều kiện</span>`],
    ['on', 'Mai Hồng Nhung', 'm5092', '−48.000đ', '15/06/2026', '184 ngày', 'Thu hồi đơn TikTok Shop', '5778 1120 3390', `<span class="flg w">${I('clock')}Có 22.000đ chờ duyệt</span>`, `<span class="cst info">${I('check')}Đủ điều kiện</span>`],
  ];
  const debtTr = debt.map(r => `<tr${r[0] ? ' class="sel"' : ''}><td class="w0">${r[9].includes('Đã đề xuất') ? '<span class="cbx" style="opacity:.4"></span>' : `<span class="cbx on">${I('tick')}</span>`}</td><td><a class="lk" href="#P11">${r[1]}</a><span class="s2 mono">${r[2]}</span></td><td class="r"><b class="ox-neg">${r[3]}</b></td><td><span class="nw">${r[4]}</span><span class="s2">${r[5]}</span></td>
<td><span class="nm" style="font-weight:400">${r[6]}</span><span class="s2 mono">${r[7]}</span></td><td>${r[8]}</td><td class="w0">${r[9]}</td></tr>`).join('');
  const p10list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Xóa nợ</h1>
    <p class="sub"><span>${I('clock')}Số dư khả dụng âm quá 180 ngày chưa bù</span><span>${I('lock')}Kế toán đề xuất · người có Quyền duyệt Xóa nợ duyệt</span></p></div>
    <div class="acts"><a class="btn sec" href="#W02">${I('chart')}Báo cáo tuổi nợ</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi"><span class="l">Âm dưới 90 ngày</span><div class="v">3.120.000đ</div><div class="d">41 Thành viên · đang bù dần</div></div>
    <div class="kpi"><span class="l">Âm 90–180 ngày</span><div class="v">684.000đ</div><div class="d">9 Thành viên</div></div>
    <div class="kpi hi"><span class="l">Âm quá 180 ngày</span><div class="v">452.500đ</div><div class="d">5 Thành viên · 3 đã đề xuất</div></div>
    <div class="kpi"><span class="l">Đã xóa nợ năm 2026</span><div class="v">1.036.000đ</div><div class="d">12 Thành viên · ghi Tổn thất</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Quá 180 ngày <span class="n">5</span></a><a href="#">Đã đề xuất <span class="n">3</span></a><a href="#">Đã xóa nợ <span class="n">12</span></a><a href="#">Bị trả lại <span class="n">1</span></a></nav>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0"><span class="cbx mid"></span></th><th>Thành viên</th><th class="r">Số dư khả dụng</th><th>Âm từ</th><th>Nguồn âm</th><th>Hoạt động</th><th>Trạng thái</th></tr></thead>
      <tbody>${debtTr}</tbody>
    </table>
    <div class="pn-f"><span class="cbx on">${I('tick')}</span><span>Đã chọn 2 · 120.000đ</span><a class="btn sm" href="#">${I('send')}Đề xuất xóa nợ</a><span class="sp" style="flex:1"></span><span class="mute">Bút toán khả dụng về sau vẫn bù vào phần âm cho tới lúc duyệt</span></div>
  </section>
</div>`;
  const xn = [
    ['Phan Thị Hoa', 'm2210', '−212.000đ', '210 ngày', 'Thu hồi đơn Lazada 6114 9920 1180', '0đ'],
    ['Lý Minh Đức', 'm1804', '−36.500đ', '219 ngày', 'Đảo Thưởng giới thiệu GT-02', '0đ'],
    ['Ngô Thanh Tâm', 'm3377', '−84.000đ', '197 ngày', 'Thu hồi đơn Shopee 2410 0912 7731', '0đ'],
  ];
  const xnTr = xn.map(r => `<tr><td><a class="lk" href="#P11">${r[0]}</a><span class="s2 mono">${r[1]}</span></td><td class="r"><b class="ox-neg">${r[2]}</b><span class="s2">${r[3]}</span></td><td><span class="nm" style="font-weight:400">${r[4]}</span><span class="s2">Chờ duyệt ${r[5]} · không còn khoản bù</span></td><td class="r"><b>${r[2].replace('−', '+')}</b><span class="s2">Về 0đ</span></td><td class="w0"><a class="btn sm txt" href="#" aria-label="Gỡ khỏi đề xuất">${I('minus')}Gỡ</a></td></tr>`).join('');
  const p10duyet = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono">XN-2612-002</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('users')}3 Thành viên</span><span>${I('send')}Hà đề xuất 15/12 16:00</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất danh sách</a></div></div>
  ${flow([['done', 'Đề xuất · Hà', 'Kế toán · 15/12 16:00'], ['now', 'Duyệt · Bạn', 'Có Quyền duyệt Xóa nợ'], ['', 'Bút toán Xóa nợ', 'Hệ thống · ghi Tổn thất']])}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Thành viên trong đề xuất</h2></div>
      <table class="tb">
        <thead><tr><th>Thành viên</th><th class="r">Số dư âm</th><th>Nguồn âm</th><th class="r">Bút toán Xóa nợ</th><th class="w0"></th></tr></thead>
        <tbody>${xnTr}<tr class="tot"><td>3 Thành viên</td><td class="r">−332.500đ</td><td></td><td class="r">+332.500đ</td><td></td></tr></tbody>
      </table>
      <div class="pn-f">${I('info', 's16')}<span>Gỡ một Thành viên thì Thành viên đó về hàng Quá 180 ngày</span></div>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Sau khi duyệt</h2></div><div class="pn-b">
        ${kv([['Số dư khả dụng', 'Cả 3 về 0đ'], ['Sổ cái', 'Tổn thất +332.500đ'], ['Thành viên thấy', 'Bút toán Xóa nợ trong Sổ hoàn tiền'], 'hr', ['Tổng xóa', '<span class="big">332.500đ</span>']], 'num')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra</h2><span class="sp"></span><span class="cst ok">${I('check')}4/4 đạt</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không đề xuất Xóa nợ này</span></li>
          <li>${I('check')}<span>Không Thành viên nào liên quan tới tài khoản của bạn</span></li>
          <li>${I('check')}<span>Cả 3 âm quá 180 ngày tính tới hôm nay</span></li>
          <li>${I('check')}<span>Không còn Bút toán chờ duyệt để bù</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Bút toán Xóa nợ không sửa được; sai thì sửa bằng Điều chỉnh</span><a class="btn danger" href="#">${I('back')}Trả lại Hà…</a><a class="btn" href="#P10">${I('check')}Duyệt xóa nợ</a></div>`;
  out.push({
    id: 'P10', html: screen('P10', 'Xóa nợ', 'FR-26, FR-74, §4.2 L458, extract S-E6', 'Số dư khả dụng âm quá 180 ngày không bù được vào hàng Xóa nợ. Kế toán chọn và đề xuất; người có Quyền duyệt Xóa nợ (Phong) duyệt. Bút toán Xóa nợ đưa số dư về 0, số tiền ghi Tổn thất của Sổ cái Chủ hệ thống.',
      frame({ cap: ['MT·a', 'Kế toán · hàng Quá 180 ngày, chọn 2 để đề xuất'], url: 'chi-tra/xoa-no', role: 'KT', active: 'P10', crumbs: ['Chi trả', 'Xóa nợ'], body: p10list })
      + frame({ id: 'P10-duyet', cap: ['MT·b', 'Phong duyệt đề xuất XN-2612-002'], url: 'chi-tra/xoa-no/XN-2612-002', role: 'OW', active: 'P10', crumbs: ['Chi trả', 'Xóa nợ', 'XN-2612-002'], body: p10duyet }),
      css('P10'))
  });

  // =====================================================================
  // P11 · Tra cứu Thành viên / Sale
  // =====================================================================
  const lanBt = [
    ['Hoàn tiền đơn', '2410 6011 2290', 'Áo khoác dạ nữ', chip('shopee'), 'HT-09 · Kỳ 12.12', 'cho', 'Đơn Chờ duyệt', '64.000đ'],
    ['Thưởng khuyến mại', '2410 6011 2290', 'Thưởng 12.12 +5.000đ/đơn', '', 'KM-03', 'cho', 'Theo đơn nguồn', '5.000đ'],
    ['Hoàn tiền đơn', '5778 4410 0923', 'Kem chống nắng SPF50', chip('tiktok'), 'HT-05 · lớp nền', 'cho', 'Đơn Đã duyệt · chờ kênh trả', '28.000đ'],
    ['Hoàn tiền đơn', '6114 0533 8120', 'Bình đun siêu tốc 1,7L', chip('lazada'), 'HT-05 · lớp nền', 'cho', 'Đơn Chờ duyệt', '18.000đ'],
    ['Thưởng giới thiệu', 'Bạn Hu***g', 'Đơn đầu của bạn được mời', '', 'GT-03', 'cho', 'Theo đơn nguồn', '20.000đ'],
    ['Hoàn tiền đơn', '2410 5981 3307', 'Ốp lưng điện thoại', chip('shopee'), 'HT-05 · lớp nền', 'cho', 'Đơn Chờ duyệt', '7.000đ'],
    ['Hoàn tiền đơn', '2410 1873 5521', 'Nồi chiên không dầu 5,5L', chip('shopee'), 'HT-05 · lớp nền', 'kd', '02/12 · trong YC-2612-00418', '16.000đ'],
    ['Hoàn tiền đơn', '6114 0228 9932', 'Bộ nồi inox 3 đáy 5 món', chip('lazada'), 'HT-05 · lớp nền', 'kd', '28/11 · trong YC-2612-00418', '48.000đ'],
    ['Hoàn tiền đơn', '5778 3301 2045', 'Máy lọc không khí 40m²', chip('tiktok'), 'HT-05 · lớp nền', 'kd', '05/12 · trong YC-2612-00418', '100.000đ'],
    ['Hoàn tiền đơn', '2410 2290 1187', 'Tai nghe không dây chống ồn', chip('shopee'), 'HT-05 · lớp nền', 'kd', '09/12 · trong YC-2612-00418', '31.000đ'],
    ['Thưởng giới thiệu', 'Đơn nguồn của Mi***h', 'Chính sách giới thiệu', '', 'GT-03', 'kd', '11/12 · trong YC-2612-00418', '20.000đ'],
  ];
  const btSt = {
    cho: `<span class="cst wait">${I('clock')}Chờ duyệt</span>`,
    kd: `<span class="cst ok">${I('check')}Khả dụng</span>`,
    chi: `<span class="cst info">${I('bank')}Đã chi</span>`,
    tc: `<span class="cst pri">${I('hourglass')}Chờ nhãn hàng thanh toán</span>`,
    huy: `<span class="cst">${I('x')}Bị hủy</span>`,
  };
  const lanTr = lanBt.map(r => `<tr><td><span class="nm">${r[0]}</span><span class="s2 mono">${r[1]}</span></td><td><span class="nm" style="font-weight:400">${r[2]}</span><span class="s2">${r[3] ? r[3] + ' · ' : ''}${r[4]}</span></td><td class="w0">${btSt[r[5]]}<span class="s2">${r[6]}</span></td><td class="r"><b>${r[7]}</b></td></tr>`).join('');
  const lanHead = (cs) => `<div class="pg-h"><div class="t"><h1>Nguyễn Thị Lan <span class="cst ok">${I('check')}Đang hoạt động</span></h1>
    <p class="sub"><span>${I('user')}Thành viên · <span class="mono">m10233</span></span><span>${I('phone')}<span class="masked">09•• ••• 518</span></span><span>${I('cal')}Tham gia 03/2026</span><span>${I('shield')}Không có cờ</span></p></div>
    <div class="acts">${cs
      ? `<a class="btn sec" href="#O01">${I('receipt')}Đơn của Lan</a><a class="btn sec" href="#U01">${I('msg')}Khiếu nại của Lan</a>`
      : `<a class="btn sec" href="#O01">${I('receipt')}Đơn của Lan</a><a class="btn sec" href="#P09">${I('edit')}Đề xuất điều chỉnh</a>`}</div></div>`;
  const lanKpi = `<div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('clock', 's16')}Số dư chờ duyệt</span><div class="v">142.000đ</div><div class="d">6 Bút toán</div></div>
    <div class="kpi hi"><span class="l">${I('check', 's16')}Số dư khả dụng</span><div class="v">215.000đ</div><div class="d">Cả 215.000đ trong YC-2612-00418 · chi 20/12</div></div>
    <div class="kpi"><span class="l">${I('bank', 's16')}Đã chi</span><div class="v">276.000đ</div><div class="d">2 kỳ · lần cuối 20/11</div></div>
  </div>`;
  const lanYc = (cs) => `<section class="pn"><div class="pn-h"><h2>Yêu cầu chi trả</h2></div>
        <table class="tb"><tbody>
          <tr class="sel"><td>${cs ? '<span class="mono">YC-2612-00418</span>' : '<a class="lk mono" href="#P03">YC-2612-00418</a>'}<span class="s2">Kỳ tháng 12 · chi 20/12</span></td><td class="r"><b>215.000đ</b></td><td class="w0"><span class="cst wait">${I('clock')}Mới</span></td></tr>
          <tr><td><span class="mono">YC-2611-00377</span><span class="s2">Kỳ tháng 11</span></td><td class="r">180.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
          <tr><td><span class="mono">YC-2610-00291</span><span class="s2">Kỳ tháng 10</span></td><td class="r">96.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
        </tbody></table></section>`;
  const lanAcc = (cs) => `<section class="pn"><div class="pn-h"><h2>Tài khoản nhận tiền</h2></div><div class="pn-b">
        ${kv([['Ngân hàng', 'Techcombank'], ['Số tài khoản', '<span class="masked">•••• •••• 6789</span>'], ['Chủ tài khoản', cs ? '<span class="masked">NGUYEN T•• L••</span>' : '<span class="mono">NGUYEN THI LAN</span>'], ['Khai ngày', '03/03/2026']])}
      </div><div class="pn-f">${I('eye-off', 's16')}<span>${cs ? 'CSKH không xem đầy đủ' : 'Xem đầy đủ trong màn xác minh chi trả'}</span></div></section>`;
  const lanFlags = `<section class="pn"><div class="pn-h"><h2>Cờ & khóa</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không có cờ rủi ro</span></li>
          <li>${I('check')}<span>Không bị khóa, không cờ chặn chi</span></li>
          <li>${I('check')}<span>Không liên quan tới tài khoản của bạn</span></li>
        </ul>
      </div></section>`;
  const p11a = `<div class="cbd">
  ${lanHead(false)}
  ${lanKpi}
  <nav class="utabs"><a class="on" href="#">Bút toán <span class="n">11</span></a><a href="#P11-cskh">Lượt chuyển đổi <span class="n">23</span></a><a href="#O01">Đơn ghi nhận <span class="n">9</span></a><a href="#">Yêu cầu chi trả <span class="n">3</span></a><a href="#">Khiếu nại <span class="n">0</span></a></nav>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Bút toán</h2><span class="sp"></span><span class="seg2"><span class="on">Tất cả</span><span>Chờ duyệt</span><span>Khả dụng</span><span>Đã chi</span></span></div>
      <table class="tb">
        <thead><tr><th>Bút toán</th><th>Sản phẩm · Chính sách</th><th>Trạng thái</th><th class="r">Số tiền</th></tr></thead>
        <tbody>${lanTr}</tbody>
      </table>
      <div class="pn-f"><span class="num">11 / 24 Bút toán · 60 ngày qua</span><span class="sp" style="flex:1"></span><a class="more lk" href="#">Xem tất cả</a></div>
    </section>
    <div class="col">${lanYc(false)}${lanAcc(false)}${lanFlags}</div>
  </div>
</div>`;
  const conv = [
    ['16/12 08:12', 'App · trang Sản phẩm', chip('shopee'), 'Robot hút bụi lau nhà VX-30', 'm10233-app-p9031', '<span class="mute">Chưa có đơn</span>'],
    ['12/12 00:09', 'App · Deal 12.12', chip('shopee'), 'Áo khoác dạ nữ', 'm10233-app-p8812', `<a class="lk mono" href="#O02">2410 6011 2290</a>`],
    ['09/12 20:44', 'Web · tìm kiếm', chip('shopee'), 'Tai nghe không dây chống ồn', 'm10233-web-s2290', `<a class="lk mono" href="#O02">2410 2290 1187</a>`],
    ['08/12 21:30', 'App · trang Sản phẩm', chip('tiktok'), 'Kem chống nắng SPF50', 'm10233-app-p4410', `<a class="lk mono" href="#O02">5778 4410 0923</a>`],
    ['05/12 19:02', 'App · Sản phẩm xu hướng', chip('tiktok'), 'Máy lọc không khí 40m²', 'm10233-app-t3301', `<a class="lk mono" href="#O02">5778 3301 2045</a>`],
    ['03/12 11:36', 'Web · trang Sản phẩm', chip('lazada'), 'Bình đun siêu tốc 1,7L', 'm10233-web-p0533', `<a class="lk mono" href="#O02">6114 0533 8120</a>`],
    ['01/12 22:15', 'App · tìm kiếm', chip('lazada'), 'Máy sấy tóc 1800W', 'm10233-app-s0101', '<span class="mute">Chưa có đơn</span>'],
  ];
  const convTr = conv.map(r => `<tr><td><span class="nw">${r[0]}</span><span class="s2">${r[1]}</span></td><td>${r[2]}</td><td><span class="nm" style="font-weight:400">${r[3]}</span><span class="s2 mono">${r[4]}</span></td><td>${r[5]}</td></tr>`).join('');
  const p11b = `<div class="cbd">
  ${lanHead(true)}
  ${lanKpi}
  <nav class="utabs"><a href="#P11">Bút toán <span class="n">11</span></a><a class="on" href="#">Lượt chuyển đổi <span class="n">23</span></a><a href="#O01">Đơn ghi nhận <span class="n">9</span></a><a href="#">Yêu cầu chi trả <span class="n">3</span></a><a href="#U01">Khiếu nại <span class="n">0</span></a></nav>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Lượt chuyển đổi</h2><span class="sp"></span><span class="fsel on"><small>Thời gian</small>30 ngày qua${I('chev-d')}</span></div>
      <table class="tb">
        <thead><tr><th>Thời điểm · nguồn</th><th>Nhà bán</th><th>Sản phẩm · Sub_id</th><th>Đơn</th></tr></thead>
        <tbody>${convTr}</tbody>
      </table>
      <div class="pn-f"><span class="num">7 / 23 lượt</span><span class="sp" style="flex:1"></span><span class="mute">Đơn chưa về: tra thêm ở Đơn chưa quy được trong Khiếu nại</span></div>
    </section>
    <div class="col">${lanYc(true)}${lanAcc(true)}
      <section class="pn"><div class="pn-b"><ul class="chk2">
        <li class="n">${I('info')}<span>CSKH xem được, không có thao tác tài chính<small>Đề xuất ghi nhận thủ công đi từ Khiếu nại</small></span></li>
      </ul></div></section>
    </div>
  </div>
</div>`;
  const vyBt = [
    ['Hoa hồng sale', 'TMA10482', TMA, 'Quà Tết 2027 · link', 'kd', 'Trong YC-2612-00424', '50.000đ', `<span class="flg w">${I('scale')}Đang tranh chấp</span>`],
    ['Hoa hồng sale', 'TMA10377', TMA, '2 hộp · link', 'kd', 'Trong YC-2612-00424', '100.000đ', ''],
    ['Điều chỉnh', 'GDBT-2612-003', TMA, 'Bù trừ một phần TMA10377', 'kd', 'Trong YC-2612-00424', '−50.000đ', ''],
    ['Hoa hồng sale', 'TMA10402', TMA, '2 hộp · link', 'kd', 'Trong YC-2612-00424', '100.000đ', ''],
    ['Hoa hồng sale', 'TMA10455', TMA, '600.000đ · link', 'kd', 'Trong YC-2612-00424', '60.000đ', ''],
    ['Hoa hồng sale', 'TMA10544', TMA, 'Khóa 24/12', 'cho', 'Đơn Chờ duyệt', '50.000đ', ''],
    ['Hoa hồng sale', 'TMA10561', TMA, 'Mã sale VY50', 'cho', 'Đơn Chờ duyệt', '50.000đ', ''],
    ['Hoa hồng sale', 'HAN-31102', HAN, 'Khóa 01/12', 'tc', 'Đơn Đã duyệt', '50.000đ', ''],
    ['Hoa hồng sale', 'TMA10517', TMA, 'Trả hàng 06/12', 'huy', 'KN-2612-0093 đang mở', '50.000đ', ''],
  ];
  const vyTr = vyBt.map(r => `<tr><td><span class="nm">${r[0]}</span><span class="s2 mono">${r[1]}</span></td><td>${r[2]}<span class="s2">${r[3]}</span></td><td class="w0">${btSt[r[4]]}<span class="s2">${r[5]}</span></td><td><div class="flgs">${r[7] || '<span class="mute">—</span>'}</div></td><td class="r">${r[4] === 'huy' ? `<s class="mute">${r[6]}</s>` : `<b${r[6].startsWith('−') ? ' class="ox-neg"' : ''}>${r[6]}</b>`}</td></tr>`).join('');
  const p11c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trần Thảo Vy <span class="cst ok">${I('check')}Đang hoạt động</span></h1>
    <p class="sub"><span>${I('case')}Sale cá nhân · Mã sale <span class="mono">VY50</span></span><span>${I('id')}Số định danh <span class="masked">••••••••1234</span></span><span>${I('user')}Cũng là Thành viên</span></p></div>
    <div class="acts"><span class="seg2"><span>Sổ hoàn tiền</span><span class="on">Sổ hoa hồng sale</span></span></div></div>
  <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <div class="kpi"><span class="l">${I('clock', 's16')}Chờ duyệt</span><div class="v">150.000đ</div><div class="d">Gồm 50.000đ Chờ nhãn hàng thanh toán</div></div>
    <div class="kpi hi"><span class="l">${I('check', 's16')}Khả dụng</span><div class="v">260.000đ</div><div class="d">Cả 260.000đ trong YC-2612-00424</div></div>
    <div class="kpi"><span class="l">${I('bank', 's16')}Đã chi</span><div class="v">1.450.000đ</div><div class="d">3 kỳ · lần cuối 20/11</div></div>
  </div>
  <div class="cn w">${I('scale')}<div class="t"><b>1 đơn đang tranh chấp:</b> TMA10482 · GDBT-2612-004. Yêu cầu chi trả kỳ này cần xác minh lại khi có kết luận.</div><a class="btn sm sec" href="#M06">Giao dịch bù trừ</a></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Bút toán hoa hồng sale</h2><span class="sp"></span><span class="mute">9 / 31</span></div>
      <table class="tb">
        <thead><tr><th>Bút toán</th><th>Nhà bán</th><th>Trạng thái</th><th>Cờ</th><th class="r">Số tiền</th></tr></thead>
        <tbody>${vyTr}</tbody>
      </table>
    </section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Yêu cầu chi trả</h2></div>
        <table class="tb"><tbody>
          <tr class="sel"><td><a class="lk mono" href="#P03">YC-2612-00424</a><span class="s2">Kỳ tháng 12</span></td><td class="r"><b>260.000đ</b></td><td class="w0"><span class="cst wait">${I('clock')}Mới</span></td></tr>
          <tr><td><span class="mono">YC-2611-00398</span><span class="s2">Kỳ tháng 11</span></td><td class="r">380.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
          <tr><td><span class="mono">YC-2610-00312</span><span class="s2">Kỳ tháng 10</span></td><td class="r">520.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
          <tr><td><span class="mono">YC-2609-00240</span><span class="s2">Kỳ tháng 9</span></td><td class="r">550.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Hồ sơ Sale</h2><span class="sp"></span><a class="more" href="#M05">Mở</a></div><div class="pn-b">
        ${kv([['Tài khoản nhận tiền', '<span class="masked">Vietcombank •••• 6789</span>'], ['Thu nhập 2026', '1.450.000đ · dưới ngưỡng 1 tỷ đồng'], ['Khấu trừ thuế', '0đ · Chính sách thuế v1']], 'num')}
      </div></section>
    </div>
  </div>
</div>`;
  out.push({
    id: 'P11', html: screen('P11', 'Tra cứu Thành viên / Sale', 'FR-27, FR-113, FR-67, §4.2, extract S-E7', 'Một trang cho Sổ của Thành viên hoặc Sale: ba con số, Bút toán (loại, trạng thái, phiên bản Chính sách), Lượt chuyển đổi, Yêu cầu chi trả, cờ. Kế toán mở từ yêu cầu chi trả; CSKH chỉ xem, Tài khoản nhận tiền che, không có thao tác tài chính.',
      frame({ cap: ['MT·a', 'Kế toán mở Sổ của Lan từ YC-2612-00418'], url: 'thanh-vien/m10233/so', role: 'KT', active: 'P11', crumbs: ['Chi trả', 'YC-2612-00418', 'Sổ của Lan'], body: p11a })
      + frame({ id: 'P11-cskh', cap: ['MT·b', 'CSKH xem Lan · tab Lượt chuyển đổi, không thao tác tài chính'], url: 'thanh-vien/m10233/luot-chuyen-doi', role: 'CS', active: 'P11', crumbs: ['Hỗ trợ', 'Tra cứu Thành viên', 'Nguyễn Thị Lan'], body: p11b })
      + frame({ id: 'P11-sale', cap: ['MT·c', 'Kế toán xem Sổ hoa hồng sale của Vy · 1 đơn tranh chấp'], url: 'sale/vy50/so-hoa-hong', role: 'KT', active: 'P11', crumbs: ['Chi trả', 'YC-2612-00424', 'Sổ hoa hồng sale của Vy'], body: p11c }),
      css('P11') + `#P11 .col .kv{grid-template-columns:130px minmax(0,1fr)}#P11 .pg-h .acts .seg2{height:36px}`)
  });

  return out;
};
