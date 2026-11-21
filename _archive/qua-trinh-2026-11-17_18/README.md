# Lưu trữ quá trình làm PRD và research (2026-11-17 đến 2026-11-18)

Thư mục này chứa các bản cũ, script và file trung gian sinh ra trong lúc làm research và PRD. Bản chính thức nằm ở `plan.md` và `_bmad-output/planning-artifacts/`. Ở đây chỉ để tra lại lịch sử, không dùng làm đầu vào.

## Các bản cũ của PRD (`prd.md`), từ cũ tới mới

| File | Trạng thái của PRD |
|---|---|
| `prd.backup-before-dynamic.md` | Trước khi thêm khung Lĩnh vực động (FR-84 đến FR-88) |
| `prd.backup-before-update2.md` | Trước khi cập nhật từ hai research mới (FR-78, Điều 25, SM-8, thuế) |
| `prd.backup-before-review-fixes.md` | Trước khi sửa theo review (84 mục nhóm A, 13 quyết định nhóm B) |
| `backup/prd.md` | Trước khi áp Kỳ chi trả tự động và Quyền hoàn tiền mặc định |
| `polish/prd.backup.md` | Trước bước chuốt văn |
| `prd.before-vision.md` | Trước khi viết lại phần mở đầu §1 Tầm nhìn |

## Các bản cũ của addendum (`addendum.md`)

| File | Trạng thái |
|---|---|
| `addendum.backup-before-update2.md` | Trước khi cập nhật từ hai research mới |
| `addendum.backup-before-review-fixes.md` | Trước khi sửa theo review |
| `backup/addendum.md` | Trước khi áp Kỳ chi trả tự động |
| `polish-add/addendum.backup.md`, `polish-add/addendum.after-step1.md` | Trước và giữa bước chuốt văn |
| `addendum.before-consistency.md` | Trước khi sửa các chỗ lệch Tiki, flash sale, hạn mức, múi giờ |

## Các bản cũ của research

| File | Nội dung |
|---|---|
| `research.backup-2026-11-17.md` | Research kỹ thuật bản gốc, trước lần Refresh/Deepen ngày 2026-11-18 |
| `research.orig.md`, `research.bak.md` | Các bản trung gian của research kỹ thuật trong lúc làm mới |
| `research-domain.backup-before-reframe.md` | Research domain trước khi bỏ đóng khung 4 ngành |
| `briefing.backup-before-reframe.html` | Trang tóm tắt HTML của research domain trước khi bỏ đóng khung |
| `claims.backup.json` | Danh sách claim trước khi dựng lại |

## Script và file trung gian

- `*.py`: các script Python đã dùng để sửa PRD và research. Mỗi phép thay đều có `assert`.
- `polish/`, `polish-add/`: script và bản trung gian của bước chuốt văn.
- `claims-*.txt`, `sources.json`, `stale.json`, `es.json`, `out.html`: dữ liệu trung gian khi dựng claim, nguồn, bản đồ lỗi thời và trang HTML.
- `agoda/`: văn bản trích từ thỏa thuận affiliate Agoda v2023 và tài liệu Agoda Lite API, dùng để kiểm chứng claim. Bản quyền thuộc Agoda.
- `nd04/`: văn bản trích từ Nghị định 04/2021 (quảng cáo giáo dục), dùng để kiểm chứng claim.
- `ins.txt`: văn bản trích từ Luật Kinh doanh bảo hiểm (bản hợp nhất), dùng để kiểm chứng claim về bảo hiểm.
