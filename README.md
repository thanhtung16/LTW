# Final Project – Ứng dụng chia sẻ ảnh

Ứng dụng gồm [giao diện React](photo-sharing-v1/src/) và [máy chủ Express](photo-sharing-server/) dùng MongoDB. Các chức năng của Lab 1 và Lab 2 chạy chung trong bản Final.

| Phần | Chức năng |
| --- | --- |
| Lab 1 | Sau khi đăng nhập, mở `/users` để xem danh sách. Chọn một người để xem hồ sơ, ảnh và bình luận. Bấm tên tác giả bình luận để mở hồ sơ của họ. |
| Lab 2 | Giao diện dùng [fetchModel](photo-sharing-v1/src/lib/fetchModelData.js) để đọc dữ liệu qua [API người dùng](photo-sharing-server/routes/UserRouter.js) và [API ảnh](photo-sharing-server/routes/PhotoRouter.js). |
| Final | Đăng nhập, đăng xuất, bình luận dưới ảnh, tải ảnh lên và đăng ký tài khoản có mật khẩu. |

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
