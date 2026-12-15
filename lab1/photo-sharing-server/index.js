const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const models = require("./modelData/models");

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://localhost");
  if (request.method !== "GET") return sendJson(response, 405, { error: "Phương thức không hợp lệ." });
  if (url.pathname === "/test/info") return sendJson(response, 200, models.schemaInfo());
  if (url.pathname === "/user/list") return sendJson(response, 200, models.userListModel());
  if (url.pathname.startsWith("/user/")) {
    const user = models.userModel(url.pathname.split("/")[2]);
    return sendJson(response, user ? 200 : 400, user || { error: "Không tìm thấy người dùng." });
  }
  if (url.pathname.startsWith("/photosOfUser/")) {
    const id = url.pathname.split("/")[2];
    if (!models.userModel(id)) return sendJson(response, 400, { error: "Không tìm thấy người dùng." });
    return sendJson(response, 200, models.photoOfUserModel(id));
  }
  if (url.pathname.startsWith("/images/")) {
    const filename = path.basename(url.pathname);
    const file = path.join(__dirname, "images", filename);
    if (!fs.existsSync(file)) return sendJson(response, 404, { error: "Không tìm thấy ảnh." });
    response.writeHead(200, { "Content-Type": "image/jpeg" });
    return fs.createReadStream(file).pipe(response);
  }
  sendJson(response, 404, { error: "Không tìm thấy đường dẫn." });
});

if (require.main === module) {
  server.listen(8081, () => console.log("Máy chủ Lab 1 chạy ở cổng 8081"));
}

module.exports = server;
