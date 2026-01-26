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
      sx={{
        backgroundColor: 'transparent',
        py: { xs: 4, md: 8 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>

            {/* Subtítulo com mais espaço acima */}
            <Typography
              variant="h2"
              component="h2"
              gutterBottom
              sx={{ 
                mb: 5,
                color: '#e0e1dd',
                lineHeight: 1.6,
                maxWidth: '90%',
                fontSize: { xs: '2rem', md: '3rem' },
                mt: 8, // Adicionado para mais espaço acima
                fontWeight: 'bold'
              }}
            >
              Instrumentos Musicais Artesanais de Alta Qualidade
            </Typography>
            
            <Typography
              variant="h5"
              paragraph
              sx={{ 
                mb: 5,
                color: '#e0e1dd',
                lineHeight: 1.6,
                maxWidth: '90%',
                fontSize: { xs: '1.2rem', md: '1.5rem' },
              }}
            >
              Desenvolvidos com paixão e precisão para músicos que exigem o melhor do seu equipamento.
            </Typography>
            
            <Button
              variant="contained"
              size="large"
              sx={{
                background: '#ff3d00',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                px: 6,
                py: 1.5,
                borderRadius: '4px',
                textTransform: 'uppercase',
                boxShadow: '0 4px 15px rgba(255, 61, 0, 0.3)',
                '&:hover': {
                  background: '#ff5722',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(255, 61, 0, 0.4)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Ver Produtos
            </Button>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: '100%',
                height: { xs: 250, md: 350 },
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              }}
            >
              <Typography 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  p: 3,
                }}
              >
                Imagem do instrumento principal
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;