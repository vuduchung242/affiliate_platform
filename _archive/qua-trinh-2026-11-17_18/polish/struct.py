import sys; sys.path.insert(0, '.')
from common import *
t = load(); N = 0
# S1: heading 5.5 consistent with 5.2-5.4 (pillar in parentheses at end)
t = rep(t, '### 5.5 Social Publisher — Trụ cột 4 (viết review & đăng mạng xã hội)\r\n',
           '### 5.5 Social Publisher — viết review & đăng mạng xã hội (Trụ cột 4)\r\n'); N += 1
# S2: FR-77 orphan bullets rejoined to the Hệ quả list
t = rep(t, '- Admin vận hành ghim hoặc loại thủ công một Sản phẩm khỏi danh sách gợi ý.\r\n\r\n- Hệ thống lưu ảnh chụp lượng bán',
           '- Admin vận hành ghim hoặc loại thủ công một Sản phẩm khỏi danh sách gợi ý.\r\n- Hệ thống lưu ảnh chụp lượng bán'); N += 1
# S3: nested italics inside Q1 parenthetical breaks rendering
t = rep(t, 'không chặn mở, vì Quyền hoàn tiền mặc định *Cho phép* (FR-85); không chặn xây khung và luồng lõi)*',
           'không chặn mở, vì Quyền hoàn tiền mặc định là Cho phép (FR-85); không chặn xây khung và luồng lõi)*'); N += 1
# S4: §14 first block reordered by document position (same lines)
start_mark = '## 14. Chỉ mục giả định\r\n\r\n'
end_mark = '\r\n\r\n*Bổ sung ngày 2026-11-18, khi sửa theo review:*'
i = t.index(start_mark) + len(start_mark); j = t.index(end_mark, i)
lines = t[i:j].split('\r\n')
assert all(l.startswith('- ') for l in lines), lines
order = ['§2.3:', 'UJ-8:', '§4.1, FR-8:', '§4.2: Super Admin', '§4.2, FR-29:', '§4.2: Thêm ba', '§4.2: Có "chế độ', '§4.3:',
         'FR-1: Thành viên', 'FR-1: Khách', 'FR-3:', 'FR-7: Làm tròn', 'FR-7: Mẫu theo bậc', 'FR-18:', 'FR-26:', 'FR-28:',
         'FR-33: Thưởng', 'FR-33: Quan hệ', 'FR-38:', 'FR-41:', 'FR-43:', 'FR-44:', 'FR-45:', 'FR-61:', 'FR-64:', 'FR-66:',
         '§5.17:', 'FR-75:', 'FR-76:', 'FR-77:', 'FR-79:', 'FR-85: Chương trình có', 'FR-85: Bằng chứng', 'FR-85: Khi Nhà bán',
         '§8:', '§9.2:', '§11:', 'NFR-1:', 'NFR-2:', 'NFR-7:', 'NFR-11:']
new = []
for k in order:
    m = [l for l in lines if l[2:].startswith(k)]
    assert len(m) == 1, (k, m)
    new.append(m[0])
assert sorted(new) == sorted(lines) and len(new) == len(lines)
t = t[:i] + '\r\n'.join(new) + t[j:]; N += 1
save(t); print('structure edits:', N)
