import { axiosClient } from './axiosClient';
import type { Variant } from '../types';

export const variantsApi = {
  updateStock: async (variantId: string, quantity: number): Promise<Variant> => {
    const response = await axiosClient.patch('/variants/stock', {
      variantId,
      quantity,
    });
    return response.data;
  },

  checkStock: async (variantId: string, quantity: number): Promise<{ available: boolean; stock: number }> => {
    const response = await axiosClient.get(`/variants/check-stock/${variantId}/${quantity}`);
    return response.data;
  },
};