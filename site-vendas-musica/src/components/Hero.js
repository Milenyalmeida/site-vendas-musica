//O Hero é a seção principal/banner do seu site - a 
// primeira coisa que os usuários veem abaixo do cabeçalho. 
// É como a "capa do livro" ou "vitrine da loja".
import React from 'react';
import './Hero.css';
import { 
  Container, 
  Typography, 
  Box, 
  Button,
  Grid 
} from '@mui/material';

const Hero = () => {
  return (
    <Box
      className="hero"
      id="inicio"
      sx={{
        pt: { xs: 12, md: 18 },
        pb: { xs: 10, md: 16 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6} className="reveal">
            <Typography
              variant="overline"
              sx={{
                color: 'rgba(242, 244, 248, 0.7)',
                letterSpacing: '0.35em',
                fontWeight: 600,
              }}
            >
              MARKETPLACE DE TIMBRES
            </Typography>

            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                mt: 2,
                mb: 3,
                fontSize: { xs: '2.4rem', md: '3.8rem' },
                lineHeight: 1.15,
                maxWidth: '95%'
              }}
            >
              Presets, pedalboards e packs criados por musicos de palco.
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: 'rgba(180, 188, 200, 0.9)',
                mb: 4,
                maxWidth: '90%'
              }}
            >
              Descubra timbres prontos para show ou venda seus presets com identidade. Tudo
              organizado por estilo, equipamento e objetivo sonoro.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 5 }}>
              <Button
                variant="contained"
                size="large"
                href="#marketplace"
                sx={{
                  backgroundColor: '#c50912',
                  color: '#ffffff',
                  px: 4,
                  boxShadow: '0 12px 30px rgba(197, 9, 18, 0.35)',
                  '&:hover': {
                    backgroundColor: '#a40810',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Ver colecoes
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="#cursos"
                sx={{
                  borderColor: 'rgba(242, 244, 248, 0.4)',
                  color: '#f2f4f8',
                  px: 4,
                  '&:hover': {
                    borderColor: '#1f6ad6',
                    color: '#1f6ad6'
                  }
                }}
              >
                Ver cursos
              </Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {[
                { label: 'Presets ativos', value: '240+' },
                { label: 'Criadores', value: '68' },
                { label: 'Downloads seguros', value: '100%' }
              ].map((item) => (
                <Box key={item.label} className="hero-stat">
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1f6ad6' }}>
                    {item.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={6} className="reveal">
            <Box className="hero-showcase">
              <Box className="hero-disc" />
              <Box className="hero-panel">
                <Typography variant="overline" sx={{ color: 'rgba(180, 188, 200, 0.8)' }}>
                  Preset do momento
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: '#f2f4f8' }}>
                  Aurora Clean Pack
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(180, 188, 200, 0.85)', mt: 1 }}>
                  Bases limpas, ambiencia organica e resposta rapida para palco e estudio.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;