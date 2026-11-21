from h import Doc, PRD
d = Doc(PRD)
d.r('| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc | Bút toán đảo của Khóa chi | Thành viên |',
    '| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | Kế toán, lý do bắt buộc; hoặc hệ thống, khi Thành viên đổi Tài khoản nhận tiền (FR-3) | Bút toán đảo của Khóa chi | Thành viên |')
d.r('| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm "Tên chủ tài khoản không khớp" và "Tài khoản nhận tiền đã thay đổi" (FR-3) |',
    '| Đã phê duyệt | Bị từ chối | Owner hoặc Kế toán, lý do bắt buộc, gồm "Tên chủ tài khoản không khớp"; hoặc hệ thống, với lý do "Tài khoản nhận tiền đã thay đổi" (FR-3) |')
d.save()
