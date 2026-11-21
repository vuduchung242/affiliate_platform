import io,sys
D=r"e:\Setup_HungVD\Tool\Affiliate\_bmad-output\planning-artifacts\prds\prd-Affiliate-2026-11-17"
a=open(D+r"\addendum.md",encoding='utf-8',newline='').read()
j=open(D+r"\api-inventory.md",encoding='utf-8',newline='').read()
assert '## J.' not in a
nl='\r\n' if '\r\n' in a else '\n'
j=j.replace('\r\n','\n')
j4='''
### J.4 Xác thực postback và file đối soát (cho FR-86, FR-20)

*Gợi ý cho kiến trúc. Research chưa đọc được tài liệu xác thực postback của AccessTrade VN; cơ chế của từng mạng cần xác minh khi có tài khoản publisher.*

- Mỗi Bộ kết nối khai báo một trong các cơ chế, theo thứ tự ưu tiên:
  1. chữ ký của mạng affiliate (HMAC hoặc tương đương) trên nội dung postback;
  2. token bí mật riêng cho từng Chương trình, đặt trong URL hoặc header;
  3. danh sách IP cho phép của mạng affiliate.
- Không dùng cách nào trong ba cách trên thì Bộ kết nối không được bật nhận postback; Chương trình đó chỉ đồng bộ bằng kéo báo cáo.
- Postback chỉ tạo hoặc cập nhật Đơn ghi nhận ở trạng thái chờ. Trạng thái Đã duyệt và việc chuyển Bút toán sang khả dụng luôn phải được xác nhận lại bằng báo cáo kéo từ kênh và bằng việc Chủ hệ thống đã nhận tiền (FR-22, FR-25).
- File đối soát tải lên (Bộ kết nối chung) lưu nguyên bản, mã băm của file và người tải; người duyệt file phải khác người tải.
'''
a=a.rstrip('\n').rstrip('\r')+nl+nl+(j.rstrip('\n')+'\n'+j4).replace('\n',nl)
open(D+r"\addendum.md",'w',encoding='utf-8',newline='').write(a)
print('ok')
