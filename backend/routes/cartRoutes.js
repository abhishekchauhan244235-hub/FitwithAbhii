import { Router } from "express";
import { addCartItem, applyCoupon, getCart, removeCartItem, updateCartItem } from "../controllers/cartController.js";
import { optionalAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.use(optionalAuth);

router.get("/", getCart);
router.post("/items", addCartItem);
router.patch("/items/:itemId", updateCartItem);
router.delete("/items/:itemId", removeCartItem);
router.post("/apply-coupon", applyCoupon);

export default router;
