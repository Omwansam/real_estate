import { create } from "zustand";
import { Property, properties as initialProperties } from "../data/properties";
import { propertiesService } from "@/services/propertiesService";
import { authService } from "@/services/authService";

interface AppState {
  properties: Property[];
  favorites: string[];
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  currentUser: any | null;
  isLoading: boolean;
  loadProperties: () => Promise<void>;
  loadFavorites: (userId: string) => Promise<void>;
  setCurrentUser: (user: any) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  getFilteredProperties: () => Property[];
  getFavoriteProperties: () => Property[];
}
 
export const useAppStore = create<AppState>((set, get) => ({
  properties: initialProperties,
  favorites: ["p2", "p4"],
  searchQuery: "",
  selectedCategory: "all",
  priceRange: [0, 50000000],
  currentUser: null,
  isLoading: false,

  setCurrentUser: (user) => set({ currentUser: user }),

  loadProperties: async () => {
    set({ isLoading: true });
    try {
      const result = await propertiesService.getProperties({}, 100);
      if (result.success && result.data) {
        set({ properties: result.data as any });
      }
    } catch (error) {
      console.error("Error loading properties:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  loadFavorites: async (userId: string) => {
    try {
      const result = await propertiesService.getUserFavorites(userId);
      if (result.success && result.data) {
        const favoriteIds = result.data
          .map((fav: any) => fav.properties?.id)
          .filter(Boolean);
        set({ favorites: favoriteIds });
      }
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  },

  toggleFavorite: (id: string) => {
    const { currentUser } = get();
    const isFav = get().favorites.includes(id);

    // Update local state
    set((state) => ({
      favorites: isFav
        ? state.favorites.filter((f) => f !== id)
        : [...state.favorites, id],
    }));

    // Update in Supabase if user is logged in
    if (currentUser) {
      if (isFav) {
        propertiesService.removeFromFavorites(currentUser.id, id);
      } else {
        propertiesService.addToFavorites(currentUser.id, id);
      }
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
    const { currentUser } = get();
    if (currentUser && query.length > 0) {
      propertiesService.saveSearchHistory(currentUser.id, query);
    }
  },

  setSelectedCategory: (category: string) =>
    set({ selectedCategory: category }),
  setPriceRange: (range: [number, number]) => set({ priceRange: range }),

  getFilteredProperties: () => {
    const { properties, searchQuery, selectedCategory, priceRange } = get();
    return properties.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || p.type === selectedCategory;

      const matchesPrice =
        p.price >= priceRange[0] && p.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesPrice;
    });
  },

  getFavoriteProperties: () => {
    const { properties, favorites } = get();
    return properties.filter((p) => favorites.includes(p.id));
  },
}));

