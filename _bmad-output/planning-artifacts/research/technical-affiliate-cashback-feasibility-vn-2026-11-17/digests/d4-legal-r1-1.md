# D4 — Vietnam legal & regulatory (round 1, digest 1)

Scope: affiliate-cashback website run by an individual in Vietnam (Shopee/TikTok Shop/Lazada/Tiki), user wallets (pending → withdrawable), payout to bank/MoMo, lifetime referral %. Accessed 2026-11-17. This is research, not legal advice.

Budget note: 15 tool calls were used. Several primary-text fetches failed (thuvienphapluat.vn returned 403, and the EY and GV Lawyers PDFs were encrypted or unreadable). Many findings below therefore rest on search-result excerpts and secondary commentary, and the confidence ratings reflect that.

## Findings

1. Vietnam's first stand-alone **E-commerce Law, No. 122/2025/QH15**, was passed on 2025-12-10 and took effect on **2026-07-01**. It has 7 chapters and 41 articles. Under Article 5, participants must also comply with the laws on advertising, tax, data, consumer protection and competition. | https://luatvietnam.vn/tin-van-ban-moi/da-co-luat-thuong-mai-dien-tu-2025-so-122-2025-qh15-186-106402-article.html | LuatVietnam | unknown (post-2025-12) | accessed 2026-11-17 | confidence: high (effective date confirmed by several sources) | class: regulatory

2. **Transitional rule:** e-commerce websites or apps whose notification or registration was confirmed before the law took effect may keep operating under what was confirmed. A new site launched after 2026-07-01 falls under the new law's regime, and I could not retrieve that regime's procedural details. | https://thuvienphapluat.vn/van-ban/Thuong-mai/Luat-Thuong-mai-dien-tu-2025-so-122-2025-QH15-662035.aspx (search excerpt only; fetching the page returned 403) | THƯ VIỆN PHÁP LUẬT | 2025-12 | accessed 2026-11-17 | confidence: medium | class: regulatory

3. The new law regulates **affiliate marketing (tiếp thị liên kết)** directly:
   - **Art. 25:** organisations that provide affiliate services must electronically verify each affiliate's identity, under the identification and e-authentication law, before letting them do affiliate marketing.
   - **Art. 26:** affiliate marketers must give information about their affiliate activity when the e-commerce authority asks for it. They must also refuse violating content and remove links to unlawful goods or services.
   - Affiliates must refuse to promote MLM businesses that lack a registration certificate.
   - Identity verification for affiliates applies from 2026-07-01.

   Implication: the developer, as a Shopee/TikTok/Lazada affiliate, is a regulated "người tiếp thị liên kết". If the site re-shares commission with sub-users, it may itself look like an "affiliate service provider" with KYC duties under Art. 25. That second point is my inference and is unconfirmed. | https://hethongphapluat.com/phap-luat/chinh-sach-phap-luat-tin-tuc/cham-dut-thoi-ky-danh-livestream-ban-hang-va-lam-affiliate-bat-buoc-phai-xac-thuc-danh-tinh-tu-0172026.html ; https://thuvienphapluat.vn/hoi-dap-phap-luat/quy-dinh-phap-luat-ve-tiep-thi-lien-ket-nam-2026-nhu-the-nao-138080431.html (search excerpts) | HeThongPhapLuat / THƯ VIỆN PHÁP LUẬT | 2026 | accessed 2026-11-17 | confidence: medium (article numbers come from excerpts, not verified against the full text) | class: regulatory

4. Under the earlier regime (Decree 52/2013 as amended, and Circulars 47/2014 and 12/2013), e-commerce sales websites had to **notify or register with the Ministry of Industry and Trade (MOIT) via online.gov.vn** and display a certification logo. A consolidated text, VBHN 09/2026/VBHN-BCT on managing e-commerce websites, exists dated 2026. I did not read it, so I cannot confirm whether a cashback/affiliate site counts as a "sales website", a "promotion website" or a "platform" under the current rules. | https://moit.gov.vn/tin-tuc/thong-bao/huong-dan-doanh-nghiep-hoan-thien-thu-tuc-thong-bao-website-thuong-mai-dien-tu-voi-bo-cong-thuong.html ; https://vbpl.vn/TW/Lists/vbpq/Attachments/186804/09.2026.VBHN-BCT.doc | MOIT / VBPL (Ministry of Justice) | unknown / 2026 | accessed 2026-11-17 | confidence: medium (the regime exists; how it classifies this site is unknown) | class: regulatory

5. **MOIT's competition and consumer protection authority has publicly warned about "cashback" (hoàn tiền) shopping apps and websites showing signs of illegal MLM.** It named My Aladdinz. These platforms advertise 80–100% cashback, keep points in internal systems tied to virtual money or unclear e-wallets, and pay out only about 0.05–0.1% per day. The warning shows regulators already link "cashback + internal wallet + recruitment" models to illegal MLM. | https://vov.vn/cong-nghe/canh-bao-ve-ung-dung-hoan-tien-kieu-da-cap-tu-co-quan-chuc-nang-1087855.vov ; https://doanhnhan.baophapluat.vn/bo-cong-thuong-canh-bao-sap-bay-khi-su-dung-mua-sam-hoan-tien-32166.html ; https://znews.vn/co-dau-hieu-kinh-doanh-da-cap-trai-phep-o-ung-dung-hoan-tien-mua-sam-post1120456.html | VOV / Báo Pháp Luật / Znews | unknown (likely 2021–2023; not verified) | accessed 2026-11-17 | confidence: medium | class: mlm

6. **MLM definition (Decree 40/2018/NĐ-CP, amended by Decree 18/2023/NĐ-CP):** multi-level business is defined as an activity "using a network of participants with many levels and many branches". Participants receive commission, bonuses or other economic benefits "from their own business results **and those of others in the network**". Indirect commission means a bonus for building the sales network. MLM may only be used for goods, and it requires a registration certificate. A **lifetime % of referred friends' cashback** is a benefit drawn from others' results. If the referral bonus passes beyond one level, it closely matches the network element. Even a single level of lifetime override carries interpretive risk. The analysis is mine; the definition is sourced. | https://vanban.vcci.com.vn/nghi-dinh-402018nd-cp-ve-quan-ly-hoat-dong-kinh-doanh-theo-phuong-thuc-da-cap ; https://caselaw.vn/van-ban-phap-luat/461105-van-ban-hop-nhat-so-14-vbhn-bct-ngay-23-05-2023-cua-bo-truong-bo-cong-thuong-hop-nhat-nghi-dinh-ve-quan-ly-hoat-dong-kinh-doanh-theo-phuong-thuc-da-cap | VCCI / Caselaw (consolidated text VBHN 14/VBHN-BCT, 2023-05-23) | 2018 / 2023-05 | accessed 2026-11-17 | confidence: medium-high on the definition, low-medium on how it applies to single-level referral | class: mlm

7. **Decree 52/2024/NĐ-CP on non-cash payments** took effect on 2024-07-01:
   - **Art. 3:** "e-wallet service" means letting customers load money into a wallet, withdraw it and pay with it. "E-money" means VND value stored on electronic means.
   - **Art. 8(7):** providing intermediary payment services without an SBV licence is prohibited.
   - **Art. 8(6):** issuing or using unlawful payment instruments is prohibited.
   - E-wallets may be offered only by banks or by **licensed intermediaries**, which need **minimum charter capital of VND 50 billion** (Art. 22.2b) and guarantee-account backing of balances (Art. 6.3).

   The excerpt I read did not address loyalty or reward points. Implication (inference): a VND-denominated, user-withdrawable stored balance risks being treated as an unlicensed e-wallet or e-money. The safer pattern is to treat the "wallet" as an internal ledger of cashback owed under promotion terms, then pay out by direct bank or MoMo transfer from the operator's own account, with no top-up and no peer transfer. Lawyers should confirm that pattern. | https://hethongphapluat.com/nghi-dinh-52-2024-nd-cp-quy-dinh-ve-thanh-toan-khong-dung-tien-mat.html | HeThongPhapLuat (reproduction of the decree text) | 2024-05 | accessed 2026-11-17 | confidence: high on the decree's text, low on how it applies to a cashback ledger | class: payments

8. A draft or new decree amending Decree 52/2024 (changing clauses 16 and 19 of Art. 3, the e-wallet-related definitions) has been reported. I could not confirm whether it was enacted or what it says. | https://znews.vn/chinh-phu-bo-sung-quy-dinh-ve-tien-dien-tu-post1476723.html (search excerpt only) | Znews | unknown | accessed 2026-11-17 | confidence: low | class: payments

9. **Decree 117/2025/NĐ-CP** was issued 2025-06-09 and took effect 2025-07-01:
   - E-commerce or digital platforms **with a payment function** must withhold and pay VAT and PIT on behalf of households and individuals doing business on them.
   - Rates reported are **1.5% for goods, 5% for services and 3% for transport**, with the highest rate applied if the transaction type is unclear.
   - Withholding happens when a transaction is confirmed successful.
   - One source says income of individuals who livestream for hire or do affiliate marketing is treated **like salary/wage income** rather than business revenue. That excerpt was truncated, so it is unverified. | https://nhandan.vn/quan-ly-thue-voi-kinh-doanh-online-khong-that-thu-khong-thu-chong-thu-post888124.html ; https://thitruongtaichinhtiente.vn/tu-1-7-ban-hang-online-bi-khau-tru-thue-tu-dong-ai-phai-nop-ai-duoc-mien-68263.html (search excerpts) | Nhân Dân / Thị trường Tài chính Tiền tệ | 2025-06/07 | accessed 2026-11-17 | confidence: high on the withholding mechanism, low on how affiliate income is classified | class: tax

10. **Decree 253/2026/NĐ-CP**, reported 2026-08-08, raises the **10% PIT withholding threshold from VND 2 million to VND 5 million per payment**:
    - It covers payments to resident individuals with no labour contract or a contract under 3 months, including collaborators (cộng tác viên).
    - Below 5 million, withholding happens only if the individual asks for it.
    - The threshold for exemption from finalising casual income rose from 10 to 15 million VND/month on average.
    - The decree is described as consistent with the new **PIT Law No. 109/2025/QH15**.

    Implication: if user cashback payouts were classed as service/collaborator income, the 10% duty would apply only to payouts of 5 million VND or more per payment. If they are classed as a promotional rebate, rules on prizes or price discounts could apply instead. No source addressed cashback specifically. Many articles still cite the old 2 million threshold, which is outdated. | https://thuehaiquan.tapchikinhtetaichinh.vn/chi-tra-tu-5-trieu-dong-lan-moi-phai-khau-tru-thue-thu-nhap-ca-nhan-10-163891.html | Tạp chí Kinh tế – Tài chính (Ministry of Finance) | 2026-08 | accessed 2026-11-17 | confidence: medium-high (one fetched article plus a VCCI corroboration in search results; I did not read the decree text or its effective date) | class: tax

11. **Revenue threshold for individual businesses in 2026:** sources conflict.
    - Some say individuals with annual revenue up to **VND 500 million** owe no PIT or VAT under the 2026 rules.
    - Techcombank cites **VND 1 billion** under "Decree 141/2026/NĐ-CP".

    I did not verify either figure. Keeping 20–40% of commission could keep a small operator under such a threshold, but that needs confirmation. | https://techcombank.com/thong-tin/blog/affiliate (search excerpt) | Techcombank | 2026 | accessed 2026-11-17 | confidence: low | class: tax

12. Platforms such as Shopee issue **PIT withholding certificates to affiliates**, so the platform is the withholder on commission paid to an individual affiliate account. The commission therefore arrives net of tax, and the 60–80% user share is calculated on a net amount. | https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/cach-xin-chung-tu-khau-tru-thue-tncn-tiep-thi-lien-ket-shoppe-moi-nhat-2026-765927-223318.html (title or excerpt only) | THƯ VIỆN PHÁP LUẬT | 2026 | accessed 2026-11-17 | confidence: medium | class: tax

13. **Personal Data Protection Law No. 91/2025/QH15** was passed 2025-06-26 and took effect **2026-01-01**. Its implementing **Decree 356/2025/NĐ-CP** was issued 2025-12-31 and took effect 2026-01-01. **Decree 330/2026/NĐ-CP** sets administrative sanctions for cybersecurity and personal data protection. Decree 13/2023 was the earlier framework, and the law appears to supersede it, though I did not verify the repeal clause. I could not read the obligation details: sensitive-data status of bank account numbers, impact-assessment dossiers, and exemptions for small businesses or individuals. | https://sbv.gov.vn/en/w/tri%E1%BB%83n-khai-thi-h%C3%A0nh-lu%E1%BA%ADt-b%E1%BA%A3o-v%E1%BB%87-d%E1%BB%AF-li%E1%BB%87u-c%C3%A1-nh%C3%A2n-1 ; https://thuvienphapluat.vn/van-ban/Quyen-dan-su/Nghi-dinh-356-2025-ND-CP-huong-dan-Luat-Bao-ve-du-lieu-ca-nhan-687428.aspx ; https://www.ey.com/content/dam/ey-unified-site/ey-com/vi-vn/technical/tax/documents/ey-vn-decree-330-providing-sanctions-for-personal-data-protection.pdf (search excerpts) | SBV / THƯ VIỆN PHÁP LUẬT / EY Vietnam | 2025-2026 | accessed 2026-11-17 | confidence: high on effective dates, none on detailed obligations | class: data-protection

14. One search result mentioned **Decree 248/2026** taking effect at the same time as the E-commerce Law, presumably as its implementing decree. I did not verify its number or content. | https://doanhnghiephoinhap.vn/chinh-thuc-bat-buoc-san-thuong-mai-dien-tu-dinh-danh-nguoi-ban-den-bu-neu-lot-hang-gia-141777.html (search summary only) | Doanh nghiệp Hội nhập | 2026-07 | accessed 2026-11-17 | confidence: low | class: regulatory

## Preliminary synthesis (inference, not evidence)

- **Business registration:** none of the retrieved sources says outright that an individual must register a company to run this site. Three pressures point toward registering a household business or company:
  - the MOIT website notification or registration regime, which historically required business or individual details;
  - the possible Art. 25 KYC duties under the E-commerce Law if the site acts as an affiliate intermediary;
  - tax and withholding duties when paying users.
- **Highest-risk features:**
  - (i) a withdrawable VND "wallet", because Decree 52/2024 reserves e-wallets for SBV-licensed entities with VND 50bn capital;
  - (ii) lifetime or multi-level referral overrides, because of the MLM definition and MOIT's explicit warnings about cashback-MLM apps.

## Leads worth chasing

- Full text of Law 122/2025/QH15, Arts. 3, 25 and 26 and the chapter on e-commerce platforms, plus implementing Decree 248/2026 (unverified number). Questions: is a cashback/coupon site a "platform", a "promotion site" or something else? Do notification duties apply to individuals? Who counts as an "affiliate service provider"? vbpl.vn or chinhphu.vn may avoid the thuvienphapluat 403.
- VBHN 09/2026/VBHN-BCT (vbpl.vn .doc): current website notification categories.
- Whether the amendment to Decree 52/2024 (Art. 3 clauses 16 and 19) was enacted, and whether SBV has guidance on loyalty points or internal reward balances versus e-money.
- Decree 253/2026 full text and effective date; PIT Law 109/2025/QH15 treatment of affiliate income and of rebates or cashback paid to consumers (discount versus income); Decree 141/2026 (500m versus 1bn threshold).
- Decree 356/2025 and Law 91/2025: whether bank account data counts as "sensitive"; DPIA dossier duty; exemptions or grace periods for household or micro businesses; penalty levels in Decree 330/2026.
- Primary dates and outcomes of MOIT's cashback-MLM warnings (My Aladdinz and others), and how lawful VN cashback players (e.g., ShopBack VN, Accesstrade-type networks) structure payouts.
- Advertising Law amendments of 2025 (if any) on "cheapest price" claims and comparative advertising, and Decree 38/2021 penalties.

## Looked for but could not find

- Question (f), advertising and defamation: I ran no search within budget. I found nothing on "cheapest price" claims, comparative advertising, or the risk of naming shops in fake-sale exposés. This is open.
- Primary legal text of Law 122/2025: thuvienphapluat returned 403, and I found no readable copy on vbpl or chinhphu within budget.
- Any source that addresses cashback-to-consumer payouts specifically for PIT, or for whether cashback counts as a price discount or a promotional reward.
- Readable content of the EY Decree 117 alert and the GV Lawyers PDP alert (encrypted or unreadable PDFs).
- Explicit regulator guidance that an internal cashback ledger paid out by bank transfer is or is not an e-wallet.
- How existing lawful VN cashback sites are structured legally: no source retrieved.
