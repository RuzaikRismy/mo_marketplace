import { axiosClient } from './axiosClient';
import { Product, CreateProductDto } from '../types';

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    try {
      const response = await axiosClient.get('/products');
      // Ensure we return an array
      if (Array.isArray(response.data)) {
        return response.data;
      }
      // If response is not an array, return empty array
      console.warn('API did not return an array:', response.data);
      return [];
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  getById: async (id: string): Promise<Product> => {
    const response = await axiosClient.get(`/products/${id}`);
    return response.data;
  },

  create: async (data: CreateProductDto): Promise<Product> => {
    const response = await axiosClient.post('/products', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateProductDto>): Promise<Product> => {
    const response = await axiosClient.patch(`/products/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosClient.delete(`/products/${id}`);
  },
};