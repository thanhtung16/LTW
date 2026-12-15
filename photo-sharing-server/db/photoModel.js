const mongoose = require("mongoose");

// user_id ở đây là mã của người viết bình luận.
const commentSchema = new mongoose.Schema({
  comment: String,
  date_time: { type: Date, default: Date.now },
  user_id: mongoose.Schema.Types.ObjectId,
});

// user_id ở đây là mã của người đăng ảnh.
const photoSchema = new mongoose.Schema({
  file_name: String,
  date_time: { type: Date, default: Date.now },
  user_id: mongoose.Schema.Types.ObjectId,
  comments: [commentSchema],
});

module.exports = mongoose.model("Photos", photoSchema);
