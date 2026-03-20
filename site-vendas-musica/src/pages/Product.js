import React, { useEffect, useState } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Button, Chip, Grid } from '@mui/material';
import './Product.css';
import { apiRequest, formatCurrency } from '../utils/api';
import { addToCart } from '../utils/cart';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let canceled = false;

    const loadProduct = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await apiRequest(`/products/${id}`);
        if (!canceled) {
          setProduct(data);
        }
      } catch (requestError) {
        if (!canceled) {
          setError(requestError.message || 'Nao foi possivel carregar o produto.');
          setProduct(null);
        }
      } finally {
        if (!canceled) {
          setLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      canceled = true;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, 1);
    navigate('/carrinho');
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, 1);
    navigate('/checkout');
  };

  return (
    <Box className="page-product" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Button component={RouterLink} to="/marketplace" sx={{ color: '#f2f4f8', mb: 3 }}>
          Voltar ao marketplace
        </Button>

        {loading ? (
          <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>Carregando produto...</Typography>
          </Box>
        ) : null}

        {error ? (
          <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f28f8f', mb: 2 }}>{error}</Typography>
            <Button component={RouterLink} to="/marketplace" variant="contained" sx={{ backgroundColor: '#c50912' }}>
              Ver outros produtos
            </Button>
          </Box>
        ) : null}

        {!loading && !error && product ? (
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box
                className="product-media"
                sx={
                  product.images?.[0]?.url
                    ? {
                        height: 360,
                        borderRadius: 3,
                        backgroundImage: `url(${product.images[0].url})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }
                    : {
                        height: 360,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.3) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'rgba(242, 244, 248, 0.75)'
                      }
                }
              >
                {product.images?.[0]?.url ? '' : 'Foto do produto'}
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Chip label={product.category || 'Produto'} sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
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
                {product.description}
              </Typography>
              <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mb: 3 }}>
                {formatCurrency(product.price)}
              </Typography>
              <Box className="product-actions" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  onClick={handleAddToCart}
                  sx={{ backgroundColor: '#c50912', width: { xs: '100%', sm: 'auto' } }}
                >
                  Adicionar ao carrinho
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleBuyNow}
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
                  Criador: {product.owner?.name || 'Escobar Store'}
                </Typography>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                  Licenca digital com download imediato.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        ) : null}
      </Container>
    </Box>
  );
};

export default Product;
