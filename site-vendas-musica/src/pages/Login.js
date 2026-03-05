import React, { useState } from 'react';
import { Box, Container, Typography, Button, TextField, Grid } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useNavigate } from 'react-router-dom';
import { loginWithGoogle } from '../utils/musicianAuth';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleGoogleLogin = () => {
    const { isOwner } = loginWithGoogle(email);
    if (isOwner) {
      setError('');
      navigate('/musico');
      return;
    }

    setError('Esta conta nao tem permissao para acessar o painel do musico.');
  };

  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="md">
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box className="soft-card" sx={{ p: 4, height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <Typography variant="h2" sx={{ color: '#f2f4f8', mb: 2, fontSize: { xs: '2rem', md: '2.4rem' } }}>
                Entrar como cliente
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 4 }}>
                Use sua conta Google para acessar compras, downloads e cursos.
              </Typography>
              <Button
                variant="outlined"
                startIcon={<GoogleIcon />}
                sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}
              >
                Continuar com Google
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              className="soft-card"
              sx={{
                p: 4,
                height: '100%',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'linear-gradient(140deg, rgba(31, 106, 214, 0.16), rgba(197, 9, 18, 0.22))'
              }}
            >
              <Typography variant="h2" sx={{ color: '#f2f4f8', mb: 2, fontSize: { xs: '2rem', md: '2.4rem' } }}>
                Login Músico
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
                Somente o email do músico libera o painel do musico.
              </Typography>
              <TextField
                fullWidth
                label="Email Google do músico"
                placeholder="musico@escobarstore.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                sx={{ mb: 2 }}
              />
              {error ? (
                <Typography sx={{ color: '#f28f8f', mb: 2 }}>{error}</Typography>
              ) : null}
              <Button
                variant="contained"
                startIcon={<GoogleIcon />}
                onClick={handleGoogleLogin}
                sx={{ backgroundColor: '#c50912' }}
              >
                Continuar com Google
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;
