import puppeteer from "puppeteer";
import { load } from "cheerio";
import Product from "../models/Product.js";
import ProductDetail from "../models/ProductDetail.js";

// Normalize text helper
function cleanText(text) {
  return text ? text.replace(/\s+/g, " ").trim() : undefined;
}

// Extract key-value specs from a details table or list
function extractSpecs($) {
  const specs = {};
  const rows = $("table, .product-specs, .product__info").find("tr, li");
  rows.each((_, el) => {
    const label = cleanText($(el).find("th, .label, strong").first().text()) || cleanText($(el).contents().first().text());
    const value = cleanText($(el).find("td, .value").first().text()) || cleanText($(el).text());
    if (label && value) {
      specs[label.toLowerCase()] = value;
    }
  });
  return specs;
}

export async function scrapeProductDetailByUrl(sourceUrl, productIdString) {
  let browser;
  try {
    if (!sourceUrl) throw new Error("sourceUrl is required");

    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    await page.goto(sourceUrl, { waitUntil: "networkidle2", timeout: 30000 });

    // Wait for any common product detail selector
    await page.waitForSelector(
      "h1, .product-single__title, .product-title, #product_title, .product__title",
      { timeout: 15000 }
    ).catch(() => {});

    const html = await page.content();
    const $ = load(html);

    const title =
      cleanText($("h1, .product-single__title, .product-title, #product_title, .product__title").first().text()) ||
      cleanText($("meta[property='og:title']").attr("content"));

    const priceText =
      cleanText($(".price, .product__price, .product-price, [class*='price']").first().text()) ||
      cleanText($("meta[property='product:price:amount']").attr("content"));
    const price = priceText ? parseFloat(priceText.replace(/[^0-9.]/g, "")) : undefined;

    const description =
      cleanText($(".product-description, #description, .rte, .product__description").first().text()) ||
      cleanText($("meta[name='description']").attr("content"));

    const author = cleanText($(".author, .product-author, [itemprop='author']").first().text());

    const images = [];
    $("img").each((_, img) => {
      const src = $(img).attr("src") || $(img).attr("data-src");
      if (src && /\.(jpg|jpeg|png|webp)/i.test(src)) {
        images.push(src.startsWith("http") ? src : `https://www.worldofbooks.com${src}`);
      }
    });

    const specs = extractSpecs($);
    const publisher = specs["publisher"]; // common label
    const isbn = specs["isbn"] || specs["isbn13"] || specs["isbn-13"] || specs["isbn 13"];
    const publication_date = specs["publication date"] || specs["published"] || specs["publication"];
    const language = specs["language"];
    const pages = specs["pages"] ? parseInt(specs["pages"].replace(/[^0-9]/g, ""), 10) : undefined;
    const dimensions = specs["dimensions"];
    const weight = specs["weight"];
    const format = specs["format"] || undefined;
    const condition = cleanText($(".condition, .product-condition").first().text());
    const rating = $(".rating [aria-label*='out of']").length
      ? parseFloat($(".rating [aria-label*='out of']").attr("aria-label").split(" ")[0])
      : undefined;
    const review_count = $(".review-count, .spr-summary-actions-togglereviews").length
      ? parseInt($(".review-count, .spr-summary-actions-togglereviews").first().text().replace(/[^0-9]/g, ""), 10)
      : undefined;

    const currency = priceText && /£/.test(priceText) ? "GBP" : "GBP";

    // Resolve product id and source id
    const sourceId = sourceUrl.split("/").pop();
    const productRecord = productIdString
      ? await Product.findById(productIdString).lean().catch(() => null)
      : await Product.findOne({ source_id: sourceId }).lean();
    const product_id = productRecord ? String(productRecord._id) : productIdString || sourceId;

    const detailDoc = {
      product_id,
      source_url: sourceUrl,
      title,
      description,
      author,
      publisher,
      isbn,
      publication_date,
      language,
      pages,
      dimensions,
      weight,
      format,
      condition,
      price,
      original_price: undefined,
      currency,
      availability: cleanText($(".availability, .stock-level, .product-inventory").first().text()),
      rating,
      review_count,
      images: Array.from(new Set(images)).slice(0, 8),
      categories: [],
      tags: [],
      last_scraped_at: new Date(),
    };

    // Upsert by product_id
    await ProductDetail.updateOne(
      { product_id },
      { $set: detailDoc },
      { upsert: true }
    );

    return detailDoc;
  } catch (err) {
    console.error("❌ Product detail scrape failed:", err.message);
    throw err;
  } finally {
    if (browser) await browser.close();
  }
}

export async function scrapeProductDetailByProductId(productId) {
  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");
  if (!product.source_url) throw new Error("Product source_url missing");
  return scrapeProductDetailByUrl(product.source_url, String(product._id));
}

export async function scrapeBatchProductDetails({ productIds, limit = 10 } = {}) {
  let targets = [];
  if (Array.isArray(productIds) && productIds.length > 0) {
    targets = await Product.find({ _id: { $in: productIds } }).limit(limit);
  } else {
    // Find products without details yet
    const products = await Product.find().limit(limit * 2);
    const existing = await ProductDetail.find({ product_id: { $in: products.map(p => String(p._id)) } }).select("product_id");
    const existingSet = new Set(existing.map(d => d.product_id));
    targets = products.filter(p => !existingSet.has(String(p._id))).slice(0, limit);
  }

  const results = [];
  for (const p of targets) {
    try {
      const res = await scrapeProductDetailByUrl(p.source_url, String(p._id));
      results.push({ productId: String(p._id), success: true, detail: res });
    } catch (e) {
      results.push({ productId: String(p._id), success: false, error: e.message });
    }
  }
  return results;
}

export default {
  scrapeProductDetailByUrl,
  scrapeProductDetailByProductId,
  scrapeBatchProductDetails,
};