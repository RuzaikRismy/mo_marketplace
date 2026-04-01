import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
} from '@mui/material';
import { Add, Delete, Save, Warning } from '@mui/icons-material';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProducts } from '../hooks/useProducts';
import { LoadingSpinner } from '../components/Common/LoadingSpinner';

const variantSchema = z.object({
  color: z.string().min(1, 'Color is required').max(50, 'Color name too long'),
  size: z.string().min(1, 'Size is required').max(20, 'Size too long'),
  material: z.string().min(1, 'Material is required').max(100, 'Material name too long'),
  stock: z.number().min(0, 'Stock must be 0 or greater'),
});

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(100, 'Product name too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description too long'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  imageUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  variants: z.array(variantSchema).min(1, 'At least one variant is required'),
});

type ProductFormData = z.infer<typeof productSchema>;

// Memoized Variant Card Component with delete confirmation
const VariantCard = React.memo(({ 
  field, 
  index, 
  onDelete, 
  fieldsLength, 
  control, 
  errors 
}: { 
  field: any;
  index: number;
  onDelete: (index: number) => void;
  fieldsLength: number;
  control: any;
  errors: any;
}) => {
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const variantColor = control._formValues?.variants?.[index]?.color || 'this variant';

  const handleDeleteClick = () => {
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = () => {
    onDelete(index);
    setOpenDeleteDialog(false);
  };

  const handleCancelDelete = () => {
    setOpenDeleteDialog(false);
  };

  return (
    <>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            {fieldsLength > 1 && (
              <IconButton color="error" onClick={handleDeleteClick}>
                <Delete />
              </IconButton>
            )}
          </Box>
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
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(value === '' ? 0 : parseInt(value, 10));
                    }}
                    value={field.value || 0}
                    error={!!errors.variants?.[index]?.stock}
                    helperText={errors.variants?.[index]?.stock?.message}
                  />
                )}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={handleCancelDelete}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Warning color="warning" />
          Delete Variant
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete {variantColor} variant?
          </Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
});

VariantCard.displayName = 'VariantCard';

export const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, updateProduct } = useProducts();
  const { data: product, isLoading } = getProductById(id!);
  
  // State for dialogs and notifications
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      variants: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variants',
  });

  // Reset form when product data loads
  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl || '',
        variants: product.variants?.map(v => ({
          color: v.color,
          size: v.size,
          material: v.material,
          stock: v.stock,
        })) || [],
      });
    }
  }, [product, reset]);

  // Keyboard shortcut for save (Ctrl+S / Cmd+S)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (isDirty && !isSubmitting) {
          handleSubmit(onSubmit)();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSubmit, isDirty, isSubmitting]);

  const onSubmit = async (data: ProductFormData) => {
    try {
      await updateProduct.mutateAsync({ id: id!, data });
      setSnackbar({
        open: true,
        message: 'Product updated successfully!',
        severity: 'success'
      });
      // Navigate after a short delay to show success message
      setTimeout(() => {
        navigate(`/products/${id}`);
      }, 1500);
    } catch (error) {
      console.error('Failed to update product:', error);
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'Failed to update product',
        severity: 'error'
      });
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      setOpenCancelDialog(true);
    } else {
      navigate(`/products/${id}`);
    }
  };

  const handleConfirmCancel = () => {
    setOpenCancelDialog(false);
    navigate(`/products/${id}`);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleDeleteVariant = (index: number) => {
    remove(index);
    setSnackbar({
      open: true,
      message: 'Variant deleted successfully',
      severity: 'success'
    });
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <>
      <Container maxWidth="lg">
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Edit Product
          </Typography>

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
                  {...register('price', { 
                    valueAsNumber: true,
                    setValueAs: (v) => v === '' ? 0 : parseFloat(v)
                  })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                  InputProps={{ startAdornment: '$' }}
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
                  helperText={errors.imageUrl?.message}
                />
              </Box>
            </Box>

            {/* Variants Section Header */}
            <Box sx={{ mt: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Product Variants
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {fields.length} variant{fields.length !== 1 ? 's' : ''} configured
              </Typography>
              {errors.variants?.message && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  {errors.variants.message}
                </Alert>
              )}
            </Box>

            {/* Variants List */}
            {fields.map((field, index) => (
              <VariantCard
                key={field.id}
                field={field}
                index={index}
                onDelete={handleDeleteVariant}
                fieldsLength={fields.length}
                control={control}
                errors={errors}
              />
            ))}

            {/* Add Variant Button */}
            <Button
              variant="outlined"
              startIcon={<Add />}
              onClick={() => append({ color: '', size: '', material: '', stock: 0 })}
              sx={{ mb: 4 }}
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
              <Button variant="outlined" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<Save />}
                disabled={isSubmitting || !isDirty}
              >
                {isSubmitting ? 'Updating...' : 'Update Product'}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>

      {/* Cancel Confirmation Dialog */}
      <Dialog open={openCancelDialog} onClose={() => setOpenCancelDialog(false)}>
        <DialogTitle>Discard Changes?</DialogTitle>
        <DialogContent>
          <Typography>
            You have unsaved changes. Are you sure you want to leave?
          </Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            Any unsaved changes will be lost.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCancelDialog(false)}>Stay</Button>
          <Button onClick={handleConfirmCancel} color="error">
            Leave
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};