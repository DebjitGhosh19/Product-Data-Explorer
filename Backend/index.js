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
import connectDB from "./config/db.js";

import { router as scrapeRoutes } from "./routes/scrapeRoutes.js";
import { router as categoryRoutes } from "./routes/categoryRoutes.js";
import { router as productRoutes } from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// DB Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root API
app.get("/", (req, res) => {
  res.send("API is running..");
});

// Routes
app.use("/api", scrapeRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
