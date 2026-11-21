import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\research\domain-khung-mo-rong-hoan-tien-affiliate-da-lin-2026-11-18\research.md"
s = open(P, encoding='utf-8').read()

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, (n, old[:80])
    s = s.replace(old, new)

rep("""**Kết luận: khung Nhà bán / Lĩnh vực / Năng lực Nhà bán là hướng đúng, nhưng cần ba điều chỉnh. Thứ tự mở hợp lý là TMĐT → Du lịch (Traveloka trước; Agoda sau khi có xác nhận cashback bằng văn bản) → E-learning → SaaS/hosting. Tài chính, bảo hiểm, crypto, chứng khoán, bất động sản và y dược mặc định bị chặn.**""",
"""**Kết luận: khung Nhà bán / Lĩnh vực / Năng lực Nhà bán là hướng đúng, với điều kiện Lĩnh vực là dữ liệu khai báo chứ không phải danh sách viết cứng. Mọi khác biệt giữa các ngành mà lượt nghiên cứu này gặp đều quy được về một bộ trường khai báo cố định (Sản phẩm 5): lược đồ thuộc tính, tham số giá, Hành động chuyển đổi, mẫu hoa hồng, mốc ngày của vòng đời đơn, quyền cashback, giới hạn điều khoản, hồ sơ pháp lý và Bộ kết nối. Một ngành mới, kể cả ngành chưa có trong báo cáo này, được đưa lên bằng cách điền bộ trường đó và nối với hệ thống của Nhà bán. Khung cần ba điều chỉnh dưới đây.**

*Các ngành được nêu tên trong báo cáo (TMĐT, du lịch, e-learning, SaaS, app, tài chính…) là những trường hợp đã khảo sát để kiểm tra độ tổng quát của khung, không phải phạm vi của sản phẩm. Thứ tự mở ngành là quyết định vận hành, chấm theo cùng một bộ tiêu chí (Sản phẩm 4); thứ tự nêu trong báo cáo chỉ là kết quả chấm thử ở thời điểm 2026-11.*""")

rep("""**Lý do chọn thứ tự mở:**""", """**Chấm thử bộ tiêu chí mở (Sản phẩm 4) cho các ngành đã khảo sát** *(ảnh chụp 2026-11; kết quả đổi khi có điều khoản mới)*:""")

rep("""## Sản phẩm 1: Bảng Lĩnh vực × mô hình hoa hồng × cashback × dữ liệu/tracking × pháp lý
""", """## Sản phẩm 1: Bảng Lĩnh vực × mô hình hoa hồng × cashback × dữ liệu/tracking × pháp lý

*Mỗi dòng là một ngành đã khảo sát. Ngành mới được thêm thành một dòng mới với đúng các cột này; các cột tương ứng với trường khai báo ở Sản phẩm 5.*
""")

rep("""## Sản phẩm 4: Đề xuất thứ tự mở lĩnh vực

*Đề xuất dựa trên bằng chứng đã có. Đây là lựa chọn thiết kế, không phải sự kiện.*
""", """## Sản phẩm 4: Tiêu chí ưu tiên mở một Lĩnh vực bất kỳ, và kết quả chấm thử

*Đây là lựa chọn thiết kế dựa trên bằng chứng đã có, không phải sự kiện. Bộ tiêu chí áp dụng cho mọi ngành, kể cả ngành chưa có trong báo cáo.*

| # | Tiêu chí | Câu hỏi | Bằng chứng gợi ra tiêu chí |
|---|---|---|---|
| T1 | Cổng pháp lý | Ngành có bị chặn, cần giấy phép, hoặc có định nghĩa ngành nghề có thể áp lên nền tảng không? Không qua thì dừng, không chấm tiếp. | [40][41][43][44][45][49] |
| T2 | Quyền cashback | Các Chương trình chính của ngành có văn bản cho phép, cần duyệt, hay chưa rõ? | [6][9][18][24] |
| T3 | Bộ kết nối | Nhà bán đi qua mạng đã có Bộ kết nối, cơ chế chuẩn (link mẫu, postback, file), hay chỉ API riêng? | [21][24][31][35] |
| T4 | Năng lực dữ liệu | Có API hoặc datafeed Sản phẩm và giá không? Giá có phụ thuộc tham số không? | [19][31][35][36] |
| T5 | Dòng tiền | Thời gian duyệt (sau đặt hay sau ngày dùng dịch vụ), tạm giữ, tiền tệ, ngưỡng thanh toán. | [18][30][35][38] |
| T6 | Sức hút với người dùng | Đối thủ đã có ngành này chưa; mức hoàn hiển thị có hấp dẫn không. | [12][14][15] |

**Kết quả chấm thử cho các ngành đã khảo sát** *(ảnh chụp 2026-11)*:
""")

rep("""6. **Chặn mặc định:** ngân hàng và thẻ, P2P, bảo hiểm, crypto, bất động sản, y dược và thực phẩm chức năng, thuốc lá điện tử [40][41][42][43][44][45][48]; rượu từ 15°, cờ bạc, chứng khoán (*niềm tin chưa kiểm chứng*). Mỹ phẩm và thực phẩm thường không bị chặn: cho phép, kèm kiểm tra [41].
""", """6. **Chặn mặc định:** ngân hàng và thẻ, P2P, bảo hiểm, crypto, bất động sản, y dược và thực phẩm chức năng, thuốc lá điện tử [40][41][42][43][44][45][48]; rượu từ 15°, cờ bạc, chứng khoán (*niềm tin chưa kiểm chứng*). Mỹ phẩm và thực phẩm thường không bị chặn: cho phép, kèm kiểm tra [41].

Các ngành chưa khảo sát (viễn thông, giao đồ ăn, ô tô, game, và ngành mới phát triển affiliate sau này) chấm theo cùng bảng T1–T6 khi có dữ liệu.

## Sản phẩm 5: Mô hình khai báo Lĩnh vực

*Tổng hợp từ các khác biệt giữa ngành đã gặp trong D1–D6 (suy luận có căn cứ). Mỗi khác biệt quan sát được trở thành một trường khai báo, nên ngành mới không cần thiết kế lại khung.*

| Khác biệt quan sát được giữa các ngành | Trường khai báo | Cấp khai báo | Nguồn |
|---|---|---|---|
| Sản phẩm có thuộc tính khác nhau (model, dung lượng / hạng phòng, chính sách hủy / trình độ, hình thức học) | Lược đồ thuộc tính Sản phẩm: tên, kiểu dữ liệu, dùng để lọc / so sánh / ghép nhóm / hiển thị | Lĩnh vực | [19][31] |
| Giá phụ thuộc tham số (ngày, số khách, gói) | Tham số giá và tìm kiếm, tham số bắt buộc, giá trị mặc định | Lĩnh vực | [19] |
| Sự kiện được trả tiền khác nhau (đơn hàng, đặt chỗ, đăng ký, eKYC, cài app) | Hành động chuyển đổi | Lĩnh vực, Chương trình | [1][4][39] |
| Hoa hồng tính theo %, bậc, khách mới, kỳ thuê bao đầu, số tiền cố định… | Quy tắc hoa hồng = mẫu M1–M13 + tham số | Chương trình | [18][31][32][38] |
| Duyệt sau ngày đặt / sau ngày dùng dịch vụ / sau thời gian tạm giữ | Mẫu vòng đời đơn: mốc ngày dùng, mốc tính thời gian duyệt, có điều chỉnh sau duyệt không | Lĩnh vực (mặc định), Chương trình (ghi đè) | [18][30][35][36] |
| Cùng Nhà bán đi qua nhiều kênh với điều khoản khác nhau | Thực thể Chương trình (Nhà bán × kênh) | Chương trình | [21][24][28][31] |
| Quyền cashback đặt theo từng offer | Quyền hoàn tiền: cho phép / cấm / chưa rõ + bằng chứng | Chương trình | [6][9] |
| Giới hạn brand bidding, coupon, so sánh giá chỉ qua API, người đặt phải trả tiền | Giới hạn điều khoản + cảnh báo cho Thành viên | Chương trình | [18] |
| Tiền tệ, ngưỡng và chu kỳ thanh toán khác nhau | Tiền tệ kênh, ngưỡng, chu kỳ (M12) | Chương trình | [18][38] |
| Có / không có API, datafeed, postback, deeplink, MMP | Bộ kết nối + danh sách thao tác nó hỗ trợ → Năng lực | Chương trình | [19][35][36][39] |
| Ngành có luật quảng cáo hoặc kinh doanh riêng | Hồ sơ pháp lý: mức rủi ro, căn cứ, giấy tờ Nhà bán, cảnh báo, quyết định chặn | Lĩnh vực | [40][41][45][49] |

**Hệ quả cho việc thêm ngành mới** *(suy luận)*:
- Nhà bán đi qua mạng affiliate có Bộ kết nối (AccessTrade, Involve Asia, Impact, CJ, Partnerize, Awin, Indoleads…), hoặc dùng cơ chế chuẩn (link mẫu có sub-ID, postback, file đối soát, datafeed), thì chỉ cần khai báo. Vì các mạng lớn đều đa ngành [1][6][31], một Bộ kết nối mạng mở được nhiều ngành cùng lúc.
- Chỉ cần viết code khi Nhà bán có API riêng chưa có Bộ kết nối, khi cần kiểu dữ liệu hoặc loại tham số mới, hoặc khi gặp cách tính hoa hồng ngoài M1–M13.
""")

rep("""| K8 | **Mở theo thứ tự** TMĐT → du lịch (Traveloka trước, vẫn xác nhận trong điều khoản ràng buộc; Agoda chỉ sau khi có xác nhận cashback bằng văn bản) → e-learning → SaaS/app. Mỗi Nhà bán phải qua checklist onboarding. | PRD: §9, §13 Q19 | Trung bình | Sản phẩm 3 và 4 |""",
"""| K8 | **Lĩnh vực là dữ liệu khai báo theo Sản phẩm 5; thứ tự mở là quyết định vận hành chấm theo T1–T6.** Mỗi Lĩnh vực, Nhà bán, Chương trình qua checklist onboarding (Sản phẩm 3). Kết quả chấm thử 2026-11: TMĐT → du lịch (Traveloka trước, vẫn xác nhận điều khoản ràng buộc; Agoda chỉ sau xác nhận cashback bằng văn bản) → e-learning → SaaS/app. | PRD: §5.16, NFR-11, §9, §13 Q19 | Trung bình | Sản phẩm 3, 4, 5 |""")

open(P, 'w', encoding='utf-8').write(s)
print('ok')
