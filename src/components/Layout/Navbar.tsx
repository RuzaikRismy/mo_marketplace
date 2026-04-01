import React, { useState, useCallback } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  Tooltip,
  Fade,
  Slide,
  useScrollTrigger,
  alpha,
  Divider,
  ListItemIcon,
  CircularProgress,
} from '@mui/material';
import {
  ShoppingCart,
  Person,
  Store,
  Logout,
  Dashboard,
  Add,
  Favorite,
  DarkMode,
  LightMode,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// Hide AppBar on scroll
interface Props {
  children: React.ReactNode;
}

function HideOnScroll({ children }: Props) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children as React.ReactElement}
    </Slide>
  );
}

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get all auth values in a single call
  const { 
    logout, 
    loading,
    isAuthenticated,
    user
  } = useAuth();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Navigation items based on authentication and role
  const navItems = [
    { label: 'Products', path: '/products', icon: <Store />, key: 'products' },
  ];
  
  // Add admin-only items
  if (isAuthenticated && user?.role === 'admin') {
    navItems.push(
      { label: 'Create Product', path: '/products/create', icon: <Add />, key: 'create' },
      { label: 'Admin Dashboard', path: '/admin', icon: <Dashboard />, key: 'admin' }
    );
  }

  console.log('Navbar render:', { 
    isAuthenticated, 
    user, 
    loading,
    userRole: user?.role 
  });

  // Get user's display name
  const getUserDisplayName = () => {
    if (!user) return '';
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    return user.username;
  };

  // Get user's avatar letter
  const getAvatarLetter = () => {
    if (!user) return <Person />;
    const displayName = getUserDisplayName();
    return displayName.charAt(0).toUpperCase();
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <AppBar position="sticky" sx={{ bgcolor: 'background.paper' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Store sx={{ fontSize: 32, color: 'primary.main' }} />
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              MO Marketplace
            </Typography>
          </Box>
          <Box sx={{ flex: 1 }} />
          <CircularProgress size={24} />
        </Toolbar>
      </AppBar>
    );
  }

  return (
    <HideOnScroll>
      <AppBar 
        position="sticky" 
        elevation={0} 
        sx={{ 
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
          backdropFilter: 'blur(10px)',
          background: (theme) => alpha(theme.palette.background.paper, 0.95),
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
            {/* Logo Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Store 
                sx={{ 
                  fontSize: 32, 
                  color: 'primary.main',
                  display: { xs: 'none', sm: 'block' }
                }} 
              />
              <Typography
                variant="h5"
                component="div"
                sx={{
                  cursor: 'pointer',
                  fontWeight: 800,
                  background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  letterSpacing: '-0.5px',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    transition: 'transform 0.2s',
                  },
                }}
                onClick={() => navigate('/products')}
              >
                MO Marketplace
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' }, 
              gap: 1,
              alignItems: 'center',
            }}>
              {navItems.map((item) => (
                <Button
                  key={item.key}
                  onClick={() => navigate(item.path)}
                  startIcon={item.icon}
                  sx={{
                    color: location.pathname === item.path ? 'primary.main' : 'text.primary',
                    fontWeight: location.pathname === item.path ? 600 : 500,
                    borderRadius: 2,
                    px: 2,
                    '&:hover': {
                      backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Right Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Dark Mode Toggle */}
              <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'}>
                <IconButton onClick={toggleDarkMode} size="small">
                  {darkMode ? <LightMode /> : <DarkMode />}
                </IconButton>
              </Tooltip>

              {/* Cart Icon (Future Feature) */}
              <Tooltip title="Shopping Cart (Coming Soon)">
                <IconButton size="small" disabled>
                  <Badge badgeContent={0} color="primary">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              </Tooltip>

              {/* User Menu */}
              {isAuthenticated ? (
                <>
                  <Tooltip title="Account">
                    <IconButton
                      onClick={handleMenu}
                      sx={{
                        p: 0,
                        ml: 1,
                        transition: 'transform 0.2s',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        },
                      }}
                    >
                      <Avatar 
                        sx={{ 
                          bgcolor: 'primary.main',
                          width: 40,
                          height: 40,
                        }}
                      >
                        {getAvatarLetter()}
                      </Avatar>
                    </IconButton>
                  </Tooltip>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                      elevation: 3,
                      sx: {
                        mt: 1.5,
                        minWidth: 200,
                        borderRadius: 2,
                        overflow: 'hidden',
                      },
                    }}
                  >
                    <Box sx={{ px: 2, py: 1.5, bgcolor: 'primary.main', color: 'white' }}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {getUserDisplayName()}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {user?.role === 'admin' ? 'Administrator' : 'Customer'}
                      </Typography>
                    </Box>
                    
                    {/* Role-based menu items */}
                    <MenuItem onClick={() => { handleClose(); navigate('/profile'); }}>
                      <ListItemIcon>
                        <Person fontSize="small" />
                      </ListItemIcon>
                      Profile
                    </MenuItem>
                    
                    {user?.role === 'customer' && (
                      <>
                        <MenuItem onClick={() => { handleClose(); navigate('/orders'); }}>
                          <ListItemIcon>
                            <ShoppingCart fontSize="small" />
                          </ListItemIcon>
                          My Orders
                        </MenuItem>
                        <MenuItem onClick={() => { handleClose(); navigate('/wishlist'); }}>
                          <ListItemIcon>
                            <Favorite fontSize="small" />
                          </ListItemIcon>
                          Wishlist
                        </MenuItem>
                      </>
                    )}
                    
                    {user?.role === 'admin' && (
                      <MenuItem onClick={() => { handleClose(); navigate('/admin/dashboard'); }}>
                        <ListItemIcon>
                          <Dashboard fontSize="small" />
                        </ListItemIcon>
                        Admin Dashboard
                      </MenuItem>
                    )}
                    
                    <Divider />
                    <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                      <ListItemIcon>
                        <Logout fontSize="small" color="error" />
                      </ListItemIcon>
                      Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  variant="contained"
                  onClick={() => navigate('/login')}
                  startIcon={<Person />}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    textTransform: 'none',
                    fontWeight: 600,
                    background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      transition: 'transform 0.2s',
                    },
                  }}
                >
                  Login
                </Button>
              )}

              {/* Mobile Menu Button */}
              <IconButton
                sx={{ display: { xs: 'flex', md: 'none' } }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>

          {/* Mobile Menu */}
          <Fade in={mobileMenuOpen}>
            <Box
              sx={{
                display: { xs: 'block', md: 'none' },
                py: 2,
                borderTop: 1,
                borderColor: 'divider',
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.key}
                  fullWidth
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  startIcon={item.icon}
                  sx={{
                    justifyContent: 'flex-start',
                    mb: 1,
                    color: location.pathname === item.path ? 'primary.main' : 'text.primary',
                    fontWeight: location.pathname === item.path ? 600 : 400,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Fade>
        </Container>
      </AppBar>
    </HideOnScroll>
  );
};