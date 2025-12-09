import { API_CONFIG } from '@/constants/api';
import { Product } from '@/types';
import { apiClient } from './api';

export const productsService = {
  /**
   * Fetch all products from FakeStore API
   */
  async fetchProducts(): Promise<Product[]> {
    const response = await apiClient.get<Product[]>(API_CONFIG.ENDPOINTS.PRODUCTS);
    return response.data;
  },

  /**
   * Fetch a single product by ID
   */
  async fetchProductById(id: number): Promise<Product> {
    const response = await apiClient.get<Product>(API_CONFIG.ENDPOINTS.PRODUCT(id));
    return response.data;
  },
};
