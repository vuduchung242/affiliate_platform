from edlib import Doc
a = Doc("addendum.md")
a.rep("| B4 | Quyền API và văn bản cashback | Là điều kiện mở từng Chương trình; khung và luồng lõi xây song song |",
      "| B4 | Quyền API và văn bản cashback | Là điều kiện mở từng Chương trình; khung và luồng lõi xây song song. *Phần văn bản cashback đã bị thay bởi quyết định bổ sung bên dưới* |")
a.rep("| B10 | Điều kiện khả dụng | Chỉ một lựa chọn: Chủ hệ thống đã nhận tiền cho Kỳ đối soát |",
      "| B10 | Điều kiện khả dụng | Chỉ một lựa chọn: Chủ hệ thống đã nhận tiền cho Kỳ đối soát. *Nay xét theo từng đơn, xem quyết định bổ sung bên dưới* |")
a.save()
d = Doc("prd.md")
d.rep('- §4.2, FR-29: Quyền "duyệt rút tiền" chuyển từ Admin vận hành',
      '- §4.2, FR-29: Quyền mà plan gọi là "duyệt rút tiền" chuyển từ Admin vận hành')
d.save()
print("s5 ok")
