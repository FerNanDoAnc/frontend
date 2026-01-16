import { create } from 'zustand';
import Cookies from 'js-cookie';
import { AuthState } from '@/types';

interface AuthStore extends AuthState {
  setToken: (token: string) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  setToken: (token: string) => {
    Cookies.set('auth_token', token, { expires: 1 });
    set({
      token,
      isAuthenticated: true,
      error: null,
    });
  },

  clearAuth: () => {
    Cookies.remove('auth_token');
    set({
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  setLoading: (loading: boolean) => set({ loading }),

  setError: (error: string | null) => set({ error }),

  initialize: () => {
    const token = Cookies.get('auth_token');
    if (token) {
      set({
        token,
        isAuthenticated: true,
      });
    }
  },
}));
