// // models/Product.js
// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//   source_id: { type: String, required: true, index: true },
//   title: { type: String, required: true },
//   price: { type: Number, required: false },
//   currency: { type: String, default: "GBP" }, // World of Books is UK based
//   image_url: { type: String },
//   source_url: { type: String, required: true, unique: true },
//   last_scraped_at: { type: Date, default: Date.now, index: true }
// });

// // module.exports = mongoose.model("Product", productSchema);

// const Product = mongoose.model("Product", productSchema);
// export default Product; // ⬅️ ESM default export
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
