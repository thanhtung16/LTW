const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");
const router = express.Router();

router.get("/list", async (request, response) => {
  try {
    const users = await User.find({}, "_id first_name last_name").sort({ first_name: 1 });
    response.json(users);
  } catch (error) {
    response.status(500).send("Không tải được danh sách người dùng.");
  }
});

router.get("/:id", async (request, response) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id)) return response.status(400).send("Mã người dùng không hợp lệ.");
    const user = await User.findById(request.params.id, "_id first_name last_name location description occupation");
    if (!user) return response.status(400).send("Không tìm thấy người dùng.");
    response.json(user);
  } catch (error) {
    response.status(500).send("Không tải được thông tin người dùng.");
  }
});

module.exports = router;
