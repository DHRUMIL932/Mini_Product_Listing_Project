import { create } from "zustand";

const useProductStore = create((set) => ({
  searchText: "",
  selectedCategory: "",
  setSearchText: (searchText) => set({ searchText }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
}));

export default useProductStore;