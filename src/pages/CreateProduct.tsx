import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  IconButton,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { Add, Delete, Save } from '@mui/icons-material';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProducts } from '../hooks/useProducts';
import toast from 'react-hot-toast';

const variantSchema = z.object({
  color: z.string().min(1, 'Color is required'),
  size: z.string().min(1, 'Size is required'),
  material: z.string().min(1, 'Material is required'),
  stock: z.number().min(0, 'Stock must be 0 or greater'),
});

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  imageUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  variants: z.array(variantSchema).min(1, 'At least one variant is required'),
});

type ProductFormData = z.infer<typeof productSchema>;

export const CreateProduct: React.FC = () => {
  const navigate = useNavigate();
  const { createProduct } = useProducts();
  
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      variants: [{ color: '', size: '', material: '', stock: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variants',
  });

  const onSubmit = async (data: ProductFormData) => {
    console.log('Form data before submission:', data);
    
    // Format the data to ensure proper types
    const formattedData = {
      ...data,
      price: Number(data.price),
      variants: data.variants.map(variant => ({
        ...variant,
        stock: Number(variant.stock),
        color: variant.color.trim(),
        size: variant.size.trim(),
        material: variant.material.trim(),
      }))
    };
    
    console.log('Formatted data for API:', formattedData);
    
    // Check if token exists
    const token = localStorage.getItem('access_token');
    console.log('Token exists:', !!token);
    if (!token) {
      console.error('No token found! User might not be logged in.');
      return;
    }
    
    createProduct.mutate(formattedData, {
      onSuccess: (response) => {
        console.log('Product created successfully:', response);
        toast.success('Product created successfully!');
        navigate('/products');
      },
      onError: (error: any) => {
        console.error('Product creation failed:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        
        // Show specific error message
        const errorMessage = error.response?.data?.message || 'Failed to create product';
        
        if (Array.isArray(errorMessage)) {
          errorMessage.forEach(msg => toast.error(msg));
        } else {
          toast.error(errorMessage);
        }
        
        // If it's a duplicate variant error, show it clearly
        if (error.response?.status === 409) {
          setError('root', { 
            message: 'Duplicate variant combination. Please use unique color/size/material combinations.' 
          });
        }
      },
    });
  };

  return (
    <Container maxWidth="lg">
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Create New Product
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Fill in the details to add a new product to your marketplace
        </Typography>

        {/* Display root errors */}
        {errors.root && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errors.root.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Product Details Section */}
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 3,
            mb: 4
          }}>
            <Box sx={{ flex: '1 1 calc(50% - 12px)', minWidth: '250px' }}>
              <TextField
                fullWidth
                label="Product Name"
                {...register('name')}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            </Box>
            <Box sx={{ flex: '1 1 calc(50% - 12px)', minWidth: '250px' }}>
              <TextField
                fullWidth
                label="Price"
                type="number"
                {...register('price', { valueAsNumber: true })}
                error={!!errors.price}
                helperText={errors.price?.message}
                InputProps={{ startAdornment: '$' }}
                inputProps={{ step: "0.01", min: "0.01" }}
              />
            </Box>
            <Box sx={{ flex: '1 1 100%' }}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={4}
                {...register('description')}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </Box>
            <Box sx={{ flex: '1 1 100%' }}>
              <TextField
                fullWidth
                label="Image URL"
                {...register('imageUrl')}
                error={!!errors.imageUrl}
                helperText={errors.imageUrl?.message || 'Enter a valid image URL (optional)'}
              />
            </Box>
          </Box>

          {/* Variants Section Header */}
          <Box sx={{ mt: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Product Variants
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add at least one variant with color, size, material, and stock
            </Typography>
            {errors.variants?.message && (
              <Typography color="error" variant="caption" sx={{ display: 'block', mt: 1 }}>
                {errors.variants.message}
              </Typography>
            )}
          </Box>

          {/* Variants List */}
          {fields.map((field, index) => (
            <Card 
              key={field.id} 
              sx={{ 
                mb: 2,
                border: '1px solid',
                borderColor: 'divider',
                position: 'relative'
              }}
            >
              <CardContent>
                {/* Remove Button */}
                {fields.length > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                    <IconButton 
                      color="error" 
                      onClick={() => remove(index)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                )}
                
                {/* Variant Fields */}
                <Box sx={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: 2,
                }}>
                  <Box sx={{ flex: '1 1 calc(25% - 12px)', minWidth: '200px' }}>
                    <Controller
                      name={`variants.${index}.color`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Color"
                          placeholder="e.g., Red, Blue, Black"
                          error={!!errors.variants?.[index]?.color}
                          helperText={errors.variants?.[index]?.color?.message}
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ flex: '1 1 calc(25% - 12px)', minWidth: '200px' }}>
                    <Controller
                      name={`variants.${index}.size`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Size"
                          placeholder="e.g., S, M, L, XL"
                          error={!!errors.variants?.[index]?.size}
                          helperText={errors.variants?.[index]?.size?.message}
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ flex: '1 1 calc(25% - 12px)', minWidth: '200px' }}>
                    <Controller
                      name={`variants.${index}.material`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Material"
                          placeholder="e.g., Cotton, Polyester, Denim"
                          error={!!errors.variants?.[index]?.material}
                          helperText={errors.variants?.[index]?.material?.message}
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ flex: '1 1 calc(25% - 12px)', minWidth: '200px' }}>
                    <Controller
                      name={`variants.${index}.stock`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Stock"
                          type="number"
                          placeholder="Quantity available"
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            field.onChange(isNaN(value) ? 0 : value);
                          }}
                          value={field.value}
                          error={!!errors.variants?.[index]?.stock}
                          helperText={errors.variants?.[index]?.stock?.message}
                          InputProps={{ inputProps: { min: 0 } }}
                        />
                      )}
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}

          {/* Add Variant Button */}
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => append({ color: '', size: '', material: '', stock: 0 })}
            sx={{ mb: 4, mt: 1 }}
          >
            Add Another Variant
          </Button>

          {/* Form Actions */}
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            justifyContent: 'flex-end',
            borderTop: 1,
            borderColor: 'divider',
            pt: 3
          }}>
            <Button 
              variant="outlined" 
              onClick={() => navigate('/products')}
              size="large"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={<Save />}
              disabled={isSubmitting}
              size="large"
            >
              {isSubmitting ? 'Creating...' : 'Create Product'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};