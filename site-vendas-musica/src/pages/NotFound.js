import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const NotFound = () => {
  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <Typography variant="h2" sx={{ color: '#f2f4f8', mb: 2 }}>
          Pagina nao encontrada
        </Typography>
        <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
          A pagina que voce tentou acessar nao existe.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/" sx={{ backgroundColor: '#c50912' }}>
          Ir para o inicio
        </Button>
      </Container>
    </Box>
  );
};

export default NotFound;
