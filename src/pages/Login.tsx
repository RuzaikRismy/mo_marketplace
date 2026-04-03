// src/pages/Login.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Chip,
  Fade,
  Grow,
  Zoom,
  alpha,
  useTheme,
  CircularProgress,
  Checkbox,
  FormControlLabel,
  Link,
  Stepper,
  Step,
  StepLabel,
  Stack,
  Tooltip,
} from '@mui/material';
import {
  Store,
  Person,
  Lock,
  Visibility,
  VisibilityOff,
  ShoppingBag,
  Favorite,
  LocalShipping,
  Security,
  Google,
  Facebook,
  Apple,
  ArrowForward,
  CheckCircle,
  AdminPanelSettings,
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

// Sample customer accounts for demo
const DEMO_ACCOUNTS = [
  {
    role: 'admin',
    username: 'admin',
    password: 'admin123',
    label: 'Admin: admin / admin123',
    icon: <AdminPanelSettings />,
    color: 'primary',
  },
  {
    role: 'customer',
    username: 'john_doe',
    password: 'password123',
    label: 'Customer: john_doe / password123',
    icon: <Person />,
    color: 'secondary',
  },
  {
    role: 'customer',
    username: 'jane_smith',
    password: 'password123',
    label: 'Customer: jane_smith / password123',
    icon: <Person />,
    color: 'secondary',
  },
  {
    role: 'customer',
    username: 'mike_wilson',
    password: 'password123',
    label: 'Customer: mike_wilson / password123',
    icon: <Person />,
    color: 'secondary',
  },
];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { login, loading: authLoading, isAuthenticated } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [demoCredentials, setDemoCredentials] = useState<{ show: boolean; message: string }>({
    show: false,
    message: '',
  });
  
  // Track initial loading state
  const [initialLoading, setInitialLoading] = useState(true);

  // Redirect if already authenticated
  useEffect(() => {
    if (authLoading) {
      return;
    }
    
    setInitialLoading(false);
    
    if (isAuthenticated) {
      console.log('User already authenticated, redirecting to products');
      navigate('/products');
    }
  }, [isAuthenticated, navigate, authLoading]);

  // Show loading spinner while checking auth
  if (initialLoading || authLoading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
        }}
      >
        <CircularProgress size={60} sx={{ color: 'white' }} />
      </Box>
    );
  }

  const fillDemoCredentials = (demoUsername: string, demoPassword: string, role: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setDemoCredentials({
      show: true,
      message: `${role === 'admin' ? 'Admin' : 'Customer'} credentials filled!`,
    });
    setTimeout(() => {
      setDemoCredentials({ show: false, message: '' });
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setActiveStep(1);
    
    // Simulate loading animation
    setTimeout(async () => {
      const success = await login({ username, password });
      if (!success) {
        setError('Invalid username or password');
        setActiveStep(0);
      } else {
        setActiveStep(2);
        // The redirect will happen automatically via the useEffect
      }
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && username && password) {
      handleSubmit(e);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
        py: { xs: 4, md: 0 },
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'move 20s linear infinite',
          '@keyframes move': {
            '0%': { transform: 'translate(0, 0)' },
            '100%': { transform: 'translate(50px, 50px)' },
          },
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Main Flex Container */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 4,
            mx: { xs: -2, md: 0 },
          }}
        >
          {/* Left Side - Brand Section */}
          <Grow in={true} timeout={800}>
            <Box
              sx={{
                flex: '1 1 400px',
                color: 'white',
                p: { xs: 2, md: 4 },
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 3,
                    justifyContent: { xs: 'center', md: 'flex-start' },
                  }}
                >
                  <Store sx={{ fontSize: { xs: 40, md: 48 } }} />
                  <Typography
                    variant="h3"
                    fontWeight="bold"
                    sx={{ fontSize: { xs: '1.8rem', md: '2.5rem' } }}
                  >
                    MO Marketplace
                  </Typography>
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 2,
                    fontWeight: 'medium',
                    fontSize: { xs: '1.5rem', md: '1.8rem' },
                  }}
                >
                  Welcome Back!
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
                  Discover amazing products from trusted sellers worldwide
                </Typography>
              </motion.div>

              {/* Features Grid */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                  mt: 4,
                }}
              >
                {[
                  { icon: <ShoppingBag />, text: 'Shop with Confidence' },
                  { icon: <LocalShipping />, text: 'Fast Delivery' },
                  { icon: <Security />, text: 'Secure Payments' },
                  { icon: <Favorite />, text: 'Best Prices' },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{ flex: '1 1 calc(50% - 16px)', minWidth: '150px' }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {feature.icon}
                      <Typography variant="body2">{feature.text}</Typography>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </Grow>

          {/* Right Side - Login Form */}
          <Zoom in={true} timeout={600}>
            <Paper
              elevation={24}
              sx={{
                flex: '1 1 450px',
                p: { xs: 3, sm: 4 },
                borderRadius: 4,
                background: alpha(theme.palette.background.paper, 0.95),
                backdropFilter: 'blur(10px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative Elements */}
              <Box
                sx={{
                  position: 'absolute',
                  top: -500,
                  right: -50,
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`,
                  opacity: 0.1,
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: -50,
                  left: -50,
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.palette.secondary.light}, ${theme.palette.primary.light})`,
                  opacity: 0.1,
                }}
              />

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <Typography variant="h4" gutterBottom fontWeight="bold" align="center">
                  Login
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="center"
                  sx={{ mb: 3 }}
                >
                  Enter your credentials to access your account
                </Typography>

                {/* Login Steps Indicator */}
                <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
                  <Step>
                    <StepLabel>Enter Details</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>Verifying</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>Success</StepLabel>
                  </Step>
                </Stepper>

                {error && (
                  <Fade in={!!error}>
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                      {error}
                    </Alert>
                  </Fade>
                )}

                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Username or Email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    margin="normal"
                    required
                    autoFocus
                    disabled={authLoading}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person color="primary" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 1.5 }}
                  />
                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    margin="normal"
                    required
                    disabled={authLoading}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="primary" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 2 }}
                  />

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 3,
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          disabled={authLoading}
                        />
                      }
                      label="Remember me"
                    />
                    <Link href="#" variant="body2" sx={{ textDecoration: 'none' }}>
                      Forgot password?
                    </Link>
                  </Box>

                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={authLoading}
                    endIcon={!authLoading && <ArrowForward />}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      '&:hover': {
                        background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
                      },
                    }}
                  >
                    {authLoading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                  </Button>

                  {/* Demo Credentials Section */}
                  <Box sx={{ mt: 3, textAlign: 'center' }}>
                    {/* <Typography variant="caption" color="text.secondary" sx={{ mb: 1.5, display: 'block' }}>
                      🎯 Quick Login with Demo Accounts:
                    </Typography> */}
                    {/* <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                      {DEMO_ACCOUNTS.map((account, index) => (
                        <Tooltip key={index} title={`Login as ${account.role}`}>
                          <Chip
                            icon={account.icon}
                            label={account.label}
                            variant="outlined"
                            onClick={() => fillDemoCredentials(account.username, account.password, account.role)}
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                bgcolor: account.role === 'admin' 
                                  ? alpha(theme.palette.primary.main, 0.1)
                                  : alpha(theme.palette.secondary.main, 0.1),
                                transform: 'translateY(-2px)',
                              },
                              transition: 'all 0.2s',
                              borderColor: account.role === 'admin' ? 'primary.main' : 'divider',
                            }}
                            size="small"
                          />
                        </Tooltip>
                      ))}
                    </Stack> */}
                    
                    {/* {demoCredentials.show && (
                      <Fade in={demoCredentials.show}>
                        <Alert 
                          icon={<CheckCircle />} 
                          severity="success" 
                          sx={{ mt: 2, borderRadius: 2 }}
                        >
                          {demoCredentials.message}
                        </Alert>
                      </Fade>
                    )} */}
                  </Box>
                </form>

                <Divider sx={{ my: 3 }}>
                  <Chip label="OR" size="small" />
                </Divider>

                {/* Social Login Options */}
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <IconButton
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Google />
                  </IconButton>
                  <IconButton
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Facebook />
                  </IconButton>
                  <IconButton
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Apple />
                  </IconButton>
                </Box>

                <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                  Don't have an account?{' '}
                  <Link href="#" sx={{ textDecoration: 'none', fontWeight: 'bold' }}>
                    Sign up
                  </Link>
                </Typography>
              </Box>
            </Paper>
          </Zoom>
        </Box>
      </Container>
    </Box>
  );
};