import json
P=r'e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md'
OUT=r'C:\Users\Hung\AppData\Local\Temp\claude\90dc7756b4f15b4f\f0fcd677-8f38-4d0d-a76a-a1a01e9942e0\scratchpad\polish2\proposals_C.json'
t=open(P,encoding='utf-8',newline='').read()
E=[
("Kiểm tra tích hợp xác nhận tích hợp chạy đúng trước khi mở.","Kiểm tra tích hợp xác nhận cách ghi nhận chạy đúng trước khi Chương trình mở.","prose","Bỏ lặp 'tích hợp'; nêu rõ cái được mở (FR-107: Chương trình sang Đang mở)."),
("- PRD nêu năng lực. Bộ trường postback, cách xác thực, cách lưu `click_id` theo từng nền tảng web nằm ở addendum §K.","- PRD chỉ nêu năng lực. Bộ trường postback, cách xác thực và cách lưu `click_id` theo từng nền tảng web nằm ở addendum §K.","prose","Nối liệt kê bằng 'và'; 'chỉ' làm rõ ranh giới PRD/addendum."),
("và là Chủ Nhà bán hoặc Kế toán Nhà bán (§4.4).","và có vai trò Chủ Nhà bán hoặc Kế toán Nhà bán (§4.4).","prose","Tài khoản không 'là' người; nêu đúng quan hệ tài khoản-vai trò."),
("khóa cũ còn hiệu lực 24 giờ để chuyển đổi `[ASSUMPTION]`.","khóa cũ còn hiệu lực 24 giờ để Nhà bán chuyển sang khóa mới `[ASSUMPTION]`.","prose","'chuyển đổi' trùng nghĩa với thuật ngữ Lượt chuyển đổi (§3)."),
("Hệ thống thông báo tới mọi Chủ Nhà bán và email đăng ký.","Hệ thống thông báo tới mọi Chủ Nhà bán và tới email đăng ký.","prose","Tránh đọc nhầm 'Chủ Nhà bán và email đăng ký' là một cụm."),
("Cổng Sale hiện nhãn này trên từng đơn đó.","Cổng Sale hiện nhãn rủi ro này trên từng đơn đó.","prose","'nhãn này' không có tiền ngữ; khớp cách gọi 'nhãn rủi ro của FR-99' ở FR-101."),
("thì Chiến dịch có phạm vi hẹp hơn thắng (Sản phẩm, rồi Ngành hàng, rồi cả website), rồi tới Chiến dịch tạo sau `[ASSUMPTION]`.","thì Chiến dịch có phạm vi hẹp hơn thắng (Sản phẩm, rồi Ngành hàng, rồi cả website); cùng phạm vi thì Chiến dịch tạo sau thắng `[ASSUMPTION]`.","prose","Hai chữ 'rồi' chồng nhau; tách rõ tiêu chí phụ."),
("\"lúc đăng ký làm Sale\". Đổi cấu hình không cần phát hành phiên bản mới, cần Owner thực hiện, và được ghi Nhật ký kiểm toán.","\"lúc đăng ký làm Sale\". Đổi cấu hình này không cần phát hành phiên bản mới, do Owner thực hiện, và được ghi Nhật ký kiểm toán.","prose","Bỏ lặp 'cần ... cần'."),
("trên mọi Sổ của cùng người (FR-96).","trên mọi Sổ của cùng một người (FR-96).","prose","Thiếu lượng từ."),
("Sale không tự khai thuộc tính này. Thuộc tính này chọn mẫu thuế 10% cho khoản từ 5 triệu đồng/lần (FR-96).","Sale không tự khai thuộc tính này. Khi có thuộc tính này, hệ thống áp mẫu thuế 10% cho khoản từ 5 triệu đồng/lần (FR-96).","prose","Thuộc tính không tự 'chọn'; nêu rõ chủ thể áp mẫu thuế."),
("Việc tích hợp nhà cung cấp eKYC làm khi bật (§9.2).","Việc tích hợp nhà cung cấp eKYC được làm khi quyết định bật (§9.2).","prose","Khớp R-25: tích hợp diễn ra giữa lúc quyết định bật và lúc bật được; 'làm khi bật' tự mâu thuẫn với điều kiện bật."),
("- Sale tự đóng Hồ sơ Sale thì dùng các lựa chọn của FR-4 cho Sổ hoa hồng sale.","- Khi Sale tự đóng Hồ sơ Sale, Sổ hoa hồng sale được xử lý theo các lựa chọn của FR-4.","prose","Câu thiếu chủ ngữ cho 'dùng'."),
("kèm \"Bạn nhận X\" (FR-95), lọc theo Lĩnh vực, Ngành hàng và Nhà bán.","kèm \"Bạn nhận X\" (FR-95), và lọc được theo Lĩnh vực, Ngành hàng và Nhà bán.","prose","Động từ 'lọc' dính vào cụm 'kèm', đọc như một phần của danh sách."),
("cho tới khi spike xác nhận cách khác.","cho tới khi spike kỹ thuật xác nhận cách khác.","prose","Thống nhất với cách gọi 'spike kỹ thuật' ở §13."),
("là giá trị muộn hơn giữa `event_time` và thời điểm click, và không sớm hơn thời điểm nhận postback đầu tiên của đơn quá 48 giờ `[ASSUMPTION]`.","là giá trị muộn hơn giữa `event_time` và thời điểm click, nhưng không sớm hơn 48 giờ trước thời điểm nhận postback đầu tiên của đơn `[ASSUMPTION]`.","prose","Cụm 'không sớm hơn ... quá 48 giờ' khó đọc; cùng nghĩa: cận dưới = postback đầu tiên trừ 48 giờ."),
("`channel` nên có; thiếu thì áp mặc định ở FR-102. Postback mang được mã băm số điện thoại người mua, tùy chọn, để phát hiện Đơn tự mua (FR-116).","`channel` nên có; thiếu thì áp mặc định ở FR-102. Postback có thể mang thêm mã băm số điện thoại người mua (tùy chọn) để phát hiện Đơn tự mua (FR-116).","prose","'tùy chọn' chen giữa câu làm câu đứt."),
("Postback sau của cùng mã đơn có dòng đơn thì thay dòng \"0\", không tạo Đơn ghi nhận mới.","Postback sau của cùng mã đơn mà có dòng đơn thì thay thế dòng \"0\", không tạo Đơn ghi nhận mới.","prose","'mà' tách định ngữ khỏi vị ngữ, tránh đọc 'mã đơn có dòng đơn' là một cụm."),
("- Sau khi đơn đã được quy, postback, nhập tay hoặc file đổi `click_id` hoặc Mã sale của đơn đó bị từ chối.","- Sau khi đơn đã được quy, mọi postback, lần nhập tay hoặc file làm đổi `click_id` hoặc Mã sale của đơn đó đều bị từ chối.","prose","Chuỗi dấu phẩy khiến 'postback' đọc như đồng vị với 'đơn đã được quy'."),
("Web nhỏ không dùng nền tảng có plugin, và không tự làm được postback, thì gắn","Web nhỏ không dùng nền tảng có plugin và không tự làm được postback thì gắn","prose","Dấu phẩy tách điều kiện khỏi chủ ngữ."),
("Đây là cách ghi nhận dự phòng, dùng được cùng mọi cách khác.","Đây là cách ghi nhận dự phòng, dùng được song song với mọi cách khác.","prose","'dùng được cùng' dễ đọc thành 'giống'."),
("- Nhập tay hoặc tải file vẫn chống trùng theo (Nhà bán, mã đơn của Nhà bán, mã dòng) (FR-21).","- Nhập tay hoặc tải file vẫn chống trùng theo khóa (Nhà bán, mã đơn của Nhà bán, mã dòng), như FR-21.","prose","Hai cặp ngoặc liền nhau; khớp cách viết 'Khóa là (...), như FR-21' ở FR-103."),
("trừ đơn chỉ có Mã sale (FR-102). Không có thì đơn không được quy cho Sale hay Thành viên nào.","trừ đơn chỉ có Mã sale (FR-102). Không đạt thì đơn không được quy cho Sale hay Thành viên nào.","prose","'Không có' chỉ khớp vế đầu; câu trước có hai điều kiện."),
("khi plugin có phiên bản mới, và định kỳ mỗi tháng với các bước tự động được (bước 1, 2), cùng chỉ số tỉ lệ đơn có `click_id` hợp lệ (FR-73) `[ASSUMPTION]`.","khi plugin có phiên bản mới, và định kỳ mỗi tháng. Lần chạy định kỳ gồm các bước tự động được (bước 1, 2) và chỉ số tỉ lệ đơn có `click_id` hợp lệ (FR-73) `[ASSUMPTION]`.","prose","Câu dài ba vế; tách phạm vi lần chạy định kỳ thành câu riêng, giữ nguyên nội dung và tag."),
]
F=[
{"where":"FR-104, Hệ quả gạch 1 ('Mỗi plugin có bộ kiểm thử hợp đồng...') và gạch 6 ('Phiên bản plugin mới phải đạt Kiểm tra tích hợp trên cửa hàng thử trước khi phát hành.')","issue":"Trùng ý: gạch 1 đã nói plugin chỉ phát hành khi đạt Kiểm tra tích hợp trên cửa hàng thử. Có thể gộp ('Mỗi plugin, và mỗi phiên bản mới, ...') rồi bỏ gạch 6. Cần xóa nguyên dòng nên không đưa vào edits một dòng."},
{"where":"FR-100, Điều khoản Sale: 'cấm đăng Mã sale lên trang coupon, cấm typosquatting và brand bidding, khi Chiến dịch cấm;'","issue":"Lặp 'cấm' ba lần và không rõ 'khi Chiến dịch cấm' áp cho cả ba hay chỉ brand bidding. Không sửa vì có thể đổi phạm vi điều khoản."},
{"where":"FR-102 tiêu đề '... và attribution'; FR-103 'Token không khớp `brand_id`'","issue":"'attribution' là chữ Anh nhưng dùng nhất quán 19 lần (bộ kiểm thử attribution, SM-3) nên giữ. `brand_id` là tên trường duy nhất xuất hiện ở đây trong khi phần mô tả gọi 'mã Nhà bán'; nên kiểm addendum §K xem tên trường có khớp không."},
{"where":"FR-99, danh sách khai: 'giới hạn nguồn traffic, ví dụ cấm brand bidding hay cấm trang coupon (mẫu M13)'","issue":"'mẫu M13' không được giải thích trong đoạn (có thể là mã mẫu trong research hoặc Thư viện mẫu); không rõ nên giữ nguyên."},
{"where":"FR-105 'khi trang đích nhận URL có click ID'","issue":"'click ID' viết khác `click_id`; có thể cố ý (nói chung về tham số click ID mà ITP nhận diện) nên không đổi."},
{"where":"FR-100 'Quản lý Nhà bán trực tiếp và Kiểm soát rủi ro tạm khóa và mở tạm khóa được Hồ sơ Sale.'","issue":"'mở tạm khóa' hơi gượng ('gỡ tạm khóa'), nhưng cũng là cách viết trong bảng quyền §4.2 dòng 469; đổi thì phải đổi cả hai nên để nguyên."},
]
bad=[]
edits=[]
for o,n,k,w in E:
    c=t.count(o)
    if c!=1 or '\r' in o or '\n' in o:
        bad.append((c,o[:60])); continue
    edits.append({"old":o,"new":n,"kind":k,"why":w})
print('bad',bad)
json.dump({"edits":edits,"flagged":F},open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(edits),len(F))
