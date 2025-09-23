import puppeteer from "puppeteer";
import { load } from "cheerio";
import Product from "../models/Product.js";

export const scrapeProducts = async (catId, categoryUrl, pageNo = 1, limit = 20) => {
  let browser;
  try {
    console.log("🚀 Starting product scrape...");
    console.log("👉 Category URL:", categoryUrl, " Page:", pageNo);

    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // ✅ Ensure URL has proper format
    let finalUrl;
    if (categoryUrl.includes('?')) {
      finalUrl = `${categoryUrl}&page=${pageNo}`;
    } else {
      finalUrl = `${categoryUrl}?page=${pageNo}`;
    }
    
    console.log("🌍 Navigating to:", finalUrl);

    await page.goto(finalUrl, { waitUntil: "networkidle2" });

    // ✅ Wait for product content to load (similar to category scraper approach)
    await page.waitForSelector("div.card, .product-item, .grid_item, article", { timeout: 15000 });

    const content = await page.content();
    const $ = load(content); // ✅ Use cheerio like the working category scraper

    const products = [];

    // ✅ Try multiple selectors that might work for products
    const productSelectors = [
      "div.card.card--standard",
      "div.main-product-card", 
      ".grid_item",
      ".product-item",
      "article",
      ".card"
    ];

    let foundProducts = false;
    
    for (const selector of productSelectors) {
      console.log(`🔍 Trying selector: ${selector}`);
      const elements = $(selector);
      
      if (elements.length > 0) {
        console.log(`✅ Found ${elements.length} elements with selector: ${selector}`);
        foundProducts = true;
        
        elements.each((i, el) => {
          // Extract product data using cheerio (same approach as category scraper)
          const title = $(el).find("h3 a, .title a, a[href*='/products/']").first().text().trim() ||
                       $(el).find("h3, .title").first().text().trim();
          
          const source_url = $(el).find("h3 a, .title a, a[href*='/products/']").first().attr("href");
          
          const author = $(el).find("p.author, .author, p").first().text().trim();
          
          const priceText = $(el).find(".price, [class*='price']").first().text().trim();
          const price = priceText ? parseFloat(priceText.replace(/[£$€]/g, "")) : null;
          
          const image_url = $(el).find("img").first().attr("src") || 
                           $(el).find("img").first().attr("data-src");

          console.log(`Product ${i + 1}:`, { 
            title: title?.substring(0, 50), 
            source_url, 
            author, 
            price: priceText 
          });

          if (title && source_url) {
            products.push({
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
        
        if (products.length > 0) break; // Stop if we found products with this selector
      }
    }

    // ✅ Fallback: Look for any links that might be products (similar to category scraper fallback)
    if (!foundProducts || products.length === 0) {
      console.log("⚠️ No products found with standard selectors, trying fallback...");
      
      $("a[href*='/products/'], a[href*='/books/']").each((i, el) => {
        const title = $(el).text().trim();
        const source_url = $(el).attr("href");
        const parent = $(el).closest("div, li, article");
        
        if (title && source_url && title.length > 5) {
          const author = parent.find("p, .author").first().text().trim();
          const priceText = parent.find(".price, [class*='price']").first().text().trim();
          const price = priceText ? parseFloat(priceText.replace(/[£$€]/g, "")) : null;
          const image_url = parent.find("img").first().attr("src");
          
          products.push({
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
    }

    await browser.close();

    console.log(`✅ Scraped ${products.length} products from ${finalUrl}`);

    // ✅ Save to DB (same pattern as category scraper)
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
