const express = require("express");
const session = require("express-session");
const multer = require("multer");
const path = require("node:path");
const fs = require("node:fs");
const { randomUUID } = require("node:crypto");
const mongoose = require("mongoose");
const dbConnect = require("./db/dbConnect");
const User = require("./db/userModel");
const Photo = require("./db/photoModel");
const SchemaInfo = require("./db/schemaInfo");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const { checkPassword } = require("./db/password");

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || "photo-sharing-local-development-secret",
  resave: false,
  saveUninitialized: false,
}));

// Đăng nhập thành công thì lưu mã người dùng vào phiên.
app.post("/admin/login", async (request, response) => {
  try {
    const body = request.body || {};
    if (typeof body.login_name !== "string" || typeof body.password !== "string") {
      return response.status(400).send("Vui lòng nhập tên đăng nhập và mật khẩu.");
    }

    const loginName = body.login_name.trim().toLowerCase();
    const user = await User.findOne({ login_name: loginName }).select("+password");
    if (!user || !checkPassword(body.password, user.password)) {
      return response.status(400).send("Tên đăng nhập hoặc mật khẩu không đúng.");
    }
    request.session.userId = String(user._id);
    response.json({ _id: user._id, first_name: user.first_name, last_name: user.last_name });
  } catch (error) {
    response.status(500).send("Không thể đăng nhập.");
  }
});

app.post("/admin/logout", (request, response) => {
  if (!request.session.userId) return response.status(400).send("Bạn chưa đăng nhập.");
  request.session.destroy((error) => {
    if (error) return response.status(500).send("Không thể đăng xuất.");
    response.clearCookie("connect.sid");
    response.json({ message: "Đã đăng xuất." });
  });
});

// Cho phép đăng ký khi chưa đăng nhập. Các đường dẫn GET sẽ tự kiểm tra phiên.
app.use("/user", UserRouter);
app.use((request, response, next) => {
  if (!request.session.userId) return response.status(401).send("Vui lòng đăng nhập.");
  next();
});
app.use("/images", express.static(path.join(__dirname, "images")));

// Khi tải lại trang, trả về người đang đăng nhập.
app.get("/admin/session", async (request, response) => {
  const user = await User.findById(request.session.userId, "_id first_name last_name");
  if (!user) return response.status(401).send("Vui lòng đăng nhập.");
  response.json(user);
});
app.get("/test/info", async (request, response) => {
  const info = await SchemaInfo.findOne();
  response.json(info);
});
app.use("/photosOfUser", PhotoRouter);

// Tìm ảnh, thêm bình luận vào mảng comments rồi lưu lại.
app.post("/commentsOfPhoto/:photo_id", async (request, response) => {
  try {
    const body = request.body || {};
    if (typeof body.comment !== "string" || !body.comment.trim()) {
      return response.status(400).send("Bình luận không được để trống.");
    }

    const photoId = request.params.photo_id;
    if (!mongoose.isValidObjectId(photoId)) {
      return response.status(400).send("Mã ảnh không hợp lệ.");
    }
    const photo = await Photo.findById(photoId);
    if (!photo) {
      return response.status(400).send("Không tìm thấy ảnh.");
    }

    photo.comments.push({
      comment: body.comment.trim(),
      user_id: request.session.userId,
    });
    await photo.save();
    response.json(photo.comments[photo.comments.length - 1]);
  } catch (error) {
    response.status(500).send("Không thể thêm bình luận.");
  }
});

// Lưu ảnh vào thư mục images. Đổi tên để hai ảnh trùng tên không ghi đè nhau.
const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, "images"),
    filename: (request, file, done) => {
      const extension = path.extname(file.originalname).toLowerCase();
      done(null, randomUUID() + extension);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (request, file, done) => done(null, file.mimetype.startsWith("image/")),
});

app.post("/photos/new", (request, response) => {
  upload.single("uploadedphoto")(request, response, async (error) => {
    if (error) return response.status(400).send("Tệp ảnh không hợp lệ hoặc quá lớn.");
    if (!request.file) return response.status(400).send("Vui lòng chọn ảnh.");
    try {
      const photo = await Photo.create({
        file_name: request.file.filename,
        user_id: request.session.userId,
        date_time: new Date(),
        comments: [],
      });
      response.json({ _id: photo._id, file_name: photo.file_name });
    } catch (saveError) {
      fs.unlink(request.file.path, () => {});
      response.status(500).send("Không thể lưu ảnh.");
    }
  });
});

app.get("/", (request, response) => response.json({ message: "Ứng dụng chia sẻ ảnh" }));

if (require.main === module) {
  const port = process.env.PORT || 8081;
  dbConnect().then(() => {
    app.listen(port, () => {
      console.log("Máy chủ đang chạy ở cổng " + port);
    });
  }).catch((error) => {
    console.error("Không thể khởi động máy chủ", error);
    process.exit(1);
  });
}

module.exports = app;
