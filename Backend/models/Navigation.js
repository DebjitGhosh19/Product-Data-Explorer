import mongoose from "mongoose";

const navigationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  last_scraped_at: { type: Date, default: Date.now }
});

const Navigation = mongoose.model("Navigation", navigationSchema);

export default Navigation;
