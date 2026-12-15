const express = require("express");
const path = require("node:path");
const dbConnect = require("./db/dbConnect");
const SchemaInfo = require("./db/schemaInfo");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");

const app = express();
app.use("/images", express.static(path.join(__dirname, "images")));
app.get("/test/info", async (request, response) => {
  try {
    response.json(await SchemaInfo.findOne());
  } catch (error) {
    response.status(500).send("Không tải được thông tin phiên bản.");
  }
});
app.use("/user", UserRouter);
app.use("/photosOfUser", PhotoRouter);

if (require.main === module) {
  dbConnect().then(() => {
    app.listen(process.env.PORT || 8081, () => console.log(`Máy chủ chạy ở cổng ${process.env.PORT || 8081}`));
  }).catch((error) => {
    console.error("Không thể khởi động máy chủ", error);
    process.exit(1);
  });
}

module.exports = app;
