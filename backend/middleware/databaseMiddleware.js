import mongoose from "mongoose";

export const requireDatabase = (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "MongoDB is unavailable. Check MONGODB_URI and database network connectivity.",
    });
  }
  return next();
};
