# Phân tích trang web https://tlu.edu.vn/

> Bài thực hành: nhận diện cấu trúc bố cục bằng tư duy "div lồng nhau", phân tích tư duy Flexbox
> của từng thành phần, và xác định kiểu nội dung cùng phần tử HTML tương ứng.

- **Trang phân tích:** https://tlu.edu.vn/ (Trường Đại học Thủy lợi)
- **Ngày thực hiện:** 25/11/2026
- **Công cụ:** Qoder (AI) + trình duyệt nhúng, đọc DOM và `getComputedStyle`
- **Công nghệ của trang:** Next.js (App Router) + Tailwind CSS + Swiper, CSS Modules cho hero
  và section đơn vị đào tạo

## Phương pháp khảo sát

1. Mở trang bằng trình duyệt, chụp toàn trang, lấy snapshot cây accessibility.
2. Duyệt `document.body` để lấy cây thẻ: tag, id, class, `display`, `flex-direction`, `gap`,
   `justify-content`, `align-items`, `grid-template-columns`.
3. Vì viewport trình duyệt là 525px (mobile), các khối desktop bị ẩn; phần bố cục desktop được
   đọc từ class responsive (`md:`, `lg:`, `min-[850px]:`, `min-[1025px]:`...) và từ CSS Module.
4. Đối chiếu kích thước thật: container max-width 1400px (riêng khối thống kê 1440px), padding
   ngang 16 → 24 → 32px, gap 32/40/48px, header cao 76px.

---

## 1. Prompt sử dụng

```
Lướt trang web sau đây https://tlu.edu.vn/ và nhận diện cấu trúc trang web theo tư duy bố cục
(chỉ sử dụng div, xác định các thẻ lồng nhau và đặt tên).
Tiếp theo phân tích từng thành phần bố cục và nhận diện tư duy thiết kế sử dụng Flexbox.
Với từng thành phần, sau đó, nhận diện kiểu nội dung và phần tử HTML sẽ sử dụng.
```

---

## 2. Kết quả phân tích

### 2.1. Sơ đồ bố cục toàn trang (chỉ dùng div, đặt tên theo vai trò)

```
div.page
├─ div.header  (sticky, cao 76px, nền trắng)
│  ├─ div.header-top (flex row, cao 48px, max 1400px)
│  │  ├─ div.brand (logo 220×48)
│  │  └─ div.header-actions (đẩy phải, gap 8px)
│  │     ├─ div.search (ẩn < 1025px)
│  │     ├─ div.lang (VN)
│  │     └─ div.menu-toggle (nút hamburger, hiện < 1025px)
│  └─ div.main-menu (cao 40px, ẩn < 1025px)
│     └─ div.menu-list (8 mục chia đều)
│        └─ div.menu-item × 8 (relative)
│           └─ div.dropdown (absolute, mở khi hover)
│
├─ div.mobile-drawer (fixed, trượt từ trái, < 1025px)
│  ├─ div.drawer-top (nút đóng + logo)
│  ├─ div.drawer-search (ô tìm kiếm)
│  └─ div.drawer-nav (flex-1, cuộn dọc)
│
├─ div.main
│  ├─ div.hero              → slider ảnh/video toàn chiều ngang
│  ├─ div.sec-news          → Tin Tức (2/3) + Thông Báo (1/3)
│  ├─ div.sec-events        → SỰ KIỆN (carousel ngang)
│  ├─ div.sec-stats         → NHỮNG CON SỐ ẤN TƯỢNG (5 số)
│  ├─ div.banner-strip      → ảnh banner tràn viền (1020/392)
│  ├─ div.sec-admissions    → TUYỂN SINH (ảnh | nội dung)
│  ├─ div.sec-audiences     → ĐÀO TẠO / SINH VIÊN / CỰU SINH VIÊN (3 cột)
│  ├─ div.sec-units         → CÁC ĐƠN VỊ ĐÀO TẠO, KHCN (2 nửa)
│  ├─ div.sec-news-grid ×3  → HỢP TÁC QUỐC TẾ / NGHIÊN CỨU / VÌ CỘNG ĐỒNG
│  ├─ div.sec-partners      → MẠNG LƯỚI ĐỐI TÁC (logo chạy ngang)
│  └─ div.sec-gallery       → KHOẢNH KHẮC TLU (lưới masonry)
│
├─ div.social-rail (fixed, phải, top 24vh)
└─ div.footer
   ├─ div.footer-brand-row  (logo + 3 khối liên hệ)
   ├─ div.footer-cols       (4 cột: 3 danh sách + bản đồ)
   └─ div.copyright
```

**Tư duy chung:** trang là một cột dọc (`div.main` xếp khối từ trên xuống), mỗi section là một
"dải" toàn chiều ngang có nền (trắng / xanh #0118d8) để phân tách nhịp điệu; bên trong mỗi dải là
một `div.container` (max-width 1400px, padding ngang 16 → 32px, căn giữa). Đây là mô hình
**container – section – row – cell**.

Thứ tự thật trên trang: hero → tin tức → sự kiện → thống kê → banner → tuyển sinh → 3 nhóm đối
tượng → đơn vị đào tạo → hợp tác quốc tế → nghiên cứu → đối tác → vì cộng đồng → khoảnh khắc →
footer.

---

### 2.2. Phân tích từng thành phần

#### 2.2.1. Header (sticky)

**Cấu trúc div**

```
div.header-top (flex row, align center, gap 8)
├─ div.brand
└─ div.header-actions (flex row, gap 8, margin-left auto)
div.main-menu > div.menu-list (flex row, cao 40)
   └─ div.menu-item (flex: 1, relative) > div.dropdown (absolute)
```

**Tư duy Flexbox**

- Một hàng ngang: `display:flex; align-items:center`.
- Logo kích thước cố định (220×48) → phần còn lại dùng `margin-left:auto` để dồn nhóm action sang
  phải (thay cho `float`).
- 8 mục menu dùng `flex:auto` → **tự chia đều chiều rộng** dù nhãn dài ngắn khác nhau; cao bằng
  nhau nhờ `align-items:stretch` ở `ul`.
- Dropdown `position:absolute` dưới `menu-item` (relative) → không làm xô lệch hàng menu.

**Nội dung & phần tử HTML**

| Nội dung | Phần tử |
|---|---|
| Logo + link trang chủ | `<header>` › `<a>` › `<img alt="...">` |
| Menu 8 mục có submenu | `<nav>` › `<ul>` › `<li>` › `<a>` + `<ul>` con (hoặc `<button aria-expanded>`) |
| Ô tìm kiếm | `<form role="search">` › `<input type="search">` + `<button>` |
| Chọn ngôn ngữ | `<a hreflang>` hoặc `<select>` |
| Nút hamburger | `<button aria-controls="mobile-nav" aria-label="Mở menu">` |

#### 2.2.2. Hero slider

**Cấu trúc div**

```
div.hero (relative, overflow hidden; tỉ lệ 16/5, mobile 16/9)
├─ div.slide-track (flex row, nowrap)
│  └─ div.slide × 7 (mỗi slide rộng 100%) › div.media (ảnh/video phủ kín)
└─ div.dots (absolute, bottom 8px, căn giữa)
```

**Tư duy Flexbox**

- Track là `flex row + nowrap`, mỗi slide `width:100%` → dịch chuyển bằng `transform:translateX()`,
  không dùng `flex-wrap`.
- Dải chấm điều hướng: `flex; justify-content:center; gap:8px`, đặt `position:absolute` đè lên ảnh;
  chấm active giãn thành "viên thuốc" (10px → 28px, bo tròn).
- Ảnh phủ kín bằng `position:absolute; inset:0` + `object-fit:cover`, **không dùng flex** cho media.

**Nội dung & phần tử HTML**

| Nội dung | Phần tử |
|---|---|
| Ảnh/video banner | `<section aria-label="Banner">` › `<figure>`/`<picture>` › `<source>` + `<img>`; `<video muted autoplay>`; ảnh đầu `fetchpriority="high"` |
| Điều hướng slide | `<button aria-label="Slide 1">` trong `role="tablist"` (hoặc dùng thư viện Swiper) |

#### 2.2.3. Section Tin Tức + Thông Báo

**Cấu trúc div**

```
div.container
├─ div.sec-head (tiêu đề "TIN TỨC")
└─ div.row (grid 3 cột, gap 40, < lg: 1 cột)
   ├─ div.col-main (span 2)
   │  └─ div.featured (grid 2fr 1fr, gap 30, ẩn < md)
   │     ├─ div.card-big  (ảnh 5/4 + thân bài)
   │     └─ div.mini-list (danh sách tin nhỏ)
   └─ div.col-side (1 cột)
      └─ div.side-head ("THÔNG BÁO") + div.notice-list (chia dòng bằng border)
```

**Tư duy Flexbox**

- Bố cục 2 chiều, tỉ lệ cố định → **CSS Grid**, không phải flex: `2fr 1fr` cho cụm nổi bật,
  `repeat(3,1fr)` cho hàng chính (thực tế `grid-template-columns: 478px` ở viewport hẹp).
- Bên trong card: khối dọc tự nhiên (block); các dòng meta (chuyên mục, tiêu đề, mô tả, ngày) chỉ
  cần block + margin.
- Sidebar: danh sách dùng `divide-y` thay vì flex; trên mobile biến thành danh sách phẳng.

**Nội dung & phần tử HTML:** tin tức → `<section>` › `<article>` › `<a>` ảnh, `<span>` chuyên mục,
`<h3><a>`, `<p>` sapo, `<time datetime="2026-10-19">19/10/2026</time>`; sidebar là `<ul><li><a>`
(nếu là thông báo rời rạc).

#### 2.2.4. Section Sự kiện (carousel ngang)

**Cấu trúc div**

```
div.sec-head (tiêu đề căn giữa)
div.carousel (relative)
├─ div.viewport (overflow hidden)
│  └─ div.track (flex row, nowrap)
│     └─ div.slide × N (shrink-0, padding ngang 10px)
│        └─ div.card › div.thumb (16/9) + div.date-badge (absolute) + div.body
└─ div.dots (flex, justify center, gap 8)
```

**Tư duy Flexbox:** `flex + nowrap + shrink-0` để card không co lại khi trượt; `gap` thay margin
giữa slide; badge ngày `absolute top-left` trên ảnh; dots là hàng flex căn giữa. Mobile thu gọn số
card hiển thị, desktop hiện ~3–4 card/khung. Trang dựng 40 slide trong track (20 sự kiện × 2 bản
sao để lặp vòng).

**Nội dung & phần tử HTML:** sự kiện → `<article>` › `<time datetime>` hiển thị ngày/tháng,
`<h3>` tiêu đề (`line-clamp-2`), `<a>` bọc ảnh + tiêu đề.

#### 2.2.5. Section Những con số ấn tượng

**Cấu trúc div**

```
div.container > div.sec-head (h2)
div.stats (grid: mobile 2 cột → ≥850px 5 cột; gap-y 36)
└─ div.stat × 5 (flex column, align center)
   ├─ div.value (số lớn, order 1)
   └─ div.label (nhãn, order 2)
```

**Tư duy Flexbox:** mỗi ô `flex column; align-items:center` để số và nhãn xếp giữa; dùng `order`
để đảo thứ tự hiển thị (số trước, nhãn sau) dù markup đặt `<dt>` trước `<dd>`. Phân bố 5 ô là việc
của Grid (`min-[850px]:grid-cols-5`).

**Nội dung & phần tử HTML:** cặp "số – nhãn" bản chất là **danh sách định nghĩa**:
`<dl>` › `<div>` › `<dt>Người học</dt>` + `<dd>25.000+</dd>`; số có thể kèm hiệu ứng đếm
(`data-target`).

#### 2.2.6. Banner tràn viền

`div.banner` (aspect 1020/392, overflow hidden) › `img.object-cover`. Không cần flex; chỉ cần
**aspect-ratio + object-fit**. HTML: `<a><img alt>` hoặc `<picture>` nếu có ảnh riêng cho mobile.

#### 2.2.7. Section Tuyển sinh

**Cấu trúc div**

```
div.container (grid 2 cột ≥768, align center, gap 32–40)
├─ div.media (ảnh 4/3, overflow hidden)
└─ div.content
   ├─ div.sec-head (tiêu đề "TUYỂN SINH")
   ├─ div.lead (đoạn mô tả)
   ├─ div.checklist
   │  └─ div.item × 3 (flex row, align center, gap 12) › icon + text
   └─ div.cta › div.btn ("ĐĂNG KÝ NGAY")
```

**Tư duy Flexbox:** hai cột dùng Grid + `align-items:center` để ảnh và khối chữ cân giữa theo trục
dọc; từng dòng "mũi tên + nhãn" là `flex row; align-items:center; gap:12px` (icon không bị co, chữ
dài vẫn thẳng hàng); nút CTA là `inline-flex` + `align-items:center` để canh chữ trong nút.

**Nội dung & phần tử HTML:** `<section>` › `<img>` + `<h2><a>`, `<p>` dẫn, `<ul><li>` cho các bậc
học (Đại học / Thạc sĩ / Tiến sĩ), `<a class="btn">` cho CTA.

#### 2.2.8. Section 3 nhóm đối tượng (Đào tạo / Sinh viên / Cựu sinh viên)

`div.row` (grid 1 cột → `md:grid-cols-3`, gap 24–48) → 3 `div.col`, mỗi cột: `div.sec-head`
(tiêu đề link) + `div.card` (ảnh 16/9 + `div.body` chứa tiêu đề tin, ngày).

**Tư duy:** Grid chia 3 cột đều; card không dùng flex vì nội dung chảy tự nhiên; ảnh luôn cùng tỉ lệ
16/9 để 3 card cao đều.

**Nội dung & phần tử HTML:** `<section>` với 3 `<article>`, mỗi tiêu đề mục là `<h2>` (hoặc `<h3>`
nếu coi là cấp con).

#### 2.2.9. Section Các đơn vị đào tạo, KHCN

Đây là thành phần thể hiện Flexbox rõ nhất trên trang.

**Cấu trúc div**

```
div.units (flex ROW, cao 500px, nền #0118d8; <768px: cột dọc, cao auto)
├─ div.half-left (flex COLUMN, justify center, align flex-start; w 50%; padding 40)
│  ├─ div.title (absolute top 40 left 80)
│  ├─ div.names (cao 70%, vertical slider)
│  │  └─ div.name × 11 (mờ 30%, item active trắng)
│  ├─ div.fade-top (gradient absolute)
│  └─ div.fade-bottom (gradient absolute)
└─ div.half-right (flex row, justify center, align center; w 50%; overflow hidden)
   ├─ div.bg-image (absolute inset 0, cover, đổi ảnh theo đơn vị)
   └─ div.overlay-content (absolute inset 0, flex COLUMN, justify space-between; padding 34 40)
      ├─ div.desc (nền xanh mờ 68%, bo góc, width fit-content)
      └─ div.btn "Khám phá ..." (align-self center)
```

**Tư duy Flexbox**

- Chia đôi trang: `flex row` + mỗi nửa `width:50%` → hai khối bằng nhau tuyệt đối; mobile đổi
  `flex-direction:column`.
- Nửa trái: `column + justify-content:center + align-items:flex-start` → cụm tiêu đề/danh sách dồn
  giữa theo chiều dọc, canh trái theo chiều ngang.
- Nửa phải: **chồng lớp** — ảnh nền `absolute`, lớp nội dung `absolute inset:0` và lại là
  `flex column + justify-content:space-between` đẩy mô tả lên trên, nút xuống dưới; nút tự căn giữa
  bằng `align-self:center`.
- Gradient mờ dần trên/dưới danh sách đơn vị là `absolute`, `pointer-events:none`.

**Nội dung & phần tử HTML:** đây là **bộ chọn đơn vị tương tác** (danh sách + mô tả + nút). Nên
dùng `<nav aria-label="Các đơn vị đào tạo">` › `<ul>` › `<li><a aria-current="true">`; mô tả `<p>`,
nút `<a>`; ảnh nền trang trí (`alt=""`).

#### 2.2.10. Ba section tin chuyên mục (Hợp tác quốc tế / Nghiên cứu / Vì cộng đồng)

**Cấu trúc div**

```
div.container
├─ div.sec-head (tiêu đề căn giữa)
├─ div.desktop-grid (≥768: grid "1fr 1fr 1fr 230px", gap 20; <768: ẩn)
│  ├─ div.card × 3 (ảnh 16/9 + body: chuyên mục, h3, time)
│  └─ div.side-list (nền xám nhạt, chia dòng) › div.item × 3 (nhãn nhỏ, tiêu đề, ngày)
└─ div.mobile-carousel (<768) › track flex + dots + link "Xem thêm"
```

**Tư duy Flexbox/Grid:** desktop dùng Grid với cột cuối **cố định 230px** (sidebar) còn 3 cột tin
co giãn `minmax(0,1fr)`; mobile chuyển hẳn sang carousel `flex nowrap` + dots. Đây là pattern
"3 + 1" lặp lại 3 lần cho 3 chuyên mục.

**Nội dung & phần tử HTML:** `<section>` + `<h2>` (tiêu đề chuyên mục), `<article>` cho từng tin,
`<time>`, danh sách phụ `<ul><li>`.

#### 2.2.11. Mạng lưới đối tác

`div.sec-partners` (nền xanh, chữ trắng, căn giữa) › `div.sec-head` + `p.lead` (max-width 768px,
căn giữa) + `div.logo-card` (nền trắng, padding ngang lớn, overflow hidden) › `div.track`
(flex row) › `div.logo` × N.

**Flexbox:** track `nowrap`, mỗi logo `shrink-0` + căn giữa; container trắng bo góc tạo "khung" tách
logo khỏi nền xanh. **HTML:** `<section>` › `<h2>`, `<p>`, `<ul>` › `<li>` › `<img alt="Tên đối tác">`
(logo là nội dung thật → alt bắt buộc).

#### 2.2.12. Khoảnh khắc TLU (lưới ảnh kiểu masonry)

`div.gallery` = **Grid** (không phải flex): `auto-rows: 100px → 120px (≥576) → 140px (≥768) →
160px (≥992)`, số cột `3 → 4 → 5`, `gap:12px`; một ô "featured" chiếm
`grid-column: span 3 / grid-row: span 2`, các ô còn lại `auto` → tạo nhịp ảnh lớn/nhỏ. Mỗi ô là
**`<button>`** (mở lightbox) bọc `<img>`, caption đè lên có thể là `flex column + justify-end`.

**HTML:** `<ul><li><button><img></button></li></ul>` hoặc `<figure><img><figcaption>`.

#### 2.2.13. Footer

**Cấu trúc div**

```
div.footer (nền #1907dc, chữ trắng)
└─ div.container
   ├─ div.brand-row (grid 1 → 2 → [1.35fr 1fr 1fr 1fr], gap x 48 / y 32, align center)
   │  ├─ div.logo (105×280)
   │  └─ div.contact × 3 (flex row, align flex-start, gap 8)
   │     ├─ div.icon (không co)
   │     └─ div.text (min-width 0 để chữ dài tự xuống dòng)
   ├─ div.link-cols (grid 2 → 4 cột, gap 48)
   │  ├─ div.col × 3: div.head (h3) + div.list (các dòng cách nhau 16px)
   │  └─ div.col: div.head + div.map (cao 152px)
   └─ div.copyright (căn giữa)
```

**Tư duy Flexbox:** các dòng "icon + nội dung" là `flex row; align-items:flex-start; gap:8px`,
icon `shrink-0`, khối chữ `min-width:0` để không tràn; các cột footer dùng Grid với cột đầu rộng
hơn (`1.35fr`) cho logo + địa chỉ.

**Nội dung & phần tử HTML:** `<footer>` › `<address>` (địa chỉ, email `mailto:`, điện thoại
`tel:`), `<ul><li><a>` cho liên kết, `<h3>` cho tiêu đề cột, `<iframe>` bản đồ, `<p>` bản quyền.

#### 2.2.14. Thanh mạng xã hội nổi & drawer mobile

- `div.social-rail`: `position:fixed; right:16px; top:24vh`, 4 nút 40×40, mỗi nút
  `flex; align-items:center; justify-content:center`. HTML: `<nav aria-label="Mạng xã hội"><a aria-label="Facebook">`
  + `<svg>`.
- `div.mobile-drawer`: `fixed; inset-y:0; left:0` + `flex column`; hàng đầu `flex row; justify-between;
  gap:12px`; phần nav `flex:1; overflow-y:auto` → đầu trang cố định, danh sách menu tự cuộn.
  HTML: `<aside>`/`<dialog>` với `<button aria-label="Đóng">`, `<nav>`, `<form role="search">`.

---

### 2.3. Quy luật tư duy rút ra từ trang TLU

| Tình huống bố cục | Công cụ đã dùng | Ghi chú |
|---|---|---|
| Hàng ngang, căn giữa, khoảng cách đều | `flex; row; align-items:center; gap` | Header, dòng icon + text, CTA |
| Chia đều N mục | `flex:1` / `flex:auto` | 8 mục menu chính |
| Dồn một nhóm sang phải | `margin-left:auto` | Nhóm search/lang/hamburger |
| Cột dọc, đẩy phần tử ra 2 đầu | `flex column; justify-content:space-between` | Lớp nội dung trên ảnh đơn vị đào tạo |
| Chia đôi màn hình | `flex row` + 2 nửa `width:50%`; mobile `column` | Section đơn vị (500px cao) |
| Dãy card trượt ngang | `flex nowrap` + `shrink-0` + `translateX` | Sự kiện, partners, mobile news |
| Lưới 2 chiều / tỉ lệ cố định | **CSS Grid** | Tin 3 cột, stats 5 cột, gallery masonry, footer 4 cột |
| Chồng lớp (badge, dots, overlay) | `position:absolute` trong cha `relative` | Ngày trên ảnh, dots hero, ảnh nền + mô tả |
| Cố định theo màn hình | `position:sticky / fixed` | Header, social rail, drawer |
| Khoảng cách | `gap` thay cho margin giữa các item | Toàn trang |
| Responsive | Mobile-first: 1 cột → `md/lg` nhiều cột; nav đổi thành drawer | Breakpoint 576/768/850/992/1025 |

### 2.4. Bảng thay thế "div" bằng thẻ HTML ngữ nghĩa

| Khối div | Thẻ nên dùng | Lý do |
|---|---|---|
| div.page | `<body>` | gốc tài liệu |
| div.header + div.main-menu | `<header>` + `<nav><ul><li>` | điều hướng toàn cục |
| div.hero | `<section aria-label>` + `<picture>/<video>` | vùng banner |
| div.sec-* | `<section>` + `<h2>` | mỗi dải nội dung là một chủ đề |
| div.card / div.item tin | `<article>` | đơn vị nội dung độc lập tái sử dụng |
| div.date-badge | `<time datetime>` | ngữ nghĩa thời gian |
| div.sec-stats | `<dl><dt><dd>` | cặp số – nhãn là danh sách định nghĩa |
| div.col-side / danh sách phụ | `<aside>` + `<ul><li>` | nội dung phụ trợ |
| div.btn | `<a>` (điều hướng) / `<button>` (hành động) | phân biệt link và action |
| div.search | `<form role="search"><input type="search">` | biểu mẫu tìm kiếm |
| div.gallery ô ảnh | `<ul><li><button><img>` hoặc `<figure>` | ảnh bấm mở lightbox |
| div.footer + địa chỉ | `<footer>` + `<address>` | thông tin liên hệ |
| div.map | `<iframe title="Bản đồ">` | nhúng bản đồ |

---

## 3. Kết luận

Trang TLU đi theo tư duy "khối hộp lồng nhau" rất rõ: ngoài cùng là container 1400px, trong là các
dải nền xen kẽ trắng/xanh.

- **Flexbox** dùng cho hàng–cột một chiều và chồng lớp nội dung: header, dòng icon + chữ, carousel,
  hai nửa section đơn vị đào tạo, footer contact.
- **CSS Grid** dùng cho lưới card, thống kê 5 cột, gallery masonry, footer nhiều cột.
- **Position** dùng cho lớp phủ (badge, dots, overlay ảnh) và phần tử cố định (header, social rail,
  drawer).

Về ngữ nghĩa, bản gốc còn "div-hóa" khá nhiều (menu, tìm kiếm, liên kết footer); khi dựng lại nên
thay bằng `header/nav/main/section/article/aside/time/dl/address/footer` như bảng 2.4.
