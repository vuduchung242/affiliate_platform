// Màn CMS — mỗi màn trả về { id, html }. Dữ liệu mẫu theo PRD (UJ-5, UJ-6) và extract-cms.md.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ===================== Q02 · Việc của tôi (Kế toán) =====================
  out.push({
    id: 'Q02', html: screen('Q02', 'Việc của tôi', 'FR-60, NFR-15, extract §4', 'Trang đầu sau đăng nhập. Chỉ hiện hàng đợi và cảnh báo của chính tài khoản (Hà · Kế toán, sáng 16/12, ngày đầu xác minh Kỳ tháng 12).',
      frame({
        cap: ['MT·a', 'Kế toán · sáng 16/12/2026'], url: 'viec-cua-toi', role: 'KT', active: 'Q02', crumbs: ['Việc của tôi'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Việc của tôi</h1><p class="sub"><span>${I('cal')}Thứ Tư, 16/12/2026</span><span>${I('user')}Kế toán · ha.ketoan</span></p></div>
    <div class="acts"><a class="btn sec" href="#P02">${I('doc')}Mở hàng đợi chi trả</a><a class="btn" href="#P03">${I('hand')}Nhận 20 yêu cầu tiếp</a></div></div>

  <section class="pn"><div class="pn-h"><h2>${I('cal')}Kỳ chi trả tháng 12</h2><span class="sp"></span><a class="more" href="#P01">Chi tiết kỳ</a></div>
    <div class="pn-b">
      <div class="tl">
        <div class="p done"><i></i><b>Chốt sổ</b><small>15/12 23:59 · 312 yêu cầu</small></div>
        <div class="p now"><i></i><b>Xác minh</b><small>Đến hết 17/12 · còn 295</small></div>
        <div class="p"><i></i><b>Duyệt Lô</b><small>Dự kiến 18/12</small></div>
        <div class="p"><i></i><b>Chuyển khoản</b><small>20/12</small></div>
        <div class="p"><i></i><b>Đối chiếu sao kê</b><small>Đến 27/12</small></div>
      </div>
    </div>
    <div class="pn-f num"><span>Tổng thực chuyển <b style="color:var(--ink)">186.420.000đ</b></span><span>·</span><span>Sổ hoàn tiền 289 yêu cầu</span><span>·</span><span>Sổ hoa hồng sale 23 yêu cầu</span><span>·</span><span>Đã xác minh 11</span></div>
  </section>

  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>${I('inbox')}Hàng đợi của bạn</h2><span class="sp"></span><span class="mute">Sắp theo hạn</span></div>
      <a class="qrow" href="#P02"><span class="ic">${I('doc')}</span><span class="t"><b>Yêu cầu chi trả chờ xác minh</b><small>Kỳ tháng 12 · 3 yêu cầu bạn đang nhận</small></span><span class="due w">Hạn 17/12</span><span class="cnt">295</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#P02"><span class="ic">${I('retry')}</span><span class="t"><b>Cần xác minh lại</b><small>Đơn bị thu hồi sau chốt · 2 · Thành viên bị gắn cờ · 1</small></span><span class="due w">Hôm nay</span><span class="cnt">3</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#P08"><span class="ic">${I('scale')}</span><span class="t"><b>Lệch đối chiếu chi trả</b><small>Kỳ tháng 11 · Đã chuyển nhưng chưa thấy trên sao kê</small></span><span class="due w">Quá 7 ngày</span><span class="cnt">2</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#U01"><span class="ic">${I('msg')}</span><span class="t"><b>Khiếu nại "chi trả chưa nhận"</b><small>Hạn xử lý 3 ngày làm việc</small></span><span class="due w">Còn 1 ngày</span><span class="cnt">2</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#P09"><span class="ic">${I('edit')}</span><span class="t"><b>Điều chỉnh chờ bạn duyệt</b><small>Dưới ngưỡng tự duyệt 200.000đ · do CSKH, Rủi ro đề xuất</small></span><span class="due">—</span><span class="cnt">4</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#O04"><span class="ic">${I('upload')}</span><span class="t"><b>File đối soát chờ duyệt</b><small>Lazada tháng 11 · do Minh Anh tải lên</small></span><span class="due">—</span><span class="cnt">1</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#O05"><span class="ic">${I('alert')}</span><span class="t"><b>Đơn bất thường</b><small>Chưa quy được 14 · trùng hai Chương trình 3 · Ngành hàng bị chặn 1 · xung đột 1</small></span><span class="due">—</span><span class="cnt">19</span>${I('chev', 'chev')}</a>
      <a class="qrow" href="#O03"><span class="ic">${I('ledger')}</span><span class="t"><b>Kỳ đối soát chưa phân bổ xong</b><small>Shopee tháng 11 · đã nhận tiền, còn 41 đơn chưa đánh dấu đã trả</small></span><span class="due w">Chốt 15/01</span><span class="cnt">1</span>${I('chev', 'chev')}</a>
    </section>

    <div class="col">
      <section class="pn"><div class="pn-h"><h2>${I('bell')}Cảnh báo</h2><span class="sp"></span><a class="more" href="#Q03">Tất cả</a></div>
        <div class="arow d">${I('alert')}<div class="t">Kỳ đối soát Lazada tháng 10 chênh 2,6%<small>Ngưỡng 2% · đã báo người duyệt tài chính</small></div><span class="tm2">08:02</span></div>
        <div class="arow">${I('clock')}<div class="t">2 yêu cầu Đã chuyển kỳ tháng 11 chưa khớp sao kê<small>Quá 7 ngày · đã báo người duyệt tài chính</small></div><span class="tm2">07:30</span></div>
        <div class="arow i">${I('info')}<div class="t">Sale Lê Hoàng Phúc đạt 80% ngưỡng 1 tỷ đồng/năm<small>Theo Số định danh · không chặn chi</small></div><span class="tm2">Hôm qua</span></div>
        <div class="arow i">${I('retry')}<div class="t">Đồng bộ đơn TikTok Shop trễ 2 chu kỳ<small>Lần thành công cuối 05:10</small></div><span class="tm2">06:45</span></div>
      </section>
      <section class="pn"><div class="pn-h"><h2>${I('hand')}Bạn đang nhận</h2><span class="sp"></span><span class="mute">3</span></div>
        <table class="tb"><tbody>
          <tr><td><a class="lk mono" href="#P03">YC-2612-00418</a><span class="s2">Nguyễn Thị Lan</span></td><td class="r num">215.000đ</td><td class="w0"><span class="claim me">${I('clock')}09:14</span></td></tr>
          <tr><td><a class="lk mono" href="#P03">YC-2612-00419</a><span class="s2">Trần Minh Quang</span></td><td class="r num">1.240.000đ</td><td class="w0"><span class="claim me">${I('clock')}09:14</span></td></tr>
          <tr><td><a class="lk mono" href="#P03">YC-2612-00422</a><span class="s2">Công ty TNHH Lá Xanh Media</span></td><td class="r num">3.600.000đ</td><td class="w0"><span class="claim me">${I('clock')}09:14</span></td></tr>
        </tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Việc bạn nhận tự trả về hàng đợi sau 2 giờ không thao tác</span></div>
      </section>
    </div>
  </div>
</div>`
      }))
  });

  // ===================== P02 · Hàng đợi xác minh =====================
  const rows = [
    ['sel', 'YC-2612-00418', 'Nguyễn Thị Lan', 'Thành viên', 'Sổ hoàn tiền', '215.000đ', '0đ', '215.000đ', 'Techcombank •••• 6789', '', `<span class="claim me">${I('hand')}Bạn · 09:14</span>`],
    ['', 'YC-2612-00419', 'Trần Minh Quang', 'Thành viên', 'Sổ hoàn tiền', '1.240.000đ', '0đ', '1.240.000đ', 'MB •••• 2201', `<span class="flg w">${I('user')}Tài khoản mới</span>`, `<span class="claim me">${I('hand')}Bạn · 09:14</span>`],
    ['busy', 'YC-2612-00420', 'Phạm Thu Hằng', 'Thành viên', 'Sổ hoàn tiền', '86.000đ', '0đ', '86.000đ', 'VPBank •••• 5530', '', `<span class="claim">${I('lock')}Minh Anh · 09:02</span>`],
    ['', 'YC-2612-00421', 'Lê Hoàng Phúc', 'Sale cá nhân', 'Sổ hoa hồng sale', '12.400.000đ', '0đ', '12.400.000đ', 'ACB •••• 4418', `<span class="flg">${I('info')}Đạt 80% ngưỡng năm</span>`, ''],
    ['', 'YC-2612-00422', 'Công ty TNHH Lá Xanh Media', 'Sale doanh nghiệp', 'Sổ hoa hồng sale', '3.600.000đ', '0đ', '3.600.000đ', 'Vietinbank •••• 0912', `<span class="flg w">${I('receipt')}Cần hóa đơn đầu vào</span>`, `<span class="claim me">${I('hand')}Bạn · 09:14</span>`],
    ['', 'YC-2612-00423', 'Đỗ Mai Anh', 'Thành viên', 'Sổ hoàn tiền', '52.000đ', '0đ', '52.000đ', 'TPBank •••• 7781', `<span class="flg d">${I('flag')}Điểm rủi ro 62 · trùng thiết bị</span>`, ''],
    ['', 'YC-2612-00424', 'Trần Thảo Vy', 'Sale cá nhân', 'Sổ hoa hồng sale', '260.000đ', '0đ', '260.000đ', 'Vietcombank •••• 6789', `<span class="flg w">${I('scale')}1 đơn đang tranh chấp</span>`, ''],
    ['', 'YC-2612-00425', 'Vũ Đức Toàn', 'Thành viên', 'Sổ hoàn tiền', '58.000đ', '0đ', '58.000đ', 'BIDV •••• 3306', '', ''],
    ['', 'YC-2612-00426', 'Hoàng Gia Linh', 'Thành viên', 'Sổ hoàn tiền', '64.500đ', '0đ', '64.500đ', 'Sacombank •••• 1290', `<span class="flg">${I('upload')}Nguồn file đối soát</span>`, ''],
    ['', 'YC-2612-00427', 'Bùi Ngọc Hân', 'Thành viên', 'Sổ hoàn tiền', '930.000đ', '0đ', '930.000đ', 'Techcombank •••• 8854', `<span class="flg w">${I('user')}Tài khoản mới</span>`, ''],
  ];
  const tr = rows.map(r => `<tr class="${r[0]}"><td class="w0"><span class="cbx${r[0] === 'sel' ? ' on' : ''}">${r[0] === 'sel' ? I('tick') : ''}</span></td>
<td><a class="lk mono" href="#P03">${r[1]}</a></td><td><span class="nm">${r[2]}</span><span class="s2">${r[3]} · ${r[4]}</span></td>
<td class="r">${r[5]}</td><td class="r"><b>${r[7]}</b>${r[6] !== '0đ' ? `<span class="s2">Trừ thuế ${r[6]}</span>` : ''}</td><td><span class="masked nw">${r[8]}</span></td><td><div class="flgs">${r[9] || '<span class="mute">—</span>'}</div></td><td class="w0">${r[10]}</td></tr>`).join('');
  out.push({
    id: 'P02', html: screen('P02', 'Hàng đợi xác minh Yêu cầu chi trả', 'FR-28, FR-29, NFR-15, UJ-6', 'Kế toán xác minh từng yêu cầu của kỳ. Dòng người khác đang nhận bị mờ, ghi tên, không mở được để xác minh.',
      frame({
        cap: ['MT·a', 'Tab Mới · sắp theo số tiền'], url: 'chi-tra/yeu-cau?ky=2026-12', role: 'KT', active: 'P02', crumbs: ['Chi trả', 'Yêu cầu chi trả'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Yêu cầu chi trả <span class="cst pri">${I('cal')}Kỳ tháng 12</span></h1>
    <p class="sub"><span>Chốt 15/12/2026 23:59</span><span>Chi ngày 20/12</span><span>Hạn xác minh 17/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a><a class="btn" href="#P03">${I('hand')}Nhận 20 yêu cầu tiếp</a></div></div>
  <nav class="utabs"><a class="on" href="#">Mới <span class="n">295</span></a><a href="#">Cần xác minh lại <span class="n">3</span></a><a href="#">Đã xác minh <span class="n">11</span></a><a href="#">Đã phê duyệt <span class="n">0</span></a><a href="#">Bị từ chối <span class="n">2</span></a><a href="#">Đã hủy <span class="n">1</span></a><a href="#">Tất cả <span class="n">312</span></a></nav>
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã yêu cầu, tên, SĐT</span>
    <span class="fsel"><small>Sổ</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Cờ & nhãn</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Loại người nhận</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Số tiền</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Người nhận việc</small>Chưa ai nhận + của tôi${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt num">295 yêu cầu · 160.840.000đ</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0"><span class="cbx mid"></span></th><th>Mã yêu cầu</th><th>Người nhận · Sổ</th><th class="r">Yêu cầu</th><th class="r">Thực chuyển</th><th>Tài khoản nhận tiền</th><th>Cờ & nhãn</th><th>Người nhận việc</th></tr></thead>
      <tbody>${tr}</tbody>
    </table>
    <div class="pn-f"><span class="cbx on">${I('tick')}</span><span>Đã chọn 1</span><a class="btn sm sec" href="#">${I('hand')}Nhận việc</a><a class="btn sm sec" href="#">${I('download')}Xuất</a><span class="sp" style="flex:1"></span><span class="num">1–10 / 295</span><a class="btn sm sec" href="#" aria-label="Trang trước">${I('back')}</a><a class="btn sm sec" href="#" aria-label="Trang sau">${I('chev')}</a></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('eye-off', 's16')}Số tài khoản che 4 số cuối. Xem đầy đủ chỉ trong màn xác minh, mỗi lần xem ghi Nhật ký kiểm toán.</p>
</div>`
      }))
  });

  // ===================== P03 · Xác minh một yêu cầu =====================
  const btRows = [
    ['Hoàn tiền đơn', '2410 1873 5521', 'Nồi chiên không dầu 5,5L', 'shopee', '02/12', 'API kênh', '16.000đ'],
    ['Hoàn tiền đơn', '6114 0228 9932', 'Bộ nồi inox 3 đáy 5 món', 'lazada', '28/11', 'File đối soát', '48.000đ'],
    ['Hoàn tiền đơn', '5778 3301 2045', 'Máy lọc không khí 40m²', 'tiktok', '05/12', 'API kênh', '100.000đ'],
    ['Hoàn tiền đơn', '2410 2290 1187', 'Tai nghe không dây chống ồn', 'shopee', '09/12', 'API kênh', '31.000đ'],
    ['Thưởng giới thiệu', 'Đơn nguồn của Mi***h', 'Chính sách giới thiệu v3', '', '11/12', '—', '20.000đ'],
  ];
  const bt = btRows.map(r => `<tr><td><span class="nm">${r[0]}</span><span class="s2 mono">${r[1]}</span></td><td><span class="nm" style="font-weight:400">${r[2]}</span></td><td>${r[3] ? chip(r[3]) : '<span class="mute">—</span>'}</td><td><span class="nw">${r[4]}</span><span class="s2">${r[5]}</span></td><td class="r"><b>${r[6]}</b></td></tr>`).join('');
  out.push({
    id: 'P03', html: screen('P03', 'Xác minh Yêu cầu chi trả', 'FR-29, FR-89, FR-3, NFR-5, UJ-6 bước 1', 'Hà mở yêu cầu của Lan (215.000đ). Dải trên cho biết ai làm bước nào; dòng dưới cùng nhắc hệ quả tách quyền trước khi bấm.',
      frame({
        cap: ['MT·a', 'Hà đang xác minh yêu cầu của Lan'], url: 'chi-tra/yeu-cau/YC-2612-00418', role: 'KT', active: 'P02', crumbs: ['Chi trả', 'Yêu cầu chi trả', 'YC-2612-00418'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1><span class="mono" style="font-size:22px">YC-2612-00418</span><span class="cst wait">${I('clock')}Mới</span></h1>
    <p class="sub"><span>${I('user')}Nguyễn Thị Lan · Thành viên</span><span>${I('ledger')}Sổ hoàn tiền</span><span>${I('cal')}Kỳ chi trả tháng 12</span><span class="claim me">${I('hand')}Bạn đang xử lý · nhận 09:14</span></p></div>
    <div class="acts"><a class="btn sec" href="#P02">Trả lại hàng đợi</a><a class="btn sec" href="#P11">${I('ledger')}Xem Sổ của Lan</a></div></div>

  <div class="flow">
    <div class="s done"><span class="ic">${I('tick')}</span><b>Mới</b><small>Hệ thống · 15/12 23:59</small></div>
    <div class="s now"><span class="ic">2</span><b>Xác minh · Bạn</b><small>Kế toán · đang làm</small></div>
    <div class="s"><span class="ic">3</span><b>Duyệt Lô</b><small>Người có Quyền duyệt Lô</small></div>
    <div class="s"><span class="ic">4</span><b>Đã chuyển</b><small>Kế toán · 20/12</small></div>
    <div class="s"><span class="ic">5</span><b>Hoàn tất</b><small>Khi khớp sao kê</small></div>
  </div>

  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Bút toán cấu thành</h2><span class="sp"></span><span class="mute">5 bút toán · khả dụng trước chốt</span></div>
        <table class="tb"><thead><tr><th>Bút toán</th><th>Sản phẩm / căn cứ</th><th>Nhà bán</th><th>Khả dụng · nguồn</th><th class="r">Số tiền</th></tr></thead>
          <tbody>${bt}<tr class="tot"><td colspan="4">Tổng</td><td class="r">215.000đ</td></tr></tbody></table>
      </section>
      <section class="pn"><div class="pn-h"><h2>Yêu cầu trước của Lan</h2></div>
        <table class="tb"><tbody>
          <tr><td>Kỳ tháng 11</td><td class="mono">YC-2611-00377</td><td>Techcombank •••• 6789</td><td class="r">180.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
          <tr><td>Kỳ tháng 10</td><td class="mono">YC-2610-00291</td><td>Techcombank •••• 6789</td><td class="r">96.000đ</td><td class="w0"><span class="cst ok">${I('check')}Hoàn tất</span></td></tr>
        </tbody></table>
      </section>
    </div>
    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Số tiền</h2></div><div class="pn-b">
        <dl class="kv num"><dt>Yêu cầu</dt><dd>215.000đ</dd><dt>Khấu trừ thuế</dt><dd>0đ <span class="mute">· Chính sách thuế v1 · Thành viên không khấu trừ</span></dd><dt>Phí chuyển khoản</dt><dd>0đ</dd><hr><dt>Thực chuyển</dt><dd class="big">215.000đ</dd></dl>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Tài khoản nhận tiền</h2><span class="sp"></span><span class="mute">Bản sao lúc chốt</span></div><div class="pn-b">
        <dl class="kv"><dt>Ngân hàng</dt><dd>Techcombank</dd><dt>Số tài khoản</dt><dd><span class="masked">•••• •••• 6789</span> <a class="btn sm txt" href="#Q05">${I('eye')}Xem đầy đủ</a></dd><dt>Chủ tài khoản</dt><dd class="mono">NGUYEN THI LAN</dd><dt>Khai ngày</dt><dd>03/03/2026 · không đổi sau chốt</dd><dt>Loại người nhận</dt><dd>Thành viên</dd></dl>
      </div><div class="pn-f">${I('history', 's16')}<span>Mỗi lần xem đầy đủ ghi Nhật ký kiểm toán</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Kiểm tra tự động</h2><span class="sp"></span><span class="cst ok">${I('check')}5/5 đạt</span></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Số dư khả dụng sau trừ không âm<small>215.000đ → 0đ</small></span></li>
          <li>${I('check')}<span>Không có cờ rủi ro</span></li>
          <li>${I('check')}<span>Không phải Thành viên liên quan tới tài khoản của bạn</span></li>
          <li>${I('check')}<span>Tài khoản nhận tiền không đổi sau chốt</span></li>
          <li>${I('check')}<span>Không phải tài khoản mới<small>Yêu cầu thứ 3 tới cùng tài khoản</small></span></li>
        </ul>
      </div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Sau khi xác minh, tài khoản của bạn không phê duyệt được Lô chứa yêu cầu này</span>
  <a class="btn danger" href="#">${I('x')}Từ chối…</a><a class="btn sec" href="#">Bỏ qua, mở yêu cầu kế</a><a class="btn" href="#P02">${I('check')}Xác minh</a></div>`
      }))
  });

  // ===================== N05 · Duyệt bài — xem trước Facebook =====================
  const IMG = "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=1000&h=1000&fit=crop&auto=format&q=70";
  out.push({
    id: 'N05', html: screen('N05', 'Duyệt bài — xem trước theo Kênh MXH', 'FR-52, FR-54, FR-55, FR-78, UJ-5 bước 6', 'Khoa (Admin vận hành) duyệt bài của Ngọc. Xem trước giống bài sẽ hiện trên Fan Page, gồm Nhãn bắt buộc và dòng ghi nguồn video.',
      frame({
        cap: ['MT·a', 'Khoa duyệt bài robot hút bụi, lên lịch 20:00'], url: 'noi-dung/bai-dang/BD-1216-031/duyet', role: 'AV', active: 'N04', crumbs: ['Nội dung', 'Bài đăng', 'BD-1216-031'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Robot hút bụi lau nhà VX-30 <span class="cst wait">${I('clock')}Chờ duyệt</span></h1>
    <p class="sub"><span class="mono">BD-1216-031</span><span>${I('user')}Ngọc · Biên tập viên · Gia dụng</span><span>${I('send')}Gửi 14:48</span><span class="claim me">${I('hand')}Bạn đang duyệt · nhận 15:02</span></p></div>
    <div class="acts"><a class="btn sec" href="#N02">${I('history')}Lịch sử phiên bản</a></div></div>

  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><h2>Xem trước</h2><span class="seg2"><span class="on">${I('globe')}Facebook · Fan Page</span></span><span class="sp"></span><span class="seg2"><span class="on">${I('phone')}Điện thoại</span><span>${I('device')}Máy tính</span></span></div>
      <div class="pn-b" style="background:var(--base);display:flex;justify-content:center;padding:24px;border-radius:0 0 12px 12px">
        <article class="fbp" aria-label="Xem trước bài Facebook">
          <div class="hd"><span class="pg"><img src="assets/mualavui-logo.png" alt=""></span><div><b>Mualavui · Gia dụng</b><small>Đã lên lịch · 20:00 ${I('globe', 's16')}</small></div></div>
          <div class="cap">
            <p class="lb">Quảng cáo · Bài viết có link tiếp thị liên kết<br>Nội dung có hỗ trợ của AI</p>
            <p>Nhà có mèo rụng lông thì nên cân nhắc em robot này. Mình dùng 3 tuần cho căn hộ 70m²: hút sạch lông trên sàn gỗ, tự về sạc, tiếng ồn vừa phải.</p>
            <p>Điểm trừ: hộc nước nhỏ, lau cả nhà phải châm 2 lần.</p>
            <p>Shopee hôm nay 2.490.000đ (−18%). Mua qua Mualavui được hoàn 17.500đ, Giá sau hoàn 2.472.500đ.</p>
            <p>Phù hợp nhà 50–90m², sàn gỗ hoặc gạch. Chưa hợp nhà trải nhiều thảm lông dài.</p>
            <p class="lb">Video: shop Gia Dụng Xanh Official trên Shopee</p>
          </div>
          <div class="med" style="background-image:url('${IMG}')"><span class="play"></span><span class="dur">0:42</span></div>
          <div class="lc"><small>mualavui.vn</small><b>Robot hút bụi lau nhà VX-30 · Hoàn 17.500đ</b></div>
          <div class="ft"><span>Thích</span><span>Bình luận</span><span>Chia sẻ</span></div>
        </article>
      </div>
    </section>

    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kiểm tra trước khi duyệt</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Nhãn bắt buộc 2/2<small>Không vai trò nào sửa hay xóa được</small></span></li>
          <li>${I('check')}<span>AI kiểm tra rủi ro: 1 cảnh báo đã sửa<small>Đã bỏ câu so sánh giá với thị trường vì chưa có tài liệu</small></span></li>
          <li>${I('check')}<span>Ngọc đã dùng Sản phẩm<small>Xác nhận chịu trách nhiệm nội dung 14:47</small></span></li>
          <li>${I('check')}<span>Video của Shop, có dòng ghi nguồn<small>Gia Dụng Xanh Official · lấy 16/12 10:20 · không cắt ghép</small></span></li>
          <li>${I('check')}<span>Fan Page đã khai báo với Chương trình Shopee</span></li>
          <li class="w">${I('alert')}<span>Đã đăng sản phẩm này trên Instagram 9 ngày trước<small>Kênh khác · không chặn</small></span></li>
        </ul>
      </div></section>
      <section class="pn"><div class="pn-h"><h2>Đăng</h2></div><div class="pn-b" style="display:flex;flex-direction:column;gap:14px">
        <div class="cfld"><label>Chế độ link</label><span class="seg2"><span>Thẳng sang Shopee</span><span class="on">Trang sản phẩm Mualavui</span></span><span class="h">Người chưa đăng nhập thấy "Đăng nhập để được hoàn 17.500đ"</span></div>
        <div class="cfld"><label>Giờ đăng</label><span class="cin">${I('cal')}<span class="tx">Hôm nay, 16/12 · 20:00</span>${I('chev-d')}</span><span class="h">Fan Page còn 3/5 bài hôm nay</span></div>
      </div></section>
      <section class="pn"><div class="pn-b"><dl class="kv"><dt>Phiên bản</dt><dd>4 · Ngọc sửa lần cuối 14:46</dd><dt>Người đã sửa</dt><dd>Ngọc</dd><dt>Bạn</dt><dd style="color:var(--of)">Chưa sửa bài này, được duyệt</dd></dl></div></section>
    </div>
  </div>
</div>
<div class="abar"><span class="note">${I('info')}Sửa nội dung lúc duyệt sẽ khiến bạn thành người soạn và không tự duyệt được</span>
  <a class="btn danger" href="#">${I('back')}Trả lại kèm góp ý…</a><a class="btn sec" href="#">Duyệt, chưa lên lịch</a><a class="btn" href="#N06">${I('check')}Duyệt và lên lịch 20:00</a></div>`
      }))
  });

  return out;
};
