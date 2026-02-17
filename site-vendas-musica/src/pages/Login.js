import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

const Login = () => {
  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="sm">
        <Box className="soft-card" sx={{ p: 4, textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <Typography variant="h2" sx={{ color: '#f2f4f8', mb: 2 }}>
            Entrar
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 4 }}>
            Use sua conta Google para acessar compras e downloads.
          </Typography>
          <Button variant="outlined" startIcon={<GoogleIcon />} sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
            Continuar com Google
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;
