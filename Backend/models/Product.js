
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  title: String,
  price: Number,
  currency: { type: String, default: "GBP" },
  image_url: String,
  source_url: String,
  source_id: { type: String, unique: true },
  last_scraped_at: Date,
});

const Product = mongoose.model("Product", productSchema);

export default Product;
