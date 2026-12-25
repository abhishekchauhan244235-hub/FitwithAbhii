import { Router } from "express";
import { checkout, getOrder, listOrders } from "../controllers/ordersController.js";
import { optionalAuth, requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/checkout", optionalAuth, checkout);
router.get("/", requireAuth, listOrders);
router.get("/:id", requireAuth, getOrder);

export default router;
