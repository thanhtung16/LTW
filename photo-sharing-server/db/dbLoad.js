const mongoose = require("mongoose");
const dbConnect = require("./dbConnect");
const models = require("../modelData/models");
const User = require("./userModel");
const Photo = require("./photoModel");
const SchemaInfo = require("./schemaInfo");
const { hashPassword } = require("./password");

async function dbLoad() {
  await dbConnect();
  // Lệnh nạp lại dữ liệu sẽ xóa dữ liệu cũ trước.
  await User.deleteMany({});
  await Photo.deleteMany({});
  await SchemaInfo.deleteMany({});

  // Ghi lại mã MongoDB tương ứng với từng mã người dùng mẫu.
  const users = models.userListModel();
  const ids = {};
  for (const user of users) {
    const saved = await User.create({
      login_name: user.first_name.toLowerCase(),
      password: hashPassword("password"),
      first_name: user.first_name,
      last_name: user.last_name,
      location: user.location,
      description: user.description,
      occupation: user.occupation,
    });
    ids[user._id] = saved._id;
  }

  for (const user of users) {
    const photos = models.photoOfUserModel(user._id);
    for (const photo of photos) {
      const comments = [];
      for (const item of photo.comments || []) {
        comments.push({
          comment: item.comment,
          date_time: item.date_time,
          user_id: ids[item.user._id],
        });
      }
      await Photo.create({
        file_name: photo.file_name,
        date_time: photo.date_time,
        user_id: ids[user._id],
        comments,
      });
    }
  }

  await SchemaInfo.create({ version: "1.0" });
  console.log("Sample data loaded.");
}

dbLoad()
  .catch((error) => {
    console.error("Could not load sample data.", error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
