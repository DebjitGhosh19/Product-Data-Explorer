import puppeteer from "puppeteer";
import Product from "../models/Product.js";

export const scrapeProducts = async (catId, categoryUrl, pageNo = 1, limit = 20) => {
  let browser;
  try {
    console.log("🚀 Starting product scrape...");
    console.log("👉 Category URL:", categoryUrl, " Page:", pageNo);

    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    const finalUrl = `${categoryUrl}?page=${pageNo}`;
    console.log("🌍 Navigating to:", finalUrl);

    await page.goto(finalUrl, { waitUntil: "networkidle2" });

    // ✅ Wait until product grid loads
    await page.waitForSelector("li.product-grid__item", { timeout: 20000 });

    // ✅ Extract data inside browser context (not Cheerio)
    const products = await page.evaluate(() => {
      const items = [];
      document.querySelectorAll("li.product-grid__item").forEach((el) => {
        const title = el.querySelector("h3.card__heading a")?.innerText.trim();
        const source_url = el.querySelector("h3.card__heading a")?.getAttribute("href");
        const author = el.querySelector("p.card__author")?.innerText.trim();
        const priceText = el.querySelector("div.price")?.innerText.trim();
        const price = priceText ? parseFloat(priceText.replace("£", "")) : null;
        const image_url =
          el.querySelector("img")?.getAttribute("src") ||
          el.querySelector("img")?.getAttribute("data-src");

        if (title && source_url) {
          items.push({
            title,
            author,
            price,
            currency: "GBP",
            image_url: image_url
              ? (image_url.startsWith("http")
                  ? image_url
                  : `https://www.worldofbooks.com${image_url}`)
              : null,
            source_url: source_url.startsWith("http")
              ? source_url
              : `https://www.worldofbooks.com${source_url}`,
            source_id: source_url.split("/").pop(),
            last_scraped_at: new Date(),
          });
        }
      });
      return items;
    });

    console.log(`✅ Scraped ${products.length} products from ${finalUrl}`);

    // ✅ Save to DB
    for (const prod of products) {
      await Product.updateOne(
        { source_id: prod.source_id },
        { $set: { ...prod, category_id: catId } },
        { upsert: true }
      );
    }

    return products.slice(0, limit);
  } catch (err) {
    console.error("❌ Scraper error:", err.message);
    return [];
  } finally {
    if (browser) await browser.close();
  }
};
