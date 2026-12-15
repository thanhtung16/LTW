# Lab 1

- **Problem 1** — Chọn tên người dùng để xem thông tin, mở danh sách ảnh và xem bình luận. Bấm vào tên tác giả bình luận để xem thông tin của họ. Thanh trên cùng hiển thị tên trang đang xem.
- **Problem 2** — Giao diện dùng `fetchModel` để đọc dữ liệu mẫu từ máy chủ Node.js.

## Chạy bài

Từ thư mục gốc của kho, mở hai cửa sổ dòng lệnh. Máy chủ chỉ cần Node.js.

```sh
cd lab1/photo-sharing-server
npm start
```

Ở cửa sổ thứ hai, cài thư viện lần đầu rồi mở giao diện.

```sh
cd lab1/photo-sharing-v1
npm ci
npm start
```

Mở cổng 3000 và vào `/users`. Khi chọn một người hoặc xem ảnh, có thể tải lại trang để mở đúng đường dẫn hiện tại.
