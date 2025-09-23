# API Documentation

Base path: `/api`

## Health
- GET `/api/health`
  - 200 { status: "OK", message?: string }

## Navigation
- GET `/api/scrape-navigation`
  - 200 JSON navigation data scraped

## Categories
- GET `/api/scrape-categories?navId=NAV001&url=https://...`
  - 400 when `navId` or `url` missing
  - 200 { success, count, categories[] }
- GET `/api/simple-categories?navId=...`
  - 200 { success, count, categories[] } (static)
- GET `/api/test-categories`
  - 200 { success, count, categories[] } (static)

## Products
- GET `/api/products/:catId?page=1&limit=20&force=false`
  - 404 when category not found
  - 200 { success, source: "cache"|"scraped", page, limit, products[] }

## Product Detail
- GET `/api/product/:id`
  - 404 when product not found
  - 200 { success, productDetail, reviews[], hasFullDetails }
- POST `/api/scrape/product/:id`
  - Body: `{ "productUrl"?: string }`
  - 400 when URL absent and not found in DB
  - 200 { success, message, productDetail, reviews, scrapedAt }
- GET `/api/product/:id/reviews?page=1&limit=10`
  - 200 { success, reviews[], pagination }
- GET `/api/product/:id/rating`
  - 200 { success, rating: { average, total, distribution } }

## Security
- Helmet security headers enabled
- Rate limiting enabled (HTTP 429 on abuse)

## Notes
- JSON only. All times ISO-8601.
- Errors: `{ success:false, error: string }`.
