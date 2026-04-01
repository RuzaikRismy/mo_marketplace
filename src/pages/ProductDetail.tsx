import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Chip,
  Button,
  Divider,
  Paper,
  IconButton,
  Rating,
  Breadcrumbs,
  Link,
  Stack,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  Avatar,
  AvatarGroup,
  Tooltip,
  Fade,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Zoom,
  Backdrop,
  CircularProgress,
} from '@mui/material';
import {
  ArrowBack,
  Delete,
  Edit,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  LocalShipping,
  Inventory,
  VerifiedUser,
  Payment,
  AssignmentReturn,
  Star,
  AccessTime,
  Store,
  WhatsApp,
  Twitter,
  Facebook,
  ContentCopy,
  CheckCircle,
  TrendingUp,
  Shield,
  Warning,
  Cancel,
  DeleteForever,
} from '@mui/icons-material';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';
import { VariantSelector } from '../components/Product/VariantSelector';
import { QuickBuy } from '../components/Product/QuickBuy';
import { LoadingSpinner } from '../components/Common/LoadingSpinner';
import { ErrorAlert } from '../components/Common/ErrorAlert';
import { Variant } from '../types';
import toast from 'react-hot-toast';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth(); // isAuthenticated is a boolean
  const { getProductById, deleteProduct } = useProducts();
  const { data: product, isLoading, error } = getProductById(id!);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showShareSnackbar, setShowShareSnackbar] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Mock data for enhanced features
  const rating = 4.5;
  const reviewCount = 128;
  const sellerName = "MO Official Store";
  const sellerRating = 4.8;
  const sellerTotalSales = 15234;
  const deliveryEstimate = "2-3 business days";
  const returnPolicy = "30-day money-back guarantee";
  const warranty = "1-year manufacturer warranty";
  const sellerJoinDate = "2020";

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      await deleteProduct.mutateAsync(id!);
      toast.success('Product deleted successfully!');
      // Add a small delay to show the success message before navigating
      setTimeout(() => {
        navigate('/products');
      }, 1000);
    } catch (error) {
      console.error('Failed to delete product:', error);
      toast.error('Failed to delete product. Please try again.');
      setDeleteDialogOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareSnackbar(true);
    toast.success('Link copied to clipboard!');
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  if (isLoading) return <LoadingSpinner />;
  if (error || !product) return <ErrorAlert message="Product not found" />;

  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const price = typeof product.price === 'number' ? product.price : parseFloat(product.price);
  const formattedPrice = isNaN(price) ? '0.00' : price.toFixed(2);
  const isLowStock = totalStock > 0 && totalStock < 20;
  const isOutOfStock = totalStock === 0;

  // Mock product images array
  const productImages = [
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
  ].filter((img): img is string => img !== null && img !== undefined);

  return (
    <>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3, mt: 2 }}>
          <Link 
            color="inherit" 
            onClick={() => navigate('/products')} 
            sx={{ cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            Home
          </Link>
          <Link 
            color="inherit" 
            onClick={() => navigate('/products')} 
            sx={{ cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            Products
          </Link>
          <Typography color="text.primary">{product.name}</Typography>
        </Breadcrumbs>

        {/* Back Button */}
        <Box sx={{ mb: 2 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/products')}
            sx={{ textTransform: 'none' }}
          >
            Back to Products
          </Button>
        </Box>

        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 4,
          mb: 4,
        }}>
          {/* Left Column - Product Images */}
          <Box sx={{ flex: '1 1 40%', minWidth: '300px' }}>
            {/* Main Image */}
            <Paper 
              elevation={0} 
              sx={{ 
                p: 2, 
                bgcolor: 'grey.50', 
                borderRadius: 3,
                position: 'relative',
                overflow: 'hidden',
                mb: 2,
              }}
            >
              <img
                src={!imageError ? product.imageUrl || 'https://via.placeholder.com/600x600?text=Product+Image' : 'https://via.placeholder.com/600x600?text=No+Image'}
                alt={product.name}
                onError={() => setImageError(true)}
                style={{ 
                  width: '100%', 
                  borderRadius: 12, 
                  objectFit: 'cover',
                  aspectRatio: '1/1',
                }}
              />
              
              {/* Discount Badge */}
              {price > 50 && (
                <Chip
                  label={`${Math.round((price - 30) / price * 100)}% OFF`}
                  color="error"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    fontWeight: 'bold',
                  }}
                />
              )}
              
              {/* Favorite Button */}
              <IconButton
                onClick={handleFavorite}
                sx={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  bgcolor: 'white',
                  boxShadow: 2,
                  '&:hover': { bgcolor: 'white', transform: 'scale(1.1)' },
                }}
              >
                {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
            </Paper>

            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                {productImages.map((img, idx) => (
                  <Paper
                    key={idx}
                    elevation={selectedImage === idx ? 3 : 0}
                    sx={{
                      width: 80,
                      height: 80,
                      p: 1,
                      bgcolor: 'grey.50',
                      borderRadius: 2,
                      cursor: 'pointer',
                      border: selectedImage === idx ? '2px solid' : '1px solid',
                      borderColor: selectedImage === idx ? 'primary.main' : 'grey.300',
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        borderColor: 'primary.main',
                      },
                    }}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }}
                    />
                  </Paper>
                ))}
              </Box>
            )}
          </Box>

          {/* Right Column - Product Details */}
          <Box sx={{ flex: '1 1 55%', minWidth: '350px' }}>
            {/* Product Title and Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                {product.name}
              </Typography>
              <Tooltip title="Share product">
                <IconButton onClick={handleShare} sx={{ bgcolor: 'grey.100' }}>
                  <Share />
                </IconButton>
              </Tooltip>
            </Box>

            {/* Rating Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Rating value={rating} precision={0.5} readOnly />
              <Typography variant="body2" color="text.secondary">
                {rating} ({reviewCount} reviews)
              </Typography>
              <Divider orientation="vertical" flexItem />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <TrendingUp fontSize="small" color="success" />
                <Typography variant="body2" color="success.main">
                  Best Seller
                </Typography>
              </Box>
            </Box>

            {/* Price and Stock Status */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="h3" color="primary.main" fontWeight="bold" gutterBottom>
                ${formattedPrice}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                <Chip
                  icon={<Inventory />}
                  label={isOutOfStock ? 'Out of Stock' : `${totalStock} units in stock`}
                  color={isOutOfStock ? 'error' : isLowStock ? 'warning' : 'success'}
                  size="small"
                />
                {isLowStock && !isOutOfStock && (
                  <Chip
                    icon={<LocalShipping />}
                    label="Low Stock - Order Soon!"
                    color="warning"
                    size="small"
                  />
                )}
                <Chip
                  icon={<VerifiedUser />}
                  label="Authentic Product"
                  color="info"
                  size="small"
                  variant="outlined"
                />
              </Box>
            </Box>

            {/* Delivery Info */}
            <Paper sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2, mb: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <LocalShipping color="primary" />
                <Box>
                  <Typography variant="body2" fontWeight="bold">
                    Free Delivery
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Get by {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </Typography>
                </Box>
                <Divider orientation="vertical" flexItem />
                <AssignmentReturn color="primary" />
                <Box>
                  <Typography variant="body2" fontWeight="bold">
                    Easy Returns
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    30-day return policy
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            {/* Description */}
            <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Variant Selector */}
            <VariantSelector
              variants={product.variants}
              onVariantSelect={setSelectedVariant}
            />

            {/* Quick Buy Button */}
            <Box sx={{ mt: 3 }}>
              <QuickBuy 
                variant={selectedVariant} 
                productName={product.name}
                productPrice={price}
              />
            </Box>

            {isAuthenticated && user?.role === 'admin' && (
              <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<Edit />}
                  onClick={() => navigate(`/products/edit/${product.id}`)}
                  fullWidth
                  sx={{ flex: 1 }}
                >
                  Edit Product
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteForever />}
                  onClick={handleDeleteClick}
                  fullWidth
                  sx={{ flex: 1 }}
                >
                  Delete Product
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        {/* Product Tabs Section */}
        <Box sx={{ mt: 6 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="Product Details" />
            <Tab label="Reviews" />
            <Tab label="Shipping & Returns" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Product Specifications
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, mb: 3 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Brand</Typography>
                <Typography variant="body2" fontWeight="bold">MO Official</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Category</Typography>
                <Typography variant="body2" fontWeight="bold">Fashion & Accessories</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Available Variants</Typography>
                <Typography variant="body2" fontWeight="bold">{product.variants.length}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Warranty</Typography>
                <Typography variant="body2" fontWeight="bold">{warranty}</Typography>
              </Box>
            </Box>
            <Typography variant="body2" color="text.secondary">
              {product.description}
            </Typography>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" fontWeight="bold">{rating}</Typography>
                <Rating value={rating} precision={0.5} readOnly size="small" />
                <Typography variant="caption">Based on {reviewCount} reviews</Typography>
              </Box>
              <Box sx={{ flex: 1 }}>
                {[5, 4, 3, 2, 1].map((star) => (
                  <Box key={star} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography variant="caption">{star} ★</Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={star === 5 ? 70 : star === 4 ? 20 : 10} 
                      sx={{ flex: 1, height: 6, borderRadius: 3 }}
                    />
                    <Typography variant="caption">
                      {star === 5 ? '70%' : star === 4 ? '20%' : '10%'}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            <Alert severity="info" sx={{ mt: 2 }}>
              Be the first to write a review for this product!
            </Alert>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <LocalShipping color="primary" />
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">Shipping Information</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Free standard shipping on orders over $50. Estimated delivery: {deliveryEstimate}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <AssignmentReturn color="primary" />
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">Return Policy</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {returnPolicy}. Items must be in original condition with tags attached.
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Shield color="primary" />
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">Warranty</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {warranty} covering manufacturing defects.
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </TabPanel>
        </Box>

        {/* Seller Info Section */}
        <Paper sx={{ mt: 4, p: 3, bgcolor: 'grey.50', borderRadius: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
              <Store />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight="bold">{sellerName}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                <Rating value={sellerRating} precision={0.1} size="small" readOnly />
                <Typography variant="caption" color="text.secondary">
                  {sellerRating} ★ ({sellerTotalSales.toLocaleString()} sales)
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Member since {sellerJoinDate}
                </Typography>
              </Box>
            </Box>
            <Button variant="outlined" startIcon={<Store />}>
              Visit Store
            </Button>
          </Box>
        </Paper>

        {/* Share Snackbar */}
        <Snackbar
          open={showShareSnackbar}
          autoHideDuration={3000}
          onClose={() => setShowShareSnackbar(false)}
          message="Link copied to clipboard!"
        />
      </Container>

      {/* Beautiful Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        TransitionComponent={Zoom}
        TransitionProps={{ timeout: 300 }}
        PaperProps={{
          sx: {
            borderRadius: 4,
            maxWidth: '500px',
            width: '90%',
            overflow: 'hidden',
          }
        }}
      >
        <Box sx={{ 
          bgcolor: 'error.main', 
          color: 'white', 
          p: 3, 
          textAlign: 'center',
          position: 'relative',
        }}>
          <Box
            sx={{
              position: 'absolute',
              top: -20,
              left: '50%',
              transform: 'translateX(-50%)',
              bgcolor: 'white',
              borderRadius: '50%',
              p: 1.5,
              boxShadow: 3,
            }}
          >
            <Warning sx={{ fontSize: 48, color: 'error.main' }} />
          </Box>
          <Typography variant="h5" sx={{ mt: 4, fontWeight: 'bold' }}>
            Delete Product
          </Typography>
        </Box>

        <DialogContent sx={{ pt: 4, pb: 2, textAlign: 'center' }}>
          <DialogContentText component="div">
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Are you sure you want to delete
            </Typography>
            <Typography variant="h5" color="error.main" gutterBottom fontWeight="bold">
              "{product?.name}"?
            </Typography>
            <Box sx={{ mt: 2, p: 2, bgcolor: 'warning.light', borderRadius: 2 }}>
              <Typography variant="body2" color="warning.dark" fontWeight="medium">
                ⚠️ This action cannot be undone. This product will be permanently removed from your store.
              </Typography>
            </Box>
            <Box sx={{ mt: 2, display: 'flex', gap: 1, justifyContent: 'center' }}>
              <Chip
                size="small"
                label={`${totalStock} units in stock`}
                color="warning"
                variant="outlined"
              />
              <Chip
                size="small"
                label={`${product.variants.length} variants`}
                color="info"
                variant="outlined"
              />
            </Box>
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 2, justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={handleDeleteCancel}
            disabled={isDeleting}
            startIcon={<Cancel />}
            sx={{ px: 3, py: 1, borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteConfirm}
            disabled={isDeleting}
            startIcon={isDeleting ? <CircularProgress size={20} color="inherit" /> : <DeleteForever />}
            sx={{ px: 3, py: 1, borderRadius: 2 }}
          >
            {isDeleting ? 'Deleting...' : 'Delete Permanently'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};