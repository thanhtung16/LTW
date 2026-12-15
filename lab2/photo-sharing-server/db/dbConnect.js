const mongoose = require("mongoose");
require("dotenv").config();

async function dbConnect() {
  await mongoose.connect(process.env.DB_URL || "mongodb://127.0.0.1:27017/photo-sharing-lab2");
  console.log("Đã kết nối MongoDB.");
}

module.exports = dbConnect;
