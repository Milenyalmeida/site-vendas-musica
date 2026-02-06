import React, { useState } from 'react';
import './Header.css';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const navItems = ['Início', 'História', 'Produtos', 'Contato'];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      sx={{
        width: 250,
        height: '100%',
        background: 'rgba(0, 0, 0, 0.95)',
        color: '#fff',
        paddingTop: '80px'
      }}
    >
      <IconButton
        onClick={handleDrawerToggle}
        sx={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          color: '#fff',
        }}
      >
        <CloseIcon />
      </IconButton>
      
      <List>
        {navItems.map((item) => (
          <ListItem 
            button 
            key={item}
            onClick={handleDrawerToggle}
            sx={{
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '20px 30px',
              '&:hover': {
                backgroundColor: 'rgba(255, 61, 0, 0.1)',
              }
            }}
          >
            <ListItemText 
              primary={item} 
              primaryTypographyProps={{
                sx: {
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  letterSpacing: '1px'
                }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed"
        sx={{ 
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          boxShadow: 'none',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          py: 1,
          transition: 'all 0.3s ease',
          '&.scrolled': {
            backgroundColor: 'rgba(0, 0, 0, 0.98)',
            py: 0.5
          }
        }}
        className={window.scrollY > 50 ? 'scrolled' : ''}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ px: 0, justifyContent: 'space-between' }}>
            <Typography variant="h3" gutterBottom sx={{ 
                          color: '#ff3d00', // Vermelho para o título
                          fontWeight: 'bold',
                          mb: 3,
                        }}>
                          Escobar Store
                        </Typography>
            
            {/* Menu Desktop - aparece apenas em telas médias/grandes */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' },
              gap: 3
            }}>
              {navItems.map((item) => (
                <Button 
                  key={item} 
                  sx={{ 
                    color: '#ffffff',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    position: 'relative',
                    '&:hover': {
                      color: '#ff3d00',
                      '&::after': {
                        width: '100%'
                      }
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '-5px',
                      left: 0,
                      width: '0',
                      height: '2px',
                      backgroundColor: '#ff3d00',
                      transition: 'width 0.3s ease'
                    }
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>
            
            {/* Menu Hamburguer - aparece apenas em telas pequenas */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ 
                display: { xs: 'block', md: 'none' },
                color: '#fff',
                '&:hover': {
                  color: '#ff3d00'
                }
              }}
            >
              <MenuIcon sx={{ fontSize: '2rem' }} />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      
      {/* Drawer para mobile */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box',
            width: 250,
            backgroundColor: 'transparent',
            backdropFilter: 'blur(10px)'
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;