import mongoose from "mongoose";

export const cartItemSchema = new mongoose.Schema(
  {
    variantId: { type: mongoose.Schema.Types.ObjectId, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Product" },
    quantity: { type: Number, required: true, min: 1, max: 20 },
    isFreeBogoItem: { type: Boolean, default: false },
  },
  { timestamps: false }
);

const CartItem = mongoose.model("CartItem", cartItemSchema);
export default CartItem;
