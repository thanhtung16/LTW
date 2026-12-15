# Ứng dụng chia sẻ ảnh

| Bài | Thư mục | Nội dung |
| --- | --- | --- |
| [Lab 1](lab1/) | `lab1/` | Xem người dùng, thông tin cá nhân, ảnh và bình luận. Lấy dữ liệu mẫu qua `fetchModel`. |
| [Lab 2](lab2/) | `lab2/` | Viết API đọc dữ liệu từ MongoDB và kết nối với giao diện Lab 1. |
| Final | [photo-sharing-v1](photo-sharing-v1/) và [photo-sharing-server](photo-sharing-server/) ở thư mục gốc | Đăng nhập và đăng xuất, thêm bình luận, tải ảnh, đăng ký tài khoản có mật khẩu. |

Cả ba bài dùng React, React Router, HTML và CSS thường. Mỗi bài chạy riêng trên cổng 3000 và 8081. Dừng hai lệnh đang chạy bằng Ctrl+C trước khi đổi bài.

## Chạy Final trên GitHub Codespaces

Chọn **Code → Codespaces** trên GitHub. Khi tạo Codespace mới, chờ `GitHub Codespaces: Configuration` cài xong thư viện và nạp dữ liệu mẫu. Mở hai cửa sổ dòng lệnh tại thư mục gốc.

Chạy máy chủ ở cửa sổ thứ nhất.

```sh
npm --prefix photo-sharing-server start
```

Chạy giao diện ở cửa sổ thứ hai.

```sh
HOST=0.0.0.0 npm --prefix photo-sharing-v1 start
```

Trong **Ports**, mở cổng **3000** ở tab trình duyệt riêng. Đăng nhập thử bằng `ian` với mật khẩu `password`. Các tài khoản mẫu khác gồm `ellen`, `peregrin`, `rey`, `april` và `john` cũng dùng mật khẩu này.

## Chạy Final trên máy cá nhân

1. Cài Node.js và bật MongoDB. Cơ sở dữ liệu mặc định là `photo-sharing`. Nếu cần đổi kết nối, tạo `photo-sharing-server/.env` theo `.env.example`.
2. Trong `photo-sharing-server`, chạy `npm ci`. Với cơ sở dữ liệu mới, chạy `npm run load` một lần, sau đó chạy `npm start`.
3. Trong `photo-sharing-v1`, chạy `npm ci` rồi `npm start`. Mở [trang ứng dụng](http://localhost:3000).

**Lưu ý** — Lệnh `npm run load` xóa người dùng, ảnh và bình luận trong cơ sở dữ liệu đã chọn rồi nạp lại dữ liệu mẫu.
