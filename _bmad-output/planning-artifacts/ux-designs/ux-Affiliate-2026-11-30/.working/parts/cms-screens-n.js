// Màn CMS nhóm N · Nội dung & MXH (trừ N05 nằm ở cms-screens.js). UJ-5: Ngọc soạn → AI kiểm tra → Khoa duyệt, lên lịch → báo cáo.
// Dữ liệu mẫu: BD-1216-031 (Facebook) và BD-1216-032 (TikTok) cùng một bản nháp Robot hút bụi lau nhà VX-30.
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];

  // ---------- Trợ giúp chung ----------
  const PIC = {
    vx: s => `https://images.unsplash.com/photo-1558317374-067fb5f30001?w=${s}&h=${s}&fit=crop&auto=format&q=70`,
    fry: s => `https://images.pexels.com/photos/35285814/pexels-photo-35285814.jpeg?auto=compress&cs=tinysrgb&w=${s}&h=${s}&fit=crop`,
    air: s => `https://images.unsplash.com/photo-1765153155226-f617921051b3?w=${s}&h=${s}&fit=crop&auto=format&q=70&crop=right`,
  };
  const ph = (url, lab, sz = 48) => `<div class="ph${sz < 64 ? ' sm' : ''}" style="width:${sz}px;height:${sz}px;border-radius:8px">${I('img')}${url ? `<i class="im" role="img" aria-label="${lab}" style="background-image:url('${url}')"></i>` : ''}</div>`;
  const ST = {
    nhap: ['', 'edit', 'Nháp'], cho: ['wait', 'clock', 'Chờ duyệt'], tra: ['bad', 'back', 'Bị trả lại'],
    duyet: ['info', 'check', 'Đã duyệt'], lich: ['pri', 'cal', 'Đã lên lịch'], dang: ['info', 'spin', 'Đang đăng'],
    loi: ['bad', 'alert', 'Đăng lỗi'], xong: ['ok', 'check', 'Đã đăng'], go: ['', 'trash', 'Đã gỡ'],
  };
  const st = k => `<span class="cst ${ST[k][0]}">${I(ST[k][1])}${ST[k][2]}</span>`;
  const KN = { fb: ['globe', 'Facebook'], ig: ['camera', 'Instagram'], tt: ['play', 'TikTok'] };
  const kn = (k, extra = '') => `<span class="kn">${I(KN[k][0])}${KN[k][1]}${extra}</span>`;
  const LB1 = 'Quảng cáo · Bài viết có link tiếp thị liên kết', LB2 = 'Nội dung có hỗ trợ của AI';
  // CSS dùng chung cho các màn nhóm N (mỗi màn tự gắn tiền tố #MÃ)
  const baseCss = id => `
#${id} .kn{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
#${id} .kn svg{width:16px;height:16px;color:var(--ink2)}
#${id} .spc{display:flex;gap:12px;align-items:center;min-width:0}
#${id} .spc .ph{flex:none}
#${id} .wrap{white-space:normal}
#${id} .ttl{font-weight:600}
#${id} .tag-ai{display:inline-flex;align-items:center;gap:3px;font-size:12px;font-weight:600;color:var(--inf);background:var(--ib);border-radius:4px;padding:0 5px;height:20px;vertical-align:1px;white-space:nowrap}
#${id} .tag-ai svg{width:12px;height:12px;stroke-width:2}
#${id} .lblk{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:8px;background:var(--base);box-shadow:inset 0 0 0 1px var(--hair);font-size:13px;color:var(--ink2)}
#${id} .lblk>svg{width:16px;height:16px;margin-top:1px;flex:none}
#${id} .lblk b{display:block;color:var(--ink);font-weight:600}
#${id} .rw{display:flex;align-items:center;gap:10px}
#${id} .rw .sp{flex:1}
#${id} .lst>div{display:flex;gap:10px;align-items:flex-start;padding:12px 20px;border-bottom:1px solid var(--hair)}
#${id} .lst>div:last-child{border-bottom:0}
#${id} .lst .t{flex:1;min-width:0}
#${id} .lst .t small{display:block;font-size:13px;color:var(--ink2)}
#${id} .lst>div>svg{margin-top:2px;color:var(--ink2);flex:none}
#${id} .dlg .dl-row{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--hair)}
#${id} .dlg .dl-row:first-of-type{border-top:0}
#${id} .dlg .dl-row .t{flex:1;min-width:0}
#${id} .dlg .dl-row .t small{display:block;font-size:13px;color:var(--ink2)}
#${id} .dlg .btns2{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}
`;

  // =====================================================================
  // N01 · Sản phẩm xu hướng (trang đầu Biên tập viên)
  // =====================================================================
  const vid = `<span class="flg">${I('play')}Có video Shop</span>`;
  const novid = `<span class="flg">${I('x')}Shop chưa có video</span>`;
  const weak = `<span class="flg w">${I('info')}Tín hiệu hạn chế</span>`;
  const n01rows = [
    // [hạng, điểm, sel, ảnh, tên, sàn, shop, giá, giảm, sau hoàn, HH, tỉ lệ, hoàn, lý do, cờ, lịch sử, người soạn]
    [1, 94, 1, PIC.vx(96), 'Robot hút bụi lau nhà VX-30', 'shopee', 'Gia Dụng Xanh Official', '2.490.000đ', '−18%', '2.472.500đ', '25.000đ', '1%', '17.500đ',
      'Lượng bán +240% trong 7 ngày · Hoa hồng ước tính 25.000đ/đơn · có video của Shop', vid, 'Instagram · 07/12 · 4 đơn', ''],
    [2, 91, 0, PIC.air(96), 'Máy lọc không khí 40m²', 'tiktok', 'Lọc Sạch Home', '1.790.000đ', '−20%', '1.690.000đ', '143.000đ', '8%', '100.000đ',
      'Hoa hồng 8% · đang flash sale tới 24:00', vid, 'Chưa đăng', ['Bảo Trâm', 'cho Instagram']],
    [3, 88, 0, PIC.fry(96), 'Nồi chiên không dầu 5,5L', 'shopee', 'Bếp Việt Official', '1.290.000đ', '−15%', '1.272.000đ', '25.700đ', '2%', '18.000đ',
      'Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%', `<span class="flg">${I('retry')}Gợi ý lại</span>${vid}`, 'Facebook · 07/12 · 12 đơn', ''],
    [4, 85, 0, '', 'Ấm siêu tốc thủy tinh 1,8L', 'tiktok', 'Nhà Xinh Store', '329.000đ', '−25%', '306.000đ', '32.900đ', '10%', '23.000đ',
      'Lượng bán +130% trong 7 ngày · Hoa hồng 10%', vid, 'TikTok · 10/12 · 9 đơn', ''],
    [5, 81, 0, '', 'Quạt sưởi gốm 2000W', 'shopee', 'Điện Máy Ấm', '890.000đ', '−22%', '877.600đ', '17.800đ', '2%', '12.400đ',
      'Lượng bán +180% trong 7 ngày · đang flash sale', novid, 'Chưa đăng', ''],
    [6, 77, 0, '', 'Bộ nồi inox 3 đáy 5 món', 'lazada', 'Inox Việt', '1.150.000đ', '−32%', '1.102.000đ', '68.500đ', '6%', '48.000đ',
      'Đang là Deal · giảm 32%', `${weak}${vid}`, 'Chưa đăng', ['Bảo Trâm', 'cho Facebook']],
    [7, 74, 0, '', 'Nồi cơm điện tử 1,8L', 'shopee', 'Gia Dụng Xanh Official', '1.590.000đ', '−10%', '1.567.800đ', '31.800đ', '2%', '22.200đ',
      'Top 10% Hoa hồng 30 ngày của Gia dụng', vid, 'Facebook · 28/11 · 8 đơn', ''],
    [8, 70, 0, '', 'Máy xay sinh tố cầm tay', 'lazada', 'Bếp Nhỏ', '459.000đ', '−15%', '445.000đ', '20.000đ', '4%', '14.000đ',
      'Giá giảm 15% so với trung bình 30 ngày', `${weak}${novid}`, 'Chưa đăng', ''],
  ];
  const n01tr = n01rows.map(r => `<tr class="${r[2] ? 'sel' : ''}">
<td class="w0"><span class="nm rk">${r[0]}</span><span class="s2">${r[1]} điểm</span></td>
<td><div class="spc">${ph(r[3], r[4])}<div><span class="nm">${r[4]}</span><span class="s2">${chip(r[5])} ${r[6]}</span></div></div></td>
<td class="r"><b class="nw">${r[7]}</b> <span class="mute">${r[8]}</span><span class="s2">Giá sau hoàn ${r[9]}</span></td>
<td class="r"><b>${r[10]}</b><span class="s2">${r[11]} · hoàn ${r[12]}</span></td>
<td class="why"><span class="t">${r[13]}</span><div class="flgs">${r[14]}</div></td>
<td class="hst"><span class="s2" style="color:var(--ink)">${r[15]}</span>${r[16] ? `<span class="claim">${I('lock')}${r[16][0]} đang soạn</span><span class="s2">${r[16][1]}</span>` : ''}</td>
<td class="w0 r"><a class="btn sm${r[2] ? '' : ' sec'}" href="#N02">${I('plus')}Tạo bài</a></td></tr>`).join('');
  const n01body = (pop) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Sản phẩm xu hướng <span class="cst pri">${I('star')}Gia dụng</span></h1>
    <p class="sub"><span>${I('retry')}Cập nhật 09:00 · lần tới 15:00</span><span>${I('grid')}20 sản phẩm · mọi Nhà bán</span><span>${I('user')}Ngành phụ trách của bạn</span></p></div>
    <div class="acts"><a class="btn sec" href="#N02">${I('link')}Dán Link gốc</a><a class="btn sec" href="#N02">${I('search')}Tìm sản phẩm</a></div></div>
  <div class="fbar">
    <span class="fsrch">${I('search')}Tên sản phẩm, Shop</span>
    <span class="fsel"><small>Nhà bán</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Kênh MXH</small>Facebook · Gia dụng${I('chev-d')}</span>
    <span class="fsel"><small>Giá</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Tỉ lệ Hoa hồng</small>Từ 1%${I('chev-d')}</span>
    <span class="sp"></span>
    <span class="fsel">${I('sort')}<small>Sắp theo</small>Điểm xu hướng${I('chev-d')}</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0">#</th><th>Sản phẩm · Nhà bán</th><th class="r">Giá bán</th><th class="r">Hoa hồng<br>ước tính</th><th>Lý do gợi ý</th><th>Lịch sử đăng<br>Ai đang soạn</th><th class="w0"></th></tr></thead>
      <tbody>${n01tr}</tbody>
    </table>
    <div class="pn-f">${I('eye-off', 's16')}<span>Đã ẩn 7: 4 đang trong Thời gian nghỉ trên Facebook · 2 hết hàng · 1 không tạo được link</span><span class="sp" style="flex:1"></span><span class="num">1–8 / 20</span><a class="btn sm sec" href="#">Xem thêm 12</a></div>
  </section>
  <p class="mute" style="display:flex;gap:6px;align-items:center">${I('info', 's16')}Lazada chưa có số liệu lượng bán: điểm dựa vào Deal, giá và dữ liệu nội bộ.</p>
</div>${pop || ''}`;
  const n01pop = `<div class="cpop" style="top:226px;left:610px;width:340px" role="listbox" aria-label="Chọn Kênh MXH">
  <div class="op"><span class="rd"></span><span class="t"><b>Mọi kênh</b><small>Không ẩn theo Thời gian nghỉ</small></span></div>
  <div class="op on"><span class="rd on"></span><span class="t"><b>${I('globe', 's16')}Facebook · Mualavui Gia dụng</b><small>Fan Page · còn 3/5 bài hôm nay</small></span></div>
  <div class="op"><span class="rd"></span><span class="t"><b>${I('camera', 's16')}Instagram · @mualavui</b><small>Hết hạn mức hôm nay 5/5</small></span></div>
  <div class="op"><span class="rd"></span><span class="t"><b>${I('play', 's16')}TikTok · @mualavui.giadung</b><small>Gói tải về · còn 2/3 bài hôm nay</small></span></div>
  <p class="h">${I('clock', 's16')}Ẩn sản phẩm đã đăng kênh này trong 14 ngày, trừ khi có lý do gợi ý lại</p>
</div>`;
  out.push({
    id: 'N01', html: screen('N01', 'Sản phẩm xu hướng', 'FR-76, FR-77, FR-79, UJ-5 bước 1–2', 'Trang đầu của Ngọc (Biên tập viên, Gia dụng) sáng 16/12. Mỗi dòng nói vì sao được gợi ý, đã đăng ở đâu, ai đang soạn; bấm Tạo bài mở trình soạn với dữ liệu điền sẵn.',
      frame({
        cap: ['MT·a', 'Ngọc mở trang đầu · lọc theo Fan Page Gia dụng'], url: 'noi-dung/xu-huong?nganh=gia-dung&kenh=fb-giadung', role: 'BT', active: 'N01', crumbs: ['Nội dung', 'Sản phẩm xu hướng'],
        body: n01body('')
      })
      + frame({
        cap: ['MT·b', 'Mở bộ lọc Kênh MXH'], url: 'noi-dung/xu-huong?nganh=gia-dung', role: 'BT', active: 'N01', crumbs: ['Nội dung', 'Sản phẩm xu hướng'],
        body: n01body(n01pop)
      }),
      baseCss('N01') + `
#N01 .tb td.why{white-space:normal;min-width:200px;max-width:230px}
#N01 .tb th{white-space:normal;line-height:1.25;height:48px}
#N01 .fsrch{width:190px}
#N01 .tb td,#N01 .tb th{padding-left:8px;padding-right:8px}
#N01 .why .t{display:block;font-size:13px;line-height:1.4}
#N01 .why .flgs{margin-top:4px}
#N01 .tb td{padding-top:10px;padding-bottom:10px}
#N01 .tb .s2 .chip{height:20px;padding:0 6px;font-size:12px;vertical-align:1px}
#N01 .rk{font-size:16px}
#N01 .cpop .op{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:8px}
#N01 .cpop .op.on{background:var(--ptint)}
#N01 .cpop .op .t b{display:flex;align-items:center;gap:6px;font-weight:600}
#N01 .cpop .op .t small{display:block;font-size:13px;color:var(--ink2)}
#N01 .cpop .rd{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--ink2);flex:none;margin-top:2px}
#N01 .cpop .rd.on{box-shadow:inset 0 0 0 5px var(--primary)}
#N01 .cpop .h{display:flex;gap:6px;align-items:flex-start;font-size:13px;color:var(--ink2);padding:8px 10px 4px;border-top:1px solid var(--hair);margin-top:4px}
#N01 .cpop .h svg{flex:none;margin-top:2px}
`)
  });

  // =====================================================================
  // N02 · Trình soạn Bài đăng
  // =====================================================================
  const dat = t => `<span class="dat" title="Tự điền từ API chính thức">${t}</span>`;
  const ai = t => `<span class="hl-ai">${t}</span>`;
  const capFb = (fix) => `
      <p>Nhà có mèo rụng lông thì nên cân nhắc em robot này. Mình dùng 3 tuần cho căn hộ 70m²: ${ai('hút sạch lông trên sàn gỗ, tự về sạc, tiếng ồn vừa phải.')} <span class="tag-ai">${I('sparkle')}AI</span></p>
      <p>Điểm trừ: hộc nước nhỏ, lau cả nhà phải châm 2 lần.</p>
      <p>Shopee hôm nay ${dat('2.490.000đ')} (${dat('−18%')})${fix === 'mark' ? `, <mark class="rk">giá này thấp hơn mọi nơi trên thị trường</mark><sup class="rn">1</sup>` : fix === 'raw' ? ', giá này thấp hơn mọi nơi trên thị trường' : ''}. Mua qua Mualavui được hoàn ${dat('17.500đ')}, Giá sau hoàn ${dat('2.472.500đ')}.</p>
      <p>${ai('Phù hợp nhà 50–90m², sàn gỗ hoặc gạch. Chưa hợp nhà trải nhiều thảm lông dài.')} <span class="tag-ai">${I('sparkle')}AI</span></p>`;
  const labels = `<div class="lblk">${I('lock')}<div><b>${LB1}</b><b>${LB2}</b>Tự thêm đầu caption · không vai trò nào sửa hay xóa được</div></div>
      <div class="lblk">${I('play')}<div style="flex:1"><b>Video: shop Gia Dụng Xanh Official trên Shopee</b>Tự thêm vì dùng media của Shop</div><span class="tgl sm" role="switch" aria-checked="true" aria-label="Ghi nguồn"></span></div>`;
  const n02body = (dlg) => `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Soạn bài <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span class="mono">BD-1216-031 · BD-1216-032</span><span>${I('star')}Từ Sản phẩm xu hướng</span><span>${I('check')}Đã lưu 14:30</span></p></div>
    <div class="acts"><a class="btn sec" href="#N05">${I('eye')}Xem trước</a><a class="btn" href="#N03">${I('shield')}Kiểm tra và gửi duyệt</a></div></div>
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-b"><div class="spc" style="align-items:flex-start">${ph(PIC.vx(144), 'Robot hút bụi lau nhà VX-30', 72)}
        <div style="flex:1;min-width:0"><div class="rw"><b style="font-size:16px">Robot hút bụi lau nhà VX-30</b><span class="sp"></span><a class="btn sm txt" href="#N01">${I('swap')}Đổi sản phẩm</a></div>
          <div class="rw mute" style="margin-top:2px">${chip('shopee')}<span>Gia Dụng Xanh Official</span><span class="mono">shopee.vn/…/2290118734</span></div>
          <div class="nums4">
            <div><small>Giá bán</small><b>2.490.000đ</b><span class="mute">−18%</span></div>
            <div><small>Hoàn cho Thành viên</small><b>17.500đ</b></div>
            <div><small>Giá sau hoàn</small><b>2.472.500đ</b></div>
            <div><small>Hoa hồng ước tính</small><b>25.000đ/đơn</b></div>
          </div></div></div></div>
        <div class="pn-f">${I('info', 's16')}<span>Tự điền từ API chính thức Shopee lúc 14:05 · giá đổi sẽ báo lại trước khi đăng</span></div>
      </section>

      <section class="pn"><div class="pn-h"><span class="seg2"><span class="on">${I('globe')}Facebook</span><span>${I('play')}TikTok</span></span><span class="sp"></span>
          <a class="btn sm sec" href="#">${I('doc')}Mẫu review</a><a class="btn sm sec" href="#">${I('sparkle')}Gợi ý nháp</a><a class="btn sm" href="#N02-ai">${I('sparkle')}AI làm mượt</a></div>
        <div class="pn-b col" style="gap:12px">
          <div class="ed focus" role="textbox" aria-multiline="true" aria-label="Caption Facebook">${capFb('raw')}</div>
          <div class="rw mute" style="font-size:13px"><span>564 ký tự</span><span>·</span><span class="hl-ai">Nền xanh</span><span>= đoạn AI đề xuất bạn đã nhận (2)</span><span class="sp"></span><span>Giá, link, nhãn chỉ nằm ở caption</span></div>
          ${labels}
        </div>
      </section>

      <section class="pn"><div class="pn-h"><h2>${I('alert')}Cảnh báo khi soạn</h2><span class="sp"></span><span class="mute">Người duyệt cũng thấy</span></div>
        <div class="arow">${I('clock')}<div class="t">Đã đăng sản phẩm này trên Instagram 9 ngày trước (4 đơn)<small>Kênh khác · không chặn</small></div></div>
        <div class="arow">${I('copy')}<div class="t">Kịch bản TikTok trùng 54% mô tả của Shop<small>Ngưỡng 50% · nên viết lại theo trải nghiệm của bạn</small></div></div>
        <div class="arow d">${I('play')}<div class="t">Video 2 (.mkv, 16:9) chưa đúng định dạng TikTok<small>Chuyển mã sang MP4 9:16, thêm viền · không cắt ghép</small></div><a class="btn sm sec" href="#">Chuyển mã</a></div>
      </section>
    </div>

    <div class="col">
      <section class="pn"><div class="pn-h"><h2>Kênh MXH</h2><span class="sp"></span><span class="mute">Mỗi kênh 1 Bài đăng</span></div>
        <div class="lst">
          <div><span class="cbx on">${I('tick')}</span><span class="t"><b>Facebook · Mualavui Gia dụng</b><small>Đã khai báo với Shopee · còn 3/5 bài hôm nay</small></span></div>
          <div><span class="cbx on">${I('tick')}</span><span class="t"><b>TikTok · @mualavui.giadung</b><small>Gói tải về, đăng tay · còn 2/3 bài</small></span></div>
          <div><span class="cbx"></span><span class="t"><b>Instagram · @mualavui</b><small>Đã đăng sản phẩm này 07/12</small></span></div>
        </div></section>

      <section class="pn"><div class="pn-h"><h2>Thư viện media</h2><span class="sp"></span><a class="more" href="#">${I('upload', 's16')} Tải lên</a></div>
        <div class="pn-b col" style="gap:12px">
          <div class="rw"><span class="cbx on">${I('tick')}</span><b>Dùng media của Shop</b><span class="sp"></span><span class="mute" style="font-size:13px">hoặc chỉ media riêng</span></div>
          <div class="mg">
            <div class="it on"><i class="im" role="img" aria-label="Video Shop" style="background-image:url('${PIC.vx(220)}')"></i><span class="ck">${I('tick')}</span><span class="du">0:42</span></div>
            <div class="it on"><i class="im" role="img" aria-label="Ảnh gốc 1" style="background-image:url('${PIC.vx(221)}');background-position:30% 70%;background-size:180%"></i><span class="ck">${I('tick')}</span></div>
            <div class="it">${I('img')}</div>
            <div class="it wn">${I('play')}<span class="du">2:10</span><span class="wb">${I('alert')}</span></div>
            <div class="it">${I('img')}</div>
            <div class="it up">${I('plus')}<small>Media riêng</small></div>
          </div>
          <dl class="kv" style="font-size:13px"><dt>Video 0:42</dt><dd>Gia Dụng Xanh Official · Shopee · VX-30 · lấy 16/12 10:20 qua API chính thức</dd><dt>Được phép</dt><dd>Chuyển mã, đổi độ phân giải, thêm viền</dd><dt>Không được</dt><dd>Cắt ghép, phủ chữ, logo, xóa watermark</dd></dl>
        </div></section>

      <section class="pn"><div class="pn-h"><h2>${I('history')}Phiên bản</h2><span class="sp"></span><a class="more" href="#">Tất cả</a></div>
        <div class="lst">
          <div><span class="vn">3</span><span class="t"><b>Nhận 2 đoạn AI làm mượt</b><small>Ngọc · 14:18 · <span class="tag-ai">${I('sparkle')}AI 2 đoạn</span></small></span></div>
          <div><span class="vn">2</span><span class="t"><b>Viết review</b><small>Ngọc · 14:12</small></span></div>
          <div><span class="vn">1</span><span class="t"><b>Tạo từ Sản phẩm xu hướng</b><small>Hệ thống tự điền · 14:05</small></span></div>
        </div></section>

      <section class="pn"><div class="pn-b col" style="gap:12px">
        <div class="cfld"><label>Chế độ link</label><span class="seg2"><span>Thẳng sang Shopee</span><span class="on">Trang sản phẩm Mualavui</span></span></div>
        <div class="cfld"><label>Sub_id</label><span class="mono mute">fb · BD-1216-031 · SP-88214</span></div>
      </div></section>
    </div>
  </div>
</div>${dlg || ''}`;
  const n02dlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="AI làm mượt" style="top:96px">
  <div class="dlg-h"><h2>${I('sparkle')}AI làm mượt</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>
  <div class="rw" style="flex-wrap:wrap;gap:8px 16px;margin-bottom:12px">
    <span class="seg2"><span>Sửa câu</span><span>Đổi giọng</span><span>Rút gọn</span><span class="on">Viết theo kênh</span></span>
    <span class="seg2"><span class="on">${I('globe')}Facebook dài</span><span>${I('camera')}Instagram ngắn</span><span>${I('play')}TikTok</span></span>
  </div>
  <div class="cmp">
    <div><h3>Bản của bạn</h3>
      <p>nhà mình có mèo, rụng lông kinh khủng. xài con này 3 tuần rồi, căn 70m2, hút lông ok, tự về sạc, ko ồn lắm</p>
      <p>Điểm trừ: hộc nước nhỏ, lau cả nhà phải châm 2 lần.</p>
      <p>nhà nào sàn gỗ hay gạch tầm 50-90m2 thì hợp, nhà nhiều thảm lông dài thì thôi</p></div>
    <div><h3>Gợi ý cho Facebook</h3>
      <label class="pk"><span class="cbx on">${I('tick')}</span><p>Nhà có mèo rụng lông thì nên cân nhắc em robot này. Mình dùng 3 tuần cho căn hộ 70m²: ${ai('hút sạch lông trên sàn gỗ, tự về sạc, tiếng ồn vừa phải.')}</p></label>
      <label class="pk off"><span class="cbx"></span><p>Điểm trừ: hộc nước nhỏ, lau cả nhà phải châm 2 lần. <span class="mute">(giữ nguyên)</span></p></label>
      <label class="pk"><span class="cbx on">${I('tick')}</span><p>${ai('Phù hợp nhà 50–90m², sàn gỗ hoặc gạch. Chưa hợp nhà trải nhiều thảm lông dài.')}</p></label></div>
  </div>
  <div class="lblk" style="margin-top:12px">${I('shield')}<div>Đoạn nhận được đánh dấu trong lịch sử phiên bản, bài tự gắn nhãn "${LB2}". Không gửi dữ liệu cá nhân Thành viên cho AI.</div></div>
  <div class="btns2"><a class="btn sec" href="#N02">Bỏ</a><a class="btn sec" href="#">${I('retry')}Viết lại</a><a class="btn" href="#N02">${I('check')}Nhận 2 đoạn</a></div>
</div>`;
  const edCss = id => `
#${id} .ed{border-radius:8px;box-shadow:inset 0 0 0 1px var(--hair);padding:14px 16px;display:flex;flex-direction:column;gap:10px;line-height:1.6;background:var(--canvas)}
#${id} .ed.focus{box-shadow:inset 0 0 0 2px var(--focus)}
#${id} .dat{border-bottom:1.5px dotted var(--ink2)}
#${id} mark.rk{background:var(--db);color:var(--ink);border-radius:3px;box-shadow:0 0 0 2px var(--db);text-decoration:underline wavy var(--df);text-underline-offset:4px}
#${id} sup.rn{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:var(--df);color:#fff;font-size:11px;font-weight:600;margin-left:3px;vertical-align:4px}
`;
  out.push({
    id: 'N02', html: screen('N02', 'Trình soạn Bài đăng', 'FR-49, FR-50, FR-53, FR-78, FR-79, UJ-5 bước 3–4', 'Ngọc bấm Tạo bài từ N01: tên, giá, Giá sau hoàn, ảnh và video Shop được điền sẵn. Một bản nháp cho 2 kênh, mỗi kênh thành một Bài đăng riêng.',
      frame({
        cap: ['MT·a', 'Ngọc soạn caption Facebook · 14:30'], url: 'noi-dung/soan/BD-1216-031', role: 'BT', active: 'N02', crumbs: ['Nội dung', 'Soạn bài', 'BD-1216-031'],
        body: n02body('')
      })
      + frame({
        id: 'N02-ai', cap: ['MT·b', 'Bấm "AI làm mượt" · viết theo kênh Facebook · 14:16'], url: 'noi-dung/soan/BD-1216-031', role: 'BT', active: 'N02', crumbs: ['Nội dung', 'Soạn bài', 'BD-1216-031'],
        body: n02body(n02dlg)
      }),
      baseCss('N02') + edCss('N02') + `
#N02 .nums4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px}
#N02 .nums4>div{background:var(--base);border-radius:8px;padding:8px 10px;min-width:0}
#N02 .nums4 small{display:block;font-size:13px;color:var(--ink2);white-space:nowrap}
#N02 .nums4 b{font-variant-numeric:tabular-nums;font-weight:600}
#N02 .nums4 .mute{font-size:13px;margin-left:4px}
#N02 .lst .cbx{margin-top:2px;flex:none}
#N02 .lst .vn{width:22px;height:22px;border-radius:50%;background:var(--field);color:var(--ink2);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;flex:none}
#N02 .mg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#N02 .mg .it{position:relative;aspect-ratio:1/1;border-radius:8px;overflow:hidden;background:var(--field);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--ink2)}
#N02 .mg .it .im{position:absolute;inset:0;background-size:cover;background-position:center}
#N02 .mg .it.on{box-shadow:inset 0 0 0 3px var(--primary)}
#N02 .mg .it.on .im{inset:3px;border-radius:5px}
#N02 .mg .it.wn{box-shadow:inset 0 0 0 2px var(--df)}
#N02 .mg .it.up{background:var(--canvas);box-shadow:inset 0 0 0 1.5px var(--hair);border:1px dashed var(--ink2)}
#N02 .mg .it.up small{font-size:12px}
#N02 .mg .ck{position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center}
#N02 .mg .ck svg{width:13px;height:13px;stroke-width:2.5}
#N02 .mg .wb{position:absolute;top:6px;right:6px;color:var(--df)}
#N02 .mg .wb svg{width:18px;height:18px}
#N02 .mg .du{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.6);color:#fff;font-size:11px;padding:1px 5px;border-radius:4px}
#N02 .cmp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
#N02 .cmp>div{border-radius:10px;padding:12px 14px;box-shadow:inset 0 0 0 1px var(--hair);display:flex;flex-direction:column;gap:8px;line-height:1.55}
#N02 .cmp>div:first-child{background:var(--base);color:var(--ink2)}
#N02 .cmp h3{font-size:13px;font-weight:600;color:var(--ink2)}
#N02 .cmp .pk{display:flex;gap:8px;align-items:flex-start}
#N02 .cmp .pk .cbx{flex:none;margin-top:3px}
#N02 .cmp .pk.off p{color:var(--ink2)}
`)
  });

  // =====================================================================
  // N03 · AI kiểm tra rủi ro + gửi duyệt
  // =====================================================================
  const wcard = (n, cls, kenh, title, quote, note, body) => `<div class="wc ${cls}"><div class="wh"><span class="wn">${n}</span><b>${title}</b><span class="sp"></span>${kenh}</div>
  ${quote ? `<p class="q">“${quote}”</p>` : ''}${note ? `<small>${note}</small>` : ''}${body || ''}</div>`;
  const acts3 = `<div class="wa"><a class="btn sm" href="#">${I('edit')}Sửa</a><a class="btn sm sec" href="#">Ghi lý do giữ</a><a class="btn sm sec" href="#">${I('upload')}Đính tài liệu</a></div>`;
  const flowN = (now) => `<div class="flow">
    <div class="s ${now > 1 ? 'done' : 'now'}"><span class="ic">${now > 1 ? I('tick') : '1'}</span><b>Soạn · Ngọc</b><small>Biên tập viên · ${now > 1 ? '14:46' : 'đang sửa'}</small></div>
    <div class="s ${now > 2 ? 'done' : now === 2 ? 'now' : ''}"><span class="ic">${now > 2 ? I('tick') : '2'}</span><b>AI kiểm tra rủi ro</b><small>${now === 2 ? 'Còn 2 cảnh báo' : now > 2 ? '4/4 đã xử lý' : 'Chưa chạy'}</small></div>
    <div class="s"><span class="ic">3</span><b>Duyệt</b><small>Có Quyền duyệt, chưa sửa bài</small></div>
    <div class="s"><span class="ic">4</span><b>Lên lịch, đăng</b><small>Admin vận hành</small></div>
  </div>`;
  const n03body = (v) => {
    const done = v === 'b';
    const w1 = done
      ? wcard(1, 'ok', kn('fb'), 'So sánh giá với thị trường', '', `${I('check', 's16')} Đã sửa 14:44 · bỏ câu so sánh giá`)
      : wcard(1, 'd', kn('fb'), 'Câu so sánh giá với thị trường chưa có tài liệu', 'giá này thấp hơn mọi nơi trên thị trường', 'Giữ câu này phải đính tài liệu; không có tài liệu, bài không duyệt được', acts3);
    const w2 = done
      ? wcard(2, 'ok', kn('tt'), 'Tên Sàn khác trong bài TikTok', '', `${I('check', 's16')} Đã sửa 14:45 · đổi thành "link trong hồ sơ"`)
      : wcard(2, 'd', kn('tt'), 'Tên Sàn khác trong bài TikTok', 'săn trên Shopee đang giảm 18%', 'TikTok không cho nhắc tên Sàn khác trong bài', acts3);
    const w3 = wcard(3, 'ok', kn('tt'), 'Công dụng sức khỏe', '', `${I('check', 's16')} Đã sửa 14:38 · <s>đỡ hẳn viêm mũi dị ứng</s> → bớt lông mèo bám sàn`);
    const w4 = wcard(4, 'ok', kn('tt'), 'Số liệu kỹ thuật cần tài liệu', '', `${I('doc', 's16')} Đã đính: Thông số VX-30 của hãng · TS-VX30 · 01/11/2026 · tự chèn vào caption`);
    return `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Soạn bài <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span class="mono">BD-1216-031 · BD-1216-032</span><span>${I('sparkle')}AI kiểm tra rủi ro lúc ${done ? '14:46' : '14:40'}</span><span>${I('check')}Đã lưu ${done ? '14:46' : '14:41'}</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('retry')}Chạy lại kiểm tra</a></div></div>
  ${flowN(done ? 3 : 2)}
  <div class="g-2-1">
    <div class="col">
      <section class="pn"><div class="pn-h"><span class="seg2"><span class="on">${I('globe')}Facebook${done ? '' : ' · 1'}</span><span>${I('play')}TikTok${done ? '' : ' · 3'}</span></span><span class="sp"></span><a class="btn sm sec" href="#N02-ai">${I('sparkle')}AI làm mượt</a></div>
        <div class="pn-b col" style="gap:12px">
          <div class="ed" role="textbox" aria-multiline="true" aria-label="Caption Facebook">${capFb(done ? '' : 'mark')}</div>
          ${labels}
        </div></section>
      <section class="pn"><div class="pn-h"><h2>${I('check')}Đạt</h2></div><div class="pn-b">
        <ul class="chk2">
          <li>${I('check')}<span>Không có từ trong danh sách cấm của CMS</span></li>
          <li>${I('check')}<span>"Mình dùng 3 tuần" khớp cờ Biên tập viên đã dùng Sản phẩm</span></li>
          <li>${I('check')}<span>Gia dụng không có quy định riêng về giấy tờ, nhãn</span></li>
          <li>${I('check')}<span>Không có dữ liệu cá nhân Thành viên trong nội dung gửi AI</span></li>
        </ul></div></section>
    </div>
    <section class="pn"><div class="pn-h"><h2>${I('shield')}AI kiểm tra rủi ro</h2><span class="sp"></span>${done ? `<span class="cst ok">${I('check')}Đã xử lý 4/4</span>` : `<span class="cst bad">${I('alert')}2 chưa xử lý</span>`}</div>
      <div class="wcs">${w1}${w2}${w3}${w4}</div>
      <div class="pn-f">${I('info', 's16')}<span>AI không tự xóa câu. Người duyệt thấy lý do giữ.</span></div>
    </section>
  </div>
</div>`;
  };
  const n03abarA = `<div class="abar"><span class="note">${I('lock')}Còn 2 cảnh báo chưa sửa hoặc chưa ghi lý do giữ</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn lock" href="#" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;
  const n03abarB = `<div class="abar"><span class="note">${I('info')}Sau khi gửi, sửa nội dung sẽ đưa bài về Chờ duyệt</span><a class="btn sec" href="#">Lưu nháp</a><a class="btn" href="#">${I('send')}Gửi duyệt</a></div>`;
  const n03dlg = `<div class="dscrim"></div><div class="dlg" role="dialog" aria-label="Gửi duyệt" style="top:150px">
  <div class="dlg-h"><h2>${I('send')}Gửi duyệt 2 bài</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>
  <div class="dl-row">${I('globe')}<div class="t"><b>BD-1216-031 · Facebook · Mualavui Gia dụng</b><small>1 cảnh báo đã sửa</small></div></div>
  <div class="dl-row">${I('play')}<div class="t"><b>BD-1216-032 · TikTok · @mualavui.giadung</b><small>2 đã sửa · 1 đã đính tài liệu</small></div></div>
  <div class="dl-row"><div class="t"><b>Biên tập viên đã dùng Sản phẩm</b><small>Người duyệt và báo cáo thấy cờ này</small></div><span class="tgl" role="switch" aria-checked="true" aria-label="Biên tập viên đã dùng Sản phẩm"></span></div>
  <div class="cfm"><span class="cbx on">${I('tick')}</span><div><b>Tôi đã dùng hoặc đã tìm hiểu Sản phẩm và chịu trách nhiệm nội dung</b><small>Ghi Nhật ký kèm tài khoản ngoc.btv và giờ gửi</small></div></div>
  <p class="mute" style="font-size:13px;display:flex;gap:6px;margin-top:12px">${I('lock', 's16')}Người duyệt: Người có Quyền duyệt bài, chưa sửa bài này</p>
  <div class="btns2"><a class="btn sec" href="#">Hủy</a><a class="btn" href="#N04">${I('send')}Gửi duyệt</a></div>
</div>`;
  // MT·c: bản nháp AI chưa sửa
  const n03c = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Soạn bài <span class="cst">${I('edit')}Nháp</span></h1>
    <p class="sub"><span class="mono">BD-1216-040</span><span>${I('sparkle')}Bản nháp do AI gợi ý lúc 15:20</span></p></div></div>
  <div class="cn d">${I('alert')}<div class="t"><b>Chưa gửi được.</b> Bản nháp AI chưa được bạn sửa chữ nào.</div></div>
  <div class="g-2-1">
    <section class="pn"><div class="pn-h"><span class="seg2"><span class="on">${I('globe')}Facebook · caption</span></span><span class="sp"></span><span class="tag-ai">${I('sparkle')}AI 100%</span></div>
      <div class="pn-b col" style="gap:12px">
        <div class="ed" role="textbox" aria-multiline="true" aria-label="Caption Facebook">
          <p>${ai('Nồi chiên không dầu 5,5L đang giảm thêm 15% trên Shopee, còn 1.290.000đ.')}</p>
          <p>${ai('Lòng nồi 5,5L đủ cho nhà 3–4 người, nướng nguyên con gà nhỏ. Có hẹn giờ và giữ ấm.')}</p>
          <p>${ai('Mua qua Mualavui được hoàn 18.000đ, Giá sau hoàn 1.272.000đ.')}</p>
        </div>
        <div class="lblk">${I('lock')}<div><b>${LB1}</b><b>${LB2}</b>Tự thêm đầu caption · không vai trò nào sửa hay xóa được</div></div>
      </div></section>
    <section class="pn"><div class="pn-h"><h2>Trước khi gửi</h2></div><div class="pn-b">
      <ul class="chk2">
        <li class="d">${I('x')}<span>Sửa bản nháp AI<small>Thêm trải nghiệm, điểm trừ, phù hợp với ai</small></span></li>
        <li>${I('check')}<span>AI kiểm tra rủi ro: 0 cảnh báo</span></li>
        <li class="w">${I('alert')}<span>Cờ "đã dùng Sản phẩm" đang tắt<small>Không viết "mình đã dùng", "review"</small></span></li>
      </ul></div></section>
  </div>
</div>
<div class="abar"><span class="note">${I('lock')}Bản nháp AI chưa sửa không gửi duyệt được</span><a class="btn sec" href="#">${I('doc')}Mẫu review</a><a class="btn lock" href="#" aria-disabled="true">${I('send')}Gửi duyệt</a></div>`;
  out.push({
    id: 'N03', html: screen('N03', 'AI kiểm tra rủi ro, gửi duyệt', 'FR-50, FR-51, FR-52, FR-54, UJ-5 bước 5', 'Kiểm tra chạy trên cả 2 kênh. Mỗi cảnh báo phải được sửa, ghi lý do giữ hoặc đính tài liệu; AI không tự xóa câu. Gửi duyệt kèm xác nhận trách nhiệm.',
      frame({
        cap: ['MT·a', 'Còn 2 cảnh báo · nút Gửi duyệt khóa'], url: 'noi-dung/soan/BD-1216-031/kiem-tra', role: 'BT', active: 'N02', crumbs: ['Nội dung', 'Soạn bài', 'BD-1216-031'],
        body: n03body('a') + n03abarA
      })
      + frame({
        cap: ['MT·b', 'Đã xử lý 4/4 · hộp thoại gửi duyệt · 14:47'], url: 'noi-dung/soan/BD-1216-031/kiem-tra', role: 'BT', active: 'N02', crumbs: ['Nội dung', 'Soạn bài', 'BD-1216-031'],
        body: n03body('b') + n03abarB + n03dlg
      })
      + frame({
        cap: ['MT·c', 'Bản nháp AI chưa sửa · chặn gửi'], url: 'noi-dung/soan/BD-1216-040', role: 'BT', active: 'N02', crumbs: ['Nội dung', 'Soạn bài', 'BD-1216-040'],
        body: n03c
      }),
      baseCss('N03') + edCss('N03') + `
#N03 .wcs{display:flex;flex-direction:column}
#N03 .wc{padding:14px 20px;border-bottom:1px solid var(--hair);display:flex;flex-direction:column;gap:6px}
#N03 .wc:last-child{border-bottom:0}
#N03 .wc.d{background:var(--canvas);box-shadow:inset 3px 0 0 var(--df)}
#N03 .wh{display:flex;align-items:center;gap:8px}
#N03 .wh b{font-weight:600;line-height:1.35}
#N03 .wh .sp{flex:1}
#N03 .wh .kn{font-size:13px;color:var(--ink2)}
#N03 .wn{width:20px;height:20px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:#fff;background:var(--df)}
#N03 .wc.ok .wn{background:var(--of)}
#N03 .wc .q{font-size:13px;background:var(--db);border-radius:6px;padding:4px 8px}
#N03 .wc small{display:block;font-size:13px;color:var(--ink2)}
#N03 .wc small svg{vertical-align:-3px;margin-right:2px}
#N03 .wc.ok small svg{color:var(--of)}
#N03 .wa{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
#N03 .dlg .cfm{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:10px;background:var(--ptint);margin-top:4px}
#N03 .dlg .cfm .cbx{flex:none;margin-top:2px}
#N03 .dlg .cfm small{display:block;font-size:13px;color:var(--ink2)}
#N03 .dlg .dl-row>svg{color:var(--ink2);margin-top:2px}
`)
  });

  // =====================================================================
  // N04 · Bài đăng — danh sách 9 trạng thái + hàng đợi duyệt
  // =====================================================================
  const tabs = (on) => `<nav class="utabs">${[['cho', 'Chờ duyệt', 6], ['nhap', 'Nháp', 14], ['tra', 'Bị trả lại', 2], ['duyet', 'Đã duyệt', 2], ['lich', 'Đã lên lịch', 8], ['dang', 'Đang đăng', 1], ['loi', 'Đăng lỗi', 1], ['xong', 'Đã đăng', 236], ['go', 'Đã gỡ', 9], ['all', 'Tất cả', 279]]
    .map(t => `<a${t[0] === on ? ' class="on"' : ''} href="#">${t[1]} <span class="n">${t[2]}</span></a>`).join('')}</nav>`;
  const q = [
    ['sel', 'BD-1216-031', 'Robot hút bụi lau nhà VX-30', 'shopee', 'fb', 'Ngọc Phạm', '14:48', 'chờ 14 phút', [`<span class="flg">${I('user')}Đã dùng SP</span>`, `<span class="flg">${I('play')}Media Shop</span>`, `<span class="flg w">${I('clock')}Đăng IG 9 ngày trước</span>`], `<span class="claim me">${I('hand')}Bạn · 15:02</span>`],
    ['', 'BD-1216-032', 'Robot hút bụi lau nhà VX-30', 'shopee', 'tt', 'Ngọc Phạm', '14:48', 'chờ 14 phút', [`<span class="flg">${I('download')}Gói tải về</span>`, `<span class="flg">${I('doc')}1 tài liệu đính</span>`], `<a class="btn sm sec" href="#">${I('hand')}Nhận việc</a>`],
    ['busy', 'BD-1216-027', 'Nồi chiên không dầu 5,5L', 'shopee', 'fb', 'Ngọc Phạm', '11:20', 'chờ 3 giờ', [`<span class="flg">${I('retry')}Đăng lại</span>`], `<span class="claim">${I('lock')}Phong Trần · 14:55</span>`],
    ['', 'BD-1216-029', 'Máy lọc không khí 40m²', 'tiktok', 'ig', 'Bảo Trâm', '13:05', 'chờ 2 giờ', [`<span class="flg w">${I('edit')}1 lý do giữ cảnh báo</span>`], `<a class="btn sm sec" href="#">${I('hand')}Nhận việc</a>`],
    ['busy', 'BD-1216-024', 'Bộ nồi inox 3 đáy 5 món', 'lazada', 'fb', 'Bảo Trâm', '10:12', 'chờ 5 giờ', [`<span class="flg w">${I('alert')}Media Shop Lazada</span>`, `<span class="flg d">${I('edit')}Bạn đã sửa 10:40</span>`], `<span class="claim">${I('lock')}Bạn không duyệt được</span>`],
    ['', 'BD-1215-018', 'Ấm siêu tốc thủy tinh 1,8L', 'tiktok', 'tt', 'Ngọc Phạm', '15/12 17:40', 'chờ 21 giờ', [`<span class="flg d">${I('clock')}Quá 12 giờ</span>`], `<a class="btn sm sec" href="#">${I('hand')}Nhận việc</a>`],
  ];
  const qtr = q.map(r => `<tr class="${r[0]}"><td class="w0"><span class="cbx${r[0] === 'sel' ? ' on' : ''}">${r[0] === 'sel' ? I('tick') : ''}</span></td>
<td><a class="lk mono" href="#N05">${r[1]}</a><span class="s2">${r[2]}</span></td><td>${kn(r[4])}<span class="s2">${chip(r[3])}</span></td><td><span class="nw">${r[5]}</span><span class="s2">Gia dụng</span></td>
<td><span class="nw">${r[6]}</span><span class="s2">${r[7]}</span></td><td><div class="flgs">${r[8].join('')}</div></td><td class="w0">${r[9]}</td></tr>`).join('');
  const all = [
    ['BD-1216-031', 'Robot hút bụi lau nhà VX-30', 'fb', 'Ngọc', 'cho', '14:48', 'Bạn đang duyệt'],
    ['BD-1216-035', 'Bình giữ nhiệt inox 750ml', 'ig', 'Bảo Trâm', 'nhap', '15:10', 'Đang soạn'],
    ['BD-1215-022', 'Máy xay sinh tố cầm tay', 'fb', 'Ngọc', 'tra', '15/12 16:30', 'Góp ý: thiếu điểm trừ, ảnh chụp thật'],
    ['BD-1216-019', 'Nồi cơm điện tử 1,8L', 'ig', 'Ngọc', 'duyet', '09:40', 'Chờ đặt giờ'],
    ['BD-1216-020', 'Quạt sưởi gốm 2000W', 'fb', 'Bảo Trâm', 'lich', '21:00', 'Khoa duyệt 11:05'],
    ['BD-1216-016', 'Ấm siêu tốc thủy tinh 1,8L', 'tt', 'Ngọc', 'dang', '15:00', 'Gói tải về · chờ nhập URL bài'],
    ['BD-1215-030', 'Tủ giày gỗ 4 tầng', 'fb', 'Bảo Trâm', 'loi', '15/12 18:00', 'Token Fan Page hết hạn · đã thử 3/3'],
    ['BD-1216-012', 'Nồi cơm điện tử 1,8L', 'fb', 'Ngọc', 'xong', '09:00', '1.120 click · 14 đơn'],
    ['BD-1209-011', 'Máy xay sinh tố cầm tay', 'tt', 'Ngọc', 'go', '15/12 10:20', 'Sản phẩm hết hàng · gỡ tay đã xác nhận'],
  ];
  const alltr = all.map(r => `<tr><td><a class="lk mono" href="#N05">${r[0]}</a><span class="s2">${r[1]}</span></td><td>${kn(r[2])}</td><td class="nw">${r[3]}</td><td class="w0">${st(r[4])}</td><td class="nw">${r[5]}</td><td><span class="mute">${r[6]}</span></td></tr>`).join('');
  out.push({
    id: 'N04', html: screen('N04', 'Bài đăng', 'FR-54, FR-55, NFR-15, S-A5', 'Khoa (Admin vận hành) mở hàng đợi Chờ duyệt. Dòng người khác đang nhận bị mờ; bài Khoa đã sửa thì không nhận được vì người đã sửa bài không duyệt bài đó.',
      frame({
        cap: ['MT·a', 'Hàng đợi Chờ duyệt · Khoa vừa nhận BD-1216-031'], url: 'noi-dung/bai-dang?trang-thai=cho-duyet', role: 'AV', active: 'N04', crumbs: ['Nội dung', 'Bài đăng'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Bài đăng</h1><p class="sub"><span>${I('cal')}Thứ Tư, 16/12/2026 · 15:02</span><span>${I('clock')}Hạn duyệt 12 giờ sau khi gửi</span></p></div>
    <div class="acts"><a class="btn sec" href="#N06">${I('cal')}Lịch đăng</a><a class="btn" href="#N05">${I('hand')}Nhận bài tiếp</a></div></div>
  ${tabs('cho')}
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã bài, tên sản phẩm</span>
    <span class="fsel"><small>Kênh MXH</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Biên tập viên</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Ngành hàng</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Cờ</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Người nhận việc</small>Chưa ai nhận + của tôi${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt">6 bài · cũ trước</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th class="w0"><span class="cbx"></span></th><th>Bài đăng</th><th>Kênh MXH</th><th>Biên tập viên</th><th>Gửi lúc</th><th>Cờ</th><th>Người nhận việc</th></tr></thead>
      <tbody>${qtr}</tbody>
    </table>
    <div class="pn-f"><span class="cbx on">${I('tick')}</span><span>Đã chọn 1</span><a class="btn sm" href="#N05">${I('eye')}Mở để duyệt</a><a class="btn sm sec" href="#">Trả lại hàng đợi</a><span class="sp" style="flex:1"></span><span>${I('info', 's16')}</span><span>Bài nhận tự trả về hàng đợi sau 2 giờ không thao tác</span></div>
  </section>
  <div class="cn">${I('lock')}<div class="t"><b>Ai được duyệt:</b> tài khoản có Quyền duyệt bài và chưa sửa nội dung kể từ lần duyệt trước. Sửa lúc duyệt sẽ khiến bạn thành người soạn.</div></div>
</div>`
      })
      + frame({
        cap: ['MT·b', 'Tab Tất cả · đủ 9 trạng thái'], url: 'noi-dung/bai-dang', role: 'AV', active: 'N04', crumbs: ['Nội dung', 'Bài đăng'],
        body: `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Bài đăng</h1><p class="sub"><span>${I('cal')}Thứ Tư, 16/12/2026 · 15:02</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  ${tabs('all')}
  <div class="fbar">
    <span class="fsrch">${I('search')}Mã bài, tên sản phẩm</span>
    <span class="fsel"><small>Kênh MXH</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Biên tập viên</small>Tất cả${I('chev-d')}</span>
    <span class="fsel on"><small>Mẫu</small>1 bài mỗi trạng thái${I('chev-d')}</span>
    <span class="sp"></span><span class="cnt">279 bài</span>
  </div>
  <section class="pn">
    <table class="tb">
      <thead><tr><th>Bài đăng</th><th>Kênh MXH</th><th>Biên tập viên</th><th>Trạng thái</th><th>Mốc thời gian</th><th>Ghi chú</th></tr></thead>
      <tbody>${alltr}</tbody>
    </table>
  </section>
  <div class="cn">${I('info')}<div class="t">Bài Đã duyệt, Đã lên lịch hoặc Đăng lỗi bị sửa nội dung sẽ quay về <b>Chờ duyệt</b>. Không có đường đăng bài chưa duyệt.</div></div>
</div>`
      }),
      baseCss('N04') + `
#N04 .utabs{gap:20px}
#N04 .fsrch{width:200px}
#N04 .tb .s2 .chip{height:20px;padding:0 6px;font-size:12px}
#N04 .flgs{max-width:300px}
`)
  });

  // =====================================================================
  // N06 · Lịch đăng
  // =====================================================================
  const days = [['T2', '14/12'], ['T3', '15/12'], ['T4', '16/12'], ['T5', '17/12'], ['T6', '18/12'], ['T7', '19/12'], ['CN', '20/12']];
  // ô: [đã dùng, hạn mức, [[giờ, tên, trạng thái, nổi bật?]]]
  const E = (t, n, s, hi) => [t, n, s, hi];
  const chan = [
    ['globe', 'Fan Page · Gia dụng', 'Facebook', 5, [
      [4, [E('09:00', 'Nồi cơm 1,8L', 'xong'), E('12:00', 'Bình giữ nhiệt', 'xong'), E('20:00', 'Máy lọc KK', 'xong')], '+1'],
      [3, [E('09:00', 'Ấm siêu tốc', 'xong'), E('12:00', 'Quạt sưởi', 'xong'), E('20:00', 'Bộ dao 6 món', 'xong')]],
      [3, [E('09:00', 'Nồi cơm 1,8L', 'xong'), E('12:00', 'Kệ gia vị', 'xong'), E('20:00', 'Robot VX-30', 'lich', 1)]],
      [2, [E('12:00', 'Nồi chiên 5,5L', 'lich'), E('20:00', 'Máy hút ẩm', 'lich')]],
      [1, [E('20:00', 'Bộ nồi inox', 'lich')]],
      [0, []], [0, []]]],
    ['globe', 'Fan Page · Thời trang', 'Facebook', 5, [
      [3, [E('10:00', 'Áo khoác gió', 'xong'), E('19:00', 'Giày chạy', 'xong'), E('21:00', 'Túi đeo chéo', 'xong')]],
      [2, [E('10:00', 'Váy len', 'xong'), E('18:00', 'Tủ giày gỗ', 'loi')]],
      [2, [E('10:00', 'Áo len cổ lọ', 'xong'), E('21:00', 'Quạt sưởi', 'lich')]],
      [1, [E('19:00', 'Khăn len', 'lich')]],
      [0, []], [0, []], [0, []]]],
    ['camera', '@mualavui', 'Instagram', 5, [
      [5, [E('08:00', 'Son dưỡng', 'xong'), E('11:00', 'Nồi cơm 1,8L', 'xong'), E('19:00', 'Kem chống nắng', 'xong')], '+2'],
      [4, [E('11:00', 'Áo len', 'xong'), E('19:00', 'Bình giữ nhiệt', 'xong'), E('21:00', 'Đèn ngủ', 'xong')], '+1'],
      [5, [E('11:00', 'Máy lọc KK', 'xong'), E('17:00', 'Nồi cơm 1,8L', 'lich'), E('20:00', 'Serum', 'lich')], '+2'],
      [2, [E('11:00', 'Túi tote', 'lich'), E('19:00', 'Ấm siêu tốc', 'lich')]],
      [0, []], [0, []], [0, []]]],
    ['play', '@mualavui.giadung', 'TikTok', 3, [
      [2, [E('19:00', 'Bộ dao 6 món', 'xong'), E('21:00', 'Kệ gia vị', 'xong')]],
      [1, [E('19:00', 'Máy xay', 'go')]],
      [2, [E('15:00', 'Ấm siêu tốc', 'dang'), E('21:00', 'Robot VX-30', 'lich')]],
      [3, [E('12:00', 'Nồi chiên', 'lich'), E('19:00', 'Quạt sưởi', 'lich'), E('21:00', 'Máy hút ẩm', 'lich')]],
      [0, []], [0, []], [0, []]]],
  ];
  const evIc = { xong: 'check', lich: 'clock', loi: 'alert', dang: 'spin', go: 'trash' };
  const cal = `<div class="calg">
    <div class="ch"></div>${days.map((d, i) => `<div class="ch${i === 2 ? ' td' : ''}"><b>${d[0]}</b> ${d[1]}${i === 2 ? ' · hôm nay' : ''}</div>`).join('')}
    ${chan.map(c => `<div class="rh">${I(c[0])}<div><b>${c[1]}</b><small>${c[2]} · ${c[3]} bài/ngày</small></div></div>`
    + c[4].map((cell, i) => `<div class="cc${i === 2 ? ' td' : ''}${i < 2 ? ' past' : ''}">${cell[1].map(e => `<a class="ev ${e[2]}${e[3] ? ' hi' : ''}" href="#">${I(evIc[e[2]])}<span class="tme">${e[0]}</span><span class="nm">${e[1]}</span></a>`).join('')}${cell[2] ? `<span class="more2">${cell[2]} bài</span>` : ''}<span class="qt${cell[0] >= c[3] ? ' full' : ''}">${cell[0] >= c[3] ? `${I('lock')}Đủ ${cell[0]}/${c[3]}` : `${cell[0]}/${c[3]}`}</span></div>`).join('')).join('')}
  </div>`;
  const n06main = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Lịch đăng</h1><p class="sub"><span>${I('cal')}Tuần 14/12 – 20/12/2026</span><span>${I('clock')}Facebook lên lịch được từ 10 phút tới 30 ngày</span><span>${I('shield')}Chỉ hiện kênh đã khai báo với Chương trình</span></p></div>
    <div class="acts"><span class="seg2"><span>Ngày</span><span class="on">Tuần</span></span><a class="btn sec" href="#" aria-label="Tuần trước">${I('back')}</a><a class="btn sec" href="#" aria-label="Tuần sau">${I('chev')}</a></div></div>
  <section class="pn">${cal}
    <div class="pn-f lg">${I('check', 's16')}Đã đăng ${I('clock', 's16')}Đã lên lịch ${I('spin', 's16')}Đang đăng ${I('alert', 's16')}Đăng lỗi ${I('trash', 's16')}Đã gỡ<span class="sp" style="flex:1"></span><span>Kênh đủ hạn mức: không lên lịch thêm được trong ngày</span></div>
  </section>
  <div class="g3">
    <section class="pn"><div class="pn-h"><h2>Đã duyệt, chờ đăng</h2><span class="sp"></span><span class="mute">2</span></div>
      <div class="lst">
        <div>${I('camera')}<div class="t"><b>Nồi cơm điện tử 1,8L</b><small class="mono">BD-1216-019 · Instagram</small><small>Hôm nay đã đủ 5/5 · lên lịch từ 17/12</small><div class="ba"><a class="btn sm sec" href="#">${I('cal')}Lên lịch</a><a class="btn sm lock" href="#" aria-disabled="true">Đăng ngay</a></div></div></div>
        <div>${I('globe')}<div class="t"><b>Bình giữ nhiệt inox 750ml</b><small class="mono">BD-1216-033 · Fan Page Gia dụng</small><small>Fan Page còn 2/5 hôm nay</small><div class="ba"><a class="btn sm sec" href="#">${I('cal')}Lên lịch</a><a class="btn sm" href="#">${I('send')}Đăng ngay</a></div></div></div>
      </div></section>
    <section class="pn"><div class="pn-h"><h2>Đề xuất gỡ</h2><span class="sp"></span><span class="mute">2</span></div>
      <div class="lst">
        <div>${I('box')}<div class="t"><b>Máy lọc không khí 40m²</b><small class="mono">BD-1214-009 · Fan Page Gia dụng</small><small>Sản phẩm hết hàng từ 13:20</small><div class="ba"><a class="btn sm sec" href="#">Giữ</a><a class="btn sm danger" href="#">${I('trash')}Gỡ bài</a></div></div></div>
        <div>${I('pause')}<div class="t"><b>Tủ giày gỗ 4 tầng</b><small class="mono">BD-1212-020 · Fan Page Thời trang</small><small>Chương trình Lazada Tạm dừng</small><div class="ba"><a class="btn sm sec" href="#">Giữ</a><a class="btn sm danger" href="#">${I('trash')}Gỡ bài</a></div></div></div>
      </div></section>
    <section class="pn"><div class="pn-h"><h2>Nhiệm vụ gỡ tay</h2><span class="sp"></span><span class="mute">2</span></div>
      <div class="lst">
        <div>${I('play')}<div class="t"><b>Ấm siêu tốc thủy tinh 1,8L</b><small class="mono">BD-1210-014 · TikTok</small><small>Yêu cầu gỡ của Nhà bán · nhận 09:12 · hạn 17/12</small><div class="ba"><span class="cst wait">${I('clock')}Chờ xác nhận gỡ</span><a class="btn sm" href="#">${I('check')}Đã gỡ</a></div></div></div>
        <div>${I('camera')}<div class="t"><b>Story · Bình giữ nhiệt 750ml</b><small class="mono">BD-1216-006 · Instagram Story</small><small>Đổi giá +14% · vượt ngưỡng</small><div class="ba"><span class="cst wait">${I('clock')}Chờ xác nhận gỡ</span><a class="btn sm" href="#">${I('check')}Đã gỡ</a></div></div></div>
      </div></section>
  </div>
</div>`;
  const tikDlg = `<div class="dscrim"></div><div class="dlg wide" role="dialog" aria-label="Gói tải về TikTok" style="top:120px">
  <div class="dlg-h"><h2>${I('download')}Gói tải về TikTok · BD-1216-032</h2><a class="icbtn" href="#" aria-label="Đóng">${I('close')}</a></div>
  <p class="mute" style="margin-bottom:12px">Robot hút bụi lau nhà VX-30 · @mualavui.giadung · lịch 21:00 hôm nay</p>
  <div class="tk">
    <div class="col" style="gap:8px">
      <div class="fi">${I('play')}<div class="t"><b>video-VX30-9x16.mp4</b><small>0:42 · 9:16 thêm viền · 38MB · video Shop, không cắt ghép</small></div><a class="btn sm sec" href="#">${I('download')}Tải</a></div>
      <div class="fi">${I('doc')}<div class="t"><b>Caption và Nhãn bắt buộc</b><small>${LB1} · ${LB2} · ghi nguồn video</small></div><a class="btn sm sec" href="#">${I('copy')}Chép</a></div>
      <div class="fi">${I('link')}<div class="t"><b>Link trong hồ sơ TikTok</b><small class="mono">mualavui.vn/p/vx30?s=tt-BD-1216-032</small></div><a class="btn sm sec" href="#">${I('copy')}Chép</a></div>
      <div class="lblk">${I('info')}<div>Tải file ghi Nhật ký. Không đăng lại video lên kênh khác từ gói này.</div></div>
    </div>
    <div class="col" style="gap:10px">
      <b>Xác nhận trên TikTok</b>
      <div class="ck2 on"><span class="cbx on">${I('tick')}</span><div>Đã bật nhãn "nội dung quảng bá"</div></div>
      <div class="ck2 on"><span class="cbx on">${I('tick')}</span><div>Đã bật nhãn nội dung AI<small>Bài có đoạn AI được nhận</small></div></div>
      <div class="ck2"><span class="cbx"></span><div>Caption đã dán đủ 2 Nhãn bắt buộc</div></div>
      <div class="cfld"><label>URL bài trên TikTok</label><span class="cin" style="background:var(--base)">${I('link')}<span class="ph2">tiktok.com/@mualavui.giadung/video/…</span>${I('lock')}</span><span class="h">Tích đủ 3 mục để nhập URL</span></div>
    </div>
  </div>
  <div class="btns2"><a class="btn sec" href="#">Đóng</a><a class="btn lock" href="#" aria-disabled="true">${I('check')}Xác nhận đã đăng</a></div>
</div>`;
  out.push({
    id: 'N06', html: screen('N06', 'Lịch đăng', 'FR-53, FR-55, FR-62, FR-65', 'Khoa xem lịch tuần theo Kênh MXH. Mỗi ô ghi số bài đã dùng trên hạn mức (5 Fan Page, 5 Instagram, 3 TikTok); đủ hạn mức thì khóa. TikTok đăng tay qua gói tải về.',
      frame({
        cap: ['MT·a', 'Lịch tuần · Robot VX-30 lên lịch 20:00 Fan Page Gia dụng'], url: 'noi-dung/lich-dang?tuan=2026-W51', role: 'AV', active: 'N06', crumbs: ['Nội dung', 'Lịch đăng'],
        body: n06main
      })
      + frame({
        cap: ['MT·b', 'Gói tải về TikTok · còn 1 mục chưa tích nên chưa nhập được URL'], url: 'noi-dung/lich-dang/BD-1216-032/goi-tiktok', role: 'AV', active: 'N06', crumbs: ['Nội dung', 'Lịch đăng', 'BD-1216-032'],
        body: n06main + tikDlg
      }),
      baseCss('N06') + `
#N06 .calg{display:grid;grid-template-columns:148px repeat(7,minmax(0,1fr))}
#N06 .calg .ch{padding:10px 10px;font-size:13px;color:var(--ink2);border-bottom:1px solid var(--hair);border-left:1px solid var(--hair);white-space:nowrap;background:var(--base)}
#N06 .calg .ch:first-child{border-left:0;border-radius:12px 0 0 0}
#N06 .calg .ch:nth-child(8){border-radius:0 12px 0 0}
#N06 .calg .ch b{color:var(--ink);font-weight:600}
#N06 .calg .ch.td{background:var(--ptint);color:var(--primary)}
#N06 .calg .ch.td b{color:var(--primary)}
#N06 .calg .rh{display:flex;gap:8px;align-items:flex-start;padding:10px 12px 10px 16px;border-bottom:1px solid var(--hair)}
#N06 .calg .rh>svg{width:18px;height:18px;color:var(--ink2);margin-top:1px;flex:none}
#N06 .calg .rh b{display:block;font-weight:600;font-size:13px;line-height:1.35;overflow-wrap:anywhere}
#N06 .calg .rh>div{min-width:0}
#N06 .calg .rh small{display:block;font-size:12px;color:var(--ink2)}
#N06 .calg .cc{border-left:1px solid var(--hair);border-bottom:1px solid var(--hair);padding:6px 5px;display:flex;flex-direction:column;gap:3px;min-height:112px;min-width:0}
#N06 .calg .cc.td{background:var(--ptint)}
#N06 .calg .cc:nth-last-child(-n+7){border-bottom:0}
#N06 .calg .rh:nth-last-child(8){border-bottom:0}
#N06 .ev{display:flex;align-items:center;gap:3px;height:24px;padding:0 5px;border-radius:6px;background:var(--canvas);box-shadow:inset 0 0 0 1px var(--hair);font-size:12px;color:var(--ink);min-width:0}
#N06 .ev svg{width:12px;height:12px;flex:none;stroke-width:2}
#N06 .ev .tme{font-variant-numeric:tabular-nums;color:var(--ink2);flex:none}
#N06 .ev .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#N06 .ev.xong svg{color:var(--of)}
#N06 .ev.lich svg{color:var(--primary)}
#N06 .ev.dang svg{color:var(--inf)}
#N06 .ev.loi{background:var(--db);box-shadow:none}
#N06 .ev.loi svg{color:var(--df)}
#N06 .ev.go{color:var(--ink2);text-decoration:line-through}
#N06 .ev.hi{box-shadow:inset 0 0 0 2px var(--primary);font-weight:600}
#N06 .cc.past .ev.xong{background:var(--base);box-shadow:none}
#N06 .more2{font-size:12px;color:var(--link);font-weight:600;padding-left:6px}
#N06 .qt{margin-top:auto;align-self:flex-end;font-size:12px;color:var(--ink2);font-variant-numeric:tabular-nums;display:inline-flex;align-items:center;gap:3px}
#N06 .qt.full{color:var(--pf);font-weight:600}
#N06 .qt svg{width:12px;height:12px}
#N06 .pn-f.lg{font-size:13px;gap:6px;flex-wrap:wrap}
#N06 .pn-f.lg svg{margin-left:8px}
#N06 .pn-f.lg svg:first-child{margin-left:0}
#N06 .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
#N06 .lst .t b{font-weight:600}
#N06 .ba{display:flex;gap:6px;align-items:center;margin-top:8px;flex-wrap:wrap}
#N06 .tk{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:20px}
#N06 .fi{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair)}
#N06 .fi>svg{color:var(--ink2);flex:none}
#N06 .fi .t{flex:1;min-width:0}
#N06 .fi .t b{display:block;font-weight:600;font-size:13px}
#N06 .fi .t small{display:block;font-size:12px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis}
#N06 .ck2{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--hair)}
#N06 .ck2.on{background:var(--ptint);box-shadow:none}
#N06 .ck2 .cbx{flex:none;margin-top:1px}
#N06 .ck2 small{display:block;font-size:13px;color:var(--ink2)}
`)
  });

  // =====================================================================
  // N07 · Báo cáo Bài đăng
  // =====================================================================
  const lv = { a: 'Chuyển hướng (a)', b: 'Mở trang SP (b)', k: 'Mức Kênh MXH' };
  const lvb = k => k === 'k' ? `<span class="flg w">${I('info')}${lv[k]}</span>` : `<span class="flg">${I('check')}${lv[k]}</span>`;
  const rep = [
    ['BD-1216-031', 'Robot hút bụi lau nhà VX-30', 'fb', 'Ngọc', 'Lần đầu', '1.240', '31', '775.000đ', 'b', 1],
    ['BD-1207-014', 'Nồi chiên không dầu 5,5L', 'fb', 'Ngọc', 'Lần đầu', '980', '12', '308.400đ', 'b'],
    ['BD-1216-027', 'Nồi chiên không dầu 5,5L', 'fb', 'Ngọc', 'Đăng lại', '1.410', '22', '565.400đ', 'b'],
    ['BD-1211-008', 'Máy lọc không khí 40m²', 'tt', 'Bảo Trâm', 'Lần đầu', '—', '9', '1.287.000đ', 'k'],
    ['BD-1207-021', 'Robot hút bụi lau nhà VX-30', 'ig', 'Ngọc', 'Lần đầu', '—', '4', '100.000đ', 'k'],
    ['BD-1216-012', 'Nồi cơm điện tử 1,8L', 'fb', 'Ngọc', 'Lần đầu', '1.120', '14', '445.200đ', 'a'],
    ['BD-1210-016', 'Ấm siêu tốc thủy tinh 1,8L', 'tt', 'Ngọc', 'Lần đầu', '—', '9', '296.100đ', 'k'],
  ];
  const repTr = (rows, mine) => rows.filter(r => !mine || r[3] === 'Ngọc').map(r => `<tr class="${r[9] ? 'sel' : ''}"><td><a class="lk mono" href="#N05">${r[0]}</a><span class="s2">${r[1]}</span></td><td>${kn(r[2])}</td>${mine ? '' : `<td class="nw">${r[3]}</td>`}<td><span class="cst${r[4] === 'Đăng lại' ? ' info' : ''}">${r[4]}</span></td><td class="r">${r[5]}</td><td class="r">${r[6]}</td><td class="r"><b>${r[7]}</b></td><td>${lvb(r[8])}</td></tr>`).join('');
  const hours = [['20:00–21:00', '92.000đ', 14, 100], ['12:00–13:00', '71.000đ', 9, 77], ['21:00–22:00', '66.000đ', 11, 72], ['19:00–20:00', '58.000đ', 12, 63], ['09:00–10:00', '41.000đ', 8, 45]];
  const n07a = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Báo cáo Bài đăng</h1><p class="sub"><span>${I('cal')}30 ngày · 18/11 – 17/12/2026</span><span>${I('retry')}Cập nhật mỗi giờ · 09:00 18/12</span></p></div>
    <div class="acts"><a class="btn sec" href="#">${I('download')}Xuất CSV</a></div></div>
  <div class="fbar">
    <span class="fsel on"><small>Thời gian</small>30 ngày${I('chev-d')}</span>
    <span class="fsel"><small>Kênh MXH</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Biên tập viên</small>Tất cả${I('chev-d')}</span>
    <span class="fsel"><small>Ngành hàng</small>Gia dụng${I('chev-d')}</span>
    <span class="fsel"><small>Nhánh A/B</small>Tất cả${I('chev-d')}</span>
    <span class="sp"></span><span class="seg2"><span class="on">Bài đăng</span><span>Kênh MXH</span><span>Sản phẩm</span><span>Biên tập viên</span></span>
  </div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">${I('arrow', 's16')}Click</span><div class="v">18.420</div><div class="d">Facebook và trang SP · TikTok, IG không có</div></div>
    <div class="kpi"><span class="l">${I('receipt', 's16')}Đơn ghi nhận</span><div class="v">612</div><div class="d">Theo Sub_id của bài</div></div>
    <div class="kpi"><span class="l">${I('coin', 's16')}Hoa hồng</span><div class="v">14.860.000đ</div><div class="d">Gồm Hoa hồng tạm tính</div></div>
    <div class="kpi"><span class="l">${I('mega', 's16')}Hoa hồng TB mỗi bài</span><div class="v">63.000đ</div><div class="d">236 bài đã đăng</div></div>
  </div>
  <section class="pn"><div class="pn-h"><h2>Theo bài</h2><span class="sp"></span><span class="mute">Sắp theo Hoa hồng</span></div>
      <table class="tb"><thead><tr><th>Bài đăng</th><th>Kênh</th><th>Biên tập viên</th><th>Lần</th><th class="r">Click</th><th class="r">Đơn</th><th class="r">Hoa hồng</th><th>Mức đo</th></tr></thead>
        <tbody>${repTr(rep, false)}</tbody></table>
      <div class="pn-f">${I('info', 's16')}<span>TikTok giỏ hàng, công cụ affiliate Shopee trên Instagram: nhập file, chỉ đo ở mức Kênh MXH, không có click theo bài</span></div>
    </section>
  <div class="g3">
      <section class="pn"><div class="pn-h"><h2>${I('clock')}Khung giờ đăng</h2><span class="sp"></span><span class="mute">TB mỗi bài</span></div>
        <table class="tb"><tbody>${hours.map((h, i) => `<tr><td class="w0 mute">${i + 1}</td><td><span class="nw">${h[0]}</span><span class="bar"><i style="width:${h[3]}%"></i></span></td><td class="r"><b>${h[1]}</b><span class="s2">${h[2]} bài</span></td></tr>`).join('')}</tbody></table>
        <div class="pn-f">${I('info', 's16')}<span>Khung 1 giờ · chỉ tính khung từ 5 bài</span></div></section>
      <section class="pn"><div class="pn-h"><h2>Lần đầu và đăng lại</h2></div>
        <table class="tb"><tbody>
          <tr><td><span class="nm">Lần đầu</span><span class="s2">198 bài</span></td><td class="r"><b>58.000đ</b><span class="s2">TB mỗi bài</span></td></tr>
          <tr><td><span class="nm">Đăng lại</span><span class="s2">38 bài · có lý do gợi ý lại</span></td><td class="r"><b>89.000đ</b><span class="s2">TB mỗi bài</span></td></tr>
        </tbody></table></section>
      <section class="pn"><div class="pn-h"><h2>Theo Kênh MXH</h2></div>
        <table class="tb"><tbody>
          <tr><td>${kn('fb')}</td><td class="r"><b>9.120.000đ</b><span class="s2">142 bài</span></td><td class="w0">${lvb('b')}</td></tr>
          <tr><td>${kn('ig')}</td><td class="r"><b>2.310.000đ</b><span class="s2">61 bài</span></td><td class="w0">${lvb('k')}</td></tr>
          <tr><td>${kn('tt')}</td><td class="r"><b>3.430.000đ</b><span class="s2">33 bài</span></td><td class="w0">${lvb('k')}</td></tr>
        </tbody></table></section>
  </div>
</div>`;
  const n07b = `<div class="cbd">
  <div class="pg-h"><div class="t"><h1>Hiệu quả bài của tôi</h1><p class="sub"><span>${I('cal')}30 ngày · 18/11 – 17/12/2026</span><span>${I('user')}Chỉ bài của Ngọc Phạm</span><span>${I('retry')}Cập nhật 09:00 18/12</span></p></div></div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <div class="kpi"><span class="l">${I('mega', 's16')}Bài đã đăng</span><div class="v">64</div><div class="d">Facebook 38 · Instagram 14 · TikTok 12</div></div>
    <div class="kpi"><span class="l">${I('arrow', 's16')}Click</span><div class="v">6.910</div><div class="d">Chỉ bài có link đo được</div></div>
    <div class="kpi"><span class="l">${I('receipt', 's16')}Đơn ghi nhận</span><div class="v">214</div><div class="d">Theo Sub_id của bài</div></div>
    <div class="kpi hi"><span class="l">${I('coin', 's16')}Hoa hồng</span><div class="v">4.920.000đ</div><div class="d">TB 76.900đ mỗi bài</div></div>
  </div>
  <section class="pn"><div class="pn-h"><h2>Bài của tôi</h2><span class="sp"></span><span class="mute">Sắp theo Hoa hồng</span></div>
    <table class="tb"><thead><tr><th>Bài đăng</th><th>Kênh</th><th>Lần</th><th class="r">Click</th><th class="r">Đơn</th><th class="r">Hoa hồng</th><th>Mức đo</th></tr></thead>
      <tbody>${repTr(rep, true)}</tbody></table>
    <div class="pn-f">${I('eye-off', 's16')}<span>Bạn chỉ xem bài của mình · không thấy bài của Biên tập viên khác</span></div>
  </section>
</div>`;
  out.push({
    id: 'N07', html: screen('N07', 'Báo cáo Bài đăng', 'FR-56, FR-79, UJ-5 kết', 'Click, đơn, Hoa hồng theo bài, kênh, sản phẩm, Biên tập viên. Mỗi dòng ghi mức đo: click qua chuyển hướng (a), mở trang sản phẩm (b) hay chỉ số liệu Kênh MXH.',
      frame({
        cap: ['MT·a', 'Khoa xem toàn bộ · sáng 18/12'], url: 'noi-dung/bao-cao?ky=30-ngay', role: 'AV', active: 'N07', crumbs: ['Nội dung', 'Báo cáo bài'],
        body: n07a
      })
      + frame({
        cap: ['MT·b', 'Ngọc chỉ thấy bài của mình'], url: 'noi-dung/bao-cao/cua-toi', role: 'BT', active: 'N07', crumbs: ['Nội dung', 'Hiệu quả bài của tôi'],
        body: n07b
      }),
      baseCss('N07') + `
#N07 .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
#N07 .bar{display:block;height:6px;border-radius:3px;background:var(--field);margin-top:6px;width:150px}
#N07 .bar i{display:block;height:100%;border-radius:3px;background:var(--primary)}
#N07 .kpi .l svg{color:var(--ink2)}
#N07 .kpi .d{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`)
  });

  return out;
};
