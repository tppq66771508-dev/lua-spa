# ANHSPA (xanh ngọc `#0E6F68`, trắng, vàng champagne `#B9915A`) – Chiến lược & Thiết kế

## Bước 1. Sitemap, màu sắc, font

**Sitemap (one-page, cuộn mượt)**
```
Trang chủ (#home: Hero)
├─ Về chúng tôi (#about)
├─ Dịch vụ & Bảng giá (#services, tab 4 nhóm)
├─ Ưu đãi & Combo (#pricing, countdown, thẻ thành viên)
├─ Thư viện / Before–After (#gallery)
├─ Đánh giá (#reviews)
├─ Đặt lịch (#booking)
├─ Chính sách (modal x6, link ở Footer)
└─ Liên hệ (#contact: Footer, bản đồ, pháp lý)
```
Phát triển sau: tách trang riêng cho từng dịch vụ (SEO long-tail), Blog kiến thức da liễu/dưỡng sinh.

**Bảng màu**
| Vai trò | Màu | Mã |
|---|---|---|
| Chủ đạo | Xanh rêu | `#4A5D45` / đậm `#2F3D2C` |
| Nền | Be ấm / Kem | `#F5EFE6` / `#FBF8F3` |
| Điểm nhấn CTA | Vàng đồng | `#B8893B` → `#D4AF6A` |
| Chữ | Đen ấm / xám | `#2B2B26` / `#6F6C62` |

**Font:** tiêu đề *Cormorant Garamond* (thanh lịch, hỗ trợ tiếng Việt), nội dung *Be Vietnam Pro* (dễ đọc, thiết kế cho tiếng Việt).

**Nguyên tắc tăng chuyển đổi:** CTA vàng đồng lặp lại ở Header, Hero, từng thẻ dịch vụ, combo, FAB; nút "Đặt dịch vụ này" tự chọn sẵn dịch vụ trong form; form ngắn, không yêu cầu thanh toán; countdown tạo khẩn cấp; social proof (4.9★, số khách) ngay Hero.

## Bước 2. Copywriting
Nội dung trang chủ nằm trực tiếp trong `index.html` (Hero, About, Combo, Booking…), 6 chính sách đầy đủ trong `js/policies.js`.

> Lưu ý: dữ liệu (tên, địa chỉ, SĐT, MST, GPKD, giá, mức phí/thời hạn trong chính sách) là **mẫu** – hãy thay bằng thông tin thật và nhờ luật sư rà soát.

## Bước 3. Chạy thử
Mở `index.html` bằng trình duyệt, hoặc: `npx serve .` / `python -m http.server`.
Cấu trúc: `index.html`, `css/style.css`, `js/main.js`, `js/policies.js`.
Cần thay: ảnh/video (hiện dùng Unsplash/Pexels), số điện thoại (`0900123456`), link Zalo/Messenger/mạng xã hội, iframe Google Maps, endpoint gửi form trong `main.js`.
