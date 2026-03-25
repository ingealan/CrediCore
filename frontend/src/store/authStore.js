import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('credicore_token') || null,
  user: JSON.parse(localStorage.getItem('credicore_user') || 'null'),
  isAuthenticated: !!localStorage.getItem('credicore_token'),
  login: (token, user) => {
    localStorage.setItem('credicore_token', token);
    localStorage.setItem('credicore_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('credicore_token');
    localStorage.removeItem('credicore_user');
    set({ token: null, user: null, isAuthenticated: false });
  }
}));
