import { Router } from "express";
import { getRecommendations, listWorkouts, saveWorkout } from "../controllers/workoutsController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.get("/recommendations", getRecommendations);
router.get("/", requireAuth, listWorkouts);
router.post("/", requireAuth, saveWorkout);

export default router;
