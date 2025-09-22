// models/ScrapeJob.js
const mongoose = require("mongoose");

const scrapeJobSchema = new mongoose.Schema({
  target_url: { type: String, required: true },
  target_type: { type: String, enum: ["navigation", "category", "product"], required: true },
  status: { type: String, enum: ["pending", "in_progress", "completed", "failed"], default: "pending" },
  started_at: { type: Date, default: Date.now },
  finished_at: { type: Date },
  error_log: { type: String }
});

module.exports = mongoose.model("ScrapeJob", scrapeJobSchema);
