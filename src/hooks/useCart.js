import { useState, useEffect } from "react";

export default function useCart() {
  const user = localStorage.getItem("currentUser");
  const key = user ? `cart_${user}` : "cart_guest";

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(cart));
  }, [cart, key]);

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      } else {
        return [...prev, { ...product, qty }];
      }
    });
  }

  function removeFromCart(productId, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (!existing) return prev;
      if (existing.qty <= qty) {
        return prev.filter((item) => item.id !== productId);
      }

      return prev.map((item) =>
        item.id === productId ? { ...item, qty: item.qty - qty } : item
      );
    });
  }

  function getQty(productId) {
    const item = cart.find((p) => p.id === productId);
    return item ? item.qty : 0;
  }

  function clearCart() {
    setCart([]);
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return {
    cart,
    addToCart,
    removeFromCart,
    getQty,
    clearCart,
    totalItems,
    totalAmount,
  };
}
