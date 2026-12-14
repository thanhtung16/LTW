const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

router.get("/:id", async (request, response) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id) || !(await User.exists({ _id: request.params.id }))) {
      return response.status(400).send("Không tìm thấy người dùng.");
    }
    const photos = await Photo.find({ user_id: request.params.id }, "_id user_id comments file_name date_time").sort({ date_time: -1 });
    const result = [];

    for (const photo of photos) {
      const comments = [];
      for (const item of photo.comments) {
        const user = await User.findById(item.user_id, "_id first_name last_name");
        comments.push({
          _id: item._id,
          comment: item.comment,
          date_time: item.date_time,
          user: user ? { _id: user._id, first_name: user.first_name, last_name: user.last_name } : null,
        });
      }
      result.push({
        _id: photo._id,
        user_id: photo.user_id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        comments,
      });
    }

    response.json(result);
  } catch (error) {
    response.status(500).send("Không thể tải ảnh.");
  }
});

module.exports = router;
