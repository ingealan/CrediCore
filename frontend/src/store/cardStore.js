import { create } from 'zustand';

export const useCardStore = create((set) => ({
  cards: [],
  total: 0,
  page: 1,
  limit: 10,
  search: '',
  setCards: (cards, total) => set({ cards, total }),
  setPage: (page) => set({ page }),
  setLimit: (limit) => set({ limit }),
  setSearch: (search) => set({ search, page: 1 })
}));
