import io, sys, re, html
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\research\domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18\research-briefing.html"
s = open(P, encoding='utf-8').read()

def inl(t):
    t = html.escape(t, quote=True)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'\*(.+?)\*', r'<em>\1</em>', t)
    t = re.sub(r'`(.+?)`', r'<code>\1</code>', t)
    t = re.sub(r'\[(\d+)\]', r'<a class="cite" href="#src-\1">[\1]</a>', t)
    return t

def table(rows):
    head, *body = rows
    h = ''.join(f'<th>{inl(c)}</th>' for c in head)
    b = ''.join('<tr>' + ''.join(f'<td>{inl(c)}</td>' for c in r) + '</tr>' for r in body)
    return f'<div class="tw"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, (n, old[:90])
    s = s.replace(old, new)

# header counts (tally: 14 verified, 15 unverified)
rep('Claim: 15 đã xác minh · 14 chưa xác minh', 'Claim: 14 đã xác minh · 15 chưa xác minh')

# exec summary conclusion
old_concl = s[s.index('<p><strong>Kết luận: khung Nhà bán'):]
old_concl = old_concl[:old_concl.index('</strong></p>') + len('</strong></p>')]
new_concl = ('<p>' + inl("**Kết luận: khung Nhà bán / Lĩnh vực / Năng lực Nhà bán là hướng đúng, với điều kiện Lĩnh vực là dữ liệu khai báo chứ không phải danh sách viết cứng. Mọi khác biệt giữa các ngành mà lượt nghiên cứu này gặp đều quy được về một bộ trường khai báo cố định (Sản phẩm 5): lược đồ thuộc tính, tham số giá, Hành động chuyển đổi, mẫu hoa hồng, mốc ngày của vòng đời đơn, quyền cashback, giới hạn điều khoản, hồ sơ pháp lý và Bộ kết nối. Một ngành mới, kể cả ngành chưa có trong báo cáo này, được đưa lên bằng cách điền bộ trường đó và nối với hệ thống của Nhà bán. Khung cần ba điều chỉnh dưới đây.**") + '</p>'
             + '<p>' + inl("*Các ngành được nêu tên trong báo cáo (TMĐT, du lịch, e-learning, SaaS, app, tài chính…) là những trường hợp đã khảo sát để kiểm tra độ tổng quát của khung, không phải phạm vi của sản phẩm. Thứ tự mở ngành là quyết định vận hành, chấm theo cùng một bộ tiêu chí (Sản phẩm 4); thứ tự nêu trong báo cáo chỉ là kết quả chấm thử ở thời điểm 2026-11.*") + '</p>')
rep(old_concl, new_concl)

rep('<p><strong>Lý do chọn thứ tự mở:</strong></p>',
    '<p>' + inl("**Chấm thử bộ tiêu chí mở (Sản phẩm 4) cho các ngành đã khảo sát** *(ảnh chụp 2026-11; kết quả đổi khi có điều khoản mới)*:") + '</p>')

# nav
rep('<a href="#p4">Sản phẩm 4: Đề xuất thứ tự mở lĩnh vực</a>',
    '<a href="#p4">Sản phẩm 4: Tiêu chí ưu tiên mở một Lĩnh vực bất kỳ</a><a href="#p5">Sản phẩm 5: Mô hình khai báo Lĩnh vực</a>')

# p1 note
rep('<h2>Sản phẩm 1: Bảng Lĩnh vực × mô hình hoa hồng × cashback × dữ liệu/tracking × pháp lý</h2>',
    '<h2>Sản phẩm 1: Bảng Lĩnh vực × mô hình hoa hồng × cashback × dữ liệu/tracking × pháp lý</h2><p>' + inl("*Mỗi dòng là một ngành đã khảo sát. Ngành mới được thêm thành một dòng mới với đúng các cột này; các cột tương ứng với trường khai báo ở Sản phẩm 5.*") + '</p>')

# p4 header
rep('<h2>Sản phẩm 4: Đề xuất thứ tự mở lĩnh vực</h2><p><em>Đề xuất dựa trên bằng chứng đã có. Đây là lựa chọn thiết kế, không phải sự kiện.</em></p>',
    '<h2>Sản phẩm 4: Tiêu chí ưu tiên mở một Lĩnh vực bất kỳ, và kết quả chấm thử</h2><p>'
    + inl("*Đây là lựa chọn thiết kế dựa trên bằng chứng đã có, không phải sự kiện. Bộ tiêu chí áp dụng cho mọi ngành, kể cả ngành chưa có trong báo cáo.*") + '</p>'
    + table([
        ['#', 'Tiêu chí', 'Câu hỏi', 'Bằng chứng gợi ra tiêu chí'],
        ['T1', 'Cổng pháp lý', 'Ngành có bị chặn, cần giấy phép, hoặc có định nghĩa ngành nghề có thể áp lên nền tảng không? Không qua thì dừng, không chấm tiếp.', '[40][41][43][44][45][49]'],
        ['T2', 'Quyền cashback', 'Các Chương trình chính của ngành có văn bản cho phép, cần duyệt, hay chưa rõ?', '[6][9][18][24]'],
        ['T3', 'Bộ kết nối', 'Nhà bán đi qua mạng đã có Bộ kết nối, cơ chế chuẩn (link mẫu, postback, file), hay chỉ API riêng?', '[21][24][31][35]'],
        ['T4', 'Năng lực dữ liệu', 'Có API hoặc datafeed Sản phẩm và giá không? Giá có phụ thuộc tham số không?', '[19][31][35][36]'],
        ['T5', 'Dòng tiền', 'Thời gian duyệt (sau đặt hay sau ngày dùng dịch vụ), tạm giữ, tiền tệ, ngưỡng thanh toán.', '[18][30][35][38]'],
        ['T6', 'Sức hút với người dùng', 'Đối thủ đã có ngành này chưa; mức hoàn hiển thị có hấp dẫn không.', '[12][14][15]'],
    ])
    + '<p>' + inl("**Kết quả chấm thử cho các ngành đã khảo sát** *(ảnh chụp 2026-11)*:") + '</p>')

# p5 section after p4
p5 = ('<p>' + inl("Các ngành chưa khảo sát (viễn thông, giao đồ ăn, ô tô, game, và ngành mới phát triển affiliate sau này) chấm theo cùng bảng T1–T6 khi có dữ liệu.") + '</p></section>'
      + '<section id="p5"><h2>Sản phẩm 5: Mô hình khai báo Lĩnh vực</h2><p>'
      + inl("*Tổng hợp từ các khác biệt giữa ngành đã gặp trong D1–D6 (suy luận có căn cứ). Mỗi khác biệt quan sát được trở thành một trường khai báo, nên ngành mới không cần thiết kế lại khung.*") + '</p>'
      + table([
        ['Khác biệt quan sát được giữa các ngành', 'Trường khai báo', 'Cấp khai báo', 'Nguồn'],
        ['Sản phẩm có thuộc tính khác nhau (model, dung lượng / hạng phòng, chính sách hủy / trình độ, hình thức học)', 'Lược đồ thuộc tính Sản phẩm: tên, kiểu dữ liệu, dùng để lọc / so sánh / ghép nhóm / hiển thị', 'Lĩnh vực', '[19][31]'],
        ['Giá phụ thuộc tham số (ngày, số khách, gói)', 'Tham số giá và tìm kiếm, tham số bắt buộc, giá trị mặc định', 'Lĩnh vực', '[19]'],
        ['Sự kiện được trả tiền khác nhau (đơn hàng, đặt chỗ, đăng ký, eKYC, cài app)', 'Hành động chuyển đổi', 'Lĩnh vực, Chương trình', '[1][4][39]'],
        ['Hoa hồng tính theo %, bậc, khách mới, kỳ thuê bao đầu, số tiền cố định…', 'Quy tắc hoa hồng = mẫu M1–M13 + tham số', 'Chương trình', '[18][31][32][38]'],
        ['Duyệt sau ngày đặt / sau ngày dùng dịch vụ / sau thời gian tạm giữ', 'Mẫu vòng đời đơn: mốc ngày dùng, mốc tính thời gian duyệt, có điều chỉnh sau duyệt không', 'Lĩnh vực (mặc định), Chương trình (ghi đè)', '[18][30][35][36]'],
        ['Cùng Nhà bán đi qua nhiều kênh với điều khoản khác nhau', 'Thực thể Chương trình (Nhà bán × kênh)', 'Chương trình', '[21][24][28][31]'],
        ['Quyền cashback đặt theo từng offer', 'Quyền hoàn tiền: cho phép / cấm / chưa rõ + bằng chứng', 'Chương trình', '[6][9]'],
        ['Giới hạn brand bidding, coupon, so sánh giá chỉ qua API, người đặt phải trả tiền', 'Giới hạn điều khoản + cảnh báo cho Thành viên', 'Chương trình', '[18]'],
        ['Tiền tệ, ngưỡng và chu kỳ thanh toán khác nhau', 'Tiền tệ kênh, ngưỡng, chu kỳ (M12)', 'Chương trình', '[18][38]'],
        ['Có / không có API, datafeed, postback, deeplink, MMP', 'Bộ kết nối + danh sách thao tác nó hỗ trợ → Năng lực', 'Chương trình', '[19][35][36][39]'],
        ['Ngành có luật quảng cáo hoặc kinh doanh riêng', 'Hồ sơ pháp lý: mức rủi ro, căn cứ, giấy tờ Nhà bán, cảnh báo, quyết định chặn', 'Lĩnh vực', '[40][41][45][49]'],
      ])
      + '<p>' + inl("**Hệ quả cho việc thêm ngành mới** *(suy luận)*:") + '</p><ul><li>'
      + inl("Nhà bán đi qua mạng affiliate có Bộ kết nối (AccessTrade, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…), hoặc dùng cơ chế chuẩn (link mẫu có sub-ID, postback, file đối soát, datafeed), thì chỉ cần khai báo. Vì các mạng lớn đều đa ngành [1][6][31], một Bộ kết nối mạng mở được nhiều ngành cùng lúc.")
      + '</li><li>' + inl("Chỉ cần viết code khi Nhà bán có API riêng chưa có Bộ kết nối, khi cần kiểu dữ liệu hoặc loại tham số mới, hoặc khi gặp cách tính hoa hồng ngoài M1–M13.")
      + '</li></ul></section><section id="glossary">')
rep('</li></ol></section><section id="glossary">', '</li></ol>' + p5)

# K8 row
old_k8 = s[s.index('<tr><td>K8</td>'):]
old_k8 = old_k8[:old_k8.index('</tr>') + 5]
new_k8 = ('<tr><td>K8</td><td>' + inl("**Lĩnh vực là dữ liệu khai báo theo Sản phẩm 5; thứ tự mở là quyết định vận hành chấm theo T1–T6.** Mỗi Lĩnh vực, Nhà bán, Chương trình qua checklist onboarding (Sản phẩm 3). Kết quả chấm thử 2026-11: TMĐT → du lịch (Traveloka trước, vẫn xác nhận điều khoản ràng buộc; Agoda chỉ sau xác nhận cashback bằng văn bản) → e-learning → SaaS/app.")
          + '</td><td>PRD: §5.16, NFR-11, §9, §13 Q19</td><td><span class="badge medium">Trung bình</span></td><td>Sản phẩm 3, 4, 5</td></tr>')
rep(old_k8, new_k8)

open(P, 'w', encoding='utf-8').write(s)
print('ok')
