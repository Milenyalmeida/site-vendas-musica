import React, { useEffect } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { clearCart } from '../utils/cart';

const OrderSuccess = () => {
  useEffect(() => {
    clearCart();
  }, []);

  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="sm">
        <Box className="soft-card" sx={{ p: 4, textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <Typography variant="h2" sx={{ color: '#f2f4f8', mb: 2 }}>
            Pagamento aprovado
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 4 }}>
            Pedido confirmado. Seu carrinho foi limpo e o download ja esta disponivel na sua biblioteca.
          </Typography>
          <Button variant="contained" component={RouterLink} to="/marketplace" sx={{ backgroundColor: '#c50912' }}>
            Voltar ao marketplace
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default OrderSuccess;
