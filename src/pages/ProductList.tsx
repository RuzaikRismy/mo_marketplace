import React, { useState, useMemo, useEffect } from 'react';
import {
  Typography,
  Box,
  Container,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Pagination,
  Chip,
  Stack,
  Fade,
  Grow,
  Button,
  useTheme,
  alpha,
  Paper,
  IconButton,
  Card,
  CardContent,
  Avatar,
  Grid,
} from '@mui/material';
import {
  Search,
  FilterList,
  Sort,
  ShoppingBag,
  LocalShipping,
  Security,
  Favorite,
  ArrowForward,
  TrendingUp,
  Star,
  Store,
  EmojiEvents,
  FlashOn,
  Celebration,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/Product/ProductCard';
import { LoadingSpinner } from '../components/Common/LoadingSpinner';
import { ErrorAlert } from '../components/Common/ErrorAlert';

// Animated background component
const AnimatedBackground = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </Box>
  );
};

// Stats Card Component
const StatCard = ({ icon, value, label, color }: any) => {
  const theme = useTheme();
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 2,
          textAlign: 'center',
          background: alpha(theme.palette.common.white, 0.2),
          backdropFilter: 'blur(10px)',
          borderRadius: 3,
          border: `1px solid ${alpha(theme.palette.common.white, 0.3)}`,
        }}
      >
        <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: color, width: 48, height: 48 }}>
          {icon}
        </Avatar>
        <Typography variant="h5" fontWeight="bold" color="white">
          {value}
        </Typography>
        <Typography variant="caption" color="white" sx={{ opacity: 0.9 }}>
          {label}
        </Typography>
      </Paper>
    </motion.div>
  );
};

export const ProductList: React.FC = () => {
  const theme = useTheme();
  const { getAllProducts } = useProducts();
  const { data: products, isLoading, error } = getAllProducts;
  
  // State hooks
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterPrice, setFilterPrice] = useState('all');
  const [page, setPage] = useState(1);
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const itemsPerPage = 8;

  // Mock stats data (replace with real data from your backend)
  const stats = [
    { icon: <Store />, value: '500+', label: 'Products', color: '#FF6B6B' },
    { icon: <LocalShipping />, value: '24/7', label: 'Delivery', color: '#4ECDC4' },
    { icon: <Security />, value: '100%', label: 'Secure', color: '#45B7D1' },
    { icon: <EmojiEvents />, value: '10k+', label: 'Happy Customers', color: '#96CEB4' },
  ];

  // Memoize filtered and sorted products
  const filteredProducts = useMemo(() => {
    const productsArray = Array.isArray(products) ? products : [];
    
    let filtered = productsArray.filter(product => 
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filterPrice !== 'all') {
      const [min, max] = filterPrice.split('-').map(Number);
      filtered = filtered.filter(product => {
        const price = typeof product.price === 'number' ? product.price : parseFloat(product.price);
        if (max) {
          return price >= min && price <= max;
        }
        return price >= min;
      });
    }

    filtered.sort((a, b) => {
      const priceA = typeof a.price === 'number' ? a.price : parseFloat(a.price);
      const priceB = typeof b.price === 'number' ? b.price : parseFloat(b.price);
      
      switch (sortBy) {
        case 'price-low':
          return priceA - priceB;
        case 'price-high':
          return priceB - priceA;
        case 'name-asc':
          return a.name?.localeCompare(b.name) || 0;
        case 'name-desc':
          return b.name?.localeCompare(a.name) || 0;
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filtered;
  }, [products, searchTerm, filterPrice, sortBy]);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(
      (page - 1) * itemsPerPage,
      page * itemsPerPage
    );
  }, [filteredProducts, page, itemsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load products" />;

  return (
    <Container maxWidth="xl" sx={{ position: 'relative' }}>
      {/* Enhanced Hero Section */}
      <Box
        sx={{
          position: 'relative',
          mb: 6,
          borderRadius: 4,
          overflow: 'hidden',
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          boxShadow: '0 20px 40px -12px rgba(0,0,0,0.2)',
        }}
      >
        <AnimatedBackground />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 6, md: 8 } }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Celebration sx={{ color: 'white', fontSize: 32 }} />
                  <Typography 
                    variant="overline" 
                    sx={{ 
                      color: 'white', 
                      bgcolor: alpha(theme.palette.common.white, 0.2),
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontWeight: 'bold',
                    }}
                  >
                    WELCOME TO MO MARKETPLACE
                  </Typography>
                </Box>
                
                <Typography 
                  variant="h2" 
                  component="h1" 
                  fontWeight="bold" 
                  color="white"
                  sx={{ 
                    mb: 2,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  Discover Amazing
                  <Box component="span" sx={{ display: 'block', mt: 1 }}>
                    Products at Best Prices
                  </Box>
                </Typography>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.9, 
                    mb: 3,
                    maxWidth: 500,
                  }}
                >
                  Shop from thousands of products with exclusive deals and fast delivery
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForward />}
                    onClick={() => {
                      const searchSection = document.getElementById('search-section');
                      searchSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.9),
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    Shop Now
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<TrendingUp />}
                    sx={{
                      color: 'white',
                      borderColor: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: alpha(theme.palette.common.white, 0.1),
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    Trending Deals
                  </Button>
                </Box>
              </motion.div>
            </Grid>
            
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    background: alpha(theme.palette.common.white, 0.15),
                    backdropFilter: 'blur(10px)',
                    borderRadius: 4,
                    border: `1px solid ${alpha(theme.palette.common.white, 0.3)}`,
                  }}
                >
                  <Typography variant="h6" color="white" gutterBottom align="center">
                    Why Choose Us?
                  </Typography>
                  <Stack spacing={2}>
                    {[
                      { icon: <FlashOn />, text: 'Lightning Fast Delivery' },
                      { icon: <Security />, text: '100% Secure Payments' },
                      { icon: <Star />, text: 'Quality Guaranteed' },
                      { icon: <Favorite />, text: 'Loved by Thousands' },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: 'white' }}>
                          {item.icon}
                          <Typography variant="body2">{item.text}</Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
        
        {/* Stats Section */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            bgcolor: alpha(theme.palette.common.black, 0.2),
            py: 3,
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={2}>
              {stats.map((stat, index) => (
                <Grid item xs={6} sm={3} key={index}>
                  <StatCard {...stat} />
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      </Box>

      {/* Search and Filters Section with ID for scrolling */}
      <Box id="search-section" sx={{ mb: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
            <TextField
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              sx={{ flex: 1, minWidth: 250 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                sx: { bgcolor: 'background.paper' },
              }}
            />
            
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                startAdornment={
                  <InputAdornment position="start">
                    <Sort />
                  </InputAdornment>
                }
              >
                <MenuItem value="newest">Newest First</MenuItem>
                <MenuItem value="price-low">Price: Low to High</MenuItem>
                <MenuItem value="price-high">Price: High to Low</MenuItem>
                <MenuItem value="name-asc">Name: A to Z</MenuItem>
                <MenuItem value="name-desc">Name: Z to A</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Price Range</InputLabel>
              <Select
                value={filterPrice}
                label="Price Range"
                onChange={(e) => {
                  setFilterPrice(e.target.value);
                  setPage(1);
                }}
                startAdornment={
                  <InputAdornment position="start">
                    <FilterList />
                  </InputAdornment>
                }
              >
                <MenuItem value="all">All Prices</MenuItem>
                <MenuItem value="0-25">Under $25</MenuItem>
                <MenuItem value="25-50">$25 - $50</MenuItem>
                <MenuItem value="50-100">$50 - $100</MenuItem>
                <MenuItem value="100-999">$100+</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Results Count */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </Typography>
            {searchTerm && (
              <Chip
                label={`Search: "${searchTerm}"`}
                onDelete={() => {
                  setSearchTerm('');
                  setPage(1);
                }}
                size="small"
              />
            )}
          </Box>
        </motion.div>
      </Box>

      {/* Products Grid */}
      <Box sx={{ 
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 3,
        mb: 4,
      }}>
        {paginatedProducts.map((product, index) => (
          <Grow in={true} timeout={index * 100} key={product.id}>
            <Box>
              <ProductCard product={product} />
            </Box>
          </Grow>
        ))}
      </Box>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
            sx={{
              '& .MuiPaginationItem-root': {
                borderRadius: 2,
              },
            }}
          />
        </Box>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <Box textAlign="center" py={8}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No products found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search or filter criteria
          </Typography>
        </Box>
      )}
    </Container>
  );
};