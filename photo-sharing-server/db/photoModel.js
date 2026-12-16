const mongoose = require("mongoose");

// Cấu trúc một bình luận.
const commentSchema = new mongoose.Schema({
  // Nội dung bình luận.
  comment: String,
  // Thời điểm đăng bình luận.
  date_time: { type: Date, default: Date.now },
  // Mã người viết bình luận.
  user_id: mongoose.Schema.Types.ObjectId,
});

// Cấu trúc một ảnh.
const photoSchema = new mongoose.Schema({
  // Tên tệp trong thư mục images.
  file_name: { type: String },
  // Thời điểm đăng ảnh.
  date_time: { type: Date, default: Date.now },
  // Mã người đăng ảnh.
  user_id: mongoose.Schema.Types.ObjectId,
  // Các bình luận dưới ảnh.
  comments: [commentSchema],
});

// Tạo model Photo dựa trên cấu trúc đã khai báo.
const Photo = mongoose.model.Photos || mongoose.model("Photos", photoSchema);

// Xuất model để các tệp khác sử dụng.
module.exports = Photo;
