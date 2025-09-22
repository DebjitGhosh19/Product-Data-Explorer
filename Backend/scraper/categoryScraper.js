// import puppeteer from "puppeteer";
// import * as cheerio from "cheerio";
// import Category from "../models/Category.js";

// export const scrapeCategories = async (navId, navUrl) => {
//   const browser = await puppeteer.launch({ headless: true });
//   const page = await browser.newPage();

//   await page.goto(navUrl, { waitUntil: "networkidle2" });

//   // Wait for menu items (your HTML shows classes like onstate-mega-menu and list-menu)
//   await page.waitForSelector(".onstate-mega-menu a", { timeout: 15000 });

//   const content = await page.content();
//   const $ = cheerio.load(content);

//   const categories = [];

//   // Target anchor tags inside the mega-menu
//   $(".onstate-mega-menu a").each((i, el) => {
//     const title = $(el).text().trim();
//     const slug = $(el).attr("href");

//     // Filter only real category links
//     if (title && slug && slug.startsWith("/en-gb/")) {
//       categories.push({
//         navigation_id: navId,
//         title,
//         slug,
//         parent_id: null,
//         last_scraped_at: new Date(),
//       });
//     }
//   });

//   console.log("✅ Scraped categories:", categories);

//   await browser.close();

//   // Upsert into DB
//   for (const cat of categories) {
//     await Category.updateOne(
//       { slug: cat.slug },
//       { $set: cat },
//       { upsert: true }
//     );
//   }

//   return categories;
// };
import puppeteer from "puppeteer";
import * as cheerio from "cheerio";
import Category from "../models/Category.js";

export const scrapeCategories = async (navId, navUrl) => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(navUrl, { waitUntil: "networkidle2" });

  // Wait for mega menu links
  await page.waitForSelector(".onstate-mega-menu a", { timeout: 15000 });

  const content = await page.content();
  const $ = cheerio.load(content);

  const categories = [];

  // Scrape category links
  $(".onstate-mega-menu a").each((i, el) => {
    const title = $(el).text().trim();
    const slug = $(el).attr("href");

    if (title && slug && slug.startsWith("/en-gb/")) {
      categories.push({
        navigation_id: navId,
        title,
     slug: `https://www.worldofbooks.com${slug}`,
        parent_id: null,
        last_scraped_at: new Date(),
      });
    }
  });

  console.log("✅ Scraped categories:", categories);

  await browser.close();

  // Save to DB (upsert)
  for (const cat of categories) {
    await Category.updateOne(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true }
    );
  }

  return categories;
};
