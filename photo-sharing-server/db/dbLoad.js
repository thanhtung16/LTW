const mongoose = require("mongoose");
require("dotenv").config();

const models = require("../modelData/models.js");

const User = require("../db/userModel.js");
const Photo = require("../db/photoModel.js");
const SchemaInfo = require("../db/schemaInfo.js");
const { hashPassword } = require("./password");

const versionString = "1.0";

async function dbLoad() {
  try {
    await mongoose.connect(process.env.DB_URL || "mongodb://127.0.0.1:27017/photo-sharing");
    console.log("Đã kết nối MongoDB.");
  } catch (error) {
    console.error("Không thể kết nối MongoDB.", error);
    process.exit(1);
  }

  await User.deleteMany({});
  await Photo.deleteMany({});
  await SchemaInfo.deleteMany({});

  const userModels = models.userListModel();
  const mapFakeId2RealId = {};
  for (const user of userModels) {
    const userObj = new User({
      login_name: user.first_name.toLowerCase(),
      password: hashPassword("password"),
      first_name: user.first_name,
      last_name: user.last_name,
      location: user.location,
      description: user.description,
      occupation: user.occupation,
    });
    try {
      await userObj.save();
      mapFakeId2RealId[user._id] = userObj._id;
      user.objectID = userObj._id;
      console.log(
        "Đang thêm người dùng:",
        user.first_name + " " + user.last_name,
        " với mã ",
        user.objectID
      );
    } catch (error) {
      console.error("Không thể tạo người dùng", error);
    }
  }
  const photoModels = [];
  const userIDs = Object.keys(mapFakeId2RealId);
  userIDs.forEach(function (id) {
    photoModels.push(...models.photoOfUserModel(id));
  });
  for (const photo of photoModels) {
    const photoObj = await Photo.create({
      file_name: photo.file_name,
      date_time: photo.date_time,
      user_id: mapFakeId2RealId[photo.user_id],
    });
    photo.objectID = photoObj._id;
    if (photo.comments) {
      photo.comments.forEach(function (comment) {
        photoObj.comments = photoObj.comments.concat([
          {
            comment: comment.comment,
            date_time: comment.date_time,
            user_id: comment.user.objectID,
          },
        ]);
        console.log(
          "Đang thêm bình luận dài %d ký tự của người dùng %s vào ảnh %s",
          comment.comment.length,
          comment.user.objectID,
          photo.file_name
        );
      });
    }
    try {
      await photoObj.save();
      console.log(
        "Đang thêm ảnh:",
        photo.file_name,
        " của người dùng có mã ",
        photoObj.user_id
      );
    } catch (error) {
      console.error("Không thể tạo ảnh", error);
    }
  }

  try {
    const schemaInfo = await SchemaInfo.create({
      version: versionString,
    });
    console.log("Đã tạo thông tin phiên bản ", schemaInfo.version);
  } catch (error) {
    console.error("Không thể tạo thông tin phiên bản", error);
  }
  await mongoose.disconnect();
}

dbLoad().catch((error) => {
  console.error(error);
  process.exit(1);
});
