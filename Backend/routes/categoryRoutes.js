
import express from "express";
import { scrapeCategories } from "../scraper/categoryScraper.js";

const router = express.Router();

// Example: GET /api/scrape-categories?navId=NAV001&url=https://www.worldofbooks.com/en-gb
router.get("/scrape-categories", async (req, res) => {
  try {
    console.log("🔍 Scrape categories request received:", req.query);
    const { navId, url } = req.query;

    if (!navId || !url) {
      console.log("❌ Missing required parameters");
      return res.status(400).json({ error: "navId and url are required" });
    }

    console.log("🚀 Starting category scraping...");
    const categories = await scrapeCategories(navId, url);
    
    console.log(`✅ Scraped ${categories.length} categories`);
    res.json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    console.error("❌ Scrape categories failed:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({ 
      error: "Scraping categories failed", 
      message: error.message,
      details: error.toString()
    });
  }
});

// Simple route that returns static data (no scraping)
router.get("/simple-categories", (req, res) => {
  const testCategories = [
    { 
      _id: "cat1", 
      navigation_id: req.query.navId || "nav-1",
      title: "Crime & Mystery", 
      slug: "https://www.worldofbooks.com/en-gb/collections/crime-mystery",
      parent_id: null,
      last_scraped_at: new Date()
    },
    { 
      _id: "cat2", 
      navigation_id: req.query.navId || "nav-1",
      title: "Fantasy", 
      slug: "https://www.worldofbooks.com/en-gb/collections/fantasy",
      parent_id: null,
      last_scraped_at: new Date()
    },
    { 
      _id: "cat3", 
      navigation_id: req.query.navId || "nav-1",
      title: "Romance", 
      slug: "https://www.worldofbooks.com/en-gb/collections/romance",
      parent_id: null,
      last_scraped_at: new Date()
    },
    { 
      _id: "cat4", 
      navigation_id: req.query.navId || "nav-1",
      title: "Science Fiction", 
      slug: "https://www.worldofbooks.com/en-gb/collections/science-fiction",
      parent_id: null,
      last_scraped_at: new Date()
    },
    { 
      _id: "cat5", 
      navigation_id: req.query.navId || "nav-1",
      title: "Thriller & Suspense", 
      slug: "https://www.worldofbooks.com/en-gb/collections/thriller-suspense",
      parent_id: null,
      last_scraped_at: new Date()
    },
  ];
  
  res.json({
    success: true,
    count: testCategories.length,
    categories: testCategories,
  });
});

// Test route that returns static data
router.get("/test-categories", (req, res) => {
  const testCategories = [
    { _id: "cat1", title: "Crime & Mystery", description: "Detective stories and thrillers" },
    { _id: "cat2", title: "Fantasy", description: "Magical worlds and adventures" },
    { _id: "cat3", title: "Romance", description: "Love stories and relationships" },
    { _id: "cat4", title: "Science Fiction", description: "Future worlds and technology" },
  ];
  
  res.json({
    success: true,
    count: testCategories.length,
    categories: testCategories,
  });
});

export { router };
