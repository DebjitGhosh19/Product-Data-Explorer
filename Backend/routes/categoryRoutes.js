// import express from "express";
// import Category from "../models/Category.js";
// import { scrapeCategories } from "../scraper/categoryScraper.js";
// export const router = express.Router();
// router.get("/categories/:navId", async (req, res) => {
//   try {
//     const { navId } = req.params;

//     // ক্যাশ থেকে নিন
//     const categories = await Category.find({ navigation_id: navId });

//     // যদি না থাকে, তখন scrape করে নিন
//     if (categories.length === 0) {
//       // navUrl DB থেকে আনতে হবে (এখানে ধরলাম placeholder)
//       const navUrl = "https://www.worldofbooks.com/books";
//       const freshCategories = await scrapeCategories(navId, navUrl);
//       return res.json({ success: true, categories: freshCategories });
//     }

//     res.json({ success: true, categories });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });
import express from "express";
import { scrapeCategories } from "../scraper/categoryScraper.js";

const router = express.Router();

// Example: GET /api/scrape-categories?navId=NAV001&url=https://www.worldofbooks.com/en-gb
router.get("/scrape-categories", async (req, res) => {
  try {
    const { navId, url } = req.query;

    if (!navId || !url) {
      return res.status(400).json({ error: "navId and url are required" });
    }

    const categories = await scrapeCategories(navId, url);
    res.json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    console.error("❌ Scrape categories failed:", error.message);
    res.status(500).send("Scraping categories failed");
  }
});

export { router };
