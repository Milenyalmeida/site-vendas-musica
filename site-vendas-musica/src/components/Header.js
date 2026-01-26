//Este é o Header (cabeçalho/navegação) do seu site - a barra 
// superior que aparece em todas as páginas. É como o "rosto" 
// do seu site que os visitantes veem primeiro.

import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
  Container 
} from '@mui/material';

const Header = () => {
  const navItems = ['Início', 'História', 'Produtos', 'Contato'];

  return (
    <AppBar 
      position="static"
      sx={{ 
        backgroundColor: 'transparent',
        boxShadow: 'none',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        py: 1
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ px: 0 }}>
          <Typography
            variant="h4"
            component="div"
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold',
              color: '#ff3d00', // VERMELHO para Escobar Store
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            Escobar Store
          </Typography>
          
          <Box sx={{ 
            display: { xs: 'none', sm: 'flex' },
            gap: 3
          }}>
            {navItems.map((item) => (
              <Button 
                key={item} 
                sx={{ 
                  color: '#ffffff', // Branco para os itens de menu
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  '&:hover': {
                    color: '#ff3d00', // Vermelho no hover
                  }
                }}
              >
                {item}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;