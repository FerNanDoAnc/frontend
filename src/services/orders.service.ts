import apiClient from '@/lib/api-client';
import { API_ENDPOINTS } from '@/lib/constants';
import { Order, CreateOrderRequest, UpdateOrderRequest } from '@/types';

export const ordersService = {
  getAll: async (): Promise<Order[]> => {
    const response = await apiClient.get<Order[]>(API_ENDPOINTS.ORDERS.GET_ALL);
    return response.data;
  },

  getById: async (id: number): Promise<Order> => {
    const response = await apiClient.get<Order>(
      API_ENDPOINTS.ORDERS.GET_ONE(id)
    );
    return response.data;
  },

  create: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await apiClient.post<Order>(
      API_ENDPOINTS.ORDERS.CREATE,
      data
    );
    return response.data;
  },

  update: async (id: number, data: UpdateOrderRequest): Promise<Order> => {
    const response = await apiClient.put<Order>(
      API_ENDPOINTS.ORDERS.UPDATE(id),
      data
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.ORDERS.DELETE(id));
  },
};

export default ordersService;
