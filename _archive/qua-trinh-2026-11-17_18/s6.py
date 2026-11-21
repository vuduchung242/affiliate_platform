import re
from h import Doc, PRD
d = Doc(PRD)
t = d.t
t = t.replace('"Video: shop X trên [Nhà bán]"', '"Video: @@SHOPX@@ trên [Nhà bán]"')
n = len(re.findall(r'(?<![\w@])shop\b', t))
t = re.sub(r'(?<![\w@])shop\b', 'Shop', t)
t = t.replace('@@SHOPX@@', 'shop X')
t = t.replace('Lazada qua AccessTrade không có lượng bán, Tiki chưa có Nguồn dữ liệu [100]', 'Lazada qua AccessTrade không có lượng bán, Tiki chưa có Chương trình và Nguồn dữ liệu [100]')
d.t = t
print("shop replaced:", n)
d.save()
