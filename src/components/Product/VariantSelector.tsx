import React, { useState, useEffect } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Chip,
  Alert,
} from '@mui/material';
import type { Variant } from '../../types';

interface VariantSelectorProps {
  variants: Variant[];
  onVariantSelect: (variant: Variant | null) => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({ variants, onVariantSelect }) => {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');

  const colors = [...new Set(variants.map(v => v.color))];
  const sizes = [...new Set(variants.map(v => v.size))];
  const materials = [...new Set(variants.map(v => v.material))];

  const getSelectedVariant = (): Variant | null => {
    if (!selectedColor || !selectedSize || !selectedMaterial) return null;
    return variants.find(
      v => v.color === selectedColor && v.size === selectedSize && v.material === selectedMaterial
    ) || null;
  };

  const isVariantAvailable = (color: string, size: string, material: string): boolean => {
    const variant = variants.find(v => v.color === color && v.size === size && v.material === material);
    return variant ? variant.stock > 0 : false;
  };

  const getAvailableSizes = (color: string, material: string): string[] => {
    return variants
      .filter(v => v.color === color && v.material === material && v.stock > 0)
      .map(v => v.size);
  };

  const getAvailableMaterials = (color: string, size: string): string[] => {
    return variants
      .filter(v => v.color === color && v.size === size && v.stock > 0)
      .map(v => v.material);
  };

  useEffect(() => {
    const variant = getSelectedVariant();
    onVariantSelect(variant);
  }, [selectedColor, selectedSize, selectedMaterial]);

  const selectedVariant = getSelectedVariant();

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom fontWeight="bold">
        Select Variant
      </Typography>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Color</InputLabel>
        <Select
          value={selectedColor}
          label="Color"
          onChange={(e) => {
            setSelectedColor(e.target.value);
            setSelectedSize('');
            setSelectedMaterial('');
          }}
        >
          {colors.map((color) => (
            <MenuItem key={color} value={color}>
              {color}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {selectedColor && (
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Size</InputLabel>
          <Select
            value={selectedSize}
            label="Size"
            onChange={(e) => {
              setSelectedSize(e.target.value);
              setSelectedMaterial('');
            }}
          >
            {getAvailableSizes(selectedColor, selectedMaterial || materials[0]).map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}

      {selectedColor && selectedSize && (
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Material</InputLabel>
          <Select
            value={selectedMaterial}
            label="Material"
            onChange={(e) => setSelectedMaterial(e.target.value)}
          >
            {getAvailableMaterials(selectedColor, selectedSize).map((material) => (
              <MenuItem key={material} value={material}>
                {material}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}

      {selectedVariant && (
        <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="body2" gutterBottom>
            <strong>Selected:</strong> {selectedVariant.color} / {selectedVariant.size} / {selectedVariant.material}
          </Typography>
          <Typography variant="body2" color={selectedVariant.stock > 0 ? 'success.main' : 'error.main'}>
            Stock: {selectedVariant.stock} units
          </Typography>
          {selectedVariant.stock === 0 && (
            <Alert severity="error" sx={{ mt: 1 }}>
              This variant is out of stock!
            </Alert>
          )}
        </Box>
      )}
    </Box>
  );
};