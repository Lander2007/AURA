"use client";
import { create } from "zustand";
import { type ProductCategory } from "@/data/products";

interface FilterStore {
  activeCategory: ProductCategory | "All";
  setActiveCategory: (cat: ProductCategory | "All") => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  activeCategory: "All",
  setActiveCategory: (cat) => set({ activeCategory: cat }),
}));
