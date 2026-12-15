const mongoose = require("mongoose");

// Mặc định khi lấy thông tin người dùng, Mongoose sẽ bỏ qua mật khẩu.
const userSchema = new mongoose.Schema({
  login_name: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  first_name: String,
  last_name: String,
  location: String,
  description: String,
  occupation: String,
});

module.exports = mongoose.model("Users", userSchema);
