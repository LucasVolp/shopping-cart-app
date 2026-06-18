import { CartStatus, OrderStatus, PaymentMethod, PaymentStatus } from './enums';

export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity_available: number;
  image_url?: string | null;
  category: Pick<Category, 'id' | 'name'>;
  created_at: string;
  updated_at: string;
}

export interface CartItemProduct {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  product: CartItemProduct;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface Cart {
  id: string;
  user_id: string;
  status: CartStatus;
  items: CartItem[];
  created_at: string;
  updated_at: string;
}

export interface PaymentSummary {
  id: string;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  total_amount: number;
}

export interface Payment {
  id: string;
  order_id: string;
  total_amount: number;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: OrderStatus;
  total_amount: number;
  created_at: string;
  updated_at: string;
}

export interface OrderDetail extends Order {
  items: OrderItem[];
  payment: PaymentSummary | null;
}

export interface OrderSummary {
  id: string;
  status: OrderStatus;
  total_amount: number;
  created_at: string;
}

export interface UserDetail extends User {
  orders: OrderSummary[];
}

// Request payloads
export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
}

export interface AddCartItemPayload {
  product_id: string;
  quantity: number;
}

export interface UpdateCartItemPayload {
  quantity: number;
}

export interface CheckoutPayload {
  payment_method: PaymentMethod;
}

export interface CreateCategoryPayload {
  name: string;
}

export interface CreateProductPayload {
  category_id: string;
  name: string;
  description: string;
  price: number;
  quantity_available: number;
}

export interface UpdateProductPayload {
  category_id?: string;
  name?: string;
  description?: string;
  price?: number;
  quantity_available?: number;
}
