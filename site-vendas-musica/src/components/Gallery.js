import React, { useRef } from 'react';
import './Gallery.css';
import { 
  Container, 
  Typography, 
  IconButton,
  Card,
  CardContent,
  CardActions,
  Box,
  Button
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Gallery = () => {
  const carouselRef = useRef(null);
  const images = [
    {
      id: 1,
      title: 'Serie Aurora - Violao de palco',
      description: 'Tampo em spruce, acabamento acetinado e resposta brilhante para palco e estudio.',
      price: 'R$ 3.980',
      tag: 'Pronta entrega'
    },
    {
      id: 2,
      title: 'Serie Vinil - Baixo artesanal',
      description: 'Graves aveludados, captacao quente e ergonomia pensada por baixistas.',
      price: 'R$ 4.720',
      tag: 'Sob medida'
    },
    {
      id: 3,
      title: 'Serie Horizonte - Violino classico',
      description: 'Projecao limpa, corpo leve e verniz manual em camadas.',
      price: 'R$ 5.350',
      tag: 'Edicao especial'
    },
    {
      id: 4,
      title: 'Serie Raiz - Ukulele tenor',
      description: 'Madeira tropical selecionada e timbre doce para sets acusticos.',
      price: 'R$ 1.860',
      tag: 'Novo'
    }
  ];

  const handleScroll = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = direction === 'left' ? -380 : 380;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <Container 
      maxWidth="lg" 
      className="gallery-section"
      id="colecoes"
      sx={{ 
        py: 10,
        backgroundColor: 'transparent',
      }}
    >
      <Typography
        variant="h2"
        component="h2"
        gutterBottom
        align="center"
        sx={{ 
          mb: 2, 
          fontWeight: 700,
          color: '#f2f4f8',
        }}
      >
        Colecoes pensadas para o seu som
      </Typography>
      <Typography
        variant="body1"
        align="center"
        sx={{ color: 'rgba(180, 188, 200, 0.9)', maxWidth: 640, mx: 'auto', mb: 6 }}
      >
        Cada instrumento sai do atelier pronto para palco, estudio e estrada. Escolha uma serie ou peça um timbre exclusivo.
      </Typography>
      
      <Box className="carousel-shell">
        <Box className="carousel-controls">
          <IconButton
            className="carousel-control"
            aria-label="voltar"
            onClick={() => handleScroll('left')}
          >
            <ArrowBackIcon />
          </IconButton>
          <IconButton
            className="carousel-control"
            aria-label="avancar"
            onClick={() => handleScroll('right')}
          >
            <ArrowForwardIcon />
          </IconButton>
        </Box>

        <Box className="carousel-track" ref={carouselRef}>
          {images.map((image) => (
            <Box key={image.id} className="carousel-item">
              <Card className="soft-card" sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                transition: 'all 0.35s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 20px 50px rgba(5, 7, 11, 0.5)',
                  borderColor: 'rgba(197, 9, 18, 0.45)'
                }
              }}>
                <Box
                  sx={{
                    height: 210,
                    background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.25) 0%, rgba(197, 9, 18, 0.35) 100%)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      backgroundColor: 'rgba(5, 7, 11, 0.85)',
                      color: '#f2f4f8',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.05em'
                    }}
                  >
                    {image.tag}
                  </Box>
                </Box>
                <CardContent sx={{ 
                  flexGrow: 1,
                  p: 3,
                }}>
                  <Typography 
                    gutterBottom 
                    variant="h5" 
                    component="h3"
                    sx={{ 
                      color: '#f2f4f8',
                      fontWeight: 700,
                      fontSize: '1.35rem',
                      mb: 1.5,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '3.4em'
                    }}
                  >
                    {image.title}
                  </Typography>
                  <Typography 
                    sx={{ 
                      color: 'rgba(180, 188, 200, 0.9)',
                      lineHeight: 1.6,
                      fontSize: '0.98rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '4.8em'
                    }}
                  >
                    {image.description}
                  </Typography>
                  <Typography sx={{ mt: 2, fontWeight: 700, color: '#1f6ad6' }}>
                    {image.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 3, pb: 3 }}>
                  <Button variant="outlined" sx={{ borderColor: 'rgba(242, 244, 248, 0.3)', color: '#f2f4f8' }}>
                    Ver detalhes
                  </Button>
                  <Button variant="text" sx={{ color: '#c50912', fontWeight: 600 }}>
                    Falar com luthier
                  </Button>
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default Gallery;