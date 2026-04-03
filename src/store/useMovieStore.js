import { create } from "zustand";

export const useMovieStore = create((set, get) => ({
  movies: [],
  favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
  isLoading: false,

  setMovies: (movies) => set({ movies }),
  setLoading: (loading) => set({ isLoading: loading }),

  addFavorite: (movie) => {
    const exists = get().favorites.find((m) => m.id === movie.id);
    if (exists) return;

    const updated = [...get().favorites, movie];
    localStorage.setItem("favorites", JSON.stringify(updated));
    set({ favorites: updated });
  },

  removeFavorite: (id) => {
    const updated = get().favorites.filter((m) => m.id !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
    set({ favorites: updated });
  },

  isFavorite: (id) => {
    return get().favorites.some((m) => m.id === id);
  },
}));