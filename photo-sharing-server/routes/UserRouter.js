const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");
const { hashPassword } = require("../db/password");
const router = express.Router();

function requireLogin(request, response, next) {
  if (!request.session.userId) return response.status(401).send("Vui lòng đăng nhập.");
  next();
}

router.get("/list", requireLogin, async (request, response) => {
  try {
    const users = await User.find({}, "_id first_name last_name").sort({ first_name: 1 });
    response.json(users);
  } catch (error) {
    response.status(500).send("Không thể tải danh sách người dùng.");
  }
});

router.get("/:id", requireLogin, async (request, response) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id)) {
      return response.status(400).send("Mã người dùng không hợp lệ.");
    }
    const user = await User.findById(request.params.id, "_id first_name last_name location description occupation");
    if (!user) return response.status(400).send("Không tìm thấy người dùng.");
    response.json(user);
  } catch (error) {
    response.status(500).send("Không thể tải thông tin người dùng.");
  }
});

router.post("/", async (request, response) => {
  try {
    const data = request.body || {};
    const login_name = typeof data.login_name === "string" ? data.login_name.trim().toLowerCase() : "";
    const first_name = typeof data.first_name === "string" ? data.first_name.trim() : "";
    const last_name = typeof data.last_name === "string" ? data.last_name.trim() : "";
    const password = typeof data.password === "string" ? data.password : "";
    if (!login_name) return response.status(400).send("Vui lòng nhập tên đăng nhập.");
    if (!first_name) return response.status(400).send("Vui lòng nhập tên.");
    if (!last_name) return response.status(400).send("Vui lòng nhập họ.");
    if (!password.trim()) return response.status(400).send("Vui lòng nhập mật khẩu.");
    if (await User.exists({ login_name })) return response.status(400).send("Tên đăng nhập đã tồn tại.");
    const user = await User.create({
      login_name,
      password: hashPassword(password),
      first_name,
      last_name,
      location: typeof data.location === "string" ? data.location.trim() : "",
      description: typeof data.description === "string" ? data.description.trim() : "",
      occupation: typeof data.occupation === "string" ? data.occupation.trim() : "",
    });
    response.json({ _id: user._id, login_name: user.login_name, first_name: user.first_name });
  } catch (error) {
    if (error.code === 11000) return response.status(400).send("Tên đăng nhập đã tồn tại.");
    response.status(500).send("Không thể đăng ký tài khoản.");
  }
});

module.exports = router;
