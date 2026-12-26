import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import mongoose from "mongoose";
import { fileURLToPath } from "node:url";
import connectDB, { getDatabaseStatus } from "./config/db.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { requireDatabase } from "./middleware/databaseMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import ordersRoutes from "./routes/ordersRoutes.js";
import workoutsRoutes from "./routes/workoutsRoutes.js";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Security headers & CORS
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://fitwithabhii.onrender.com",
  "https://fitwithabhii-git-main-abhishek-3820.vercel.app",
  "https://fitwithabhii-90zcog70z-abhishek-3820.vercel.app",
  "https://fitwithabhii.vercel.app",
  ...(process.env.CORS_ORIGIN || "").split(","),
].map((origin) => origin.trim()).filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
  })
);

// Rate limiting for API endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please try again later." },
});

app.use("/api", apiLimiter);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/api/health", (_req, res) => {
  const dbStatus = getDatabaseStatus();
  res.status(200).json({
    success: true,
    service: "FitWithAbhi API",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    database: dbStatus,
  });
});

app.use("/api/v1", requireDatabase);
app.use("/api", requireDatabase);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/shop", shopRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/orders", ordersRoutes);
app.use("/api/v1/workouts", workoutsRoutes);

// Keep the original fitness app's authentication client compatible during migration.
app.use("/api/auth", authRoutes);
app.use("/api/shop", shopRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/workouts", workoutsRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`[API] FitWithAbhi server running on http://localhost:${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`[API] Received ${signal}. Closing server...`);
    server.close(async () => {
      if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
      }
      process.exit(0);
    });
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
};

startServer();
