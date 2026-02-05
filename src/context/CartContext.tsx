import React, { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "../data/products";

export type CartItem = {
  product: Product;
  quantity: number;
  size?: string;
};

type CartContextValue = {
  items: CartItem[];
  addToCart: (product: Product, size?: string | null) => void;
  increment: (productId: string, size?: string | null) => void;
  decrement: (productId: string, size?: string | null) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product, size?: string | null) => {
    setItems((prev) => {
      const found = prev.find(
        (i) => i.product.id === product.id && (i.size ?? null) === (size ?? null)
      );
      if (found) {
        return prev.map((i) =>
          i.product.id === product.id && (i.size ?? null) === (size ?? null)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1, size: size ?? undefined }];
    });
  };

  const increment = (productId: string, size?: string | null) => {
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && (i.size ?? null) === (size ?? null)
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  const decrement = (productId: string, size?: string | null) => {
    setItems((prev) => {
      const current = prev.find(
        (i) => i.product.id === productId && (i.size ?? null) === (size ?? null)
      );
      if (!current) return prev;

      if (current.quantity <= 1) {
        return prev.filter(
          (i) => !(i.product.id === productId && (i.size ?? null) === (size ?? null))
        );
      }

      return prev.map((i) =>
        i.product.id === productId && (i.size ?? null) === (size ?? null)
          ? { ...i, quantity: i.quantity - 1 }
          : i
      );
    });
  };

  const clearCart = () => setItems([]);

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({ items, addToCart, increment, decrement, clearCart, totalPrice, totalItems }),
    [items, totalPrice, totalItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
