import express from "express";
import { scrapeProducts } from "../scraper/productScraper.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

export const router = express.Router();

// 📌 GET products by category with pagination
router.get("/products/:catId", async (req, res) => {
  try {
    const { catId } = req.params;
    const { page = 1, limit = 20, force = false } = req.query; 
    // `force=true` lets you force re-scraping

    // 1️⃣ Find category URL from DB
    const category = await Category.findById(catId);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    // Build category URL
    const catUrl = category.slug.startsWith("http")
      ? category.slug
      : `https://www.worldofbooks.com${category.slug}`;

    // 2️⃣ Fetch cached products (if not force scrape)
    if (!force) {
      const cachedProducts = await Product.find({ category_id: catId })
        .limit(Number(limit))
        .skip((page - 1) * limit)
        .sort({ last_scraped_at: -1 });

      if (cachedProducts.length > 0) {
        return res.json({
          success: true,
          source: "cache",
          page: Number(page),
          limit: Number(limit),
          products: cachedProducts,
        });
      }
    }

    // 3️⃣ Scrape fresh products if cache is empty or force=true
    console.log(`🔄 Scraping fresh products for category: ${catId}, URL: ${catUrl}`);
    const freshProducts = await scrapeProducts(catId, catUrl, page, limit);
    
    if (freshProducts.length === 0) {
      console.log("⚠️ No products scraped, checking if category URL is valid...");
      return res.json({
        success: false,
        message: "No products found. The website structure might have changed or the category URL might be invalid.",
        source: "scraped",
        page: Number(page),
        limit: Number(limit),
        products: [],
        debug: {
          categoryUrl: catUrl,
          finalUrl: `${catUrl}?page=${page}`,
          categoryId: catId
        }
      });
    }

    return res.json({
      success: true,
      source: "scraped",
      page: Number(page),
      limit: Number(limit),
      products: freshProducts,
    });
  } catch (err) {
    console.error("❌ Product route error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});
