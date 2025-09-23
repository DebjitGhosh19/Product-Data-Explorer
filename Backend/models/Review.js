// models/Review.js
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  product_id: { type: String, required: true },
  author: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  title: { type: String },
  content: { type: String, required: true },
  date: { type: String },
  verified: { type: Boolean, default: false },
  helpful: { type: Number, default: 0 },
  source: { type: String, default: "worldofbooks.com" },
  created_at: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model("Review", reviewSchema);
