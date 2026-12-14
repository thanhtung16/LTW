# Dự án cuối kỳ: Chia sẻ ảnh

Bản này tập trung vào 4 phần bắt buộc của bài cuối kỳ: đăng nhập, đăng xuất, đăng ký, thêm bình luận và tải ảnh. Giao diện dùng các thẻ HTML cơ bản và CSS thường; phần React dùng `useState`, `useEffect` và React Router.

## Chạy

1. Chuẩn bị Node.js và MongoDB trên máy hoặc MongoDB Atlas.
2. Vào `photo-sharing-server`, chạy `npm install`. Tạo file `.env` từ `.env.example` và sửa `DB_URL`, `SESSION_SECRET`.
3. Chạy `npm run load` một lần để nạp dữ liệu mẫu. Lệnh này xóa dữ liệu cũ của ứng dụng trong cơ sở dữ liệu được chọn.
4. Chạy `npm start` trong `photo-sharing-server`.
5. Vào `photo-sharing-v1`, chạy `npm install` rồi `npm start`. Mở `http://localhost:3000`.

Tài khoản mẫu: `ian`, `ellen`, `peregrin`, `rey`, `april`, `john`. Mật khẩu chung: `password`. Có thể đăng ký tài khoản mới trên trang đăng nhập.

Tên người dùng, phần mô tả và bình luận mẫu được giữ nguyên theo dữ liệu của đề.

Mật khẩu được lưu dưới dạng mã băm trong MongoDB. Giao diện gọi máy chủ qua cấu hình `proxy` ở cổng 8081; nếu đổi cổng máy chủ thì sửa `proxy` trong `photo-sharing-v1/package.json`.

## Kiểm tra

- Giao diện: `npm run build`, `CI=true npm test -- --watch=false`.
- Máy chủ: `node --check index.js`.
- Cần MongoDB đang chạy để thử toàn bộ luồng với dữ liệu thật.

## Chạy trên GitHub Codespaces

Kho đã có cấu hình trong `.devcontainer/` để mở Node.js và MongoDB cùng nhau. Khi tạo Codespace, các thư viện được cài và dữ liệu mẫu được nạp tự động. Chờ cửa sổ `GitHub Codespaces: Configuration` chạy xong rồi mở hai cửa sổ dòng lệnh:

1. Chạy máy chủ: `npm --prefix photo-sharing-server start`.
2. Chạy giao diện: `HOST=0.0.0.0 npm --prefix photo-sharing-v1 start`.

Mở cổng 3000 được Codespaces chuyển tiếp để xem ứng dụng. Tài khoản mẫu và mật khẩu nằm ở phần trên.
