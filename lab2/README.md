# Lab 2

- **Problem 1** — Máy chủ dùng Express và MongoDB để trả về danh sách người dùng, thông tin một người và ảnh kèm bình luận qua `/user/list`, `/user/:id`, `/photosOfUser/:id`.
- **Problem 2** — Ba thành phần `UserList`, `UserDetail` và `UserPhotos` dùng `fetchModel` để đọc dữ liệu từ các API trên.

## Chạy bài

Bật MongoDB hoặc dùng MongoDB có sẵn trong Codespaces của kho. Mặc định bài này dùng cơ sở dữ liệu riêng `photo-sharing-lab2`. Để đổi kết nối, tạo `photo-sharing-server/.env` trong thư mục Lab 2 theo `.env.example`.

Từ thư mục gốc của kho, mở hai cửa sổ dòng lệnh. Cài thư viện lần đầu và nạp dữ liệu cho cơ sở dữ liệu mới. **Chỉ chạy `npm run load` khi muốn xóa dữ liệu cũ của bài và nạp lại mẫu.**

```sh
cd lab2/photo-sharing-server
npm ci
npm run load
npm start
```

Ở cửa sổ thứ hai, chạy giao diện và mở cổng 3000.

```sh
cd lab2/photo-sharing-v1
npm ci
npm start
```
