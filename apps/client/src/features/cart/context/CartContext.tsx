import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ICartItem, IProduct } from "@dentalbro/shared";

interface CartProduct extends ICartItem {
  name: string;
  price: number;
  imageUrl: string;
  category: IProduct["category"];
}

interface CartContextValue {
  items: CartProduct[];
  count: number;
  totalAmount: number;
  addToCart: (product: IProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "dentalbro-cart";

function readCart(): CartProduct[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored as CartProduct[] : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartProduct[]>(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((total, item) => total + item.quantity, 0),
    totalAmount: items.reduce((total, item) => total + item.price * item.quantity, 0),
    addToCart: (product, quantity = 1) => setItems((current) => {
      const id = product._id;
      if (!id || quantity < 1) return current;
      const exists = current.find((item) => item.product === id);
      if (exists) return current.map((item) => item.product === id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, {
        product: id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        category: product.category,
        quantity
      }];
    }),
    removeFromCart: (productId) => setItems((current) => current.filter((item) => item.product !== productId)),
    updateQuantity: (productId, quantity) => setItems((current) => quantity < 1
      ? current.filter((item) => item.product !== productId)
      : current.map((item) => item.product === productId ? { ...item, quantity } : item)),
    clearCart: () => setItems([])
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
