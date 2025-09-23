import puppeteer from "puppeteer";
import { load } from "cheerio";
import Product from "../models/Product.js";
import Review from "../models/Review.js";

function clean(text) {
  return text ? text.replace(/\s+/g, " ").trim() : undefined;
}

function parseRatingFromEl($el) {
  // Try common patterns: aria-label like "4.5 out of 5", data-rating, text content with stars
  const aria = $el.attr("aria-label") || $el.find("[aria-label]").attr("aria-label");
  if (aria && /out of/i.test(aria)) {
    const n = parseFloat(aria);
    if (!Number.isNaN(n)) return n;
  }
  const data = $el.attr("data-rating") || $el.data("rating");
  if (data) {
    const n = parseFloat(String(data));
    if (!Number.isNaN(n)) return n;
  }
  const txt = clean($el.text());
  if (txt) {
    const m = txt.match(/([0-9]+(?:\.[0-9]+)?)\s*\/\s*5/);
    if (m) return parseFloat(m[1]);
  }
  return undefined;
}

export async function scrapeReviewsByUrl(sourceUrl, productIdString) {
  let browser;
  try {
    if (!sourceUrl) throw new Error("sourceUrl is required");
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    await page.goto(sourceUrl, { waitUntil: "networkidle2", timeout: 30000 });

    // Try to reveal reviews if there is a button
    try {
      const moreBtn = await page.$("button[aria-controls*='reviews'], .reviews-toggle, .spr-summary-actions-togglereviews");
      if (moreBtn) await moreBtn.click();
      await page.waitForTimeout(500);
    } catch {}

    const html = await page.content();
    const $ = load(html);

    const reviews = [];
    const containers = [
      ".review, .spr-review", // Shopify style
      ".product-review, .review-item",
      "[itemprop='review']",
      "li[data-review-id]",
    ];

    let found = false;
    for (const sel of containers) {
      const nodes = $(sel);
      if (nodes.length === 0) continue;
      found = true;
      nodes.each((_, el) => {
        const $el = $(el);
        const author = clean($el.find(".author, .review-author, [itemprop='author'], .spr-review-header-byline strong").first().text())
          || clean($el.find(".spr-review-header-byline").text()?.replace(/^by\s+/i, ""));
        const title = clean($el.find(".title, .review-title, [itemprop='name']").first().text());
        const content = clean($el.find(".content, .review-content, [itemprop='reviewBody'], .spr-review-content").first().text())
          || clean($el.text());
        const date = clean($el.find("time, .date, .review-date, [itemprop='datePublished']").first().text())
          || $el.find("time").attr("datetime");
        const rating = parseRatingFromEl($el.find(".rating, .spr-starrating, [itemprop='reviewRating'], [aria-label*='out of']").first());
        const verified = /verified/i.test($el.text());

        if (content) {
          reviews.push({ author, rating, title, content, date, verified });
        }
      });
      if (reviews.length > 0) break;
    }

    // Resolve product id
    const sourceId = sourceUrl.split("/").pop();
    const productRecord = productIdString
      ? await Product.findById(productIdString).lean().catch(() => null)
      : await Product.findOne({ source_id: sourceId }).lean();
    const product_id = productRecord ? String(productRecord._id) : productIdString || sourceId;

    // Upsert deduped reviews
    let saved = 0;
    for (const r of reviews) {
      const filter = {
        product_id,
        author: r.author || "anonymous",
        title: r.title || r.content?.slice(0, 80) || "",
        date: r.date || "",
      };
      const doc = {
        ...filter,
        rating: r.rating || 0,
        content: r.content || "",
        verified: !!r.verified,
        source: "worldofbooks.com",
      };
      await Review.updateOne(filter, { $set: doc }, { upsert: true });
      saved += 1;
    }

    return { product_id, count: reviews.length, saved };
  } catch (err) {
    console.error("❌ Review scrape failed:", err.message);
    throw err;
  } finally {
    if (browser) await browser.close();
  }
}

export async function scrapeReviewsByProductId(productId) {
  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");
  if (!product.source_url) throw new Error("Product source_url missing");
  return scrapeReviewsByUrl(product.source_url, String(product._id));
}

export async function scrapeBatchReviews({ productIds, limit = 10 } = {}) {
  let targets = [];
  if (Array.isArray(productIds) && productIds.length > 0) {
    targets = await Product.find({ _id: { $in: productIds } }).limit(limit);
  } else {
    targets = await Product.find().limit(limit);
  }

  const results = [];
  for (const p of targets) {
    try {
      const res = await scrapeReviewsByUrl(p.source_url, String(p._id));
      results.push({ productId: String(p._id), success: true, ...res });
    } catch (e) {
      results.push({ productId: String(p._id), success: false, error: e.message });
    }
  }
  return results;
}

export default {
  scrapeReviewsByUrl,
  scrapeReviewsByProductId,
  scrapeBatchReviews,
};