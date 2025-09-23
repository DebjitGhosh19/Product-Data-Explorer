import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

import { router as scrapeRoutes } from "./routes/scrapeRoutes.js";
import { router as categoryRoutes } from "./routes/categoryRoutes.js";
import { router as productRoutes } from "./routes/productRoutes.js";
import { router as productDetailRoutes } from "./routes/productDetailRoutes.js";

const app = express();

// Test app uses same middleware but no DB listen
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({ windowMs: 60 * 1000, max: 100 });
app.use(limiter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.use('/api', scrapeRoutes);
app.use('/api', categoryRoutes);
app.use('/api', productRoutes);
app.use('/api', productDetailRoutes);

export default app;


