import { request } from './api';
import type { Product, CreateProductPayload, UpdateProductPayload } from '@/types';

export const getProducts = () =>
  request<Product[]>('/products/', { next: { revalidate: 60 } });

export const getProductById = (id: string) =>
  request<Product>(`/products/${id}`, { next: { revalidate: 60 } });

export const createProduct = (payload: CreateProductPayload) =>
  request<Product>('/products/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateProduct = (id: string, payload: UpdateProductPayload) =>
  request<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteProduct = (id: string) =>
  request<void>(`/products/${id}`, { method: 'DELETE' });
