import { request } from './api';
import type { Category, CreateCategoryPayload } from '@/types';

export const getCategories = () =>
  request<Category[]>('/categories/', { next: { revalidate: 60 } });

export const getCategoryById = (id: string) =>
  request<Category>(`/categories/${id}`);

export const createCategory = (payload: CreateCategoryPayload) =>
  request<Category>('/categories/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateCategory = (id: string, payload: CreateCategoryPayload) =>
  request<Category>(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteCategory = (id: string) =>
  request<void>(`/categories/${id}`, { method: 'DELETE' });
