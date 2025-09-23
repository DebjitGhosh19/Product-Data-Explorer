// models/ProductDetail.js
import mongoose from "mongoose";

const productDetailSchema = new mongoose.Schema({
  product_id: { type: String, required: true },
  source_url: { type: String, required: true },
  title: { type: String },
  description: { type: String },
  author: { type: String },
  publisher: { type: String },
  isbn: { type: String },
  publication_date: { type: String },
  language: { type: String, default: "English" },
  pages: { type: Number },
  dimensions: { type: String },
  weight: { type: String },
  format: { type: String, default: "Paperback" },
  condition: { type: String, default: "Good" },
  price: { type: Number },
  original_price: { type: Number },
  currency: { type: String, default: "GBP" },
  availability: { type: String, default: "In Stock" },
  rating: { type: Number, default: 0 },
  review_count: { type: Number, default: 0 },
  images: [{ type: String }],
  categories: [{ type: String }],
  tags: [{ type: String }],
  last_scraped_at: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model("ProductDetail", productDetailSchema);
