// Q01 Đăng nhập + 2FA · Q03 Hộp cảnh báo · Q06 Kênh nhận cảnh báo · Z02 Vai trò & Quyền (quyết định 02/12)
module.exports = ({ I, frame, screen }) => {
  const out = [];
  const tg = (on, lock) => `<span class="tgl${on ? '' : ' off'}${lock ? ' lock' : ''}" role="switch" aria-checked="${on}"></span>`;

  // ===================== Q01 · Đăng nhập + 2FA =====================
  const authCss = `
#Q01 .cx.bare { grid-template-columns: 1fr; display: grid; place-items: center; min-height: 760px; background: var(--base) }
#Q01 .auth { width: 440px; background: var(--canvas); border-radius: 16px; box-shadow: inset 0 0 0 1px var(--hair); padding: 32px 36px 28px; display: flex; flex-direction: column; gap: 16px }
#Q01 .auth .lg { display: flex; align-items: center; gap: 10px; justify-content: center }
#Q01 .auth .lg img { height: 64px }
#Q01 .auth h1 { font-size: 22px; font-weight: 600; text-align: center }
#Q01 .auth .lead { text-align: center; color: var(--ink2); margin-top: -8px }
#Q01 .otp6 { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px }
#Q01 .otp6 span { height: 52px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--hair); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 600; font-variant-numeric: tabular-nums }
#Q01 .otp6 span.on { box-shadow: inset 0 0 0 2px var(--focus) }
#Q01 .auth .btn { width: 100%; min-height: 40px }
#Q01 .auth .alt { display: flex; justify-content: space-between; font-size: 13px }
#Q01 .auth .alt a { color: var(--link); font-weight: 600 }
#Q01 .foot2 { margin-top: 16px; text-align: center; font-size: 13px; color: var(--ink2); display: flex; gap: 6px; align-items: center; justify-content: center }
#Q01 .foot2 svg { width: 16px; height: 16px }
#Q01 .who { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--base) }
#Q01 .who .t { flex: 1; line-height: 1.3 } #Q01 .who .t small { display: block; font-size: 13px; color: var(--ink2) }`;
  const authFrame = (cap, url, inner) => frame({
    cap, url, bare: true, body: `<div><div class="auth">
  <div class="lg"><img src="assets/mualavui-logo.png" alt="Mualavui"><span class="cms-t" style="font-size:13px;font-weight:600;color:var(--ink2);padding:2px 8px;border-radius:6px;background:var(--field)">CMS</span></div>
  ${inner}
</div><p class="foot2">${I('shield')}Tài khoản quản trị tách riêng tài khoản Thành viên · mỗi tài khoản một 2FA</p></div>`
  });
  out.push({
    id: 'Q01', html: screen('Q01', 'Đăng nhập + 2FA', 'FR-59, NFR-5', 'Không đăng ký tự do: tài khoản do người có Quyền quản lý Tài khoản quản trị tạo. Đổi vai trò = đăng xuất, đăng nhập tài khoản khác.',
      authFrame(['MT·a', 'Bước 1 · tên đăng nhập + mật khẩu'], 'dang-nhap', `
  <h1>Đăng nhập CMS</h1>
  <div class="cfld"><label>Tên đăng nhập</label><span class="cin focus">${I('user')}<span class="tx">ha.ketoan</span></span></div>
  <div class="cfld"><label>Mật khẩu</label><span class="cin">${I('lock')}<span class="tx">••••••••••••</span>${I('eye')}</span></div>
  <a class="btn" href="#Q01-2fa">Tiếp tục</a>
  <div class="alt"><a href="#">Quên mật khẩu</a><span class="mute">Phiên tự hết sau 30 phút không thao tác</span></div>`)
      + authFrame(['MT·b', 'Bước 2 · mã 6 số từ ứng dụng xác thực'], 'dang-nhap/2fa', `
  <h1>Xác thực 2 bước</h1>
  <div class="who"><span class="av">H</span><span class="t"><b>Hà Nguyễn</b><small>Kế toán · ha.ketoan</small></span><a class="btn sm txt" href="#Q01">Đổi</a></div>
  <div class="cfld"><label>Mã trong ứng dụng xác thực</label><div class="otp6"><span>4</span><span>8</span><span>2</span><span>0</span><span class="on"></span><span></span></div><span class="h">Mã đổi mỗi 30 giây</span></div>
  <a class="btn" href="#Q02">Xác nhận</a>
  <div class="alt"><a href="#">Dùng mã khôi phục</a><a href="#">Mất thiết bị?</a></div>`).replace('<div class="desk-wrap">', '<div class="desk-wrap" id="Q01-2fa">')
      + authFrame(['MT·c', 'Tài khoản bị khóa — mọi phiên kết thúc ngay'], 'dang-nhap', `
  <h1>Đăng nhập CMS</h1>
  <div class="cn d">${I('lock')}<div class="t"><b>Tài khoản đã bị khóa</b><br>Khóa bởi Phong Trần lúc 10:42. Liên hệ người quản lý Tài khoản quản trị.</div></div>
  <div class="cfld"><label>Tên đăng nhập</label><span class="cin">${I('user')}<span class="tx">ha.ketoan</span></span></div>
  <a class="btn sec" href="#Q01">Đăng nhập tài khoản khác</a>`),
      authCss)
  });

  // ===================== Q03 · Hộp cảnh báo =====================
  const ch = (c, e, t) => `<span class="chs">${c ? `<i title="Trong CMS">${I('bell', 's16')}</i>` : ''}${e ? `<i title="Email">${I('mail', 's16')}</i>` : ''}${t ? `<i title="Telegram">${I('send', 's16')}</i>` : ''}</span>`;
  const al = [
    ['d', 'alert', 'Kỳ đối soát Lazada tháng 10 chênh 2,6%', 'Ngưỡng 2% · Đối soát', '08:02', 1, 1, 1, 1, 'O03'],
    ['w', 'clock', '2 yêu cầu Đã chuyển kỳ tháng 11 chưa khớp sao kê', 'Quá 7 ngày · Chi trả', '07:30', 1, 1, 1, 1, 'P08'],
    ['w', 'retry', '3 yêu cầu chuyển sang Cần xác minh lại', 'Đơn bị thu hồi sau chốt · Chi trả', '07:12', 1, 1, 0, 1, 'P02'],
    ['i', 'retry', 'Đồng bộ đơn TikTok Shop trễ 2 chu kỳ', 'Lần thành công cuối 05:10 · Đồng bộ', '06:45', 1, 1, 0, 0, 'O06'],
    ['i', 'info', 'Sale Lê Hoàng Phúc đạt 80% ngưỡng 1 tỷ đồng/năm', 'Theo Số định danh · Thuế', 'Hôm qua', 0, 1, 1, 0, 'P11'],
    ['w', 'msg', 'Khiếu nại KN-1214-007 còn 1 ngày tới hạn', 'Chi trả chưa nhận · Khiếu nại', 'Hôm qua', 0, 1, 1, 1, 'U01'],
    ['i', 'shield', 'Đăng nhập mới từ Chrome · Windows', 'Hà Nội · Bảo mật', '15/12', 0, 1, 1, 1, 'Q06'],
  ];
  const alRows = al.map(a => `<a class="arow${a[0] === 'w' ? '' : ' ' + a[0]}${a[5] ? ' unread' : ''}" href="#${a[9]}">${I(a[1])}<div class="t">${a[2]}<small>${a[3]}</small></div>${ch(a[6], a[7], a[8])}<span class="tm2">${a[4]}</span></a>`).join('');
  const q03css = `
#Q03 .arow.unread { background: var(--ptint) }
#Q03 .arow.unread .t { font-weight: 600 } #Q03 .arow.unread .t small { font-weight: 400 }
#Q03 .chs { display: inline-flex; gap: 6px; color: var(--ink2); width: 72px; justify-content: flex-end }
#Q03 .chs i { display: inline-flex }
#Q03 .arow .tm2 { width: 64px; text-align: right }
#Q03 .pop { top: 100px; right: 56px; width: 420px; padding: 0 }
#Q03 .pop .ph3 { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--hair) }
#Q03 .pop .ph3 b { flex: 1; font-weight: 600 }
#Q03 .pop .arow { padding: 10px 16px }
#Q03 .pop .pf3 { display: flex; justify-content: space-between; padding: 10px 16px; border-top: 1px solid var(--hair); font-weight: 600 }
#Q03 .pop .pf3 a { color: var(--link) }`;
  const q03page = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Cảnh báo</h1><p class="sub"><span>4 chưa đọc</span><span>Giữ 90 ngày</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('check')}Đánh dấu đã đọc hết</a><a class="btn sec" href="#Q06">${I('cog')}Kênh nhận cảnh báo</a></div></div>
  <nav class="utabs"><a class="on" href="#">Tất cả <span class="n">7</span></a><a href="#">Chưa đọc <span class="n">4</span></a><a href="#">Khẩn <span class="n">1</span></a></nav>
  <div class="fbar"><span class="fsel"><small>Nhóm</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Kênh đã gửi</small>Tất cả${I('chev-d')}</span><span class="fsel"><small>Thời gian</small>7 ngày${I('chev-d')}</span><span class="sp"></span><span class="cnt">${I('bell', 's16')} CMS · ${I('mail', 's16')} Email · ${I('send', 's16')} Telegram</span></div>
  <section class="pn">${alRows}</section>
</div>`;
  out.push({
    id: 'Q03', html: screen('Q03', 'Hộp cảnh báo', 'extract §4.3, memlog 02/12', 'Mọi cảnh báo luôn vào CMS; email, Telegram gửi thêm theo lựa chọn ở Q06. Cột biểu tượng cho biết cảnh báo đã gửi qua kênh nào.',
      frame({ cap: ['MT·a', 'Trang Cảnh báo của Hà'], url: 'canh-bao', role: 'KT', active: 'Q02', crumbs: ['Cảnh báo'], body: q03page })
      + frame({
        cap: ['MT·b', 'Bấm chuông trên thanh trên — xem nhanh 4 cảnh báo chưa đọc'], url: 'viec-cua-toi', role: 'KT', active: 'Q02', crumbs: ['Việc của tôi'], id: 'Q03-chuong',
        body: `<div class="cbd" style="opacity:.55"><div class="pg-h"><div class="t"><h1>Việc của tôi</h1></div></div><section class="pn" style="height:520px"></section></div>
<div class="cpop pop"><div class="ph3"><b>Cảnh báo</b><a class="btn sm txt" href="#">Đánh dấu đã đọc</a></div>${alRows.split('</a>').slice(0, 4).join('</a>')}</a><div class="pf3"><a href="#Q03">Xem tất cả</a><a href="#Q06">${'Kênh nhận cảnh báo'}</a></div></div>`
      }), q03css)
  });

  // ===================== Q06 · Kênh nhận cảnh báo =====================
  const rowsQ6 = [
    ['Chi trả', [['Yêu cầu chuyển sang Cần xác minh lại', 1, 1, 0], ['Lệch đối chiếu chi trả', 1, 1, 1], ['File chuyển khoản / QR hết hiệu lực', 1, 0, 1], ['Còn yêu cầu chưa Đã chuyển cuối ngày chi', 1, 1, 1]]],
    ['Đối soát & đồng bộ', [['Chênh lệch Kỳ đối soát trên 2%', 1, 1, 1], ['Nhắc phân bổ 3 ngày trước chốt', 1, 1, 0], ['Đồng bộ đơn trễ', 1, 0, 0]]],
    ['Khiếu nại & thuế', [['Khiếu nại sắp quá hạn', 1, 1, 1], ['Sale đạt 80% hoặc vượt 1 tỷ đồng/năm', 1, 1, 0]]],
    ['Bảo mật — không tắt được', [['Đăng nhập mới, đổi mật khẩu, đổi 2FA', 1, 1, 1, 1], ['Vai trò có Quyền tài chính thay đổi', 1, 1, 1, 1]]],
  ];
  const mat = rowsQ6.map(([g, rs]) => `<tr class="gh"><td colspan="4">${g}</td></tr>` + rs.map(r => `<tr><td>${r[0]}</td><td class="c">${tg(1, 1)}</td><td class="c">${tg(r[2], r[4])}</td><td class="c">${tg(r[3], r[4])}</td></tr>`).join('')).join('');
  const q06css = `
#Q06 .chan { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px }
#Q06 .chan .pn-b { display: flex; flex-direction: column; gap: 10px }
#Q06 .chan .hd2 { display: flex; align-items: center; gap: 10px }
#Q06 .chan .hd2 .ic { width: 36px; height: 36px; border-radius: 8px; background: var(--base); display: flex; align-items: center; justify-content: center; color: var(--ink2) }
#Q06 .chan .hd2 b { flex: 1; font-weight: 600 }
#Q06 tr.gh td { background: var(--base); font-size: 13px; font-weight: 600; color: var(--ink2); height: 36px }
#Q06 .tb td.c, #Q06 .tb th.c { width: 120px }
#Q06 .tgl { display: inline-block; vertical-align: middle }
#Q06 .tgl.lock { opacity: .55 }
#Q06 ol.st3 li { display: list-item; border: 0; padding: 0; min-height: 0 }
#Q06 ol.st3 b { display: inline; font-weight: 600 }
#Q06 .qr9 { display: grid; grid-template-columns: 148px 1fr; gap: 20px; align-items: center }
#Q06 .qrb { width: 148px; height: 148px; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--hair); display: flex; align-items: center; justify-content: center; color: var(--ink) }
#Q06 .qrb svg { width: 96px; height: 96px; stroke-width: 1 }
#Q06 ol.st3 { list-style: decimal; padding-left: 20px; display: flex; flex-direction: column; gap: 6px }`;
  const chanCards = (tgState) => `<div class="chan">
    <section class="pn"><div class="pn-b"><div class="hd2"><span class="ic">${I('bell')}</span><b>Trong CMS</b><span class="cst ok">${I('check')}Luôn bật</span></div><span class="mute">Chuông + trang Cảnh báo. Mọi cảnh báo đều vào đây.</span></div></section>
    <section class="pn"><div class="pn-b"><div class="hd2"><span class="ic">${I('mail')}</span><b>Email</b><span class="cst ok">${I('check')}Đã xác minh</span></div><span class="masked">ha.n•••@mualavui.vn</span><div class="cfld"><label>Cách gửi</label><span class="seg2"><span class="on">Ngay khi có</span><span>Tóm tắt 08:00</span></span></div></div></section>
    ${tgState}
  </div>`;
  const tgOn = `<section class="pn"><div class="pn-b"><div class="hd2"><span class="ic">${I('send')}</span><b>Telegram</b><span class="cst ok">${I('check')}Đã liên kết</span></div><span>@ha_ketoan · liên kết 02/12</span><div class="cfld"><label>Giờ yên lặng</label><span class="cin">${I('moon')}<span class="tx">22:00 – 07:00 · trừ cảnh báo Khẩn</span>${I('chev-d')}</span></div><a class="btn sm danger" href="#" style="align-self:flex-start">Gỡ liên kết</a></div></section>`;
  const tgOff = `<section class="pn"><div class="pn-b"><div class="hd2"><span class="ic">${I('send')}</span><b>Telegram</b><span class="cst">Chưa liên kết</span></div><span class="mute">Nhận cảnh báo qua bot Mualavui CMS.</span><a class="btn sm" href="#Q06-tele" style="align-self:flex-start">${I('link')}Liên kết Telegram</a></div></section>`;
  const q06page = (tgState) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Kênh nhận cảnh báo</h1><p class="sub"><span>${I('user')}Hà Nguyễn · ha.ketoan</span><span>Chỉ áp cho tài khoản này</span></p></div></div>
  ${chanCards(tgState)}
  <section class="pn"><div class="pn-h"><h2>Loại cảnh báo theo kênh</h2><span class="sp"></span><span class="mute">Chỉ hiện loại tài khoản này có Quyền xem</span></div>
    <table class="tb"><thead><tr><th>Cảnh báo</th><th class="c">Trong CMS</th><th class="c">Email</th><th class="c">Telegram</th></tr></thead><tbody>${mat}</tbody></table></section>
</div>
<div class="abar"><span class="note">${I('info')}Cảnh báo Khẩn luôn gửi đủ các kênh đã liên kết, kể cả giờ yên lặng</span><a class="btn sec" href="#">Hủy</a><a class="btn" href="#">Lưu</a></div>`;
  out.push({
    id: 'Q06', html: screen('Q06', 'Kênh nhận cảnh báo của tôi', 'memlog 02/12 (CMS, email, Telegram)', 'Mỗi Tài khoản quản trị tự chọn loại cảnh báo theo kênh. Trong CMS luôn bật; cảnh báo bảo mật không tắt được.',
      frame({ cap: ['MT·a', 'Đã liên kết đủ 3 kênh'], url: 'tai-khoan/canh-bao', role: 'KT', active: 'Q02', crumbs: ['Tài khoản của tôi', 'Kênh nhận cảnh báo'], body: q06page(tgOn) })
      + frame({
        cap: ['MT·b', 'Liên kết Telegram — quét mã hoặc mở bot, mã hết hạn sau 10 phút'], url: 'tai-khoan/canh-bao', role: 'KT', active: 'Q02', crumbs: ['Tài khoản của tôi', 'Kênh nhận cảnh báo'], id: 'Q06-tele',
        body: q06page(tgOff) + `<div class="dscrim"></div><div class="dlg"><div class="dlg-h"><h2>${I('send')}Liên kết Telegram</h2><a class="icbtn" href="#Q06" aria-label="Đóng">${I('close')}</a></div>
  <div class="qr9"><span class="qrb">${I('qr')}</span><ol class="st3"><li>Quét mã bằng điện thoại, hoặc mở <b>@MualavuiCMSBot</b></li><li>Bấm Start, gửi mã <b class="mono">CMS-48K2-7QX</b></li><li>Trang này tự cập nhật khi liên kết xong</li></ol></div>
  <p class="mute" style="margin-top:16px">Mã hết hạn sau 10 phút. Bot không nhận lệnh thao tác tiền, chỉ gửi cảnh báo kèm link mở CMS.</p>
  <div class="btns2" style="display:flex;justify-content:flex-end;margin-top:16px"><a class="btn sec" href="#Q06">Đóng</a></div></div>`
      }), q06css)
  });

  // ===================== Z02 · Vai trò & Quyền =====================
  const roles = [['Owner', 'Mặc định · toàn quyền', '1'], ['Kế toán', 'Mặc định', '2'], ['Trưởng kế toán', 'Tùy chỉnh · có Quyền duyệt', '1', 1], ['Admin vận hành', 'Mặc định', '2'], ['Biên tập viên', 'Mặc định', '6'], ['Quản lý chính sách', 'Mặc định', '1'], ['CSKH', 'Mặc định', '3'], ['Kiểm soát rủi ro', 'Mặc định', '1'], ['Quản lý Nhà bán trực tiếp', 'Mặc định', '1'], ['Kế toán công nợ', 'Mặc định', '1'], ['Super Admin', 'Mặc định', '1'], ['Người xem báo cáo', 'Mặc định', '2']];
  const roleList = roles.map(r => `<a class="rl${r[3] ? ' on' : ''}" href="#"><span class="t"><b>${r[0]}</b><small>${r[1]}</small></span><span class="mute num">${r[2]}</span></a>`).join('');
  const P = (on, name, tag, note) => `<li><span class="cbx${on ? ' on' : ''}">${on ? I('tick') : ''}</span><span class="t">${name}${tag ? ` <span class="tag ${tag === 'Quyền duyệt' ? 'warn' : ''}">${tag}</span>` : ''}${note ? `<small>${note}</small>` : ''}</span></li>`;
  const z02css = `
#Z02 .rs { display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 16px; align-items: start }
#Z02 .rl { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-bottom: 1px solid var(--hair) }
#Z02 .rl:last-child { border-bottom: 0 }
#Z02 .rl .t { flex: 1; min-width: 0; line-height: 1.3 } #Z02 .rl .t b { font-weight: 600; display: block } #Z02 .rl .t small { font-size: 13px; color: var(--ink2) }
#Z02 .rl.on { background: var(--ptint); box-shadow: inset 3px 0 0 var(--primary) }
#Z02 .pg3 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 }
#Z02 .pg3 > div { padding: 14px 20px; border-bottom: 1px solid var(--hair) }
#Z02 .pg3 > div:nth-child(odd) { border-right: 1px solid var(--hair) }
#Z02 .pg3 h3 { font-size: 13px; font-weight: 600; color: var(--ink2); margin-bottom: 8px }
#Z02 .pg3 ul { display: flex; flex-direction: column; gap: 8px }
#Z02 .pg3 li { display: flex; gap: 10px; align-items: flex-start }
#Z02 .pg3 li .t small { display: block; font-size: 13px; color: var(--ink2) }
#Z02 .pg3 .tag { height: 20px; font-size: 12px; padding: 0 6px; vertical-align: 1px }`;
  out.push({
    id: 'Z02', html: screen('Z02', 'Vai trò & Quyền', 'FR-60, FR-61, memlog 02/12', 'Quyền duyệt (Lô chi trả, Chính sách, Điều chỉnh vượt ngưỡng…) là Quyền thường, gán được cho bất kỳ Vai trò nào — không bắt buộc Owner. Tách quyền vẫn kiểm theo từng yêu cầu.',
      frame({
        cap: ['MT·a', 'Phong tạo Vai trò tùy chỉnh "Trưởng kế toán" có Quyền duyệt Lô'], url: 'he-thong/vai-tro/truong-ke-toan', role: 'OW', active: 'Z02', crumbs: ['Hệ thống', 'Vai trò & Quyền', 'Trưởng kế toán'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Trưởng kế toán <span class="cst pri">Tùy chỉnh</span></h1><p class="sub"><span>${I('users')}1 tài khoản · Minh Anh (chờ hiệu lực)</span><span>${I('history')}Sửa lần cuối 10:05 · Phong Trần</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('copy')}Nhân bản</a><a class="btn" href="#">${I('plus')}Vai trò mới</a></div></div>
  <div class="rs">
    <section class="pn"><div class="pn-h"><h2>Vai trò</h2><span class="sp"></span><span class="mute">12</span></div>${roleList}</section>
    <div class="col">
      <div class="cn">${I('info')}<div class="t"><b>Vai trò có thể vừa Xác minh vừa Duyệt Lô.</b> Hệ thống chặn theo từng yêu cầu: tài khoản đã xác minh một yêu cầu không duyệt được Lô chứa yêu cầu đó.</div></div>
      <section class="pn"><div class="pn-h"><h2>Quyền</h2><span class="sp"></span><span class="tag warn">Quyền duyệt</span><span class="tag">Quyền tài chính</span></div>
        <div class="pg3">
          <div><h3>Chi trả</h3><ul>${P(1, 'Xem Yêu cầu chi trả, Lô chi trả')}${P(0, 'Xác minh Yêu cầu chi trả', 'Quyền tài chính')}${P(1, 'Duyệt Lô chi trả', 'Quyền duyệt', 'Không duyệt Lô có yêu cầu chính tài khoản đã xác minh')}${P(1, 'Xác nhận Chuyển thất bại, Bị hoàn trả', 'Quyền duyệt', 'Khác tài khoản đã ghi bước trước')}${P(1, 'Xem Tài khoản nhận tiền đầy đủ', 'Quyền tài chính', 'Mỗi lần xem ghi Nhật ký')}</ul></div>
          <div><h3>Điều chỉnh & nợ</h3><ul>${P(0, 'Đề xuất Điều chỉnh')}${P(1, 'Duyệt Điều chỉnh dưới ngưỡng', 'Quyền duyệt', '200.000đ/bút toán · 500.000đ/30 ngày')}${P(1, 'Duyệt Điều chỉnh vượt ngưỡng', 'Quyền duyệt')}${P(1, 'Duyệt Xóa nợ', 'Quyền duyệt')}</ul></div>
          <div><h3>Đối soát</h3><ul>${P(1, 'Xem Đơn ghi nhận & đối soát')}${P(1, 'Duyệt file đối soát', 'Quyền duyệt', 'Khác tài khoản đã tải lên')}${P(1, 'Xác nhận tiền kênh đã trả', 'Quyền duyệt')}</ul></div>
          <div><h3>Chính sách & cấu hình</h3><ul>${P(0, 'Duyệt Chính sách hoàn tiền, khuyến mại, giới thiệu', 'Quyền duyệt')}${P(1, 'Duyệt Chính sách thuế, phí', 'Quyền duyệt')}${P(1, 'Duyệt thay đổi cấu hình tài chính', 'Quyền duyệt', 'Không duyệt đề xuất của chính mình')}</ul></div>
          <div style="border-bottom:0"><h3>Báo cáo</h3><ul>${P(1, 'Xem dashboard & báo cáo')}${P(1, 'Xuất báo cáo tài chính và thuế', 'Quyền tài chính')}</ul></div>
          <div style="border-bottom:0"><h3>Hệ thống</h3><ul>${P(0, 'Quản lý Tài khoản quản trị & Vai trò')}${P(1, 'Xem Nhật ký kiểm toán phần tài chính')}</ul></div>
        </div>
      </section>
      <section class="pn"><div class="pn-h"><h2>Thay đổi đang chờ hiệu lực</h2></div>
        <table class="tb"><tbody><tr><td><span class="nm">Gán "Trưởng kế toán" cho Minh Anh</span><span class="s2">Đề xuất bởi Phong Trần 10:05 · Duyệt bởi Sơn Ngô 10:20</span></td><td class="w0"><span class="cst wait">${I('clock')}Hiệu lực 17/12 10:20</span></td><td class="w0"><a class="btn sm danger" href="#">Hủy</a></td></tr></tbody></table>
        <div class="pn-f">${I('bell', 's16')}<span>Vai trò có Quyền duyệt hoặc Quyền tài chính: cần một tài khoản khác duyệt, hiệu lực sau 24 giờ, báo mọi Owner</span></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Không tài khoản nào tự gán Vai trò cho chính mình</span><a class="btn sec" href="#">Hủy</a><a class="btn" href="#">Lưu và gửi duyệt</a></div>`
      }), z02css)
  });

  return out;
};
