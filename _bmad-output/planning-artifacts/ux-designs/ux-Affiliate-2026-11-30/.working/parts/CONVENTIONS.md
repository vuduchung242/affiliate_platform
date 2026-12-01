# Quy ước vẽ màn — mockups/mualavui-thanh-vien.html

Bản sống: 1 file, 1 `<style>`, 1 sprite icon. Màn mẫu đã vẽ đủ (dùng làm chuẩn chất lượng, mở file và chép): **H01, C01, C02, C03, C04, L01**.
Đọc `.memlog.md` trước (mục sau thắng mục trước). Không sửa `<style>` chung, sprite, sidebar hay màn của người khác.

## 1. Bạn chỉ sửa giữa 2 mốc của màn mình
```html
<!-- @screen D01 -->
<section class="scr" id="D01">
  <header class="scr-h"><span class="scr-id">D01</span><h2>Deal</h2><span class="scr-ref">FR-11–14, UJ-2</span><p class="scr-note">≤1 dòng ghi chú</p></header>
  <style>/* tùy chọn — MỌI bộ chọn bắt đầu bằng #D01 */ #D01 .x{…}</style>
  <div class="frames"> …các .fcol điện thoại… </div>
  <div class="frames"><div class="desk-wrap"><div class="desk"> …máy tính 1280 (chỉ màn [D])… </div></div></div>
</section>
<!-- /@screen D01 -->
```
Script ghép thay toàn bộ khối giữa `<!-- @screen ID -->` và `<!-- /@screen ID -->`. Giữ nguyên 2 mốc, `id`, mã màn. Nhật ký ở cuối nằm giữa `<!-- @log -->`…`<!-- /@log -->` (thêm 1 dòng `<tr><td>30/11/2026</td><td>D01</td><td>…</td></tr>` nếu được giao).
Thêm CSS: chỉ trong `<style>` của section, mọi bộ chọn có tiền tố `#ID` (vd `#D01 .flt-grid`). Không tạo token/màu mới — dùng `var(--…)`.
Link giữa màn: `href="#C01"`. Ảnh nhiều khung cùng màn: caption `<p class="fcap"><b>a</b>Tên trạng thái</p>`.

## 2. Khung điện thoại (390×844) — chép nguyên
```html
<div class="fcol"><div class="phone"><div class="screen">          <!-- thêm: nobar | buybar | mode-sale | th-dark -->
  <div class="scroll">
    <header class="mh glass"><div class="sb"><span>9:41</span><span class="ics"><i></i><i></i><i></i></span></div>
      <div class="mh-bar"><a class="icbtn" href="#H01" aria-label="Quay lại"><svg class="i" aria-hidden="true"><use href="#i-back"/></svg></a><h1>Tiêu đề ≤4 từ</h1><a class="mh-act" href="#">Sửa</a></div>
    </header>
    <div class="mc"> …nội dung, lề 16px… </div>
  </div>
  <nav class="tabs glass">…5 tab…</nav><span class="homebar"></span>
</div></div><p class="fcap"><b>a</b>…</p></div>
```
- Tab gốc (không nút quay lại): `<div class="mh-bar"><h1>Sổ hoàn tiền</h1><a class="icbtn">…</a></div>`. Màn đẩy vào: có `icbtn` back, ẩn tab bar → `.screen.nobar` (hoặc `.buybar` nếu có thanh mua).
- Header Trang chủ (wordmark + tiền Khả dụng + chuông + ô tìm): chép từ H01.
- Thanh tab Mua sắm (`.tabs`, 5): Trang chủ `i-home`→H01 · Deal `i-tag`→D01 · So sánh `i-scale`→S01 · Sổ hoàn tiền `i-ledger`→L01 · Tài khoản `i-user`→T01. Tab đang ở: `class="tab on" aria-current="page"`.
- Thanh tab Bán hàng: `.screen.mode-sale` + `<nav class="tabs t4 glass">` Sản phẩm `i-box`→B02 · Đơn `i-doc`→B04 · Sổ hoa hồng `i-ledger`→B05 · Tài khoản `i-user`→T01. Header thêm `<div class="modebar"><span class="modetag">{i-case}Bán hàng</span><a class="swback">{i-swap}Về Mua sắm</a></div>`; khối nhấn `.modecard`; nút `.btn.sale`.
- Cảnh đã cuộn: nhân bản điện thoại, thêm `style="margin-top:-600px"` vào khối đầu tiên SAU header.
- Không có header (A01 toàn màn): đặt `.sb` trực tiếp đầu `.scroll`.

## 3. Khung máy tính 1280 (chỉ màn [D]) — chép header từ H01/L01
`.desk` > `.chrome` (3 `.dot` + `.url`) > `header.dh.glass` (`.dh-row` + `nav.dnav`, mục đang ở `a.on`) > `.dbody` (lề 48). Tiêu đề trang `.dtitle > h1 + a.more`; tiêu đề khối `.dsh > h2 + a.more`. Lưới: `.dgrid4`, `.dgrid6`; bảng `.card.tbl` với `style="--cols:minmax(0,1fr) 120px 140px 180px"`, hàng `.tr` (đầu bảng `.tr.th`, cột số `.r`). Dải nhấn + link: `.dband` (C01), `.c-band` + `.pbar` (H01). Thẻ nổi chính `.card.float.hero`.

## 4. Thành phần (class → dùng khi nào)
- `.card` mặt thẻ trắng bo 16 · `.card.p` có đệm 16 · `.card.float` thẻ nổi có bóng · `.stack` dọc cách 12 · `.g2` lưới 2 cột · `.hs` cuộn ngang tràn lề · `.sh > h2 + a.more` tiêu đề khối di động · `.lh` nhãn nhóm nhỏ trên danh sách.
- Dòng danh sách: `.card.rows > a.row` = `.ic` (ô icon 40) hoặc `.ph` 40 + `.t` (`.nm` tên 1 dòng + `.sub` phụ 14px) + `.end` (`.amt` số tiền + `.stt`) hoặc `.rv` giá trị / `svg.chev`. `.row.s` thấp 56. Cột nhãn cố định: `.col1`.
- Trạng thái tiền LUÔN chữ + icon: `.stt.wait`{i-clock}Chờ duyệt · `.stt.appr`{i-hourglass}Chờ sàn trả · `.stt.ok`{i-check}Khả dụng · `.stt.paid`{i-bank}Đã chi 20/11 · `.stt.cancel`{i-x}Bị hủy.
- Nhãn nhỏ `.tag`: `.auto` (Tự động) · `.money` (Thấp hơn 27.000đ) · `.warn` · `.new` (Mới) · `.ad` (Được tài trợ) · `.lg` cao 28.
- Huy hiệu sàn = chữ trên nền màu sàn, KHÔNG logo: `.chip.mk-shopee` #D0341A · `.chip.mk-lazada` #0F146D · `.chip.mk-tiktok` #111 · `.chip.mk-direct` trung tính (Nhà bán trực tiếp). `.chip.lg` cao 32. Hàng "Hỗ trợ + chip": `.mkts`.
- Tiền: `.num` (số canh cột) · `.money` màu tiền hoàn · `.pct` "−19%" · `.tm` giờ lấy giá {i-clock}14:32 · `.cdown` đồng hồ đếm ngược · `.payl` dòng chi trả.
- Phép tính DỌC (di động): `.card.rcpt.num > .rr(.l + .v)`; dòng hoàn `.v.cb`; tổng `.rr.tot`; thưởng `.rr.bonus`; chú thích `p.cav` + `a.ii`. NGANG (máy tính): `.eqh` 5 cột `.l.c1/.c3/.c5` + `.v.c1 .op.c2 .v.cb.c3 .op.c4 .v.net.c5`. Mini trong thẻ: `.three > .r(.cb/.net)`.
- Thanh mua dính đáy (ẩn tab bar): `.screen.buybar` + `<div class="buy glass"><div class="bp num"><small>Giá sau hoàn</small><b>…</b></div><a class="btn lg">Mua trên Shopee</a></div>`; `.buy.one` 1 nút; `.buy.col` nút + `.quiet`.
- Nút: `.btn` chính · `.btn.sec` viền · `.btn.txt` chữ link · `.btn.danger` · `.btn.sale` · `.btn.dis` hoặc `[disabled]` · cỡ: `.lg` 48 chữ 16 (thanh mua, nút chính sheet/biểu mẫu) · mặc định 40 chữ 14 (trong thẻ, ô dán link, hàng) · `.sm` 32 chữ 13 · `.block` full · `.btns2` 2 nút ngang · `a.quiet` link phụ gạch chân · `a.retry` Thử lại · `a.more` Xem thêm/Xem tất cả · `.icbtn` nút icon 48 (`.badge` chấm đỏ).
- Ô nhập: `.fld > .flab + .in(.tx | .plh) + .fhint | .ferr`; trạng thái `.in.focus` `.in.err` `.in.ro`; OTP `.otp > span(.on)`; ô chọn `.chk > .box(.on)` (`.box.rad` = radio); dán link `.pbar` (máy tính) `.pbar.m` (di động); link trong header `.lnk`; tìm `.search`.
- Chọn: `.seg > span(.on)` (`.seg.inl` co theo chữ, `.seg.sale`) · công tắc `.tgl` / `.tgl.off` / `.tgl.lock` (không tắt được) · lọc ngang `.filt > span(.on)`.
- Sổ: `.card.nums3 > a(.l.wait|.l.ok + .v)`; máy tính `.nums3.lg`.
- Bottom sheet (chữ dài, tiết lộ dần): sau `.homebar` thêm `<div class="scrim"></div><div class="sheet" role="dialog" aria-label="…"><div class="grab"></div><h2>{icon}Tiêu đề</h2><ul><li><span class="lic">{icon}</span>1 dòng</li></ul><a class="btn lg block">…</a></div>`; số lớn `.sheet .big`.
- Khung xương `.sk` (đặt width/height inline) + `.loadrow` {i-spin .spin}Đang lấy giá…
- Rỗng/lỗi toàn màn: `.empty > .eic{icon} + h2 + nút`. Thông báo trong màn: `.notice` (.warn/.err/.ok) = icon + `.t` + nút. Toast: `.toast` trong `.screen` (tự tránh tab/thanh mua). Banner khuyến mại: `.banner > .bi + .t(b + span) + chev`.
- Thẻ: Deal `.deal` (`.deal-top` cao 32 + `.ph` + `h3` 2 dòng + [`.prog`/`.sold`/`.tm`] + `.three` + `.btn`); kết thúc `.deal.ended` + `.endtag`; sản phẩm dọc `.pcard`, ngang `.prow`; cửa hàng `.st > span.lgw (ảnh bìa tràn sát mép, bo 15, 2:1) > span.lgb (nhãn logo trắng góc dưới trái; cờ tắt: .lgb.off chỉ tên) + b.st-n 1 dòng + p.rate(.rl + .rv > b số 22 màu tiền + s mức cũ) + [p.st-m(.boost + .left)] + [p.note]`; máy tính khối Đang tăng `.st.dk-boost > .lgw 220 tràn mép trái + .t`; lối tắt `.sct > .ic` (`.sct.all` Xem tất cả, `.tag.new` Mới) trong `.hs.sc` hoặc `.grid4`/`.dsc`.
- Ảnh (không JS): `<div class="ph" style="width:88px;height:88px"><svg class="i"…><use href="#i-img"/></svg><i class="im" role="img" aria-label="Mô tả" style="background-image:url('…')"></i></div>` — ảnh lỗi/offline vẫn còn ô xám + icon. `.ph.big` bo 16, `.ph.sm` icon nhỏ. Logo có ảnh: `.logo.lp > i.im + span` (chỉ còn ở R02; thẻ cửa hàng KHÔNG dùng ảnh bìa).
- Biểu đồ giá: chép SVG `.hchart` + `.hstats`/`.mstats` + `.sw.now/.min/.avg` từ C01.
- Chủ đề: thêm class lên `.screen`/`.desk`: `th-dark`, `th-qk` (2/9), `th-ng` (20/11), `th-tet`; vạch trang trí `.stripe`. Không dùng `--deco-*` làm màu chữ.

## 5. Icon — `<svg class="i" aria-hidden="true"><use href="#i-ID"/></svg>` (20px; `.s16` `.s24`; nét 1.5, viewBox 24)
home tag scale ledger user users grid menu back chev chev-d arrow up down ext swap more · link search close plus minus copy share filter sort edit trash download retry pin eye eye-off pause power logout · check tick x alert info help clock hourglass spin lock shield wifi-off flag · bank coin receipt percent cal store store-x bag box ticket gift star chart bell bell-down case plane bed book img camera qr · phone mail g (chữ G chung, KHÔNG logo Google) chat (Zalo/Messenger chung) msg send (Telegram chung) globe (Web Push) · doc search-doc id device sun moon palette flower.
Thiếu icon? Vẽ inline `<svg class="i" viewBox="0 0 24 24">…</svg>` trong section của bạn, nét 1.5, ghi vào ghi chú bàn giao để gộp vào sprite sau.

## 6. Quy tắc chữ & dữ liệu
- ÍT CHỮ: tiêu đề màn ≤4 từ; nút 1–3 từ; dòng = tên + số tiền + trạng thái; thẻ giải thích ≤1 câu; chữ dài → ⓘ (`a.ii`) hoặc "Chi tiết" mở bottom sheet. Không câu mô tả dưới tiêu đề.
- CẤM (mọi nơi trong khung): "ví", "nạp", "rút tiền", "nhất", "rẻ nhất", "kịch sàn", "tốt nhất". Dùng "Thấp hơn 27.000đ", "Thấp/Cao/Trung bình" (+ phạm vi, thời điểm).
- KHÔNG có nút rút/nhận tiền ở bất kỳ đâu: chi trả tự động ngày 20 → dòng `<b>20/12</b> · 215.000đ → •••• 6789` + `.tag.auto` Tự động.
- Tiền: `1.290.000đ` (dấu chấm, chữ đ dính, không số lẻ, hoàn tiền làm tròn 100đ). Dấu trừ thật "−". Ngày `20/12`, `20/12/2026`; giờ `14:32`.
- Che dữ liệu: tài khoản `•••• 6789`, SĐT `09•• ••• 321`, CCCD/MST `••••••••1234`, tên bạn được giới thiệu `Mi***h`.
- Thuật ngữ PRD giữ nguyên: Hoàn tiền dự kiến, Giá bán, Giá sau hoàn, Sổ hoàn tiền, Chờ duyệt, Khả dụng, Đã chi, Kỳ chi trả, Yêu cầu chi trả, Tài khoản nhận tiền, Cảnh báo giá, Thưởng giới thiệu, Thưởng khuyến mại, Link sale, Mã sale, Sổ hoa hồng sale, Số định danh.
- Nhãn bắt buộc: "Được tài trợ" (sản phẩm trả phí hiển thị); "Quảng cáo · Bài viết có link tiếp thị liên kết"; "Nội dung có hỗ trợ của AI". Cảnh báo Chương trình hiện NGAY trước khi đi tới Nhà bán (sheet C04).
- Thân chữ ≥16px (phụ 14, nhãn tab/chip 13); nút cao 48/40/32 (vùng chạm ≥44 tính cả lề quanh nút, không phóng to nút để đạt); bo: ô/nút 12, thẻ 16; lưới 4px; kính mờ chỉ header + tab bar/thanh mua.
- Thẻ trong cùng hàng phải thẳng: hàng nhãn cao cố định, ảnh cùng chỗ, tên 2 dòng, khối giá + nút dính đáy (`.three{margin-top:auto}` đã có).
- Kiểm từ cấm bằng Node (Python hỏng trong shell này).

## 7. Ảnh stock đã kiểm tra (HTTP 200, 30/11) — đổi w/h theo khung ×2
Unsplash `https://images.unsplash.com/<ID>?w=560&h=280&fit=crop&auto=format&q=70`:
- photo-1765153155226-f617921051b3 máy lọc không khí (thêm `&crop=right`)
- photo-1760708825913-65a50b3dc39b sạc dự phòng · photo-1505740420928-5e560c06d30e tai nghe
- photo-1595044426077-d36d9236d54a bàn phím cơ · photo-1563822249366-3efb23b8e0c9 trà khô
- photo-1586595276832-b6840c79bdfc Đà Lạt (du lịch/khách sạn) · photo-1501504905252-473c47e087f8 laptop + sổ (giáo dục)
- photo-1760565030346-4b947220fe3a tay cầm túi mua sắm (banner)
Pexels `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=528&h=528&fit=crop`:
- 35285814 nồi chiên không dầu · 31651860 hộp quà trà ô long
Ảnh mới: chỉ Unsplash/Pexels, phải curl ra 200 trước khi dùng.

## 8. Dữ liệu mẫu dùng chung (giữ nhất quán giữa các màn)
Thành viên "Trần Thảo Vy" (avatar "V"), SĐT `09•• ••• 321`, Vietcombank `•••• 6789`. Sổ: Chờ duyệt 342.000đ · Khả dụng 215.000đ · Đã chi 1.180.000đ; Kỳ chi trả tới 20/12 (chốt 15/12); ngưỡng 50.000đ (Sale 200.000đ). Sản phẩm chính: Nồi chiên không dầu 5,5L — Shopee — 1.290.000đ − 18.000đ = 1.272.000đ; Lazada 1.245.000đ sau hoàn. Mã sale `VY50`. Nhà bán trực tiếp: Trà Mộc An, Đặt Phòng Xanh, Học Anh Ngữ Online.

## 9. BẢN MÁY TÍNH CHO MỌI MÀN (01/12) — đọc kỹ mục này
Người dùng yêu cầu: mỗi màn di động phải có màn tương ứng trên web máy tính 1280. Màn mẫu máy tính đã có: **H01, C01, D01, S01, R02, L01** (mở file, tìm `class="desk"` trong các màn này để chép header & cách dàn). CSS dùng chung mới (mục "4b" trong `<style>`, đã có sẵn): `.dback .dsplit .dside .daside .dcol .dscrim .dlg(.wide) .dlg-h .ddrawer .dpop .dauth .dgrid2 .dgrid3 .dbody.narrow .dbody.tall .fcap.dcap`.

### Định dạng nộp (fragment)
Bạn KHÔNG sửa file sống. Viết file fragment, mỗi màn 1 khối:
```html
<!-- @desk T02 -->
<style>#T02 .dk-x{…}</style>                        <!-- tùy chọn, mọi bộ chọn bắt đầu bằng #T02 -->
<div class="frames"><p class="fcap dcap"><b>MT·a</b>Máy tính · Xem tài khoản</p></div>
<div class="frames"><div class="desk-wrap"><div class="desk"> … </div></div></div>
<!-- (tùy chọn) khung thứ 2: MT·b -->
<!-- /@desk T02 -->
```
Script `node .working/parts/merge-desk.js <living> <out> <fragment>` chèn khối vào cuối section của màn. Để xem thử: ghép ra file tạm trong scratchpad rồi chụp bằng Chrome headless (`"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --virtual-time-budget=6000 --window-size=1400,1200 --screenshot=out.png file:///…#T02` — nếu ảnh trắng vì có #anchor, chụp file tạm chỉ chứa màn đó: không cần, cứ xem bằng Read ảnh). Mẹo: tạo file xem thử bằng cách cắt `<head>`+`<style>`+sprite của file sống rồi ghép đúng các section của bạn.

### Quy tắc chuyển di động → máy tính
- **Khung**: `.desk` > `.chrome` (url `mualavui.vn/…` tiếng Việt không dấu) > `header.dh.glass` (chép NGUYÊN header của L01 máy tính: wordmark, ô tìm, công tắc Mua sắm/Bán hàng `.dseg`, Mời bạn bè, ô Khả dụng 215.000đ, avatar V; `nav.dnav` 5 mục + "Tất cả tính năng") > `.dbody`. Mục `.dnav` đang ở = tab cha của màn (vd T02 → Tài khoản `a.on`).
- **Màn đẩy vào** (di động có nút back): giữ header đầy đủ; đầu `.dbody` có `<a class="dback" href="#CHA">{i-back}Tên màn cha</a>` rồi `.dtitle`.
- **Bottom sheet → hộp thoại** `.dscrim` + `.dlg` (rộng 520, `.wide` 720), vẽ trang cha phía dưới (có thể rút gọn: header + 1–2 khối). Trong `.dlg`: `<div class="dlg-h"><h2>{icon}Tiêu đề</h2><a class="icbtn" href="#…" aria-label="Đóng">{i-close}</a></div>` + nội dung; nút cuối `.btns2` canh phải, KHÔNG `.block`. **Bộ lọc → ngăn kéo phải** `.ddrawer` (+ `.dscrim`), nút ở `.foot`.
- **Danh sách** (hàng `.rows` trên di động) → bảng `.card.tbl` (`style="--cols:…"`, hàng `.tr`, đầu `.tr.th`, cột số `.r`) hoặc lưới `.dgrid3/.dgrid4`. Chi tiết + tóm tắt → `.daside` (nội dung trái, cột phải 360 chứa thẻ tóm tắt/hành động).
- **Biểu mẫu đơn** (khai TK, đăng ký Sale, khai Số định danh, tạo khiếu nại) → `.dbody.narrow` (cột 784 giữa) hoặc `.daside` (form trái, giải thích ngắn phải). Ô nhập đặt 2 cột `.dgrid2` khi hợp lý. Nút chính canh trái/phải theo form, rộng theo chữ, không full.
- **Tài khoản (T01–T09)** → `.dsplit`: trái `nav.dside` (Tổng quan→T01, Tài khoản nhận tiền→T02, Thông báo→T03, Kênh thông báo→T04, Giao diện→T05, Khiếu nại→T06, Hồ sơ & dữ liệu→T07, Trợ giúp→T08; `<hr>`; Giới thiệu bạn bè→G01, Bán hàng→B01; `<hr>`; Đăng xuất), mục đang ở `a.on`; phải: nội dung. Chép đúng danh sách này cho mọi màn T.
- **Đăng nhập (A01–A03)** → `.dauth`: KHÔNG `.dnav`; header chỉ wordmark; nửa trái `.art` (1 câu giá trị + ảnh/minh họa từ ảnh stock + chip sàn Shopee/Lazada/TikTok Shop), nửa phải `.form`.
- **Khách chưa đăng nhập** (H02, G02 khi khách…): trong `.dh-row` thay `.invite .pill .ava` bằng `<div class="dlogin"><a class="btn sec" href="#A01">Đăng nhập</a><a class="btn" href="#A01">Đăng ký</a></div>`.
- **Bán hàng (B01–B07)** → `<div class="desk mode-sale">`; header:
  `.dh-row`: wordmark + `<span class="modetag">{i-case}Bán hàng</span>` + `.sp` + `<div class="seg dseg sale"><span>{i-bag}Mua sắm</span><span class="on">{i-case}Bán hàng</span></div>` + `<a class="pill num" href="#B05"><small>Khả dụng</small><b>260.000đ</b></a>` + `.ava` V;
  `nav.dnav`: Sản phẩm `i-box`→B02 · Đơn `i-doc`→B04 · Sổ hoa hồng `i-ledger`→B05 · Tài khoản `i-user`→T01 · `.sp` · `<a href="#H01">{i-swap}Về Mua sắm</a>`. Màu nhấn `var(--mode)`, nút `.btn.sale`. Số Sổ hoa hồng: Chờ duyệt 150.000đ · Khả dụng 260.000đ · Đã chi 1.450.000đ (giữ đúng như B05 di động).
- **Thứ chỉ có trên điện thoại** đổi cho đúng máy tính: thanh mua dính đáy → nút trong cột phải; toast → góc dưới phải (`.desk .toast` đã có); "Thêm vào màn hình chính" → nút cài trên thanh địa chỉ Chrome + hộp thoại cài; chia sẻ Zalo/Messenger → nút sao chép + QR; tìm kiếm → `.dpop` thả xuống dưới ô tìm header.
- **Màn nhiều trạng thái** (C02, L06, X02, B01…): mỗi màn TỐI ĐA 2 khung máy tính (3 nếu thật cần). Trạng thái phụ có thể vẽ gọn: 1 khung chính + 1 khung ghép các `.notice`/`.empty` cạnh nhau trong `.dgrid2`. Giữ tổng chiều cao mỗi khung ≲ 1100px.
- Dùng cùng dữ liệu, cùng câu chữ như bản di động của màn đó (đọc kỹ section màn trong file sống trước khi vẽ). Không thêm tính năng mới. Mọi quy tắc mục 6 (ít chữ, từ cấm, che dữ liệu "Mi***h", không nút rút tiền, nhãn bắt buộc) giữ nguyên.
- Màn rộng 1280 thì dùng rộng: tránh 1 cột hẹp lẻ loi giữa nền trống, trừ biểu mẫu `.narrow`.

## 10. KHÔNG GHÉP TRẠNG THÁI (01/12, người dùng phản đối)
Mỗi khung máy tính là MỘT trang thật người dùng sẽ thấy. CẤM đặt 2–4 trạng thái thay thế nhau cạnh nhau trong cùng một `.desk` (kiểu `.dgrid2/.dgrid3` chứa "Sai mã | Hết giờ | Tạm khóa"). Trạng thái thay thế → mỗi trạng thái 1 khung `.desk` đầy đủ (header + bố cục y như khung chính, chỉ phần thay đổi khác đi), caption riêng `MT·b`, `MT·c`… Không giới hạn số khung cho trường hợp này. Chỉ được chung khung khi các thứ thật sự xuất hiện CÙNG LÚC trên một trang.

## 11. Chọn Lĩnh vực (từ 01/12)
- Lĩnh vực do CMS khai (FR-84), số lượng không cố định → KHÔNG dùng .seg chia đều.
- Điện thoại: `.lvw > nav.lvr` (chip chữ, cuộn ngang, chip đang chọn `.on`) + `.lv-all > a` nút lưới ghim phải → sheet "Chọn lĩnh vực" với `.lvg` (lưới 2 cột: icon + tên + "N nơi bán").
- Máy tính: cùng markup trong `.desk` → 5 chip có icon + "Tất cả lĩnh vực ⌄" mở `.dpop.lvp` chứa `.lvg`.
- Trong bộ lọc (sheet/ngăn kéo): `.lvr.wrap` (xuống dòng, có icon); chế độ Bán hàng thêm `.sale`.
- Lĩnh vực ví dụ ngoài PRD (Phần mềm, Vé sự kiện, Ăn uống, Viễn thông) chỉ để thấy cách co giãn.
- Công tắc `.tgl`: mặc định 44×26 (hàng cài đặt); `.tgl.sm` 36×20 trong thanh công cụ cạnh nhãn 14px.
- Tên sản phẩm lấy từ sàn (thường 80–120 ký tự): trong danh sách luôn kẹp 2 dòng, KHÔNG đặt chung hàng với chip sàn/giờ; sàn · Shop · giờ xuống dòng phụ. Tên đủ chỉ ở Màn Hoàn tiền. Mock dùng tên dài thật để thử. Khi gộp nhóm: tiêu đề = tên chuẩn của Nhóm sản phẩm tương đương.
- Thẻ cửa hàng: ảnh bìa (ảnh thật theo ngành của cửa hàng) tràn sát mép trên/trái/phải, bo đủ 4 góc 15, tỉ lệ 2:1, logo trong nhãn trắng góc dưới trái; KHÔNG dải màu kín bề ngang (giống nút). Mức hoàn là số chính 22px màu tiền. Máy tính: lưới cửa hàng 5 cột (.dgrid5), không 6.
- Logo cửa hàng theo cờ "được phép dùng logo" (FR-80): bật → logo thật trong .lgb (mẫu: Shopee dùng logo Wikimedia, cửa hàng hư cấu dùng logo giả lập); tắt → .lgb.off tên chữ. Lazada mặc định TẮT (khoản 59). Ảnh bìa + logo do Nhà bán tải lên CMS.
- Logo thương hiệu: nguyên bố cục logo khách gửi (gốc `mockups/assets/mualavui-logo-goc.jpg`); dùng `assets/mualavui-logo.png` = gốc bỏ nền trắng + bớt lề, KHÔNG cắt/tách/ghép. Cỡ: header 52 (điện thoại) / 60 (máy tính), A01 88 (gọn 64), luôn căn giữa, icon app vừa khít ô (`.mk > img`, `img.bmk`). Cần logo ngang / icon vuông thì xin file chính thức.

## 12. TRẠNG THÁI MỞ: ⓘ VÀ Ô CHỌN SỔ RA (01/12)
Người dùng yêu cầu: mọi nút ⓘ và mọi ô chọn / nút có mũi tên ▾ / hàng có › đang trỏ vào chỗ trống phải có màn "đã mở" vẽ chi tiết, cả điện thoại lẫn máy tính, để giai đoạn code không phải thiết kế thêm. CSS dùng chung mới: mục **4d** trong `<style>` (đọc trước khi vẽ): `.sheet.tall/.mid .sh-h .sbody .sfoot .ssearch p.lead p.fine` · `.opts .og .opt(.on/.dis) .box(.rad) .tick .n .lg36` (+ `.opts.sale`) · `.in.open .ddsel(.on/.open) .srt.open` · `.dmenu(.wide/.auto) .foot .mh` · `.dtip` (mũi neo `--ax`) · `.cal(.two/.sm) .cm .wk .dd span(.o/.dis/.td/.in/.rs/.re/.sel)>i` · `.qr8` · `.stp .strow` · `.rng .fill .th .rngin` · `.doc .dmeta .chg .hl .toc .kv` · `.handoff .hrow .hlogo .dots .tk`.

### Chọn kiểu theo loại
| Kích hoạt | Điện thoại | Máy tính |
|---|---|---|
| ⓘ ngắn (≤3 câu, không có nút) | `.sheet` thường: h2 icon + `p.lead` hoặc `ul>li` 2–4 dòng + nút `Đã hiểu` | `.dtip` neo ngay dưới/cạnh ⓘ (không phủ mờ), `--ax` chỉ mũi về ⓘ |
| ⓘ dài (bảng, ví dụ số, nhiều mục) | `.sheet` (hoặc `.sheet.mid`) | `.dscrim` + `.dlg` (như C03) |
| Ô chọn ít mục (≤7, không tìm) | `.sheet` + `.sh-h` + `.opts` radio; chọn xong là đóng (không cần nút) | `.dmenu` neo ngay dưới ô (ô ở trạng thái `.open`), KHÔNG phủ mờ |
| Ô chọn nhiều mục / có tìm (ngân hàng, đơn, Nhà bán) | `.sheet.tall` + `.ssearch` + `.opts` (nhóm `.og` "Hay dùng"/"Tất cả") | `.dmenu.wide` có `.ssearch` + danh sách cuộn |
| Chọn nhiều (lọc Ngành hàng, Nhà bán) | `.sheet.tall` + `.opts` checkbox + `.sfoot` [Xóa chọn] [Xem N kết quả] | `.dmenu` checkbox + `.foot` [Xóa] [Áp dụng] |
| Ngày / khoảng ngày | `.sheet.tall` + `.qr8` lối tắt (7 ngày, 30 ngày, Tháng này…) + `.cal` + `.sfoot` | `.dmenu.wide` hoặc `.dmenu.auto` chứa `.cal.two.sm` + `.qr8` bên trái + `.foot` |
| Số lượng (khách, phòng) | `.sheet` + `.strow` + `.stp` | `.dmenu` + `.strow` + `.stp` |
| Khoảng giá | trong sheet lọc: `.rng` + `.rngin` (2 ô `.in`) + `.qr8` mốc nhanh | `.dmenu` cùng thành phần |
| Hàng › mở văn bản (Điều khoản, Chính sách, trang tĩnh) | màn đẩy vào `.screen.nobar` + `.doc` | `.dbody` 2 cột: `.toc` trái 240 + `.doc` phải (đọc ≤ 720) |
| Nút đi sang Nhà bán / Mở link gốc | KHÔNG có trang trung gian (FR-9: chỉ 302 phía máy chủ). Bấm là mở thẳng app/web Nhà bán; vẽ màn `.handoff` "Đã mở Shopee" = trạng thái Mualavui khi người dùng QUAY LẠI (nút Mở lại, Về Màn Hoàn tiền). Mở link gốc không hoàn tiền: sheet xác nhận TRƯỚC khi bấm | Nhà bán mở ở tab mới; tab Mualavui hiện hộp thoại "Đã mở … ở tab mới" |

### Cách đặt khung mới
- Đặt TẤT CẢ khung mới của màn trong 1 khối ở cuối section (ngay trước `</section>`):
  `<!-- @open ID -->` … `<!-- /@open ID -->`. Bên trong: `<div class="frames">` chứa các `.fcol` điện thoại; sau đó mỗi khung máy tính theo mẫu `<div class="frames"><p class="fcap dcap"><b>MT·x</b>Máy tính · …</p></div><div class="frames"><div class="desk-wrap" id="…-mt"><div class="desk">…</div></div></div>`.
- Chữ caption NỐI TIẾP dãy chữ đang có của màn (khung cuối là `c` thì khung mới bắt đầu `d`; máy tính cuối `MT·c` thì mới là `MT·d`). Caption ghi rõ cái gì đang mở: `Bấm ⓘ cạnh "Khấu trừ thuế"`, `Mở ô Ngân hàng (tìm "tech")`.
- Gắn id cho khung mới: điện thoại `<div class="fcol" id="ID-tenngan">`, máy tính `<div class="desk-wrap" id="ID-tenngan-mt">` (tenngan không dấu, gạch nối, vd `L04-thue`, `A04-nganhang`). Id phải duy nhất toàn file.
- SỬA href của nút kích hoạt trong CÁC khung cũ của màn mình: điện thoại → `#ID-tenngan`, máy tính → `#ID-tenngan-mt`. Không sửa gì ngoài section của mình.
- Nền phía sau: chép NGUYÊN khung cha chứa nút kích hoạt (cùng dữ liệu), đặt nút ở trạng thái mở (`.in.open`, `.ddsel.open`, `.srt.open`) rồi thêm lớp mở. Sheet điện thoại: `.scrim` + `.sheet` ngay sau `.homebar`. Máy tính `.dmenu/.dtip`: đặt bên trong `.desk` (đã `position:relative`), toạ độ `style="top:…px;left:…px"` sao cho mép trên sát dưới ô kích hoạt 4–8px.
- Mỗi trạng thái mở có cả bản điện thoại và bản máy tính. Nhiều ⓘ cùng một màn: mỗi ⓘ 1 khung (không ghép 2 sheet trong 1 khung).
- CSS riêng nếu cần: trong `<style>` của section, mọi bộ chọn bắt đầu `#ID`. Không tạo màu mới. Không sửa CSS chung.

### Nội dung
- Nội dung THẬT, đúng PRD (đọc mục FR liên quan trong `_bmad-output/planning-artifacts/prds/prd-Affiliate-2026-11-17/prd.md`), đủ để lập trình viên code không phải hỏi: danh sách lựa chọn đầy đủ, thứ tự, mục đang chọn, số đếm, trạng thái rỗng khi tìm không thấy (vẽ thêm khung nếu đáng), nút xóa chọn.
- Vẫn giữ mục 6: ít chữ (tiêu đề ≤4 từ; mỗi dòng giải thích ≤ ~1 dòng; ⓘ tối đa 4 ý), từ cấm, che dữ liệu, thuật ngữ PRD, không nút rút tiền.
- Ngân hàng: tên chữ + chữ viết tắt trong ô `.lg36` nền trung tính `var(--field)` chữ `var(--ink)`, KHÔNG logo ngân hàng.
