import React from 'react';
import { Container, Box, Typography, Paper, useTheme, alpha, Divider } from '@mui/material';
import { Navbar } from './Navbar';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const theme = useTheme();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.05)} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
    }}>
      <Navbar />
      
      {/* Main Content */}
      <Container 
        maxWidth="xl" 
        sx={{ 
          mt: 4, 
          mb: 4, 
          flex: 1,
          animation: 'fadeInUp 0.5s ease-out',
          '@keyframes fadeInUp': {
            '0%': {
              opacity: 0,
              transform: 'translateY(20px)',
            },
            '100%': {
              opacity: 1,
              transform: 'translateY(0)',
            },
          },
        }}
      >
        {children}
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 4,
          mt: 'auto',
          background: (theme) => theme.palette.background.paper,
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}>
            {/* Logo and Tagline */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                MO Marketplace
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Your trusted shopping destination
              </Typography>
            </Box>

            {/* Links */}
            <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Shop
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  All Products
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  New Arrivals
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Best Sellers
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Support
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Help Center
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Returns
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Contact Us
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Legal
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Terms of Service
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Privacy Policy
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}>
            <Typography variant="body2" color="text.secondary">
              © 2024 MO Marketplace. All rights reserved.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Made with ❤️ for the community
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};