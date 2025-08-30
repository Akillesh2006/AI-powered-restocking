import { create } from 'zustand';
import { products as initialProducts } from '@/lib/mock-data';
import type { Product } from '@/lib/types';

interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: initialProducts,
  addProduct: (product) => {
    set((state) => ({ products: [product, ...state.products] }))
  },
  updateProduct: (product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === product.id ? product : p)),
    })),
  getProductById: (id) => get().products.find((p) => p.id === id),
}));
