import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import './Marketplace.css';
import { apiRequest, formatCurrency } from '../utils/api';
import { addToCart } from '../utils/cart';

const Marketplace = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let canceled = false;

    const loadProducts = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await apiRequest('/products');
        if (!canceled) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (requestError) {
        if (!canceled) {
          setError(requestError.message || 'Nao foi possivel carregar produtos.');
        }
      } finally {
        if (!canceled) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      canceled = true;
    };
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    navigate('/carrinho');
  };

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

        {error ? (
          <Box className="soft-card" sx={{ p: 3, mb: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f28f8f' }}>{error}</Typography>
          </Box>
        ) : null}

        {loading ? (
          <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>Carregando produtos...</Typography>
          </Box>
        ) : null}

        {!loading && products.length === 0 ? (
          <Box className="soft-card" sx={{ p: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
              Ainda nao ha produtos publicados.
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
              Assim que um musico publicar, eles aparecerao aqui automaticamente.
            </Typography>
          </Box>
        ) : null}

        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card className="soft-card" sx={{ height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <Box
                  sx={
                    product.images?.[0]?.url
                      ? {
                          height: 200,
                          backgroundImage: `url(${product.images[0].url})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }
                      : {
                          height: 200,
                          background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.28) 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'rgba(242, 244, 248, 0.75)',
                          fontSize: '0.9rem'
                        }
                  }
                >
                  {product.images?.[0]?.url ? '' : 'Foto do produto'}
                </Box>
                <CardContent>
                  <Chip label={product.category || 'Produto'} size="small" sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
                  <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                    {product.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                    {product.owner?.name || 'Escobar Store'}
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>
                    {formatCurrency(product.price)}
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
                    onClick={() => handleAddToCart(product)}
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
