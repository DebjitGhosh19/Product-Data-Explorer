import express from "express";
import Review from "../models/Review.js";
import { scrapeReviewsByProductId, scrapeReviewsByUrl, scrapeBatchReviews } from "../scraper/reviewScraper.js";

const router = express.Router();

// Get reviews from DB for a product
router.get("/products/:productId/reviews", async (req, res) => {
  try {
    const { productId } = req.params;
    const reviews = await Review.find({ product_id: productId }).sort({ created_at: -1 }).limit(200);
    res.json({ success: true, count: reviews.length, reviews });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Scrape reviews for a productId and store
router.post("/products/:productId/reviews/scrape", async (req, res) => {
  try {
    const { productId } = req.params;
    const result = await scrapeReviewsByProductId(productId);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Scrape reviews by URL
router.post("/products/reviews-by-url", async (req, res) => {
  try {
    const { source_url, product_id } = req.body || {};
    if (!source_url) return res.status(400).json({ success: false, error: "source_url is required" });
    const result = await scrapeReviewsByUrl(source_url, product_id);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Batch scrape
router.post("/products/scrape-reviews-batch", async (req, res) => {
  try {
    const { productIds, limit } = req.body || {};
    const results = await scrapeBatchReviews({ productIds, limit });
    const successCount = results.filter(r => r.success).length;
    res.json({ success: true, successCount, total: results.length, results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export { router };