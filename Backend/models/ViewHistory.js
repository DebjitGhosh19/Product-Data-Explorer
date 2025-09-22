// models/ViewHistory.js
const mongoose = require("mongoose");

const viewHistorySchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  session_id: { type: String, required: true },
  path_json: { type: Object, required: true },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ViewHistory", viewHistorySchema);
