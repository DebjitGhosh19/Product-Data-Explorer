// models/Review.js
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  author: { type: String },
  rating: { type: Number, min: 0, max: 5 },
  text: { type: String },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Review", reviewSchema);
