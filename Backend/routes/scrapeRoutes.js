// import express from "express";
// import { scrapeNavigation } from "../scraper/navigationScraper.js";

// const router = express.Router();

// router.get("/scrape-navigation", async (req, res) => {
//   try {
//     const data = await scrapeNavigation();
//     res.json(data);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("Scraping failed");
//   }
// });

// export { router }; // ⬅️ named export
import express from "express";
import { scrapeNavigation } from "../scraper/navigationScraper.js";

const router = express.Router();

// GET /api/scrape-navigation
router.get("/scrape-navigation", async (req, res) => {
  try {
    const data = await scrapeNavigation();
    res.json(data);
  } catch (error) {
    console.error("❌ Scrape navigation failed:", error.message);
    res.status(500).send("Scraping failed");
  }
});

export { router };
