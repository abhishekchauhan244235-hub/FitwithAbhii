import { Router } from "express";
import { currentUser, login, signup } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/register", signup);
router.post("/login", login);
router.get("/me", requireAuth, currentUser);

export default router;
