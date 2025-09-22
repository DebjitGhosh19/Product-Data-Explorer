import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  navigation_id: { type: mongoose.Schema.Types.ObjectId, ref: "Navigation" },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  parent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
  last_scraped_at: { type: Date, default: Date.now },
});

const Category = mongoose.model("Category", categorySchema);

export default Category; // ⬅️ ESM default export
