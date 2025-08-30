import { create } from 'zustand';
import { products as initialProducts } from '@/lib/mock-data';
import type { Product } from '@/lib/types';

interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  getProductById: (id: string) => Product | undefined;
}

const generateSalesData = (baseSales: number, baseStock: number) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    return months.map(month => ({
        month,
        sales: Math.floor(baseSales + (Math.random() - 0.5) * baseSales * 0.5),
        stock: Math.floor(baseStock + (Math.random() - 0.5) * baseStock * 0.3)
    }));
};

export const useProductStore = create<ProductState>((set, get) => ({
  products: initialProducts,
  addProduct: (product) => {
    const newProduct = {
      ...product,
      salesData: generateSalesData(50, product.stock),
    }
    set((state) => ({ products: [newProduct, ...state.products] }))
  },
  updateProduct: (product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === product.id ? product : p)),
    })),
  getProductById: (id) => get().products.find((p) => p.id === id),
}));
