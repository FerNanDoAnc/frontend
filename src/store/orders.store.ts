import { create } from 'zustand';
import { Order } from '@/types';

interface OrdersStore {
  orders: Order[];
  loading: boolean;
  error: string | null;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (id: number, order: Order) => void;
  removeOrder: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useOrdersStore = create<OrdersStore>((set) => ({
  orders: [],
  loading: false,
  error: null,

  setOrders: (orders: Order[]) => set({ orders }),

  addOrder: (order: Order) =>
    set((state) => ({
      orders: [...state.orders, order],
    })),

  updateOrder: (id: number, order: Order) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === id ? order : o)),
    })),

  removeOrder: (id: number) =>
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== id),
    })),

  setLoading: (loading: boolean) => set({ loading }),

  setError: (error: string | null) => set({ error }),

  clearError: () => set({ error: null }),
}));
