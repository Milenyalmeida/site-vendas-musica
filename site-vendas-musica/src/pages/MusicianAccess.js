import React from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './MusicianAccess.css';

const accessSteps = [
  {
    title: 'Login como musico',
    desc: 'Entre com seu perfil artistico para liberar o painel de produtos.'
  },
  {
    title: 'Suba seus arquivos',
    desc: 'Organize packs, presets e cursos com preco e licenca clara.'
  },
  {
    title: 'Venda com autonomia',
    desc: 'Acompanhe downloads, avaliacoes e receita em tempo real.'
  }
];

const MusicianAccess = () => {
  return (
    <Box className="page-musician access" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="md">
        <Box className="soft-card" sx={{ p: { xs: 3, md: 5 }, textAlign: 'center' }}>
          <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '2.1rem', md: '2.8rem' } }}>
            Area exclusiva para musicos
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 4 }}>
            Para subir produtos, e necessario estar logado como musico. Entre agora para liberar o painel.
          </Typography>
          <Button variant="contained" component={RouterLink} to="/login" sx={{ backgroundColor: '#c50912' }}>
            Fazer login de musico
          </Button>
        </Box>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          {accessSteps.map((step) => (
            <Grid item xs={12} md={4} key={step.title}>
              <Box className="soft-card access-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="h6" sx={{ mb: 1 }}>{step.title}</Typography>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)' }}>{step.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default MusicianAccess;
