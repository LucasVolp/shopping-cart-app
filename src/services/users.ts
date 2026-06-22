import { request } from './api';
import type {
  User,
  UserDetail,
  CreateUserPayload,
  UpdateUserPayload,
} from '@/types';

export const getUsers = () => request<User[]>('/users/');

export const getUserById = (id: string) => request<User>(`/users/${id}`);

export const getUserDetails = (id: string) =>
  request<UserDetail>(`/users/${id}/details`);

export const createUser = (payload: CreateUserPayload) =>
  request<User>('/users/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateUser = (id: string, payload: UpdateUserPayload) =>
  request<User>(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteUser = (id: string) =>
  request<void>(`/users/${id}`, { method: 'DELETE' });
