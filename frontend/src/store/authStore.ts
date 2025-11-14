import {create} from 'zustand';

interface AuthState {
  token: string | null;
  setToken: (token: string) => void;
  logout: () => void;
}

// Auth store using Zustand
export const useAuthStore = create<AuthState>((set : any) => ({
  token: localStorage.getItem('token'),
  setToken: (token : any) => {
    localStorage.setItem('token', token);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null });
  },
}));