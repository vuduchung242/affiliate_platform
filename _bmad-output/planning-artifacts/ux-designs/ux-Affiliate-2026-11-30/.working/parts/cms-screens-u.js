// Màn CMS nhóm Khiếu nại (U01–U03), Chi tiết đơn (O02), Giao dịch bù trừ (M06).
// Dữ liệu mẫu theo PRD FR-66, FR-67, FR-103, FR-106, FR-108, UJ-11 và extract-cms.md (S-G1, S-D2, S-I5).
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp dùng chung ----------
  const TMA = '<span class="chip mk-direct">Trà Mộc An</span>';
  const flow = (steps) => `<div class="flow">${steps.map((s, i) => `<div class="s ${s[0]}"><span class="ic">${s[0] === 'done' ? I('tick') : i + 1}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
  const kv = (rows, cls = '') => `<dl class="kv${cls ? ' ' + cls : ''}">${rows.map(r => r === 'hr' ? '<hr>' : `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const msg = (m) => m.sys
    ? `<div class="msg sys">${I(m.ic || 'info')}<span>${m.t}</span></div>`
    : `<div class="msg ${m.c || ''}"><span class="av sm ${m.av || ''}">${m.ini}</span><div class="bd"><div class="hd"><b>${m.who}</b><span>${m.tag}</span><span>${m.at}</span></div><p>${m.t}</p>${m.att ? `<div class="att">${m.att}</div>` : ''}</div></div>`;
  const shot = (cap, title, lines) => `<div class="shot" role="img" aria-label="Ảnh chụp: ${title}"><span class="sh-cap">${I('img', 's16')}${cap}</span><b>${title}</b>${lines.map(l => `<span class="ln">${l}</span>`).join('')}</div>`;
  const cmp = (opts, ph) => `<div class="cmp"><span class="seg2">${opts.map((o, i) => `<span${i === 0 ? ' class="on"' : ''}>${o}</span>`).join('')}</span><span class="cin">${I('msg')}<span class="ph2">${ph}</span></span><a class="btn sm" href="#">${I('send')}Gửi</a></div>`;
  const css = (id) => `
#${id} .thr{display:flex;flex-direction:column;gap:12px;padding:16px 20px}
#${id} .msg{display:flex;gap:10px;align-items:flex-start;max-width:88%}
#${id} .msg .bd{background:var(--base);border-radius:10px;padding:8px 12px;min-width:0}
#${id} .msg .hd{display:flex;gap:8px;align-items:baseline;font-size:13px;color:var(--ink2);margin-bottom:2px;white-space:nowrap}
#${id} .msg .hd b{color:var(--ink);font-weight:600}
#${id} .msg.me{align-self:flex-end;flex-direction:row-reverse}
#${id} .msg.me .bd{background:var(--ptint)}
#${id} .msg.int .bd{background:var(--pb)}
#${id} .msg.sys{align-self:stretch;max-width:none;justify-content:center;align-items:center;gap:6px;font-size:13px;color:var(--ink2)}
#${id} .msg.sys svg{width:14px;height:14px}
#${id} .att{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}
#${id} .shot{width:196px;border-radius:8px;background:var(--canvas);box-shadow:inset 0 0 0 1px var(--hair);padding:8px 12px 10px;font-size:12px;line-height:1.45;color:var(--ink2);display:flex;flex-direction:column}
#${id} .shot .sh-cap{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--ink2);margin-bottom:4px}
#${id} .shot .sh-cap svg{width:14px;height:14px}
#${id} .shot b{color:var(--ink);font-size:13px;font-weight:600}
#${id} .shot .ln{display:block}
#${id} .cmp{display:flex;gap:8px;align-items:center;padding:12px 20px;border-top:1px solid var(--hair)}
#${id} .cmp .cin{flex:1}
#${id} pre.pb{margin:0;padding:14px 20px;background:var(--base);font-family:ui-monospace,Consolas,monospace;font-size:12.5px;line-height:1.55;white-space:pre;overflow:hidden;color:var(--ink)}
#${id} .ta{height:auto;min-height:80px;align-items:flex-start;padding:8px 10px;line-height:1.45}
#${id} .ta .tx{white-space:normal}
#${id} .bigc{font-size:28px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}
#${id} .kpi.d{box-shadow:inset 0 0 0 1.5px var(--df);background:var(--db)}
#${id} .kpi.d .v{color:var(--df)}
#${id} .due-w{color:var(--pf)!important;font-weight:600}
#${id} .due-d{color:var(--df)!important;font-weight:600}
#${id} .dlg .kv{margin:4px 0 16px}
#${id} .dlg .cn{margin:16px 0}
#${id} .chk2 li span{min-width:0}
#${id} .chk2 li.i > svg{color:var(--inf)}
#${id} .tb td.wrap{white-space:normal}
`;

  // ===================== U01 · Hàng đợi Khiếu nại (CSKH) =====================
  const st = {
    moi: `<span class="cst pri">${I('inbox')}Mới</span>`,
    dang: `<span class="cst wait">${I('clock')}Đang xử lý</span>`,
    cho: `<span class="cst info">${I('msg')}Chờ Thành viên</span>`,
  };
  const qCs = `<span class="nm">CSKH</span><span class="s2">Thành viên</span>`;
  const knRows = [
    // [lớp dòng, mã, gửi lúc, loại, đơn/căn cứ, người gửi, loại người gửi, hàng đợi, trạng thái, hạn, lớp hạn, ghi chú hạn, người nhận việc]
    ['busy', 'KN-2612-0080', '11/12 14:30', 'Chi trả chưa nhận', '<span class="mono">YC-2611-00352</span>', 'Hoàng Gia Linh', 'Thành viên', `<span class="nm">Kế toán</span><span class="s2">Chi trả chưa nhận</span>`, st.dang, '16/12 14:30', 'due-d', 'Hôm nay · còn 4 giờ', `<span class="claim">${I('lock')}Hà Nguyễn · 08:50</span>`],
    ['sel', 'KN-2612-0087', '14/12 08:40', 'Đơn không được ghi nhận', `Shopee · <span class="mono">2410 4482 0931</span>`, 'Vũ Đức Toàn', 'Thành viên', qCs, st.dang, '17/12 08:40', 'due-w', 'Còn 1 ngày', `<span class="claim me">${I('hand')}Bạn · 09:31</span>`],
    ['', 'KN-2612-0088', '14/12 10:15', 'Đơn bị hủy sai', `Shopee · <span class="mono">2410 3391 0072</span>`, 'Lê Thu Hà', 'Thành viên', qCs, st.moi, '17/12 10:15', 'due-w', 'Còn 1 ngày', `<a class="btn sm sec" href="#">${I('hand')}Nhận việc</a>`],
    ['', 'KN-2612-0091', '14/12 15:12', 'Số tiền sai', `Lazada · <span class="mono">6114 0377 2210</span>`, 'Bùi Ngọc Hân', 'Thành viên', qCs, st.moi, '17/12 15:12', 'due-w', 'Còn 1 ngày', `<a class="btn sm sec" href="#">${I('hand')}Nhận việc</a>`],
    ['busy', 'KN-2612-0093', '15/12 09:20', 'Đơn bị hủy sai', `Trà Mộc An · <span class="mono">TMA10517</span>`, 'Trần Thảo Vy', 'Sale', `<span class="nm">Quản lý Nhà bán trực tiếp</span><span class="s2">Đơn Mạng trực tiếp</span>`, st.moi, '18/12 09:20', '', 'Còn 2 ngày', `<span class="claim">${I('swap')}Đã chuyển</span>`],
    ['busy', 'KN-2612-0094', '15/12 11:02', 'Phí, hóa đơn', 'Hóa đơn tháng 11', 'Đặt Phòng Xanh', 'Nhà bán trực tiếp', `<span class="nm">Kế toán công nợ</span><span class="s2">Phí, hóa đơn</span>`, st.dang, '18/12 11:02', '', 'Còn 2 ngày', `<span class="claim">${I('lock')}Duyên Lê · 10:02</span>`],
    ['', 'KN-2612-0095', '15/12 20:44', 'Đơn không được ghi nhận', `TikTok Shop · <span class="mono">5778 9012 3345</span>`, 'Trần Minh Quang', 'Thành viên', qCs, st.cho, '18/12 20:44', '', 'Còn 2 ngày', `<span class="claim me">${I('hand')}Bạn · 15/12</span>`],
    ['busy', 'KN-2612-0096', '16/12 08:12', 'Đơn không được ghi nhận', `Học Anh Ngữ Online · <span class="mono">HAN-31022</span>`, 'Phan Quốc Bảo', 'Thành viên', `<span class="nm">Quản lý Nhà bán trực tiếp</span><span class="s2">Đơn Mạng trực tiếp</span>`, st.moi, '21/12 08:12', '', 'Còn 3 ngày', `<span class="claim">${I('swap')}Đã chuyển</span>`],
  ];
  const knTr = knRows.map(r => `<tr class="${r[0]}"><td><a class="lk mono" href="${r[1] === 'KN-2612-0087' ? '#U02' : r[1] === 'KN-2612-0093' ? '#U03' : '#'}">${r[1]}</a><span class="s2">Gửi ${r[2]}</span></td>
<td><span class="nm">${r[3]}</span><span class="s2">${r[4]}</span></td><td><span class="nm" style="font-weight:400">${r[5]}</span><span class="s2">${r[6]}</span></td>
<td>${r[7]}</td><td class="w0">${r[8]}</td><td><span class="nw">${r[9]}</span><span class="s2 ${r[10]}">${r[11]}</span></td><td class="w0">${r[12]}</td></tr>`).join('');
  out.push({
    id: 'U01', html: screen('U01', 'Hàng đợi Khiếu nại', 'FR-66, FR-67, NFR-15, S-G1', 'Linh (CSKH) thấy mọi khiếu nại đang mở, kể cả mục đã tự chuyển đi. Dòng của hàng đợi khác hoặc người khác đang nhận bị mờ, không mở để xử lý được.',
      frame({
        cap: ['MT·a', 'CSKH · tab Đang mở, sắp theo hạn'], url: 'khieu-nai?trang-thai=dang-mo', role: 'CS', active: 'U01', crumbs: ['Khiếu nại', 'Hàng đợi'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Khiếu nại</h1>
    <p class="sub"><span>${I('clock')}Hạn xử lý 3 ngày làm việc từ lúc gửi</span><span>${I('cal')}Thứ Tư, 16/12/2026 · 10:20</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn" href="#U02">${I('hand')}Nhận khiếu nại kế</a></div></div>
  <nav class="utabs"><a class="on" href="#">Đang mở <span class="n">8</span></a><a href="#">Mới <span class="n">5</span></a><a href="#">Đang xử lý <span class="n">2</span></a><a href="#">Chờ người gửi <span class="n">1</span></a><a href="#">Đã giải quyết <span class="n">126</span></a><a href="#">Từ chối <span class="n">17</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã khiếu nại, mã đơn, tên, SĐT</span>
    <span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Người gửi</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Hàng đợi</small>Tất cả, gồm mục đã chuyển${I('chev-d')}</span>
    <span class="fsel"><small>Hạn</small>Sớm trước${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">8 khiếu nại · 4 còn ≤ 1 ngày</span>
  </div>
  <div class="cn w">${I('clock')}<div class="t"><b>3 khiếu nại của CSKH còn 1 ngày làm việc.</b> Đã báo bạn qua chuông và email.</div></div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Khiếu nại</th><th>Loại · đơn</th><th>Người gửi</th><th>Hàng đợi</th><th>Trạng thái</th><th>Hạn xử lý</th><th>Người nhận việc</th></tr></thead>
      <tbody>${knTr}</tbody>
    </table>
    <div class="pn-f">${I('swap', 's16')}<span>Tự chuyển: đơn Mạng trực tiếp → Quản lý Nhà bán trực tiếp · Phí, hóa đơn → Kế toán công nợ · Chi trả chưa nhận → Kế toán</span></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('info', 's16')}Việc bạn nhận tự trả về hàng đợi sau 2 giờ không thao tác. Mục người khác đang nhận không nhận trùng được.</p>
</div>`
      }), css('U01'))
  });

  // ===================== U02 · Khiếu nại Thành viên: đơn không được ghi nhận =====================
  const u02Thread = `<div class="thr">
  ${msg({ ini: 'T', av: 'b', who: 'Vũ Đức Toàn', tag: 'Thành viên', at: '14/12 08:40', t: 'Mình mua máy xay qua app Mualavui hôm 08/12, đơn giao rồi mà chưa thấy trong Sổ hoàn tiền.', att: shot('Ảnh 1 · Thành viên gửi', 'Shopee · Chi tiết đơn', ['Mã đơn 2410 4482 0931', 'Máy xay sinh tố cầm tay 350ml', 'Đặt 08/12 14:19 · Tổng 690.000đ', 'Đã giao 10/12']) + `<div class="shot"><span class="sh-cap">${I('link', 's16')}Lượt chuyển đổi Toàn chọn</span><b>08/12 14:02 · Shopee</b><span class="ln">Máy xay sinh tố cầm tay 350ml</span><span class="ln">Từ app Mualavui</span></div>` })}
  ${msg({ sys: 1, ic: 'hand', t: 'Linh Vũ nhận việc · 16/12 09:31' })}
  ${msg({ c: 'int', ini: 'L', av: 'y', who: 'Linh Vũ', tag: 'Ghi chú nội bộ · Thành viên không thấy', at: '09:38', t: 'Đơn nằm trong Đơn chưa quy được, Shopee trả về thiếu Sub_id.' })}
</div>`;
  const u02Conv = (late) => {
    const row = (sel, t, src, mk, sp, sub, flag) => `<tr${sel ? ' class="sel"' : ''}><td><span class="nw">${t}</span><span class="s2">${src}</span></td><td>${chip(mk)}</td><td><span class="nm"${sel ? '' : ' style="font-weight:400"'}>${sp}</span><span class="s2 mono">${sub}</span></td><td class="w0">${flag}</td></tr>`;
    return `<section class="pn"><div class="pn-h"><h2>${I('search')}Lượt chuyển đổi của Toàn</h2><span class="sp"></span><span class="mute">${late ? '30/11' : '01/12'} → 08/12 14:19 · trước lúc đặt đơn</span></div>
    <table class="tb"><thead><tr><th>Thời điểm · nguồn</th><th>Nhà bán</th><th>Sản phẩm · Sub_id</th><th class="w0"></th></tr></thead><tbody>
      ${late ? '' : row(1, '08/12 14:02', 'App · trang Sản phẩm', 'shopee', 'Máy xay sinh tố cầm tay 350ml', 'm48213-app-p7731', `<span class="flg" style="color:var(--of)">${I('check')}Khớp đơn</span>`)}
      ${row(0, '05/12 21:10', 'Web · Deal', 'tiktok', 'Bình giữ nhiệt 500ml', 'm48213-web-d2210', '')}
      ${row(0, '02/12 09:15', 'App · tìm kiếm', 'lazada', 'Bộ dao inox 5 món', 'm48213-app-s0918', '')}
      ${row(late, '30/11 21:10', 'App · trang Sản phẩm', 'shopee', 'Máy xay sinh tố cầm tay 350ml', 'm48213-app-p7731', late ? `<span class="flg d">${I('x')}Ngoài cửa sổ cookie</span>` : '')}
    </tbody></table>
  </section>
  <section class="pn"><div class="pn-h"><h2>${I('alert')}Đơn chưa quy được</h2><span class="sp"></span><span class="fsrch" style="width:240px">${I('search')}<span style="color:var(--ink)">2410 4482 0931</span></span></div>
    <table class="tb"><thead><tr><th>Mã đơn</th><th>Nhà bán · Chương trình</th><th>Đặt lúc</th><th class="r">Giá trị thuần</th><th>Lý do</th></tr></thead><tbody>
      <tr class="sel"><td class="mono">2410 4482 0931</td><td><span class="nm" style="font-weight:400">Shopee Affiliate VN</span><span class="s2">Báo cáo kênh · đồng bộ 15/12 22:00</span></td><td class="nw">08/12 14:19</td><td class="r">690.000đ</td><td><span class="flg w">${I('alert')}Thiếu Sub_id</span></td></tr>
    </tbody></table>
  </section>`;
  };
  const u02Checks = (late) => `<section class="pn"><div class="pn-h"><h2>Điều kiện ghi nhận thủ công</h2><span class="sp"></span>${late ? `<span class="cst bad">${I('x')}4/5 đạt</span>` : `<span class="cst ok">${I('check')}5/5 đạt</span>`}</div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Đơn có trong báo cáo kênh<small>Shopee · nằm ở Đơn chưa quy được</small></span></li>
          <li>${I('check')}<span>Lượt chuyển đổi của chính Toàn<small>Tài khoản m48213</small></span></li>
          <li>${I('check')}<span>Cùng Nhà bán và Chương trình<small>Shopee · Shopee Affiliate VN</small></span></li>
          ${late ? `<li class="d">${I('x')}<span>Trong cửa sổ cookie trước lúc đặt<small>Lượt 30/11 21:10 · cửa sổ 7 ngày, hết 07/12 21:10</small></span></li>` : `<li>${I('check')}<span>Trong cửa sổ cookie trước lúc đặt<small>17 phút trước · cửa sổ Shopee 7 ngày</small></span></li>`}
          <li>${I('check')}<span>Giá trị khớp<small>Báo cáo kênh 690.000đ · ảnh chụp 690.000đ</small></span></li>
        </ul>
      </div></section>`;
  const u02Member = `<section class="pn"><div class="pn-h"><h2>Thành viên</h2><span class="sp"></span><a class="more" href="#P11">Tra cứu</a></div><div class="pn-b">
        ${kv([['Họ tên', 'Vũ Đức Toàn'], ['SĐT', '<span class="masked">09•• ••• 482</span>'], ['Tham gia', '03/2026 · 14 đơn'], ['Khiếu nại trước', '0'], ['Tài khoản nhận tiền', '<span class="masked">BIDV •••• 3306</span><br><small class="mute">CSKH không xem đầy đủ</small>']])}
      </div></section>`;
  const u02Head = (late) => `<div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">KN-2612-0087</span><span class="cst wait">${I('clock')}Đang xử lý</span></h1>
    <p class="sub"><span>${I('user')}Vũ Đức Toàn · Thành viên</span><span>${I('flag')}Đơn không được ghi nhận</span><span>${I('clock')}Hạn 17/12 08:40 · còn 1 ngày</span><span class="claim me">${I('hand')}Bạn đang xử lý · nhận 09:31</span></p></div>
    <div class="acts"><a class="btn sec" href="#U01">Trả lại hàng đợi</a></div></div>
  ${flow([['done', 'Gửi · Toàn', 'Thành viên · 14/12 08:40'], ['now', late ? 'Trả lời · Bạn' : 'Đề xuất · Bạn', 'CSKH · đang làm'], ['', 'Duyệt ghi nhận', 'Kế toán khác người đề xuất'], ['', 'Tạo Đơn ghi nhận', 'Hệ thống · kèm Bút toán'], ['', 'Đã giải quyết', 'Báo Thành viên']])}`;
  const u02Page = () => `<div class="cbd">
  ${u02Head(false)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('chat')}Trao đổi</h2><span class="sp"></span><span class="mute">2 tin · 1 ghi chú nội bộ</span></div>
        ${u02Thread}
        ${cmp(['Trả lời Toàn', 'Ghi chú nội bộ'], 'Viết trả lời…')}
      </section>
      ${u02Conv(false)}
    </div>
    <div class="col">
      ${u02Checks(false)}
      <section class="pn"><div class="pn-h"><h2>Nếu ghi nhận</h2></div><div class="pn-b">
        ${kv([['Trạng thái đơn', 'Chờ duyệt · theo kênh'], ['Hoa hồng thực tế', '28.000đ'], ['Chính sách', 'Lớp nền Shopee 65%<br><small class="mute">Theo ngày đặt 08/12</small>'], 'hr', ['Hoàn tiền', '<span class="big">18.200đ</span><br><small class="mute">Bút toán chờ duyệt</small>']], 'num')}
      </div></section>
      ${u02Member}
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Kế toán duyệt đề xuất · bạn không duyệt đề xuất của mình</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn sec" href="#">Hỏi thêm Toàn</a><a class="btn" href="#U02-dx">${I('send')}Đề xuất ghi nhận</a></div>`;
  const u02Dlg = `<div class="dscrim"></div><div class="dlg wide"><div class="dlg-h"><h2>${I('send')}Đề xuất ghi nhận thủ công</h2><a class="icbtn" href="#U02" aria-label="Đóng">${I('close')}</a></div>
  ${kv([['Thành viên', 'Vũ Đức Toàn'], ['Đơn', `${chip('shopee')} <span class="mono">2410 4482 0931</span> · 690.000đ`], ['Ghép với', 'Lượt chuyển đổi 08/12 14:02 · <span class="mono">m48213-app-p7731</span>'], ['Chính sách', 'Lớp nền Shopee 65% · theo ngày đặt 08/12'], ['Trạng thái đơn', 'Chờ duyệt · lấy theo kênh'], ['Hoàn tiền', '<b>18.200đ</b> · Bút toán chờ duyệt']], 'num')}
  <div class="cfld"><label>Ghi chú cho Kế toán</label><span class="cin ta focus"><span class="tx">Shopee mất Sub_id khi Toàn mở app Shopee từ link. Đạt 5/5 điều kiện, ảnh chụp khớp báo cáo kênh.</span></span></div>
  <div class="cn">${I('lock')}<div class="t">Kế toán duyệt đề xuất này. Khiếu nại giữ <b>Đang xử lý</b> tới khi có kết quả.</div></div>
  <div class="btns2"><a class="btn sec" href="#U02">Hủy</a><a class="btn" href="#">${I('send')}Gửi Kế toán</a></div></div>`;
  out.push({
    id: 'U02', html: screen('U02', 'Khiếu nại: đơn không được ghi nhận', 'FR-66, FR-67, S-G1', 'Linh tra Lượt chuyển đổi và Đơn chưa quy được ngay trong khiếu nại. Nút đề xuất chỉ mở khi đạt cả 5 điều kiện; Kế toán duyệt. Tài khoản nhận tiền luôn che với CSKH.',
      frame({ cap: ['MT·a', 'Đạt 5/5 điều kiện'], url: 'khieu-nai/KN-2612-0087', role: 'CS', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0087'], body: u02Page() })
      + frame({ id: 'U02-dx', cap: ['MT·b', 'Hộp thoại đề xuất ghi nhận thủ công'], url: 'khieu-nai/KN-2612-0087', role: 'CS', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0087'], body: u02Page() + u02Dlg })
      + frame({
        cap: ['MT·c', 'Không đạt: Lượt chuyển đổi ngoài cửa sổ cookie'], url: 'khieu-nai/KN-2612-0087', role: 'CS', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0087'],
        body: `<div class="cbd">
  ${u02Head(true)}
  <div class="cn d">${I('x')}<div class="t"><b>Không đề xuất ghi nhận được.</b> Lượt chuyển đổi khớp Sản phẩm cách lúc đặt đơn 7 ngày 17 giờ.</div><a class="btn sm sec" href="#">${I('doc')}Chèn lý do vào trả lời</a></div>
  <div class="g-2-1">
    <div class="col">${u02Conv(true)}</div>
    <div class="col">${u02Checks(true)}${u02Member}</div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Cần đạt cả 5 điều kiện mới đề xuất ghi nhận được</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn sec" href="#">Hỏi thêm Toàn</a><a class="btn lock" aria-disabled="true">${I('send')}Đề xuất ghi nhận</a></div>`
      }), css('U02'))
  });

  // ===================== U03 · Khiếu nại đơn Mạng trực tiếp (UJ-11) =====================
  const pbCancel = `<span class="mute">POST /postback · 06/12/2026 10:14:07 · Plugin Haravan 1.4.2</span>
{
  "brand_id": "tra-moc-an",
  "campaign_id": "CD-TMA-03",
  "click_id": "c_8Fq2LmT9xa",
  "order_id": "TMA10517",
  "items": [{ "line_id": "1", "sku": "SHAN-250", "net_value": 500000 }],
  "net_value": 500000,
  "currency": "VND",
  "status": "cancelled",
  "cancel_reason": "returned",
  "event_time": "2026-12-06T10:13:52+07:00",
  "sent_time": "2026-12-06T10:14:05+07:00",
  "channel": "affiliate",
  "buyer_phone_hash": "7f3a9e…c91e",
  "test": false
}`;
  const vyMsg = msg({ ini: 'V', av: 'b', who: 'Trần Thảo Vy', tag: 'Sale', at: '15/12 09:20', t: 'Shop hủy đơn lý do trả hàng, nhưng khách báo đã nhận và dùng rồi, không trả. Em gửi ảnh vận đơn.', att: shot('Ảnh 1 · Sale gửi', 'GHN · vận đơn •••• 7712', ['Giao thành công 03/12 15:20', 'Thu hộ 500.000đ']) });
  const routed = msg({ sys: 1, ic: 'swap', t: 'Tự chuyển Quản lý Nhà bán trực tiếp · đơn Mạng trực tiếp · 15/12 09:20' });
  const u03Head = (status, claimTxt) => `<div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">KN-2612-0093</span>${status}</h1>
    <p class="sub"><span>${I('user')}Trần Thảo Vy · Sale</span><span>${I('flag')}Đơn bị hủy sai</span><span>${I('store')}Trà Mộc An · <span class="mono">TMA10517</span></span><span class="claim me">${I('hand')}${claimTxt}</span></p></div>
    <div class="acts"><a class="btn sec" href="#O02">${I('receipt')}Chi tiết đơn</a></div></div>`;
  const u03Flow = (n, exc) => flow([
    [n > 1 ? 'done' : 'now', 'Gửi · Vy', 'Sale · 15/12 09:20'],
    [n > 2 ? 'done' : n === 2 ? 'now' : '', 'Thu bằng chứng · Tú', exc ? 'Nhà bán gửi · 18/12' : n > 2 ? 'Nhà bán không gửi · 21/12' : 'Quản lý Nhà bán trực tiếp'],
    [n > 3 ? 'done' : n === 3 ? 'now' : '', 'Kết luận · Tú', exc ? 'Nhà bán đúng · đang ghi lý do' : n > 3 ? 'Sale đúng · 21/12 10:02' : 'Sale đúng / Nhà bán đúng'],
    ...(exc ? [['', 'Từ chối', 'Vy thấy lý do']] : [[n > 4 ? 'done' : n === 4 ? 'now' : '', 'Phản đối · chị Mai', n > 4 ? 'Không phản đối · hết 28/12' : n === 4 ? 'Còn 7 ngày · tới 28/12' : '7 ngày, kèm bằng chứng'],
    [n === 5 ? 'now' : '', 'Duyệt', 'Người có Quyền duyệt']]),
  ]);
  const histTb = `<table class="tb"><tbody>
      <tr><td><span class="nw">01/12 19:58</span><span class="s2">Postback · tạo đơn</span></td><td class="w0"><span class="cst wait">${I('clock')}Chờ duyệt</span></td></tr>
      <tr><td><span class="nw">06/12 10:14</span><span class="s2">Postback · hủy, lý do trả hàng</span></td><td class="w0"><span class="cst bad">${I('x')}Đã hủy</span></td></tr>
      <tr><td><span class="nw">15/12</span><span class="s2">Thời hạn khóa đơn · không áp</span></td><td class="w0"><span class="mute">—</span></td></tr>
    </tbody></table>`;
  const u03Order = kv([['Sản phẩm', 'Hộp trà Shan tuyết 250g'], ['Chiến dịch', 'Quà Tết 2027'], ['Giá trị thuần', '500.000đ'], ['Đặt đơn', '01/12 19:58'], ['Trạng thái', `<span class="cst bad">${I('x')}Đã hủy</span> · trả hàng`], ['Thời hạn khóa', '14 ngày · tới 15/12'], ['Nguồn', 'Plugin Haravan']], 'num');
  const u03Click = kv([['click_id', '<span class="mono">c_8Fq2LmT9xa</span>'], ['Lúc click', '01/12 19:42:10'], ['Qua', 'Link sale của Vy · Facebook'], ['Thiết bị', 'Điện thoại · Android'], ['Cửa sổ', `30 ngày · đơn sau 16 phút <span style="color:var(--of)">${I('check', 's16')}</span>`]]);
  const u03People = kv([['Sale', 'Trần Thảo Vy'], ['Nhà bán thấy', 'Tên hiển thị "Vy" · Facebook Vy Trà Xanh'], ['Người mua', 'Mã băm SĐT <span class="mono">7f3a9e…c91e</span><br><small class="mute">Không lưu họ tên, SĐT, địa chỉ</small>'], ['Đơn tự mua', 'Không · băm SĐT khác của Vy']]);

  // MT·a
  const u03a = `<div class="cbd">
  ${u03Head(`<span class="cst wait">${I('clock')}Đang xử lý</span>`, 'Bạn đang xử lý · nhận 09:05')}
  ${u03Flow(2)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('chat')}Trao đổi</h2><span class="sp"></span><span class="mute">Hạn 18/12 09:20 · còn 2 ngày</span></div>
        <div class="thr">
          ${vyMsg}
          ${routed}
          ${msg({ sys: 1, ic: 'hand', t: 'Tú Hoàng nhận việc · 16/12 09:05' })}
          ${msg({ c: 'int', ini: 'T', av: 'b', who: 'Tú Hoàng', tag: 'Ghi chú nội bộ · Vy và Nhà bán không thấy', at: '09:30', t: 'Click hợp lệ, đơn sau 16 phút. Postback hủy không kèm bằng chứng trả hàng.' })}
        </div>
        ${cmp(['Trả lời Vy', 'Ghi chú nội bộ'], 'Viết trả lời…')}
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('doc')}Postback lưu nguyên bản</h2><span class="sp"></span><span class="seg2"><span class="on">06/12 · cancelled</span><span>01/12 · pending</span></span></div>
        <pre class="pb">${pbCancel}</pre>
        <div class="pn-f">${I('check', 's16')}<span>Đã nhận · token đúng · chữ ký HMAC đạt · đơn sang Đã hủy</span><span class="sp" style="flex:1"></span><a class="btn sm txt" href="#">${I('download')}Tải JSON</a></div>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Đơn <span class="mono">TMA10517</span></h2><span class="sp"></span>${TMA}</div><div class="pn-b">${u03Order}</div></section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử Trạng thái đơn</h2></div>${histTb}</section>
      <section class="pn"><div class="pn-h"><h2>${I('link')}Lượt click theo click_id</h2></div><div class="pn-b">${u03Click}</div></section>
      <section class="pn"><div class="pn-h"><h2>${I('users')}Sale và người mua</h2></div><div class="pn-b">${u03People}</div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Nhà bán có 3 ngày làm việc gửi bằng chứng qua Cổng Nhà bán</span>
  <a class="btn danger" href="#U03-tu-choi">${I('x')}Từ chối…</a><a class="btn sec" href="#U03-ket-luan">Kết luận…</a><a class="btn" href="#">${I('send')}Yêu cầu bằng chứng</a></div>`;

  // MT·b — 21/12, đã kết luận Sale đúng, đếm ngược 7 ngày
  const kp4 = `<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <div class="kpi"><span class="l">Nhà bán trực tiếp trả</span><div class="v">60.000đ</div><div class="d">Hoa hồng gốc 50.000đ + phí 10.000đ</div></div>
      <div class="kpi"><span class="l">Sale nhận</span><div class="v">50.000đ</div><div class="d">Trần Thảo Vy</div></div>
      <div class="kpi"><span class="l">Thành viên được hoàn</span><div class="v">0đ</div><div class="d">Đơn qua Link sale</div></div>
      <div class="kpi"><span class="l">Chủ hệ thống giữ lại</span><div class="v">10.000đ</div><div class="d">Phí dịch vụ</div></div>
    </div>`;
  const u03b = `<div class="cbd">
  ${u03Head(`<span class="cst wait">${I('clock')}Đang xử lý</span><span class="cst info">${I('hourglass')}Chờ Nhà bán phản đối</span>`, 'Bạn đang xử lý')}
  ${u03Flow(4)}
  <div class="cn ok">${I('check')}<div class="t"><b>Kết luận: Sale đúng</b> · Nhà bán không gửi bằng chứng trả hàng trước hạn 21/12 09:30; vận đơn giao thành công 03/12.</div></div>
  ${kp4}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Đề xuất <span class="mono">GDBT-2612-007</span></h2><span class="cst info">${I('hourglass')}Chờ Nhà bán phản đối</span><span class="sp"></span><a class="more" href="#M06">Mở đề xuất</a></div>
        <div class="pn-b">
          ${kv([['Hình thức', 'Ghi lại đơn · do nền tảng khởi tạo<br><small class="mute">Đơn hủy trước khóa nên ghi lại đơn; đơn đã khóa thì dùng Giao dịch bù trừ</small>'], ['Đơn', `<span class="mono">TMA10517</span> · Đã hủy → Đã duyệt, khóa khi duyệt`], ['Người đề xuất', 'Bạn · 21/12 10:02']])}
        </div>
        <div class="pn-f">${I('info', 's16')}<span>Khi duyệt: 60.000đ trừ vào Số dư trả trước của Trà Mộc An</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('chat')}Trao đổi</h2></div>
        <div class="thr">
          ${msg({ sys: 1, ic: 'send', t: 'Đã yêu cầu Trà Mộc An gửi bằng chứng trả hàng · 16/12 09:30 · hạn 21/12 09:30' })}
          ${msg({ sys: 1, ic: 'clock', t: 'Hết hạn, Nhà bán không gửi bằng chứng · 21/12 09:30' })}
          ${msg({ c: 'me', ini: 'T', av: 'b', who: 'Tú Hoàng', tag: 'Gửi Vy', at: '21/12 10:03', t: 'Đã kết luận Sale đúng và đề xuất ghi lại đơn. Chủ Nhà bán có 7 ngày phản đối, sau đó chờ duyệt.' })}
        </div>
        ${cmp(['Trả lời Vy', 'Ghi chú nội bộ'], 'Viết trả lời…')}
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('hourglass')}Thời hạn phản đối</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
        <div><div class="bigc">Còn 7 ngày</div><span class="mute">Tới 28/12/2026 10:02</span></div>
        <ul class="chk2">
          <li>${I('check')}<span>Chị Mai đã nhận thông báo<small>Cổng Nhà bán và email · 21/12 10:02</small></span></li>
          <li class="w">${I('clock')}<span>Chưa có phản đối</span></li>
          <li class="i">${I('info')}<span>Có phản đối kèm bằng chứng thì bạn xem lại kết luận</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Đơn <span class="mono">TMA10517</span></h2><span class="sp"></span>${TMA}</div><div class="pn-b">
        ${kv([['Giá trị thuần', '500.000đ'], ['Trạng thái', `<span class="cst bad">${I('x')}Đã hủy</span>`], ['Nhãn', `<span class="flg w">${I('scale')}Đang tranh chấp</span>`]], 'num')}
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Bạn là người đề xuất nên không duyệt · người có Quyền duyệt Giao dịch bù trừ duyệt sau 28/12</span>
  <a class="btn sec" href="#">Rút đề xuất</a></div>`;

  // MT·c — 29/12, Phong duyệt
  const u03c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">GDBT-2612-007</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('store')}Trà Mộc An</span><span>${I('retry')}Ghi lại đơn · do nền tảng khởi tạo</span><span>${I('msg')}Từ <a class="lk" href="#U03">KN-2612-0093</a></span><span>${I('user')}Đề xuất: Tú Hoàng · 21/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#U03">${I('chat')}Mở khiếu nại</a></div></div>
  ${flow([['done', 'Khiếu nại · Vy', 'Sale · 15/12'], ['done', 'Kết luận · Tú', 'Sale đúng · 21/12'], ['done', 'Phản đối · chị Mai', 'Không phản đối · hết 28/12'], ['now', 'Duyệt · Bạn', 'Người có Quyền duyệt'], ['', 'Ghi lại đơn', 'Hệ thống · ngay khi duyệt']])}
  ${kp4}
  <div class="g-2">
    <section class="pn"><div class="pn-h"><h2>Khi duyệt</h2></div><div class="pn-b">
      <ul class="chk2">
        <li class="i">${I('receipt')}<span>Đơn <span class="mono">TMA10517</span>: Đã hủy → Đã duyệt<small>Khóa ngay, gỡ nhãn "đang tranh chấp"</small></span></li>
        <li class="i">${I('coin')}<span>Trừ 60.000đ vào Số dư trả trước của Trà Mộc An<small>4.820.000đ → 4.760.000đ</small></span></li>
        <li class="i">${I('ledger')}<span>Ghi lại Hoa hồng sale 50.000đ cho Vy<small>Sổ hoa hồng sale · theo đơn Đã duyệt</small></span></li>
        <li class="i">${I('msg')}<span>KN-2612-0093 sang Đã giải quyết<small>Vy thấy kết luận trong luồng Khiếu nại</small></span></li>
        <li class="i">${I('bell')}<span>Chị Mai nhận thông báo kết quả</span></li>
      </ul>
    </div></section>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Căn cứ</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Click hợp lệ <span class="mono">c_8Fq2LmT9xa</span><small>Đơn sau 16 phút · trong cửa sổ 30 ngày</small></span></li>
          <li>${I('check')}<span>Vận đơn giao thành công 03/12<small>Ảnh Vy gửi · không có vận đơn hoàn</small></span></li>
          <li>${I('check')}<span>Nhà bán không gửi bằng chứng trả hàng<small>Yêu cầu 16/12 · hạn 21/12</small></span></li>
          <li>${I('check')}<span>Không có phản đối trong 7 ngày</span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Bạn không phải người đề xuất<small>Người đề xuất: Tú Hoàng</small></span></li>
          <li>${I('check')}<span>Không liên quan Trà Mộc An, Vy<small>Theo danh sách bạn tự khai</small></span></li>
          <li class="i">${I('info')}<span>Giao dịch do nền tảng khởi tạo: Kế toán công nợ không duyệt</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Duyệt xong, Vy và chị Mai nhận thông báo</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#">${I('check')}Duyệt</a></div>`;

  // MT·d — ngoại lệ: Nhà bán đúng, Từ chối kèm lý do
  const u03d = `<div class="cbd">
  ${u03Head(`<span class="cst wait">${I('clock')}Đang xử lý</span>`, 'Bạn đang xử lý')}
  ${u03Flow(3, 1)}
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>${I('chat')}Trao đổi</h2></div>
      <div class="thr">
        ${vyMsg}
        ${msg({ sys: 1, ic: 'send', t: 'Đã yêu cầu Trà Mộc An gửi bằng chứng trả hàng · 16/12 09:30' })}
        ${msg({ ini: 'M', av: 'y', who: 'Trà Mộc An', tag: 'Nhà bán trực tiếp', at: '18/12 14:10', t: 'Khách trả hàng do vỡ hộp, hàng về kho 08/12. Gửi vận đơn hoàn và phiếu nhập kho.', att: shot('Ảnh 1 · Nhà bán gửi', 'GHN · vận đơn hoàn •••• 7712', ['Hoàn hàng thành công', '08/12 11:05']) + shot('Ảnh 2 · Nhà bán gửi', 'Phiếu nhập kho PNK-1208-03', ['Hộp trà Shan tuyết 250g × 1', 'Lý do: khách trả, vỡ hộp']) })}
      </div>
    </section>
    <section class="pn"><div class="pn-h"><h2>Đơn <span class="mono">TMA10517</span></h2></div><div class="pn-b">${u03Order}</div></section>
  </div>
</div>
<div class="dscrim"></div><div class="dlg"><div class="dlg-h"><h2>${I('x')}Từ chối khiếu nại</h2><a class="icbtn" href="#U03" aria-label="Đóng">${I('close')}</a></div>
  <div style="display:flex;flex-direction:column;gap:14px">
    <div class="cfld"><label>Kết luận</label><span class="seg2"><span>Sale đúng</span><span class="on">Nhà bán đúng</span></span></div>
    <div class="cfld"><label>Lý do · bắt buộc, Vy thấy</label><span class="cin ta focus"><span class="tx">Shop gửi vận đơn hoàn GHN •••• 7712: hàng hoàn về kho 08/12. Đơn hủy đúng lý do trả hàng.</span></span><span class="h">Đính kèm 2 ảnh của Nhà bán vào kết luận</span></div>
    <div class="cn">${I('info')}<div class="t">Khiếu nại sang <b>Từ chối</b>. Vy thấy lý do trong Cổng Sale; đơn giữ Đã hủy.</div></div>
    <div class="btns2"><a class="btn sec" href="#U03">Hủy</a><a class="btn danger" href="#">${I('x')}Từ chối khiếu nại</a></div>
  </div></div>`;

  out.push({
    id: 'U03', html: screen('U03', 'Khiếu nại đơn Mạng trực tiếp', 'FR-66, FR-67, FR-103, FR-106, FR-108, UJ-11', 'Vy (Sale) khiếu nại đơn hộp trà 500.000đ bị Trà Mộc An hủy lý do "trả hàng". Tú xem click, postback nguyên bản, lịch sử đơn; hỏi shop; kết luận; chị Mai có 7 ngày phản đối; người có Quyền duyệt chốt.',
      frame({ cap: ['MT·a', 'Tú thu bằng chứng · 16/12'], url: 'khieu-nai/KN-2612-0093', role: 'NB', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0093'], body: u03a })
      + frame({ id: 'U03-ket-luan', cap: ['MT·b', 'Sale đúng · đề xuất ghi lại đơn, đếm 7 ngày · 21/12'], url: 'khieu-nai/KN-2612-0093', role: 'NB', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0093'], body: u03b })
      + frame({ cap: ['MT·c', 'Hết 7 ngày · Phong duyệt · 29/12'], url: 'mang-truc-tiep/giao-dich-bu-tru/GDBT-2612-007', role: 'OW', active: 'M06', crumbs: ['Mạng trực tiếp', 'Giao dịch bù trừ', 'GDBT-2612-007'], body: u03c })
      + frame({ id: 'U03-tu-choi', cap: ['MT·d', 'Ngoại lệ: Nhà bán đúng → Từ chối kèm lý do · 18/12'], url: 'khieu-nai/KN-2612-0093', role: 'NB', active: 'U01', crumbs: ['Khiếu nại', 'KN-2612-0093'], body: u03d }),
      css('U03'))
  });

  // ===================== O02 · Chi tiết đơn =====================
  const o02a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">2410 1873 5521</span>${chip('shopee')}<span class="cst ok">${I('check')}Đã duyệt</span></h1>
    <p class="sub"><span>${I('store')}Shopee Affiliate VN</span><span>${I('user')}Nguyễn Thị Lan · Thành viên</span><span>${I('retry')}Nguồn: đồng bộ API</span></p></div>
    <div class="acts"><a class="btn sec" href="#P11">${I('ledger')}Sổ của Lan</a><a class="btn sec" href="#O03">Kỳ đối soát</a></div></div>
  <section class="pn"><div class="pn-h"><h2>${I('cal')}Mốc ngày</h2><span class="sp"></span><span class="mute">Mẫu vòng đời: đơn hàng</span></div><div class="pn-b">
    <div class="tl">
      <div class="p done"><i></i><b>Đặt đơn</b><small>06/11 20:14</small></div>
      <div class="p done"><i></i><b>Giao xong</b><small>09/11</small></div>
      <div class="p done"><i></i><b>Hết hạn trả hàng</b><small>24/11</small></div>
      <div class="p done"><i></i><b>Kênh duyệt</b><small>30/11</small></div>
      <div class="p done"><i></i><b>Kênh đã trả</b><small>02/12 · Kỳ đối soát Shopee T11</small></div>
    </div>
  </div></section>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Dòng đơn</h2></div>
        <table class="tb"><thead><tr><th>Mã dòng</th><th>Sản phẩm · Ngành hàng</th><th>Hành động</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng thực tế</th></tr></thead><tbody>
          <tr><td class="mono">1</td><td><span class="nm">Nồi chiên không dầu 5,5L</span><span class="s2">Gia dụng › Nhà bếp</span></td><td>Đơn hàng</td><td class="r">1.150.000đ</td><td class="r"><b>25.000đ</b><span class="s2">VND · tiền tệ gốc</span></td></tr>
        </tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử chuyển trạng thái</h2></div>
        <table class="tb"><thead><tr><th>Thời điểm</th><th>Chuyển</th><th>Do</th><th>Ghi chú</th></tr></thead><tbody>
          <tr><td class="nw">06/11 22:00</td><td class="nw">— → <span class="cst wait">${I('clock')}Chờ duyệt</span></td><td>Đồng bộ API</td><td class="mute">Kênh: Pending</td></tr>
          <tr><td class="nw">30/11 04:00</td><td class="nw">Chờ duyệt → <span class="cst ok">${I('check')}Đã duyệt</span></td><td>Đồng bộ API</td><td class="mute">Kênh: Completed</td></tr>
          <tr><td class="nw">02/12 10:12</td><td class="nw">Đánh dấu kênh đã trả</td><td>Hà Nguyễn</td><td class="mute">Bút toán sang khả dụng</td></tr>
        </tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số tiền</h2></div><div class="pn-b">
        ${kv([['Giá trị thuần', '1.150.000đ'], ['Hoa hồng thực tế', '25.000đ'], ['Phần Thành viên', '16.000đ<br><small class="mute">Chính sách hoàn tiền v6 · theo ngày đặt</small>'], 'hr', ['Chủ hệ thống giữ lại', '<span class="big">9.000đ</span>']], 'num')}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('link')}Lượt chuyển đổi gốc</h2></div><div class="pn-b">
        ${kv([['Lúc', '06/11 20:09'], ['Thành viên', 'Nguyễn Thị Lan'], ['Sub_id', '<span class="mono">m10233-web-p5521</span>'], ['Nguồn', 'Web · trang Sản phẩm'], ['Chế độ link', 'Thẳng sang Shopee']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('ledger')}Bút toán</h2></div><div class="pn-b">
        ${kv([['Loại', 'Hoàn tiền đơn · 16.000đ'], ['Khả dụng', '02/12/2026'], ['Chi ở', '<a class="lk mono" href="#P03">YC-2612-00418</a>']], 'num')}
      </div></section>
    </div>
  </div>
</div>`;
  const o02b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">TMA10482</span>${TMA}<span class="cst ok">${I('check')}Đã duyệt</span><span class="cst wait">${I('scale')}Đang tranh chấp</span></h1>
    <p class="sub"><span>${I('mega')}Chiến dịch Quà Tết 2027</span><span>${I('user')}Sale Trần Thảo Vy</span><span>${I('lock')}Khóa 02/12/2026</span><span>${I('link')}Nguồn: Plugin Haravan</span></p></div>
    <div class="acts"><a class="btn sec" href="#M06">${I('scale')}Giao dịch bù trừ</a></div></div>
  <div class="cn w">${I('scale')}<div class="t"><b>Đang tranh chấp · GDBT-2612-004</b> do Trà Mộc An yêu cầu 09/12. Hoa hồng sale 50.000đ về chờ, không vào Kỳ chi trả; YC-2612-00424 của Vy cần xác minh lại.</div></div>
  ${`<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <div class="kpi"><span class="l">Nhà bán trực tiếp trả</span><div class="v">60.000đ</div><div class="d">Hoa hồng gốc 50.000đ + Phí 10.000đ</div></div>
      <div class="kpi"><span class="l">Sale nhận</span><div class="v">50.000đ</div><div class="d">Trần Thảo Vy · đang về chờ</div></div>
      <div class="kpi"><span class="l">Thành viên được hoàn</span><div class="v">0đ</div><div class="d">Đơn qua Link sale</div></div>
      <div class="kpi"><span class="l">Chủ hệ thống giữ lại</span><div class="v">10.000đ</div><div class="d">Doanh thu của nền tảng</div></div>
    </div>`}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Dòng đơn</h2></div>
        <table class="tb"><thead><tr><th>Mã dòng</th><th>Sản phẩm · Ngành hàng</th><th>Hành động</th><th class="r">Giá trị thuần</th><th class="r">Hoa hồng gốc</th></tr></thead><tbody>
          <tr><td class="mono">1</td><td><span class="nm">Hộp trà Shan tuyết 250g</span><span class="s2">SHAN-250 · Trà và đồ uống</span></td><td>Đơn hàng</td><td class="r">500.000đ</td><td class="r"><b>50.000đ</b></td></tr>
        </tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('history')}Lịch sử chuyển trạng thái</h2></div>
        <table class="tb"><thead><tr><th>Thời điểm</th><th>Chuyển</th><th>Do</th><th>Ghi chú</th></tr></thead><tbody>
          <tr><td class="nw">18/11 10:31</td><td class="nw">— → <span class="cst wait">${I('clock')}Chờ duyệt</span></td><td>Postback</td><td class="mute">Plugin Haravan 1.4.2</td></tr>
          <tr><td class="nw">02/12 10:31</td><td class="nw">Chờ duyệt → <span class="cst ok">${I('check')}Đã duyệt</span></td><td>Hệ thống</td><td class="mute">Hết Thời hạn khóa đơn · tự duyệt</td></tr>
          <tr><td class="nw">05/12 14:20</td><td class="nw"><span class="flg d">${I('x')}Postback hủy bị từ chối</span></td><td>Postback</td><td class="mute">"Đơn đã khóa" · hướng tới Giao dịch bù trừ</td></tr>
          <tr><td class="nw">09/12 16:02</td><td class="nw"><span class="flg w">${I('scale')}Gắn "đang tranh chấp"</span></td><td>Tú Hoàng</td><td class="mute">GDBT-2612-004</td></tr>
        </tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Cấu hình áp dụng</h2></div><div class="pn-b">
        ${kv([['Chính sách phí', 'v2 · 10.000đ/đơn'], ['Quy tắc hoa hồng', 'M1 · 10% Giá trị thuần · v3'], ['Thời hạn khóa', '14 ngày'], ['Ngày khóa', '02/12/2026']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('link')}Lượt chuyển đổi gốc</h2></div><div class="pn-b">
        ${kv([['click_id', '<span class="mono">c_3Kd7PqW2nb</span>'], ['Lúc click', '18/11 10:12'], ['Qua', 'Link sale của Vy · Facebook'], ['Cửa sổ', '30 ngày · đơn sau 19 phút']])}
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Người mua</h2></div><div class="pn-b">
        ${kv([['Mã băm SĐT', '<span class="mono">2b81c4…07da</span>'], ['Dữ liệu khác', 'Không lưu họ tên, SĐT, địa chỉ']])}
      </div></section>
    </div>
  </div>
</div>`;
  out.push({
    id: 'O02', html: screen('O02', 'Chi tiết đơn', 'FR-21, FR-23, FR-103, FR-108, S-D2', 'Một trang cho mọi Đơn ghi nhận: dòng đơn, mốc ngày, lịch sử chuyển trạng thái, Lượt chuyển đổi gốc, nhãn nguồn. Đơn Mạng trực tiếp thêm 4 con số, cấu hình áp dụng, ngày khóa và nhãn "đang tranh chấp".',
      frame({ cap: ['MT·a', 'Đơn Shopee của Lan · Kế toán'], url: 'don/shopee/2410-1873-5521', role: 'KT', active: 'O01', crumbs: ['Đơn & đối soát', 'Đơn ghi nhận', '2410 1873 5521'], body: o02a })
      + frame({ cap: ['MT·b', 'Đơn Mạng trực tiếp đang tranh chấp · Kế toán mở từ yêu cầu của Vy'], url: 'don/tra-moc-an/TMA10482', role: 'KT', active: 'O01', crumbs: ['Đơn & đối soát', 'Đơn ghi nhận', 'TMA10482'], body: o02b }),
      css('O02'))
  });

  // ===================== M06 · Giao dịch bù trừ =====================
  const gd = [
    // [lớp, mã, ngày, Nhà bán, loại, người đề xuất, đơn, lý do, hoàn cho NB, chủ hệ thống chịu, trạng thái, phụ]
    ['sel', 'GDBT-2612-004', '09/12', TMA, 'Nhà bán yêu cầu', 'Tú Hoàng', 'TMA10482', 'Trả hàng sau khóa', '60.000đ', '10.000đ', `<span class="cst wait">${I('clock')}Chờ duyệt</span>`, 'Vy phản hồi 11/12'],
    ['', 'GDBT-2612-005', '14/12', '<span class="chip mk-direct">Đặt Phòng Xanh</span>', 'Nhà bán yêu cầu', 'Tú Hoàng', 'DPX-88231', 'Khách hủy phòng sau khóa', '144.000đ', '144.000đ', `<span class="cst info">${I('hourglass')}Chờ Sale phản hồi</span>`, 'Hạn 21/12 · Hoa hồng sale đã chi T11'],
    ['', 'GDBT-2612-006', '12/12', '<span class="chip mk-direct">Học Anh Ngữ Online</span>', 'Do nền tảng khởi tạo', 'Minh Anh · Rủi ro', 'HAN-30914', 'Đơn tự mua', '90.000đ', '15.000đ', `<span class="cst info">${I('hourglass')}Chờ Sale phản hồi</span>`, 'Hạn 19/12'],
    ['', 'GDBT-2612-003', '03/12', TMA, 'Nhà bán yêu cầu', 'Tú Hoàng', 'TMA10377', 'Trả 1 trong 2 hộp', '30.000đ', '5.000đ', `<span class="cst ok">${I('check')}Đã duyệt · một phần</span>`, 'Phong Trần · 08/12'],
    ['', 'GDBT-2612-001', '01/12', '<span class="chip mk-direct">Học Anh Ngữ Online</span>', 'Nhà bán yêu cầu', 'Tú Hoàng', 'HAN-30588', 'Hoàn học phí', '90.000đ', '0đ', `<span class="cst ok">${I('check')}Đã duyệt · toàn phần</span>`, 'Duyên Lê · 04/12 · dưới ngưỡng'],
    ['', 'GDBT-2611-019', '27/11', '<span class="chip mk-direct">Đặt Phòng Xanh</span>', 'Nhà bán yêu cầu', 'Tú Hoàng', 'DPX-87110', 'Không có bằng chứng', '120.000đ', '—', `<span class="cst bad">${I('x')}Từ chối</span>`, 'Phong Trần · 02/12'],
  ];
  const gdTr = gd.map(r => `<tr class="${r[0]}"><td><a class="lk mono" href="${r[1] === 'GDBT-2612-004' ? '#M06-duyet' : '#'}">${r[1]}</a><span class="s2">Tạo ${r[2]}</span></td><td>${r[3]}</td>
<td><span class="nm" style="font-weight:400">${r[4]}</span><span class="s2">${r[5]}</span></td><td><span class="mono">${r[6]}</span><span class="s2">${r[7]}</span></td>
<td class="r">${r[8]}</td><td class="r">${r[9] !== '0đ' && r[9] !== '—' ? `<b style="color:var(--df)">${r[9]}</b>` : `<span class="mute">${r[9]}</span>`}</td><td class="w0">${r[10]}<span class="s2">${r[11]}</span></td></tr>`).join('');
  const m06list = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Giao dịch bù trừ</h1>
    <p class="sub"><span>${I('clock')}Sale có 7 ngày phản hồi · Quản lý Nhà bán trực tiếp kết luận trong 14 ngày</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">
    <div class="kpi hi"><span class="l">${I('inbox', 's16')}Chờ bạn duyệt</span><div class="v">1</div><div class="d">GDBT-2612-004</div></div>
    <div class="kpi"><span class="l">${I('hourglass', 's16')}Chờ Sale phản hồi</span><div class="v">2</div><div class="d">Hạn sớm 19/12</div></div>
    <div class="kpi"><span class="l">Hoàn cho Nhà bán · tháng 12</span><div class="v">120.000đ</div><div class="d">2 giao dịch đã duyệt</div></div>
    <div class="kpi"><span class="l">Chủ hệ thống chịu · tháng 12</span><div class="v">5.000đ</div><div class="d">Ghi Tổn thất</div></div>
  </div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">20</span></a><a href="#">Chờ duyệt <span class="n">1</span></a><a href="#">Chờ phản hồi <span class="n">2</span></a><a href="#">Đã duyệt <span class="n">14</span></a><a href="#">Từ chối <span class="n">3</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã giao dịch, mã đơn</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Loại</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Tháng</small>12/2026${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">6 / 20 giao dịch</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Giao dịch</th><th>Nhà bán</th><th>Loại · đề xuất</th><th>Đơn · lý do</th><th class="r">Hoàn cho Nhà bán</th><th class="r">Chủ hệ thống chịu</th><th>Trạng thái</th></tr></thead>
      <tbody>${gdTr}</tbody>
    </table>
    <div class="pn-f">${I('info', 's16')}<span>Kế toán công nợ duyệt được giao dịch dưới 200.000đ, trừ giao dịch do nền tảng khởi tạo</span></div>
  </section>
</div>`;
  const m06page = (asProposer) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">GDBT-2612-004</span><span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span>${I('store')}Trà Mộc An</span><span>${I('flag')}Nhà bán yêu cầu · trả hàng sau khóa</span><span>${I('receipt')}Đơn <a class="lk mono" href="#O02">TMA10482</a></span><span>${I('user')}Đề xuất: ${asProposer ? 'Bạn' : 'Tú Hoàng'} · 09/12</span>${asProposer ? `<span>${I('shield')}Vai trò của bạn có Quyền duyệt Giao dịch bù trừ</span>` : ''}</p></div>
    <div class="acts"><a class="btn sec" href="#O02">${I('receipt')}Chi tiết đơn</a></div></div>
  ${flow([['done', 'Yêu cầu · chị Mai', 'Cổng Nhà bán · 09/12'], ['done', 'Đề xuất · Tú', 'Quản lý Nhà bán trực tiếp · 09/12'], ['done', 'Phản hồi · Vy', 'Sale · 7 ngày · trả lời 11/12'], ['done', 'Kết luận · Tú', 'Nhà bán đúng · 14/12'], ['now', asProposer ? 'Duyệt · người khác' : 'Duyệt · Bạn', 'Người có Quyền duyệt']])}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số tiền</h2><span class="sp"></span><span class="mute">Phạm vi Tú chọn</span><span class="seg2"><span class="on">Toàn phần</span><span>Một phần</span></span></div>
        <table class="tb"><thead><tr><th>Khoản</th><th>Căn cứ</th><th class="r">Số tiền</th></tr></thead><tbody>
          <tr><td><span class="nm">Hoàn cho Nhà bán</span><span class="s2">Vào Số dư trả trước</span></td><td>Hoa hồng gốc 50.000đ + Phí 10.000đ · Phí có cờ "hoàn được"</td><td class="r"><b>60.000đ</b></td></tr>
          <tr><td><span class="nm">Thu hồi từ Sale</span><span class="s2">Trần Thảo Vy</span></td><td>Hoa hồng sale chưa chi, đang về chờ · Điều khoản Sale cho phép</td><td class="r">50.000đ</td></tr>
          <tr><td><span class="nm">Thu hồi từ Thành viên</span></td><td>Đơn qua Link sale, không có Hoàn tiền đơn</td><td class="r">0đ</td></tr>
          <tr class="tot"><td>Chủ hệ thống chịu</td><td>60.000đ − 50.000đ − 0đ · ghi Tổn thất</td><td class="r" style="color:var(--df)">10.000đ</td></tr>
        </tbody></table>
      </section>
      <div class="cn d">${I('alert')}<div class="t"><b>Chủ hệ thống chịu 10.000đ</b> · số hoàn cho Nhà bán lớn hơn số thu hồi được</div></div>
      <section class="pn"><div class="pn-h"><h2>Khi duyệt</h2></div><div class="pn-b">
        <ul class="chk2">
          <li class="i">${I('receipt')}<span>Đơn TMA10482: Đã duyệt → Bị thu hồi<small>Toàn phần. Nếu một phần, đơn giữ Đã duyệt</small></span></li>
          <li class="i">${I('coin')}<span>Hoàn 60.000đ vào Số dư trả trước của Trà Mộc An</span></li>
          <li class="i">${I('ledger')}<span>Bút toán Điều chỉnh −50.000đ trên Sổ hoa hồng sale của Vy<small>Chờ Kế toán duyệt như Điều chỉnh khác</small></span></li>
          <li class="i">${I('alert')}<span>Ghi Tổn thất 10.000đ</span></li>
          <li class="i">${I('bell')}<span>Gỡ nhãn "đang tranh chấp"; báo Vy và chị Mai</span></li>
        </ul>
      </div></section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Căn cứ</h2></div>
        <div class="arow i">${I('store')}<div class="t">Chị Mai · 09/12<small>Khách trả do vỡ hộp, hàng về kho 08/12 · 2 ảnh: vận đơn hoàn, phiếu nhập kho</small></div></div>
        <div class="arow i">${I('user')}<div class="t">Vy · Sale · 11/12<small>"Khách báo vỡ hộp, em đồng ý."</small></div></div>
        <div class="arow i">${I('check')}<div class="t">Tú · kết luận 14/12<small>Nhà bán đúng · có vận đơn hoàn và phiếu nhập kho</small></div></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('shield')}Tách quyền</h2></div><div class="pn-b">
        <ul class="chk2">
          ${asProposer ? `<li class="d">${I('x')}<span>Bạn là người đề xuất<small>Không duyệt đề xuất của chính tài khoản mình</small></span></li>` : `<li>${I('check')}<span>Bạn không phải người đề xuất<small>Người đề xuất: Tú Hoàng</small></span></li>`}
          <li>${I('check')}<span>Không liên quan Trà Mộc An, Vy<small>Theo danh sách bạn tự khai</small></span></li>
          <li class="i">${I('info')}<span>Dưới 200.000đ: Kế toán công nợ cũng duyệt được</span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
${asProposer
      ? `<div class="abar"><span class="note">${I('lock')}Bạn đề xuất giao dịch này nên không duyệt · người khác có Quyền duyệt sẽ duyệt</span>
  <a class="btn sec" href="#">Rút đề xuất</a><a class="btn lock" aria-disabled="true">${I('check')}Duyệt</a></div>`
      : `<div class="abar"><span class="note">${I('info')}Duyệt xong, hoàn vào Số dư trả trước ngay</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn" href="#">${I('check')}Duyệt</a></div>`}`;
  out.push({
    id: 'M06', html: screen('M06', 'Giao dịch bù trừ', 'FR-108, FR-67, S-I5', 'Mọi điều chỉnh sau khóa của đơn Mạng trực tiếp. Màn duyệt hiện "Chủ hệ thống chịu X đ" khi số hoàn cho Nhà bán lớn hơn số thu hồi được; người đề xuất thấy nút Duyệt khóa kèm lý do.',
      frame({ cap: ['MT·a', 'Danh sách · Owner, 16/12'], url: 'mang-truc-tiep/giao-dich-bu-tru', role: 'OW', active: 'M06', crumbs: ['Mạng trực tiếp', 'Giao dịch bù trừ'], body: m06list })
      + frame({ id: 'M06-duyet', cap: ['MT·b', 'Phong duyệt · Chủ hệ thống chịu 10.000đ'], url: 'mang-truc-tiep/giao-dich-bu-tru/GDBT-2612-004', role: 'OW', active: 'M06', crumbs: ['Mạng trực tiếp', 'Giao dịch bù trừ', 'GDBT-2612-004'], body: m06page(false) })
      + frame({ cap: ['MT·c', 'Tú (người đề xuất) mở cùng giao dịch · nút Duyệt khóa'], url: 'mang-truc-tiep/giao-dich-bu-tru/GDBT-2612-004', role: 'NB', active: 'M06', crumbs: ['Mạng trực tiếp', 'Giao dịch bù trừ', 'GDBT-2612-004'], body: m06page(true) }),
      css('M06'))
  });

  return out;
};
