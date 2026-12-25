import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import { ApiError } from "../utils/ApiResponse.js";
import { findOrCreateCart, getCartOwner, recalculateBogoItems, serializeCart } from "../services/cartService.js";

const getSubtotal = async (cart, session) => {
  const productIds = [...new Set(cart.items.filter((item) => !item.isFreeBogoItem).map((item) => String(item.productId)))];
  let productQuery = Product.find({ _id: { $in: productIds } }).select("variants");
  if (session) productQuery = productQuery.session(session);
  const products = await productQuery;
  const prices = new Map();
  for (const product of products) {
    for (const variant of product.variants) prices.set(`${product._id}:${variant._id}`, variant.salePrice);
  }
  return cart.items.reduce((sum, item) => {
    if (item.isFreeBogoItem) return sum;
    return sum + (prices.get(`${item.productId}:${item.variantId}`) || 0) * item.quantity;
  }, 0);
};

const validateCoupon = async (couponCode, cart, session) => {
  const code = String(couponCode || "").trim().toUpperCase();
  const subtotal = await getSubtotal(cart, session);
  if (code === "ABHI20") {
    if (subtotal < 1500) throw new ApiError(400, "ABHI20 applies to carts of ₹1,500 or more.");
    return { code, discount: Math.round(subtotal * 0.2) };
  }
  if (code === "CREATINE15") {
    if (subtotal < 800) throw new ApiError(400, "CREATINE15 applies to carts of ₹800 or more.");
    let creatineQuery = Product.exists({
      _id: { $in: cart.items.filter((item) => !item.isFreeBogoItem).map((item) => item.productId) },
      category: "CREATINE",
    });
    if (session) creatineQuery = creatineQuery.session(session);
    const hasCreatine = await creatineQuery;
    if (!hasCreatine) throw new ApiError(400, "Add a creatine product to use CREATINE15.");
    return { code, discount: Math.round(subtotal * 0.15) };
  }
  throw new ApiError(400, "That promo code is not valid.");
};

export const getCart = async (req, res, next) => {
  try {
    const owner = getCartOwner(req);
    const cart = await Cart.findOne(owner);
    if (!cart) {
      return res.json({
        success: true,
        cart: { id: null, items: [], couponCode: "", subtotal: 0, itemCount: 0, freeShippingThreshold: 2500 },
      });
    }
    await recalculateBogoItems(cart);
    await cart.save();
    return res.json({ success: true, cart: await serializeCart(cart) });
  } catch (error) {
    return next(error);
  }
};

export const addCartItem = async (req, res, next) => {
  try {
    const owner = getCartOwner(req, req.body);
    const { productId, variantId, quantity = 1 } = req.body;
    if (!productId || !variantId || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      throw new ApiError(400, "Choose a product variant and a quantity from 1 to 20.");
    }
    const product = await Product.findById(productId).select("variants isBogo");
    const variant = product?.variants.id(variantId);
    if (!variant) throw new ApiError(404, "That product option is no longer available.");
    if (variant.stockCount < quantity * (product.isBogo ? 2 : 1)) {
      throw new ApiError(409, "There is not enough stock for that quantity and its BOGO gift.");
    }

    const cart = await findOrCreateCart(owner);
    const existing = cart.items.find(
      (item) => !item.isFreeBogoItem && String(item.productId) === String(productId) && String(item.variantId) === String(variantId)
    );
    if (existing) {
      if (existing.quantity + quantity > 20) throw new ApiError(400, "A maximum of 20 units can be added.");
      if (variant.stockCount < (existing.quantity + quantity) * (product.isBogo ? 2 : 1)) {
        throw new ApiError(409, "There is not enough stock for that quantity and its BOGO gift.");
      }
      existing.quantity += quantity;
    } else {
      cart.items.push({ productId, variantId, quantity, isFreeBogoItem: false });
    }
    await recalculateBogoItems(cart);
    await cart.save();
    return res.status(201).json({ success: true, cart: await serializeCart(cart) });
  } catch (error) {
    return next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const cart = await findOrCreateCart(getCartOwner(req, req.body));
    const item = cart.items.id(req.params.itemId);
    if (!item || item.isFreeBogoItem) throw new ApiError(404, "Cart item not found.");
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      throw new ApiError(400, "Quantity must be between 1 and 20.");
    }
    const product = await Product.findById(item.productId).select("variants isBogo");
    const variant = product?.variants.id(item.variantId);
    if (!variant || variant.stockCount < quantity * (product.isBogo ? 2 : 1)) {
      throw new ApiError(409, "There is not enough stock for that quantity and its BOGO gift.");
    }
    item.quantity = quantity;
    await recalculateBogoItems(cart);
    await cart.save();
    return res.json({ success: true, cart: await serializeCart(cart) });
  } catch (error) {
    return next(error);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const cart = await findOrCreateCart(getCartOwner(req, req.body));
    const item = cart.items.id(req.params.itemId);
    if (!item || item.isFreeBogoItem) throw new ApiError(404, "Cart item not found.");
    item.deleteOne();
    await recalculateBogoItems(cart);
    await cart.save();
    return res.json({ success: true, cart: await serializeCart(cart) });
  } catch (error) {
    return next(error);
  }
};

export const applyCoupon = async (req, res, next) => {
  try {
    const cart = await findOrCreateCart(getCartOwner(req, req.body));
    const { code, discount } = await validateCoupon(req.body.code, cart);
    cart.couponCode = code;
    await cart.save();
    return res.json({
      success: true,
      coupon: { code, discount },
      cart: await serializeCart(cart),
      message: `${code} applied — you saved ₹${discount}.`,
    });
  } catch (error) {
    return next(error);
  }
};

export { getSubtotal, validateCoupon };
