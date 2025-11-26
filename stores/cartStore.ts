import { ProductModel } from "@/types/product";
import { create } from "zustand";

interface ICartStore {
  cart: ProductModel[];
  addToCart: (product: ProductModel) => void;
  removeFromCart: (id: number) => void;
}

export const useCartStore = create<ICartStore>((set) => ({
  cart: [],
  addToCart: (product) => set((state) => ({ cart: [...state.cart, product] })),
  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((p) => p.id !== id) })),
}));
