# Quy ước vẽ màn CMS — mockups/mualavui-cms.html

File sống được DỰNG bằng script, không sửa tay: `node .working/parts/build-cms.js` (chạy trong thư mục `.working/parts`).
Script gộp: `<head>` + CSS chung + sprite icon (chép từ file app Thành viên) + `cms.css` + mọi file `cms-screens*.js` (sắp theo `.working/cms-manifest.md`).
Màn mẫu đã duyệt (người dùng "rất hài lòng"), mở `cms-screens.js` và chép cách làm: **Q02, P02, P03, N05**.

## 1. Bạn nộp gì
Một file `cms-screens-<nhóm>.js` của riêng bạn, cùng dạng với `cms-screens.js`:
```js
module.exports = ({ I, frame, screen, chip }) => {
  const out = [];
  out.push({ id: 'P05', html: screen('P05', 'Tiêu đề màn', 'FR-xx, UJ-x', 'Ghi chú 1–2 câu cho người duyệt.',
    frame({ cap: ['MT·a', 'Mô tả khung'], url: 'chi-tra/lo/LCT-2612-01', role: 'OW', active: 'P05',
            crumbs: ['Chi trả', 'Lô chi trả', 'LCT-2612-01'], body: `<div class="cbd">…</div>` })
    + frame({ cap: ['MT·b', 'Trạng thái khác'], … }),
    /* css tùy chọn: mọi bộ chọn bắt đầu bằng #P05 */ '') });
  return out;
};
```
- `I('tên')` = icon sprite (danh sách ở mục 5). `I('x','s16')` cỡ 16.
- `chip('shopee'|'lazada'|'tiktok')` = huy hiệu sàn (chữ trên màu sàn, KHÔNG logo). Nhà bán trực tiếp: `<span class="chip mk-direct">Trà Mộc An</span>`.
- `frame({... id})`: `id` tùy chọn cho `.desk-wrap` (để link tới khung cụ thể, vd `P06-sai-ten`).
- `role`: OW Owner · KT Kế toán · AV Admin vận hành · BT Biên tập viên · QC Quản lý chính sách · CS CSKH · RR Kiểm soát rủi ro · NB Quản lý Nhà bán trực tiếp · CN Kế toán công nợ · SA Super Admin · XB Người xem báo cáo. Menu trái tự dựng theo vai trò (`cms-shell.js`); `active` = mã màn sáng trên menu (phải là mã có trong menu của vai trò đó, xem `cms-shell.js`).
- KHÔNG sửa `cms.css`, `cms-shell.js`, `build-cms.js`, `cms-screens.js` hay file của người khác. Cần CSS mới → tham số `css` của `screen()`, mọi bộ chọn bắt đầu `#MÃ`. Không tạo màu mới: dùng `var(--…)`.
- Mỗi trạng thái thay thế = 1 khung riêng đầy đủ (caption MT·a, MT·b…). CẤM ghép nhiều trạng thái thay thế cạnh nhau trong 1 khung. Hộp thoại/menu mở = khung riêng có `.dscrim` + `.dlg` (hoặc `.cpop` neo) đè lên trang cha.
- Mục tiêu: 1–3 khung mỗi màn, mỗi khung cao ≲ 1300px.

## 2. Bố cục trang (bên trong `body` của frame)
```html
<div class="cbd">                                   <!-- lề 24/32, các khối cách 16 -->
  <div class="pg-h"><div class="t"><h1>Tiêu đề <span class="cst wait">{icon}Chờ duyệt</span></h1>
     <p class="sub"><span>{icon}meta</span><span class="claim me">{i-hand}Bạn đang xử lý · nhận 09:14</span></p></div>
     <div class="acts"><a class="btn sec">…</a><a class="btn">…</a></div></div>
  <div class="flow">…</div>                         <!-- dải "ai làm bước nào" cho mọi luồng tiền / duyệt -->
  <nav class="utabs"><a class="on">Mới <span class="n">298</span></a>…</nav>
  <div class="fbar"><span class="fsrch">{search}…</span><span class="fsel"><small>Nhãn</small>Giá trị{chev-d}</span>(.fsel.on khi đang lọc)<span class="sp"></span><span class="cnt">…</span></div>
  <section class="pn"><div class="pn-h"><h2>Khối</h2><span class="sp"></span><a class="more">Xem</a></div><div class="pn-b">…</div><div class="pn-f">…</div></section>
  <div class="g-2-1"> trái 1fr + phải 380 </div> · <div class="g-2"> 2 cột đều </div> · <div class="col"> cột dọc cách 16 </div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)"><div class="kpi"><span class="l">Nhãn</span><div class="v">186.420.000đ</div><div class="d">phụ</div></div></div>
</div>
<div class="abar"><span class="note">{lock}Hệ quả tách quyền</span><a class="btn danger">Từ chối…</a><a class="btn sec">…</a><a class="btn">Hành động chính</a></div>  <!-- đặt SAU .cbd, cho trang chi tiết có quyết định -->
```
- Bảng: `<table class="tb"><thead><tr><th>…</th><th class="r">Số tiền</th></tr></thead><tbody><tr class="sel|busy|tot">…</tr></tbody></table>` trong `.pn`. Ô 2 dòng: `<span class="nm">Tên</span><span class="s2">phụ</span>`. Link: `a.lk`. Mã: `.mono`. Không xuống dòng: `.nw`. Cột co: `th.w0/td.w0`. Ô chọn: `<span class="cbx on">{tick}</span>` / `.cbx.mid` / `.cbx`. Độ rộng nội dung chỉ ~1128px: tối đa ~8 cột; gộp thông tin phụ vào dòng `s2` thay vì thêm cột.
- Trạng thái (LUÔN chữ + icon): `.cst.wait` {clock} · `.cst.ok` {check} · `.cst.info` · `.cst.bad` {x} · `.cst.pri` · `.cst` xám. Cờ/nhãn trong bảng: `.flgs > .flg(.w|.d){icon}chữ`.
- Nhận việc (NFR-15, chỉ hàng đợi chi trả, Khiếu nại, Bài đăng): `.claim.me` (bạn) / `.claim` {lock} "Minh Anh · 09:02" + `tr.busy`.
- Dải tách quyền: `.flow > .s(.done|.now)` mỗi bước `<span class="ic">{tick}|2</span><b>Bước · Người</b><small>Vai trò · thời điểm</small>`.
- Ghi chú: `.cn` (xanh thông tin) `.cn.w` `.cn.d` `.cn.ok` = `{icon}<div class="t"><b>…</b> …</div>[nút]`. Danh sách kiểm: `ul.chk2 > li(.w|.d){icon}<span>…<small>…</small></span>`. Cảnh báo: `.arow(.d|.i)`. Hàng đợi: `a.qrow`. Mốc thời gian ngang: `.tl > .p(.done|.now)`.
- Khóa–giá trị: `<dl class="kv"><dt>…</dt><dd>…</dd><hr></dl>`, `.big` số lớn.
- Nhập: `.cfld > label + .cin(.focus|.ok|.err)(icon + .tx | .ph2) + .h(.ok|.err)`. Chọn đoạn: `.seg2 > span(.on)`. Công tắc: `.tgl` / `.tgl.off` (CSS chung). Nút: `.btn` / `.btn.sec` / `.btn.danger` / `.btn.txt` / `.btn.sm` / `.btn.lock` (khóa do tách quyền — LUÔN kèm lý do ngay cạnh hoặc trong `.abar .note`). Phím tắt `kbd`.
- Hộp thoại: `<div class="dscrim"></div><div class="dlg">` (rộng 520, `.dlg.wide` 720) với `<div class="dlg-h"><h2>{icon}Tiêu đề</h2><a class="icbtn" aria-label="Đóng">{close}</a></div>` + nội dung + `.btns2` canh phải. Đặt cuối `body` của frame (sau `.abar` nếu có). Menu neo: `<div class="cpop" style="top:…px;left:…px;width:…px">`.
- Ảnh sản phẩm: `<div class="ph" style="width:56px;height:56px">{img}<i class="im" role="img" aria-label="…" style="background-image:url('…')"></i></div>`. Chỉ dùng ảnh đã kiểm 200 (danh sách mục 7 của `.working/parts/CONVENTIONS.md` + robot hút bụi `https://images.unsplash.com/photo-1558317374-067fb5f30001?w=…&h=…&fit=crop&auto=format&q=70`).

## 3. Quy tắc nội dung
- **Owner có TOÀN QUYỀN** (quyết định 02/12, khác PRD §4.2).
- **Quyền duyệt không gắn cứng với Owner**: mỗi loại duyệt (Lô chi trả, Chính sách, Chính sách thuế/phí, cấu hình tài chính, Điều chỉnh vượt ngưỡng, Xóa nợ, khóa vĩnh viễn, mở Nhà bán, Giao dịch bù trừ, Hạn mức công nợ…) là một Quyền gán được cho vai trò bất kỳ; mặc định Owner có. Ghi trên màn: "Người có Quyền duyệt Lô", không ghi "chỉ Owner". Ví dụ người duyệt trong mock vẫn có thể là Phong (Owner).
- Tách quyền theo TÀI KHOẢN, giữ nguyên: một tài khoản không làm hai bước liên tiếp của cùng yêu cầu chi trả; người đề xuất không duyệt đề xuất của mình; người đã sửa Bài đăng không duyệt bài; người tải file không duyệt file; không thao tác tài chính với Thành viên/Nhà bán/Sale liên quan tới mình. Màn phải cho thấy điều này (dải `.flow`, nút `.btn.lock` + lý do).
- Kênh nhận cảnh báo của tài khoản quản trị: trong CMS (chuông), email, Telegram (màn Q06).
- Ít chữ: tiêu đề màn ≤5 từ, nút 1–3 từ, ghi chú ≤1 dòng. Không câu mô tả dài dưới tiêu đề.
- TỪ CẤM trong giao diện: "ví", "nạp" (trừ thuật ngữ Mạng trực tiếp "nạp tiền" vào Tài khoản trả trước — được dùng), "số dư ví", "rút tiền", "nhất", "rẻ nhất", "kịch sàn", "tốt nhất". Không có nút rút tiền. Cảnh báo AI về "nhất" thì diễn đạt gián tiếp ("câu so sánh giá chưa có tài liệu").
- Tiền: `1.290.000đ`; dấu trừ "−"; ngày `20/12`, `20/12/2026`; giờ `14:32`. Số canh phải, `tabular-nums`.
- Che dữ liệu: TK `Techcombank •••• 6789`; SĐT `09•• ••• 321`; CCCD/MST `••••••••1234`; nút "Xem đầy đủ" (eye) chỉ với vai trò có quyền, ghi "mỗi lần xem ghi Nhật ký". Người xem báo cáo không thấy dữ liệu cá nhân.
- Thuật ngữ PRD giữ nguyên (xem `.working/extract-cms.md` §5): Tài khoản quản trị, Lô chi trả, Kỳ chi trả, Yêu cầu chi trả, Bút toán, Điều chỉnh, Xóa nợ, Giao dịch bù trừ, Nhà bán trực tiếp, Tài khoản trả trước, Số dư trả trước, Chờ nhãn hàng thanh toán, Quyền hoàn tiền, Tỉ lệ chia, Kỳ hiệu lực, lớp nền / lớp theo kỳ…
- Nhãn bắt buộc Bài đăng: "Quảng cáo · Bài viết có link tiếp thị liên kết"; "Nội dung có hỗ trợ của AI".

## 4. Dữ liệu mẫu chung (giữ nhất quán)
- Người: Phong Trần (Owner), Hà Nguyễn (Kế toán), Minh Anh (Kiểm soát rủi ro, cũng là Kế toán thứ 2 trong hàng đợi), Khoa Lê (Admin vận hành), Ngọc Phạm (Biên tập viên, ngành Gia dụng), Quân Đỗ (Quản lý chính sách), Linh Vũ (CSKH), Tú Hoàng (Quản lý Nhà bán trực tiếp), Duyên Lê (Kế toán công nợ), Sơn Ngô (Super Admin).
- Kỳ chi trả tháng 12: chốt 15/12/2026 23:59, xác minh tới 17/12, duyệt Lô 18/12, chuyển 20/12, đối chiếu tới 27/12. 312 yêu cầu (Sổ hoàn tiền 289, Sổ hoa hồng sale 23), tổng thực chuyển 186.420.000đ. Lô `LCT-2612-01`.
- Thành viên Nguyễn Thị Lan: `YC-2612-00418`, 215.000đ, Techcombank •••• 6789, tên NGUYEN THI LAN. Ngoại lệ UJ-6: ngân hàng trả "NGUYEN VAN NAM" (dùng cho yêu cầu của Phạm Thu Hằng `YC-2612-00420`, TK VPBank •••• 5530) → Bị từ chối "Tên chủ tài khoản không khớp".
- Các yêu cầu khác trong P02 (`cms-screens.js`): Trần Minh Quang 1.240.000đ, Lê Hoàng Phúc 12.400.000đ (Sale cá nhân), Công ty TNHH Lá Xanh Media 3.600.000đ (Sale doanh nghiệp, cần hóa đơn đầu vào), Đỗ Mai Anh 52.000đ (cờ rủi ro), Trần Thảo Vy 260.000đ (Sale, 1 đơn đang tranh chấp)…
- Bài đăng UJ-5: `BD-1216-031` Robot hút bụi lau nhà VX-30, Shopee 2.490.000đ (−18%), Hoa hồng ước tính 25.000đ/đơn, hoàn 17.500đ, Giá sau hoàn 2.472.500đ, lý do gợi ý "lượng bán +240% trong 7 ngày", video shop Gia Dụng Xanh Official.
- Chính sách UJ-7: lớp nền Thời trang 70%, Shopee 65%; lớp theo kỳ 12.12: Shopee + Thời trang 80%, Kỳ hiệu lực 00:00 12/12 → trước 00:00 13/12; Thưởng khuyến mại +5.000đ/đơn. Dải tham chiếu 60–80%.
- Mạng trực tiếp UJ-9/10/11: Nhà bán trực tiếp "Trà Mộc An" (chị Mai, Haravan), đơn hộp trà 500.000đ, Hoa hồng gốc 50.000đ, phí dịch vụ 10.000đ, Tổng Nhà bán trả 60.000đ, Sale Vy nhận 50.000đ, Thời hạn khóa đơn 14 ngày, Mã sale VY50. Khác: Đặt Phòng Xanh, Học Anh Ngữ Online.
- Ngày "hôm nay" trong mock: 16/12/2026 (trừ khi màn cần ngày khác, vd chuyển khoản 20/12, 12.12 cho chính sách).

## 5. Icon có sẵn (`I('…')`)
home tag scale ledger user users grid menu back chev chev-d arrow up down ext swap more · link search close plus minus copy share filter sort edit trash download retry pin eye eye-off pause power logout · check tick x alert info help clock hourglass spin lock shield wifi-off flag · bank coin receipt percent cal store store-x bag box ticket gift star chart bell bell-down case plane bed book img camera qr · phone mail g chat msg send globe · doc search-doc id device sun moon palette flower · (CMS) cog inbox mega sliders history upload layers hand play sparkle.

## 6. Tự kiểm trước khi nộp
1. `node build-cms.js` chạy không lỗi.
2. Chụp màn: `node "C:/Users/Hung/AppData/Local/Temp/claude/90dc7756b4f15b4f/705632bf-41fc-4d96-9e39-a610768f55c2/scratchpad/final/pvc.js" P05:1300 P06:1300` → ảnh `cms-P05.png` cùng thư mục script; mở bằng Read để xem. Sửa tới khi không tràn ngang, không chữ chồng, bảng không vỡ cột.
3. Kiểm từ cấm bằng Node trên phần html của bạn.
4. Trả về: danh sách màn + khung đã vẽ, giả định mới bạn tự đặt (ghi rõ để đưa vào memlog), điểm PRD mơ hồ bạn gặp.

## 7. Bài học đợt 2 (đọc trước khi viết CSS riêng)
- Tên class TRÙNG CSS chung của app Thành viên, KHÔNG dùng làm class mới: `.sec .sh .bar .row .hist .opt .tm .st .lk .more .kv .pn .t .p .ic .rv .nm .sub .lb .hd .cap .med .ft .pg .lc .note .chip .tag .stt .card .rows .three .deal .sheet .grab`. Đặt tiền tố riêng cho màn (vd `#K04 .k4-rule`).
- Màn đã vẽ ở đợt 2 (mở file để chép, giữ dữ liệu khớp): `cms-screens.js` (Q02 P02 P03 N05), `cms-screens-q.js` (Q01 Q03 Q06 Z02), `cms-screens-n.js` (N01–N04 N06 N07), `cms-screens-p.js` (P01 P04–P08), `cms-screens-y.js` (Y01–Y05 Y07), `cms-screens-u.js` (U01–U03 O02 M06).
- `frame({ bare: true, … })` = khung không menu/thanh trên (đăng nhập).
- Chụp từng khung riêng: `node "C:/Users/Hung/AppData/Local/Temp/claude/90dc7756b4f15b4f/705632bf-41fc-4d96-9e39-a610768f55c2/scratchpad/final/pvf.js" K04:2:1400` (màn K04, khung thứ 2, cao 1400).
- Giả định đã chốt ở đợt 2 (giữ nhất quán): xem `.memlog.md` mục 95–104 (Owner toàn quyền; Quyền duyệt gán được; 3 kênh cảnh báo; quy tắc Lô, Bài đăng, Chính sách, Khiếu nại).
- Nhiều người dựng file cùng lúc: nếu ảnh chụp trống/lỗi, chạy lại `node build-cms.js` rồi chụp lại.
