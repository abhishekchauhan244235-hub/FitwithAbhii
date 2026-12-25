import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const optionalAuth = async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next();
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select("_id name email role fitnessGoal");
  } catch {
    req.user = null;
  }
  return next();
};

export const requireAuth = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Sign in to continue." });
  }
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select("_id name email role fitnessGoal");
    if (!req.user) return res.status(401).json({ success: false, message: "Account not found." });
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.name === "TokenExpiredError" ? "Session expired. Please sign in again." : "Invalid authentication token.",
    });
  }
};
