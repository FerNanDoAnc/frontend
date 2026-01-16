// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiresIn: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

// Order Types
export interface Order {
  id: number;
  numeroPedido: string;
  cliente: string;
  fecha: string;
  total: number;
  estado: string;
}

export interface CreateOrderRequest {
  numeroPedido: string;
  cliente: string;
  fecha: string;
  total: number;
  estado: string;
}

export interface UpdateOrderRequest {
  numeroPedido: string;
  cliente: string;
  fecha: string;
  total: number;
  estado: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
