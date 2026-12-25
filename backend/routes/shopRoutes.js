import { Router } from "express";
import { getProduct, listProducts } from "../controllers/shopController.js";

const router = Router();

router.get("/products", listProducts);
router.get("/products/:slug", getProduct);

export default router;
