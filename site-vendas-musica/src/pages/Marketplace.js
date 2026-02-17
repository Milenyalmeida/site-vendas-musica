import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './Marketplace.css';

const products = [
  { id: 'aurora-clean', title: 'Preset Aurora Clean', type: 'Preset', price: 'R$ 59', tag: 'Novo' },
  { id: 'vintage-tour', title: 'Pedalboard Vintage Tour', type: 'Pedalboard', price: 'R$ 420', tag: 'Destaque' },
  { id: 'drive-fusion', title: 'Pack Drive Fusion', type: 'Pack', price: 'R$ 89', tag: 'Mais vendido' },
  { id: 'synth-wave', title: 'Preset Synth Wave', type: 'Preset', price: 'R$ 69', tag: 'Exclusivo' },
  { id: 'ambient-dawn', title: 'Preset Ambient Dawn', type: 'Preset', price: 'R$ 79', tag: 'Atmosferico' },
  { id: 'rig-pro', title: 'Pedalboard Rig Pro', type: 'Pedalboard', price: 'R$ 560', tag: 'Pro' }
];

const Marketplace = () => {
  return (
    <Box className="page-marketplace" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            className="page-title"
            sx={{
              color: '#f2f4f8',
              mb: 2,
              fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
              lineHeight: 1.15
            }}
          >
            Marketplace de Presets e Pedalboards
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>
            Explore timbres prontos, packs e setups completos. Baixe na hora e leve seu som para o palco.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card className="soft-card" sx={{ height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <Box
                  sx={{
                    height: 200,
                    background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.28) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(242, 244, 248, 0.75)',
                    fontSize: '0.9rem'
                  }}
                >
                  Foto do produto
                </Box>
                <CardContent>
                  <Chip label={product.tag} size="small" sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
                  <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                    {product.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                    {product.type}
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>
                    {product.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    component={RouterLink}
                    to={`/produto/${product.id}`}
                    sx={{ backgroundColor: '#c50912', width: { xs: '100%', sm: 'auto' } }}
                  >
                    Ver detalhes
                  </Button>
                  <Button
                    variant="text"
                    component={RouterLink}
                    to="/carrinho"
                    sx={{ color: '#f2f4f8', width: { xs: '100%', sm: 'auto' } }}
                  >
                    Adicionar ao carrinho
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Marketplace;
