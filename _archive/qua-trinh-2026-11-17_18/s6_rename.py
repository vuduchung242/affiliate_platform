from edlib import Doc
d = Doc("prd.md")
d.rep("Hoàn tiền đơn cộng Thưởng giới thiệu mặc định không vượt Hoa hồng thực tế của đơn.",
      "Hoàn tiền đơn cộng Thưởng giới thiệu không vượt Hoa hồng thực tế của đơn.")
d.rep("**Trần mỗi đơn**", "**Trần tiền ghi mỗi đơn**")
d.rep("**Trần mỗi đơn:**", "**Trần tiền ghi mỗi đơn:**")
d.rep("trần mỗi đơn", "trần tiền ghi mỗi đơn", 5)
assert "rần mỗi đơn" not in d.t
d.save()
a = Doc("addendum.md")
a.rep("Trần mỗi đơn chỉ áp", "Trần tiền ghi mỗi đơn chỉ áp")
a.save()
print("s6 ok")
