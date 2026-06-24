import { request } from './api';
import type { Product, CreateProductPayload, UpdateProductPayload } from '@/types';

export interface ProductFilterParams {
  sort_by?: 'name' | 'price';
  order?: 'asc' | 'desc';
  search?: string;
}

export const getProducts = (params?: ProductFilterParams) => {
  const query = new URLSearchParams();
  if (params?.sort_by) query.set('sort_by', params.sort_by);
  if (params?.order) query.set('order', params.order);
  if (params?.search) query.set('search', params.search);
  const qs = query.toString();
  return request<Product[]>(qs ? `/products/?${qs}` : '/products/');
};

export const getProductById = (id: string) =>
  request<Product>(`/products/${id}`);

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
