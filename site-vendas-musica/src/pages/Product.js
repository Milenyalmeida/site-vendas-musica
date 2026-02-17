import React from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button, Chip, Grid } from '@mui/material';
import './Product.css';

const productData = {
  'aurora-clean': {
    title: 'Preset Aurora Clean',
    price: 'R$ 59',
    type: 'Preset',
    tag: 'Novo',
    desc: 'Clean encorpado, ambiencia organica e resposta dinamica para palco.'
  },
  'vintage-tour': {
    title: 'Pedalboard Vintage Tour',
    price: 'R$ 420',
    type: 'Pedalboard',
    tag: 'Destaque',
    desc: 'Setup completo com drive, mod e delay prontos para show.'
  }
};

const Product = () => {
  const { id } = useParams();
  const product = productData[id] || {
    title: 'Produto exclusivo',
    price: 'R$ 99',
    type: 'Preset',
    tag: 'Exclusivo',
    desc: 'Descricao completa do produto com foco no timbre e aplicacao.'
  };

  return (
    <Box className="page-product" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Button component={RouterLink} to="/marketplace" sx={{ color: '#f2f4f8', mb: 3 }}>
          Voltar ao marketplace
        </Button>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              className="product-media"
              sx={{
                height: 360,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.3) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(242, 244, 248, 0.75)'
              }}
            >
              Foto do produto
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Chip label={product.tag} sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
            <Typography
              variant="h2"
              sx={{
                color: '#f2f4f8',
                mb: 2,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                lineHeight: 1.15
              }}
            >
              {product.title}
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 2 }}>
              {product.desc}
            </Typography>
            <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mb: 3 }}>
              {product.price}
            </Typography>
            <Box className="product-actions" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                component={RouterLink}
                to="/carrinho"
                sx={{ backgroundColor: '#c50912', width: { xs: '100%', sm: 'auto' } }}
              >
                Adicionar ao carrinho
              </Button>
              <Button
                variant="outlined"
                component={RouterLink}
                to="/checkout"
                sx={{
                  borderColor: 'rgba(242, 244, 248, 0.35)',
                  color: '#f2f4f8',
                  width: { xs: '100%', sm: 'auto' }
                }}
              >
                Comprar agora
              </Button>
            </Box>
            <Box sx={{ mt: 4 }}>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                Criador: Escobar Store
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                Licenca digital com download imediato.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Product;
