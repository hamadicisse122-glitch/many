import { useState, useCallback } from "react";
import { CartItem, MenuItem, Accompaniment } from "@/types/menu";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback(
    (menuItem: MenuItem, quantity: number, accompaniments: Accompaniment[]) => {
      const cartItemId = `${menuItem.id}-${Date.now()}`;
      const newItem: CartItem = {
        id: cartItemId,
        menuItem,
        quantity,
        accompaniments,
      };
      setItems((prev) => [...prev, newItem]);
    },
    []
  );

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce((sum, item) => {
    const itemTotal = item.menuItem.price * item.quantity;
    const accompTotal = item.accompaniments.reduce(
      (acc, a) => acc + a.price * item.quantity,
      0
    );
    return sum + itemTotal + accompTotal;
  }, 0);

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };
}
