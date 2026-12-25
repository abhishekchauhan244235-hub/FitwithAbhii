import Product from "../models/Product.js";
import WorkoutPlan from "../models/WorkoutPlan.js";
import { ApiError } from "../utils/ApiResponse.js";

const categoriesByGoal = {
  BULKING: ["CREATINE", "WHEY_PROTEIN"],
  STRENGTH: ["CREATINE", "PRE_WORKOUT"],
  CUTTING: ["PLANT_PROTEIN", "CREATINE"],
  MAINTAINING: ["WHEY_PROTEIN", "ACCESSORIES"],
};

export const getRecommendations = async (req, res, next) => {
  try {
    const goal = String(req.query.goal || "MAINTAINING").toUpperCase();
    const categories = categoriesByGoal[goal];
    if (!categories) throw new ApiError(400, "Choose bulking, strength, cutting, or maintaining.");
    const products = await Product.find({ category: { $in: categories } })
      .sort({ rating: -1 })
      .limit(4)
      .select("slug name category rating saleTag imageUrl variants")
      .lean();
    return res.json({ success: true, goal, products });
  } catch (error) {
    return next(error);
  }
};

export const saveWorkout = async (req, res, next) => {
  try {
    const { name, goal, days = [] } = req.body;
    if (!name?.trim() || !categoriesByGoal[goal] || !Array.isArray(days)) {
      throw new ApiError(400, "Provide a plan name, supported goal, and workout days.");
    }
    const plan = await WorkoutPlan.create({ userId: req.user._id, name: name.trim(), goal, days });
    return res.status(201).json({ success: true, plan });
  } catch (error) {
    return next(error);
  }
};

export const listWorkouts = async (req, res, next) => {
  try {
    const plans = await WorkoutPlan.find({ userId: req.user._id }).sort({ updatedAt: -1 }).lean();
    return res.json({ success: true, plans });
  } catch (error) {
    return next(error);
  }
};
