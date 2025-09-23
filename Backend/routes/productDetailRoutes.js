import express from "express";
import ProductDetail from "../models/ProductDetail.js";
import Product from "../models/Product.js";
import { scrapeProductDetailByProductId, scrapeProductDetailByUrl, scrapeBatchProductDetails } from "../scraper/productDetailScraper.js";

const router = express.Router();

// GET product detail by productId (from DB if exists, else scrape and upsert)
router.get("/product/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const { force } = req.query;

    if (!force) {
      const existing = await ProductDetail.findOne({ product_id: productId });
      if (existing) return res.json({ success: true, source: "cache", detail: existing });
    }

    const detail = await scrapeProductDetailByProductId(productId);
    return res.json({ success: true, source: "scraped", detail });
  } catch (err) {
    console.error("❌ product detail route error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST scrape detail by source_url
router.post("/products/detail-by-url", async (req, res) => {
  try {
    const { source_url, product_id } = req.body || {};
    if (!source_url) return res.status(400).json({ success: false, error: "source_url is required" });
    const detail = await scrapeProductDetailByUrl(source_url, product_id);
    return res.json({ success: true, source: "scraped", detail });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST batch scrape details for products
router.post("/products/scrape-details-batch", async (req, res) => {
  try {
    const { productIds, limit } = req.body || {};
    const results = await scrapeBatchProductDetails({ productIds, limit });
    const successCount = results.filter(r => r.success).length;
    res.json({ success: true, successCount, total: results.length, results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Optional: list products missing details
router.get("/products/missing-details", async (req, res) => {
  try {
    const products = await Product.find().limit(100);
    const existing = await ProductDetail.find({ product_id: { $in: products.map(p => String(p._id)) } }).select("product_id");
    const existingSet = new Set(existing.map(d => d.product_id));
    const missing = products.filter(p => !existingSet.has(String(p._id))).map(p => ({ _id: p._id, title: p.title, source_url: p.source_url }));
    res.json({ success: true, count: missing.length, products: missing });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export { router };