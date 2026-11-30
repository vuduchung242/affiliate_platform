import json
P=r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md"
OUT=r"C:\Users\Hung\AppData\Local\Temp\claude\90dc7756b4f15b4f\f0fcd677-8f38-4d0d-a76a-a1a01e9942e0\scratchpad\polish2\proposals_D.json"
t=open(P,encoding='utf-8',newline='').read()
E=[]
def e(old,new,kind,why): E.append({"old":old,"new":new,"kind":kind,"why":why})
e("- Trước khi khóa, Nhà bán trực tiếp hủy, sửa Giá trị thuần, hoặc xác nhận Đã duyệt sớm (FR-103, FR-106).",
  "- Trước khi khóa, Nhà bán trực tiếp được hủy đơn, sửa Giá trị thuần hoặc xác nhận Đã duyệt sớm (FR-103, FR-106).",
  "prose","Thiếu tân ngữ 'đơn' sau 'hủy'; nói rõ đây là quyền của Nhà bán")
e("Phần Bút toán bị ảnh hưởng chưa chi chuyển về chờ và không vào Kỳ chi trả.",
  "Phần Bút toán bị ảnh hưởng mà chưa chi thì chuyển về chờ và không vào Kỳ chi trả.",
  "prose","Câu dễ đọc nhầm 'chưa chi chuyển'; thêm 'mà... thì' tách điều kiện")
e("Hệ thống khớp tự động khoản nạp theo Mã nạp, khi file sao kê của tài khoản nhận tiền nạp đã được duyệt (FR-117).",
  "Hệ thống tự động khớp khoản nạp theo Mã nạp khi file sao kê của tài khoản nhận tiền nạp đã được duyệt (FR-117).",
  "prose","Trật tự từ tự nhiên hơn; bỏ dấu phẩy tách mệnh đề điều kiện")
e("Ngưỡng mặc định bằng tổng Tổng Nhà bán trả của 7 ngày gần nhất",
  "Ngưỡng mặc định bằng Tổng Nhà bán trả cộng dồn của 7 ngày gần nhất",
  "prose","Bỏ lặp 'tổng Tổng'; giữ nguyên thuật ngữ Tổng Nhà bán trả")
e("Bút toán Hoa hồng sale của Nhà bán bị khớp nhầm đã khả dụng hoặc đã chi được giữ.",
  "Bút toán Hoa hồng sale đã khả dụng hoặc đã chi của Nhà bán bị khớp nhầm được giữ nguyên.",
  "prose","Đảo trật tự để 'đã khả dụng hoặc đã chi' gắn với Bút toán, không với Nhà bán; 'giữ nguyên' tránh đọc nhầm thành Khóa chi (câu sau nói rõ mục đích không phạt Sale)")
e("- Đổi sang Tài khoản trả trước, hoặc từ Tài khoản trả trước sang, theo FR-119.",
  "- Việc chuyển giữa Hợp đồng đối soát và Tài khoản trả trước theo FR-119.",
  "prose","Câu cụt, khó đọc; nói thẳng hai chiều chuyển")
e("Kế toán công nợ đề xuất cùng Hạn mức công nợ, Owner duyệt (FR-110).",
  "Kế toán công nợ đề xuất lần chuyển kèm Hạn mức công nợ, Owner duyệt (FR-110).",
  "prose","Thiếu tân ngữ của 'đề xuất'")
e("  - phần còn dùng được được trừ dần vào các hóa đơn đối soát,",
  "  - phần còn dùng được sẽ được trừ dần vào các hóa đơn đối soát,",
  "prose","Tránh lặp 'được được' gây khó đọc")
e("Hóa đơn đối soát cuối lập cho các đơn đặt trước ngày hiệu lực.",
  "Hóa đơn đối soát cuối được lập cho các đơn đặt trước ngày hiệu lực.",
  "prose","Thêm 'được' cho câu bị động rõ nghĩa")
e("nền tảng ghi sổ theo mẫu Admitad: nền tảng chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (FR-95).",
  "nền tảng ghi sổ theo mẫu Admitad: chỉ ghi doanh thu và xuất hóa đơn GTGT trên Doanh thu của nền tảng (FR-95).",
  "prose","Bỏ 'nền tảng' lặp; khớp cách viết ở mô tả §5.19")
e("- Giao dịch bù trừ hoàn Phí đã xuất hóa đơn sinh hóa đơn điều chỉnh giảm trên phần Doanh thu của nền tảng bị hoàn.",
  "- Giao dịch bù trừ có hoàn Phí đã xuất hóa đơn thì sinh hóa đơn điều chỉnh giảm trên phần Doanh thu của nền tảng bị hoàn.",
  "prose","Chuỗi động từ liền nhau ('hoàn... xuất... sinh') khó tách; thêm 'có... thì'")
e("Một Tài khoản quản trị khác người nhập duyệt file trước khi hệ thống khớp,",
  "File được một Tài khoản quản trị khác với tài khoản nhập file duyệt trước khi hệ thống khớp,",
  "prose","'khác người nhập duyệt' đọc nhầm được; nói rõ tài khoản duyệt khác tài khoản nhập")
e("- Chấm dứt vì vi phạm thì Số dư trả trước được hoàn hay bị giữ còn chờ căn cứ trong hợp đồng (§13 Q42).",
  "- Khi chấm dứt vì vi phạm, việc hoàn hay giữ Số dư trả trước còn chờ căn cứ trong hợp đồng (§13 Q42).",
  "prose","Câu lủng củng; đưa chủ đề 'việc hoàn hay giữ' lên trước")
e("Không có Bút toán nào cho Thành viên. Ngoại lệ là Đơn tự mua, ở dưới.",
  "Không có Bút toán nào cho Thành viên. Ngoại lệ: Đơn tự mua, xem bên dưới.",
  "prose","'ở dưới' cụt; dùng cách chỉ dẫn chuẩn")
e("Đơn được quy như Sub_id loại Thành viên của tài khoản người mua, và chia theo Chính sách hoàn tiền như nhánh Sub_id loại Thành viên.",
  "Đơn được quy như Sub_id loại Thành viên của tài khoản người mua, và chia theo Chính sách hoàn tiền như nhánh đó.",
  "prose","Bỏ lặp 'Sub_id loại Thành viên' hai lần trong một câu")
e("Theo mẫu ghi sổ kiểu Admitad, Hoa hồng sale",
  "Theo mẫu Admitad, Hoa hồng sale",
  "prose","Thống nhất với cách gọi 'mẫu Admitad' ở các chỗ khác")
e("  - phần còn lại của Hoa hồng thực tế sau Hoa hồng sale ghi Doanh thu giữ lại;",
  "  - phần Hoa hồng thực tế còn lại sau khi trừ Hoa hồng sale được ghi vào Doanh thu giữ lại;",
  "prose","Câu thiếu động từ rõ ràng, dễ đọc nhầm 'Hoa hồng sale ghi Doanh thu'")
e("Mạng trực tiếp làm các nghĩa vụ của bên cung cấp dịch vụ tiếp thị liên kết",
  "Mạng trực tiếp thực hiện các nghĩa vụ của bên cung cấp dịch vụ tiếp thị liên kết",
  "prose","'làm nghĩa vụ' khẩu ngữ; 'thực hiện nghĩa vụ' đúng văn phong pháp lý")
e("- **Điều khoản Nhà bán trực tiếp** có tối thiểu: cung cấp thông tin Sản phẩm trung thực cho Sale (Điều 15a Luật Quảng cáo) [M-102]; có giấy tờ của Sản phẩm đặc biệt (FR-80); không khai sai trạng thái đơn để né hoa hồng; khai đúng trường `channel`; chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher (§5.19); không lôi kéo Sale làm việc trực tiếp ngoài nền tảng trong thời hạn hợp đồng và 12 tháng sau đó `[ASSUMPTION]`; điều khoản xử lý dữ liệu cá nhân của người mua (§7, FR-104).",
  "- **Điều khoản Nhà bán trực tiếp** có tối thiểu:\r\n  - cung cấp thông tin Sản phẩm trung thực cho Sale (Điều 15a Luật Quảng cáo) [M-102];\r\n  - có giấy tờ của Sản phẩm đặc biệt (FR-80);\r\n  - không khai sai trạng thái đơn để né hoa hồng;\r\n  - khai đúng trường `channel`;\r\n  - chấp nhận mọi kênh của nền tảng: Sale, app hoàn tiền và Social Publisher (§5.19);\r\n  - không lôi kéo Sale làm việc trực tiếp ngoài nền tảng trong thời hạn hợp đồng và 12 tháng sau đó `[ASSUMPTION]`;\r\n  - điều khoản xử lý dữ liệu cá nhân của người mua (§7, FR-104).",
  "structure","Gạch đầu dòng gộp 7 điều khoản bằng dấu chấm phẩy; tách thành danh sách con để dễ đối chiếu, giữ nguyên nội dung, tag và trích dẫn")
e("Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán trực tiếp, vào hàng đợi \"chờ hoàn trả\" và không cộng vào Số dư trả trước.",
  "Khoản nạp không được phép nhận, hoặc có tên người chuyển không khớp tên Nhà bán trực tiếp, được đưa vào hàng đợi \"chờ hoàn trả\" và không cộng vào Số dư trả trước.",
  "prose","Chủ ngữ dài, thiếu động từ chính; thêm 'được đưa'")
F=[
 {"where":"FR-113, danh sách trạng thái hiển thị (dòng ~2785-2789)","issue":"Viết hoa không đồng đều: *chờ duyệt*, *đã khả dụng*, *bị hủy* viết thường, *Chờ nhãn hàng thanh toán* viết hoa. Có thể là nhãn UI đã chốt nên không sửa."},
 {"where":"FR-110, dòng 'Có hóa đơn quá hạn thì Chiến dịch tự dừng'","issue":"'tự dừng' không nêu tên trạng thái; dòng trên dùng *Tạm dừng do thanh toán*. Có thể cùng trạng thái nhưng không chắc, nên không thay."},
 {"where":"FR-108 câu mở đầu và gạch 'Thời hạn khóa đơn tính ra lớn hơn 90 ngày thì lấy 90 ngày'","issue":"Lặp ý trần 90 ngày (đã có trong câu mở đầu và §3). Giữ vì là hệ quả kiểm thử được."},
 {"where":"FR-108 nhánh 'cờ tự duyệt tắt' (dòng 2616) và FR-109 'Đảo khớp khoản nạp' (dòng 2653)","issue":"Gạch đầu dòng rất dài (5-6 câu); có thể tách thành danh sách con nhưng cần chủ dự án chấp nhận cách nhóm."},
 {"where":"FR-109 'khóa idempotent'; FR-114 'datafeed'","issue":"Chữ tiếng Anh, nhưng được dùng nhất quán ở nơi khác trong tài liệu (thuật ngữ kỹ thuật), nên giữ."},
 {"where":"FR-108 và FR-110, 'Nhà bán trả sau', 'Chiều trả trước sang trả sau'","issue":"'trả sau' là cách gọi tắt của Hợp đồng đối soát (§3 định nghĩa là 'hình thức thu tiền trả sau'); dùng nhất quán nên giữ."},
]
ok=[]
for x in E:
    assert '\r' not in x['old'] and '\n' not in x['old']
    c=t.count(x['old'])
    if c==1: ok.append(x)
    else: print('DROP',c,x['old'][:60])
json.dump({"edits":ok,"flagged":F},open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(ok),len(F))
