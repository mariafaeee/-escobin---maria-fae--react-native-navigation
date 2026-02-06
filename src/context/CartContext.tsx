import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PRODUCTS, type Product } from "../data/products";

export type CartItem = {
  product: Product;
  quantity: number;
  size?: string;
};

type CartContextValue = {
  items: CartItem[];
  selectedKeys: string[];
  toggleSelected: (productId: string, size?: string | null) => void;
  clearSelected: () => void;
  selectedItems: CartItem[];
  addToCart: (product: Product, size?: string | null) => void;
  increment: (productId: string, size?: string | null) => void;
  decrement: (productId: string, size?: string | null) => void;
  removeSelected: () => void;
  clearCart: () => void;
  totalPrice: number;
  selectedTotalPrice: number;
  totalItems: number;
  selectedTotalItems: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_KEY = "@iconic_you_cart_v1";
const SELECTED_KEY = "@iconic_you_cart_selected_v1";

const makeKey = (productId: string, size?: string | null) =>
  `${productId}::${size ?? "default"}`;

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(CART_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Array<{
            productId: string;
            quantity: number;
            size?: string;
          }>;
          const rebuilt: CartItem[] = parsed
            .map((i) => {
              const product = PRODUCTS.find((p) => p.id === i.productId);
              if (!product) return null;
              return { product, quantity: i.quantity, size: i.size };
            })
            .filter((i): i is CartItem => Boolean(i));
          setItems(rebuilt);
        }
      } catch {
        // ignore storage failures
      }

      try {
        const rawSelected = await AsyncStorage.getItem(SELECTED_KEY);
        if (rawSelected) {
          const parsed = JSON.parse(rawSelected) as string[];
          if (Array.isArray(parsed)) setSelectedKeys(parsed);
        }
      } catch {
        // ignore storage failures
      }
    };
    load();
  }, []);

  useEffect(() => {
    const save = async () => {
      try {
        const compact = items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          size: i.size,
        }));
        await AsyncStorage.setItem(CART_KEY, JSON.stringify(compact));
      } catch {
        // ignore storage failures
      }
    };
    save();
  }, [items]);

  useEffect(() => {
    const saveSelected = async () => {
      try {
        await AsyncStorage.setItem(SELECTED_KEY, JSON.stringify(selectedKeys));
      } catch {
        // ignore storage failures
      }
    };
    saveSelected();
  }, [selectedKeys]);

  useEffect(() => {
    const existingKeys = new Set(items.map((i) => makeKey(i.product.id, i.size)));
    setSelectedKeys((prev) => prev.filter((k) => existingKeys.has(k)));
  }, [items]);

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

  const toggleSelected = (productId: string, size?: string | null) => {
    const key = makeKey(productId, size);
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const clearSelected = () => setSelectedKeys([]);

  const selectedItems = useMemo(
    () => items.filter((i) => selectedKeys.includes(makeKey(i.product.id, i.size))),
    [items, selectedKeys]
  );

  const removeSelected = () => {
    setItems((prev) =>
      prev.filter((i) => !selectedKeys.includes(makeKey(i.product.id, i.size)))
    );
    setSelectedKeys([]);
  };

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  const selectedTotalPrice = useMemo(
    () => selectedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [selectedItems]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const selectedTotalItems = useMemo(
    () => selectedItems.reduce((sum, i) => sum + i.quantity, 0),
    [selectedItems]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      selectedKeys,
      toggleSelected,
      clearSelected,
      selectedItems,
      addToCart,
      increment,
      decrement,
      removeSelected,
      clearCart,
      totalPrice,
      selectedTotalPrice,
      totalItems,
      selectedTotalItems,
    }),
    [
      items,
      selectedKeys,
      selectedItems,
      totalPrice,
      selectedTotalPrice,
      totalItems,
      selectedTotalItems,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
