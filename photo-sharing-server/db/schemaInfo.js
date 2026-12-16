const mongoose = require("mongoose");

// Lưu phiên bản và thời điểm nạp dữ liệu mẫu.
const schemaInfo = new mongoose.Schema({
  version: String,
  load_date_time: { type: Date, default: Date.now },
});

// Tạo model SchemaInfo.
const SchemaInfo = mongoose.model("SchemaInfo", schemaInfo);

// Xuất model để các tệp khác sử dụng.
module.exports = SchemaInfo;
