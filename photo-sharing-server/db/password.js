const { randomBytes, scryptSync, timingSafeEqual } = require("node:crypto");

// Tạo chuỗi ngẫu nhiên cho từng tài khoản rồi băm mật khẩu trước khi lưu.
function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

// Băm mật khẩu vừa nhập theo cách cũ rồi so sánh với kết quả đã lưu.
function checkPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

module.exports = { hashPassword, checkPassword };
