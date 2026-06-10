'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Cart } from '@/types';
import { useAuth } from './AuthContext';
import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart as clearCartApi,
} from '@/services/cart';

interface CartContextValue {
  cart: Cart | null;
  isLoading: boolean;
  addItem: (productId: string, quantity: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { userId } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const data = await getCart(userId);
      setCart(data);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      refreshCart();
    } else {
      setCart(null);
    }
  }, [userId, refreshCart]);

  const addItem = useCallback(
    async (productId: string, quantity: number) => {
      if (!userId) return;
      await addCartItem(userId, { product_id: productId, quantity });
      await refreshCart();
    },
    [userId, refreshCart],
  );

  const updateItem = useCallback(
    async (itemId: string, quantity: number) => {
      if (!userId) return;
      await updateCartItem(userId, itemId, { quantity });
      await refreshCart();
    },
    [userId, refreshCart],
  );

  const removeItem = useCallback(
    async (itemId: string) => {
      if (!userId) return;
      await removeCartItem(userId, itemId);
      await refreshCart();
    },
    [userId, refreshCart],
  );

  const clearCart = useCallback(async () => {
    if (!userId) return;
    await clearCartApi(userId);
    await refreshCart();
  }, [userId, refreshCart]);

  const totalItems =
    cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  const totalPrice =
    cart?.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ) ?? 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        addItem,
        updateItem,
        removeItem,
        clearCart,
        refreshCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
