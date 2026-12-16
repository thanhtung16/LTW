const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

router.get("/:id", async (request, response) => {
  try {
    const userId = request.params.id;
    if (!mongoose.isValidObjectId(userId)) {
      return response.status(400).send("User not found.");
    }
    const owner = await User.exists({ _id: userId });
    if (!owner) {
      return response.status(400).send("User not found.");
    }

    // Số xanh: lấy tất cả ảnh của người được chọn.
    const filter = { user_id: userId };

    // Khi bấm vào một bình luận, chỉ lấy đúng ảnh chứa bình luận đó.
    const photoId = request.query.photoId;
    if (photoId !== undefined) {
      if (typeof photoId !== "string" || !mongoose.isValidObjectId(photoId)) {
        return response.status(400).send("Invalid photo ID.");
      }
      filter._id = photoId;
    }

    const photos = await Photo.find(filter).sort({ date_time: -1 });
    if (photoId && photos.length === 0) {
      return response.status(404).send("Photo not found.");
    }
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
    response.status(500).send("Could not load photos.");
  }
});

module.exports = router;
