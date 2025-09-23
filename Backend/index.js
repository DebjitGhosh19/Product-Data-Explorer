// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import connectDB from './config/db.js';
// // const scrapeRoutes = require("./routes/scrapeRoutes");
// // import scrapeRoutes from './routes/scrapeRoutes.js';
// import { router as scrapeRoutes } from "./routes/scrapeRoutes.js";
// import { router as categoryRoutes } from "./routes/categoryRoutes.js";
// import { router as productRoutes } from "./routes/productRoutes.js";
// dotenv.config();

// const app = express();
// connectDB();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get('/', (req, res) => {
//   res.send("API is running..");
// });
// app.use("/api", scrapeRoutes);
// app.use("/api", categoryRoutes);
// app.use("/api", productRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server is running at http://localhost:${PORT}`);
// });
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";

import { router as scrapeRoutes } from "./routes/scrapeRoutes.js";
import { router as categoryRoutes } from "./routes/categoryRoutes.js";
import { router as productRoutes } from "./routes/productRoutes.js";
import { router as productDetailRoutes } from "./routes/productDetailRoutes.js";
import { router as reviewRoutes } from "./routes/reviewRoutes.js";

dotenv.config();

const app = express();

// DB Connection
connectDB();

// Middleware
const corsWhitelist = (process.env.CORS_ORIGINS || "http://localhost:5173,http://localhost:3000").split(",");
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (corsWhitelist.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));
app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Root API
app.get("/", (req, res) => {
  res.send("API is running..");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    message: "Backend is running", 
    timestamp: new Date().toISOString() 
  });
});

// Routes
app.use("/api", scrapeRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);
app.use("/api", productDetailRoutes);
app.use("/api", reviewRoutes);

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("❌ Error handler:", err.message);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message
  });
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});