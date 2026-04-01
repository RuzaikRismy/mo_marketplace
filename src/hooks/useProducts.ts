import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../api/productsApi';
import { CreateProductDto } from '../types';
import toast from 'react-hot-toast';

export const useProducts = () => {
  const queryClient = useQueryClient();

  const getAllProducts = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        const data = await productsApi.getAll();
        return Array.isArray(data) ? data : [];
      } catch (error: any) {
        console.error('API Error:', error);
        return [];
      }
    },
    retry: 1,
    staleTime: 30000,
  });

  const getProductById = (id: string) =>
    useQuery({
      queryKey: ['products', id],
      queryFn: () => productsApi.getById(id),
      enabled: !!id,
    });

  const createProduct = useMutation({
    mutationFn: async (data: CreateProductDto) => {
      console.log('Mutation - Sending data:', data);
      try {
        const response = await productsApi.create(data);
        console.log('Mutation - Response:', response);
        return response;
      } catch (error: any) {
        console.error('Mutation - Error:', error);
        console.error('Mutation - Error response:', error.response?.data);
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log('Mutation success:', data);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      // Don't show toast here - let the component handle it
    },
    onError: (error: any) => {
      console.error('Mutation error:', error);
      // Don't show toast here - let the component handle it
      // This prevents duplicate toasts
    },
  });

  const updateProduct = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateProductDto> }) =>
      productsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update product');
    },
  });

  const deleteProduct = useMutation({
    mutationFn: productsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product deleted successfully!');
    },
    onError: () => {
      toast.error('Failed to delete product');
    },
  });

  return {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
  };
};