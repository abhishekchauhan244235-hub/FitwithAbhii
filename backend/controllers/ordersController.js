import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { ApiError } from "../utils/ApiResponse.js";
import { findOrCreateCart, getCartOwner, recalculateBogoItems } from "../services/cartService.js";
import { getSubtotal, validateCoupon } from "./cartController.js";

const requiredAddressFields = ["name", "phone", "line1", "city", "state", "postalCode"];

export const checkout = async (req, res, next) => {
  const session = await mongoose.startSession();
  try {
    const owner = getCartOwner(req, req.body);
    const { shippingAddress, paymentMethod } = req.body;
    if (!shippingAddress || requiredAddressFields.some((field) => !String(shippingAddress[field] || "").trim())) {
      throw new ApiError(400, "Complete all required shipping address fields.");
    }
    if (!/^[6-9]\d{9}$/.test(String(shippingAddress.phone).replace(/\D/g, ""))) {
      throw new ApiError(400, "Enter a valid 10-digit Indian mobile number.");
    }
    if (!/^\d{6}$/.test(String(shippingAddress.postalCode))) {
      throw new ApiError(400, "Enter a valid 6-digit postal code.");
    }
    if (!["UPI", "CARD", "COD"].includes(paymentMethod)) {
      throw new ApiError(400, "Choose UPI, Card, or Cash on Delivery.");
    }

    let receipt;
    await session.withTransaction(async () => {
      const cart = await findOrCreateCart(owner, session);
      await recalculateBogoItems(cart, session);
      if (!cart.items.length) throw new ApiError(400, "Your cart is empty.");

      const subtotal = await getSubtotal(cart, session);
      let discountApplied = 0;
      if (cart.couponCode) {
        const coupon = await validateCoupon(cart.couponCode, cart, session);
        discountApplied = coupon.discount;
      }
      const shippingFee = subtotal - discountApplied >= 2500 ? 0 : 99;
      const totalPaid = Math.max(0, subtotal - discountApplied) + shippingFee;
      const orderItems = [];

      for (const item of cart.items) {
        const product = await Product.findById(item.productId).session(session);
        const variant = product?.variants.id(item.variantId);
        if (!product || !variant) throw new ApiError(409, "A cart product is no longer available.");
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: item.productId,
            variants: { $elemMatch: { _id: item.variantId, stockCount: { $gte: item.quantity } } },
          },
          { $inc: { "variants.$.stockCount": -item.quantity } },
          { new: true, session }
        );
        if (!updatedProduct) throw new ApiError(409, `${product.name} is out of stock in the selected option.`);
        orderItems.push({
          productId: product._id,
          variantId: variant._id,
          name: product.name,
          sku: variant.sku,
          flavor: variant.flavor,
          size: variant.size,
          quantity: item.quantity,
          unitPrice: item.isFreeBogoItem ? 0 : variant.salePrice,
          isFreeBogoItem: item.isFreeBogoItem,
        });
      }

      const [order] = await Order.create(
        [
          {
            userId: req.user?._id || null,
            guestId: owner.guestId || null,
            items: orderItems,
            shippingAddress: { ...shippingAddress, country: "India" },
            paymentMethod,
            discountApplied,
            couponCode: cart.couponCode,
            subtotal,
            shippingFee,
            totalPaid,
            status: "CONFIRMED",
          },
        ],
        { session }
      );
      cart.items = [];
      cart.couponCode = "";
      await cart.save({ session });
      receipt = order;
    });
    return res.status(201).json({ success: true, order: receipt });
  } catch (error) {
    return next(error);
  } finally {
    await session.endSession();
  }
};

export const listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();
    return res.json({ success: true, orders });
  } catch (error) {
    return next(error);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(404, "Order not found.");
    const order = await Order.findOne({ _id: req.params.id, userId: req.user._id }).lean();
    if (!order) throw new ApiError(404, "Order not found.");
    return res.json({ success: true, order });
  } catch (error) {
    return next(error);
  }
};
