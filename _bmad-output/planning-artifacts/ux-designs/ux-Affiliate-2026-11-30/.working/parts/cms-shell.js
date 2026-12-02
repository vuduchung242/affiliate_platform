// Tài khoản mẫu + menu theo vai trò.
// Mục: [icon, nhãn, mã màn, số việc, đỏ?] · chuỗi = tiêu đề nhóm
// · ['grp', icon, nhãn, [mục con…]] = nhóm thu gọn (tự mở khi chứa màn đang ở) — dùng cho Owner toàn quyền.
module.exports = (I) => {
  const ACC = {
    OW: ['P', 'Phong Trần', 'Owner · phong.owner', 'b'],
    KT: ['H', 'Hà Nguyễn', 'Kế toán · ha.ketoan', ''],
    AV: ['K', 'Khoa Lê', 'Admin vận hành · khoa.vh', 'y'],
    BT: ['N', 'Ngọc Phạm', 'Biên tập viên · Gia dụng', ''],
    QC: ['Q', 'Quân Đỗ', 'Quản lý chính sách · quan.cs', 'b'],
    CS: ['L', 'Linh Vũ', 'CSKH · linh.cskh', 'y'],
    RR: ['M', 'Minh Anh', 'Kiểm soát rủi ro · minhanh.rr', ''],
    NB: ['T', 'Tú Hoàng', 'Quản lý Nhà bán trực tiếp · tu.nb', 'b'],
    CN: ['D', 'Duyên Lê', 'Kế toán công nợ · duyen.cn', 'y'],
    SA: ['S', 'Sơn Ngô', 'Super Admin · son.sa', ''],
    XB: ['X', 'Cố vấn', 'Người xem báo cáo · covan01', ''],
  };
  const ALL = [
    ['grp', 'mega', 'Nội dung & MXH', [['star', 'Sản phẩm xu hướng', 'N01'], ['mega', 'Bài đăng', 'N04'], ['cal', 'Lịch đăng', 'N06'], ['chart', 'Báo cáo bài', 'N07'], ['globe', 'Kênh MXH', 'N08'], ['users', 'Phân công ngành', 'N09']]],
    ['grp', 'tag', 'Hiển thị trên app', [['tag', 'Deal', 'V01'], ['star', 'Sản phẩm nổi bật', 'V02'], ['ticket', 'Voucher', 'V03'], ['img', 'Banner & chủ đề', 'V04'], ['doc', 'Trang tĩnh & FAQ', 'V05'], ['inbox', 'Đề xuất của BTV', 'V06'], ['sliders', 'Ngưỡng hiển thị', 'V07'], ['layers', 'Nhóm tương đương', 'V08'], ['x', 'Danh mục cấm', 'V09'], ['trash', 'Yêu cầu gỡ', 'V10']]],
    ['grp', 'store', 'Lĩnh vực & Nhà bán', [['grid', 'Danh mục', 'K01'], ['percent', 'Quy tắc hoa hồng', 'K05'], ['check', 'Checklist mở', 'K06'], ['scale', 'So sánh ứng viên', 'K08'], ['link', 'Bộ kết nối', 'K09']]],
    ['grp', 'receipt', 'Đơn & đối soát', [['receipt', 'Đơn ghi nhận', 'O01'], ['ledger', 'Kỳ đối soát', 'O03'], ['upload', 'File đối soát', 'O04'], ['alert', 'Đơn bất thường', 'O05'], ['retry', 'Đồng bộ đơn', 'O06']]],
    ['grp', 'bank', 'Chi trả', [['cal', 'Kỳ chi trả', 'P01'], ['doc', 'Yêu cầu chi trả', 'P02'], ['layers', 'Lô chi trả', 'P04'], ['bank', 'Chuyển khoản', 'P06'], ['scale', 'Đối chiếu sao kê', 'P08'], ['edit', 'Điều chỉnh', 'P09'], ['x', 'Xóa nợ', 'P10'], ['user', 'Tra cứu Thành viên', 'P11']]],
    ['grp', 'percent', 'Chính sách', [['percent', 'Tất cả chính sách', 'Y01'], ['chart', 'Mô phỏng', 'Y03']]],
    ['grp', 'msg', 'Khiếu nại', [['msg', 'Hàng đợi Khiếu nại', 'U01']]],
    ['grp', 'shield', 'Rủi ro', [['flag', 'Cảnh báo gian lận', 'F01'], ['sliders', 'Quy tắc', 'F03'], ['lock', 'Khóa Thành viên', 'F04']]],
    ['grp', 'case', 'Mạng trực tiếp', [['store', 'Nhà bán trực tiếp', 'M01'], ['mega', 'Chiến dịch', 'M03'], ['check', 'Kiểm tra tích hợp', 'M04'], ['users', 'Hồ sơ Sale', 'M05'], ['scale', 'Giao dịch bù trừ', 'M06'], ['coin', 'Tiền vào', 'M07'], ['receipt', 'Hóa đơn & công nợ', 'M08'], ['alert', 'Xử lý nợ', 'M09'], ['retry', 'Chuyển hình thức, chấm dứt', 'M10'], ['download', 'Xuất cho cơ quan quản lý', 'M11']]],
    ['grp', 'cog', 'Hệ thống', [['users', 'Tài khoản quản trị', 'Z01'], ['shield', 'Vai trò & Quyền', 'Z02'], ['link', 'Tích hợp', 'Z03'], ['power', 'Công tắc tính năng', 'Z04'], ['cog', 'Cấu hình chung', 'Z05'], ['history', 'Nhật ký kiểm toán', 'Z07']]],
    ['grp', 'chart', 'Báo cáo', [['chart', 'Dashboard', 'W01'], ['download', 'Tài chính & thuế', 'W02']]],
  ];
  const MENU = {
    OW: [['inbox', 'Việc của tôi', 'Q02', '6', 1], 'Chờ bạn duyệt', ['layers', 'Lô chi trả', 'P05', '1'], ['percent', 'Chính sách', 'Y04', '2'], ['sliders', 'Cấu hình tài chính', 'Z06', '1'], ['edit', 'Điều chỉnh vượt ngưỡng', 'P09', '1'],
      'Tất cả chức năng', ...ALL],
    KT: [['inbox', 'Việc của tôi', 'Q02', '9', 1], 'Chi trả', ['cal', 'Kỳ chi trả', 'P01'], ['doc', 'Yêu cầu chi trả', 'P02', '295'], ['layers', 'Lô chi trả', 'P04'], ['bank', 'Chuyển khoản', 'P06'], ['scale', 'Đối chiếu sao kê', 'P08', '2'], ['edit', 'Điều chỉnh', 'P09', '4'], ['x', 'Xóa nợ', 'P10'], ['user', 'Tra cứu Thành viên', 'P11'],
      'Đơn & đối soát', ['receipt', 'Đơn ghi nhận', 'O01'], ['ledger', 'Kỳ đối soát', 'O03'], ['upload', 'File đối soát', 'O04', '1'], ['alert', 'Đơn bất thường', 'O05', '19'], ['retry', 'Đồng bộ đơn', 'O06'],
      'Khác', ['percent', 'Chính sách thuế', 'Y08'], ['msg', 'Khiếu nại', 'U01', '2'], ['chart', 'Báo cáo', 'W02'], ['history', 'Nhật ký kiểm toán', 'Z07']],
    AV: [['inbox', 'Việc của tôi', 'Q02', '7', 1], 'Nội dung & MXH', ['star', 'Sản phẩm xu hướng', 'N01'], ['mega', 'Bài đăng', 'N04', '6'], ['cal', 'Lịch đăng', 'N06'], ['chart', 'Báo cáo bài', 'N07'], ['globe', 'Kênh MXH', 'N08'], ['users', 'Phân công ngành', 'N09'],
      'Hiển thị trên app', ['tag', 'Deal', 'V01'], ['star', 'Sản phẩm nổi bật', 'V02'], ['ticket', 'Voucher', 'V03'], ['img', 'Banner & chủ đề', 'V04'], ['doc', 'Trang tĩnh & FAQ', 'V05'], ['inbox', 'Đề xuất của BTV', 'V06', '3'], ['sliders', 'Ngưỡng hiển thị', 'V07'], ['layers', 'Nhóm tương đương', 'V08', '12'], ['x', 'Danh mục cấm', 'V09'], ['trash', 'Yêu cầu gỡ', 'V10', '1'],
      'Danh mục', ['store', 'Lĩnh vực & Nhà bán', 'K01'], ['check', 'Checklist mở', 'K06'], ['shield', 'Cờ & khóa Thành viên', 'F04']],
    BT: [['inbox', 'Việc của tôi', 'Q02', '2', 1], 'Nội dung', ['star', 'Sản phẩm xu hướng', 'N01'], ['edit', 'Soạn bài', 'N02'], ['mega', 'Bài của tôi', 'N04', '3'], ['chart', 'Hiệu quả bài của tôi', 'N07'],
      'Đề xuất', ['inbox', 'Đề xuất của tôi', 'V06']],
    QC: [['inbox', 'Việc của tôi', 'Q02', '2', 1], 'Chính sách', ['percent', 'Tất cả chính sách', 'Y01'], ['edit', 'Soạn phiên bản', 'Y02'], ['chart', 'Mô phỏng', 'Y03'], ['gift', 'Thưởng khuyến mại', 'Y05'], ['users', 'Chính sách giới thiệu', 'Y06'], ['receipt', 'Chính sách phí', 'Y07'],
      'Khác', ['sliders', 'Quy tắc hoa hồng', 'K05'], ['chart', 'Báo cáo', 'W01']],
    CS: [['inbox', 'Việc của tôi', 'Q02', '5', 1], 'Hỗ trợ', ['msg', 'Khiếu nại', 'U01', '5'], ['user', 'Tra cứu Thành viên', 'P11'], ['receipt', 'Đơn theo Thành viên', 'O01'], ['edit', 'Đề xuất điều chỉnh', 'P09']],
    RR: [['inbox', 'Việc của tôi', 'Q02', '8', 1], 'Rủi ro', ['flag', 'Cảnh báo gian lận', 'F01', '8'], ['sliders', 'Quy tắc', 'F03'], ['lock', 'Khóa Thành viên', 'F04'], 'Khác', ['receipt', 'Đơn ghi nhận', 'O01'], ['edit', 'Đề xuất điều chỉnh', 'P09'], ['chart', 'Báo cáo', 'W01']],
    NB: [['inbox', 'Việc của tôi', 'Q02', '6', 1], 'Mạng trực tiếp', ['store', 'Nhà bán trực tiếp', 'M01', '2'], ['mega', 'Chiến dịch', 'M03'], ['check', 'Kiểm tra tích hợp', 'M04'], ['users', 'Hồ sơ Sale', 'M05', '4'], ['scale', 'Giao dịch bù trừ', 'M06', '1'], ['msg', 'Khiếu nại', 'U01', '3'], ['x', 'Chấm dứt hợp đồng', 'M10'],
      'Khác', ['receipt', 'Đơn Mạng trực tiếp', 'O01'], ['trash', 'Yêu cầu gỡ', 'V10'], ['chart', 'Báo cáo', 'W01']],
    CN: [['inbox', 'Việc của tôi', 'Q02', '4', 1], 'Tiền Nhà bán trực tiếp', ['coin', 'Tiền vào', 'M07', '3'], ['receipt', 'Hóa đơn & công nợ', 'M08'], ['alert', 'Xử lý nợ', 'M09'], ['retry', 'Chuyển hình thức, hoàn tiền', 'M10'], ['msg', 'Khiếu nại về phí', 'U01', '1'], ['chart', 'Báo cáo', 'W01']],
    SA: [['inbox', 'Việc của tôi', 'Q02', '3', 1], 'Hệ thống', ['users', 'Tài khoản quản trị', 'Z01'], ['shield', 'Vai trò & Quyền', 'Z02'], ['link', 'Tích hợp & nguồn dữ liệu', 'Z03', '1'], ['layers', 'Bộ kết nối', 'K09'], ['power', 'Công tắc tính năng', 'Z04'], ['globe', 'Kênh MXH', 'N08'], ['retry', 'Đồng bộ đơn', 'O06'], ['history', 'Nhật ký kiểm toán', 'Z07']],
    XB: [['chart', 'Dashboard', 'W03']],
  };
  function item(m, active) {
    const [ic, label, href, n, hot] = m;
    const on = href === active ? ' class="on" aria-current="page"' : '';
    const cnt = n ? `<span class="n${hot ? ' hot' : ''}">${n}</span>` : '';
    return `<a href="#${href}"${on}>${I(ic)}${label}${cnt}</a>`;
  }
  function side(role, active) {
    const [ini, name, sub, avc] = ACC[role];
    const items = MENU[role].map(m => {
      if (typeof m === 'string') return `<h4>${m}</h4>`;
      if (m[0] === 'grp') {
        const open = m[3].some(c => c[2] === active);
        return open
          ? `<a class="grp open" href="#">${I(m[1])}${m[2]}${I('chev-d', 's16 gch')}</a><div class="sub">${m[3].map(c => item(c, active)).join('')}</div>`
          : `<a class="grp" href="#${m[3][0][2]}">${I(m[1])}${m[2]}${I('chev', 's16 gch')}</a>`;
      }
      return item(m, active);
    }).join('');
    return `<aside class="cs"><a class="cs-logo" href="#Q02"><img src="assets/mualavui-logo.png" alt="Mualavui"><span class="cms-t">CMS</span></a>
<a class="cs-acc" href="#Q01" title="Đổi tài khoản quản trị = đăng xuất rồi đăng nhập tài khoản khác"><span class="av ${avc}">${ini}</span><span class="t"><b>${name}</b><small>${sub}</small></span>${I('chev-d', 's16')}</a>
<nav class="cs-nav" aria-label="Menu theo Quyền">${items}</nav>
<div class="cs-foot"><span>${I('shield')}2FA đang bật</span><span>${I('eye-off')}Dữ liệu nhạy cảm mặc định che</span></div></aside>`;
  }
  return { ACC, MENU, side };
};
