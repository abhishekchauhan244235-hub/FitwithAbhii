import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { ApiError } from "../utils/ApiResponse.js";

export const getCartOwner = (req, body = {}) => {
  if (req.user?._id) return { userId: req.user._id };
  const guestId = req.get("x-guest-id") || body.guestId;
  if (typeof guestId !== "string" || guestId.length < 8 || guestId.length > 100) {
    throw new ApiError(400, "A valid guest cart ID is required.");
  }
  return { guestId };
};

export const findOrCreateCart = async (owner, session) => {
  let query = Cart.findOne(owner);
  if (session) query = query.session(session);
  let cart = await query;
  if (!cart) {
    try {
      cart = await Cart.create([owner], session ? { session } : undefined);
      cart = cart[0];
    } catch (error) {
      if (error.code !== 11000) throw error;
      cart = await Cart.findOne(owner).session(session || null);
    }
  }
  if (!cart) throw new ApiError(500, "Unable to initialize the cart.");
  return cart;
};

export const recalculateBogoItems = async (cart, session) => {
  const paidItems = cart.items.filter((item) => !item.isFreeBogoItem);
  const productIds = [...new Set(paidItems.map((item) => String(item.productId)))];
  let productQuery = Product.find({ _id: { $in: productIds } }).select("_id isBogo");
  if (session) productQuery = productQuery.session(session);
  const products = await productQuery;
  const bogoIds = new Set(products.filter((product) => product.isBogo).map((product) => String(product._id)));
  const giftsByKey = new Map();
  for (const item of paidItems) {
    if (!bogoIds.has(String(item.productId))) continue;
    const key = `${item.productId}:${item.variantId}`;
    giftsByKey.set(key, (giftsByKey.get(key) || 0) + item.quantity);
  }
  cart.items = paidItems;
  for (const [key, quantity] of giftsByKey) {
    const [productId, variantId] = key.split(":");
    cart.items.push({ productId, variantId, quantity, isFreeBogoItem: true });
  }
  return cart;
};

export const serializeCart = async (cart) => {
  await cart.populate("items.productId");
  const items = cart.items.map((item) => {
    const product = item.productId;
    const variant = product?.variants.id(item.variantId);
    const unitPrice = item.isFreeBogoItem ? 0 : variant?.salePrice || 0;
    return {
      id: item._id,
      productId: product?._id,
      variantId: item.variantId,
      name: product?.name || "Unavailable product",
      brand: product?.brand || "",
      imageUrl: product?.imageUrl || "",
      flavor: variant?.flavor || "",
      size: variant?.size || "",
      sku: variant?.sku || "",
      mrpPrice: variant?.mrpPrice || 0,
      unitPrice,
      quantity: item.quantity,
      stockCount: variant?.stockCount || 0,
      isFreeBogoItem: item.isFreeBogoItem,
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return {
    id: cart._id,
    items,
    couponCode: cart.couponCode || "",
    subtotal,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    freeShippingThreshold: 2500,
  };
};
