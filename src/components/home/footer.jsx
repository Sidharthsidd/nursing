import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#0712e4ff", 
        color: "#fff",          
        py: 4,                   
        mt: 4                    
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: isMobile ? 3 : 0,
          }}
        >
         
          <Typography
            variant="body2"
            sx={{
              fontSize: '0.85rem',
              textAlign: 'center',
            }}
          >
            © {new Date().getFullYear()} GetMyCollege. All rights reserved.
          </Typography>

        
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 3,
              justifyContent: 'center',
            }}
          >
            <Link
              component={RouterLink}
              to='/'
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  color: '#ffd600',
                },
                transition: 'color 0.3s ease',
              }}
            >
              Home
            </Link>

            <Link
              component={RouterLink}
              to='/articles'
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  color: '#ffd600',
                },
                transition: 'color 0.3s ease',
              }}
            >
              Articles
            </Link>

            <Link
              component={RouterLink}
              to='/colleges'
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  color: '#ffd600',
                },
                transition: 'color 0.3s ease',
              }}
            >
              Colleges
            </Link>

            <Link
              component={RouterLink}
              to='/about'
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  color: '#ffd600',
                },
                transition: 'color 0.3s ease',
              }}
            >
              About
            </Link>

            <Link
              component={RouterLink}
              to='/contact'
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': {
                  color: '#ffd600',
                },
                transition: 'color 0.3s ease',
              }}
            >
              Contact
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
