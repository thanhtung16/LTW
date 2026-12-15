const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");
const { hashPassword } = require("../db/password");
const router = express.Router();

function requireLogin(request, response, next) {
  if (!request.session.userId) {
    return response.status(401).send("Vui lòng đăng nhập.");
  }
  next();
}

// Lấy danh sách bên trái. Chỉ cần mã, tên và họ.
router.get("/list", requireLogin, async (request, response) => {
  try {
    const users = await User.find({}, "_id first_name last_name").sort({ first_name: 1 });
    response.json(users);
  } catch (error) {
    response.status(500).send("Không thể tải danh sách người dùng.");
  }
});

// Lấy thông tin chi tiết khi bấm vào một người.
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

// Bỏ khoảng trắng thừa ở đầu và cuối ô nhập.
function cleanText(value) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim();
}

// Đăng ký tài khoản.
router.post("/", async (request, response) => {
  try {
    const data = request.body || {};
    const loginName = cleanText(data.login_name).toLowerCase();
    const firstName = cleanText(data.first_name);
    const lastName = cleanText(data.last_name);

    if (!loginName) {
      return response.status(400).send("Vui lòng nhập tên đăng nhập.");
    }
    if (!firstName) {
      return response.status(400).send("Vui lòng nhập tên.");
    }
    if (!lastName) {
      return response.status(400).send("Vui lòng nhập họ.");
    }
    if (!cleanText(data.password)) {
      return response.status(400).send("Vui lòng nhập mật khẩu.");
    }

    const existingUser = await User.exists({ login_name: loginName });
    if (existingUser) {
      return response.status(400).send("Tên đăng nhập đã tồn tại.");
    }

    const user = await User.create({
      login_name: loginName,
      password: hashPassword(data.password),
      first_name: firstName,
      last_name: lastName,
      location: cleanText(data.location),
      description: cleanText(data.description),
      occupation: cleanText(data.occupation),
    });

    response.json({
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
    });
  } catch (error) {
    // MongoDB báo lỗi 11000 nếu hai người cùng đăng ký một tên.
    if (error.code === 11000) {
      return response.status(400).send("Tên đăng nhập đã tồn tại.");
    }
    response.status(500).send("Không thể đăng ký tài khoản.");
  }
});

module.exports = router;
