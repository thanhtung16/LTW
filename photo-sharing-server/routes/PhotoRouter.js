const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

router.get("/:id", async (request, response) => {
  try {
    const userId = request.params.id;
    if (!mongoose.isValidObjectId(userId)) {
      return response.status(400).send("Không tìm thấy người dùng.");
    }
    const owner = await User.exists({ _id: userId });
    if (!owner) {
      return response.status(400).send("Không tìm thấy người dùng.");
    }

    // Lấy ảnh mới nhất trước.
    const photos = await Photo.find({ user_id: userId }).sort({ date_time: -1 });
    const result = [];

    for (const photo of photos) {
      // Mỗi bình luận chỉ lưu mã người viết nên cần tìm thêm họ tên.
      const comments = [];
      for (const item of photo.comments) {
        const user = await User.findById(item.user_id, "_id first_name last_name");
        comments.push({
          _id: item._id,
          comment: item.comment,
          date_time: item.date_time,
          user: user,
        });
      }
      result.push({
        _id: photo._id,
        user_id: photo.user_id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        comments: comments,
      });
    }

    response.json(result);
  } catch (error) {
    response.status(500).send("Không thể tải ảnh.");
  }
});

module.exports = router;
