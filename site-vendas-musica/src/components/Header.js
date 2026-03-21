import React, { useState, useEffect } from 'react';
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
  ListItemButton,
  ListItemText,
  TextField,
  InputAdornment
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import LoginIcon from '@mui/icons-material/Login';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { clearAuthSession, getAuthUser, subscribeAuthChanges } from '../utils/auth';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authUser, setAuthUser] = useState(getAuthUser());
  const location = useLocation();
  
  const navItems = [
    { label: 'Inicio', to: '/' },
    { label: 'Marketplace', to: '/marketplace' },
    { label: 'Cursos', to: '/cursos' }
  ];
  const [isScrolled, setIsScrolled] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setAuthUser(getAuthUser());
    return subscribeAuthChanges(() => setAuthUser(getAuthUser()));
  }, []);

  useEffect(() => {
    setAuthUser(getAuthUser());
  }, [location]);

  const isOwner = authUser?.type === 'musico' || authUser?.role === 'owner';

  const handleMusicianLogout = () => {
    clearAuthSession();
    setAuthUser(null);
  };

  const drawer = (
    <Box
      sx={{
        width: 250,
        height: '100%',
        background: 'rgba(9, 13, 20, 0.98)',
        color: '#f2f4f8',
        paddingTop: '80px'
      }}
    >
      <IconButton
        onClick={handleDrawerToggle}
        sx={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          color: '#f2f4f8',
        }}
      >
        <CloseIcon />
      </IconButton>
      
      <List>
        {navItems.map((item) => (
          <ListItemButton 
            key={item.label}
            component={RouterLink}
            to={item.to}
            onClick={handleDrawerToggle}
            sx={{
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '20px 30px',
              textDecoration: 'none',
              '&:hover': {
                backgroundColor: 'rgba(197, 9, 18, 0.18)',
              }
            }}
          >
            <ListItemText 
              primary={item.label} 
              primaryTypographyProps={{
                sx: {
                  color: '#f2f4f8',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  letterSpacing: '1px'
                }
              }}
            />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ px: 3, mt: 3 }}>
        {isOwner ? (
          <Button
            fullWidth
            variant="contained"
            component={RouterLink}
            to="/musico"
            sx={{ backgroundColor: '#c50912', mb: 2 }}
          >
            Painel do musico
          </Button>
        ) : null}
        <Button
          fullWidth
          variant="contained"
          component={RouterLink}
          to="/planos"
          sx={{ backgroundColor: '#1f6ad6', mb: 2 }}
        >
          Planos para anunciar
        </Button>
        {authUser ? (
          <Button
            fullWidth
            variant="text"
            onClick={handleMusicianLogout}
            sx={{ color: 'rgba(242, 244, 248, 0.7)', mb: 2 }}
          >
            Sair
          </Button>
        ) : null}
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LoginIcon />}
          component={RouterLink}
          to="/login"
          sx={{
            borderColor: 'rgba(242, 244, 248, 0.35)',
            color: '#f2f4f8',
            '&:hover': {
              borderColor: '#1f6ad6',
              color: '#1f6ad6'
            }
          }}
        >
          {authUser ? 'Minha conta' : 'Fazer login'}
        </Button>
        <Button
          fullWidth
          variant="text"
          component={RouterLink}
          to="/carrinho"
          startIcon={<ShoppingCartIcon />}
          sx={{ color: '#f2f4f8', mt: 2 }}
        >
          Carrinho
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed"
        sx={{ 
          backgroundColor: isScrolled ? 'rgba(5, 7, 11, 0.92)' : 'rgba(5, 7, 11, 0.65)',
          boxShadow: isScrolled ? '0 18px 40px rgba(5, 7, 11, 0.55)' : 'none',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(16px)',
          py: { xs: 1, md: 1.5 },
          transition: 'all 0.3s ease',
        }}
        className={isScrolled ? 'scrolled' : ''}
      >
        <Container maxWidth="xl" disableGutters sx={{ px: { xs: 2, md: 2 } }}>
          <Toolbar sx={{ px: 0, justifyContent: 'space-between', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <Box
                component="img"
                src="/LogoArt.jpeg"
                alt="ArtemusX"
                sx={{
                  width: { xs: 40, md: 46 },
                  height: { xs: 40, md: 46 },
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 10px 24px rgba(31, 106, 214, 0.25)'
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  color: '#f2f4f8',
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                  fontSize: { xs: '1.1rem', md: '1.35rem' }
                }}
              >
                ArtemusX
              </Typography>
            </Box>

            <Box sx={{
              display: { xs: 'none', md: 'flex' },
              flex: 1,
              justifyContent: 'center',
              px: 2
            }}>
              <TextField
                placeholder="Buscar presets, pedalboards, packs..."
                size="small"
                fullWidth
                sx={{
                  maxWidth: 300,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.16)',
                    borderRadius: 999,
                    border: '1px solid rgba(255, 255, 255, 0.22)'
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none'
                  },
                  '& input::placeholder': {
                    color: 'rgba(242, 244, 248, 0.7)'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'rgba(242, 244, 248, 0.85)' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    color: '#f2f4f8',
                    height: 36
                  }
                }}
              />
            </Box>
            
            {/* Menu Desktop - aparece apenas em telas médias/grandes */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' },
              gap: 2
            }}>
              {navItems.map((item) => (
                <Button 
                  key={item.label} 
                  component={RouterLink}
                  to={item.to}
                  sx={{ 
                    color: '#f2f4f8',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    textTransform: 'uppercase',
                    position: 'relative',
                    '&:hover': {
                      color: '#c50912',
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
                      backgroundColor: '#c50912',
                      transition: 'width 0.3s ease'
                    }
                  }}
                >
                  {item.label}
                </Button>
              ))}
              {isOwner ? (
                <Button
                  variant="contained"
                  component={RouterLink}
                  to="/musico"
                  sx={{
                    backgroundColor: '#c50912',
                    px: 2,
                    fontSize: '0.78rem'
                  }}
                >
                  Painel do musico
                </Button>
              ) : null}
              <Button
                variant="contained"
                component={RouterLink}
                to="/planos"
                sx={{
                  backgroundColor: '#1f6ad6',
                  px: 2,
                  fontSize: '0.78rem'
                }}
              >
                Planos para anunciar
              </Button>
              <Button 
                variant="outlined"
                startIcon={<LoginIcon />}
                component={RouterLink}
                to="/login"
                sx={{
                  borderColor: 'rgba(242, 244, 248, 0.4)',
                  color: '#f2f4f8',
                  px: 2,
                  fontSize: '0.78rem',
                  '&:hover': {
                    borderColor: '#1f6ad6',
                    color: '#1f6ad6'
                  }
                }}
              >
                {authUser ? 'Minha conta' : 'Fazer login'}
              </Button>
              {authUser ? (
                <Button
                  variant="text"
                  onClick={handleMusicianLogout}
                  sx={{ color: 'rgba(242, 244, 248, 0.7)', fontSize: '0.78rem' }}
                >
                  Sair
                </Button>
              ) : null}
              <IconButton
                aria-label="carrinho"
                component={RouterLink}
                to="/carrinho"
                sx={{
                  color: '#f2f4f8',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  '&:hover': {
                    color: '#1f6ad6',
                    borderColor: '#1f6ad6'
                  }
                }}
              >
                <ShoppingCartIcon />
              </IconButton>
            </Box>
            
            {/* Menu Hamburguer - aparece apenas em telas pequenas */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ 
                display: { xs: 'block', md: 'none' },
                color: '#f2f4f8',
                '&:hover': {
                  color: '#c50912'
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