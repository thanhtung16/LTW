const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const { hashPassword } = require("../db/password");
const router = express.Router();

function requireLogin(request, response, next) {
  if (!request.session.userId) {
    return response.status(401).send("Please log in.");
  }
  next();
}

// Lấy danh sách người dùng. Chỉ đếm khi giao diện yêu cầu.
router.get("/list", requireLogin, async (request, response) => {
  try {
    const users = await User.find({}, "_id first_name last_name").sort({ first_name: 1 }).lean();
    if (request.query.counts !== "true") {
      return response.json(users);
    }

    // Tra người dùng theo mã để không phải tìm lại trong danh sách mỗi lần đếm.
    const usersById = {};
    for (const user of users) {
      user.photoCount = 0;
      user.commentCount = 0;
      usersById[user._id] = user;
    }

    const photos = await Photo.find({}, "user_id comments.user_id").lean();
    let totalComments = 0;
    for (const photo of photos) {
      const owner = usersById[photo.user_id];
      if (owner) {
        owner.photoCount++;
      }

      // Bình luận được tính cho người viết, kể cả khi viết dưới ảnh người khác.
      for (const comment of photo.comments || []) {
        totalComments++;
        const author = usersById[comment.user_id];
        if (author) {
          author.commentCount++;
        }
      }
    }

    response.json({ users, totalPhotos: photos.length, totalComments });
  } catch (error) {
    response.status(500).send("Could not load the user list.");
  }
});

// Số đỏ: lấy bình luận do người này viết trên tất cả các ảnh.
router.get("/:id/comments", requireLogin, async (request, response) => {
  try {
    const userId = request.params.id;
    if (!mongoose.isValidObjectId(userId)) {
      return response.status(400).send("Invalid user ID.");
    }

    const user = await User.findById(userId, "_id first_name last_name");
    if (!user) {
      return response.status(400).send("User not found.");
    }

    // Một ảnh có thể có bình luận của nhiều người.
    const photos = await Photo.find({ "comments.user_id": user._id }, "user_id file_name comments");
    const comments = [];
    for (const photo of photos) {
      for (const item of photo.comments) {
        if (String(item.user_id) === String(user._id)) {
          comments.push({
            _id: item._id,
            comment: item.comment,
            date_time: item.date_time,
            photo_id: photo._id,
            owner_id: photo.user_id,
            file_name: photo.file_name,
          });
        }
      }
    }

    // Hiện bình luận mới nhất trước.
    comments.sort((a, b) => b.date_time - a.date_time);
    response.json({ user, comments });
  } catch (error) {
    response.status(500).send("Could not load comments.");
  }
});

// Lấy thông tin chi tiết khi bấm vào một người.
router.get("/:id", requireLogin, async (request, response) => {
  try {
    if (!mongoose.isValidObjectId(request.params.id)) {
      return response.status(400).send("Invalid user ID.");
    }
    const user = await User.findById(request.params.id, "_id first_name last_name location description occupation");
    if (!user) return response.status(400).send("User not found.");
    response.json(user);
  } catch (error) {
    response.status(500).send("Could not load the user profile.");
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
      return response.status(400).send("Please enter a login name.");
    }
    if (!firstName) {
      return response.status(400).send("Please enter your first name.");
    }
    if (!lastName) {
      return response.status(400).send("Please enter your last name.");
    }
    if (!cleanText(data.password)) {
      return response.status(400).send("Please enter a password.");
    }

    const existingUser = await User.exists({ login_name: loginName });
    if (existingUser) {
      return response.status(400).send("That login name is already taken.");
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
      return response.status(400).send("That login name is already taken.");
    }
    response.status(500).send("Could not create the account.");
  }
});

module.exports = router;
