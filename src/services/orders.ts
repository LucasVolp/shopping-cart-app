import { request } from './api';
import type { Order, OrderDetail, CheckoutPayload } from '@/types';

export const getOrdersByUser = (userId: string) =>
  request<Order[]>(`/orders/user/${userId}`);

export const getOrderById = (id: string) =>
  request<OrderDetail>(`/orders/${id}`);

export const checkout = (userId: string, payload: CheckoutPayload) =>
  request<OrderDetail>(`/orders/checkout/${userId}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
