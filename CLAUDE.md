# A.C.T Academy · Danh mục lớp học 2027

Trang tĩnh (HTML/CSS/JS thuần, không cần build) chạy tại **https://act.thaithao.com**,
host bằng GitHub Pages từ repo `vothaithao/act-academy`, nhánh `main`, thư mục gốc.
Tên miền trỏ qua Cloudflare: bản ghi CNAME `act` → `vothaithao.github.io` (DNS only).

Người dùng là Thảo, viết tiếng Việt, xưng "Thảo" và gọi Claude là "em". Trả lời bằng tiếng Việt, ngắn gọn.

## Cấu trúc

```
index.html        khung trang: header, <main id="view">, footer
css/site.css      toàn bộ giao diện
js/data.js        DỮ LIỆU lớp học (CLASSES, CATS, CREWCATS) — sửa nội dung ở đây
js/app.js         điều hướng và hiển thị: PAGES (các trang nhóm), trang chủ, trang chi tiết
img/              ảnh (jpg đen trắng, nén ≤ 100KB/ảnh) và logo-mark.png
scripts/check.mjs kiểm tra dữ liệu trước khi đẩy
CNAME, .nojekyll  cấu hình GitHub Pages — KHÔNG xoá
```

Điều hướng bằng hash: `#dien-vien`, `#chuong-trinh`, `#ky-nang`, `#ekip`, `#tre-em` là trang nhóm;
`#<id lớp>` (vd `#act-2`) mở trang nhóm chứa lớp đó và chọn sẵn lớp.

## Cách làm các việc thường gặp

- **Sửa nội dung một lớp**: sửa object có `id` tương ứng trong `js/data.js`.
- **Thêm lớp kỹ năng**: thêm `K('id', 'A', ...)` vào `js/data.js` (nhóm A–E theo `CATS`). Tự hiện ở trang Lớp kỹ năng.
- **Thêm lớp ê-kíp**: thêm `C('id', 'X1', ...)` (nhóm theo `CREWCATS`). Tự hiện ở trang Ê-kíp sản xuất.
- **Thêm lớp lộ trình / chương trình / workshop / trẻ em**: thêm object vào `CLASSES` rồi thêm `id` vào đúng mảng trong `PAGES` ở `js/app.js`.
- **Thêm trang nhóm mới**: thêm một mục vào `PAGES` (nav, kick, title, img, lead, facts, groups). Menu tự cập nhật.
- **Đổi ảnh**: bỏ file vào `img/`, chuyển sang đen trắng và nén (rộng ≤ 1600px, ≤ ~100KB), rồi sửa đường dẫn trong `PAGES` hoặc `home()`.

## Quy tắc nội dung và thiết kế

- Giao diện theo website A.C.T: nền trắng/đen, chữ tiêu đề Oswald in hoa, chữ thường Inter, vàng `#C9A54C` chỉ cho logo và điểm nhấn nhỏ. Không thêm menu bên trái, không mindmap.
- Không dùng các cụm "Khung đề xuất", "chưa có giáo trình chính thức", "cần giảng viên duyệt" (check sẽ báo lỗi).
- Không có lớp "ACT in life" và lớp "Ứng biến/Improv" (đã nằm trong Scene Study Club).
- ACT Fellowship: điều kiện "Hoàn thành ACT 1–4 và đã có sản phẩm thực tế (điện ảnh)".
- Giáo trình ACT 1–4 là giáo trình chính thức, chỉ biên tập nhẹ, không tóm tắt.
- Câu văn tiếng Việt tự nhiên, ngắn, không dùng gạch ngang dài (—) trong nội dung hiển thị.

## Quy trình mỗi lần sửa (tự động deploy)

1. `git pull` để lấy bản mới nhất.
2. Sửa file.
3. `npm run check` — phải ra "✓ Ổn". Sửa đến khi hết lỗi.
4. Xem thử: `npm run dev` rồi mở http://localhost:8000 (kiểm tra cả bản rộng và bản điện thoại nếu đổi giao diện).
5. `git add -A && git commit -m "<mô tả ngắn bằng tiếng Việt>" && git push`
6. GitHub Pages tự build và đưa lên act.thaithao.com sau khoảng 1–2 phút. Báo Thảo đã xong kèm link.

Đẩy lên `main` là lên web thật ngay, nên chỉ push khi check đã ổn.
