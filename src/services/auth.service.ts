import apiClient from '@/lib/api-client';
import { API_ENDPOINTS } from '@/lib/constants';
import { LoginRequest, AuthResponse } from '@/types';

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    return response.data;
  },

  logout: () => {
    // Clear token from storage
    localStorage.removeItem('auth_token');
  },
};

export default authService;
