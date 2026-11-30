import json
P=r'e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17\prd.md'
OUT=r'C:\Users\Hung\AppData\Local\Temp\claude\90dc7756b4f15b4f\f0fcd677-8f38-4d0d-a76a-a1a01e9942e0\scratchpad\polish2\proposals_B.json'
t=open(P,encoding='utf-8',newline='').read()
E=[
("theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, loại Sale trong Hồ sơ Sale với Sổ hoa hồng sale.",
 "theo Loại người nhận của Sổ được chi: Thành viên với Sổ hoàn tiền, và loại Sale ghi trong Hồ sơ Sale với Sổ hoa hồng sale.",
 "prose","Câu liệt kê thiếu liên từ, đọc như hai cụm rời."),
("Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu, yêu cầu bị gỡ khỏi lô, hệ thống tính lại, yêu cầu chuyển sang Cần xác minh lại, và người nhận được báo số mới.",
 "Nếu số khấu trừ khác số đã tính lúc tạo yêu cầu thì yêu cầu bị gỡ khỏi lô; hệ thống tính lại, chuyển yêu cầu sang Cần xác minh lại và báo số mới cho người nhận.",
 "prose","Chuỗi bốn mệnh đề lặp chủ ngữ 'yêu cầu'; gom theo chủ thể, giữ nguyên thứ tự bước."),
("Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận, xác định theo Số định danh của Sale trên mọi Sổ của cùng người (FR-96, FR-100).",
 "Với cơ sở cộng dồn năm, ngưỡng tính trên tổng năm của người nhận; người nhận xác định theo Số định danh của Sale, trên mọi Sổ của cùng người (FR-96, FR-100).",
 "prose","Cụm 'xác định theo' treo, không rõ bổ nghĩa cho 'ngưỡng' hay 'người nhận'; viết như FR-96."),
("- Mọi quy tắc quyết định tiền ghi cho Thành viên và Sale, Phí và thuế nằm trong Dịch vụ chính sách, không viết cứng trong code, gồm: Tỉ lệ chia,",
 "- Mọi quy tắc quyết định tiền ghi cho Thành viên và Sale, Phí và thuế đều nằm trong Dịch vụ chính sách, không viết cứng trong code. Các quy tắc gồm: Tỉ lệ chia,",
 "prose","Chữ 'gồm' cuối câu dài dễ hiểu nhầm là 'code gồm'; tách thành câu riêng."),
("Đơn qua Awin nhận 0%; đơn qua chương trình trực tiếp nhận 70%.",
 "Đơn qua Awin nhận 0%; đơn qua Chương trình riêng của Trip.com nhận 70%.",
 "prose","'chương trình trực tiếp' viết thường dễ nhầm với thuật ngữ Mạng trực tiếp ở §3; dùng đúng thuật ngữ Chương trình."),
("Khoản này được cộng thêm, bên cạnh việc tăng Tỉ lệ chia trong cùng đợt; tăng Tỉ lệ chia là việc của lớp theo kỳ ở FR-31 và FR-34.",
 "Khoản này được cộng thêm, song song với việc tăng Tỉ lệ chia trong cùng đợt; việc tăng Tỉ lệ chia do lớp theo kỳ đảm nhận (FR-31, FR-34).",
 "prose","Câu lủng củng, lặp 'tăng Tỉ lệ chia' với hai cấu trúc khác nhau."),
("Thưởng bằng X% Hoa hồng affiliate mà Chủ hệ thống nhận được",
 "Thưởng bằng X% Hoa hồng mà Chủ hệ thống nhận được",
 "prose","'Hoa hồng affiliate' là biến thể của thuật ngữ Hoa hồng (§3); (a) và (b) đã dùng 'Hoa hồng'."),
("\"Đơn Đã duyệt đầu tiên\" là đơn có Thời điểm đặt đơn sớm nhất của Người được giới thiệu mà đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi của Chương trình.",
 "\"Đơn Đã duyệt đầu tiên\" là đơn của Người được giới thiệu có Thời điểm đặt đơn sớm nhất trong các đơn đạt Đã duyệt và không bị thu hồi trong thời hạn thu hồi của Chương trình.",
 "prose","Định ngữ 'của Người được giới thiệu' đặt sai chỗ; sắp lại để rõ phạm vi so sánh."),
("Người giới thiệu không nhận gì từ người do Người được giới thiệu giới thiệu tiếp",
 "Người giới thiệu không nhận gì từ những người mà Người được giới thiệu giới thiệu tiếp",
 "prose","Thêm 'những người mà' để tách cụm 'Người được giới thiệu' khỏi động từ, đỡ đọc vấp."),
("Rủi ro các quy tắc thưởng theo % vẫn bị coi là đa cấp được ghi ở R-20.",
 "R-20 ghi rủi ro các quy tắc thưởng theo % vẫn bị coi là đa cấp.",
 "prose","Chủ ngữ dài, động từ bị đẩy về cuối; đưa R-20 lên đầu."),
("Nó dùng chung phiên bản, Kỳ hiệu lực, lớp nền và lớp theo kỳ, mô phỏng và phê duyệt (FR-34 đến FR-36).",
 "Chính sách phí dùng chung cơ chế phiên bản, Kỳ hiệu lực, lớp nền và lớp theo kỳ, mô phỏng và phê duyệt (FR-34 đến FR-36).",
 "prose","Đại từ 'Nó' trong văn bản yêu cầu; gọi đúng tên."),
("Quy tắc ở cấp cụ thể hơn thắng. Phí của Nhà bán vì vậy không đổi theo Sale mang đơn về;",
 "Quy tắc ở cấp cụ thể hơn thắng. Chuỗi phạm vi phía Nhà bán không có cấp Sale, nên Phí của Nhà bán không đổi theo Sale mang đơn về;",
 "prose","'vì vậy' không chỉ rõ nguyên nhân; nêu thẳng lý do đọc được từ hai chuỗi phạm vi ngay trước."),
("hoặc 3% Giá trị thuần (lựa chọn theo Nhà bán trực tiếp);",
 "hoặc 3% Giá trị thuần (chọn theo từng Nhà bán trực tiếp);",
 "prose","Gọn hơn, khớp cách viết ở bảng 'mỗi Nhà bán trực tiếp hoặc Hợp đồng chọn một cơ sở'."),
("- Phí theo bậc tính theo sản lượng của kỳ được tính ở hóa đơn đối soát hoặc bảng kê tháng, trên các đơn đã khóa trong kỳ, thành một dòng Phí không gắn đơn.",
 "- Phí theo bậc dựa trên sản lượng của kỳ: hệ thống tính trên các đơn đã khóa trong kỳ và ghi thành một dòng Phí không gắn đơn ở hóa đơn đối soát hoặc bảng kê tháng.",
 "prose","Lặp 'tính theo... được tính ở', ba cụm bổ ngữ xếp chồng."),
("Ký Hợp đồng đối soát có mức phí riêng thì Quản lý chính sách tạo phiên bản",
 "Khi ký Hợp đồng đối soát có mức phí riêng, Quản lý chính sách tạo phiên bản",
 "prose","Câu thiếu liên từ mở đầu, đọc như mệnh lệnh."),
("Khi đơn không có Sale, không có bước 4 và 5.",
 "Đơn không có Sale thì bỏ qua bước 4 và 5.",
 "prose","Lặp 'không có' hai lần trong câu ngắn."),
("Nhà bán trực tiếp trả Tổng Nhà bán trả cộng thuế GTGT này.",
 "Số Nhà bán trực tiếp phải trả là Tổng Nhà bán trả cộng thuế GTGT này.",
 "prose","'trả Tổng Nhà bán trả' lặp động từ với tên thuật ngữ, đọc vấp."),
("- Nghĩa vụ khấu trừ thay chỉ thấy gắn với nền tảng có cả chức năng đặt hàng và chức năng thanh toán.",
 "- Các nguồn hiện có chỉ gắn nghĩa vụ khấu trừ thay với nền tảng có cả chức năng đặt hàng và chức năng thanh toán.",
 "prose","'chỉ thấy gắn' thiếu chủ thể; nói rõ đây là điều các nguồn cho thấy (khớp câu sau 'Chưa có nguồn nào...')."),
("- Tổng được chi trong năm của một người, theo Số định danh của Sale trên mọi Sổ của người đó, vượt 1 tỷ đồng thì Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92].",
 "- Khi tổng đã chi trong năm cho một người, cộng theo Số định danh của Sale trên mọi Sổ của người đó, vượt 1 tỷ đồng, Kế toán và Sale nhận cảnh báo rằng Sale phải dùng hóa đơn [M-92].",
 "prose","Chủ ngữ dài chen cụm chèn khiến câu khó đọc; mở bằng 'Khi' để tách điều kiện và hệ quả."),
]
edits=[];bad=[]
for o,n,k,w in E:
    c=t.count(o)
    if c==1 and '\r' not in o and '\n' not in o: edits.append({"old":o,"new":n,"kind":k,"why":w})
    else: bad.append((o[:60],c))
flagged=[
{"where":"§5.8 Mô tả, gạch thứ 5 (dòng 1427)","issue":"'Mốc này dùng chung cho Chính sách hoàn tiền, Chính sách giới thiệu và Thưởng khuyến mại' không nhắc Chính sách phí, trong khi FR-94/FR-95 cũng chốt Phí trên đơn theo Thời điểm đặt đơn. Thêm vào là đổi nội dung nên không sửa."},
{"where":"FR-31, Hệ quả gạch 3 (dòng 1440)","issue":"'cùng lọc' mơ hồ: cùng có/cùng không lọc Hành động chuyển đổi, hay cùng giá trị lọc. Không chắc nghĩa nên không sửa."},
{"where":"FR-96, Hệ quả gạch 3 (dòng 1590)","issue":"'khi kế toán yêu cầu' viết thường: không rõ là Vai trò Kế toán hay kế toán/tư vấn thuế bên ngoài. Không sửa."},
{"where":"FR-89 gạch 6 và FR-96 gạch 7 (dòng 1398, 1594)","issue":"Hai FR cùng nêu quy tắc cộng dồn năm theo Số định danh của Sale; trùng lặp nhẹ, có thể để FR-89 chỉ trỏ FR-96. Không gộp vì đều là Hệ quả kiểm thử được."},
{"where":"FR-89 (dòng 1396-1397), FR-96 (dòng 1591)","issue":"Tên trạng thái Yêu cầu chi trả (Đã chuyển, Cần xác minh lại, Đã phê duyệt) không in nghiêng, trong khi nhiều chỗ khác in nghiêng trạng thái (*Cho phép*, *Đang mở*). Cần quy ước chung toàn file trước khi sửa."},
{"where":"FR-95 ví dụ 2 (dòng 1562)","issue":"Ví dụ không ghi dòng Phí phía Nhà bán 10.000đ như ví dụ 1, dù Tổng Nhà bán trả 60.000đ ngầm có nó. Thêm vào là đổi nội dung ví dụ nên không sửa."},
]
json.dump({"edits":edits,"flagged":flagged},open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(edits),len(flagged),bad)
