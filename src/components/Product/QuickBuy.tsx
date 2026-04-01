import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { Variant } from '../../types';
import { variantsApi } from '../../api/variantsApi';
import toast from 'react-hot-toast';

interface QuickBuyProps {
  variant: Variant | null;
  productName: string;
  productPrice?: number;
}

export const QuickBuy: React.FC<QuickBuyProps> = ({ 
  variant, 
  productName, 
  productPrice = 0 
}) => {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleBuy = async (event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    if (!variant) {
      toast.error('Please select a variant first');
      return;
    }
    
    if (quantity > variant.stock) {
      toast.error(`Only ${variant.stock} units available`);
      return;
    }

    setLoading(true);
    try {
      await variantsApi.updateStock(variant.id, quantity);
      toast.success(`Successfully purchased ${quantity} x ${productName}!`);
      setOpen(false);
      setQuantity(1);
    } catch (error: any) {
      console.error('Purchase failed:', error);
      const errorMessage = error.response?.data?.message || 'Purchase failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!variant || variant.stock === 0) {
    return null;
  }

  const totalPrice = productPrice * quantity;

  return (
    <>
      <Button
        variant="contained"
        size="large"
        startIcon={<ShoppingCart />}
        onClick={() => setOpen(true)}
        disabled={!variant || variant.stock === 0}
        fullWidth
        type="button"
        sx={{
          py: 1.5,
          fontSize: '1rem',
          fontWeight: 600,
        }}
      >
        Buy Now - ${productPrice.toFixed(2)}
      </Button>

      <Dialog 
        open={open} 
        onClose={() => !loading && setOpen(false)} 
        maxWidth="sm" 
        fullWidth
        disableEnforceFocus 
      >
        <DialogTitle>
          Complete Your Purchase
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={(e) => e.preventDefault()} sx={{ mt: 2 }}>
            <Typography variant="body1" gutterBottom>
              <strong>Product:</strong> {productName}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              <strong>Selected Variant:</strong> {variant.color} / {variant.size} / {variant.material}
            </Typography>
            <Typography variant="body2" color="success.main" gutterBottom>
              <strong>Available Stock:</strong> {variant.stock} units
            </Typography>
            
            <TextField
              fullWidth
              label="Quantity"
              type="number"
              value={quantity}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (isNaN(value)) {
                  setQuantity(1);
                } else {
                  setQuantity(Math.min(variant.stock, Math.max(1, value)));
                }
              }}
              inputProps={{ 
                min: 1, 
                max: variant.stock,
                step: 1 
              }}
              sx={{ mt: 2 }}
              helperText={`Price per unit: $${productPrice.toFixed(2)}`}
            />
            
            <Alert 
              severity="info" 
              sx={{ mt: 2 }}
            >
              <strong>Total Amount:</strong> ${totalPrice.toFixed(2)}
              {quantity > 1 && ` (${quantity} items at $${productPrice.toFixed(2)} each)`}
            </Alert>

            {quantity > variant.stock * 0.8 && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                Only {variant.stock} units remaining in stock!
              </Alert>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setOpen(false)} 
            disabled={loading}
            type="button"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleBuy} 
            variant="contained" 
            disabled={loading || quantity > variant.stock}
            type="button"
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              `Confirm Purchase ($${totalPrice.toFixed(2)})`
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};