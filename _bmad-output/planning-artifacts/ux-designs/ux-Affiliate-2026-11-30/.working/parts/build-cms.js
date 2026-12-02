// Dựng mockups/mualavui-cms.html: <head> + CSS chung + sprite chép từ file Thành viên, thêm cms.css + màn CMS.
// Chạy: node build-cms.js   (từ thư mục .working/parts)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const MEMBER = path.join(ROOT, 'mockups/mualavui-thanh-vien.html');
const OUT = path.join(ROOT, 'mockups/mualavui-cms.html');
const src = fs.readFileSync(MEMBER, 'utf8').split('\r\n').join('\n');

const headEnd = src.indexOf('  </style>\n</head>');
const spStart = src.indexOf('<svg xmlns="http://www.w3.org/2000/svg" style="display:none"');
const spEnd = src.lastIndexOf('</svg>', src.indexOf('<nav class="idx"'));
if (headEnd < 0 || spStart < 0 || spEnd < 0) throw new Error('mốc');
let head = src.slice(0, headEnd)
  .replace(/<title>[^<]*<\/title>/, '<title>Mualavui · CMS nội bộ — bản sống</title>')
  .replace('MUALAVUI · APP THÀNH VIÊN — BẢN SỐNG · CSS DÙNG CHUNG', 'MUALAVUI · CSS DÙNG CHUNG (chép từ app Thành viên — sửa ở file Thành viên rồi dựng lại)');
const cmsCss = fs.readFileSync(path.join(__dirname, 'cms.css'), 'utf8');
const sprite = src.slice(spStart, spEnd);
const extraIcons = `
    <!-- Icon thêm cho CMS -->
    <symbol id="i-cog" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></symbol>
    <symbol id="i-inbox" viewBox="0 0 24 24"><path d="M3 13l3-8h12l3 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h5l1 3h6l1-3h5"/></symbol>
    <symbol id="i-mega" viewBox="0 0 24 24"><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1zM17 8.5a5 5 0 0 1 0 7M7 15l1 5h3l-1-4"/></symbol>
    <symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></symbol>
    <symbol id="i-history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></symbol>
    <symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></symbol>
    <symbol id="i-hand" viewBox="0 0 24 24"><path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-6a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.8-2.4L4 14.5a1.6 1.6 0 0 1 2.4-2.1L8 14"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></symbol>
  `;

// ---------- Trợ giúp ----------
const I = (n, c = '') => `<svg class="i${c ? ' ' + c : ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const { side } = require('./cms-shell.js')(I);
function top(crumbs) {
  const c = crumbs.map((x, i) => i === crumbs.length - 1 ? `<b>${x}</b>` : `<a href="#">${x}</a>${I('chev', 's16')}`).join('');
  return `<header class="ct"><nav class="crumb" aria-label="Vị trí">${c}</nav><span class="sp"></span>
<span class="ct-s">${I('search')}<span>Tìm mã đơn, Thành viên, mã yêu cầu</span><kbd>/</kbd></span>
<span class="sync" title="Lần đồng bộ đơn gần nhất"><i></i>Đồng bộ 09:10</span>
<a class="ct-i" href="#Q03" aria-label="Cảnh báo">${I('bell')}<span class="dotn">4</span></a><a class="ct-i" href="#" aria-label="Trợ giúp">${I('help')}</a></header>`;
}
function frame({ cap, url, role, active, crumbs, body, id = '', dark = false, bare = false }) {
  return `<div class="frames"><p class="fcap dcap"><b>${cap[0]}</b>${cap[1]}</p></div>
<div class="frames"><div class="desk-wrap"${id ? ` id="${id}"` : ''}><div class="desk cms${dark ? ' th-dark' : ''}">
<div class="chrome"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">${I('lock')}cms.mualavui.vn/<b>${url}</b></span></div>
${bare ? `<div class="cx bare">${body}</div>` : `<div class="cx">${side(role, active)}<div class="cm">${top(crumbs)}${body}</div></div>`}</div></div></div>`;
}
function screen(id, title, ref, note, frames, css = '') {
  return `<!-- @screen ${id} -->
<section class="scr" id="${id}">
  <header class="scr-h"><span class="scr-id">${id}</span><h2>${title}</h2><span class="scr-ref">${ref}</span><p class="scr-note">${note}</p></header>
  ${css ? `<style>${css}</style>` : ''}
${frames}
</section>
<!-- /@screen ${id} -->`;
}
const chip = (m) => ({ shopee: '<span class="chip mk-shopee">Shopee</span>', lazada: '<span class="chip mk-lazada">Lazada</span>', tiktok: '<span class="chip mk-tiktok">TikTok Shop</span>' })[m];

const ORDER = (fs.readFileSync(path.join(ROOT, '.working/cms-manifest.md'), 'utf8').match(/^- (\w\d\d) /gm) || []).map(x => x.slice(2, 5));
const screens = fs.readdirSync(__dirname).filter(f => /^cms-screens.*\.js$/.test(f))
  .flatMap(f => { try { delete require.cache[require.resolve('./' + f)]; return require('./' + f)({ I, frame, screen, chip }); } catch (e) { console.error('BỎ QUA ' + f + ': ' + e.message); return []; } })
  .sort((x, y) => ORDER.indexOf(x.id) - ORDER.indexOf(y.id));
const dup = screens.map(x => x.id).filter((v, i, a) => a.indexOf(v) !== i);
if (dup.length) throw new Error('trùng mã màn: ' + dup);

// ---------- Mục lục ----------
const plan = fs.readFileSync(path.join(ROOT, '.working/cms-manifest.md'), 'utf8');
const drawn = new Set(screens.map(s => s.id));
let idx = '<nav class="idx" aria-label="Danh mục màn"><a class="brand" href="#top">Mualavui · CMS nội bộ<small>' + drawn.size + ' / ' + ORDER.length + ' màn đã vẽ · bản sống</small></a>';
for (const line of plan.split('\n')) {
  let m;
  if ((m = line.match(/^## (\S) · (.+)$/))) idx += `<h3>${m[1]} · ${m[2]}</h3>`;
  else if ((m = line.match(/^- (\w\d\d) (.+?)(?: \[D\])?(?: \(.*?\))?(?: — .*)?$/))) {
    const id = m[1], name = m[2].replace(/ \[D\]$/, '');
    idx += drawn.has(id) ? `<a href="#${id}"><b>${id}</b><span>${name}</span></a>` : `<a class="todo" href="#plan"><b>${id}</b><span>${name}</span></a>`;
  }
}
idx += '<h3>Khác</h3><a href="#log"><b>—</b><span>Nhật ký sửa</span></a></nav>';

const intro = `<header class="top" id="top">
  <h1>Mualavui · CMS nội bộ — bản sống</h1>
  <p class="date">Cập nhật 02/12/2026 · đợt 3: đủ 87/87 màn trong danh mục</p>
  <ol class="how"><li>Góp ý theo mã màn (vd: P03 …).</li><li>Sửa trực tiếp trên file này.</li><li>Xem Nhật ký sửa ở cuối.</li></ol>
  <div class="plan" id="plan">
    <h2>Đã chốt với người dùng (02/12)</h2>
    <ul>
      <li>Kiểu giao diện đợt 1 được duyệt: giữ khung, bảng, dải tách quyền, chữ 14.</li>
      <li>Owner có toàn quyền (khác bảng Quyền trong PRD §4.2).</li>
      <li>Phê duyệt là Quyền gán được cho bất kỳ Vai trò nào, mặc định có ở Owner. Người duyệt phải là tài khoản khác người đề xuất/xác minh (Z02).</li>
      <li>Tài khoản quản trị nhận cảnh báo qua 3 kênh: trong CMS, email, Telegram (Q03, Q06).</li>
    </ul>
    <h2 style="margin-top:12px">Giả định đang dùng (chưa chốt)</h2>
    <ul>
      <li>Khung máy tính 1440; chữ thân 14, nhãn 13 (người dùng nội bộ, bảng dày); không kính mờ; cùng bảng màu, font, icon với app Thành viên.</li>
      <li>Menu trái chỉ hiện chức năng tài khoản có Quyền (FR-60); số đỏ = việc đang chờ chính tài khoản đó.</li>
      <li>Đổi vai trò = đăng xuất rồi đăng nhập Tài khoản quản trị khác (tách quyền theo tài khoản, §4.2); không có nút chuyển nhanh.</li>
      <li>Mỗi màn có thao tác tiền hiện dải "ai làm bước nào"; nút bị khóa do tách quyền vẫn hiện, xám, ghi lý do.</li>
      <li>Hàng đợi chi trả, Khiếu nại, Bài đăng có "Nhận việc" (NFR-15): dòng người khác đang xử lý bị mờ và ghi tên.</li>
      <li>Dữ liệu mẫu theo PRD: Hà (Kế toán), Phong (Owner), Khoa (Admin vận hành), Ngọc (Biên tập viên), Lan (Thành viên), Kỳ chi trả tháng 12 (chốt 15/12, chi 20/12).</li>
    </ul>
    <p class="mute">Màn mờ trong mục lục = chưa vẽ (danh mục đủ ${ORDER.length} màn ở .working/cms-manifest.md).</p>
  </div>
</header>`;
const groups = { Q: 'Khung chung', N: 'Nội dung & MXH', V: 'Hiển thị trên app', K: 'Lĩnh vực – Nhà bán – Chương trình', O: 'Đơn & đối soát', P: 'Chi trả', Y: 'Chính sách', U: 'Khiếu nại', F: 'Rủi ro', M: 'Mạng trực tiếp', Z: 'Hệ thống', W: 'Báo cáo' };
let body = '', lastG = '';
for (const s of screens) {
  const g = s.id[0];
  if (g !== lastG) { body += `<h2 class="grp-h" id="g-${g}"><span>${g}</span>${groups[g] || ''}</h2>`; lastG = g; }
  body += s.html;
}
const log = `<h2 class="grp-h" id="log"><span>—</span>Nhật ký sửa</h2>
<!-- @log -->
<table class="log">
  <thead><tr><th>Ngày</th><th>Màn</th><th>Thay đổi</th></tr></thead>
  <tbody>
    <tr><td>02/12/2026</td><td>Toàn bộ</td><td>Tạo file sống CMS: khung 1440 (menu theo Quyền, thanh trên, bảng dày, dải tách quyền, nhận việc), danh mục 82 màn; vẽ Q02, P02, P03, N05</td></tr>
    <tr><td>02/12/2026</td><td>Toàn bộ</td><td>Theo quyết định người dùng: Owner toàn quyền (menu Owner gồm mọi khu vực, nhóm thu gọn); phê duyệt là Quyền gán được — đổi chữ "Owner" ở dải tách quyền thành "Người có Quyền duyệt"; thêm Q06 vào danh mục (83 màn)</td></tr>
    <tr><td>02/12/2026</td><td>Q01 Q03 Q06 Z02</td><td>Vẽ đăng nhập + 2FA (3 khung), Hộp cảnh báo + xem nhanh từ chuông, Kênh nhận cảnh báo (CMS, email, Telegram; bật tắt theo loại; liên kết Telegram), Vai trò & Quyền với Quyền duyệt gán cho Vai trò tùy chỉnh</td></tr>
    <tr><td>02/12/2026</td><td>N01–N04 N06 N07</td><td>Vẽ Sản phẩm xu hướng, Trình soạn Bài đăng + AI làm mượt, AI kiểm tra rủi ro + gửi duyệt, danh sách Bài đăng 9 trạng thái, Lịch đăng + gói TikTok, Báo cáo Bài đăng (UJ-5)</td></tr>
    <tr><td>02/12/2026</td><td>P01 P04–P08</td><td>Vẽ Kỳ chi trả, Lô chi trả, Duyệt Lô, Chuyển khoản (kiểm tên ngân hàng trả về), Chuyển thất bại, Đối chiếu sao kê (UJ-6); P02, Q02 sửa số yêu cầu Mới 298 → 295 cho khớp tổng 312</td></tr>
    <tr><td>02/12/2026</td><td>Y01–Y05 Y07</td><td>Vẽ danh sách + dòng thời gian Chính sách, soạn phiên bản 12.12, Mô phỏng, Phê duyệt + Dừng khẩn cấp, Thưởng khuyến mại, Chính sách phí (UJ-7)</td></tr>
    <tr><td>02/12/2026</td><td>U01–U03 O02 M06</td><td>Vẽ hàng đợi Khiếu nại, Khiếu nại Thành viên + ghi nhận thủ công, Khiếu nại đơn Mạng trực tiếp (UJ-11), Chi tiết đơn, Giao dịch bù trừ</td></tr>
    <tr><td>02/12/2026</td><td>N08 N09 V01–V05</td><td>Vẽ Kênh MXH (kết nối, hạn token, khai báo Chương trình), Phân công ngành + trọng số, Deal, Sản phẩm nổi bật (Phí hiển thị, Được tài trợ), Voucher, Banner & chủ đề theo dịp (kiểm AA), Trang tĩnh & FAQ (đồng ý lại)</td></tr>
    <tr><td>02/12/2026</td><td>V06–V10 Q04 Q05</td><td>Vẽ Đề xuất của BTV, Ngưỡng hiển thị, Nhóm tương đương, Danh mục cấm (16 nhóm khởi tạo), Yêu cầu gỡ, Tìm nhanh, Trạng thái chung (không có Quyền, người khác nhận việc, xung đột khi lưu, xem dữ liệu đầy đủ)</td></tr>
    <tr><td>02/12/2026</td><td>K01–K09</td><td>Vẽ Danh mục Lĩnh vực › Nhà bán › Chương trình, Hồ sơ Lĩnh vực Du lịch, Nhà bán Lazada, Chương trình (Quyền hoàn tiền, ánh xạ trạng thái), Quy tắc hoa hồng M1–M13, Checklist mở Trip.com, Tạm dừng + hệ quả, So sánh ứng viên, Bộ kết nối</td></tr>
    <tr><td>02/12/2026</td><td>O01 O03–O06 P09–P11</td><td>Vẽ Đơn ghi nhận, Kỳ đối soát, File đối soát, Đơn bất thường, Đồng bộ, Điều chỉnh (ngưỡng tự duyệt), Xóa nợ, Tra cứu Thành viên/Sale; Q02 Đơn bất thường 18 → 19</td></tr>
    <tr><td>02/12/2026</td><td>F01–F04 Y06 Y08</td><td>Vẽ Cảnh báo gian lận, Chi tiết cảnh báo + cờ chặn chi, Quy tắc phát hiện, Khóa Thành viên/Sale, Chính sách giới thiệu, Chính sách thuế</td></tr>
    <tr><td>02/12/2026</td><td>M01–M05 M07–M11</td><td>Vẽ Nhà bán trực tiếp (sàng lọc, duyệt mở), Hồ sơ Trà Mộc An, Chiến dịch, Kiểm tra tích hợp, Hồ sơ Sale, Tiền vào, Hóa đơn & công nợ, Xử lý nợ, Chuyển hình thức/hoàn tiền/chấm dứt, Xuất cho cơ quan quản lý</td></tr>
    <tr><td>02/12/2026</td><td>Z01 Z03–Z07 W01–W03</td><td>Vẽ Tài khoản quản trị, Tích hợp & nguồn dữ liệu, Công tắc tính năng, Cấu hình chung, Đề xuất cấu hình tài chính, Nhật ký kiểm toán, Dashboard vận hành, Báo cáo tài chính & thuế, Dashboard Người xem báo cáo</td></tr>
    <tr><td>02/12/2026</td><td>Menu</td><td>Bổ sung menu: Owner thêm M09 M10 M11 K08; Kế toán thêm Xóa nợ, Tra cứu Thành viên; Admin vận hành thêm Sản phẩm nổi bật, Trang tĩnh, Ngưỡng hiển thị, Checklist mở; Quản lý NBTT thêm Chấm dứt hợp đồng; Super Admin thêm Bộ kết nối</td></tr>
  </tbody>
</table>
<!-- /@log -->`;
const extraCss = `
    .idx a.todo { opacity: .45 }
    .plan { margin-top: 16px; padding: 16px 20px; background: #fff; border-radius: 12px; box-shadow: inset 0 0 0 1px #D6E5E2; max-width: 960px }
    .plan h2 { font-size: 16px; font-weight: 600; margin-bottom: 8px }
    .plan ul { list-style: disc; padding-left: 20px; display: flex; flex-direction: column; gap: 4px }
    .plan .mute { margin-top: 8px; font-size: 14px }
`;
const html = `${head}  </style>
  <style>
${cmsCss}${extraCss}
  </style>
</head>

<body>
  ${sprite}${extraIcons}</svg>
${idx}
<main class="main">
${intro}
${body}
${log}
</main>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('OK', OUT, (html.length / 1024).toFixed(0) + 'KB', 'screens', [...drawn].join(','));
