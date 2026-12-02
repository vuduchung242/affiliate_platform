// Màn CMS đợt 3 · V06–V10 (Hiển thị trên app: đề xuất, ngưỡng, ghép nhóm, danh mục chặn, Yêu cầu gỡ) + Q04 Tìm nhanh + Q05 Trạng thái chung.
// Ngày trong mock: 16/12/2026 (Q05 xung đột: 18/12). Người: Khoa (AV), Ngọc + Bảo Trâm (BT), Hà + Minh Anh (KT), Phong (Owner).
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp chung ----------
  const PIC = {
    vx: s => `https://images.unsplash.com/photo-1558317374-067fb5f30001?w=${s}&h=${s}&fit=crop&auto=format&q=70`,
    fry: s => `https://images.pexels.com/photos/35285814/pexels-photo-35285814.jpeg?auto=compress&cs=tinysrgb&w=${s}&h=${s}&fit=crop`,
    air: s => `https://images.unsplash.com/photo-1765153155226-f617921051b3?w=${s}&h=${s}&fit=crop&auto=format&q=70&crop=right`,
    ear: s => `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=${s}&h=${s}&fit=crop&auto=format&q=70`,
    pwr: s => `https://images.unsplash.com/photo-1760708825913-65a50b3dc39b?w=${s}&h=${s}&fit=crop&auto=format&q=70`,
    kb: s => `https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=${s}&h=${s}&fit=crop&auto=format&q=70`,
  };
  const ph = (url, lab, sz = 40) => `<div class="ph sm" style="width:${sz}px;height:${sz}px;border-radius:8px;flex:none">${I('img')}${url ? `<i class="im" role="img" aria-label="${lab}" style="background-image:url('${url}')"></i>` : ''}</div>`;
  const cst = (cls, ic, txt) => `<span class="cst${cls ? ' ' + cls : ''}">${ic ? I(ic) : ''}${txt}</span>`;
  const flg = (cls, ic, txt) => `<span class="flg${cls ? ' ' + cls : ''}">${I(ic)}${txt}</span>`;
  const tg = (on, lock) => `<span class="tgl${on ? '' : ' off'}" role="switch" aria-checked="${on ? 'true' : 'false'}"${lock ? ' aria-disabled="true" style="opacity:.45"' : ''}></span>`;
  const cbx = on => `<span class="cbx${on ? ' on' : ''}">${on ? I('tick') : ''}</span>`;
  const dlgH = (ic, t) => `<div class="dlg-h"><h2>${I(ic)}${t}</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>`;
  const pager = (txt) => `<span class="sp" style="flex:1"></span><span class="num">${txt}</span><a class="btn sm sec" href="#" aria-label="Trang trước">${I('back')}</a><a class="btn sm sec" href="#" aria-label="Trang sau">${I('chev')}</a>`;
  // CSS dùng chung, mỗi màn tự gắn tiền tố #MÃ
  const baseCss = id => `
#${id} .x-in{display:inline-flex;align-items:baseline;gap:4px;height:34px;padding:0 10px;border-radius:8px;background:var(--canvas);box-shadow:inset 0 0 0 1px var(--hair);font-variant-numeric:tabular-nums;white-space:nowrap;align-items:center}
#${id} .x-in b{font-weight:600}
#${id} .x-in small{font-size:13px;color:var(--ink2)}
#${id} .x-in.chg{box-shadow:inset 0 0 0 2px var(--focus);background:var(--ptint)}
#${id} .x-lst>div{display:flex;gap:12px;align-items:flex-start;padding:12px 20px;border-bottom:1px solid var(--hair)}
#${id} .x-lst>div:last-child{border-bottom:0}
#${id} .x-lst .x-t{flex:1;min-width:0}
#${id} .x-lst .x-t b{font-weight:600;display:block}
#${id} .x-lst .x-t small{display:block;font-size:13px;color:var(--ink2)}
#${id} .x-lst>div>svg{margin-top:2px;color:var(--ink2);flex:none}
#${id} .x-ba{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}
#${id} .x-q{padding:10px 12px;border-radius:8px;background:var(--base);box-shadow:inset 3px 0 0 var(--hair);color:var(--ink)}
#${id} .x-q small{display:block;font-size:13px;color:var(--ink2);margin-top:4px}
#${id} .cin.ta{height:auto;min-height:72px;align-items:flex-start;padding:8px 10px}
#${id} .cin.ta .tx{white-space:normal}
#${id} .dlg .btns2{display:flex;gap:8px;justify-content:flex-end;margin-top:20px}
#${id} .dlg .cfld{margin-top:14px}
#${id} .dlg .chk2{margin:12px 0 0}
#${id} .dlg .chk2 li{min-height:0;padding:6px 0;align-items:flex-start;border-top:0}
#${id} .x-sp{display:flex;gap:12px;align-items:center;min-width:0}
#${id} .tb .s2 .chip{height:20px;padding:0 6px;font-size:12px;vertical-align:1px}
#${id} .x-dim{opacity:.5}
#${id} .x-k{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
#${id} .x-k svg{width:16px;height:16px;color:var(--ink2)}
`;

  // =====================================================================
  // V06 · Đề xuất của Biên tập viên (hàng chờ của Admin vận hành)
  // =====================================================================
  const TY = { deal: ['tag', 'Deal'], spnb: ['star', 'Sản phẩm nổi bật'], vc: ['ticket', 'Voucher'], tt: ['doc', 'Trang tĩnh & FAQ'] };
  const ty = k => `<span class="x-k">${I(TY[k][0])}${TY[k][1]}</span>`;
  const v6q = [
    ['deal', 'Quạt sưởi gốm 2000W', 'shopee', 'Điện Máy Ấm', 'Thêm Deal, ghim đầu Gia dụng', '18:00 16/12 → 23:59 18/12', 'Ngọc', '14:20', flg('', 'check', 'Kiểm tra 4/4 đạt')],
    ['vc', 'Giảm 50.000đ · mã GDXANH50', 'shopee', 'Gia Dụng Xanh Official', 'Thêm Voucher nhập tay', 'Hết hạn 31/12 23:59', 'Bảo Trâm', '11:05', flg('w', 'alert', 'Điều kiện lệch trang Shop')],
    ['tt', 'FAQ "Vì sao đơn chưa hiện?"', '', 'Trang FAQ', 'Sửa câu trả lời · bản 3 → 4', 'Không cần đồng ý lại', 'Ngọc', '10:20', flg('', 'info', 'Chỉ đổi FAQ')],
  ];
  const v6tr = (sel) => v6q.map((r, i) => `<tr class="${i === sel ? 'sel' : ''}"><td>${ty(r[0])}</td>
<td><span class="nm">${r[1]}</span><span class="s2">${r[2] ? chip(r[2]) + ' ' : ''}${r[3]}</span></td>
<td><span class="nm" style="font-weight:400">${r[4]}</span><span class="s2">${r[5]}</span><div class="flgs" style="margin-top:4px">${r[8]}</div></td>
<td><span class="nw">${r[6]}</span><span class="s2">Gửi ${r[7]}</span></td><td class="w0">${I('chev', 's16')}</td></tr>`).join('');
  const v6done = [
    ['spnb', 'Nồi chiên không dầu 5,5L', 'shopee', 'Bếp Việt Official', 'Bảo Trâm', cst('ok', 'check', 'Đã duyệt'), 'Khoa · 15/12 16:02 · hiện tới 22/12'],
    ['deal', 'Máy xay sinh tố cầm tay', 'lazada', 'Bếp Nhỏ', 'Ngọc', cst('bad', 'back', 'Bị trả lại'), 'Khoa · 15/12 17:10 · giá deal lệch 7%'],
    ['vc', 'Giảm 10% · đơn từ 300.000đ', 'tiktok', 'Nhà Xinh Store', 'Ngọc', cst('ok', 'check', 'Đã duyệt'), 'Khoa · 14/12 09:30 · đã tự ẩn khi hết hạn'],
    ['spnb', 'Bộ nồi inox 3 đáy 5 món', 'lazada', 'Inox Việt', 'Ngọc', cst('', 'clock', 'Hết hạn'), 'Deal kết thúc 13/12 trước khi duyệt'],
  ];
  const v6doneTr = v6done.map(r => `<tr><td>${ty(r[0])}</td><td><span class="nm">${r[1]}</span><span class="s2">${chip(r[2])} ${r[3]}</span></td><td class="nw">${r[4]}</td><td class="w0">${r[5]}</td><td><span class="mute">${r[6]}</span></td></tr>`).join('');
  const v6dealDetail = `<section class="pn"><div class="pn-h"><h2>Deal đề xuất</h2><span class="sp"></span>${chip('shopee')}</div><div class="pn-b">
      <div class="x-sp" style="margin-bottom:12px">${ph('', 'Quạt sưởi gốm 2000W', 48)}<div><b>Quạt sưởi gốm 2000W</b><small class="mute" style="display:block;font-size:13px">Điện Máy Ấm · Gia dụng</small></div></div>
      <dl class="kv num" style="grid-template-columns:120px minmax(0,1fr)"><dt>Giá gốc</dt><dd>1.140.000đ</dd><dt>Giá deal</dt><dd><b>890.000đ</b> <span class="mute">−22%</span></dd><dt>Hoàn dự kiến</dt><dd>12.400đ · sau hoàn 877.600đ</dd><dt>Khung giờ</dt><dd>18:00 16/12 → 23:59 18/12</dd><dt>Đã bán</dt><dd>64% · theo Shopee</dd><dt>Vị trí</dt><dd>Ghim đầu · Gia dụng</dd><dt>Nguồn</dt><dd>API Shopee · kiểm 14:55</dd></dl>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Ghi chú của Ngọc</h2></div><div class="pn-b"><div class="x-q">Flash sale 3 ngày, lượng bán +180% trong 7 ngày. Ghim tới hết đợt.<small>Gửi 14:20 · Biên tập viên · Gia dụng</small></div></div></section>
    <section class="pn"><div class="pn-h"><h2>Kiểm tra tự động</h2><span class="sp"></span>${cst('ok', 'check', '4/4 đạt')}</div><div class="pn-b"><ul class="chk2">
      <li>${I('check')}<span>Nhà bán Shopee đang mở</span></li>
      <li>${I('check')}<span>Gia dụng không bị chặn</span></li>
      <li>${I('check')}<span>Giá kiểm 14:55 khớp Giá deal<small>Lệch 0% · ngưỡng tự ẩn 5%</small></span></li>
      <li>${I('check')}<span>Có giờ kết thúc · hiện đồng hồ</span></li>
      <li class="w">${I('info')}<span>Gia dụng đang có 2 Deal ghim<small>Deal này lên vị trí 1</small></span></li>
    </ul></div></section>`;
  const v6vcDetail = `<section class="pn"><div class="pn-h"><h2>Voucher đề xuất</h2><span class="sp"></span>${chip('shopee')}</div><div class="pn-b">
      <dl class="kv num" style="grid-template-columns:120px minmax(0,1fr)"><dt>Mã</dt><dd class="mono">GDXANH50</dd><dt>Mức giảm</dt><dd>50.000đ</dd><dt>Điều kiện</dt><dd>Đơn từ 500.000đ · Gia Dụng Xanh Official</dd><dt>Hiệu lực</dt><dd>16/12 → 31/12 23:59</dd><dt>Ngành hàng</dt><dd>Gia dụng</dd><dt>Nguồn</dt><dd>Bảo Trâm nhập tay · ảnh trang Shop</dd></dl>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>Kiểm tra tự động</h2><span class="sp"></span>${cst('wait', 'alert', '1 cần xem')}</div><div class="pn-b"><ul class="chk2">
      <li>${I('check')}<span>Có thời gian hết hạn</span></li>
      <li>${I('check')}<span>Không trùng Voucher đang hiện</span></li>
      <li class="w">${I('alert')}<span>Trang Shop ghi đơn từ 699.000đ<small>Thu thập 13:00 · khác điều kiện đề xuất</small></span></li>
    </ul></div></section>`;
  const v6page = (sel) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đề xuất của Biên tập viên</h1><p class="sub"><span>${I('inbox')}3 chờ duyệt</span><span>${I('clock')}Chờ từ 10:20</span><span>${I('history')}Mọi quyết định ghi Nhật ký</span></p></div></div>
  <nav class="utabs"><a class="on" href="#">Chờ duyệt <span class="n">3</span></a><a href="#">Bị trả lại <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">14</span></a><a href="#">Đã rút · hết hạn <span class="n">3</span></a><a href="#">Tất cả <span class="n">22</span></a></nav>
  <div class="fbar"><span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Người đề xuất</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">Sắp theo giờ gửi</span></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><table class="tb"><thead><tr><th>Loại</th><th>Đối tượng</th><th>Đề xuất · kiểm tra</th><th>Người gửi</th><th class="w0"></th></tr></thead><tbody>${v6tr(sel)}</tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Đã xử lý 7 ngày</h2><span class="sp"></span><a class="more" href="#">Tất cả</a></div>
        <table class="tb"><tbody>${v6doneTr}</tbody></table></section>
    </div>
    <div class="col">${sel === 0 ? v6dealDetail : v6vcDetail}</div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Người gửi đề xuất không tự duyệt đề xuất của mình</span>
  <a class="btn danger" href="#V06-tra">${I('back')}Trả lại kèm góp ý…</a><a class="btn sec" href="#">${I('edit')}Sửa rồi duyệt</a><a class="btn" href="#">${I('check')}Duyệt</a></div>`;
  const v6dlg = `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Trả lại đề xuất" style="top:150px">
  ${dlgH('back', 'Trả lại đề xuất Voucher')}
  <p class="mute">GDXANH50 · Gia Dụng Xanh Official · Bảo Trâm gửi 11:05</p>
  <div class="cfld"><label>Lý do</label><span class="seg2"><span class="on">Sai điều kiện</span><span>Thiếu căn cứ</span><span>Trùng</span><span>Khác</span></span></div>
  <div class="cfld"><label>Góp ý cho Bảo Trâm (bắt buộc)</label><span class="cin ta focus"><span class="tx">Trang Shop ghi đơn từ 699.000đ, không phải 500.000đ. Sửa điều kiện, đính ảnh mới rồi gửi lại.</span></span><span class="h">Bảo Trâm nhận thông báo trong CMS · góp ý lưu cùng đề xuất</span></div>
  <div class="btns2"><a class="btn sec" href="#V06">Hủy</a><a class="btn danger" href="#V06">${I('back')}Trả lại</a></div>
</div>`;
  const v6mine = [
    ['deal', 'Quạt sưởi gốm 2000W', 'shopee', '14:20', cst('wait', 'clock', 'Chờ duyệt'), '<span class="mute">—</span>', `<a class="btn sm sec" href="#">Rút</a>`],
    ['tt', 'FAQ "Vì sao đơn chưa hiện?"', '', '10:20', cst('wait', 'clock', 'Chờ duyệt'), '<span class="mute">—</span>', `<a class="btn sm sec" href="#">Rút</a>`],
    ['deal', 'Máy xay sinh tố cầm tay', 'lazada', '15/12 16:40', cst('bad', 'back', 'Bị trả lại'), `<div class="x-q" style="font-size:13px">Giá deal lệch 7% so với lần kiểm 15/12 16:00. Kiểm lại giá rồi gửi lại.<small>Khoa · 15/12 17:10</small></div>`, `<a class="btn sm" href="#">${I('edit')}Sửa, gửi lại</a>`],
    ['vc', 'Giảm 10% · Nhà Xinh Store', 'tiktok', '14/12 08:50', cst('ok', 'check', 'Đã duyệt'), '<span class="mute">Khoa · 14/12 09:30 · đã tự ẩn khi hết hạn</span>', ''],
    ['spnb', 'Bộ nồi inox 3 đáy 5 món', 'lazada', '13/12 10:15', cst('', 'clock', 'Hết hạn'), '<span class="mute">Deal kết thúc trước khi duyệt</span>', ''],
    ['tt', 'Trang "Cách nhận hoàn tiền"', '', '11/12 15:02', cst('', 'x', 'Đã rút'), '<span class="mute">Bạn rút 11/12 15:30</span>', ''],
  ];
  const v6mineTr = v6mine.map(r => `<tr><td>${ty(r[0])}</td><td><span class="nm">${r[1]}</span>${r[2] ? `<span class="s2">${chip(r[2])}</span>` : ''}</td><td class="nw">${r[3]}</td><td class="w0">${r[4]}</td><td style="white-space:normal;max-width:380px">${r[5]}</td><td class="w0 r">${r[6]}</td></tr>`).join('');
  out.push({
    id: 'V06', html: screen('V06', 'Đề xuất của Biên tập viên', 'FR-15, FR-93, FR-47, FR-63, extract §4.2', 'Biên tập viên đề xuất Deal, Sản phẩm nổi bật, Voucher, trang tĩnh; Admin vận hành duyệt hoặc trả lại kèm góp ý. Trạng thái đề xuất do UX đặt (PRD không định nghĩa).',
      frame({ cap: ['MT·a', 'Khoa mở hàng chờ · Deal của Ngọc đang chọn'], url: 'hien-thi/de-xuat?trang-thai=cho-duyet', role: 'AV', active: 'V06', crumbs: ['Hiển thị trên app', 'Đề xuất của Biên tập viên'], body: v6page(0) })
      + frame({ cap: ['MT·b', 'Trả lại Voucher của Bảo Trâm — góp ý bắt buộc'], id: 'V06-tra', url: 'hien-thi/de-xuat?trang-thai=cho-duyet', role: 'AV', active: 'V06', crumbs: ['Hiển thị trên app', 'Đề xuất của Biên tập viên'], body: v6page(1) + v6dlg })
      + frame({
        cap: ['MT·c', 'Phía Biên tập viên — Ngọc xem trạng thái đề xuất của mình'], url: 'de-xuat-cua-toi', role: 'BT', active: 'V06', crumbs: ['Đề xuất của tôi'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Đề xuất của tôi</h1><p class="sub"><span>${I('user')}Ngọc Phạm · Gia dụng</span><span>${I('info')}Admin vận hành duyệt</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('ticket')}Đề xuất Voucher</a><a class="btn sec" href="#">${I('doc')}Sửa trang tĩnh</a><a class="btn" href="#">${I('plus')}Đề xuất Deal</a></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">6</span></a><a href="#">Chờ duyệt <span class="n">2</span></a><a href="#">Bị trả lại <span class="n">1</span></a><a href="#">Đã duyệt <span class="n">1</span></a><a href="#">Đã rút · hết hạn <span class="n">2</span></a></nav>
  <section class="pn"><table class="tb"><thead><tr><th>Loại</th><th>Đối tượng</th><th>Gửi</th><th>Trạng thái</th><th>Góp ý · người duyệt</th><th class="w0"></th></tr></thead><tbody>${v6mineTr}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Sản phẩm nổi bật: đề xuất từ trang Sản phẩm xu hướng. Bị trả lại thì sửa và gửi lại, giữ góp ý cũ.</span></div></section>
</div>`
      }),
      baseCss('V06') + `
#V06 .g-2-1{grid-template-columns:minmax(0,1fr) 380px}
#V06 .tb td{vertical-align:top}
#V06 .tb .flgs{flex-wrap:wrap}
#V06 .kv dd{min-width:0}`)
  });

  // =====================================================================
  // V07 · Ngưỡng hiển thị & đăng bài (S-B2)
  // =====================================================================
  const xin = (v, u, chg) => `<span class="x-in${chg ? ' chg' : ''}"><b>${v}</b>${u ? `<small>${u}</small>` : ''}</span>`;
  const v7row = (lab, desc, ctrl, extra = '') => `<div class="v7-r"><div class="v7-l"><b>${lab}</b>${desc ? `<small>${desc}</small>` : ''}${extra}</div><div class="v7-c">${ctrl}</div></div>`;
  const v7page = (chg) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Ngưỡng hiển thị & đăng bài</h1><p class="sub"><span>${I('history')}Sửa lần cuối 02/12 · Khoa Lê</span><span>${I('info')}Áp ngay khi lưu · ghi Nhật ký</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('history')}Lịch sử thay đổi</a></div></div>
  <div class="g-2">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('tag')}Deal & giá trên app</h2></div><div class="pn-b v7-b">
        ${v7row('Nhãn "Sắp cháy hàng"', 'Khi tỉ lệ đã bán từ', xin('80', '%'))}
        ${v7row('Tự ẩn khi giá lệch', 'Giá thực tế lệch Giá deal quá · áp cho Deal, Deal ghim, Sản phẩm nổi bật', xin(chg ? '3' : '5', '%', chg), chg ? `<span class="v7-was">Đang dùng 5%</span>` : '')}
        ${v7row('Báo khi Deal ghim tự ẩn', 'Gửi Admin vận hành', `<span class="cst ok">${I('check')}Luôn bật</span>`)}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('chart')}Nhận định giá</h2><span class="sp"></span>${cst('', 'eye-off', 'Chưa hiện công khai')}</div><div class="pn-b v7-b">
        ${v7row('"Giá thấp trong khung"', 'So với lịch sử giá', xin('90', 'ngày'))}
        ${v7row('"Giá tăng trước đợt giảm"', 'Tăng từ … trong … ngày trước đợt giảm', xin('20', '%') + xin('7', 'ngày'))}
        ${v7row('Dữ liệu tối thiểu', 'Chưa đủ thì không tạo nhận định', xin('30', 'ngày'))}
      </div><div class="pn-f">${I('shield', 's16')}<span>Bật hiện công khai sau khi luật sư xem (PRD §13 Q12) · từ cấm theo <a class="lk" href="#V09">Danh mục cấm</a></span></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('retry')}Gợi ý lại trong Thời gian nghỉ</h2></div><div class="pn-b v7-b">
        ${v7row('Sản phẩm vào Deal mới', '', tg(1))}
        ${v7row('Giá giảm thêm', 'So với lần đăng trước', xin('10', '%'))}
        ${v7row('Lượng bán tăng đột biến', 'Tăng từ … trong … ngày', xin('100', '%') + xin('7', 'ngày'))}
        ${v7row('Bài trước có Hoa hồng cao', 'Thuộc nhóm … bài cao của Ngành hàng trong … ngày', xin('10', '%') + xin('30', 'ngày'))}
      </div><div class="pn-f">${I('info', 's16')}<span>Biên tập viên thấy lý do, vd "Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%"</span></div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('globe')}Theo Kênh MXH</h2><span class="sp"></span><span class="mute">Hôm nay</span></div>
        <table class="tb"><thead><tr><th>Kênh MXH</th><th class="r">Bài/ngày</th><th class="r">Thời gian nghỉ</th><th class="r">Đã đăng</th></tr></thead><tbody>
          <tr><td><span class="x-k">${I('globe')}Fan Page Mualavui Gia dụng</span></td><td class="r">${xin('5', '')}</td><td class="r">${xin('14', 'ngày')}</td><td class="r num">2/5</td></tr>
          <tr><td><span class="x-k">${I('globe')}Fan Page Mualavui Thời trang</span></td><td class="r">${xin('5', '')}</td><td class="r">${xin('14', 'ngày')}</td><td class="r num">1/5</td></tr>
          <tr><td><span class="x-k">${I('camera')}Instagram @mualavui</span></td><td class="r">${xin('5', '')}</td><td class="r">${xin('14', 'ngày')}</td><td class="r num">5/5</td></tr>
          <tr><td><span class="x-k">${I('play')}TikTok @mualavui.giadung</span><span class="s2">Gói tải về, đăng tay</span></td><td class="r">${xin('3', '')}</td><td class="r">${xin('10', 'ngày')}<span class="s2">Đã chỉnh · mặc định 14</span></td><td class="r num">1/3</td></tr>
        </tbody></table>
        <div class="pn-f">${I('lock', 's16')}<span>Chặn đăng vượt giới hạn · không đặt quá giới hạn của nền tảng MXH</span></div></section>
      <section class="pn"><div class="pn-h"><h2>${I('grid')}Thời gian nghỉ theo Ngành hàng</h2><span class="sp"></span><a class="btn sm sec" href="#">${I('plus')}Thêm Ngành hàng</a></div>
        <table class="tb"><thead><tr><th>Ngành hàng</th><th class="r">Thời gian nghỉ</th><th class="w0"></th></tr></thead><tbody>
          <tr><td><span class="nm">Thời trang</span><span class="s2">Mẫu đổi nhanh</span></td><td class="r">${xin('7', 'ngày')}</td><td class="w0"><a class="icbtn" href="#" aria-label="Xóa">${I('trash')}</a></td></tr>
          <tr><td><span class="nm">Mẹ & Bé</span><span class="s2">Tránh lặp với cùng nhóm người theo dõi</span></td><td class="r">${xin('21', 'ngày')}</td><td class="w0"><a class="icbtn" href="#" aria-label="Xóa">${I('trash')}</a></td></tr>
        </tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Ngành hàng có giá trị riêng thì dùng giá trị đó trên mọi kênh</span></div></section>
      <div class="cn">${I('info')}<div class="t"><b>Vẫn soạn được bài trong Thời gian nghỉ.</b> Trình soạn cảnh báo "đã đăng kênh này X ngày trước", không chặn.</div></div>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${chg ? `${I('edit')}1 thay đổi chưa lưu` : `${I('info')}Chưa có thay đổi`}</span><a class="btn sec" href="#">Hủy</a><a class="btn" href="#V07-luu">Lưu</a></div>`;
  out.push({
    id: 'V07', html: screen('V07', 'Ngưỡng hiển thị & đăng bài', 'FR-12, FR-14, FR-43, FR-55, FR-79, S-B2', 'Admin vận hành chỉnh ngưỡng Deal, Nhận định giá, giới hạn bài/ngày, Thời gian nghỉ đăng lại và lý do gợi ý lại. Không phải cấu hình tài chính nên lưu là áp, không qua duyệt.',
      frame({ cap: ['MT·a', 'Khoa hạ ngưỡng tự ẩn 5% → 3% (chưa lưu)'], url: 'hien-thi/nguong', role: 'AV', active: 'V07', crumbs: ['Hiển thị trên app', 'Ngưỡng hiển thị & đăng bài'], body: v7page(true) })
      + frame({
        cap: ['MT·b', 'Bấm Lưu — hộp xác nhận nêu hệ quả ngay'], id: 'V07-luu', url: 'hien-thi/nguong', role: 'AV', active: 'V07', crumbs: ['Hiển thị trên app', 'Ngưỡng hiển thị & đăng bài'],
        body: v7page(true) + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Lưu thay đổi" style="top:180px">
  ${dlgH('sliders', 'Lưu 1 thay đổi?')}
  <table class="tb" style="margin:4px 0 12px"><thead><tr><th>Ngưỡng</th><th class="r">Đang dùng</th><th class="r">Mới</th></tr></thead><tbody><tr><td>Tự ẩn khi giá lệch</td><td class="r">5%</td><td class="r"><b>3%</b></td></tr></tbody></table>
  <ul class="chk2"><li class="w">${I('alert')}<span>14 Deal đang hiện lệch 3–5% sẽ tự ẩn ngay<small>Gồm 2 Deal ghim · bạn nhận thông báo cho từng Deal ghim</small></span></li><li>${I('history')}<span>Ghi Nhật ký: giá trị trước, sau, người sửa</span></li></ul>
  <div class="cfld"><label>Ghi chú (tùy chọn)</label><span class="cin"><span class="ph2">Lý do đổi ngưỡng</span></span></div>
  <div class="btns2"><a class="btn sec" href="#V07">Hủy</a><a class="btn" href="#V07">Lưu và áp ngay</a></div>
</div>`
      }),
      baseCss('V07') + `
#V07 .v7-b{display:flex;flex-direction:column;padding:4px 20px}
#V07 .v7-r{display:flex;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid var(--hair)}
#V07 .v7-r:last-child{border-bottom:0}
#V07 .v7-l{flex:1;min-width:0}
#V07 .v7-l b{font-weight:600;display:block}
#V07 .v7-l small{display:block;font-size:13px;color:var(--ink2)}
#V07 .v7-c{display:flex;gap:8px;align-items:center;flex:none}
#V07 .v7-was{display:inline-block;margin-top:4px;font-size:12px;font-weight:600;color:var(--pf);background:var(--pb);border-radius:4px;padding:1px 6px}
#V07 .tb .x-in{height:30px}
#V07 .tb td{vertical-align:middle}`)
  });

  // =====================================================================
  // V08 · Nhóm sản phẩm tương đương (S-B8)
  // =====================================================================
  const cf = v => { const n = parseFloat(v.replace(',', '.')); return `<span class="v8-cf"><span class="v8-bar"><i style="width:${Math.round(n * 100)}%;background:${n >= 0.9 ? 'var(--primary)' : 'var(--pf)'}"></i></span><b class="num">${v}</b></span>`; };
  const v8q = [
    ['sel', PIC.fry(80), 'Nồi chiên không dầu 5,5L', 'NH-0412', 'Gia dụng', ['shopee', 'lazada', 'tiktok'], 5, '0,86', '1.940', flg('w', 'alert', 'Khác dung lượng')],
    ['', PIC.vx(80), 'Robot hút bụi lau nhà VX-30', 'NH-0388', 'Gia dụng', ['shopee', 'lazada'], 3, '0,93', '3.210', flg('', 'eye', 'Chưa ai xác nhận')],
    ['', PIC.ear(80), 'Tai nghe không dây chống ồn', 'NH-1022', 'Điện tử', ['shopee', 'lazada', 'tiktok'], 4, '0,81', '2.480', flg('w', 'alert', 'Có phụ kiện')],
    ['', PIC.pwr(80), 'Sạc dự phòng 20.000mAh', 'NH-1040', 'Điện tử', ['shopee', 'tiktok'], 3, '0,88', '1.120', flg('w', 'alert', 'Khác model')],
    ['', PIC.air(80), 'Máy lọc không khí 40m²', 'NH-0417', 'Gia dụng', ['shopee', 'tiktok'], 2, '0,89', '860', flg('', 'info', 'Dưới 0,90')],
    ['', '', 'Bình giữ nhiệt inox 750ml', 'NH-0431', 'Gia dụng', ['shopee', 'lazada'], 2, '0,91', '540', flg('w', 'coin', 'Giá chênh 38%')],
    ['', PIC.kb(80), 'Bàn phím cơ không dây', 'NH-1051', 'Điện tử', ['shopee', 'lazada'], 2, '0,84', '610', flg('', 'info', 'Dưới 0,90')],
  ];
  const v8tr = v8q.map(r => `<tr class="${r[0]}"><td><div class="x-sp">${ph(r[1], r[2], 40)}<div style="min-width:0"><span class="nm">${r[2]}</span><span class="s2"><span class="mono">${r[3]}</span> · ${r[4]}</span></div></div></td>
<td><span class="v8-mk">${r[5].map(chip).join('')}</span><span class="s2">${r[6]} sản phẩm</span></td><td>${cf(r[7])}<span class="s2">${r[8]} lượt xem/7 ngày</span></td><td><div class="flgs">${r[9]}</div></td></tr>`).join('');
  const cat = (n, on, lock, s1, s2) => `<div><div class="x-t"><b>${n}</b><small>${s1}</small>${s2 ? `<small${lock ? ' style="color:var(--pf)"' : ''}>${s2}</small>` : ''}</div>${tg(on, lock)}</div>`;
  const v8head = (sub2) => `<div class="pg-h"><div class="t"><h1>Nhóm sản phẩm tương đương</h1><p class="sub"><span>${I('sliders')}Ngưỡng tin cậy dùng 0,90</span><span>${I('eye')}Vào hàng chờ từ 50 lượt xem/7 ngày</span><span>${I('check')}${sub2}</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất bộ mẫu</a></div></div>`;
  const v8right = `<div class="col">
      <section class="pn"><div class="pn-h"><h2>Ghép theo Ngành hàng</h2><span class="sp"></span><span class="mute">2/6 bật</span></div>
        <div class="x-lst">
          ${cat('Gia dụng', 1, 0, 'Bộ mẫu 342 cặp · precision 96,8%')}
          ${cat('Điện tử', 1, 0, 'Bộ mẫu 310 cặp · precision 95,4%')}
          ${cat('Mỹ phẩm', 0, 1, 'Bộ mẫu 300 cặp · precision 91,2%', 'Chưa đạt 95% (SM-8)')}
          ${cat('Mẹ & Bé', 0, 1, 'Bộ mẫu 180/300 cặp', 'Cần đủ 300 cặp mới bật được')}
          ${cat('Thời trang', 0, 1, 'Chưa có bộ mẫu', 'Phong giao Khoa lập bộ mẫu')}
          ${cat('Thể thao', 0, 1, 'Chưa có bộ mẫu')}
        </div>
        <div class="pn-f">${I('info', 's16')}<span>Tắt: so sánh giá chạy không nhóm, không hiện nhãn giá thấp và gợi ý Nhà bán khác</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Thông số</h2><span class="sp"></span><a class="more" href="#">Sửa</a></div><div class="pn-b">
        <dl class="kv num" style="grid-template-columns:170px minmax(0,1fr)"><dt>Tin cậy để dùng</dt><dd>0,90</dd><dt>Vào hàng chờ</dt><dd>50 lượt xem/7 ngày</dd><dt>Mẫu kiểm mỗi tuần</dt><dd>50 nhóm</dd><dt>Precision cần đạt</dt><dd>95% · SM-8</dd><dt>Bộ mẫu mỗi Ngành hàng</dt><dd>Từ 300 cặp</dd></dl></div></section>
    </div>`;
  const v8kpis = `<div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">Chờ duyệt</span><div class="v">12</div><div class="d">Sản phẩm nhiều lượt xem</div></div>
    <div class="kpi"><span class="l">Nhóm đang dùng</span><div class="v">1.284</div><div class="d">Admin vận hành xác nhận 312</div></div>
    <div class="kpi"><span class="l">Precision tuần 50</span><div class="v">96,0%</div><div class="d">48/50 đúng · SM-8 từ 95%</div></div>
    <div class="kpi"><span class="l">Mẫu kiểm tuần 51</span><div class="v">38/50</div><div class="d">Hạn 20/12</div></div>
  </div>`;
  // mẫu kiểm
  const smp = [
    ['Tai nghe không dây chống ồn', 'NH-1022', 'Điện tử', '0,92', 'Hệ thống', 'sai', 'Gộp bản có dây và không dây'],
    ['Sạc dự phòng 20.000mAh', 'NH-1040', 'Điện tử', '0,95', 'Hệ thống', 'sai', 'Sạc nhanh 22,5W và 65W khác model'],
    ['Robot hút bụi lau nhà VX-30', 'NH-0388', 'Gia dụng', '0,93', 'Hệ thống', 'dung', ''],
    ['Bàn phím cơ không dây', 'NH-1051', 'Điện tử', '0,97', 'Khoa xác nhận', 'dung', ''],
    ['Nồi cơm điện tử 1,8L', 'NH-0402', 'Gia dụng', '0,91', 'Hệ thống', 'sai', 'Nắp gài và nắp rời'],
    ['Máy xay sinh tố cầm tay', 'NH-0425', 'Gia dụng', '0,94', 'Hệ thống', '', ''],
    ['Ấm siêu tốc thủy tinh 1,8L', 'NH-0409', 'Gia dụng', '0,96', 'Khoa xác nhận', '', ''],
  ];
  const smpTr = smp.map(r => `<tr><td><span class="nm">${r[0]}</span><span class="s2"><span class="mono">${r[1]}</span> · ${r[2]}</span></td><td>${cf(r[3])}</td><td class="nw">${r[4]}</td>
<td class="w0"><span class="seg2"><span${r[5] === 'dung' ? ' class="on"' : ''}>${I('check')}Đúng</span><span${r[5] === 'sai' ? ' class="on v8-bad"' : ''}>${I('x')}Sai</span></span></td><td><span class="mute">${r[6] || (r[5] ? '' : 'Chưa kiểm')}</span></td></tr>`).join('');
  // chi tiết nhóm
  const cand = [
    [1, PIC.fry(96), 'Nồi chiên không dầu 5.5L BV-55 chống dính', 'shopee', 'Bếp Việt Official', '1.290.000đ', '1.272.000đ', '5,5L · BV-55', '0,97', `<span class="flg">${I('star')}Đại diện</span>`],
    [1, PIC.fry(96), 'Nồi chiên KD Bếp Việt 5,5 lít BV55 bảo hành 12 tháng', 'lazada', 'Bếp Việt Flagship', '1.263.000đ', '1.245.000đ', '5,5L · BV55', '0,94', ''],
    [1, PIC.fry(96), '[Freeship] Nồi chiên 5.5L BV-55 hàng chính hãng', 'tiktok', 'Nhà Xinh Store', '1.250.000đ', '1.237.500đ', '5,5L · BV-55', '0,91', ''],
    [0, PIC.fry(96), 'Nồi chiên không dầu 6,5L BV-65 màn cảm ứng', 'shopee', 'Bếp Việt Official', '1.590.000đ', '1.568.000đ', '6,5L · BV-65', '0,72', flg('d', 'alert', 'Khác dung lượng')],
    [0, '', 'Khay giấy lót nồi chiên 5,5L (100 tờ)', 'lazada', 'Bếp Nhỏ', '59.000đ', '58.000đ', '— · phụ kiện', '0,58', flg('d', 'alert', 'Phụ kiện')],
  ];
  const candTr = cand.map(r => `<tr class="${r[0] ? '' : 'v8-out'}"><td class="w0">${cbx(r[0])}</td><td><div class="x-sp">${ph(r[1], r[2], 48)}<div style="min-width:0"><span class="nm" style="font-weight:400;white-space:normal">${r[2]}</span><span class="s2">${chip(r[3])} ${r[4]}</span>${r[9] ? `<div class="flgs" style="margin-top:4px">${r[9]}</div>` : ""}</div></div></td>
<td class="r"><b class="nw">${r[5]}</b><span class="s2">sau hoàn ${r[6]}</span></td><td class="nw">${r[7]}</td><td>${cf(r[8])}</td></tr>`).join('');
  out.push({
    id: 'V08', html: screen('V08', 'Nhóm sản phẩm tương đương', 'FR-19, SM-8, ĐK-7, S-B8', 'Admin vận hành duyệt nhóm ứng viên, bật ghép theo Ngành hàng khi bộ mẫu đủ 300 cặp và đạt SM-8, kiểm mẫu 50 nhóm mỗi tuần. Chỉ nhóm từ 0,90 hoặc đã xác nhận mới dùng cho so sánh giá.',
      frame({
        cap: ['MT·a', 'Hàng chờ duyệt 12 nhóm · bật ghép theo Ngành hàng'], url: 'hien-thi/nhom-tuong-duong', role: 'AV', active: 'V08', crumbs: ['Hiển thị trên app', 'Nhóm tương đương'],
        body: `<div class="cbd">
  ${v8head('Precision tuần 50: 96,0%')}
  ${v8kpis}
  <div class="g-2-1">
    <div class="col">
      <nav class="utabs"><a class="on" href="#">Chờ duyệt <span class="n">12</span></a><a href="#V08-mau">Mẫu kiểm tuần 51 <span class="n">50</span></a><a href="#">Đã xác nhận <span class="n">312</span></a><a href="#">Đã tách <span class="n">41</span></a></nav>
      <div class="fbar"><span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Độ tin cậy</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">Sắp theo lượt xem</span></div>
      <section class="pn"><table class="tb v8-q"><thead><tr><th>Nhóm</th><th>Nhà bán</th><th>Độ tin cậy · lượt xem</th><th>Lý do cần xem</th></tr></thead><tbody>${v8tr}</tbody></table>
        <div class="pn-f">${pager('1–7 / 12')}</div></section>
    </div>
    ${v8right}
  </div>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Mở nhóm NH-0412 — 5 sản phẩm ứng viên từ 3 sàn, bỏ chọn 2 để tách'], id: 'V08-nhom', url: 'hien-thi/nhom-tuong-duong/NH-0412', role: 'AV', active: 'V08', crumbs: ['Hiển thị trên app', 'Nhóm tương đương', 'NH-0412'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Nồi chiên không dầu 5,5L ${cst('wait', 'clock', 'Chờ duyệt')}</h1><p class="sub"><span class="mono">NH-0412</span><span>${I('grid')}Gia dụng</span><span>${I('sparkle')}Hệ thống ghép 15/12 03:10</span><span>${I('eye')}1.940 lượt xem/7 ngày</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('layers')}Gộp với nhóm khác…</a></div></div>
  <div class="cn w">${I('alert')}<div class="t"><b>2 sản phẩm có thể không tương đương:</b> khác dung lượng, phụ kiện. Đã bỏ chọn, bấm Tách để đưa ra nhóm riêng.</div></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Sản phẩm trong nhóm</h2><span class="sp"></span>${cf('0,86')}</div>
      <table class="tb"><thead><tr><th class="w0"><span class="cbx mid"></span></th><th>Sản phẩm · Nhà bán</th><th class="r">Giá</th><th>Dung lượng · model</th><th>Giống</th></tr></thead><tbody>${candTr}</tbody></table>
      <div class="pn-f">${cbx(1)}<span>Giữ 3 · tách 2</span><a class="btn sm sec" href="#">${I('swap')}Tách 2 sản phẩm ra</a><span class="sp" style="flex:1"></span><a class="btn sm txt" href="#">${I('plus')}Thêm sản phẩm</a></div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Khi xác nhận 3 sản phẩm</h2></div><div class="pn-b"><ul class="chk2">
        <li>${I('check')}<span>So sánh giá giữa Shopee, Lazada, TikTok Shop</span></li>
        <li>${I('check')}<span>Nhãn giá sau hoàn thấp trong nhóm<small>Hiện ở Lazada · 1.245.000đ</small></span></li>
        <li>${I('check')}<span>Gợi ý Nhà bán khác trên trang sản phẩm</span></li>
        <li>${I('check')}<span>Ưu tiên hơn nhóm hệ thống tự ghép<small>Đưa vào mẫu kiểm hằng tuần</small></span></li>
      </ul></div></section>
      <section class="pn"><div class="pn-h"><h2>Lịch sử nhóm</h2></div><div class="x-lst">
        <div>${I('sparkle')}<div class="x-t"><b>Hệ thống ghép 5 sản phẩm</b><small>15/12 03:10 · tin cậy 0,86 · chưa dùng</small></div></div>
        <div>${I('inbox')}<div class="x-t"><b>Vào hàng chờ</b><small>16/12 06:00 · từ 50 lượt xem/7 ngày</small></div></div>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('history')}Xác nhận, tách, gộp đều ghi Nhật ký</span><a class="btn sec" href="#">${I('swap')}Tách 2 sản phẩm</a><a class="btn" href="#">${I('check')}Xác nhận 3 sản phẩm</a></div>`
      })
      + frame({
        cap: ['MT·c', 'Mẫu kiểm tuần 51 — precision Điện tử tụt dưới SM-8, Khoa nhận cảnh báo'], id: 'V08-mau', url: 'hien-thi/nhom-tuong-duong?tab=mau-kiem', role: 'AV', active: 'V08', crumbs: ['Hiển thị trên app', 'Nhóm tương đương', 'Mẫu kiểm tuần 51'],
        body: `<div class="cbd">
  ${v8head('Mẫu kiểm tuần 51: 38/50')}
  <div class="cn d">${I('alert')}<div class="t"><b>Precision mẫu Điện tử tuần 51: 87,5%, dưới 95% (SM-8).</b> Đã báo bạn trong CMS và email. Ghép Điện tử vẫn bật tới khi bạn quyết.</div><a class="btn sm sec" href="#">Nâng ngưỡng tin cậy</a><a class="btn sm danger" href="#">${I('power')}Tắt ghép Điện tử</a></div>
  <div class="g-2-1">
    <div class="col">
      <nav class="utabs"><a href="#V08">Chờ duyệt <span class="n">12</span></a><a class="on" href="#">Mẫu kiểm tuần 51 <span class="n">50</span></a><a href="#">Đã xác nhận <span class="n">312</span></a><a href="#">Đã tách <span class="n">41</span></a></nav>
      <div class="fbar"><span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span><span class="fsel on"><small>Kết quả</small>Sai + chưa kiểm${I('chev-d')}</span><span class="sp"></span><span class="cnt">Lấy ngẫu nhiên từ nhóm đang hiển thị · 14/12</span></div>
      <section class="pn"><table class="tb"><thead><tr><th>Nhóm</th><th>Độ tin cậy</th><th>Nguồn nhóm</th><th>Kết quả</th><th>Ghi chú</th></tr></thead><tbody>${smpTr}</tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Chọn Sai thì nhóm ngừng dùng ngay và vào hàng chờ duyệt</span>${pager('1–7 / 15')}</div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Precision theo Ngành hàng</h2></div>
        <table class="tb"><thead><tr><th>Ngành hàng</th><th class="r">Đã kiểm</th><th class="r">Precision</th></tr></thead><tbody>
          <tr><td>Gia dụng</td><td class="r num">22</td><td class="r"><b class="num">95,5%</b><span class="s2">21 đúng</span></td></tr>
          <tr><td>Điện tử</td><td class="r num">16</td><td class="r"><b class="num" style="color:var(--df)">87,5%</b><span class="s2">14 đúng · dưới 95%</span></td></tr>
          <tr class="tot"><td>Tất cả</td><td class="r">38/50</td><td class="r">92,1%</td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>12 tuần gần đây</h2></div><div class="pn-b">
        <div class="v8-spark" role="img" aria-label="Precision 12 tuần: 96–98%, tuần 51 còn 92,1%">${[97, 96, 98, 97, 96, 97, 98, 96, 97, 96, 96, 92].map((v, i) => `<i style="height:${(v - 88) * 7}px${i === 11 ? ';background:var(--df)' : ''}"></i>`).join('')}</div>
        <div class="v8-axis"><span>Tuần 40</span><span>Mốc 95%</span><span>Tuần 51</span></div></div></section>
    </div>
  </div>
</div>`
      }),
      baseCss('V08') + `
#V08 .g-2-1{grid-template-columns:minmax(0,1fr) 340px}
#V08 .v8-cf{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
#V08 .v8-bar{width:56px;height:6px;border-radius:3px;background:var(--field);overflow:hidden;display:inline-block}
#V08 .v8-bar i{display:block;height:100%;border-radius:3px}
#V08 .v8-mk{display:flex;flex-direction:row;gap:4px;flex-wrap:nowrap}
#V08 .v8-mk .chip{display:inline-flex;align-items:center}
#V08 .v8-mk .chip{height:20px;padding:0 6px;font-size:12px}
#V08 .tb td .chip{height:20px;padding:0 6px;font-size:12px}
#V08 .x-lst>div{align-items:center}
#V08 tr.v8-out td{background:var(--base)}
#V08 tr.v8-out .nm{color:var(--ink2)}
#V08 .seg2 span.v8-bad{color:var(--df)}
#V08 .v8-spark{display:flex;align-items:flex-end;gap:6px;height:80px;border-bottom:1px dashed var(--hair);position:relative}
#V08 .v8-spark i{flex:1;background:var(--primary);border-radius:3px 3px 0 0;opacity:.85}
#V08 .v8-axis{display:flex;justify-content:space-between;font-size:12px;color:var(--ink2);margin-top:6px}
#V08 .v8-q td,#V08 .v8-q th{padding-left:10px;padding-right:10px}
#V08 .v8-q td:first-child,#V08 .v8-q th:first-child{padding-left:20px}
#V08 .kpi .v{font-variant-numeric:tabular-nums}`)
  });

  // =====================================================================
  // V09 · Danh mục cấm & Ngành hàng bị chặn (S-B6)
  // =====================================================================
  const LV = { c: ['bad', 'x', 'Chặn'], r: ['wait', 'clock', 'Chặn tới khi rà soát'], k: ['info', 'check', 'Cho phép kèm kiểm tra'] };
  const lv = k => cst(LV[k][0], LV[k][1], LV[k][2]);
  const TC = { n: ['ok', 'doc', 'Có nguồn'], s: ['w', 'info', 'Suy luận'], u: ['d', 'help', 'Niềm tin chưa kiểm chứng'] };
  const tc = (k, extra) => `<span class="flg${TC[k][0] === 'ok' ? '' : ' ' + TC[k][0]}">${I(TC[k][1])}${TC[k][2]}</span>${extra ? `<span class="s2">${extra}</span>` : ''}`;
  const blk = [
    ['Thuốc lá điện tử', 'Ngành hàng · mọi Nhà bán', 'c', 'Nghị quyết 173/2024/QH15 [D-42]', '', 'n', ''],
    ['Rượu từ 15°', 'Ngành hàng · mọi Nhà bán', 'c', 'Chưa có văn bản dẫn', '', 'u', ''],
    ['Cờ bạc', 'Lĩnh vực', 'c', 'Chưa có văn bản dẫn', '', 'u', ''],
    ['Thuốc, y tế, thực phẩm chức năng, dinh dưỡng trẻ em', 'Ngành hàng · Shopee, Lazada, TikTok Shop', 'r', 'Luật Quảng cáo Đ.20(4), NĐ 342/2025 [D-40][D-41]', 'Gỡ khi: ý kiến luật sư', 'n', 'Nguồn D-40 cần kiểm lại'],
    ['Ngân hàng và thẻ', 'Lĩnh vực', 'r', 'Không có nguồn trực tiếp', 'Gỡ khi: ý kiến luật sư', 's', ''],
    ['Cho vay P2P', 'Lĩnh vực', 'r', 'NĐ 94/2025 [D-44]', 'Gỡ khi: ý kiến luật sư', 'n', 'Nguồn cần kiểm lại'],
    ['Bảo hiểm', 'Lĩnh vực', 'r', 'Luật Kinh doanh bảo hiểm [D-45]', 'Gỡ khi: ý kiến luật sư', 'n', 'Một phần'],
    ['Crypto, tài sản số', 'Lĩnh vực', 'r', 'Nghị quyết 05/2025/NQ-CP [D-43]', 'Gỡ khi: ý kiến luật sư', 'n', 'Nguồn cần kiểm lại'],
    ['Chứng khoán', 'Lĩnh vực', 'r', 'Chưa nghiên cứu', 'Gỡ khi: ý kiến luật sư', 'u', ''],
    ['Bất động sản', 'Lĩnh vực', 'r', 'Luật Kinh doanh BĐS 2023 [D-48]', 'Gỡ khi: ý kiến luật sư', 'n', ''],
    ['Tour trọn gói', 'Ngành hàng · Lĩnh vực Du lịch', 'r', 'Đ.40 Luật Du lịch [D-49] · PRD §13 Q22', 'Gỡ khi: ý kiến luật sư Đ.40', 'n', 'Nguồn cần kiểm lại', 1],
    ['Mỹ phẩm, thực phẩm thường, nhóm đặc biệt NĐ 342', 'Ngành hàng · gồm đồ uống có cồn dưới 15°', 'k', 'NĐ 342/2025 [D-41]', 'Kiểm: giấy tờ công bố', 'n', ''],
    ['Game online', 'Lĩnh vực', 'k', 'NĐ 147/2024 [D-47]', 'Kiểm: game có phép, hiện phân loại độ tuổi', 'n', 'Nguồn cần kiểm lại'],
    ['Viễn thông, SIM', 'Lĩnh vực', 'k', 'Chưa nghiên cứu', 'Kiểm: chỉ kênh chính thức của nhà mạng', 'u', ''],
    ['Khách sạn, vé máy bay', 'Ngành hàng · Lĩnh vực Du lịch', 'k', '[D-49][D-50]', 'Kiểm: giấy phép kinh doanh', 's', ''],
    ['Giáo dục, đào tạo', 'Lĩnh vực', 'k', '[D-41][D-52]', 'Kiểm: giấy phép đào tạo', 'n', ''],
  ];
  const blkTr = blk.map(r => `<tr${r[7] ? ' class="sel"' : ''}><td><span class="nm" style="white-space:normal">${r[0]}</span><span class="s2">${r[1]}</span></td><td class="w0">${lv(r[2])}${r[7] ? `<div class="flgs" style="margin-top:4px">${flg('w', 'hourglass', 'Chờ duyệt hạ mức')}</div>` : ''}</td>
<td style="white-space:normal"><span class="nm" style="font-weight:400">${r[3]}</span>${r[4] ? `<span class="s2">${r[4]}</span>` : ''}</td><td>${tc(r[5], r[6])}</td></tr>`).join('');
  const v9head = (tab) => `<div class="pg-h"><div class="t"><h1>Danh mục cấm & Ngành hàng bị chặn</h1><p class="sub"><span>${I('shield')}Thuộc Hồ sơ pháp lý · áp toàn nền tảng</span><span>${I('mega')}Social Publisher dùng chung</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất</a><a class="btn" href="#">${I('plus')}Thêm mục</a></div></div>
  <nav class="utabs"><a${tab === 1 ? ' class="on"' : ''} href="#V09">Lĩnh vực & Ngành hàng bị chặn <span class="n">16</span></a><a${tab === 2 ? ' class="on"' : ''} href="#V09-tu">Từ & cụm từ cấm <span class="n">42</span></a><a href="#">Chờ duyệt gỡ, hạ mức <span class="n">1</span></a></nav>`;
  const v9list = `<div class="cbd">
  ${v9head(1)}
  <div class="fbar"><span class="fsel"><small>Mức</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Độ tin cậy căn cứ</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Tầng</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">Chặn 3 · Chặn tới khi rà soát 8 · Cho phép kèm kiểm tra 5</span></div>
  <section class="pn"><table class="tb"><thead><tr><th>Nhóm · tầng áp</th><th>Mức</th><th>Căn cứ · điều kiện</th><th>Độ tin cậy căn cứ</th></tr></thead><tbody>${blkTr}</tbody></table>
    <div class="pn-f">${I('lock', 's16')}<span>Thêm mục: áp ngay. Gỡ hoặc hạ mức: cần người có Quyền duyệt danh mục chặn, kèm căn cứ pháp lý.</span></div>
    <div class="pn-f">${I('alert', 's16')}<span>Tài chính, bảo hiểm, cho vay, đầu tư mặc định chặn (giả định PRD) · 5 nguồn cần kiểm lại</span></div></section>
</div>`;
  // từ cấm: chữ bị cấm trên giao diện được viết bằng mã ký tự (đây là dữ liệu danh sách, không phải nhãn)
  const W = {
    re: 'r&#7867; nh&#7845;t', tot: 't&#7889;t nh&#7845;t', nh: 'nh&#7845;t', ks: 'k&#7883;ch s&#224;n', vi: 'v&#237;', nap: 'n&#7841;p', rut: 'r&#250;t ti&#7873;n',
  };
  const wd = [
    [[W.re, W.tot, W.nh], 'So sánh giá tuyệt đối', cst('wait', 'alert', 'Cảnh báo · giữ khi có tài liệu'), 'Bài đăng', '§7, FR-51', 'Khởi tạo'],
    [[W.ks], 'Nhãn giá', cst('bad', 'x', 'Chặn'), 'Nhãn Deal, Bài đăng', 'FR-12, FR-18', 'Khởi tạo'],
    [['bóc phốt', 'sale ảo', 'lừa đảo'], 'Gán động cơ cho Shop', cst('bad', 'x', 'Chặn'), 'Nhận định giá, Bài đăng', 'FR-43', 'Khởi tạo'],
    [['chữa khỏi', 'điều trị dứt điểm', 'thay thế thuốc'], 'Công dụng y tế', cst('bad', 'x', 'Chặn'), 'Bài đăng', 'Luật Quảng cáo Đ.20', 'Khởi tạo'],
    [['giảm cân cấp tốc', 'cam kết hiệu quả 100%'], 'Cam kết quá mức', cst('bad', 'x', 'Chặn'), 'Bài đăng', 'Luật Quảng cáo', 'Khoa · 10/12'],
    [['lãi suất 0%', 'vay nhanh'], 'Tài chính bị chặn', cst('bad', 'x', 'Chặn'), 'Bài đăng, Deal', 'Danh mục chặn: Ngân hàng, P2P', 'Khoa · 08/12'],
    [[W.vi, W.nap, W.rut], 'Thuật ngữ không dùng', cst('bad', 'x', 'Chặn'), 'App, Bài đăng, thông báo', 'NFR-9', 'Khởi tạo'],
    [['hàng auth 1:1', 'replica'], 'Gợi ý hàng giả', cst('bad', 'x', 'Chặn'), 'Bài đăng, Deal', 'Yêu cầu gỡ YG-1214-003', 'Khoa · 14/12'],
  ];
  const wdTr = wd.map(r => `<tr><td><div class="v9-ws">${r[0].map(w => `<span class="v9-w">${w}</span>`).join('')}</div></td><td class="nw">${r[1]}</td><td class="w0">${r[2]}</td><td><span class="nm" style="font-weight:400">${r[3]}</span><span class="s2">${r[4]}</span></td><td class="nw">${r[5]}</td><td class="w0"><a class="icbtn" href="#" aria-label="Thao tác">${I('more')}</a></td></tr>`).join('');
  out.push({
    id: 'V09', html: screen('V09', 'Danh mục cấm & Ngành hàng bị chặn', 'FR-64, FR-49, FR-51, PRD L1884–1900, S-B6', 'Hai danh sách: Lĩnh vực/Ngành hàng bị chặn (16 nhóm khởi tạo) và từ/cụm từ cấm cho AI kiểm tra rủi ro. Admin vận hành thêm mục; gỡ hoặc hạ mức cần người có Quyền duyệt danh mục chặn. Ba tầng: Lĩnh vực bị chặn, Ngành hàng bị chặn trong Nhà bán đa ngành, danh sách loại trừ M2 tự sinh.',
      frame({ cap: ['MT·a', '16 nhóm khởi tạo · mức, căn cứ, độ tin cậy căn cứ'], url: 'hien-thi/danh-muc-cam', role: 'AV', active: 'V09', crumbs: ['Hiển thị trên app', 'Danh mục cấm'], body: v9list })
      + frame({
        cap: ['MT·b', 'Khoa đề xuất hạ mức Tour trọn gói sau ý kiến luật sư'], id: 'V09-ha', url: 'hien-thi/danh-muc-cam/tour-tron-goi', role: 'AV', active: 'V09', crumbs: ['Hiển thị trên app', 'Danh mục cấm', 'Tour trọn gói'],
        body: v9list + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Đề xuất hạ mức" style="top:120px">
  ${dlgH('shield', 'Đổi mức: Tour trọn gói')}
  <p class="mute">Ngành hàng · Lĩnh vực Du lịch · hiện ${LV.r[2]}</p>
  <div class="cfld"><label>Mức mới</label><span class="seg2"><span>${I('x')}Chặn</span><span>${I('clock')}Chặn tới khi rà soát</span><span class="on">${I('check')}Cho phép kèm kiểm tra</span><span>${I('trash')}Gỡ khỏi danh sách</span></span></div>
  <div class="g-2" style="gap:16px">
    <div class="cfld"><label>Căn cứ pháp lý (bắt buộc)</label><span class="cin ta focus"><span class="tx">Ý kiến luật sư 12/12/2026 về Đ.40 Luật Du lịch: giới thiệu được tour của doanh nghiệp có giấy phép lữ hành, không nhận tiền thay.</span></span></div>
    <div class="col" style="gap:0">
      <div class="cfld" style="margin-top:14px"><label>Điều kiện kiểm tra</label><span class="cin">${I('check')}<span class="tx">Nhà bán có giấy phép kinh doanh lữ hành</span></span></div>
      <div class="cfld"><label>Đính kèm</label><span class="cin">${I('doc')}<span class="tx">y-kien-luat-su-tour-1212.pdf</span>${I('check')}</span></div>
    </div>
  </div>
  <div class="cfld"><label>Độ tin cậy căn cứ</label><span class="seg2"><span class="on">Có nguồn</span><span>Suy luận</span><span>Niềm tin chưa kiểm chứng</span></span></div>
  <div class="flow" style="margin-top:16px">
    <div class="s now"><span class="ic">1</span><b>Đề xuất · Bạn</b><small>Admin vận hành</small></div>
    <div class="s"><span class="ic">2</span><b>Duyệt · Phong Trần</b><small>Có Quyền duyệt danh mục chặn</small></div>
    <div class="s"><span class="ic">3</span><b>Áp dụng</b><small>Ngay khi duyệt · ghi Nhật ký</small></div>
  </div>
  <div class="btns2"><span class="mute" style="margin-right:auto;display:flex;gap:6px;align-items:center">${I('lock', 's16')}Bạn không duyệt đề xuất của chính mình</span><a class="btn sec" href="#V09">Hủy</a><a class="btn" href="#V09">${I('send')}Gửi duyệt</a></div>
</div>`
      })
      + frame({
        cap: ['MT·c', 'Tab Từ & cụm từ cấm — AI kiểm tra rủi ro dùng danh sách này'], id: 'V09-tu', url: 'hien-thi/danh-muc-cam?tab=tu-cam', role: 'AV', active: 'V09', crumbs: ['Hiển thị trên app', 'Danh mục cấm', 'Từ & cụm từ cấm'],
        body: `<div class="cbd">
  ${v9head(2)}
  <section class="pn"><div class="pn-b v9-add"><div class="cfld" style="flex:1"><label>Thêm từ hoặc cụm từ</label><span class="cin focus">${I('plus')}<span class="tx">hàng xách tay chính hãng 100%</span></span></div>
    <div class="cfld"><label>Nhóm</label><span class="cin" style="width:210px"><span class="tx">Cam kết quá mức</span>${I('chev-d')}</span></div>
    <div class="cfld"><label>Khi gặp</label><span class="seg2"><span class="on">Chặn</span><span>Cảnh báo</span></span></div>
    <a class="btn" href="#" style="align-self:flex-end">Thêm</a></div>
    <div class="pn-f">${I('info', 's16')}<span>Thêm áp ngay cho lần kiểm tra kế · bài đã duyệt không kiểm lại</span></div></section>
  <div class="fbar"><span class="fsrch">${I('search')}Tìm từ</span><span class="fsel"><small>Nhóm</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Áp cho</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">42 mục · 8 nhóm</span></div>
  <section class="pn"><table class="tb"><thead><tr><th>Từ, cụm từ</th><th>Nhóm</th><th>Khi AI gặp</th><th>Áp cho · căn cứ</th><th>Thêm bởi</th><th class="w0"></th></tr></thead><tbody>${wdTr}</tbody></table>
    <div class="pn-f">${I('lock', 's16')}<span>Gỡ từ cần người có Quyền duyệt danh mục chặn</span>${pager('8 / 8 nhóm')}</div></section>
</div>`
      }),
      baseCss('V09') + `
#V09 .tb td{vertical-align:top;padding-top:9px;padding-bottom:9px}
#V09 .tb .cst{white-space:nowrap}
#V09 .tb td .flg{white-space:nowrap}
#V09 .v9-ws{display:flex;flex-wrap:wrap;gap:6px}
#V09 .v9-w{font-family:ui-monospace,Consolas,monospace;font-size:13px;padding:1px 8px;border-radius:6px;background:var(--field);color:var(--ink)}
#V09 .v9-add{display:flex;gap:12px;align-items:flex-start}
#V09 .dlg .g-2 .cfld{margin-top:14px}`)
  });

  // =====================================================================
  // V10 · Yêu cầu gỡ + nhiệm vụ gỡ tay (S-B7)
  // =====================================================================
  const OB = { sp: 'box', deal: 'tag', vc: 'ticket', bd: 'mega', md: 'play', ls: 'link', cd: 'case' };
  const v10rows = [
    ['YG-1216-005', '16/12 14:05', 'Đại diện nhãn hiệu KoolAir', 'Email · chủ sở hữu nhãn hiệu', 'Sản phẩm giả nhãn hiệu', [['sp', '2 Sản phẩm'], ['deal', '1 Deal']], cst('wait', 'clock', 'Mới'), '—', '<span class="mute">Chưa ai xử lý</span>'],
    ['YG-1216-002', '16/12 09:12', 'Nhà Xinh Store', 'Shop trên TikTok Shop · email', 'Rút quyền dùng video, ảnh', [['md', '4 media'], ['bd', '5 Bài đăng']], cst('info', 'hourglass', 'Chờ gỡ tay 1'), '—', 'Khoa'],
    ['YG-1215-009', '15/12 16:40', 'Trà Mộc An', 'Nhà bán trực tiếp · Cổng Nhà bán', 'Sale quảng cáo sai giá', [['ls', '1 Link sale'], ['cd', '1 Mã sale']], cst('info', 'spin', 'Đang xử lý'), '—', 'Tú Hoàng'],
    ['YG-1214-003', '14/12 10:02', 'Cơ quan quản lý TMĐT', 'Công văn', 'Quảng cáo thực phẩm chức năng', [['sp', '1 Sản phẩm'], ['bd', '2 Bài đăng']], cst('ok', 'check', 'Hoàn tất'), '14/12 15:30<span class="s2">5 giờ 28 phút</span>', 'Khoa'],
    ['YG-1212-001', '12/12 08:40', 'Bếp Nhỏ', 'Shop trên Lazada · email', 'Voucher đã ngừng', [['vc', '1 Voucher']], cst('ok', 'check', 'Hoàn tất'), '12/12 09:05<span class="s2">25 phút</span>', 'Khoa'],
    ['YG-1210-004', '10/12 13:15', 'Gia Dụng Xanh Official', 'Shop trên Shopee · email', 'Ảnh sản phẩm cũ', [['sp', '1 Sản phẩm']], cst('ok', 'check', 'Hoàn tất'), '10/12 14:02<span class="s2">47 phút</span>', 'Khoa'],
  ];
  const v10tr = v10rows.map(r => `<tr><td><a class="lk mono" href="#V10-ct">${r[0]}</a><span class="s2">Nhận ${r[1]}</span></td><td><span class="nm">${r[2]}</span><span class="s2">${r[3]}</span></td><td style="white-space:normal">${r[4]}</td>
<td><div class="v10-ob">${r[5].map(o => `<span class="x-k">${I(OB[o[0]])}${o[1]}</span>`).join('')}</div></td><td class="w0">${r[6]}</td><td class="nw">${r[7]}</td><td class="nw">${r[8]}</td></tr>`).join('');
  const v10posts = [
    ['BD-1211-020', 'Ấm siêu tốc thủy tinh 1,8L', 'globe', 'Fan Page Mualavui Gia dụng', 'Đã đăng 11/12', 'Gỡ qua API', cst('ok', 'check', 'Đã gỡ 09:20')],
    ['BD-1213-004', 'Story · Ấm siêu tốc', 'camera', 'Instagram Story', 'Đã đăng 13/12', 'Story hết hạn 24 giờ', cst('', 'check', 'Không cần gỡ · hết 14/12')],
    ['BD-1210-014', 'Ấm siêu tốc thủy tinh 1,8L', 'play', 'TikTok @mualavui.giadung', 'Đã đăng tay 10/12', 'Nhiệm vụ gỡ tay · Khoa · hạn 17/12', cst('wait', 'clock', 'Chờ xác nhận gỡ')],
    ['BD-1216-016', 'Ấm siêu tốc thủy tinh 1,8L', 'play', 'TikTok @mualavui.giadung', 'Gói tải về, chưa nhập URL', 'Hủy gói tải về', cst('ok', 'check', 'Đã hủy 09:20')],
    ['BD-1216-041', 'Ấm siêu tốc · bản nháp', 'edit', 'Instagram · Bảo Trâm soạn', 'Nháp', 'Bỏ media khỏi nháp, báo người soạn', cst('ok', 'check', 'Đã báo 09:21')],
  ];
  const v10postTr = v10posts.map(r => `<tr${r[0] === 'BD-1210-014' ? ' class="sel"' : ''}><td><a class="lk mono" href="#N04">${r[0]}</a><span class="s2">${r[1]}</span></td><td><span class="x-k">${I(r[2])}${r[3]}</span><span class="s2">${r[4]}</span></td><td style="white-space:normal">${r[5]}</td><td class="w0">${r[6]}${r[0] === 'BD-1210-014' ? `<div style="margin-top:6px"><a class="btn sm" href="#V10-xn">${I('check')}Đã gỡ</a></div>` : ''}</td></tr>`).join('');
  const v10detail = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">YG-1216-002</span>${cst('info', 'hourglass', 'Chờ gỡ tay 1')}</h1><p class="sub"><span>${I('store')}Nhà Xinh Store · Shop trên TikTok Shop</span><span>${I('mail')}Nhận 16/12 09:12 qua email</span><span>${I('user')}Khoa xử lý</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('edit')}Ghi chú</a></div></div>
  <div class="tl">
    <div class="p done"><i></i><b>Nhận</b><small>16/12 09:12</small></div>
    <div class="p done"><i></i><b>Gỡ khỏi app</b><small>09:18 · khóa media</small></div>
    <div class="p done"><i></i><b>Gỡ Bài đăng tự động</b><small>09:20 · 1 gỡ, 1 hủy gói</small></div>
    <div class="p now"><i></i><b>Gỡ tay</b><small>0/1 · hạn 17/12</small></div>
    <div class="p"><i></i><b>Hoàn tất</b><small>Ghi khi mọi mục xong</small></div>
  </div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Bài đăng dùng media này</h2><span class="sp"></span><span class="mute">5 · mọi Kênh MXH, cả nháp</span></div>
        <table class="tb"><thead><tr><th>Bài đăng</th><th>Kênh MXH · trạng thái trước</th><th>Cách gỡ</th><th>Kết quả</th></tr></thead><tbody>${v10postTr}</tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Media bị yêu cầu gỡ</h2><span class="sp"></span><span class="mute">4</span></div>
        <table class="tb"><tbody>
          <tr><td><span class="x-k">${I('play')}video-am-sieu-toc-9x16.mp4</span><span class="s2">Video Shop · lấy 09/12</span></td><td>Thư viện media</td><td class="w0">${cst('bad', 'lock', 'Đã khóa')}</td></tr>
          <tr><td><span class="x-k">${I('img')}3 ảnh sản phẩm của Shop</span><span class="s2">Trang sản phẩm trên app</span></td><td>Thay bằng ảnh Nhà bán cấp qua API</td><td class="w0">${cst('bad', 'lock', 'Đã khóa')}</td></tr>
        </tbody></table></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Yêu cầu</h2></div><div class="pn-b">
        <dl class="kv" style="grid-template-columns:110px minmax(0,1fr)"><dt>Người yêu cầu</dt><dd>Nhà Xinh Store</dd><dt>Liên hệ</dt><dd><span class="masked">cs•••@nhaxinh.vn</span></dd><dt>Căn cứ</dt><dd>Shop rút quyền dùng video, ảnh cho tiếp thị liên kết</dd><dt>Đính kèm</dt><dd><a class="lk" href="#">email-nha-xinh-1612.eml</a></dd><dt>Đối tượng</dt><dd>1 video, 3 ảnh</dd><dt>Nhận</dt><dd>16/12 09:12</dd><dt>Hoàn tất</dt><dd><span class="mute">Chưa · còn 1 gỡ tay</span></dd></dl>
      </div></section>
      <div class="cn">${I('lock')}<div class="t"><b>Không thu thập lại.</b> Media đã gỡ không quay lại qua thu thập tự động tới khi mở lại thủ công.</div></div>
      <div class="cn w">${I('store')}<div class="t"><b>Sản phẩm vẫn hiện</b> với ảnh Nhà bán cấp. Shop chỉ yêu cầu gỡ media.</div></div>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Yêu cầu tự chuyển Hoàn tất khi xác nhận nhiệm vụ gỡ tay cuối</span><a class="btn sec" href="#">${I('retry')}Mở lại đối tượng…</a><a class="btn lock" href="#" aria-disabled="true">${I('lock')}Hoàn tất</a></div>`;
  out.push({
    id: 'V10', html: screen('V10', 'Yêu cầu gỡ + nhiệm vụ gỡ tay', 'FR-65, FR-78, FR-115, FR-55, S-B7', 'Ghi nhận người yêu cầu, căn cứ, đối tượng, thời điểm nhận và hoàn tất. Media Shop bị yêu cầu gỡ thì liệt kê mọi Bài đăng dùng media đó; bài đăng tay sinh nhiệm vụ gỡ tay tới khi người gỡ xác nhận.',
      frame({
        cap: ['MT·a', 'Danh sách Yêu cầu gỡ · nhiệm vụ gỡ tay đang chờ'], url: 'hien-thi/yeu-cau-go', role: 'AV', active: 'V10', crumbs: ['Hiển thị trên app', 'Yêu cầu gỡ'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Yêu cầu gỡ</h1><p class="sub"><span>${I('eye-off')}Gỡ khỏi mọi bề mặt</span><span>${I('lock')}Không thu thập lại tới khi mở lại thủ công</span></p></div>
    <div class="acts"><a class="btn" href="#">${I('plus')}Ghi nhận yêu cầu</a></div></div>
  <nav class="utabs"><a href="#">Mới <span class="n">1</span></a><a href="#">Đang xử lý <span class="n">2</span></a><a href="#">Hoàn tất <span class="n">18</span></a><a class="on" href="#">Tất cả <span class="n">21</span></a></nav>
  <div class="fbar"><span class="fsrch">${I('search')}Mã, người yêu cầu</span><span class="fsel"><small>Đối tượng</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Người xử lý</small>Tất cả${I('chev-d')}</span><span class="sp"></span><span class="cnt">Thời gian xử lý TB 30 ngày: 2 giờ 10 phút</span></div>
  <section class="pn"><table class="tb"><thead><tr><th>Mã · nhận</th><th>Người yêu cầu</th><th>Căn cứ</th><th>Đối tượng</th><th>Trạng thái</th><th>Hoàn tất</th><th>Xử lý</th></tr></thead><tbody>${v10tr}</tbody></table>
    <div class="pn-f">${I('info', 's16')}<span>Link sale, Mã sale, Chiến dịch, Sản phẩm của Nhà bán trực tiếp: Quản lý Nhà bán trực tiếp xử lý, Sale nhận thông báo kèm lý do</span>${pager('1–6 / 21')}</div></section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('hand')}Nhiệm vụ gỡ tay</h2><span class="sp"></span><span class="mute">2 · giao Admin vận hành</span></div><div class="x-lst">
      <div>${I('play')}<div class="x-t"><b>Ấm siêu tốc thủy tinh 1,8L</b><small class="mono">BD-1210-014 · TikTok @mualavui.giadung</small><small>YG-1216-002 · nhận 09:12 · hạn 17/12</small></div><div class="x-ba" style="margin-top:0">${cst('wait', 'clock', 'Chờ xác nhận gỡ')}<a class="btn sm" href="#V10-xn">${I('check')}Đã gỡ</a></div></div>
      <div>${I('camera')}<div class="x-t"><b>Story · Bình giữ nhiệt 750ml</b><small class="mono">BD-1216-006 · Instagram Story</small><small>Đề xuất gỡ: đổi giá +14% · hạn 17/12</small></div><div class="x-ba" style="margin-top:0">${cst('wait', 'clock', 'Chờ xác nhận gỡ')}<a class="btn sm" href="#">${I('check')}Đã gỡ</a></div></div>
    </div></section>
    <section class="pn"><div class="pn-h"><h2>${I('lock')}Đã gỡ, không thu thập lại</h2><span class="sp"></span><span class="mute">37</span></div><div class="x-lst">
      <div>${I('box')}<div class="x-t"><b>Viên uống bổ sung collagen 60 viên</b><small>Sản phẩm · Shopee · YG-1214-003 · 14/12</small></div><a class="btn sm sec" href="#">Mở lại…</a></div>
      <div>${I('ticket')}<div class="x-t"><b>Voucher giảm 15% Bếp Nhỏ</b><small>Voucher · Lazada · YG-1212-001 · 12/12</small></div><a class="btn sm sec" href="#">Mở lại…</a></div>
    </div><div class="pn-f">${I('history', 's16')}<span>Mở lại thủ công ghi Nhật ký, kèm lý do</span></div></section>
  </div>
</div>`
      })
      + frame({ cap: ['MT·b', 'Chi tiết YG-1216-002 — Shop rút quyền dùng media, liệt kê mọi Bài đăng dùng media đó'], id: 'V10-ct', url: 'hien-thi/yeu-cau-go/YG-1216-002', role: 'AV', active: 'V10', crumbs: ['Hiển thị trên app', 'Yêu cầu gỡ', 'YG-1216-002'], body: v10detail })
      + frame({
        cap: ['MT·c', 'Khoa xác nhận đã gỡ tay bài TikTok — mục cuối, yêu cầu chuyển Hoàn tất'], id: 'V10-xn', url: 'hien-thi/yeu-cau-go/YG-1216-002', role: 'AV', active: 'V10', crumbs: ['Hiển thị trên app', 'Yêu cầu gỡ', 'YG-1216-002'],
        body: v10detail + `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Xác nhận đã gỡ tay" style="top:170px">
  ${dlgH('check', 'Xác nhận đã gỡ tay')}
  <p class="mute">BD-1210-014 · TikTok @mualavui.giadung · Ấm siêu tốc thủy tinh 1,8L</p>
  <ul class="chk2" style="margin-top:12px">
    <li>${cbx(1)}<span>Đã xóa video trên TikTok</span></li>
    <li>${cbx(1)}<span>Mở lại link bài, thấy "Video không khả dụng"<small class="mono">tiktok.com/@mualavui.giadung/video/7448…</small></span></li>
  </ul>
  <div class="cfld"><label>Ghi chú (tùy chọn)</label><span class="cin"><span class="ph2">vd ảnh chụp màn hình, thời điểm xóa</span></span></div>
  <div class="cn ok" style="margin-top:16px">${I('check')}<div class="t"><b>Đây là mục cuối.</b> YG-1216-002 chuyển Hoàn tất, ghi thời điểm hoàn tất khi bạn xác nhận.</div></div>
  <div class="btns2"><a class="btn sec" href="#V10-ct">Hủy</a><a class="btn" href="#V10">${I('check')}Xác nhận đã gỡ</a></div>
</div>`
      }),
      baseCss('V10') + `
#V10 .tb td{vertical-align:top}
#V10 .v10-ob{display:flex;flex-direction:column;gap:2px}
#V10 .x-lst>div{align-items:center}
#V10 .x-lst>div>svg{margin-top:0}
#V10 .chk2 li .cbx{margin-top:1px;flex:none}`)
  });

  // =====================================================================
  // Q04 · Tìm nhanh
  // =====================================================================
  const q4dim = `<div class="cbd" style="opacity:.5">
  <div class="pg-h"><div class="t"><h1>Việc của tôi</h1><p class="sub"><span>${I('cal')}Thứ Tư, 16/12/2026</span><span>${I('user')}Kế toán · ha.ketoan</span></p></div></div>
  <section class="pn" style="height:180px"></section>
  <div class="g-2-1"><section class="pn" style="height:460px"></section><section class="pn" style="height:460px"></section></div>
</div>`;
  const qg = (ic, t, n, more) => `<div class="q4-gh">${I(ic, 's16')}<b>${t}</b><span class="mute">${n}</span>${more ? `<a class="lk" href="#Q04-trang">${more}</a>` : ''}</div>`;
  const qi = (on, main, sub, right) => `<a class="q4-it${on ? ' on' : ''}" href="#"><span class="x-t"><b>${main}</b><small>${sub}</small></span>${right || ''}</a>`;
  const q4pop = `<div class="cpop q4-pop" role="listbox" aria-label="Kết quả tìm nhanh">
  <div class="q4-in">${I('search')}<span class="tx">nguyen thi lan</span><span class="q4-cur"></span><kbd>Esc</kbd></div>
  <div class="q4-hint"><span>Tìm theo</span><span class="q4-ch">Mã đơn</span><span class="q4-ch">Thành viên</span><span class="q4-ch">Mã Yêu cầu chi trả</span><span class="q4-ch">Mã GD</span><span class="mute" style="margin-left:auto">Không phân biệt dấu</span></div>
  ${qg('user', 'Thành viên', '2')}
  ${qi(1, '<mark>Nguyễn Thị Lan</mark>', 'TV-104218 · 09•• ••• 321 · Techcombank •••• 6789', '<span class="mute">Tham gia 03/03</span>')}
  ${qi(0, '<mark>Nguyễn Thị Lan</mark> Anh', 'TV-118730 · 03•• ••• 455 · chưa khai Tài khoản nhận tiền', '<span class="mute">Tham gia 21/09</span>')}
  ${qg('doc', 'Yêu cầu chi trả', '3')}
  ${qi(0, '<span class="mono">YC-2612-00418</span> · 215.000đ', 'Nguyễn Thị Lan · Kỳ tháng 12', cst('wait', 'clock', 'Mới'))}
  ${qi(0, '<span class="mono">YC-2611-00377</span> · 180.000đ', 'Nguyễn Thị Lan · Kỳ tháng 11', cst('ok', 'check', 'Hoàn tất'))}
  ${qg('receipt', 'Đơn ghi nhận', '4', 'Xem 2 đơn nữa')}
  ${qi(0, '<span class="mono">2410 1873 5521</span> · Nồi chiên không dầu 5,5L', 'Shopee · 02/12 · hoàn 16.000đ', cst('ok', '', 'Khả dụng'))}
  ${qi(0, '<span class="mono">6114 0228 9932</span> · Bộ nồi inox 3 đáy 5 món', 'Lazada · 28/11 · hoàn 48.000đ', cst('ok', '', 'Khả dụng'))}
  ${qg('bank', 'Giao dịch chuyển khoản', '1')}
  ${qi(0, '<span class="mono">FT2632478100</span> · 180.000đ', 'YC-2611-00377 · chuyển 20/11 · khớp sao kê 21/11', '')}
  <div class="q4-ft"><span><kbd>↑</kbd><kbd>↓</kbd> chọn</span><span><kbd>Enter</kbd> mở</span><span class="sp"></span><a class="lk" href="#Q04-trang">Xem tất cả 10 kết quả</a></div>
</div>`;
  // trang kết quả đầy đủ
  const q4page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kết quả tìm <span class="q4-qq">${I('search', 's16')}0903 456 321</span></h1><p class="sub"><span>9 kết quả</span><span>${I('shield')}Chỉ trong khu vực bạn có Quyền</span><span>${I('history')}Tìm theo SĐT ghi Nhật ký</span></p></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">9</span></a><a href="#">Thành viên <span class="n">1</span></a><a href="#">Yêu cầu chi trả <span class="n">3</span></a><a href="#">Đơn ghi nhận <span class="n">4</span></a><a href="#">Giao dịch <span class="n">1</span></a></nav>
  <div class="cn">${I('eye-off')}<div class="t"><b>Khớp đủ 10 số điện thoại.</b> Kết quả vẫn che SĐT và số tài khoản; tìm theo một phần SĐT không trả kết quả.</div></div>
  <section class="pn"><div class="pn-h"><h2>${I('user')}Thành viên</h2><span class="sp"></span><span class="mute">1</span></div>
    <table class="tb"><tbody><tr><td><span class="nm">Nguyễn Thị Lan</span><span class="s2 mono">TV-104218</span></td><td><span class="masked">09•• ••• 321</span><span class="s2">Khớp SĐT</span></td><td><span class="masked">Techcombank •••• 6789</span><span class="s2">NGUYEN THI LAN</span></td><td class="r num"><b>0đ</b><span class="s2">Khả dụng · Chờ duyệt 64.000đ</span></td><td class="w0"><a class="btn sm sec" href="#">Mở hồ sơ</a></td></tr></tbody></table></section>
  <section class="pn"><div class="pn-h"><h2>${I('doc')}Yêu cầu chi trả</h2><span class="sp"></span><span class="mute">3</span></div>
    <table class="tb"><thead><tr><th>Mã</th><th>Kỳ</th><th>Tài khoản nhận tiền</th><th class="r">Thực chuyển</th><th>Trạng thái</th><th>Người nhận việc</th></tr></thead><tbody>
      <tr><td><a class="lk mono" href="#P03">YC-2612-00418</a></td><td>Tháng 12</td><td><span class="masked">Techcombank •••• 6789</span></td><td class="r"><b>215.000đ</b></td><td class="w0">${cst('wait', 'clock', 'Mới')}</td><td class="w0"><span class="claim me">${I('hand')}Bạn · 09:14</span></td></tr>
      <tr><td><a class="lk mono" href="#">YC-2611-00377</a></td><td>Tháng 11</td><td><span class="masked">Techcombank •••• 6789</span></td><td class="r"><b>180.000đ</b></td><td class="w0">${cst('ok', 'check', 'Hoàn tất')}</td><td><span class="mute">—</span></td></tr>
      <tr><td><a class="lk mono" href="#">YC-2610-00291</a></td><td>Tháng 10</td><td><span class="masked">Techcombank •••• 6789</span></td><td class="r"><b>96.000đ</b></td><td class="w0">${cst('ok', 'check', 'Hoàn tất')}</td><td><span class="mute">—</span></td></tr>
    </tbody></table></section>
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>${I('receipt')}Đơn ghi nhận</h2><span class="sp"></span><span class="mute">4</span></div>
      <table class="tb"><tbody>
        <tr><td><a class="lk mono" href="#O02">2410 1873 5521</a><span class="s2">Nồi chiên không dầu 5,5L</span></td><td>${chip('shopee')}</td><td class="r"><b>16.000đ</b><span class="s2">Khả dụng</span></td></tr>
        <tr><td><a class="lk mono" href="#O02">6114 0228 9932</a><span class="s2">Bộ nồi inox 3 đáy 5 món</span></td><td>${chip('lazada')}</td><td class="r"><b>48.000đ</b><span class="s2">Khả dụng</span></td></tr>
        <tr><td><a class="lk mono" href="#O02">5778 3301 2045</a><span class="s2">Máy lọc không khí 40m²</span></td><td>${chip('tiktok')}</td><td class="r"><b>100.000đ</b><span class="s2">Khả dụng</span></td></tr>
        <tr><td><a class="lk mono" href="#O02">2410 3318 0076</a><span class="s2">Bình giữ nhiệt inox 750ml</span></td><td>${chip('shopee')}</td><td class="r"><b>64.000đ</b><span class="s2">Chờ duyệt</span></td></tr>
      </tbody></table></section>
    <section class="pn"><div class="pn-h"><h2>${I('bank')}Giao dịch chuyển khoản</h2><span class="sp"></span><span class="mute">1</span></div>
      <table class="tb"><tbody><tr><td><span class="mono">FT2632478100</span><span class="s2">YC-2611-00377 · 20/11</span></td><td class="r"><b>180.000đ</b></td><td class="w0">${cst('ok', 'check', 'Khớp sao kê')}</td></tr></tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>Mã GD có sau khi Kế toán ghi Đã chuyển</span></div></section>
  </div>
</div>`;
  const q4none = `<div class="cpop q4-pop" role="listbox" aria-label="Kết quả tìm nhanh">
  <div class="q4-in">${I('search')}<span class="tx">2410 9981 0352</span><span class="q4-cur"></span><kbd>Esc</kbd></div>
  <div class="q4-empty">${I('search-doc')}<b>Không thấy đơn 2410 9981 0352</b><span class="mute">Trong khu vực bạn có Quyền xem</span></div>
  <div class="x-lst q4-tips">
    <div>${I('retry')}<div class="x-t"><b>Đơn có thể chưa đồng bộ</b><small>Shopee đồng bộ lần cuối 09:10 · TikTok Shop trễ 2 chu kỳ</small></div><a class="btn sm sec" href="#O06">Đồng bộ đơn</a></div>
    <div>${I('alert')}<div class="x-t"><b>Đơn chưa quy được Thành viên</b><small>Nằm ở hàng Đơn bất thường, tìm theo mã đơn</small></div><a class="btn sm sec" href="#O05">Đơn bất thường</a></div>
  </div>
  <div class="q4-ft"><span><kbd>Enter</kbd> tìm trong trang kết quả</span></div>
</div>`;
  out.push({
    id: 'Q04', html: screen('Q04', 'Tìm nhanh', 'FR-60, NFR-5, extract S0.3', 'Ô tìm trên thanh trên (phím /). Kết quả nhóm theo loại, chỉ trong khu vực tài khoản có Quyền; dữ liệu nhạy cảm vẫn che. Tìm theo SĐT, số tài khoản phải khớp đủ số.',
      frame({ cap: ['MT·a', 'Hà gõ tên không dấu — bảng thả xuống nhóm theo loại'], url: 'viec-cua-toi', role: 'KT', active: 'Q02', crumbs: ['Việc của tôi'], body: q4dim + q4pop })
      + frame({ cap: ['MT·b', 'Enter — trang kết quả đầy đủ, tìm theo SĐT'], id: 'Q04-trang', url: 'tim?q=0903456321', role: 'KT', active: 'Q02', crumbs: ['Tìm nhanh'], body: q4page })
      + frame({ cap: ['MT·c', 'Không thấy — gợi ý nơi đơn có thể nằm'], url: 'viec-cua-toi', role: 'KT', active: 'Q02', crumbs: ['Việc của tôi'], body: q4dim + q4none }),
      baseCss('Q04') + `
#Q04 .q4-pop{top:53px;left:820px;width:580px;padding:0;overflow:hidden}
#Q04 .q4-in{display:flex;align-items:center;gap:8px;height:48px;padding:0 14px;border-bottom:1px solid var(--hair)}
#Q04 .q4-in svg{width:18px;height:18px;color:var(--ink2)}
#Q04 .q4-in .tx{font-size:15px}
#Q04 .q4-cur{width:2px;height:20px;background:var(--focus);margin-left:-6px}
#Q04 .q4-hint{display:flex;align-items:center;gap:6px;padding:8px 14px;font-size:12px;color:var(--ink2);border-bottom:1px solid var(--hair);background:var(--base)}
#Q04 .q4-ch{padding:1px 8px;border-radius:10px;background:var(--canvas);box-shadow:inset 0 0 0 1px var(--hair)}
#Q04 .q4-gh{display:flex;align-items:center;gap:6px;padding:10px 14px 4px;font-size:12px;color:var(--ink2)}
#Q04 .q4-gh b{font-weight:600}
#Q04 .q4-gh .lk{margin-left:auto;font-weight:600}
#Q04 .q4-it{display:flex;align-items:center;gap:12px;padding:7px 14px}
#Q04 .q4-it.on{background:var(--ptint);box-shadow:inset 3px 0 0 var(--primary)}
#Q04 .q4-it .x-t{flex:1;min-width:0;line-height:1.35}
#Q04 .q4-it .x-t b{font-weight:600;display:block}
#Q04 .q4-it .x-t small{display:block;font-size:13px;color:var(--ink2)}
#Q04 .q4-it .mute{font-size:12px}
#Q04 mark{background:var(--pb);color:inherit;border-radius:2px}
#Q04 .q4-ft{display:flex;align-items:center;gap:14px;padding:10px 14px;border-top:1px solid var(--hair);font-size:12px;color:var(--ink2);margin-top:6px}
#Q04 .q4-ft .sp{flex:1}
#Q04 .q4-ft kbd{margin:0 2px 0 0}
#Q04 .q4-ft .lk{font-weight:600}
#Q04 .q4-qq{display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:600;padding:2px 10px;border-radius:8px;background:var(--field);font-variant-numeric:tabular-nums}
#Q04 .q4-empty{display:flex;flex-direction:column;align-items:center;gap:4px;padding:24px 14px 16px;text-align:center}
#Q04 .q4-empty svg{width:32px;height:32px;color:var(--ink2);margin-bottom:4px}
#Q04 .q4-tips{border-top:1px solid var(--hair)}
#Q04 .q4-tips>div{padding:10px 14px;align-items:center}
#Q04 .q4-tips>div>svg{margin-top:0}`)
  });

  // =====================================================================
  // Q05 · Trạng thái chung
  // =====================================================================
  // trang Yêu cầu chi trả rút gọn (dùng làm nền cho khung b, d)
  const ycPage = (o) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">${o.id}</span>${cst('wait', 'clock', 'Mới')}</h1>
    <p class="sub"><span>${I('user')}${o.name} · Thành viên</span><span>${I('ledger')}Sổ hoàn tiền</span><span>${I('cal')}Kỳ chi trả tháng 12</span>${o.claim}</p></div>
    <div class="acts"><a class="btn sec" href="#">${I('ledger')}Xem Sổ</a></div></div>
  ${o.banner || ''}
  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Mới</b><small>Hệ thống · 15/12 23:59</small></div>
    <div class="s now"><span class="ic">2</span><b>Xác minh · ${o.who}</b><small>Kế toán · đang làm</small></div>
    <div class="s"><span class="ic">3</span><b>Duyệt Lô</b><small>Người có Quyền duyệt Lô</small></div>
    <div class="s"><span class="ic">4</span><b>Đã chuyển</b><small>Kế toán · 20/12</small></div>
    <div class="s"><span class="ic">5</span><b>Hoàn tất</b><small>Khi khớp sao kê</small></div>
  </div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Bút toán cấu thành</h2><span class="sp"></span><span class="mute">${o.rows.length} bút toán</span></div>
      <table class="tb"><thead><tr><th>Bút toán</th><th>Sản phẩm</th><th>Nhà bán</th><th class="r">Số tiền</th></tr></thead><tbody>
      ${o.rows.map(r => `<tr><td><span class="nm">Hoàn tiền đơn</span><span class="s2 mono">${r[0]}</span></td><td>${r[1]}</td><td>${chip(r[2])}</td><td class="r"><b>${r[3]}</b></td></tr>`).join('')}
      <tr class="tot"><td colspan="3">Tổng</td><td class="r">${o.total}</td></tr></tbody></table></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Tài khoản nhận tiền</h2><span class="sp"></span><span class="mute">Bản sao lúc chốt</span></div><div class="pn-b">
        <dl class="kv"><dt>Ngân hàng</dt><dd>${o.bank}</dd><dt>Số tài khoản</dt><dd><span class="masked">•••• •••• ${o.last4}</span> <a class="btn sm txt" href="#Q05-xem">${I('eye')}Xem đầy đủ</a></dd><dt>Chủ tài khoản</dt><dd class="mono">${o.holder}</dd></dl>
      </div><div class="pn-f">${I('history', 's16')}<span>Mỗi lần xem đầy đủ ghi Nhật ký kiểm toán</span></div></section>
      <section class="pn"><div class="pn-b"><dl class="kv num"><dt>Yêu cầu</dt><dd>${o.total}</dd><dt>Khấu trừ thuế</dt><dd>0đ</dd><hr><dt>Thực chuyển</dt><dd class="big">${o.total}</dd></dl></div></section>
    </div>
  </div>
</div>`;
  const yc420 = ycPage({
    id: 'YC-2612-00420', name: 'Phạm Thu Hằng', who: 'Minh Anh', claim: `<span class="claim">${I('lock')}Minh Anh đang xử lý · nhận 09:02</span>`,
    banner: `<div class="cn w">${I('lock')}<div class="t"><b>Minh Anh đang xử lý yêu cầu này.</b> Bạn chỉ xem; nút thao tác mở lại khi Minh Anh trả việc hoặc việc tự trả về lúc 11:02.</div><a class="btn sm sec" href="#">Mở yêu cầu kế</a></div>`,
    rows: [['2410 2875 6603', 'Bình giữ nhiệt inox 750ml', 'shopee', '52.000đ'], ['6114 1902 4471', 'Máy xay sinh tố cầm tay', 'lazada', '34.000đ']], total: '86.000đ',
    bank: 'VPBank', last4: '5530', holder: 'PHAM THU HANG',
  });
  const yc418 = ycPage({
    id: 'YC-2612-00418', name: 'Nguyễn Thị Lan', who: 'Bạn', claim: `<span class="claim me">${I('hand')}Bạn đang xử lý · nhận 09:14</span>`,
    rows: [['2410 1873 5521', 'Nồi chiên không dầu 5,5L', 'shopee', '16.000đ'], ['6114 0228 9932', 'Bộ nồi inox 3 đáy 5 món', 'lazada', '48.000đ'], ['5778 3301 2045', 'Máy lọc không khí 40m²', 'tiktok', '100.000đ']], total: '215.000đ',
    bank: 'Techcombank', last4: '6789', holder: 'NGUYEN THI LAN',
  }).replace('<span class="mute">3 bút toán</span>', '<span class="mute">5 bút toán · 3 hiện</span>');
  const lot02 = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">LCT-2612-02</span>${cst('', 'edit', 'Đang soạn')}</h1>
    <p class="sub"><span>${I('cal')}Kỳ chi trả tháng 12</span><span>${I('clock')}Bạn mở 09:30</span><span>${I('bank')}Chi 20/12</span></p></div></div>
  <section class="pn"><table class="tb"><thead><tr><th class="w0"></th><th>Mã yêu cầu</th><th>Người nhận</th><th class="r">Thực chuyển</th><th>Xác minh</th><th class="w0"></th></tr></thead><tbody>
    <tr><td class="w0">${cbx(0)}</td><td class="mono">YC-2612-00432</td><td>Ngô Thanh Tâm</td><td class="r"><b>620.000đ</b></td><td>Hà · 18/12 08:40</td><td class="w0"></td></tr>
    <tr><td class="w0">${cbx(0)}</td><td class="mono">YC-2612-00433</td><td>Lý Minh Châu</td><td class="r"><b>530.500đ</b></td><td>Hà · 18/12 08:55</td><td class="w0"></td></tr>
    <tr class="q5-rm"><td class="w0">${cbx(0)}</td><td class="mono">YC-2612-00434</td><td>Đào Quỳnh Như</td><td class="r"><b>310.000đ</b></td><td>Minh Anh · 18/12 09:05</td><td class="w0">${flg('d', 'minus', 'Bạn bỏ khỏi Lô')}</td></tr>
    <tr class="tot"><td colspan="3">Bản của bạn · 2 yêu cầu</td><td class="r">1.150.500đ</td><td colspan="2"></td></tr>
  </tbody></table></section>
</div>
<div class="abar"><span class="note">${I('edit')}1 thay đổi chưa lưu</span><a class="btn sec" href="#">Hủy</a><a class="btn" href="#">Lưu</a></div>`;
  const deny = `<div class="cbd q5-deny-w"><div class="q5-deny">
  <span class="q5-ic">${I('lock')}</span>
  <h1>Bạn không có Quyền mở trang này</h1>
  <p class="mute">Lô chi trả cần Quyền "Xem Yêu cầu chi trả, Lô chi trả". Tài khoản của bạn chưa có Quyền này.</p>
  <dl class="kv" style="grid-template-columns:130px minmax(0,1fr);text-align:left;width:100%"><dt>Tài khoản</dt><dd>Ngọc Phạm · Biên tập viên</dd><dt>Đường dẫn</dt><dd class="mono">chi-tra/lo/LCT-2612-01</dd><dt>Ghi nhận</dt><dd>Lần mở bị từ chối đã ghi Nhật ký · 15:20</dd></dl>
  <div class="q5-btns"><a class="btn sec" href="#Q01">Đăng nhập tài khoản khác</a><a class="btn" href="#Q02">${I('home')}Về Việc của tôi</a></div>
  <p class="mute" style="font-size:13px">Cần Quyền này? Liên hệ người quản lý Tài khoản quản trị. Nút thiếu Quyền trên các trang khác được ẩn, không hiện xám.</p>
</div></div>`;
  out.push({
    id: 'Q05', html: screen('Q05', 'Trạng thái chung', 'FR-60, NFR-5, NFR-15, S0.2, S0.3', 'Bốn trạng thái dùng chung cho mọi màn: không có Quyền, người khác đang nhận việc, xung đột khi lưu (không ghi đè), xem dữ liệu đầy đủ (xác nhận + ghi Nhật ký).',
      frame({ cap: ['MT·a', 'Không có Quyền — Ngọc mở link Lô chi trả được dán trong nhóm chat'], url: 'chi-tra/lo/LCT-2612-01', role: 'BT', active: 'Q02', crumbs: ['Không có Quyền'], body: deny })
      + frame({
        cap: ['MT·b', 'Người khác đang nhận việc — Hà mở yêu cầu Minh Anh đã nhận'], url: 'chi-tra/yeu-cau/YC-2612-00420', role: 'KT', active: 'P02', crumbs: ['Chi trả', 'Yêu cầu chi trả', 'YC-2612-00420'],
        body: yc420 + `<div class="abar"><span class="note">${I('lock')}Minh Anh đang nhận việc này · tự trả về lúc 11:02</span><a class="btn danger lock" href="#" aria-disabled="true">${I('x')}Từ chối…</a><a class="btn lock" href="#" aria-disabled="true">${I('check')}Xác minh</a></div>`
      })
      + frame({
        cap: ['MT·c', 'Xung đột khi lưu — Minh Anh đã lưu Lô trước, không ghi đè'], url: 'chi-tra/lo/LCT-2612-02', role: 'KT', active: 'P04', crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-02'],
        body: lot02 + `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Xung đột khi lưu" style="top:130px">
  ${dlgH('alert', 'Minh Anh đã lưu Lô này trước bạn')}
  <p class="mute">Bạn mở 09:30 · Minh Anh lưu 09:36 · bạn bấm Lưu 09:41</p>
  <table class="tb" style="margin:12px 0"><thead><tr><th>Thay đổi</th><th>Minh Anh · đã lưu</th><th>Bạn · chưa lưu</th></tr></thead><tbody>
    <tr><td><span class="nm">Thêm YC-2612-00436</span><span class="s2">Kiều Văn Hải · 252.000đ</span></td><td>${cst('ok', 'check', 'Đã thêm')}</td><td><span class="mute">—</span></td></tr>
    <tr><td><span class="nm">Bỏ YC-2612-00434</span><span class="s2">Đào Quỳnh Như · 310.000đ</span></td><td><span class="mute">—</span></td><td>${cst('wait', 'edit', 'Chưa lưu')}</td></tr>
    <tr class="tot"><td>Tổng Lô</td><td class="num">4 yêu cầu · 1.712.500đ</td><td class="num">2 yêu cầu · 1.150.500đ</td></tr>
  </tbody></table>
  <div class="cn">${I('layers')}<div class="t"><b>Áp lại thay đổi của bạn lên bản mới:</b> 3 yêu cầu · 1.402.500đ. Bạn xem lại rồi bấm Lưu lần nữa.</div></div>
  <div class="btns2"><span class="mute" style="margin-right:auto;display:flex;gap:6px;align-items:center">${I('lock', 's16')}Không có lựa chọn ghi đè</span><a class="btn sec" href="#">Bỏ thay đổi của tôi</a><a class="btn" href="#">${I('retry')}Mở bản mới, áp lại</a></div>
</div>`
      })
      + frame({
        cap: ['MT·d', 'Xem dữ liệu đầy đủ — hộp xác nhận, chọn lý do, ghi Nhật ký'], id: 'Q05-xem', url: 'chi-tra/yeu-cau/YC-2612-00418', role: 'KT', active: 'P02', crumbs: ['Chi trả', 'Yêu cầu chi trả', 'YC-2612-00418'],
        body: yc418 + `<div class="abar"><span class="note">${I('lock')}Sau khi xác minh, bạn không duyệt được Lô chứa yêu cầu này</span><a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#">${I('check')}Xác minh</a></div>
<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Xem số tài khoản đầy đủ" style="top:170px">
  ${dlgH('eye', 'Xem số tài khoản đầy đủ?')}
  <dl class="kv" style="grid-template-columns:110px minmax(0,1fr);margin-top:4px"><dt>Yêu cầu</dt><dd class="mono">YC-2612-00418</dd><dt>Thành viên</dt><dd>Nguyễn Thị Lan</dd><dt>Dữ liệu</dt><dd>Số tài khoản Techcombank</dd></dl>
  <div class="cfld"><label>Lý do (bắt buộc)</label><span class="cin focus"><span class="tx">Kiểm tên chủ tài khoản trước khi xác minh</span>${I('chev-d')}</span></div>
  <ul class="chk2" style="margin-top:14px"><li>${I('history')}<span>Ghi Nhật ký kiểm toán<small>Tài khoản, thời điểm, yêu cầu, lý do</small></span></li><li>${I('clock')}<span>Hiện 60 giây rồi tự che lại</span></li><li>${I('bell')}<span>Xem nhiều bất thường thì báo Owner</span></li></ul>
  <div class="btns2"><a class="btn sec" href="#">Hủy</a><a class="btn" href="#">${I('eye')}Xem đầy đủ</a></div>
</div>`
      }),
      baseCss('Q05') + `
#Q05 .q5-deny-w{display:flex;justify-content:center;padding-top:72px}
#Q05 .q5-deny{width:560px;background:var(--canvas);border-radius:16px;box-shadow:inset 0 0 0 1px var(--hair);padding:32px 36px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
#Q05 .q5-ic{width:56px;height:56px;border-radius:50%;background:var(--db);color:var(--df);display:flex;align-items:center;justify-content:center}
#Q05 .q5-ic svg{width:28px;height:28px}
#Q05 .q5-deny h1{font-size:22px;font-weight:600}
#Q05 .q5-btns{display:flex;gap:8px;margin-top:4px}
#Q05 tr.q5-rm td{background:var(--db)}
#Q05 tr.q5-rm td.mono,#Q05 tr.q5-rm td:nth-child(3),#Q05 tr.q5-rm td:nth-child(4) b{text-decoration:line-through;color:var(--ink2)}`)
  });

  return out;
};
