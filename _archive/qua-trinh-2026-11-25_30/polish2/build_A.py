import json
E=[]
def e(old,new,kind,why): E.append({"old":old,"new":new,"kind":kind,"why":why})
e("(§5.19). kênh affiliate không mang cấu hình riêng;","(§5.19). Bản thân kênh affiliate không mang cấu hình riêng;","prose","Câu bắt đầu bằng chữ thường; thêm 'Bản thân' để giữ nguyên thuật ngữ viết thường")
e("- **Shop** — người bán trên một Sàn TMĐT. Mỗi Shop có mã của Nhà bán,","- **Shop** — người bán trên một Sàn TMĐT. Mỗi Shop có mã do Nhà bán cấp,","prose","'mã của Nhà bán' mơ hồ (mã của ai)")
e("Thành viên, Bài đăng, khách (link của Khách, FR-8), và Sale","Thành viên, Bài đăng, Khách (link của Khách, FR-8), và Sale","prose","Viết hoa thống nhất tác nhân Khách (§4.1)")
e("- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả cho Chủ hệ thống cho một Đơn ghi nhận.","- **Hoa hồng** — tiền Nhà bán hoặc Mạng affiliate trả Chủ hệ thống cho một Đơn ghi nhận.","prose","Bỏ 'cho' lặp")
e("mà Chương trình áp dụng, theo cấp dòng đơn hoặc cấp đơn do Chương trình khai (FR-85).","mà Chương trình áp dụng, tính ở cấp dòng đơn hoặc cấp đơn, do Chương trình khai (FR-85).","prose","Tách rõ 'cấp tính trần' và 'ai khai'")
e("hoặc có Hành động chuyển đổi ngoài tập Chương trình trả (FR-21, FR-85).","hoặc có Hành động chuyển đổi không nằm trong tập Chương trình trả Hoa hồng (FR-21, FR-85).","prose","Cụm 'ngoài tập Chương trình trả' thiếu tân ngữ, khó đọc")
e("quy về múi giờ Asia/Ho_Chi_Minh theo múi giờ khai cho Chương trình (FR-85).","quy từ múi giờ khai cho Chương trình về múi giờ Asia/Ho_Chi_Minh (FR-85).","prose","Làm rõ chiều quy đổi múi giờ")
e("Một Thành viên có Hồ sơ Sale có hai Sổ.","Thành viên có Hồ sơ Sale thì có hai Sổ.","prose","Bỏ 'có ... có' lặp")
e("Điều chỉnh dương; Hoa hồng sale, chỉ ở Sổ hoa hồng sale (FR-113).","Điều chỉnh dương; Hoa hồng sale, chỉ ở Sổ hoa hồng sale (FR-113). *Xóa nợ* là Bút toán dương bù một số dư âm (FR-26).","structure","MOVE: câu về Xóa nợ (Bút toán dương) đang nằm dưới mục ghi nợ (số âm); chuyển sang mục ghi có. Áp cùng edit kế tiếp")
e("ví dụ phí gói nâng cấp (FR-94). *Xóa nợ* là Bút toán dương bù một số dư âm (FR-26).","ví dụ phí gói nâng cấp (FR-94).","structure","MOVE (nửa sau): bỏ câu Xóa nợ khỏi mục ghi nợ; phải áp cùng edit trước")
e("Phí Sale, chỉ ở Sổ hoa hồng sale, cho Phí phía Sale không trừ thẳng","Phí Sale, chỉ ở Sổ hoa hồng sale, dùng cho Phí phía Sale không trừ thẳng","prose","Thêm 'dùng' để câu rõ chức năng")
e("Kiến trúc được chọn cách biểu diễn tương đương.","Bước kiến trúc được phép chọn cách biểu diễn tương đương.","prose","'Kiến trúc được chọn' đọc như 'kiến trúc đã được chọn'; làm rõ là được phép chọn")
e("Phí phía Nhà bán không tính trên một đơn cụ thể: thuê bao, Phí mở","Phí phía Nhà bán không tính trên một đơn cụ thể: Phí thuê bao, Phí mở","prose","Song song với các mục Phí khác trong danh sách")
e("trùng lặp giữa các mạng xử lý bằng `channel` (FR-102).","trùng lặp giữa các mạng được xử lý bằng tham số `channel` (FR-102).","prose","Câu thiếu bị động; nói rõ `channel` là tham số")
e("- **Cổng Nhà bán** — ứng dụng web cho người dùng của Nhà bán trực tiếp: tích hợp,","- **Cổng Nhà bán** — ứng dụng web để người dùng của Nhà bán trực tiếp quản lý tích hợp,","prose","Dấu hai chấm sau 'người dùng' khiến danh sách đọc như danh sách người dùng")
e("- **Chiến dịch** — phần đang chạy của Chương trình của một Nhà bán trực tiếp:","- **Chiến dịch** — phần đang chạy trong Chương trình của một Nhà bán trực tiếp:","prose","Bỏ 'của ... của'")
e("- **Cổng Sale** — khu vực trong web cho Thành viên dành cho Sale:","- **Cổng Sale** — khu vực dành cho Sale trong web cho Thành viên:","prose","Đưa 'dành cho Sale' lên trước, bỏ chuỗi 'cho ... dành cho'")
e("Đơn tự mua không tính Hoa hồng sale; đơn được tính như Thành viên mua qua app hoàn tiền","Đơn tự mua không tính Hoa hồng sale mà được tính như đơn Thành viên mua qua app hoàn tiền","prose","Nối hai vế, bổ sung chủ thể 'đơn'")
e("Khai theo Chiến dịch; mặc định 30 ngày, trần 90 ngày (FR-99, FR-102).","Cookie window khai theo Chiến dịch; mặc định 30 ngày, trần 90 ngày (FR-99, FR-102).","prose","Câu thiếu chủ ngữ")
e("khi đơn đã Đã duyệt nhưng Chủ hệ thống chưa nhận","khi đơn đã sang *Đã duyệt* nhưng Chủ hệ thống chưa nhận","prose","Bỏ 'đã Đã' lặp; in nghiêng trạng thái như §3 Trạng thái đơn")
e("Nhà bán hoặc chủ quyền.","Nhà bán hoặc chủ sở hữu quyền.","prose","'chủ quyền' (sovereignty) sai nghĩa; ý là chủ sở hữu quyền (bản quyền, nhãn hiệu)")
e("- **Bài đăng** — bài review sản phẩm soạn trong CMS","- **Bài đăng** — bài review Sản phẩm soạn trong CMS","prose","Dùng đúng thuật ngữ Sản phẩm")
e("- **kênh truy cập** — web hoặc PWA mà người dùng sử dụng để vào nền tảng.","- **kênh truy cập** — web hoặc PWA mà người dùng dùng để vào nền tảng.","prose","Bỏ 'người dùng sử dụng' lặp nghĩa")
F=[
 {"where":"§3 dòng 254 Bút toán","issue":"Định nghĩa 'một dòng trong Sổ hoàn tiền' trong khi Sổ hoa hồng sale cũng có Bút toán (dòng 253, 324). Có thể sửa thành 'một dòng trong một Sổ', nhưng là mở rộng phạm vi định nghĩa nên không sửa."},
 {"where":"§3 dòng 245 và 249","issue":"Thời điểm đặt đơn 'là mốc chọn phiên bản Chính sách' (245) trong khi Mẫu vòng đời đơn 'chỉ định mốc ngày dùng để chọn Chính sách, mặc định là ngày đặt' (249). Có thể mâu thuẫn hoặc cần nói 245 là mặc định. Nội dung, không sửa."},
 {"where":"§3 thứ tự định nghĩa","issue":"Mạng affiliate (dòng 228) được dùng ở kênh affiliate (215) và Bộ kết nối (217) trước khi định nghĩa; Chủ hệ thống (366, nhóm Nội dung và vận hành) được dùng từ đầu §3. Dời dòng là an toàn về nghĩa nhưng cần thao tác nhiều dòng; để cha quyết định."},
 {"where":"§3 dòng 228 và 296","issue":"Phân biệt 'kênh affiliate trực tiếp' với 'Mạng trực tiếp' xuất hiện ở cả hai định nghĩa. Giữ (củng cố, dễ nhầm)."},
 {"where":"dòng 1009 (ngoài khoảng)","issue":"Cũng có 'Shop hoặc chủ quyền yêu cầu gỡ' — nên đổi 'chủ quyền' -> 'chủ sở hữu quyền' cho thống nhất với sửa ở dòng 362."},
 {"where":"§4.4 dòng 559 và các dòng 407, 483, 2338, 3379","issue":"'tài khoản nhận hoàn' (tài khoản ngân hàng nhận hoàn Số dư trả trước) dễ nhầm với thuật ngữ Tài khoản nhận tiền; dùng nhất quán khắp tài liệu nên không sửa cục bộ. Tương tự 'tài khoản nhận tiền nạp' (333, 408, 475, 2636, 2716, 2863, 3341). Cân nhắc định nghĩa một thuật ngữ ở §3."},
 {"where":"§3 dòng 318","issue":"'đơn từ Mã nhúng' là dạng rút gọn của Mã nhúng JavaScript, dùng nhất quán ở §5.19; không sửa."},
]
json.dump({"edits":E,"flagged":F},open(__file__.replace('build_A.py','proposals_A.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
