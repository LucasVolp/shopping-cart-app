import { request } from './api';
import type {
  Cart,
  CartItem,
  AddCartItemPayload,
  UpdateCartItemPayload,
} from '@/types';

export const getCart = (userId: string) =>
  request<Cart>(`/cart/${userId}`);

export const addCartItem = (userId: string, payload: AddCartItemPayload) =>
  request<CartItem>(`/cart/${userId}/items`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateCartItem = (
  userId: string,
  itemId: string,
  payload: UpdateCartItemPayload,
) =>
  request<CartItem>(`/cart/${userId}/items/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

export const removeCartItem = (userId: string, itemId: string) =>
  request<Cart>(`/cart/${userId}/items/${itemId}`, { method: 'DELETE' });

export const clearCart = (userId: string) =>
  request<Cart>(`/cart/${userId}/items`, { method: 'DELETE' });

export const undoCartAction = (userId: string) =>
  request<Cart>(`/cart/${userId}/undo`, { method: 'POST' });
