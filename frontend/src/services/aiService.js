import api from './api';

export const chat = (message, history = []) =>
    api.post('/ai/chat', { message, history });