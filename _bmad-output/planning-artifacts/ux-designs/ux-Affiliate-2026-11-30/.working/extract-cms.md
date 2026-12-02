# Trích xuất yêu cầu giao diện CMS nội bộ từ PRD

Nguồn: `prds/prd-Affiliate-2026-11-17/prd.md` (có thẩm quyền) và `addendum.md` (§A, §E, §F, §G.2, §I, §K.7–K.9). Trích ngày 2026-12-02. Bổ sung cho `extract-prd.md` mục 2.2 và 4(b): file này đi sâu hơn ở từng bề mặt, không chép lại phần tóm tắt.

Quy ước:
- `L123` = dòng trong prd.md. `Add §x` = addendum.
- ✔ có quyền · ◐ có điều kiện · — không có quyền.
- `[A]` = PRD ghi `[ASSUMPTION]`. "PRD không nói" = PRD không có thông tin, UX phải hỏi lại, không tự đặt.
- Viết tắt vai trò: **OW** Owner (Chủ hệ thống) · **SA** Super Admin · **AV** Admin vận hành · **BT** Biên tập viên · **KT** Kế toán / Đối soát · **QC** Quản lý chính sách · **CS** CSKH · **RR** Kiểm soát rủi ro · **XB** Người xem báo cáo · **NB** Quản lý Nhà bán trực tiếp · **CN** Kế toán công nợ.
- Nền tảng: CMS là web riêng, ưu tiên màn hình máy tính (§8, L3018); addendum gợi ý đường dẫn `/admin` hoặc `/cms` (Add §A L32). Giao diện tiếng Việt, tiền VND, múi giờ Asia/Ho_Chi_Minh (NFR-9, L2903–2906).

---

## 1. Vai trò, ma trận Quyền và tách quyền

### 1.1 Vai trò mặc định (§4.2, L405–417)

| Vai trò | Trách nhiệm chính | Ràng buộc ảnh hưởng UI |
|---|---|---|
| OW | Sở hữu TK affiliate và TK ngân hàng chi trả; phê duyệt Lô chi trả, Chính sách; xem toàn bộ báo cáo tài chính | Luôn ≥1 tài khoản giữ vai trò này; không tự xóa vai trò Owner của chính mình; chỉ Owner hiện tại gán/gỡ Owner (FR-59) |
| SA | Cấu hình hệ thống; Tài khoản quản trị & Vai trò (trừ Owner và Vai trò có Quyền tài chính); tích hợp, khóa API, Kênh MXH | `[A]` không có quyền phê duyệt chi trả |
| AV | Duyệt Bài đăng; Nhà bán, Lĩnh vực, Ngành hàng; Deal, Sản phẩm nổi bật, Voucher, banner, trang tĩnh; gỡ bài; Yêu cầu gỡ; khóa/mở Thành viên khi có cờ gian lận | Không duyệt bài mình đã sửa. Quyền "duyệt rút tiền" của plan đã chuyển sang KT xác minh → OW phê duyệt `[A]` (L409) |
| BT | Xem Sản phẩm xu hướng của Ngành phụ trách; soạn/sửa Bài đăng; đề xuất Deal, Sản phẩm nổi bật; soạn trang tĩnh | Không tự đăng, không tự duyệt; có thể là cộng tác viên ngoài (§13 Q14) |
| KT | Đối soát theo Sub_id; xác minh Yêu cầu chi trả; chuyển khoản và ghi mã GD; đề xuất Điều chỉnh; soạn Chính sách thuế; xuất báo cáo tài chính & thuế | Tài khoản đã xác minh không phê duyệt Lô chứa yêu cầu đó |
| QC `[A: vai trò mới]` | Soạn, mô phỏng, gửi duyệt Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu, Chính sách phí | Chỉ hiệu lực sau khi OW duyệt |
| CS `[A]` | Tra cứu Thành viên (**Tài khoản nhận tiền bị che**), xử lý Khiếu nại, đề xuất ghi nhận đơn thủ công, trả lời Thành viên | Không sửa Sổ hoàn tiền trực tiếp; mọi đề xuất qua KT |
| RR `[A]` | Xem cảnh báo gian lận, gắn/gỡ cờ, tạm khóa, đề xuất khóa vĩnh viễn (OW duyệt), cấu hình quy tắc | Có thể cùng người với KT; khi đó tài khoản đã gỡ cờ một Thành viên không xác minh Yêu cầu chi trả kế tiếp của Thành viên đó |
| XB | Chỉ xem dashboard và báo cáo, **đã ẩn dữ liệu cá nhân** | Cố vấn, nhà đầu tư |
| NB `[A]` | Sàng lọc, đề xuất mở Nhà bán trực tiếp; rà Chiến dịch; duyệt Hồ sơ Sale, gán Hạng sale; hỗ trợ Kiểm tra tích hợp; tranh chấp và Khiếu nại đơn Mạng trực tiếp; Khiếu nại của Nhà bán trực tiếp; đề xuất Giao dịch bù trừ; xác minh đổi TK nhận hoàn; gỡ Link sale | Không thao tác tiền Tài khoản trả trước hay hóa đơn; mở Nhà bán vẫn cần OW |
| CN `[A]` | Nhập sao kê TK nhận tiền nạp; khớp nạp/thanh toán; lập, gửi hóa đơn; theo dõi Phải thu Nhà bán trực tiếp; đề xuất Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền cho Nhà bán trực tiếp | Có thể cùng người với KT; không tự duyệt đề xuất của mình |

Vai trò tùy chỉnh (FR-61, L1838–1845): SA tạo từ danh mục Quyền; hệ thống **chặn** Vai trò vi phạm tách quyền (vd vừa xác minh vừa phê duyệt chi trả); "Phê duyệt Lô chi trả" và "Phê duyệt Chính sách" chỉ gán được cho Vai trò Owner `[A]`; Vai trò chứa Quyền tài chính chỉ OW tạo/sửa.
**Quyền tài chính** (§3 L376) = xác minh, phê duyệt, ghi nhận chi trả; duyệt Bút toán Điều chỉnh; duyệt thay đổi cấu hình tài chính; xem Tài khoản nhận tiền đầy đủ.

### 1.2 Ma trận Quyền mặc định (L419–466)

NB và CN không có Quyền nào ở bảng này `[A]` (L468).

| Quyền | OW | SA | AV | BT | KT | QC | CS | RR | XB |
|---|---|---|---|---|---|---|---|---|---|
| Quản lý Tài khoản quản trị & Vai trò (FR-59) | ✔ | ◐ trừ Owner và Vai trò có Quyền TC | | | | | | | |
| Gán/gỡ Owner; tạo/sửa Vai trò có Quyền TC | ✔ | | | | | | | | |
| Quản lý Lĩnh vực, Nhà bán, Chương trình, Ngành hàng (trừ Quyền hoàn tiền và trường cấu hình TC) | ✔ | ✔ | ✔ | | | | | | |
| Đặt Quyền hoàn tiền *Cấm* / trở lại *Cho phép* | ✔ | | ✔ | | | | | | |
| Chạy checklist mở, kiểm thử attribution; chỉ định Thành viên thấy bản Thử nghiệm nội bộ | ✔ | | ✔ | | | | | | |
| Duyệt sang *Đang mở* (kể cả Tạm dừng → Đang mở) | ✔ | | | | | | | | |
| Quản lý tích hợp, khóa API, Nguồn dữ liệu | | ✔ | | | | | | | |
| Bật Nguồn dữ liệu không chính thức (NFR-12) | ✔ | | | | | | | | |
| Đề xuất thay đổi cấu hình TC | | | ◐ ánh xạ trạng thái | | ◐ quy tắc hoa hồng, tỉ lệ nhập tay, Trần hoa hồng, Tỉ giá quy đổi, ngưỡng tự duyệt Điều chỉnh, lịch Kỳ chi trả, thời hạn thu hồi | ◐ quy tắc hoa hồng | | | |
| Duyệt thay đổi cấu hình TC | ◐ không duyệt đề xuất của chính TK mình | | | | | | | | |
| Bật/tắt Công tắc tính năng | ✔ | ✔ | | | | | | | |
| Cấu hình thời điểm khai Tài khoản nhận tiền (FR-2) | ✔ | | | | | | | | |
| Kết nối Kênh MXH | ✔ | ✔ | | | | | | | |
| Phân công Ngành phụ trách; chỉnh trọng số Điểm xu hướng | ✔ | | ✔ | | | | | | |
| Xem Sản phẩm xu hướng | ✔ | | ✔ | ◐ Ngành phụ trách | | | | | |
| Soạn Bài đăng | | | ✔ | ◐ Ngành phụ trách | | | | | |
| Duyệt / đăng / gỡ Bài đăng; bật A/B chế độ link | ✔ | | ◐ không duyệt bài mình đã sửa | | | | | | |
| Quản lý Deal, SP nổi bật, Voucher, banner, trang tĩnh | | | ✔ | ◐ đề xuất | | | | | |
| Cấu hình ngưỡng hiển thị và đăng bài (FR-12, 14, 43, 55, 79) | | | ✔ | | | | | | |
| Xác nhận, tách, gộp Nhóm SP tương đương | | | ✔ | | | | | | |
| Danh sách từ cấm và danh sách chặn (FR-64) | ✔ | | ◐ thêm mục; gỡ mục cần OW duyệt | | | | | | |
| Xử lý Yêu cầu gỡ | ✔ | | ✔ | | | | | | |
| Soạn Chính sách (trừ thuế) | ✔ | | | | | ✔ | | | |
| Phê duyệt Chính sách; Dừng khẩn cấp, Hủy lịch | ✔ | | | | | | | | |
| Xem Đơn ghi nhận & đối soát | ✔ | | | | ✔ | | ◐ theo Thành viên | ✔ | |
| Chạy lại đồng bộ đơn | | ✔ | | | ✔ | | | | |
| Tải lên / duyệt file đối soát | ◐ duyệt | | | | ◐ tải lên; duyệt file TK khác tải | | | | |
| Ghi tiền kênh đã trả cho Kỳ đối soát, đánh dấu đơn đã trả | ◐ xác nhận | | | | ◐ nhập | | | | |
| Xác minh Yêu cầu chi trả | | | | | ✔ | | | | |
| Phê duyệt Lô chi trả | ✔ | | | | | | | | |
| Ghi đã chuyển khoản; tải file CK và mã QR | ✔ | | | | ✔ | | | | |
| Xác nhận Chuyển thất bại, Bị hoàn trả, Sự cố chi trả | ✔ | | | | ◐ không phải TK đã ghi bước trước | | | | |
| Nhập sao kê, xử lý đối chiếu chi trả | ✔ | | | | ✔ | | | | |
| Đề xuất Bút toán Điều chỉnh / ghi nhận thủ công | | | | | ✔ | | ✔ | ✔ | |
| Duyệt Bút toán Điều chỉnh | ✔ | | | | ◐ dưới ngưỡng tự duyệt, không phải người đề xuất | | | | |
| Đề xuất / duyệt Xóa nợ | ◐ duyệt | | | | ◐ đề xuất | | | | |
| Xem Tài khoản nhận tiền đầy đủ | ✔ | | | | ◐ khi xử lý chi trả | | | | |
| Xử lý Khiếu nại | | | | | ✔ | | ✔ | | |
| Cấu hình quy tắc phát hiện gian lận | | | | | | | | ✔ | |
| Gắn / gỡ cờ, tạm khóa Thành viên | ✔ | | ✔ | | | | | ✔ | |
| Khóa vĩnh viễn + quyết định Số dư | ✔ | | ◐ đề xuất | | | | | ◐ đề xuất | |
| Xem dashboard & báo cáo | ✔ | ✔ | ✔ | ◐ bài của mình | ✔ | ✔ | | ✔ | ✔ |
| Xuất báo cáo tài chính và thuế | ✔ | | | | ✔ | | | | |
| Xem Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần tài chính | | | | |

### 1.3 Ma trận Quyền bổ sung cho Mạng trực tiếp (L470–500)

BT không có Quyền nào ở bảng này.

| Quyền | OW | SA | AV | KT | QC | CS | RR | XB | NB | CN |
|---|---|---|---|---|---|---|---|---|---|---|
| Sàng lọc Nhà bán trực tiếp, đề xuất mở | ✔ | | ✔ | | | | | | ✔ | |
| Duyệt mở Nhà bán trực tiếp | ✔ | | | | | | | | | |
| Xem Đơn ghi nhận Mạng trực tiếp | ✔ | | | ✔ | | ◐ theo Sale, khi xử lý Khiếu nại | ✔ | | ✔ | ✔ |
| Rà, tạm dừng Chiến dịch; tranh chấp và Khiếu nại đơn Mạng trực tiếp | ✔ | | | | | | | | ✔ | |
| Xử lý Khiếu nại của Nhà bán trực tiếp | ✔ | | | | | | | | ✔ | ◐ về Phí và hóa đơn |
| Duyệt Hồ sơ Sale có cờ, gán Hạng sale | ✔ | | | | | | | | ◐ đổi Hạng có khác Phí cần OW duyệt | |
| Tạm khóa, mở tạm khóa Sale | ✔ | | | | | | ✔ | | ✔ | |
| Khóa vĩnh viễn Sale | ◐ duyệt | | | | | | ◐ đề xuất | | ◐ đề xuất | |
| Xem Số định danh của Sale đầy đủ | ✔ | | | ◐ khi xử lý chi trả, lập bảng kê | | | | | | |
| Bật/tắt cờ "Cho Sale lấy link" | ✔ | | | | | | | | | |
| Đề xuất Giao dịch bù trừ | | | | | | | ◐ do nền tảng khởi tạo | | ✔ | |
| Duyệt Giao dịch bù trừ | ◐ không duyệt đề xuất của mình | | | | | | | | | ◐ dưới ngưỡng tự duyệt, không phải người đề xuất; không duyệt GD do nền tảng khởi tạo |
| Nhập sao kê TK nhận tiền nạp | | | | | | | | | | ✔ |
| Duyệt file sao kê tiền vào | ◐ không phải TK đã nhập | | | | | | | | | ◐ không phải TK đã nhập |
| Khớp tay khoản nạp/thanh toán; xác nhận khớp tay | ◐ xác nhận | | | | | | | | | ◐ khớp tay; xác nhận khoản TK khác khớp |
| Đề xuất / duyệt đảo khớp khoản nạp | ◐ duyệt | | | | | | | | | ◐ đề xuất |
| Lập, gửi hóa đơn | ✔ | | | | | | | | | ✔ |
| Đề xuất Hạn mức công nợ, chuyển hình thức thu tiền, Yêu cầu hoàn tiền NBTT | | | | | | | | | | ✔ |
| Duyệt ba loại trên | ◐ không duyệt đề xuất của mình | | | | | | | | | |
| Ghi Đã chuyển Yêu cầu hoàn tiền NBTT | ◐ không phải TK đã duyệt | | | | | | | | | ◐ không phải TK đã duyệt |
| Xác minh đổi TK nhận hoàn của NBTT | | | | | | | | | ✔ | |
| Đề xuất / duyệt chấm dứt hợp đồng NBTT | ◐ duyệt | | | | | | | | ◐ đề xuất khi vi phạm | |
| Soạn Chính sách phí | ✔ | | | | ✔ | | | | | |
| Soạn Chính sách thuế | ✔ | | | ✔ | | | | | | |
| Gỡ Link sale, Mã sale, Chiến dịch theo Yêu cầu gỡ | ✔ | | ✔ | | | | | | ✔ | |
| Cấu hình quy tắc gian lận MTT; đề xuất đổi ngưỡng | ◐ duyệt đổi ngưỡng | | | | | | ✔ | | | |
| Xuất thông tin cho cơ quan quản lý TMĐT | ✔ | | | | | | | | | |
| Bật/tắt công tắc Tài khoản trả trước, Mạng trực tiếp, eKYC Sale | ✔ | | | | | | | | | |
| Xem dashboard & báo cáo Mạng trực tiếp | ✔ | ✔ | ✔ | ✔ | ✔ | | ✔ | ◐ đã ẩn dữ liệu cá nhân | ✔ | ✔ |

### 1.4 Quy tắc tách quyền ảnh hưởng UI (L502–522, FR-29, FR-54, FR-59, FR-72)

Màn phải **ẩn hoặc khóa nút** (kèm lý do) khi tài khoản rơi vào các trường hợp sau:
1. **Tách theo Tài khoản quản trị, không theo người.** Một người giữ nhiều tài khoản; mỗi tài khoản đăng nhập và 2FA riêng (L503, FR-59 L1821). Chuyển vai trò = đăng xuất / đăng nhập tài khoản khác. PRD không nói có bộ chuyển tài khoản nhanh.
2. **Yêu cầu chi trả:** một tài khoản không làm hai bước liên tiếp: xác minh → phê duyệt → ghi Đã chuyển → xác nhận Chuyển thất bại / Bị hoàn trả (L504). TK đã xác minh không phê duyệt Lô chứa yêu cầu đó.
3. **Một người giữ TK Kế toán + TK Owner** tự hoàn tất được một yêu cầu; đó chỉ là tự kiểm, lớp bảo vệ thật là đối chiếu sao kê FR-90 và FR-117 (L505).
4. **Bài đăng:** người soạn không duyệt. "Người soạn" = mọi TK đã sửa nội dung kể từ lần duyệt trước (L506, FR-54 L1114).
5. **Bút toán Điều chỉnh:** người đề xuất không duyệt (L507). Ngưỡng tự duyệt của KT: **200.000đ/Bút toán và 500.000đ cộng dồn/Thành viên/30 ngày**, tính riêng Điều chỉnh dương và âm `[A]`; vượt thì cần OW (L520).
6. **Chính sách:** người soạn một phiên bản không phê duyệt phiên bản đó, **trừ khi** là Owner duy nhất và **"chế độ đội nhỏ"** đang bật; mỗi lần tự duyệt ghi Nhật ký `[A]` (L508).
   - Chỉ OW bật/tắt chế độ đội nhỏ; mỗi lần ghi Nhật ký (L509).
   - Chỉ áp cho Chính sách; **không** áp cho chi trả, Bút toán Điều chỉnh, thay đổi cấu hình tài chính (L510), **không** áp cho Chính sách thuế và Chính sách phí `[A]` (L511), không áp cho Yêu cầu hoàn tiền cho NBTT (FR-118 L2750).
7. **Thay đổi cấu hình tài chính** (L512–515): bảng ánh xạ trạng thái; quy tắc hoa hồng và tỉ lệ nhập tay; Trần hoa hồng; Tỉ giá quy đổi; lịch Kỳ chi trả `[A]`; ngưỡng tự duyệt Điều chỉnh; thời hạn thu hồi tối đa; Hạn mức công nợ; đổi Hạng sale khi hai hạng có Phí khác nhau. Mỗi thay đổi do một TK đề xuất, **một TK Owner khác** duyệt; hiệu lực từ lúc duyệt; không áp ngược Bút toán đã khả dụng. Quy tắc thuế, ngưỡng chi trả, Phí chuyển khoản đi qua phê duyệt Chính sách. Quy tắc hoa hồng của Chiến dịch do Chủ Nhà bán đặt **không** thuộc danh sách này.
8. **Thành viên liên quan:** không TK nào làm thao tác tài chính (đề xuất, duyệt, xác minh, ghi đơn thủ công, gỡ cờ) trên Thành viên liên quan tới mình; tương tự với NBTT và Sale liên quan (sàng lọc, Hạn mức công nợ, Giao dịch bù trừ, khớp tay, hoàn tiền) (L516, FR-59 L1825–1826). Mỗi TK quản trị **tự khai** Thành viên / NBTT / Sale liên quan; hệ thống còn tự phát hiện theo dấu hiệu FR-70.
9. TK đã gỡ cờ gian lận của một Thành viên không xác minh Yêu cầu chi trả kế tiếp của Thành viên đó (L517, FR-72 L2258).
10. **Mạng trực tiếp** (L518–519): người đề xuất Giao dịch bù trừ / Hạn mức / chuyển hình thức / Yêu cầu hoàn tiền NBTT không duyệt; khớp tay cần TK khác xác nhận; file sao kê tiền vào cần TK khác người nhập duyệt; Yêu cầu hoàn tiền NBTT theo quy tắc không làm hai bước liên tiếp. Ngưỡng tự duyệt Giao dịch bù trừ của CN: **200.000đ/giao dịch, 500.000đ cộng dồn/NBTT/30 ngày** `[A]`; vượt ngưỡng hoặc GD do nền tảng khởi tạo thì OW duyệt.
11. **File đối soát** (FR-86 L2071) và **file sao kê tiền vào** (FR-117 L2728): người duyệt khác người tải lên.
12. **Vai trò có Quyền tài chính:** gán/gỡ/sửa cần OW duyệt, hiệu lực sau **thời gian chờ 24 giờ** `[A]`, thông báo tới **mọi** TK Owner (FR-59 L1824). Không TK nào tự gán Vai trò cho chính mình (L1823).
13. **Owner luôn ≥1**; không tự xóa vai trò Owner của chính mình; chỉ Owner hiện tại gán/gỡ Owner (L407).
14. Khóa một TK quản trị → mọi phiên đăng nhập kết thúc ngay (L1827).
15. Cấu hình đội tối thiểu lúc ra mắt: một người giữ 2 TK (KT + OW) chạy được toàn bộ chi trả; Mạng trực tiếp cần thêm TK NB và CN, một người giữ được, mỗi vai trò một tài khoản `[A]` (L522).

### 1.5 Menu hiển thị theo vai trò

FR-60 (L1835): "Menu chỉ hiện các chức năng mà tài khoản có Quyền." Mọi Quyền kiểm ở phía máy chủ; gọi API không có Quyền bị từ chối và ghi log (L1834). Bảng dưới suy ra từ §1.2–1.3 (nhóm menu do người trích đặt, PRD không định nghĩa cấu trúc menu):

| Khu vực menu | OW | SA | AV | BT | KT | QC | CS | RR | XB | NB | CN |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A. Sản phẩm xu hướng (trang đầu BT) | ✔ | | ✔ | ◐ | | | | | | | |
| A. Bài đăng: soạn | | | ✔ | ◐ | | | | | | | |
| A. Bài đăng: hàng đợi duyệt, lịch, gỡ | ✔ | | ◐ | | | | | | | | |
| A. Kênh MXH | ✔ | ✔ | (◐ đánh dấu "đã khai báo", FR-62; không có dòng ma trận) | | | | | | | | |
| B. Deal, SP nổi bật, Voucher, banner, trang tĩnh/FAQ | | | ✔ | ◐ đề xuất | | | | | | | |
| B. Danh mục cấm & Ngành hàng bị chặn | ✔ | | ◐ | | | | | | | | |
| B. Yêu cầu gỡ | ✔ | | ✔ | | | | | | | ◐ đối tượng MTT | |
| B. Nhóm SP tương đương | | | ✔ | | | | | | | | |
| C. Lĩnh vực / Nhà bán / Chương trình | ✔ | ✔ | ✔ | | | | | | | | |
| C. Quy tắc hoa hồng (đề xuất) | duyệt | | | | ◐ | ◐ | | | | | |
| D. Đơn ghi nhận & đối soát | ✔ | ◐ chạy lại đồng bộ | | | ✔ | | ◐ | ✔ | | ◐ đơn MTT | ◐ đơn MTT |
| E. Chi trả (hàng đợi, Lô, chuyển khoản, sao kê) | ✔ | | | | ✔ | | | | | | |
| E. Điều chỉnh / Xóa nợ | ✔ | | | | ✔ | | ◐ đề xuất | ◐ đề xuất | | | |
| F. Chính sách (hoàn tiền, KM, giới thiệu, phí) | ✔ | | | | | ✔ | | | | | |
| F. Chính sách thuế | ✔ | | | | ✔ | | | | | | |
| G. Khiếu nại | (✔ chỉ MTT) | | | | ✔ | | ✔ | | | ✔ MTT | ◐ Phí, hóa đơn |
| H. Chống gian lận | ✔ | | ◐ cờ, tạm khóa | | | | | ✔ | | | |
| I. Mạng trực tiếp (NBTT, Chiến dịch, Sale, tiền vào, hóa đơn) | ✔ | | ◐ sàng lọc, gỡ | | ◐ xem đơn, Số định danh | | | ◐ | | ✔ | ✔ |
| J. Tài khoản quản trị & Vai trò | ✔ | ◐ | | | | | | | | | |
| J. Tích hợp, khóa API, Nguồn dữ liệu | (◐ bật nguồn không chính thức) | ✔ | | | | | | | | | |
| J. Công tắc tính năng | ✔ | ◐ trừ 3 công tắc chỉ OW | | | | | | | | | |
| J. Nhật ký kiểm toán | ✔ | ✔ | | | ◐ phần TC | | | | | | |
| K. Dashboard & báo cáo | ✔ | ✔ | ✔ | ◐ bài của mình | ✔ | ✔ | — | ✔ | ✔ (ẩn dữ liệu cá nhân) | ✔ MTT | ✔ MTT |
| K. Xuất báo cáo tài chính & thuế | ✔ | | | | ✔ | | | | | | |

Điểm dễ nhầm khi vẽ: **Owner không phải toàn quyền**. OW không có quyền quản lý Deal/Voucher/banner, không soạn Bài đăng, không quản lý tích hợp, không xác minh Yêu cầu chi trả, không xử lý Khiếu nại thường. **CSKH không có quyền xem dashboard.**

---

## 2. Bề mặt CMS theo khu vực

Ký hiệu: **Nguồn** · **Vai trò** · **Trường** · **Trạng thái** · **Giới hạn / mặc định** · **Thông báo phát ra**.

### Khu vực 0. Khung chung

**S0.1 Đăng nhập + 2FA** — FR-59 L1821, NFR-5 L2891. Mọi Vai trò. Tài khoản quản trị tách riêng khỏi tài khoản Thành viên dù cùng một người (L1822). 2FA bắt buộc. Khóa TK → phiên kết thúc ngay. PRD không nói phương thức 2FA.

**S0.2 Khung làm việc đồng thời** — NFR-15 L2933–2935. Hàng đợi Yêu cầu chi trả, Khiếu nại, Bài đăng có **thao tác nhận việc**; mục đang được một TK nhận thì người khác **thấy** và không nhận trùng. Hai người sửa cùng bản ghi → người lưu sau được **báo xung đột**, không ghi đè. Áp cho mọi form.

**S0.3 Hiển thị dữ liệu nhạy cảm** — NFR-5 L2892, FR-75. Mặc định **che**; chỉ vai trò có Quyền xem bản đầy đủ, mỗi lần xem ghi Nhật ký. Cần thao tác "xem đầy đủ" riêng (PRD không nói dạng nút).

### Khu vực A. Nội dung & MXH (Social Publisher)

**S-A1 Trang đầu Biên tập viên — Sản phẩm xu hướng** — FR-77 L951–990, FR-79 L1027–1032.
- Vai trò: BT (chỉ Ngành phụ trách), AV, OW xem. AV ghim/loại thủ công, chỉnh trọng số.
- Mỗi dòng: ảnh; tên; Nhà bán; Giá bán và Giá sau hoàn; Hoa hồng ước tính mỗi đơn; **lý do được gợi ý** (vd "lượng bán +240% trong 7 ngày", "đang flash sale", "Hoa hồng 12%"); Shop có video dùng được hay không; lịch sử đăng (Kênh MXH, ngày, số đơn của bài trước); nhãn **"tín hiệu hạn chế"** khi Nhà bán thiếu tín hiệu (lý do không nêu tín hiệu thiếu). Lý do gợi ý lại khi trong Thời gian nghỉ, vd **"Đã đăng Facebook 9 ngày trước (12 đơn) · nay giảm thêm 15%"**.
- Lọc: Nhà bán, Kênh MXH đích, khoảng giá, tỉ lệ Hoa hồng. Sắp: Điểm xu hướng, Hoa hồng ước tính, tốc độ tăng. Ghi **thời điểm cập nhật**; làm mới ≥ mỗi 6 giờ `[A]`.
- Nút **"Tạo bài"** → S-A3 với dữ liệu điền sẵn.
- Tự loại: Ngành hàng bị chặn; đang trong Thời gian nghỉ đăng lại trên cùng Kênh MXH (trừ khi có lý do gợi ý lại); hết hàng; không sinh được link affiliate.
- Mỗi BT thấy SP người khác đang soạn/đã đăng trong cùng Ngành hàng để tránh trùng (FR-76 L947).
- Ghi chú dữ liệu: điểm đầy đủ chỉ Shopee, TikTok Shop; Lazada dựa vào Deal, giá, dữ liệu nội bộ (L990, Add §E).

**S-A2 Phân công Ngành phụ trách & trọng số xu hướng** — FR-76 L942–949, FR-77 L959/979.
- Vai trò: AV, OW.
- Trường: Biên tập viên; một hoặc nhiều Ngành phụ trách, có thể giới hạn theo Nhà bán (vd "Gia dụng – mọi Nhà bán", "Thời trang nữ – chỉ TikTok Shop"); công tắc tắt giới hạn "chỉ tạo bài trong Ngành phụ trách" cho từng người `[A]`. Trọng số tín hiệu theo Ngành hàng (lượng bán, tốc độ tăng, mức giảm, đang là Deal, tỉ lệ Hoa hồng; Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng nội bộ).
- Ghi Nhật ký; bài đang soạn giữ nguyên khi người viết bị bỏ phân công.

**S-A3 Trình soạn Bài đăng** — FR-49 L992–1005, FR-78 L1007–1019, FR-79 L1033–1035, FR-50 L1038–1051, FR-53 L1077–1091.
- Vai trò: BT (◐), AV.
- Chọn SP 3 cách: từ Sản phẩm xu hướng; tìm từ khóa; dán Link gốc. Tự điền tên, giá, % giảm, Giá sau hoàn, ảnh gốc, video Shop (chỉ từ Nguồn dữ liệu loại API chính thức/feed).
- **Thư viện media** ghi nguồn gốc từng ảnh/video: Nhà bán nào, SP nào, Shop nào, lúc nào. Ô tích **dùng media của Shop** hoặc tự dựng bằng media riêng. Khi dùng: tự gắn dòng ghi nguồn vào caption, vd "Video: shop X trên [Nhà bán]" (bật/tắt theo Nhà bán). Không cắt ghép, không phủ chữ/logo, không xóa watermark; chỉ cho chuyển mã, đổi độ phân giải, thêm viền đổi tỉ lệ (vd 9:16). Giá, Nhãn bắt buộc, link chỉ ở caption.
- **Cờ cảnh báo điều khoản** khi đính media Shop của Nhà bán cấm (hiện có Lazada khoản 43(6)); chỉ thông tin, không chặn.
- Cảnh báo ngay lúc soạn: video vượt định dạng/dung lượng của Kênh MXH đích; "Sản phẩm này đã đăng trên Kênh MXH này X ngày trước" (không chặn); caption giống bài trước cùng SP cùng kênh > 80% `[A]`; dùng lại đúng media của bài trước cùng kênh; caption trùng mô tả Shop > 50% `[A]`. Cảnh báo hiện cho cả người duyệt.
- AI: **"AI làm mượt"** (sửa câu, đổi giọng, rút gọn, viết theo kênh: caption Facebook dài, caption Instagram ngắn có hashtag, kịch bản TikTok); **gợi ý bản nháp đầu tiên**; **mẫu bài review** (cảm nhận, điểm mạnh và điểm yếu, phù hợp với ai, so sánh giá). Không gửi dữ liệu cá nhân Thành viên sang LLM.
- **Lịch sử phiên bản** đánh dấu đoạn AI đề xuất đã được chấp nhận.
- Chặn gửi duyệt bản nháp AI khi người viết chưa sửa gì.
- Khi gửi duyệt: ô xác nhận **"đã dùng hoặc đã tìm hiểu Sản phẩm và chịu trách nhiệm nội dung"** (ghi Nhật ký) + cờ **"Biên tập viên đã dùng Sản phẩm"** bật/tắt.
- Chế độ link (a) thẳng sang Nhà bán / (b) về trang SP trên web với lời mời "Đăng nhập để được hoàn X đồng". Instagram + SP Shopee: AV chọn được "công cụ affiliate Shopee trên Instagram" (chỉ đo mức Kênh MXH) `[A]`. TikTok: ưu tiên SP TikTok Shop gắn giỏ hàng.
- Sub_id ghi Kênh MXH (fb/ig/tt), mã Bài đăng, mã SP.

**S-A4 AI kiểm tra rủi ro (bảng cảnh báo trong trình soạn)** — FR-51 L1053–1066.
- Chạy trước khi gửi duyệt. Cảnh báo: "nhất", "rẻ nhất", "tốt nhất" chưa có tài liệu; "review", "đã dùng" khi cờ "đã dùng SP" tắt; công dụng chữa bệnh; lưu ý theo Hồ sơ pháp lý Ngành hàng kèm giấy tờ và nhãn bắt buộc; tên bị cấm theo Kênh MXH (vd tên Sàn khác trong bài TikTok); từ trong danh sách cấm CMS.
- Mỗi cảnh báo: **sửa** hoặc **ghi lý do giữ nguyên** (người duyệt thấy lý do). Không tự xóa câu.
- Mỗi tuyên bố có **trường đính kèm tài liệu chứng minh**; giữ "nhất" thì bắt buộc đính kèm, hệ thống tự chèn tên, số hiệu, ngày tài liệu vào caption. **Không có tài liệu → bài không duyệt được.**
- Ngành hàng có quy định riêng: cảnh báo + danh sách giấy tờ cho người duyệt; **không chặn** (R-24).

**S-A5 Hàng đợi duyệt + Xem trước** — FR-54 L1093–1116, NFR-15.
- Vai trò: AV (◐ không duyệt bài mình đã sửa), OW.
- Thao tác **nhận việc** (NFR-15).
- Xem trước **đúng như hiển thị trên từng Kênh MXH**: ảnh, caption, link, Nhãn bắt buộc; ghi rõ dùng media Shop nào (FR-78 L1015); lý do giữ nguyên cảnh báo; danh sách giấy tờ cần kiểm.
- Nút: **Duyệt** / **Trả lại** (kèm góp ý — bắt buộc theo bảng "kèm góp ý").
- Trạng thái Bài đăng (9): *Nháp, Chờ duyệt, Bị trả lại, Đã duyệt, Đã lên lịch, Đang đăng, Đăng lỗi, Đã đăng, Đã gỡ*.

| Từ | Đến | Ai / khi nào |
|---|---|---|
| Nháp | Chờ duyệt | Người viết gửi duyệt |
| Chờ duyệt | Đã duyệt | Người duyệt, không phải người soạn |
| Chờ duyệt | Bị trả lại | Người duyệt, kèm góp ý |
| Bị trả lại | Nháp | Người viết mở lại |
| Đã duyệt | Đã lên lịch | AV đặt giờ |
| Đã duyệt | Đang đăng | AV "Đăng ngay" |
| Đã lên lịch | Đang đăng | Tới giờ |
| Đang đăng | Đã đăng | Kênh xác nhận; TikTok: người đăng nhập URL bài |
| Đang đăng | Đăng lỗi | Kênh trả lỗi; tự thử lại tối đa 3 lần `[A]`, giữ nội dung lỗi |
| Đăng lỗi | Đã lên lịch | AV đặt lại giờ |
| Đã duyệt / Đã lên lịch / Đăng lỗi | Chờ duyệt | Nội dung bị sửa |
| Đã đăng | Đã gỡ | AV gỡ; hoặc hệ thống phát hiện kênh tự gỡ (lý do "nền tảng gỡ") |

- API đăng từ chối mọi bài chưa ở Đã duyệt / Đã lên lịch: **không có đường đăng bài chưa duyệt** (L934, L1116).

**S-A6 Lịch đăng / Đăng ngay / Gỡ / Gói TikTok** — FR-55 L1118–1132, FR-53 L1084, FR-62 L1856.
- Vai trò: AV, OW.
- Chỉ đăng lên Kênh MXH đã đánh dấu "đã khai báo" với Chương trình của SP.
- Giới hạn bài/ngày theo Kênh MXH: mặc định **5/ngày mỗi Fan Page và mỗi TK Instagram, 3/ngày mỗi TK TikTok** `[A]`; chặn đăng vượt. Facebook lên lịch trong khoảng 10 phút – 30 ngày (Add §E L125).
- **Gói tải về TikTok**: ảnh/video gốc, caption, Nhãn bắt buộc + **checklist**: bật nhãn "nội dung quảng bá"; bật nhãn nội dung AI khi có AI. Người đăng xác nhận từng mục **trước khi nhập URL bài**.
- **A/B chế độ link (a)/(b)** cho một nhóm Bài đăng (AV, OW); báo cáo tách nhánh.
- **Đề xuất gỡ** khi SP hết hàng / đổi giá vượt ngưỡng (L1129), khi Chương trình Tạm dừng/Đã đóng (FR-92 L2166).
- **Nhiệm vụ gỡ tay** (TikTok, Story Instagram) có trạng thái tới khi người gỡ nhập xác nhận (FR-55 L1132, FR-65 L1909).

**S-A7 Báo cáo hiệu quả Bài đăng** — FR-56 L1134–1142.
- Vai trò: theo "Xem dashboard & báo cáo" (BT ◐ bài của mình).
- Click, Đơn ghi nhận, Hoa hồng theo Bài đăng, Kênh MXH, SP, Biên tập viên. Xếp hạng SP và khung giờ đăng theo Hoa hồng TB mỗi bài trong 30 ngày; khung 1 giờ, chỉ tính khung ≥5 bài `[A]`. Tách lần đầu / đăng lại (FR-79). Tách nhánh A/B.
- Nguồn click ghi rõ: chuyển hướng phía máy chủ (a), lượt mở trang SP (b), hoặc số liệu Kênh MXH. TikTok giỏ hàng, công cụ affiliate Shopee trên Instagram: nhập tay/nhập file, chỉ đo mức Kênh MXH, **báo cáo ghi rõ mức đo**.

**S-A8 Kênh MXH** — FR-62 L1851–1857.
- Vai trò: SA, OW kết nối (Fan Page Facebook, Instagram Business, TikTok); AV đánh dấu "đã khai báo" với Chương trình nào.
- Cột: trạng thái kết nối, hạn token, hạn mức đăng còn lại trong ngày, danh sách Chương trình đã khai báo.
- Cảnh báo: token sắp hết hạn → SA trước 7 ngày `[A]`.

**S-A9 Trang link Instagram** — FR-53 L1089. Trang web tự cập nhật khi Bài đăng Instagram được đăng; mỗi mục mang mã Bài đăng và Sub_id riêng. PRD không nói có màn quản trị riêng.

### Khu vực B. Deal, Voucher, Sản phẩm nổi bật, banner, trang tĩnh, danh mục cấm, Yêu cầu gỡ, ghép nhóm

**S-B1 Quản lý Deal** — FR-15 L838–844, FR-11 L797, FR-12, FR-14.
- Vai trò: AV; BT đề xuất → AV duyệt.
- Thao tác: thêm Deal thủ công, ghim lên đầu, sắp thứ tự, đặt khung thời gian hiển thị, ẩn/hiện.
- Trường Deal: Nhà bán, Sản phẩm, Giá gốc, Giá deal, % giảm, thời điểm bắt đầu và kết thúc (nếu có), tỉ lệ đã bán (nếu có), Ngành hàng; Nguồn dữ liệu và thời điểm cập nhật gần nhất.
- Deal ghim vẫn tự ẩn theo FR-14 (hết giờ, hết hàng, giá lệch > 5% `[A]`) → AV nhận thông báo.
- Mọi ghim/ẩn/sắp xếp ghi Nhật ký.
- Trạng thái đề xuất của BT: PRD không nói tên trạng thái (chỉ "đề xuất để AV duyệt").

**S-B2 Cấu hình ngưỡng hiển thị và đăng bài** — ma trận L441. AV. Gồm: ngưỡng "Sắp cháy hàng" mặc định 80% `[A]` (FR-12 L813); lệch giá tự ẩn 5% `[A]` (FR-14 L832); ngưỡng tạo Nhận định giá (FR-43 L1730); giới hạn bài/ngày (FR-55); Thời gian nghỉ đăng lại 14 ngày theo Kênh MXH hoặc Ngành hàng, ngưỡng gợi ý lại giảm 10%, lượng bán +100%/7 ngày, top 10% Hoa hồng 30 ngày `[A]` (FR-79 L1023–1031).

**S-B3 Sản phẩm nổi bật** — FR-93 L846–855, FR-114 L2828.
- Vai trò: AV; BT đề xuất.
- Thao tác: chọn, ghim, sắp thứ tự, khung giờ hiển thị; gắn SP của NBTT có **Phí hiển thị nổi bật** kèm Kỳ hiệu lực (tính phí theo số ngày ở vị trí) — trên web hiện nhãn "Được tài trợ" `[A]`.
- Không chọn được: SP thuộc Ngành hàng bị chặn; Nhà bán không *Đang mở*.
- Tự ẩn khi hết hàng, hết khung giờ, giá lệch như FR-14 → AV nhận thông báo. Ghi Nhật ký.

**S-B4 Quản lý Voucher** — FR-47 L1767–1772, FR-46 L1761.
- Vai trò: AV thêm, sửa, ghim, ẩn; BT đề xuất.
- Trường: Nhà bán, mã hoặc cách nhận, mức giảm, điều kiện, thời gian hiệu lực, Ngành hàng áp dụng. **Voucher nhập tay bắt buộc có thời gian hết hạn.** Voucher hết hạn tự ẩn.
- Lịch thu thập mặc định 0h, 9h, 12h, 21h và 15 phút trước mỗi mốc — PRD không nói ai cấu hình.

**S-B5 Banner, trang tĩnh, FAQ** — FR-63 L1859–1867.
- Vai trò: AV; BT soạn nháp → AV duyệt.
- Banner có khung giờ hiển thị. Trang tĩnh: giới thiệu, điều khoản, chính sách hoàn tiền, chính sách bảo mật dữ liệu, **trang thông tin chủ thể vận hành** (tên, hình thức pháp lý, địa chỉ, liên hệ của Chủ hệ thống, đầu mối bảo vệ dữ liệu cá nhân). FAQ.
- Trang điều khoản và chính sách dữ liệu **có phiên bản**; đăng phiên bản mới → Thành viên phải đồng ý lại lần truy cập kế. Điều khoản phải có tối thiểu: nghĩa vụ hoàn trả khoản thu hồi sau khi chi; hệ quả khi Chương trình đổi Quyền hoàn tiền/Tạm dừng/Đóng; trách nhiệm với Tài khoản nhận tiền.

**S-B6 Danh mục cấm & Ngành hàng bị chặn** — FR-64 L1869–1900.
- Vai trò: AV thêm mục; **gỡ mục cần OW duyệt** + ghi chú căn cứ pháp lý. OW toàn quyền.
- Hai danh sách: từ/cụm từ cấm (AI kiểm tra rủi ro dùng); Lĩnh vực và Ngành hàng bị chặn (thuộc Hồ sơ pháp lý).
- Trường mỗi mục chặn: nhóm; mức *Chặn* / *Chặn cho tới khi rà soát* (mức 2 ghi điều kiện gỡ, vd có ý kiến luật sư); căn cứ; **độ tin cậy căn cứ**: có nguồn / suy luận / niềm tin chưa kiểm chứng.
- Ba tầng: Lĩnh vực bị chặn (không bật được Nhà bán/Chương trình); Ngành hàng bị chặn trong Nhà bán đa ngành (loại khỏi mọi bề mặt và hoàn tiền); danh sách loại trừ M2 sinh tự động.
- Dữ liệu khởi tạo 16 nhóm (L1884–1900), vd Thuốc lá điện tử – Chặn; Tour trọn gói – Chặn cho tới khi rà soát; Mỹ phẩm – Cho phép kèm kiểm tra giấy tờ công bố. `[A]` tài chính, bảo hiểm, cho vay, đầu tư mặc định chặn.

**S-B7 Yêu cầu gỡ** — FR-65 L1902–1910, FR-115 L2837.
- Vai trò: AV, OW; NB với Link sale, Mã sale, Chiến dịch, SP của NBTT.
- Trường: người yêu cầu, căn cứ, đối tượng cần gỡ (SP, Deal, Voucher, link, Bài đăng, Link sale, Mã sale, Chiến dịch); **thời điểm nhận**, **thời điểm hoàn tất**.
- Đối tượng đã gỡ không quay lại qua thu thập tự động tới khi mở lại thủ công. Media Shop bị yêu cầu gỡ → liệt kê mọi Bài đăng dùng media đó (FR-78 L1018).
- Nhiệm vụ gỡ tay cho bài đăng tay, có trạng thái tới khi người gỡ nhập xác nhận.
- Có Yêu cầu gỡ liên quan NBTT → nhắc sàng lọc lại (FR-97 L2381).
- Thông báo: Sale (và Nhà bán) nhận thông báo kèm lý do khi Link sale bị gỡ.

**S-B8 Nhóm sản phẩm tương đương** — FR-19 L899–910.
- Vai trò: AV.
- Hàng chờ duyệt: nhóm ứng viên của SP từ **50 lượt xem/7 ngày** `[A]`. Thao tác: xác nhận, tách, gộp; bật ghép nhóm **theo Ngành hàng** (chỉ khi bộ mẫu ≥300 cặp/Ngành hàng `[A]` đạt SM-8).
- Mỗi nhóm có độ tin cậy; ngưỡng dùng mặc định **0,90** `[A]`; nhóm AV xác nhận được ưu tiên.
- Lấy mẫu kiểm **50 nhóm/tuần** `[A]`; precision tụt dưới SM-8 → AV nhận cảnh báo.

### Khu vực C. Lĩnh vực – Nhà bán – Chương trình (Khung Lĩnh vực động)

**S-C1 Hồ sơ Lĩnh vực** — FR-84 L1969–1992, FR-83.
- Vai trò: SA, AV, OW (ma trận).
- Form nhóm trường:
  - Định danh: tên, mô tả, biểu tượng, thứ tự hiển thị, các Ngành hàng.
  - Lược đồ thuộc tính SP: thuộc tính + kiểu dữ liệu; mỗi thuộc tính đánh dấu dùng để lọc / so sánh / ghép nhóm / hiện trên thẻ. Kiểu (tập đóng `[A]`): văn bản, số nguyên, số thập phân, tiền (kèm tiền tệ), ngày, khoảng ngày, đúng/sai, chọn một, chọn nhiều, URL, ảnh, video.
  - Tham số tìm kiếm và giá: tham số bắt buộc để có giá, giá trị mặc định. Loại (tập đóng `[A]`): ngày, khoảng ngày, số nguyên có giới hạn, danh sách chọn, điểm đến/vị trí, văn bản tự do.
  - Hành động chuyển đổi: đơn hàng, đặt chỗ, đăng ký khóa học, thuê bao, lead, cài app…
  - Mẫu vòng đời đơn: mốc ngày có nghĩa; Thời gian duyệt dự kiến tính từ mốc nào; mốc chọn Chính sách (mặc định ngày đặt); có cho điều chỉnh sau duyệt không.
  - Hồ sơ pháp lý: mức rủi ro, căn cứ, giấy tờ Nhà bán phải có, cảnh báo bắt buộc cho Thành viên, nhãn bắt buộc trên quảng cáo và Bài đăng, tên cấm theo Kênh MXH, quyết định *Chặn* / *Chặn cho tới khi rà soát* / *Cho phép kèm kiểm tra* / *Cho phép*. Mỗi trường khai được ở cấp Ngành hàng, ghi đè cấp Lĩnh vực.
  - Mẫu hiển thị: thuộc tính lên thẻ SP, Cửa hàng hoàn tiền, trang Deal; câu mô tả điều kiện hoàn tiền mặc định.
  - Chính sách hoàn tiền mặc định: tham chiếu phiên bản đã phê duyệt (không có Tỉ lệ chia riêng).
- Hồ sơ **có phiên bản**; bỏ thuộc tính → ẩn, không xóa dữ liệu. Đổi Hồ sơ pháp lý, Mẫu vòng đời ghi Nhật ký. Lĩnh vực *Chặn*/*Chặn cho tới khi rà soát* không bật được Nhà bán nào.
- Vòng đời: xem S-C6.

**S-C2 Nhà bán** — FR-80 L1994–2008.
- Vai trò: SA, AV, OW. Trạng thái chỉ đổi qua vòng đời FR-88.
- Trường: tên; logo; cờ **"được phép dùng logo"** (Lazada mặc định tắt `[A]`); Lĩnh vực và Ngành hàng; **bảng ánh xạ danh mục** của Nhà bán sang Ngành hàng; mẫu link nhận diện (tên miền, link rút gọn); điều kiện hoàn tiền hiển thị (vd "chỉ tính đơn thanh toán online", "duyệt sau ngày trả phòng"); giấy tờ pháp lý kèm **ngày kiểm**; danh sách Chương trình kèm **thứ tự ưu tiên**; bật/tắt dòng ghi nguồn media (FR-78); bật/tắt dùng media Shop theo Nhà bán hoặc Kênh MXH (FR-78 L1016).
- Quy tắc: Nhà bán chỉ hiện cho người dùng khi đã qua quy trình mở, có ≥1 Chương trình Đang mở và đạt kiểm thử attribution. Không có loại "chỉ tham khảo giá".
- Liên quan: tên miền chưa cấu hình mà người dùng dán được ghi lại để AV xem xét bổ sung (FR-5 L688) — PRD không nói màn hiển thị.

**S-C3 Chương trình** — FR-85 L2010–2046, FR-22, FR-81.
- Vai trò: SA, AV, OW sửa trường thường; **Quyền hoàn tiền**: AV, OW; trường cấu hình tài chính: đề xuất + OW duyệt; cờ "Cho Sale lấy link": chỉ OW.
- Trường:
  - Nhà bán, kênh affiliate, Bộ kết nối.
  - **Quyền hoàn tiền** *Cho phép* (mặc định) / *Cấm*; bằng chứng tùy chọn (đoạn điều khoản, cờ "promotion method"/"traffic type", email) + ngày kiểm + người kiểm; **lịch sử với thời điểm hiệu lực**.
  - **Lịch sử yêu cầu xác nhận**: gửi ngày, cho ai, đang chờ / đã trả lời.
  - Quyền truy cập API của TK publisher: đã cấp chưa, phạm vi, bằng chứng.
  - Giới hạn điều khoản khác (brand bidding, coupon, deeplink, so sánh giá chỉ qua API, người đặt là người trả tiền, cấm lưu/sao chép nội dung và giá, cấm cào, ràng buộc xếp hạng kèm tham số, cấm affiliate cấp 2, cấm lạm dụng cashback, cấm sao chép logo…); mỗi giới hạn gắn được **cảnh báo hiển thị cho Thành viên**.
  - Mô hình hoa hồng (S-C4); Trần hoa hồng kèm cấp áp dụng (dòng đơn/đơn), quy tắc phân bổ trần, hạng đối tác, ngày hiệu lực; tiền tệ kênh trả; nguồn Tỉ giá quy đổi.
  - Cookie và quy tắc attribution; cấu hình bỏ tham số tracking bên thứ ba (mặc định bật; AV tắt được); mẫu link.
  - Mẫu vòng đời đơn (ghi đè): mốc tính, số ngày tạm giữ, Thời gian duyệt dự kiến theo loại giao dịch, cho điều chỉnh sau duyệt.
  - Hành động chuyển đổi được trả + tên sự kiện phía kênh/MMP; múi giờ dữ liệu kênh.
  - Thời gian duyệt dự kiến; ngưỡng, phí, chu kỳ thanh toán của kênh (M12); thời hạn thu hồi tối đa; MTT: thời hạn gửi Giao dịch bù trừ (mặc định 30 ngày sau ngày khóa).
  - Tham số Sub_id; **bảng ánh xạ trạng thái** kênh → Trạng thái đơn và mốc ngày; cơ chế xác thực postback.
  - Năng lực (S-C5).
  - Cờ **"Cho Sale lấy link"** (mặc định tắt; không áp cho Chương trình MTT); "kênh trả thẳng cho Sale".
- Quy tắc UI:
  - Đổi sang *Cấm*: hiệu lực ngay; OW nhận thông báo và **trong 7 ngày** `[A]` chọn **giữ** hoặc **hủy** Bút toán của đơn đặt trước thời điểm hiệu lực. Trở lại *Cho phép* không cần OW. Mọi lần đổi ghi Nhật ký.
  - Bật "Cho Sale lấy link": **bắt buộc đính căn cứ**: tư cách MCN Shopee / TAP TikTok Shop / văn bản chấp thuận Bên Liên Kết Thứ Cấp Lazada / ghi chú "Owner chấp nhận rủi ro"; **phải có quy tắc Phí phía Sale ở phạm vi Chương trình trước**, chưa có thì không bật được `[A]`.
  - Trần hoa hồng, nguồn tỉ giá, thời hạn thu hồi, bảng ánh xạ trạng thái = thay đổi cấu hình tài chính (đề xuất → OW khác duyệt).
  - Nhãn **"cần kiểm tra lại"**: bằng chứng cũ hơn 180 ngày `[A]`; giá trị tham số nhập tay quá 30 ngày `[A]` (FR-69).
  - Nhắc việc: yêu cầu xác nhận quá 14 ngày chưa trả lời → người gửi `[A]`.
  - Trạng thái lạ chưa có trong bảng ánh xạ → SA nhận cảnh báo; đơn mới tạo ở Chờ duyệt kèm cờ (FR-22 L1206).

**S-C4 Quy tắc hoa hồng (Thư viện mẫu M1–M13) & giá trị tham số** — FR-87 L2074–2103, FR-69 L2204–2210.
- Vai trò: QC hoặc KT đề xuất (chọn mẫu + điền tham số); OW duyệt (thay đổi cấu hình tài chính). AV ◐ chỉ ánh xạ trạng thái.
- Mẫu và tham số bắt buộc: M1 % cố định (tỉ lệ; cơ sở tính; tiền tệ) · M2 % theo Ngành hàng/SP (bảng tỉ lệ; danh sách loại trừ) · M3 % theo loại publisher · M4 bậc theo sản lượng (ngưỡng; kỳ tính bậc; áp ngược?) · M5 chỉ kỳ thuê bao đầu · M6 chỉ khách mới (bên xác định) · M7 số tiền cố định mỗi hành động · M8 kết hợp (danh sách quy tắc con; cách kết hợp: khớp đầu tiên / lấy lớn nhất / cộng dồn — **không khai thì không lưu được**) · M9 cài app/sự kiện (chưa hỗ trợ khi cần MMP) · M10 tạm giữ rồi duyệt · M11 duyệt sau ngày dùng dịch vụ. M12, M13 là trường của Chương trình. Kiểu **loại trừ**: loại hàng, kênh bán, nhóm Shop.
- Mỗi quy tắc có phiên bản và ngày hiệu lực. Mỗi giá trị lưu nguồn (API / nhập tay), người cập nhật, thời điểm.

**S-C5 Năng lực Nhà bán** — FR-81 L2105–2133. AV bật/tắt từng năng lực (giao của: Bộ kết nối hỗ trợ ∩ điều khoản cho phép ∩ AV bật). Danh sách: hoàn tiền; thông tin SP; giá thời gian thực; tìm kiếm & so sánh giá; Deal; Lịch sử giá & Cảnh báo giá; Voucher; SP xu hướng & media; mở app; deeplink trang cụ thể; postback. Nguồn dữ liệu mất năng lực → tính năng tự ẩn, AV nhận cảnh báo.

**S-C6 Quy trình mở (vòng đời + checklist)** — FR-88 L2135–2156, FR-9 L743–746.
- Vòng đời Lĩnh vực / Nhà bán / Chương trình: *Nháp → Đang rà soát → Thử nghiệm nội bộ → Đang mở → Tạm dừng / Đã đóng*; Tạm dừng → Đang mở được.
- Vai trò: OW, AV chạy checklist, kiểm thử attribution, chỉ định Thành viên thấy bản Thử nghiệm nội bộ; **chỉ OW duyệt sang Đang mở** (kể cả từ Tạm dừng).
- Checklist 11 mục, mỗi mục áp cho loại bản ghi: 1 Pháp lý Lĩnh vực (LV, NB) · 2 Chương trình & kênh, gồm quyền API (CT; không áp MTT) · 3 Quyền hoàn tiền (CT) · 4 Giới hạn điều khoản (CT) · 5 Mô hình hoa hồng (CT) · 6 Vòng đời & thời gian duyệt (LV, CT) · 7 Năng lực dữ liệu (CT) · 8 Tracking (CT) · 9 Kiểm thử attribution (NB, theo từng CT) · 10 Nội dung hiển thị & nhãn (LV, NB) · 11 Duyệt mở (mọi loại). Mỗi mục kèm **bằng chứng**.
- Chặn: LV, NB không Đang mở khi chưa đạt mục 1; NB không Đang mở khi chưa đạt mục 9; CT chưa có quyền API không mở. NBTT: mục 1 = sàng lọc FR-97; mục 9 = Kiểm tra tích hợp đạt.
- Bộ kiểm thử attribution: đơn thử thật trên Safari iOS, Chrome Android, PWA standalone iOS/Android, trình duyệt trong Zalo, Facebook, Telegram, Instagram, TikTok; đạt khi Sub_id có trong báo cáo kênh. Chạy lại hằng tháng `[A]` và sau mỗi lần đổi Bộ kết nối; tụt dưới ngưỡng SM-3 → AV cảnh báo.
- Thử nghiệm nội bộ: chỉ TK quản trị và Thành viên được chỉ định thấy (cần UI chọn Thành viên).
- **Bảng so sánh ứng viên** T1 rủi ro pháp lý · T2 Quyền hoàn tiền · T3 có Bộ kết nối chưa · T4 năng lực dữ liệu · T5 thời gian duyệt, tạm giữ, ngưỡng thanh toán, tiền tệ · T6 đối thủ, mức hoàn hấp dẫn. Không qua T1 thì không chấm tiếp. Hệ thống không cố định thứ tự mở.
- Mỗi lần chuyển trạng thái ghi Nhật ký kèm bằng chứng.

**S-C7 Hệ quả khi đổi trạng thái (màn xác nhận)** — FR-92 L2158–2178. Khi CT/NB sang Tạm dừng, Đã đóng hoặc Quyền hoàn tiền *Cấm*, ghi Nhật ký kèm **số đối tượng bị ảnh hưởng ở mỗi dòng**: Bút toán chờ duyệt; Lượt chuyển đổi mới; Bài đăng đã đăng (đề xuất gỡ cho AV); Cảnh báo giá; Deal/SP nổi bật; Cửa hàng hoàn tiền; Chiến dịch MTT (*Nền tảng tạm dừng* / *Đã kết thúc*); Link sale, Mã sale; Hoa hồng sale đang chờ; Số dư trả trước. Thành viên có Bút toán chờ nhận thông báo. PRD không nói có màn xem trước tác động trước khi bấm; chỉ nói ghi số đối tượng.

**S-C8 Bộ kết nối** — FR-86 L2048–2072. Loại: Mạng affiliate / riêng / chung (link mẫu có chỗ chèn Sub_id; URL postback chung + bảng ánh xạ trường; nhập file CSV/Excel + bảng ánh xạ cột; datafeed CSV/XML + ánh xạ sang lược đồ) / Mạng trực tiếp (4 loại). Mỗi Bộ kết nối khai thao tác hỗ trợ; có bộ kiểm thử hợp đồng; **chưa đạt thì không gắn được vào Chương trình đang bật**. Postback xác thực theo chữ ký / token / IP. PRD không nói vai trò nào cấu hình Bộ kết nối chung (gần nhất: SA "quản lý tích hợp").

### Khu vực D. Đơn & đối soát

**S-D1 Nhật ký đồng bộ & chạy lại đồng bộ** — FR-20 L1156–1167, NFR-2 L2860.
- Vai trò: SA, KT chạy lại cho một khoảng thời gian chọn trước (ghi Nhật ký).
- Log mỗi lần: số đơn mới, số đơn cập nhật, số lỗi. Đồng bộ ít nhất mỗi 2 giờ/Chương trình `[A]`; trễ quá 2 chu kỳ → cảnh báo (NFR-6). Chu kỳ "cấu hình được" — PRD không nói ai cấu hình.

**S-D2 Danh sách Đơn ghi nhận / Bảng đối soát** — FR-21 L1171, FR-23 L1210–1224.
- Vai trò xem: OW, KT, RR, CS (◐ theo Thành viên); MTT: thêm NB, CN, CS ◐ theo Sale.
- Cột Đơn ghi nhận: mã đơn của Nhà bán, mã dòng, Chương trình, Sản phẩm, Ngành hàng, Hành động chuyển đổi, Giá trị thuần, Hoa hồng thực tế (tiền tệ gốc + VND), Trạng thái đơn, Thời điểm đặt đơn, mốc ngày theo Mẫu vòng đời, Lượt chuyển đổi gốc; nhãn nguồn (file đối soát, "mã nhúng", nhập tay); lịch sử chuyển trạng thái. MTT thêm: phiên bản Chính sách phí, phiên bản quy tắc hoa hồng, 4 con số (Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại), Doanh thu của nền tảng, thuế GTGT đầu ra (FR-95 L1567), ngày khóa, nhãn "đang tranh chấp", "quá hạn duyệt".
- Lọc: Nhà bán, Chương trình, Trạng thái đơn, khoảng thời gian, Thành viên, Sub_id. Tổng: tổng Hoa hồng, tổng phần chia Thành viên, tổng phần Chủ hệ thống giữ lại; MTT thêm cột Hoa hồng sale và Phí. Xuất CSV/Excel.
- Trạng thái đơn: *Chờ duyệt, Bị gắn cờ, Đã duyệt, Đã hủy, Bị thu hồi* (bảng chuyển L1190–1200; Đã hủy → Chờ duyệt/Đã duyệt khi kênh mở lại).

**S-D3 Kỳ đối soát** — FR-23 L1214–1224.
- Vai trò: KT nhập; OW xác nhận.
- Trường: Chương trình; danh sách Đơn ghi nhận; đơn nào đã được kênh trả; tổng phải thu; **số thực nhận** (tiền tệ gốc, nhập tay hoặc từ API); khấu trừ đã biết (thuế, phí kênh); chênh lệch còn lại; chênh lệch quy đổi tỉ giá.
- Thao tác: phân bổ số thực nhận cho từng đơn; đánh dấu đơn đã trả (→ Bút toán đạt Điều kiện khả dụng). Đơn chưa xác nhận chuyển Kỳ đối soát sau.
- Chênh lệch có mã đơn → xử lý như thu hồi; không có mã đơn → mặc định Chủ hệ thống chịu (Tổn thất), chỉ phân bổ cho Thành viên khi OW duyệt và có căn cứ.
- Cảnh báo: chênh lệch > 2% `[A]` → OW, KT. Nhắc việc 3 ngày trước ngày chốt về Kỳ đối soát đã nhận tiền chưa phân bổ xong `[A]` → KT.

**S-D4 Tải lên / duyệt file đối soát** — FR-86 L2070–2071. KT tải; người duyệt là TK khác (OW, hoặc KT khác). File ở *Chờ duyệt*; báo dòng lỗi; tải lại cùng file không tạo trùng. Đơn tạo từ file mang **nhãn nguồn**.

**S-D5 Hàng đợi đơn bất thường của Kế toán** — FR-21 L1175–1179, FR-24 L1251, FR-67 L1936.
- Đơn chưa quy được (Sub_id không hợp lệ/thiếu; Hành động chuyển đổi ngoài tập được trả; MTT: `click_id` không tồn tại/hết hạn/thuộc Nhà bán khác).
- Đơn trùng hai Chương trình (đơn bị loại).
- Đơn thuộc Ngành hàng bị chặn.
- Đơn ghép tay rồi đồng bộ về với Sub_id khác → **cờ xung đột**.
- Đơn MTT đổi `click_id`/Mã sale sau khi đã quy → cờ xung đột cho NB (FR-103 L2535).
- PRD không nói các hàng này là một màn hay nhiều màn.

### Khu vực E. Sổ & chi trả

**S-E1 Hàng đợi xác minh Yêu cầu chi trả** — FR-28, FR-29 L1342–1381, FR-3 L644, FR-89, FR-96, NFR-15.
- Vai trò: KT xác minh; nhận việc (NFR-15).
- Mỗi yêu cầu hiện: Sổ (Sổ hoàn tiền / Sổ hoa hồng sale), Kỳ chi trả, số tiền yêu cầu, Khấu trừ thuế theo loại, số tiền thực chuyển, Phí chuyển khoản, **bản sao Tài khoản nhận tiền tại thời điểm chốt** (che với vai trò không có quyền; KT xem đầy đủ khi xử lý chi trả, ghi Nhật ký), Loại người nhận (bản chụp), phiên bản Chính sách thuế.
- Khi xác minh thấy: **danh sách Bút toán cấu thành**, **các cờ rủi ro**, nhãn **"tài khoản mới"**, nhãn **nguồn file đối soát** / nguồn nhập tay (MTT), nhãn **"cần hóa đơn đầu vào"** (Sale doanh nghiệp `[A]`), "đang tranh chấp" (Sổ hoa hồng sale).
- Nút: **Xác minh** / **Từ chối (lý do bắt buộc)**.
- Khóa nút với: Thành viên liên quan; TK vừa gỡ cờ Thành viên đó; quy tắc hai bước liên tiếp.

**S-E2 Lô chi trả** — FR-29 L1360, L1375–1376.
- Vai trò: KT gom yêu cầu Đã xác minh của kỳ vào Lô rồi gửi phê duyệt `[A]`; OW phê duyệt từng yêu cầu hoặc cả Lô.
- Trạng thái Lô: *Đang soạn, Chờ phê duyệt, Đã phê duyệt, Bị trả lại*. Mỗi Lô thuộc đúng một Kỳ chi trả; một kỳ có một hoặc nhiều Lô.
- Màn phê duyệt của OW: **tổng tiền, số yêu cầu, các cờ của Lô**. Gỡ yêu cầu khỏi Lô → về Đã xác minh; Lô Bị trả lại → mọi yêu cầu về Đã xác minh. PRD không nói lý do trả lại Lô có bắt buộc không.
- Yêu cầu "cần hóa đơn đầu vào" không sang Đã phê duyệt tới khi KT đánh dấu đã nhận hóa đơn `[A]` (FR-96 L1600).
- Chính sách thuế áp theo phiên bản hiệu lực lúc OW phê duyệt Lô; khấu trừ khác số đã tính → yêu cầu bị gỡ khỏi Lô, sang Cần xác minh lại, báo số mới cho người nhận (FR-89 L1406).

**S-E3 Chuyển khoản thủ công** — FR-29 L1364–1371, FR-30 L1383–1395, Add §F.
- Vai trò: KT, OW (ghi Đã chuyển; tải file và QR).
- Với Lô đã phê duyệt: **file danh sách chuyển khoản** (ngân hàng, số TK, tên chủ TK, số tiền thực chuyển, nội dung CK có mã yêu cầu) và **mã QR** từng yêu cầu (VietQR/NAPAS 247 gợi ý). File và QR **có mã phiên bản**; yêu cầu đổi trạng thái → phiên bản hết hiệu lực, hệ thống báo KT tải lại. Mỗi lần tải ghi Nhật ký.
- **Ô nhập tên chủ tài khoản ngân hàng trả về** → hệ thống chuẩn hóa (in hoa, không dấu) và so với bản sao; **khớp** mới mở nút Đã chuyển; **không khớp** → chuyển *Bị từ chối* lý do "Tên chủ tài khoản không khớp". Thiết kế trường để sau này tra tên tự động (Add §F L169).
- Ô **mã giao dịch ngân hàng** (duy nhất toàn hệ thống; nhập trùng trả kết quả cũ).
- Ngay trước Đã chuyển hệ thống kiểm lại: Số dư khả dụng sau trừ không âm, không cờ chặn chi, không bị khóa.
- **Nhập hàng loạt** từ file kết quả ngân hàng: bắt buộc cột tên người nhận ngân hàng trả về; dòng thiếu tên/không khớp không được Đã chuyển; nhập lại cùng file không sinh Bút toán mới.
- **Chuyển thất bại**: KT ghi + **đính bằng chứng** (thông báo lỗi/hoàn tiền của ngân hàng); một TK khác xác nhận.
- **Sự cố chi trả** (sai người nhận, sai số tiền): ghi người chịu trách nhiệm, số tổn thất; Thành viên vẫn được chi đúng; tiền chi thừa thu bằng Điều chỉnh âm có duyệt.

Máy trạng thái Yêu cầu chi trả (L1346–1358):

| Từ | Đến | Ai | Lý do | Thông báo |
|---|---|---|---|---|
| — | Mới | Hệ thống lúc chốt | — | Thành viên: số tiền, TK che, ngày chi |
| Mới, Đã xác minh, Cần xác minh lại, Đã phê duyệt | Đã hủy | Hệ thống khi đổi TK sau chốt | "Tài khoản nhận tiền đã thay đổi" | Thành viên |
| Mới, Cần xác minh lại | Đã xác minh | KT | — | Thành viên |
| Mới, Đã xác minh, Cần xác minh lại | Bị từ chối | KT | **bắt buộc** | Thành viên kèm lý do |
| Đã xác minh | Đã phê duyệt | OW theo Lô | — | Thành viên |
| Đã phê duyệt | Bị từ chối | OW hoặc KT | **bắt buộc**, gồm "Tên chủ tài khoản không khớp" | Thành viên, email (nếu có) + kênh |
| Đã phê duyệt | Đã chuyển | KT, sau khi tên khớp và nhập mã GD | — | Thành viên kèm mã GD |
| Đã phê duyệt | Chuyển thất bại | KT ghi + bằng chứng; TK khác xác nhận | — | Thành viên: kiểm tra TK nhận tiền |
| Mới, Đã xác minh, Đã phê duyệt | Cần xác minh lại | Hệ thống (thu hồi, cờ, khóa; Sale: đơn tranh chấp) | — | **Kế toán** |
| Đã chuyển | Hoàn tất | Hệ thống khi khớp sao kê | — | — |
| Đã chuyển | Bị hoàn trả | KT ghi (căn cứ duy nhất: dòng ghi có trả về); TK khác duyệt | — | Thành viên |

- Cần xác minh lại → gỡ khỏi Lô, file/QR vô hiệu. TK "cần kiểm tra" sau Bị từ chối do tên / Chuyển thất bại → không tạo yêu cầu tới khi Thành viên sửa/xác nhận lại `[A]`.
- Không chuyển được Đã chuyển → thất bại khi chưa đối chiếu sao kê.

**S-E4 Đối chiếu chi trả (nhập sao kê + hàng đợi lệch)** — FR-90 L1411–1427.
- Vai trò: KT, OW.
- Nhập sao kê TK chi trả theo Kỳ chi trả (CSV/Excel của ngân hàng). Khớp theo mã yêu cầu trong nội dung CK. Khớp đúng một dòng, đúng số tiền → tự *Hoàn tất*.
- Loại lệch (mỗi loại một mục hàng đợi KT + cảnh báo OW): dòng chuyển không có yêu cầu; yêu cầu chuyển hai lần; số tiền lệch; Đã chuyển mà không thấy trên sao kê; dòng ghi có trả tiền về.
- Đóng mục chỉ khi có kết luận: **ghi Sự cố chi trả / ghi Bị hoàn trả / ghi chú giải thích**. Nhập lại sao kê không khớp trùng. Khớp cả Yêu cầu hoàn tiền NBTT.
- Cảnh báo: Đã chuyển quá 7 ngày chưa khớp → OW `[A]`.

**S-E5 Bút toán Điều chỉnh & ghi nhận thủ công** — FR-26, FR-67, ma trận L456–457.
- Đề xuất: KT, CS, RR. Duyệt: OW; KT ◐ dưới ngưỡng tự duyệt và không phải người đề xuất. Ghi nhận thủ công (từ Khiếu nại): CS đề xuất, **KT duyệt** (FR-67 L1931).
- Màn duyệt cần hiện: số tiền, dương/âm, Thành viên, cộng dồn 30 ngày so với ngưỡng 200.000đ / 500.000đ `[A]`, đơn liên quan, giá trị trước/sau.
- Thu hồi đến sau thời hạn thu hồi tối đa: ghi Sổ cái, chỉ trừ vào Thành viên khi OW duyệt (FR-26 L1282).

**S-E6 Hàng đợi Xóa nợ** — FR-26 L1283. Số dư khả dụng âm > 180 ngày `[A]`. KT đề xuất, OW duyệt; Bút toán Xóa nợ đưa số dư về 0, ghi Tổn thất. Báo cáo tuổi nợ (FR-74).

**S-E7 Tra cứu Sổ của Thành viên / Sale** — FR-27, FR-113. PRD không mô tả màn Sổ phía CMS riêng; CS "tra cứu Thành viên" (L413) và xem Đơn theo Thành viên. Dữ liệu sẵn có: 3 con số, Bút toán (loại, trạng thái *chờ duyệt / khả dụng*, phiên bản Chính sách), Lượt chuyển đổi, Yêu cầu chi trả. Sổ hoa hồng sale: trạng thái *chờ duyệt · Chờ nhãn hàng thanh toán · đã khả dụng · đã chi ở Kỳ chi trả [tháng] · bị hủy*.

### Khu vực F. Chính sách (hoàn tiền, Thưởng khuyến mại, giới thiệu, phí, thuế)

**S-F1 Danh sách Chính sách & phiên bản** — FR-34 L1609–1621.
- 5 loại: Chính sách hoàn tiền, Thưởng khuyến mại, Chính sách giới thiệu, Chính sách phí, Chính sách thuế.
- Trạng thái phiên bản: *Nháp → Chờ duyệt → Đã phê duyệt (Đã lên lịch / Đang hiệu lực / Hết hiệu lực) / Bị trả lại*. Thuộc **lớp nền** hoặc **lớp theo kỳ**; Kỳ hiệu lực `[bắt đầu, kết thúc)` giờ Asia/Ho_Chi_Minh.
- Phiên bản đã phê duyệt **không sửa được** → tạo phiên bản mới. Chặn phê duyệt: cùng lớp chồng lấn Kỳ hiệu lực trên cùng bộ chọn; thời điểm bắt đầu ở quá khứ (không hồi tố; người soạn phải dời rồi gửi lại).
- OW: **Dừng khẩn cấp** (kết thúc ngay; theo kỳ → lớp nền; nền → bản nền trước; báo QC) và **Hủy lịch** (phiên bản Đã lên lịch chưa hiệu lực). Ghi Nhật ký.
- Công khai cho Thành viên: QC chọn công khai kỳ đã lên lịch (FR-37 L1646).

**S-F2 Soạn Chính sách hoàn tiền** — FR-31 L1442–1456. QC, OW.
- Quy tắc: bộ chọn trên Lĩnh vực, Nhà bán, Chương trình, Ngành hàng, Sản phẩm, Hành động chuyển đổi; Tỉ lệ chia 0–100%; có quy tắc mặc định.
- Thứ tự thắng: Sản phẩm > Chương trình + Ngành hàng > Chương trình > Nhà bán + Ngành hàng > Ngành hàng > Nhà bán > Lĩnh vực > mặc định; cùng cấp, có lọc Hành động chuyển đổi thắng `[A]`; lớp theo kỳ luôn thắng lớp nền.
- Chặn phê duyệt: hai quy tắc cùng cấp, cùng lọc, cùng khớp một đơn.
- **Cảnh báo (không chặn)** Tỉ lệ chia ngoài dải tham chiếu **60–80%** (cấu hình được).
- Ví dụ có lời giải để làm dữ liệu mẫu: lớp nền Thời trang 70%, Shopee 65%; lớp kỳ 12/12 Shopee+Thời trang 80%; Trip.com 70% / Trip.com qua Awin 0%.

**S-F3 Thưởng khuyến mại** — FR-32 L1458–1477. QC.
- Trường mỗi quy tắc: **số tiền mỗi đơn**; Kỳ hiệu lực; phạm vi (Lĩnh vực / Nhà bán / Ngành hàng / Sản phẩm); điều kiện tùy chọn (chỉ đơn Đã duyệt đầu tiên của Thành viên mới; giá trị đơn tối thiểu); trần thưởng mỗi Thành viên; **tổng ngân sách** (thiếu thì không phê duyệt được).
- Hết ngân sách → quy tắc tự dừng, QC nhận thông báo. Ví dụ 12.12: +5.000đ/đơn.

**S-F4 Chính sách giới thiệu** — FR-33 L1479–1497. QC.
- Loại quy tắc kết hợp được: (a) thưởng cố định khi đơn Đã duyệt đầu tiên; (b) toàn bộ/tỉ lệ phần giữ lại của đơn đầu tiên; (c) X% Hoa hồng Chủ hệ thống nhận từ mọi đơn trong thời hạn.
- Tham số: thời hạn Quan hệ giới thiệu (ngày từ khi đăng ký); trần thưởng mỗi Quan hệ; trần mỗi Người giới thiệu mỗi tháng; điều kiện tùy chọn "khách mới của Nhà bán". Một cấp; không quy tắc thu phí.

**S-F5 Chính sách phí** — FR-94 L1499–1543. QC, OW soạn; chế độ đội nhỏ **không** áp.
- Quy tắc phí **7 trường bắt buộc** (trường không áp dụng ghi "không áp dụng"): bên chịu phí (NBTT / Sale; sự kiện chi trả thêm Thành viên); sự kiện (đơn Đã duyệt, nạp tiền, chi trả, định kỳ, một lần, quá hạn thanh toán, quảng bá); cách tính (%, cố định, theo bậc, kết hợp); cơ sở (Hoa hồng gốc, Giá trị thuần, Hoa hồng thực tế, số tiền nạp, số tiền chi); giới hạn (min/max mỗi lần, tối thiểu tháng, miễn/giảm theo đợt); phạm vi (phía Nhà bán: mặc định → Lĩnh vực → Chương trình → NBTT/Hợp đồng → Ngành hàng → SP; phía Sale: mặc định → Lĩnh vực → Chương trình → NBTT → Hạng sale → từng Sale); cờ **"hoàn được"**.
- **Tham số chi trả** (bắt buộc cả hai, thiếu không phê duyệt): ngưỡng Thành viên 50.000đ `[A]`, Sale 200.000đ `[A]`. Phí chuyển khoản Thành viên 0đ `[A]`.
- 12 loại Phí có sẵn (bảng L1514–1527). Biểu khởi điểm `[A]`: Phí dịch vụ 20% Hoa hồng gốc hoặc 3% Giá trị thuần; thuê bao 0đ; Phí phía Sale 0đ.
- Phiên bản **tăng Phí** của Sale/NBTT phải bắt đầu **≥7 ngày** sau thời điểm duyệt `[A]`; hệ thống tự báo bên chịu phí.

**S-F6 Chính sách thuế** — FR-96 L1577–1607. KT, OW soạn; OW duyệt; chế độ đội nhỏ không áp.
- Quy tắc: Loại người nhận (Thành viên, Sale cá nhân, Sale hộ kinh doanh, Sale doanh nghiệp); loại thuế (TNCN / GTGT); tỉ lệ; ngưỡng; cách áp ngưỡng (toàn bộ / phần vượt); cơ sở (mỗi lần chi / cộng dồn năm); Kỳ hiệu lực; **căn cứ pháp lý**.
- **Mặc định không khấu trừ**. Hai mẫu dựng sẵn (mặc định không áp): "Khấu trừ thay 5% GTGT + 5% TNCN" (Sale cá nhân, hộ KD); "10% cho khoản từ 5 triệu đồng/lần (tiền công)". Mẫu khấu trừ thay **tắt tới khi có trả lời công văn** (ĐK-13); OW chỉ bật trước khi KT yêu cầu, **lý do ghi Nhật ký**.
- Cảnh báo (không chặn chi `[A]`): tổng chi năm theo Số định danh vượt **1 tỷ đồng** và khi đạt **80%** → KT và Sale.

**S-F7 Mô phỏng Chính sách** — FR-35 L1623–1633. QC (KT cho thuế).
- Chạy trên **đơn mẫu** hoặc **đơn thật của một kỳ đã qua**. Kết quả so với phiên bản đang hiệu lực: tổng tiền ghi cho Thành viên, Thưởng giới thiệu, phần Chủ hệ thống giữ lại; danh sách tổ hợp quy tắc vượt Hoa hồng (bị cắt theo Trần tiền ghi mỗi đơn); Thưởng khuyến mại là dòng chi phí trợ giá riêng kèm tổng ngân sách. MTT và mọi Chính sách phí: **4 con số** cho từng đơn và tổng (Nhà bán trực tiếp trả, Sale nhận, Thành viên được hoàn, Chủ hệ thống giữ lại). Chính sách thuế: chạy trên Yêu cầu chi trả của một kỳ đã qua, hiện khấu trừ theo Loại người nhận.
- Không sinh Bút toán thật. Kết quả **đính vào yêu cầu duyệt**.

**S-F8 Phê duyệt Chính sách** — FR-36 L1635–1642. OW. Phê duyệt / **Trả lại kèm góp ý**. Thấy kết quả mô phỏng và **tổng ngân sách Thưởng khuyến mại trước khi phê duyệt**. Ghi Nhật ký phê duyệt, trả lại, thời điểm hiệu lực thực tế.

### Khu vực G. Khiếu nại

**S-G1 Hàng đợi Khiếu nại** — FR-66 L1916–1927, FR-67 L1929–1942, NFR-15.
- Vai trò: CS, KT (Thành viên); NB (đơn MTT và Khiếu nại của NBTT); CN (◐ loại Phí, hóa đơn); OW (MTT).
- Nhận việc (NFR-15). Định tuyến: đơn MTT → NB; Khiếu nại NBTT → NB, loại Phí/hóa đơn → CN.
- Loại từ Thành viên: "đơn không được ghi nhận", "số tiền sai", "đơn bị hủy sai", "bị gắn cờ sai", "chi trả chưa nhận". Sale: về đơn của mình, gồm "đơn bị hủy sai". NBTT: Phí, hóa đơn, cờ gian lận, tạm dừng Chiến dịch.
- Trường: mã đơn của Nhà bán, ảnh chụp, Lượt chuyển đổi liên quan; luồng trao đổi.
- Trạng thái: *Mới → Đang xử lý → Chờ Thành viên → Đã giải quyết / Từ chối*; Chờ Thành viên → Đang xử lý khi người gửi trả lời. Với NBTT, Nhà bán ở vị trí Thành viên. PRD không nói lý do Từ chối có bắt buộc hay không (UJ-11: "Vy thấy lý do").
- **SLA** 3 ngày làm việc `[A]`; sắp quá hạn → CS.
- Công cụ trong màn: tra cứu Lượt chuyển đổi, Đơn chưa quy được; **đề xuất ghi nhận đơn thủ công** (điều kiện: đơn có trong báo cáo kênh; Lượt chuyển đổi của chính Thành viên, cùng Nhà bán và Chương trình, trong cửa sổ cookie trước Thời điểm đặt đơn, giá trị khớp). MTT: bằng chứng lượt click theo `click_id`, mã đơn, ảnh xác nhận, **postback lưu nguyên bản**; không cần đơn trong báo cáo của Nhà bán, cần click hợp lệ hoặc Mã sale.
- Kết luận MTT "Sale đúng" → NB đề xuất ghi đơn hoặc Giao dịch bù trừ do nền tảng khởi tạo → Chủ Nhà bán có **7 ngày** phản đối `[A]` → OW duyệt.

### Khu vực H. Chống gian lận

**S-H1 Hàng đợi cảnh báo gian lận** — FR-70, FR-71 L2244–2246, FR-116 L2281.
- Vai trò: RR (chính); NB rà nhóm quy tắc phía Nhà bán.
- Mỗi cảnh báo kèm **bằng chứng** (MTT: lượt click, CTC, nguồn truy cập). Không tự khóa, trừ quy tắc đánh dấu **"tự khóa"**.
- Nguồn: tài khoản liên kết (FR-70); quy tắc bất thường (FR-71); quy tắc MTT (FR-116); đơn kênh gắn cờ (*Bị gắn cờ*, chuyển RR, FR-21); Chủ Nhà bán báo nghi gian lận đơn đã khóa (FR-106).
- Thao tác đơn: xác nhận gỡ cờ (sau khi kênh gỡ; MTT RR gỡ không cần kênh) → đơn về trạng thái trước; xác nhận gian lận → Đã hủy (MTT: tạo Giao dịch bù trừ do nền tảng khởi tạo). Quy lại Đơn tự mua đã khóa cần RR duyệt (FR-112 L2781).

**S-H2 Cờ trên Thành viên / Sale** — FR-70 L2218–2231.
- Hai mức: **Chặn chi** (trùng TK nhận tiền hoặc SĐT; chỉ TK khai sau bị chặn; trùng danh sách chặn băm; Sale trùng SĐT/TK/Số định danh) và **Chấm điểm rủi ro** (thiết bị, dải IP, tên gần giống, địa chỉ giao hàng).
- RR xử lý cờ chặn chi trong **3 ngày làm việc** `[A]`; quá hạn → OW.
- Bảng "sự kiện × Sổ" (FR-100 L2482–2488) quyết định cờ chặn Sổ nào.

**S-H3 Cấu hình quy tắc** — FR-71 L2235–2241, FR-116 L2262–2278.
- Vai trò: RR; đổi ngưỡng quy tắc MTT: RR đề xuất, OW duyệt.
- FR-71 mặc định `[A]`: >10 đơn/ngày/Thành viên; tỉ lệ hủy >50% với ≥10 đơn/30 ngày; ≥3 đơn cùng SP, mỗi đơn ≥5.000.000đ, trong 7 ngày; Thưởng giới thiệu tháng gấp 3 TB 3 tháng; Hoa hồng thực tế/đơn > 500.000đ hoặc > Trần; ≥3 Người được giới thiệu cùng dấu vết. Cờ "tự khóa" mỗi quy tắc.
- FR-116 MTT `[A]`: CTC <5 giây gắn cờ, <15 giây cộng điểm; đơn trễ >30% sau 24h; CVR: MXH 3%, coupon 15%, email 25%; proxy gắn cờ, xem lại 1–2 tuần; hủy/trả theo Sale >30% với ≥10 đơn/30 ngày (báo cáo tuần); trùng danh tính; tự mua (3 dấu hiệu); Mã sale tăng đột biến gấp 3 TB 4 tuần; Mã nhúng lệch giá gấp 5 lần, >50% đơn Mã nhúng bị hủy "Nhà bán chưa xác nhận" với ≥10 đơn/90 ngày. Quy tắc phía Nhà bán (NB rà): `channel` mạng khác >30%/30 ngày; `event_time` sớm hơn postback đầu >48h; tỉ lệ đơn/click < ½ trung vị Ngành hàng; hủy "trả hàng" > 2× mức chung; `commission_group` lệch ánh xạ. Ngưỡng chỉnh theo Chiến dịch hoặc loại kênh.

**S-H4 Khóa Thành viên** — FR-72 L2248–2258.
- Tạm khóa: RR, AV, OW, **kèm lý do**. Khóa vĩnh viễn: RR hoặc AV đề xuất → OW duyệt, kèm **quyết định Số dư**: "giữ để chi" hoặc "hủy theo điều khoản" (lựa chọn "hủy" chỉ hiện khi Điều khoản đã có điều tương ứng, §13 Q15). Áp riêng từng Sổ.
- Hệ quả hiển thị: Yêu cầu chi trả chưa Đã chuyển → Cần xác minh lại; SĐT, TK nhận tiền vào danh sách chặn dạng băm.

### Khu vực I. Mạng trực tiếp (§5.19)

**S-I1 Sàng lọc & mở Nhà bán trực tiếp** — FR-97 L2374–2387.
- Vai trò: NB, AV, OW sàng lọc và đề xuất mở; OW duyệt mở.
- Hồ sơ: tên DN/hộ KD, MST, giấy ĐKKD, website riêng (xác minh tên miền bằng tệp/DNS `[A]`), nền tảng web, Lĩnh vực và Ngành hàng, giấy chứng nhận SP đặc biệt, TK ngân hàng nhận hoàn, hình thức thu tiền.
- Mỗi lần sàng lọc lưu: **người sàng lọc, căn cứ, kết quả, ngày**. Không đạt → Nhà bán nhận lý do. Nhắc sàng lọc lại mỗi 12 tháng `[A]`. Hồ sơ trùng MST hoặc tên miền bị chặn và chuyển NB.
- Điều kiện *Đang mở* (checklist): đạt sàng lọc; hình thức thu tiền hiệu lực; Kiểm tra tích hợp đạt; OW duyệt.
- Trạng thái hợp đồng thêm *Đang chuyển*, *Đang chấm dứt*.

**S-I2 Chiến dịch (rà, tạm dừng)** — FR-99 L2404–2438.
- Vai trò: NB, OW rà; Chủ Nhà bán tạo trong Cổng Nhà bán.
- Trường: phạm vi (SP/Ngành hàng/cả website); quy tắc hoa hồng từ thư viện; cookie window (mặc định 30, tối đa 90); thời hạn trả hàng; cờ tự duyệt; Kỳ hiệu lực; Sale được tham gia (mọi Sale / theo Hạng sale / chỉ Sale được Nhà bán duyệt); giới hạn nguồn traffic (M13).
- Trạng thái: *Nháp, Đang chạy, Tạm dừng do thanh toán, Nhà bán tạm dừng, Nền tảng tạm dừng, Đã kết thúc*. NB: mọi trạng thái (trừ Đã kết thúc) → *Nền tảng tạm dừng* **kèm lý do**; về trạng thái trước khi khắc phục.
- Cảnh báo cho NB: quy tắc hoa hồng vượt ngưỡng bất thường của Ngành hàng `[A]`; `campaign_id` postback khác Chiến dịch của `click_id`; đơn quá hạn duyệt; tổng Giao dịch bù trừ 30 ngày >10% Tổng Nhà bán trả `[A]`; tỉ lệ hủy >30%/30 ngày với ≥20 đơn `[A]`.

**S-I3 Kiểm tra tích hợp (xem kết quả)** — FR-107 L2596–2615, FR-104 L2556–2557. NB xem kết quả của mọi NBTT. 8 bước, mỗi bước đạt / không đạt + lý do + gợi ý sửa / "không áp dụng". Lưu theo ngày, Bộ kết nối, phiên bản plugin. Định kỳ không đạt → Chủ Nhà bán và NB cảnh báo, hạn khắc phục 14 ngày `[A]`, quá hạn Chương trình *Tạm dừng*. Cảnh báo "tích hợp có thể đã hỏng" (7 ngày không có postback `[A]`), plugin bị gỡ/mất quyền.

**S-I4 Hồ sơ Sale** — FR-100 L2440–2492.
- Vai trò: NB duyệt tay hồ sơ có cờ (không cờ thì tự duyệt), gán Hạng sale (đổi hạng khác Phí cần OW); NB, RR tạm khóa/mở; khóa vĩnh viễn NB/RR đề xuất, OW duyệt; KT kiểm MST (hộ KD, DN) bằng tra cứu công khai, đặt thuộc tính **"có hợp đồng lao động hoặc quan hệ tiền công với Chủ hệ thống"**.
- Trường: họ tên, SĐT, email; Tên hiển thị của Sale; loại Sale (+ tên, MST); **Số định danh của Sale** (che; xem đầy đủ OW, KT khi chi trả/bảng kê; ghi Nhật ký mỗi lần xem); kênh bán hàng (loại + địa chỉ); TK nhận tiền của Sale (mặc định tham chiếu TK Thành viên); trạng thái eKYC.
- Trạng thái: *Chờ duyệt, Đã duyệt, Bị từ chối, Tạm khóa, Khóa vĩnh viễn, Đã đóng*. Bị từ chối → Sale nhận lý do.
- Cấu hình OW: thời điểm bắt buộc khai Số định danh ("trước Yêu cầu chi trả đầu tiên của Sổ hoa hồng sale" mặc định / "lúc đăng ký làm Sale"), ghi Nhật ký.

**S-I5 Giao dịch bù trừ** — FR-108 L2629–2639.
- Đề xuất: NB (từ yêu cầu của Chủ Nhà bán, ≤30 ngày sau khóa `[A]`); do nền tảng khởi tạo: RR hoặc NB. Duyệt: OW (không duyệt đề xuất của mình); CN ◐ dưới ngưỡng tự duyệt, không với GD do nền tảng khởi tạo.
- Đơn mang nhãn **"đang tranh chấp"**; Sale có 7 ngày phản hồi; NB kết luận trong 14 ngày `[A]`.
- Màn duyệt hiện **"Chủ hệ thống chịu X đ"** khi số hoàn cho Nhà bán > số thu hồi được của Sale và Thành viên (ghi Tổn thất).
- Kết quả: toàn phần → đơn *Bị thu hồi*; một phần → giữ Đã duyệt; Phí chỉ hoàn khi cờ "hoàn được".

**S-I6 Tiền vào: sao kê, khớp, hàng đợi** — FR-109 L2651–2662, FR-111 L2709–2717, FR-117 L2723–2737.
- Vai trò: CN nhập sao kê; TK khác duyệt file; CN khớp tay, TK khác xác nhận; đảo khớp CN đề xuất, OW duyệt.
- File sao kê *Chờ duyệt*; chưa duyệt không cộng tiền. Khớp theo Mã nạp hoặc mã hóa đơn; khóa chống trùng = mã GD ngân hàng.
- Hàng đợi CN: dòng chưa khớp; nạp sai/thiếu Mã nạp; dòng không mã GD; nhãn **"có thể nạp trùng"** (cùng NB, cùng số tiền, trong 24h); **"chờ hoàn trả"** (không được phép nhận, tên người chuyển không khớp; hoàn trong 5 ngày làm việc `[A]`); thanh toán nhiều mã hóa đơn còn dư. Nạp hộ chỉ nhận khi OW duyệt + văn bản ủy quyền.
- Lệch (dòng chưa khớp; đã ghi mà không thấy trên sao kê; tổng lệch số dư đầu/cuối kỳ; hai file chồng ngày khác số) → mục hàng đợi + cảnh báo OW; quá 3 ngày làm việc `[A]` → OW cảnh báo lần nữa. Đóng mục: khớp tay có xác nhận / "chờ hoàn trả" / ghi Sự cố / ghi chú.
- Đảo khớp: ghi Sự cố, có người chịu trách nhiệm.

**S-I7 Hóa đơn, chứng từ, Hạn mức công nợ, hàng đợi xử lý nợ** — FR-110 L2667–2683, FR-111 L2700–2721.
- Lập, gửi hóa đơn: CN, OW. Hạn mức công nợ: CN đề xuất, OW duyệt (cấu hình TC).
- Hóa đơn đối soát từng đơn: mã đơn, Thời điểm đặt đơn, Giá trị thuần, Hoa hồng gốc, từng Phí, Hoa hồng sale chuyển cho Sale, Tổng Nhà bán trả; Phí không gắn đơn; Giao dịch bù trừ; dòng "trừ tiền trả trước". Hóa đơn GTGT chỉ Doanh thu của nền tảng + thuế. Bảng kê tháng (Tài khoản trả trước). Hạn thanh toán ngày 10 `[A]`. Hóa đơn đã xuất không sửa; điều chỉnh qua hóa đơn điều chỉnh.
- **Hàng đợi xử lý nợ** (hóa đơn quá hạn 90 ngày `[A]`; phần thiếu trả trước quá 15 ngày thành hóa đơn đòi tiền): OW chọn **tiếp tục đòi** hoặc **ghi Tổn thất**; với Hoa hồng sale đang chờ: **Chủ hệ thống tự chi (ghi Tổn thất)** hoặc **hủy theo Điều khoản Sale** (mã lý do "Nhà bán không thanh toán"); áp theo Nhà bán. Mục >30 ngày chưa quyết → OW cảnh báo `[A]`. Sale nhận thông báo.

**S-I8 Chuyển hình thức thu tiền** — FR-119 L2685–2698. CN đề xuất cùng Hạn mức, OW duyệt. Trường: ngày hiệu lực, chiều chuyển. Trạng thái Nhà bán *Đang chuyển*. Hệ thống tự tạo yêu cầu cho mọi NBTT trả trước khi OW tắt công tắc Tài khoản trả trước.

**S-I9 Yêu cầu hoàn tiền cho Nhà bán trực tiếp** — FR-118 L2739–2756.
- Lý do (chọn 1): hoàn Số dư trả trước ở Ngày quyết toán; hoàn số dư còn lại khi chuyển sang Hợp đồng đối soát; hoàn nạp trùng/nhầm/không được phép nhận/bên thứ ba chuyển; hoàn Tiền Nhà bán trả thừa; hoàn số dư có của Hợp đồng đã chấm dứt.
- Luồng như FR-29: CN đề xuất → OW duyệt → CN ghi Đã chuyển → *Hoàn tất* khi khớp sao kê; nhánh *Bị từ chối, Chuyển thất bại, Bị hoàn trả*. Nhập tên chủ TK ngân hàng trả về; phải khớp tên DN đã sàng lọc (hoặc tên người chuyển trên sao kê). TK nhận hoàn đổi trong 7 ngày → không tạo được.

**S-I10 Đổi TK nhận hoàn của NBTT (xác minh)** — FR-98 L2401. NB xác minh **có chứng từ**; tên khớp tên DN đã sàng lọc; khóa hoàn 7 ngày `[A]`.

**S-I11 Chấm dứt hợp đồng** — FR-120 L2758–2769. Chủ NB yêu cầu hoặc NB đề xuất khi vi phạm; OW duyệt. Hiển thị **Ngày quyết toán** = ngày chấm dứt + cookie window dài nhất + Thời hạn khóa đơn dài nhất + thời hạn gửi Giao dịch bù trừ. Chấm dứt vì vi phạm: chỉ cho OW chọn "hoàn" tới khi có căn cứ (§13 Q42). Nhà bán không hoạt động 12 tháng → nhắc; 30 ngày sau → OW nhận đề xuất chấm dứt `[A]`.

**S-I12 Xuất thông tin cho cơ quan quản lý TMĐT** — FR-115 L2838. OW. Xuất Hồ sơ Sale, Link sale, lượt click, đơn theo Nhà bán, SP hoặc khoảng thời gian; mục tiêu 24 giờ `[A]`; ghi Nhật ký; Hồ sơ Sale ghi "do Sale tự khai, chưa xác thực".

### Khu vực J. Hệ thống

**S-J1 Tài khoản quản trị** — FR-59 L1816–1827. SA (◐), OW.
- Trường: đăng nhập, 2FA, Vai trò (nhiều), trạng thái (hoạt động / khóa), **Thành viên liên quan**, **NBTT và Sale liên quan** (tự khai + hệ thống phát hiện).
- Thao tác: tạo, khóa, mở, gán Vai trò. Vai trò có Quyền tài chính: trạng thái chờ OW duyệt + đếm ngược 24 giờ `[A]`. PRD không nói tên trạng thái chờ.

**S-J2 Vai trò & Quyền** — FR-60, FR-61. Danh mục Quyền (chọn để tạo Vai trò tùy chỉnh); hệ thống báo lỗi khi tổ hợp vi phạm tách quyền; khóa Quyền tài chính với SA.

**S-J3 Tích hợp & khóa API, Nguồn dữ liệu** — FR-68 L2195–2202, NFR-12 L2918–2921.
- SA quản lý khóa API/thông tin xác thực của Bộ kết nối, Nguồn dữ liệu, kênh thông báo, LLM; bật/tắt từng tích hợp. Thông tin xác thực **không hiển thị lại toàn bộ** sau khi lưu.
- **Bảng sức khỏe**: lần gọi thành công gần nhất, tỉ lệ lỗi 24 giờ, hạn mức còn lại.
- Nguồn dữ liệu: loại (API chính thức / feed / không chính thức), trạng thái điều khoản + bằng chứng, thứ tự ưu tiên (FR-11). Nguồn không chính thức chỉ bật khi OW duyệt, nhãn **best-effort**.
- Cảnh báo: 5 lỗi liên tiếp hoặc >20% lỗi trong 15 phút `[A]` → SA, AV.

**S-J4 Công tắc tính năng** — FR-91 L2180–2193. OW, SA; ba công tắc **chỉ OW**: Tài khoản trả trước, Mạng trực tiếp, eKYC Sale.
- Danh sách tối thiểu: Yêu cầu chi trả, Social Publisher đăng công khai, Cảnh báo giá, ghép Nhóm SP tương đương, Deal, Lịch sử giá, Kho Voucher, Sản phẩm nổi bật, Mạng trực tiếp, Tài khoản trả trước (bật từ ra mắt), Mã nhúng JavaScript, eKYC Sale (mặc định tắt). Phạm vi: toàn hệ thống / theo Lĩnh vực / theo Nhà bán. Không có công tắc Giới thiệu.
- Ghi Nhật ký mọi thay đổi. Gắn với Điều kiện ra mắt §9.3 (phần chưa đạt ra mắt ở trạng thái tắt).

**S-J5 Cấu hình hệ thống do Owner** — FR-2 L628, FR-100 L2457, §4.2 L509. Thời điểm khai Tài khoản nhận tiền ("lúc đăng ký" / "trước Yêu cầu chi trả đầu tiên"); thời điểm khai Số định danh Sale; **chế độ đội nhỏ**. Ghi Nhật ký.

**S-J6 Thay đổi cấu hình tài chính (đề xuất/duyệt)** — §4.2 L512–515. Danh sách đề xuất chờ OW (TK khác người đề xuất). Giá trị trước/sau; hiệu lực từ lúc duyệt; lịch Kỳ chi trả và ngưỡng chỉ áp từ kỳ chưa chốt (FR-28 L1339). PRD không nói có màn gộp; các đề xuất nằm rải ở S-C3, S-C4, S-I7.

**S-J7 Nhật ký kiểm toán** — FR-75 L2331–2353. OW, SA; KT ◐ phần tài chính.
- Cột: người thực hiện, Vai trò, thời điểm, đối tượng, giá trị trước và sau (**dữ liệu nhạy cảm được che**), địa chỉ IP. Không vai trò nào sửa/xóa. Lưu ≥5 năm `[A]`.
- Danh mục thao tác được ghi (L2333–2348): bài đăng; chi trả; Điều chỉnh; Chính sách; cấu hình, tích hợp, Vai trò, Quyền; khóa/mở Thành viên; **xem Tài khoản nhận tiền đầy đủ**; **xuất file có dữ liệu cá nhân**; file đối soát; Quyền hoàn tiền; cấu hình tài chính; chạy lại đồng bộ; Xóa nợ, Sự cố, Chuyển thất bại, Bị hoàn trả, đối chiếu; toàn bộ thao tác MTT; Công tắc tính năng, chế độ đội nhỏ, Dừng khẩn cấp, Hủy lịch.

### Khu vực K. Dashboard & báo cáo

**S-K1 Dashboard vận hành** — FR-73 L2291–2306. Lọc: Nhà bán, Chương trình, Ngành hàng, kênh truy cập, khoảng thời gian. Chỉ số: Lượt chuyển đổi, Đơn ghi nhận, Hoa hồng theo trạng thái; tổng phần chia Thành viên, phần Chủ hệ thống giữ lại; **Phải trả Thành viên**; **Phải thu Thành viên** (riêng); **Phải thu kênh** theo Chương trình; đã chi; Khiếu nại đang mở; sức khỏe tích hợp; MTT: click, Đơn, Tổng Nhà bán trả, Phí, Hoa hồng sale theo trạng thái (gồm *Chờ nhãn hàng thanh toán*), Số dư trả trước, Phải thu NBTT, số Chiến dịch đang tự dừng, Kiểm tra tích hợp theo NBTT, tỉ lệ đơn có `click_id` hợp lệ theo NBTT và Bộ kết nối. Cập nhật ≥ mỗi giờ. **XB không thấy dữ liệu cá nhân.**

**S-K2 Báo cáo tài chính & thuế (xuất)** — FR-74 L2308–2329. OW, KT. 13 báo cáo (L2311–2325): chi trả theo Thành viên/kỳ/năm; Hoa hồng theo Chương trình + chênh ước tính/thực tế; Điều chỉnh và Xóa nợ; luân chuyển Phải trả Thành viên (đầu kỳ + ghi mới − hủy − thu hồi − chi = cuối kỳ); tuổi nợ số dư âm; Phải thu kênh theo Kỳ đối soát; giá trị Đơn chưa quy được; tổn thất; MTT theo NBTT/tháng; Số dư trả trước & Phải thu NBTT theo tuổi nợ; chứng từ & hóa đơn NBTT; Doanh thu nền tảng & Hoa hồng sale khớp hóa đơn GTGT; luân chuyển Phải trả Sale, Phải thu NBTT; thuế đã khấu trừ + chứng từ khấu trừ; "đã chi chưa khấu trừ". **Bảng kê** chi trả & khấu trừ: người nhận, Loại người nhận, Số định danh của Sale, địa chỉ, số tiền chi, số đã khấu trừ (có thể 0), ngày chi, mã GD. Xuất file có dữ liệu cá nhân ghi Nhật ký; xuất hàng loạt TK nhận tiền bất thường → OW cảnh báo (NFR-14 L2932).

**S-K3 Báo cáo Bài đăng** — xem S-A7.

**Tổng: 75 bề mặt** (S0: 3; A: 9; B: 8; C: 8; D: 5; E: 7; F: 8; G: 1; H: 4; I: 12; J: 7; K: 3 — tính cả S-A9 và S-E7 là bề mặt PRD chưa mô tả đủ).

---

## 3. Hành trình CMS chi tiết (giữ nguyên số liệu PRD)

Mọi UJ do PM soạn theo Fast path `[A: cần anh kể lại một phiên thật]` (L89).

### UJ-5. Ngọc viết bài review, Khoa duyệt và đăng lên Fan Page (L131–140)
Nhân vật: **Ngọc** — Biên tập viên, Ngành phụ trách **Gia dụng**. **Khoa** — Admin vận hành.

| # | Người | Màn | Dữ liệu mẫu | FR |
|---|---|---|---|---|
| 1 | Ngọc | S0.1 → S-A1 | Trang đầu hiện ngay **20 Sản phẩm xu hướng** Gia dụng | FR-77 |
| 2 | Ngọc | S-A1 | Chọn **máy hút bụi Shopee**, lý do "**lượng bán +240% trong 7 ngày · Hoa hồng ước tính 25.000đ/đơn · có video của Shop**", bấm **"Tạo bài"** | FR-77, FR-49 |
| 3 | Hệ thống | S-A3 | Tự điền tên, giá, Giá sau hoàn, ảnh gốc, video Shop | FR-49, FR-78 |
| 4 | Ngọc | S-A3 | Viết review, dùng **"AI làm mượt"** ra caption **Facebook** | FR-50 |
| 5 | Hệ thống / Ngọc | S-A4 | "AI kiểm tra rủi ro" cảnh báo cụm **"rẻ nhất thị trường"** chưa có tài liệu chứng minh → Ngọc sửa câu → gửi duyệt (kèm xác nhận trách nhiệm) | FR-51, FR-50 |
| 6 | Khoa | S-A5 → S-A6 | Xem trước đúng như trên Facebook, **kèm Nhãn bắt buộc** → Duyệt → lên lịch **20:00** | FR-52, FR-54, FR-55 |
| Kết | — | S-A7 | Đăng đúng giờ; báo cáo click, đơn, hoa hồng **của riêng bài** | FR-56 |

Ngầm định UI: Khoa không được là người đã sửa nội dung; bài có AI → hai Nhãn bắt buộc. PRD không có ngoại lệ cho UJ-5.

### UJ-6. Hà xác minh và Phong phê duyệt Yêu cầu chi trả kỳ tháng 12 (L142–155)
Nhân vật: **Hà** — Kế toán/Đối soát. **Phong** — Chủ hệ thống. **Lan** — Thành viên. Hà và Phong có thể là **cùng một người giữ hai Tài khoản quản trị** (L149).

| # | Người | Màn | Dữ liệu mẫu | FR |
|---|---|---|---|---|
| 0 | Hệ thống | — | Hết ngày chốt **15/12**, Lan có **215.000đ** Số dư khả dụng; Lan không bấm gì; hệ thống tạo Yêu cầu chi trả (Mới). Lan nhận "**Ngày 20/12 bạn sẽ nhận 215.000đ về tài khoản •••• 6789**" | FR-28, FR-58 |
| 1 | Hà | S-E1 | Mở hàng đợi chi trả của kỳ, đối chiếu Đơn ghi nhận cấu thành; không cờ → **"Xác minh"** | FR-29 |
| 2 | Phong | S-E2 | Xem Lô chi trả của kỳ đã xác minh → phê duyệt | FR-29 |
| 3 | Hà | S-E3 | Nhập người nhận vào app ngân hàng; ngân hàng trả **"NGUYEN THI LAN"**; Hà nhập vào CMS → hệ thống báo **khớp** | FR-29 |
| 4 | Hà | S-E3 | Ngày **20/12** chuyển khoản, nhập mã GD, đánh dấu **"Đã chuyển"** | FR-29, FR-30 |
| Kết | Hà | S-E4 | Lan nhận thông báo kèm mã GD; Sổ ghi "**Đã chi 215.000đ**", các đơn chuyển "**đã chi ở Kỳ chi trả tháng 12**"; nhập sao kê khớp → **Hoàn tất** | FR-27, FR-90 |

Ngoại lệ:
- **NL1** — ngân hàng trả **"NGUYEN VAN NAM"** ≠ tên đã khai → Hà không chuyển → *Bị từ chối* lý do **"Tên chủ tài khoản không khớp"**; tiền về Số dư khả dụng, vào kỳ sau; Lan nhận **email + thông báo** yêu cầu sửa TK. TK mang nhãn "cần kiểm tra".
- **NL2** — ngân hàng báo lỗi → Hà **đính ảnh lỗi**, chuyển *Chuyển thất bại* → **Phong xác nhận**; tiền về kỳ sau; Lan được yêu cầu kiểm tra TK.
- **NL3** — **17/12** Lan đổi TK nhận tiền → yêu cầu *Đã hủy* lý do **"Tài khoản nhận tiền đã thay đổi"**; chi ở **Kỳ chi trả tháng 1** tới TK mới. File/QR đã xuất bị vô hiệu.

Tách quyền trong UJ: Hà (xác minh) → Phong (phê duyệt) → Hà (Đã chuyển) hợp lệ vì không liên tiếp; NL2 Phong xác nhận vì Hà đã ghi bước trước.

### UJ-7. Quân lập Chính sách hoàn tiền cho đợt 12.12 (L157–166)
Nhân vật: **Quân** — Quản lý chính sách. **Phong** — Owner.

| # | Người | Màn | Dữ liệu mẫu | FR |
|---|---|---|---|---|
| 1 | Quân | S-F1 → S-F2 | Phiên bản mới **lớp theo kỳ**: Tỉ lệ chia **80%**, **Ngành hàng Thời trang trên Shopee**, Kỳ hiệu lực **00:00 12/12 → trước 00:00 13/12** | FR-31, FR-34 |
| 2 | Quân | S-F7 | Mô phỏng trên **3 đơn mẫu**, xem tác động lên phần giữ lại → gửi duyệt | FR-35 |
| 3 | Phong | S-F8 | Phê duyệt | FR-36 |
| Kết | Hệ thống | — | 00:00 12/12: Hoàn tiền dự kiến trên mọi thẻ thời trang Shopee đổi; 00:00 13/12 tự quay về phiên bản trước; đơn đặt 12/12 giữ 80% dù duyệt nhiều tuần sau | FR-7, FR-24 |

Dữ liệu bổ trợ (FR-31 ví dụ 1, L1454): lớp nền "Ngành hàng Thời trang" 70% và "Nhà bán Shopee" 65%; đơn 13/12 nhận 70%. Đợt 12.12 có thể kèm Thưởng khuyến mại **+5.000đ/đơn** (FR-32 L1462). Tỉ lệ 80% nằm trong dải 60–80% nên không có cảnh báo. PRD không có ngoại lệ cho UJ-7.

### UJ-11. Anh Tú xử lý một đơn bị hủy sai (L204–212)
Nhân vật: **anh Tú** — Quản lý Nhà bán trực tiếp. **Vy** — Sale. **chị Mai** — Chủ Nhà bán shop trà (Haravan). Bối cảnh: shop hủy đơn của Vy lý do **"trả hàng"**, người mua nói đã nhận.

| # | Người | Màn | Dữ liệu | FR |
|---|---|---|---|---|
| 1 | Vy (Cổng Sale) → hệ thống | S-G1 | Khiếu nại **"đơn bị hủy sai"**; đơn MTT nên **chuyển cho Quản lý Nhà bán trực tiếp** | FR-66, FR-67, FR-106 |
| 2 | anh Tú | S-G1 (+S-D2) | Xem **lượt click theo `click_id`**, **postback lưu nguyên bản**, **lịch sử Trạng thái đơn** | FR-103 |
| 3 | anh Tú | S-G1 | **Yêu cầu shop gửi bằng chứng trả hàng** qua Cổng Nhà bán | FR-67 |
| 4 | anh Tú | S-G1 → S-I5 | Shop không có bằng chứng → kết luận **"Sale đúng"** → đề xuất ghi lại đơn; chị Mai nhận thông báo, **7 ngày** phản đối kèm bằng chứng | FR-67, FR-108 |
| Kết | Owner | S-I5 | Hết 7 ngày, **Owner duyệt**; đơn ghi lại; Tổng Nhà bán trả trừ vào Số dư trả trước; Hoa hồng sale ghi lại; Vy thấy kết luận trong luồng Khiếu nại | FR-67, FR-108 |

Ngoại lệ: shop có bằng chứng → **"Nhà bán đúng"**, Khiếu nại *Từ chối*, Vy thấy lý do.
Số tiền tham chiếu (UJ-9/10): đơn hộp trà **500.000đ**, Hoa hồng gốc **50.000đ**, phí dịch vụ **10.000đ**, Tổng Nhà bán trả **60.000đ**, Vy nhận **50.000đ**; Thời hạn khóa đơn **14 ngày**. PRD không nói số tiền cụ thể của đơn trong UJ-11.
Mơ hồ: "đề xuất ghi lại đơn" hay "Giao dịch bù trừ do nền tảng khởi tạo" (FR-67 L1942 cho cả hai); UJ-11 nhắc FR-108 nên có thể là GD bù trừ.

---

## 4. Cảnh báo / thông báo nội bộ CMS và hàng đợi

### 4.1 Hàng đợi có "nhận việc" (NFR-15, L2934)
Chỉ ba loại được PRD nêu: **Yêu cầu chi trả** (S-E1), **Khiếu nại** (S-G1), **Bài đăng** (S-A5). Mục đang được nhận hiện cho người khác thấy, không nhận trùng.

### 4.2 Các hàng đợi khác (PRD không nói có "nhận việc")

| Hàng đợi | Chủ | Nguồn |
|---|---|---|
| Đề xuất Deal / SP nổi bật / Voucher / trang tĩnh từ BT | AV | FR-15, 93, 47, 63 |
| Nhóm SP tương đương chờ duyệt | AV | FR-19 L906 |
| Đề xuất gỡ bài (SP hết hàng, đổi giá, Chương trình dừng) | AV | FR-55 L1129, FR-92 |
| Nhiệm vụ gỡ tay | AV | FR-65 L1909 |
| Đơn chưa quy được; đơn trùng 2 Chương trình; đơn Ngành hàng bị chặn; cờ xung đột ghép tay | KT | FR-21, FR-24, FR-67 |
| File đối soát chờ duyệt | OW / KT khác | FR-86 |
| Lô chi trả chờ phê duyệt | OW | FR-29 |
| Lệch đối chiếu chi trả | KT (+cảnh báo OW) | FR-90 |
| Xóa nợ | KT đề xuất, OW | FR-26 |
| Đề xuất Điều chỉnh / ghi nhận thủ công | KT / OW | FR-26, FR-67 |
| Đề xuất thay đổi cấu hình tài chính | OW | §4.2 |
| Phiên bản Chính sách chờ duyệt | OW | FR-36 |
| Cảnh báo gian lận; đơn Bị gắn cờ; cờ chặn chi | RR | FR-70, 71, 116, 21 |
| Đề xuất khóa vĩnh viễn | OW | FR-72 |
| Hồ sơ Sale có cờ | NB | FR-100 |
| Giao dịch bù trừ; đơn đang tranh chấp | NB / OW / CN | FR-108 |
| Tiền vào chưa khớp; "chờ hoàn trả"; khớp tay chờ xác nhận; file sao kê tiền vào chờ duyệt | CN / OW | FR-109, 111, 117 |
| Xử lý nợ | OW | FR-110 |
| Yêu cầu hoàn tiền NBTT | CN / OW | FR-118 |
| Sàng lọc NBTT; duyệt mở | NB / OW | FR-97, FR-88 |

### 4.3 Cảnh báo và thông báo gửi tới Tài khoản quản trị

| Sự kiện | Người nhận | Ngưỡng / thời hạn | Nguồn |
|---|---|---|---|
| Gán/gỡ/sửa Vai trò có Quyền tài chính | Mọi TK Owner | hiệu lực sau 24h `[A]` | FR-59 L1824 |
| Tỉ lệ đạt kiểm thử attribution tụt | AV | dưới ngưỡng SM-3 | FR-9 L744 |
| Nguồn dữ liệu lỗi / mất năng lực | AV | — | FR-11 L801, FR-81 L2131 |
| Tích hợp lỗi liên tục | SA, AV | 5 lỗi liên tiếp hoặc >20%/15 phút `[A]` | FR-68 L2202 |
| Đồng bộ trễ; đối chiếu số dư lệch | PRD không nói người nhận | quá 2 chu kỳ; báo trong 1h | NFR-6, NFR-13 |
| Trạng thái lạ chưa ánh xạ | SA | — | FR-22 L1206 |
| Token Kênh MXH sắp hết hạn | SA | trước 7 ngày `[A]` | FR-62 L1857 |
| Deal ghim / SP nổi bật tự ẩn | AV | — | FR-15, FR-93 |
| Precision ghép nhóm tụt | AV | dưới SM-8 | FR-19 L910 |
| Chênh lệch Kỳ đối soát | OW, KT | >2% `[A]` | FR-23 L1224 |
| Kỳ đối soát chưa phân bổ | KT | 3 ngày trước ngày chốt `[A]` | FR-23 L1221 |
| Yêu cầu chưa Đã chuyển cuối ngày chi | OW, KT | — | FR-29 L1378 |
| Yêu cầu chuyển sang Cần xác minh lại | KT | — | FR-29 L1356 |
| File/QR hết hiệu lực, cần tải lại | KT | — | FR-30 L1392 |
| Lệch đối chiếu chi trả | OW (mục cho KT) | — | FR-90 L1422 |
| Đã chuyển chưa khớp sao kê | OW | 7 ngày `[A]` | FR-90 L1424 |
| Ngân sách Thưởng khuyến mại hết | QC | — | FR-32 L1472 |
| Dừng khẩn cấp phiên bản Chính sách | QC | — | FR-34 L1618 |
| Sale đạt 80% / vượt 1 tỷ đồng/năm | KT (+Sale) | — | FR-96 L1604 |
| Quyền hoàn tiền sang Cấm | OW, chọn giữ/hủy | 7 ngày `[A]` | FR-85 L2035 |
| Yêu cầu xác nhận kênh chưa trả lời | Người gửi | 14 ngày `[A]` | FR-85 L2036 |
| Khiếu nại sắp quá SLA | CS | 3 ngày làm việc `[A]` | FR-67 L1938 |
| Cờ chặn chi quá hạn | OW | 3 ngày làm việc `[A]` | FR-70 L2227 |
| Quy tắc gian lận kích hoạt | RR (hàng đợi) | — | FR-71, FR-116 |
| Đơn Bị gắn cờ MTT quá lâu | OW | 14 ngày | FR-112 L2787 |
| Quy tắc hoa hồng Chiến dịch bất thường | NB | `[A]` | FR-99 L2438 |
| `campaign_id` lệch Chiến dịch của `click_id` | NB | — | FR-99 L2437 |
| `commission_group` lệch ánh xạ | NB | — | FR-103 L2532 |
| Đơn đổi `click_id`/Mã sale sau khi quy (xung đột) | NB | — | FR-103 L2535 |
| Plugin bị gỡ / mất quyền; "tích hợp có thể đã hỏng" | NB (+Chủ NB) | 7 ngày không postback `[A]` | FR-104 L2556–2557 |
| Tỉ lệ hủy của NBTT cao | NB | 30%/30 ngày, ≥20 đơn `[A]` | FR-106 L2592 |
| Kiểm tra tích hợp định kỳ không đạt | NB (+Chủ NB) | hạn 14 ngày `[A]` | FR-107 L2614 |
| Đơn quá hạn duyệt (cờ tự duyệt tắt) | NB | — | FR-108 L2625 |
| Giao dịch bù trừ 30 ngày >10% | NB | `[A]` | FR-108 L2634 |
| Hóa đơn quá hạn | CN (+Chủ NB) | — | FR-110 L2674 |
| Mục xử lý nợ chưa quyết | OW | >30 ngày `[A]` | FR-110 L2681 |
| Lệch tiền vào; chưa khớp quá hạn | OW (mục cho CN) | lần 2 sau 3 ngày làm việc `[A]` | FR-117 L2734 |
| NBTT không hoạt động | OW (đề xuất chấm dứt) | 12 tháng + 30 ngày `[A]` | FR-120 L2768 |
| Nhắc sàng lọc lại NBTT | PRD không nói người nhận | 12 tháng `[A]` | FR-97 L2381 |
| Truy cập bất thường dữ liệu nhạy cảm | OW | — | NFR-14 L2932 |

Kênh nhận thông báo của TK quản trị: **PRD không nói** (FR-57 chỉ nói kênh của Thành viên).

### 4.4 Thông báo phát ra ngoài do thao tác CMS gây ra
- Thành viên: mỗi bước Yêu cầu chi trả (S-E3 bảng); Điều chỉnh âm, thu hồi kèm đơn liên quan (FR-26); hủy Bút toán khi Quyền hoàn tiền Cấm (FR-85); Chương trình đổi trạng thái (FR-92); Bút toán Xóa nợ — PRD không nói.
- Sale: Link sale bị gỡ (FR-65); Giao dịch bù trừ / tranh chấp, 7 ngày phản hồi (FR-108); quyết định xử lý nợ (FR-110); eKYC bật (FR-100); hồ sơ bị từ chối kèm lý do.
- Chủ Nhà bán: kết luận Khiếu nại "Sale đúng" (7 ngày phản đối); GD bù trừ do nền tảng khởi tạo kèm lý do; không đạt sàng lọc kèm lý do; tăng Phí trước ≥7 ngày; chuyển hình thức khi tắt công tắc.

---

## 5. Từ ngữ cấm, nhãn bắt buộc, che dữ liệu trong CMS

### 5.1 Từ ngữ
- Không gọi Sổ hoàn tiền là **ví**; không dùng "ví", "nạp", "số dư ví"; dùng "chi trả", "**Yêu cầu chi trả**" thay "rút tiền" (NFR-9 L2907). Không có nút "rút tiền" ở đâu (Thành viên không tạo yêu cầu).
- Mạng trực tiếp dùng "**Tài khoản trả trước**", "**nạp tiền**", "**Số dư trả trước**", **không** "ví" (FR-109 L2665).
- Không dùng "kịch sàn", "nhất", "rẻ nhất" trên nhãn giá (FR-12, FR-18, §7). Trong Bài đăng, "nhất"/"rẻ nhất"/"tốt nhất" chỉ được giữ khi có tài liệu (FR-51).
- Nhận định giá không dùng "bóc phốt", "sale ảo", "lừa đảo" `[A]` (FR-43).
- Tên trạng thái phải giữ đúng: ***Chờ nhãn hàng thanh toán*** (quyết định 2026-11-26).
- Dùng đúng thuật ngữ §3: Tài khoản quản trị (không "admin user"), Chủ hệ thống / Owner, Lô chi trả, Kỳ chi trả, Bút toán, Giao dịch bù trừ, Nhà bán trực tiếp…

### 5.2 Nhãn bắt buộc / nhãn hệ thống
- Bài đăng: "**Quảng cáo · Bài viết có link tiếp thị liên kết**" mọi bài; "**Nội dung có hỗ trợ của AI**" khi có đoạn AI được chấp nhận; **không vai trò nào xóa/sửa**; có trong xem trước và bản đăng (FR-52). Dòng ghi nguồn "Video: shop X trên [Nhà bán]" (FR-78).
- Checklist TikTok: nhãn "nội dung quảng bá", nhãn AI (FR-55).
- Nhãn vận hành trong CMS: "tài khoản mới", nhãn nguồn file đối soát / "mã nhúng" / nhập tay, "cần kiểm tra" (TK nhận tiền), "cần kiểm tra lại" (bằng chứng, tham số), "cần hóa đơn đầu vào" `[A]`, "tín hiệu hạn chế", "đang tranh chấp", "quá hạn duyệt", "có thể nạp trùng", "chờ hoàn trả", best-effort (Nguồn dữ liệu), "Được tài trợ" (SP có Phí hiển thị nổi bật, phía web `[A]`), "do Sale tự khai, chưa xác thực" (file xuất cho cơ quan quản lý).

### 5.3 Che dữ liệu
| Dữ liệu | Mặc định | Ai xem đầy đủ | Nguồn |
|---|---|---|---|
| Tài khoản nhận tiền (Thành viên, Sale) | Che (vd `•••• 6789`) | OW ✔; KT ◐ khi xử lý chi trả; mỗi lần xem ghi Nhật ký | ma trận L459, NFR-5 |
| CSKH tra cứu Thành viên | Tài khoản nhận tiền **bị che** | — | L413 |
| Số định danh của Sale | Che | OW; KT ◐ khi chi trả và lập bảng kê; ghi Nhật ký | FR-100 L2459, ma trận L480 |
| Thông tin xác thực tích hợp, khóa postback | Không hiển thị lại sau khi lưu | — | FR-68, FR-98 |
| Người xem báo cáo | Dashboard **đã ẩn dữ liệu cá nhân** | — | FR-73 L2306, ma trận L500 |
| Nhật ký kiểm toán | Giá trị trước/sau nhạy cảm **được che** | — | FR-75 L2351 |
| Lịch sử đổi TK nhận tiền trong Nhật ký | Chỉ dữ liệu đã che | — | FR-3 L646 |
| Dữ liệu người mua MTT | Không lưu họ tên, SĐT, địa chỉ; chỉ mã băm SĐT (không đảo ngược) | — | FR-104 L2560 |
| Dữ liệu cá nhân Thành viên → LLM | Không gửi | — | FR-50 |
| Nhà bán thấy Sale | Chỉ Tên hiển thị + kênh bán hàng | — | FR-98 |
| File chuyển khoản, file có dữ liệu cá nhân | Mỗi lần tải/xuất ghi Nhật ký | — | FR-30, FR-75 |

---

## 6. Câu hỏi mở (§13) chạm tới CMS

| Q | Nội dung liên quan CMS | Ảnh hưởng màn |
|---|---|---|
| Q1 (L3206) | Cashback, quyền API, bỏ tham số tracking | S-C3: AV đặt *Cấm*, tắt bỏ tham số |
| Q2, Q3 | Thuế tiền hoàn; hình thức pháp lý | S-J4 công tắc Yêu cầu chi trả (ĐK-4, ĐK-5), S-F6 |
| Q4 | Bộ mẫu ghép nhóm SM-8 | S-B8 bật theo Ngành hàng |
| Q7 | Trần hoa hồng Shopee (KT) | S-C3, S-C4 |
| Q8 | Nguồn Deal flash sale; "hiện nhập tay trong CMS" | S-B1 |
| Q10 | Ngưỡng chi trả, phí CK | S-F5 tham số chi trả |
| Q11 | "Người có ảnh hưởng" | Công tắc Social Publisher đăng công khai (ĐK-8): chỉ soạn/duyệt nội bộ |
| Q12 | Nhận định giá | S-B2 ngưỡng FR-43 |
| Q13 | TikTok Content Posting API | S-A6 gói tải về |
| Q14 | BT là cộng tác viên ngoài; thù lao theo hiệu quả | S-A2, S-A7; có thể cần năng lực tính thù lao |
| Q15 | Xử lý Số dư khi khóa vĩnh viễn | S-H4 lựa chọn "hủy" |
| Q16 | Quyền dùng media Shop | S-A3 cờ, S-C2 tắt theo Nhà bán |
| Q17 | Tín hiệu xu hướng theo Nhà bán | S-A1 "tín hiệu hạn chế" |
| Q19 | Thứ tự mở Lĩnh vực/Nhà bán | S-C6 bảng T1–T6 |
| Q22 | Tour trọn gói | S-B6 mục chặn |
| Q24 | Chốt giả định: 48h, 50.000đ, 14 ngày/10%, **ba vai trò mới**, chặn nhóm tài chính | §1.1 (QC, CS, RR là `[A]`) |
| Q25 | Đơn thử kiểm thử attribution | S-C6 |
| Q26 | TikTok đóng băng hoa hồng nội dung không nguyên bản | S-A3 cảnh báo |
| Q29, Q31 | Khấu trừ thay Sale; thời điểm xuất hóa đơn GTGT | S-F6 mẫu tắt; S-I7 |
| Q30 | Tài khoản trả trước có phải ví | S-J4 công tắc chỉ OW |
| Q36, Q39 | Căn cứ bật "Cho Sale lấy link"; Shopee 3.27 | S-C3 đính căn cứ |
| Q38 | Cookie window thực tế (NB chịu trách nhiệm) | S-I2 |
| Q40 | Hai Sổ, hai Yêu cầu chi trả/kỳ | S-E1 hiển thị theo Sổ |
| Q41 | Đánh giá tác động dữ liệu Sale | S-I4 |
| Q42 | Mặc định hợp đồng NBTT (channel, Mã sale thắng, phân bổ, 7 ngày, 14 ngày, 90 ngày, 30 ngày, hoàn/giữ Số dư khi vi phạm) | S-I5, S-I7, S-I11 |
| Q45 | Trần rủi ro theo NBTT (CN) | S-I7 |
| Q46 | Cho NBTT tắt từng kênh | Hiện không có |

---

## 7. Mâu thuẫn và chỗ mơ hồ trong PRD (cho UX hỏi lại)

1. **Ai khởi tạo gán Vai trò có Quyền tài chính?** FR-59 L1824: "cần Owner duyệt"; ma trận L424: chỉ OW gán/sửa; SA bị loại trừ. Nếu OW tự khởi tạo thì OW tự duyệt? Với một Owner duy nhất, PRD không nói.
2. **Chế độ đội nhỏ "Owner duy nhất"** (L508) nói theo *người*, trong khi tách quyền tính theo *tài khoản*. Chưa rõ điều kiện là "một TK Owner" hay "một người".
3. **Owner soạn Chính sách thuế/phí** (ma trận L494–495 cho OW soạn) nhưng không tự duyệt và chế độ đội nhỏ không áp → cần TK Owner thứ hai. PRD không nói cách vận hành khi chỉ có một Owner.
4. **AV đánh dấu "đã khai báo" Kênh MXH** (FR-62 L1856) không có dòng ma trận; ma trận chỉ có "Kết nối Kênh MXH" (OW, SA). Trái FR-60 L1836 (mỗi thao tác CMS phải có dòng ma trận).
5. Các thao tác khác **thiếu dòng ma trận**: KT duyệt ghi nhận đơn thủ công (FR-67); KT kiểm MST Sale, đặt thuộc tính "có HĐLĐ", đánh dấu đã nhận hóa đơn đầu vào (FR-96, FR-100); OW cấu hình thời điểm khai Số định danh (FR-100); RR duyệt quy lại Đơn tự mua đã khóa (FR-112); "tra cứu Thành viên" của CSKH; cấu hình chu kỳ đồng bộ, lịch Voucher, chu kỳ giá; tắt giới hạn Ngành phụ trách (FR-76); cấu hình Bộ kết nối chung; OW duyệt nạp hộ (FR-109).
6. **Gỡ cờ:** ma trận L462 cho AV "gắn/gỡ cờ" Thành viên; §4.2 L409 chỉ "khóa/mở khi có cờ"; FR-22 và FR-70 giao việc gỡ cờ đơn và xem xét cờ chặn chi cho RR. Chưa rõ AV có gỡ được cờ chặn chi không.
7. **FR-72** cho AV tạm khóa Thành viên không kèm điều kiện; §4.2 nói "khi có cờ gian lận".
8. **SA nhận cảnh báo trạng thái lạ** (FR-22) nhưng không có quyền đề xuất sửa ánh xạ (chỉ AV ◐); SA cũng không có quyền xem Đơn ghi nhận dù được chạy lại đồng bộ.
9. **Owner không có quyền** quản lý Deal/Voucher/banner, soạn bài, xử lý Khiếu nại thường, xác minh chi trả: có thể cố ý (tách quyền) nhưng trái hình dung "Owner = toàn quyền"; cần xác nhận.
10. **CSKH không có quyền xem dashboard** (L464), dù dashboard có "Khiếu nại đang mở".
11. **UJ-11** "đề xuất ghi lại đơn" và FR-67 L1942 "ghi đơn hoặc Giao dịch bù trừ do nền tảng khởi tạo": không rõ màn nào dùng cho ca "đơn bị hủy sai" (đơn đã Đã hủy trước khóa).
12. **Biên tập viên và banner:** §4.2 L410 "soạn nội dung trang tĩnh"; ma trận "◐ đề xuất" gồm cả banner; FR-63 "Biên tập viên soạn nháp". Phạm vi đề xuất banner chưa rõ.
13. **Lô chi trả *Bị trả lại***: không nói lý do bắt buộc; gom Lô do KT là `[A]`. Trạng thái của đề xuất Deal/SPNB/Voucher của BT và của đề xuất Điều chỉnh không được định nghĩa.
14. **Khiếu nại *Từ chối*** không nói lý do bắt buộc (UJ-11 ngụ ý có lý do).
15. **Hai luồng duyệt khớp tay**: FR-109 "khớp tay cần một tài khoản khác xác nhận" vs ma trận cho CN xác nhận khoản TK khác khớp và OW xác nhận: ai là người xác nhận mặc định chưa rõ.
16. **Kênh nhận thông báo của Tài khoản quản trị** (trong CMS, email, Telegram…) PRD không nói. Không có màn "hộp việc / thông báo" được mô tả.
17. **Ba vai trò CS, RR, QC và hai vai trò NB, CN đều là `[A]`** (§13 Q24) → menu theo vai trò có thể đổi.
