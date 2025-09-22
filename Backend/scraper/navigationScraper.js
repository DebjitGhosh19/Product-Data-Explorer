import puppeteer from "puppeteer";
import { load } from "cheerio";
import Navigation from "../models/Navigation.js";

async function scrapeNavigation() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://www.worldofbooks.com/", {
    waitUntil: "networkidle2",
  });

  const content = await page.content();
  const $ = load(content); // ✅ use load instead of cheerio.load

  const navigations = [];

  $("nav ul li a").each((i, el) => {
    const title = $(el).text().trim();
    const slug = $(el).attr("href");

    if (title && slug) {
      navigations.push({
        title,
        slug,
        last_scraped_at: new Date(),
      });
    }
  });

  await browser.close();

  for (const nav of navigations) {
    await Navigation.updateOne(
      { slug: nav.slug },
      { $set: nav },
      { upsert: true }
    );
  }

  console.log("✅ Navigation headings scraped & saved!");
  return navigations;
}

export { scrapeNavigation }; // ✅ ESM export
