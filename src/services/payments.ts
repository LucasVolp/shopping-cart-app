import { request } from './api';
import type { Payment } from '@/types';
import { PaymentStatus } from '@/types/enums';

export const getPaymentByOrder = (orderId: string) =>
  request<Payment>(`/payments/order/${orderId}`);

export const updatePaymentStatus = (
  paymentId: string,
  payment_status: PaymentStatus,
) =>
  request<Payment>(`/payments/${paymentId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ payment_status }),
  });
