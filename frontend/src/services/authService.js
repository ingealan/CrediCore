import api from './api';
export const login = (data) => api.post('/auth/login', data);
export const me = () => api.get('/auth/me');
export const logout = () => api.post('/auth/logout');
