import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import api from "../services/api";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    try {
      const { data } = await api.get("/v1/cart");
      setCart(data.cart);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCart().catch(() => setCart(null));
  }, [refreshCart, user?.id]);

  const addItem = useCallback(async (productId, variantId, quantity = 1) => {
    const { data } = await api.post("/v1/cart/items", { productId, variantId, quantity });
    setCart(data.cart);
    return data.cart;
  }, []);

  const updateItem = useCallback(async (itemId, quantity) => {
    const { data } = await api.patch(`/v1/cart/items/${itemId}`, { quantity });
    setCart(data.cart);
    return data.cart;
  }, []);

  const removeItem = useCallback(async (itemId) => {
    const { data } = await api.delete(`/v1/cart/items/${itemId}`);
    setCart(data.cart);
    return data.cart;
  }, []);

  const applyCoupon = useCallback(async (code) => {
    const { data } = await api.post("/v1/cart/apply-coupon", { code });
    setCart(data.cart);
    return data;
  }, []);

  const checkout = useCallback(async (payload) => {
    const { data } = await api.post("/v1/orders/checkout", payload);
    setCart((current) => ({ ...current, items: [], subtotal: 0, itemCount: 0, couponCode: "" }));
    return data.order;
  }, []);

  const itemCount = cart?.items?.reduce((count, item) => count + item.quantity, 0) || 0;
  const value = useMemo(
    () => ({ cart, itemCount, loading, refreshCart, addItem, updateItem, removeItem, applyCoupon, checkout }),
    [cart, itemCount, loading, refreshCart, addItem, updateItem, removeItem, applyCoupon, checkout]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
};
