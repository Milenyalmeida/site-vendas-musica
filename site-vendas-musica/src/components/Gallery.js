import React from 'react';
import './Gallery.css';
import { 
  Container, 
  Typography, 
  Grid,
  Card,
  CardContent,
  Box
} from '@mui/material';

const Gallery = () => {
  const images = [
    {
      id: 1,
      title: "Close-up de Instrumento de Cordas",
      description: "Detalhes intrincados de um violão ou alaúde, mostrando a qualidade do artesanato.",
    },
    {
      id: 2,
      title: "Prateleira de Instrumentos Rústica",
      description: "Prateleira de madeira rústica repleta de vários instrumentos musicais e acessórios.",
    },
  ];

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        py: 8,
        backgroundColor: 'transparent',
      }}
    >
      <Typography
        variant="h2"
        component="h2"
        gutterBottom
        align="center"
        sx={{ 
          mb: 6, 
          fontWeight: 'bold',
          color: '#ffffff',
        }}
      >
        Nossas Criações
      </Typography>
      
      <Grid container spacing={4}>
        {images.map((image) => (
          <Grid item xs={12} md={6} key={image.id}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
                borderColor: '#ff3d00',
              }
            }}>
              <Box
                sx={{
                  pt: '75%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              />
              <CardContent sx={{ 
                flexGrow: 1,
                p: 3,
              }}>
                <Typography 
                  gutterBottom 
                  variant="h5" 
                  component="h3"
                  sx={{ 
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '1.3rem',
                    mb: 2
                  }}
                >
                  {image.title}
                </Typography>
                <Typography 
                  sx={{ 
                    color: 'rgba(255, 255, 255, 0.7)',
                    lineHeight: 1.6,
                    fontSize: '0.95rem'
                  }}
                >
                  {image.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Gallery;