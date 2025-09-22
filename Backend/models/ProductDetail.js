// models/ProductDetail.js
const mongoose = require("mongoose");

const productDetailSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  description: { type: String },
  specs: { type: Object }, // JSON object
  ratings_avg: { type: Number, default: 0 },
  reviews_count: { type: Number, default: 0 }
});

module.exports = mongoose.model("ProductDetail", productDetailSchema);
