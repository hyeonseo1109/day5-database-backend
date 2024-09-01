import { create } from "zustand";
import api from "./api";

export const useFilmStore = create((set) => ({
  films: [],
  getFilms: async (limit, page) => {
    try {
      const res = await api.get(`/film?limlt=${limit}&page=${page}`);
      set({ films: res.data.data });
    } catch (e) {
      console.error(e.stack);
    }
  },
}));

export const usePostStore = create((set) => ({
  posts: [],
  // null or object
  currentPost: null,
  getOnePost: async (id) => {
    try {
      const res = await api.get(`/film/post/${id}`);
      set({ currentPost: res.data.data });
    } catch (e) {
      console.error(e.stack);
    }
  },
  getPosts: async (limit, page) => {
    try {
      const res = await api.get(`/film/post?limlt=${limit}&page=${page}`);
      set({ posts: res.data.data });
    } catch (e) {
      console.error(e.stack);
    }
  },
  // TODO: Like 상태 
  empty: async () => set({ currentPost: null })
}));

export const useModalStore = create((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
}));
