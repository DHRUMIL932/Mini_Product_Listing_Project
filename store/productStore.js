import { create } from "zustand";

const useProductStore = create((set) => ({
  searchText: "",
  selectedCategory: "",
  sortOrder: "default",
  setSearchText: (searchText) => set({ searchText }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
}));

export default useProductStore;