import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  IconButton,
  Rating,
  Badge,
  Tooltip,
  Fade,
} from '@mui/material';
import { 
  ShoppingCart, 
  Favorite, 
  FavoriteBorder,
  Share,
  Visibility,
  Star,
  LocalShipping,
  Inventory
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types';
import { useAuth } from '../../hooks/useAuth';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const price = typeof product.price === 'number' ? product.price : parseFloat(product.price);
  const isLowStock = totalStock > 0 && totalStock < 20;
  const isOutOfStock = totalStock === 0;

  // Mock rating (in real app, this would come from backend)
  const rating = 4.5;
  const reviewCount = 128;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Implement share functionality
    navigator.clipboard.writeText(`${window.location.origin}/products/${product.id}`);
  };

  return (
    <Card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: (theme) => theme.shadows[8],
        },
        cursor: 'pointer',
        borderRadius: 3,
        overflow: 'hidden',
      }}
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {/* Discount Badge - Example (you can add actual discount logic) */}
      {price > 50 && (
        <Badge
          badgeContent="SALE"
          color="error"
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 1,
            '& .MuiBadge-badge': {
              fontSize: '0.7rem',
              fontWeight: 'bold',
              padding: '0 8px',
              height: 24,
              borderRadius: 2,
            },
          }}
        />
      )}

      {/* Action Buttons - Visible on Hover */}
      <Fade in={isHovered}>
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 1,
            display: 'flex',
            gap: 1,
          }}
        >
          <Tooltip title="Add to wishlist">
            <IconButton
              onClick={handleFavoriteClick}
              sx={{
                bgcolor: 'white',
                boxShadow: 2,
                '&:hover': { bgcolor: 'white', transform: 'scale(1.1)' },
                transition: 'transform 0.2s',
              }}
              size="small"
            >
              {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Share">
            <IconButton
              onClick={handleShareClick}
              sx={{
                bgcolor: 'white',
                boxShadow: 2,
                '&:hover': { bgcolor: 'white', transform: 'scale(1.1)' },
              }}
              size="small"
            >
              <Share />
            </IconButton>
          </Tooltip>
          <Tooltip title="Quick view">
            <IconButton
              sx={{
                bgcolor: 'white',
                boxShadow: 2,
                '&:hover': { bgcolor: 'white', transform: 'scale(1.1)' },
              }}
              size="small"
            >
              <Visibility />
            </IconButton>
          </Tooltip>
        </Box>
      </Fade>

      {/* Stock Status Badge */}
      {isOutOfStock && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'rgba(0,0,0,0.8)',
            color: 'white',
            px: 2,
            py: 1,
            borderRadius: 2,
            zIndex: 2,
            fontWeight: 'bold',
            fontSize: '0.875rem',
          }}
        >
          OUT OF STOCK
        </Box>
      )}

      <CardMedia
        component="img"
        height="260"
        image={product.imageUrl || 'https://via.placeholder.com/300x260?text=Product+Image'}
        alt={product.name}
        sx={{
          objectFit: 'cover',
          transition: 'transform 0.5s ease',
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          filter: isOutOfStock ? 'grayscale(0.5)' : 'none',
        }}
      />

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={rating} precision={0.5} size="small" readOnly />
          <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
            ({reviewCount})
          </Typography>
        </Box>

        {/* Product Name */}
        <Typography
          variant="h6"
          component="h2"
          sx={{
            fontWeight: 600,
            fontSize: '1.1rem',
            mb: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            lineHeight: 1.3,
            height: '2.6rem',
          }}
        >
          {product.name}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            height: '2.5rem',
          }}
        >
          {product.description}
        </Typography>

        {/* Price and Stock */}
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography
              variant="h5"
              color="primary.main"
              sx={{
                fontWeight: 700,
                fontSize: '1.5rem',
              }}
            >
              ${price.toFixed(2)}
            </Typography>
            {price > 100 && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', ml: 1 }}
              >
                ${(price * 1.2).toFixed(2)}
              </Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Inventory fontSize="small" color="action" />
            <Typography variant="body2" color={isLowStock ? 'warning.main' : 'text.secondary'}>
              {totalStock} units
            </Typography>
          </Box>
        </Box>

        {/* Stock Status Chip */}
        <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
          {isLowStock && !isOutOfStock && (
            <Chip
              icon={<LocalShipping />}
              label="Low Stock"
              size="small"
              color="warning"
              variant="outlined"
              sx={{ fontSize: '0.7rem' }}
            />
          )}
          <Chip
            icon={<Star />}
            label={`${product.variants.length} variants`}
            size="small"
            variant="outlined"
            sx={{ fontSize: '0.7rem' }}
          />
        </Box>

        {/* Action Button */}
        <Button
          variant="contained"
          fullWidth
          disabled={isOutOfStock}
          startIcon={<ShoppingCart />}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/products/${product.id}`);
          }}
          sx={{
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            background: isOutOfStock ? 'grey.300' : 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
            '&:hover': {
              background: isOutOfStock ? 'grey.400' : 'linear-gradient(45deg, #1565c0 30%, #1976d2 90%)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.2s',
          }}
        >
          {isOutOfStock ? 'Out of Stock' : 'View Details'}
        </Button>
      </CardContent>
    </Card>
  );
};