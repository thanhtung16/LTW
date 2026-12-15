const mongoose = require("mongoose");

// Lưu phiên bản và thời điểm nạp dữ liệu mẫu.
const schemaInfo = new mongoose.Schema({
  version: String,
  load_date_time: { type: Date, default: Date.now },
});

module.exports = mongoose.model("SchemaInfo", schemaInfo);
