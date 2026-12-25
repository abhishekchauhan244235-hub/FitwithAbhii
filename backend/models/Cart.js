import mongoose from "mongoose";
import { cartItemSchema } from "./CartItem.js";

const cartSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, sparse: true },
    guestId: { type: String, unique: true, sparse: true, trim: true },
    items: { type: [cartItemSchema], default: [] },
    couponCode: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
