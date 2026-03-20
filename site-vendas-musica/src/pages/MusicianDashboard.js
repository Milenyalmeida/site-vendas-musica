import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './MusicianDashboard.css';
import { formatCurrency, apiRequest } from '../utils/api';
import { getAuthUser } from '../utils/auth';

const insights = [
  { label: 'Vendas na ultima semana', value: '23' },
  { label: 'Receita estimada', value: 'R$ 2.450' },
  { label: 'Downloads ativos', value: '87' },
  { label: 'Avaliacoes recebidas', value: '4.8 / 5' }
];

const highlights = [
  { title: 'Proximo destaque', desc: 'Seu pack Drive Fusion esta perto de virar trend no marketplace.' },
  { title: 'Checklist de qualidade', desc: 'Adicione fotos em alta resolucao para aumentar conversao.' },
  { title: 'Repasse pronto', desc: 'Saldo disponivel para saque em 3 dias.' }
];

const statusLabels = {
  published: 'Publicado',
  draft: 'Rascunho'
};

const statusColors = {
  Publicado: 'rgba(31, 106, 214, 0.25)',
  Rascunho: 'rgba(180, 188, 200, 0.2)'
};

const MusicianDashboard = () => {
  const profile = getAuthUser();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let canceled = false;

    const loadProducts = async () => {
      setLoadingProducts(true);
      setLoadError('');

      try {
        const data = await apiRequest('/products/admin/all');
        if (!canceled) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!canceled) {
          setLoadError(error.message || 'Nao foi possivel carregar seus produtos.');
        }
      } finally {
        if (!canceled) {
          setLoadingProducts(false);
        }
      }
    };

    loadProducts();

    return () => {
      canceled = true;
    };
  }, []);

  return (
    <Box className="page-musician" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} md={8}>
            <Box className="musician-hero soft-card" sx={{ p: { xs: 3, md: 5 }, height: '100%' }}>
              <Box className="musician-badge">
                <Typography variant="caption">Perfil verificado</Typography>
              </Box>
              <Typography variant="h2" sx={{ mb: 1, fontSize: { xs: '2.2rem', md: '3rem' } }}>
                Painel do musico
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
                Bem-vindo, {profile?.name || 'Musico'}! Organize produtos, ajuste precos e acompanhe cada venda.
              </Typography>
              <Box className="musician-hero-actions">
                <Button
                  variant="contained"
                  component={RouterLink}
                  to="/musico/novo"
                  sx={{ backgroundColor: '#c50912' }}
                >
                  Subir novo produto
                </Button>
                <Button variant="outlined" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                  Ver dicas de vendas
                </Button>
              </Box>
              <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
              <Box className="musician-profile">
                <Box className="profile-avatar">{profile?.name?.slice(0, 2).toUpperCase() || 'MS'}</Box>
                <Box>
                  <Typography variant="subtitle1">{profile?.name || 'Musico Independente'}</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.75)' }}>{profile?.email || 'musico@escobarstore.com'}</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box className="soft-card payout-card" sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
              <Typography variant="h6" sx={{ mb: 1 }}>Saldo disponivel</Typography>
              <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.4rem' } }}>
                R$ 3.840
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 3 }}>
                Proximo repasse em 3 dias. Atualize dados bancarios para liberar saque.
              </Typography>
              <Button variant="contained" sx={{ backgroundColor: '#1f6ad6', mb: 2 }}>
                Solicitar repasse
              </Button>
              <Button variant="text" sx={{ color: 'rgba(242, 244, 248, 0.8)' }}>
                Ver historico financeiro
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {insights.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.label}>
              <Box className="soft-card stat-card" sx={{ p: 3, height: '100%' }}>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 1 }}>{item.label}</Typography>
                <Typography variant="h5" sx={{ color: '#f2f4f8', fontWeight: 700 }}>{item.value}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {highlights.map((highlight) => (
            <Grid item xs={12} md={4} key={highlight.title}>
              <Box className="soft-card highlight-card" sx={{ p: 3, height: '100%' }}>
                <Typography variant="subtitle1" sx={{ mb: 1 }}>{highlight.title}</Typography>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)' }}>{highlight.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2rem' } }}>
            Seus produtos
          </Typography>
          <Button variant="text" component={RouterLink} to="/musico/novo" sx={{ color: '#f2f4f8' }}>
            Publicar novo
          </Button>
        </Box>

        {loadError ? (
          <Box className="soft-card" sx={{ p: 3, mb: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f28f8f' }}>{loadError}</Typography>
          </Box>
        ) : null}

        {loadingProducts ? (
          <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Carregando produtos...</Typography>
          </Box>
        ) : null}

        {!loadingProducts && products.length === 0 ? (
          <Box className="soft-card" sx={{ p: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
              Nenhum produto cadastrado ainda.
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
              Crie seu primeiro produto para aparecer no marketplace e vender pelo checkout.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/musico/novo" sx={{ backgroundColor: '#c50912' }}>
              Cadastrar produto
            </Button>
          </Box>
        ) : null}

        <Grid container spacing={3}>
          {products.map((product) => {
            const statusLabel = statusLabels[product.status] || 'Em analise';
            const imageUrl = product.images?.[0]?.url;

            return (
              <Grid item xs={12} md={4} key={product.id}>
                <Card className="soft-card musician-product" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <CardContent>
                    <Box
                      className="product-cover"
                      sx={
                        imageUrl
                          ? {
                              backgroundImage: `url(${imageUrl})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }
                          : undefined
                      }
                    >
                      {imageUrl ? '' : 'Imagem do produto'}
                    </Box>
                    <Chip
                      label={statusLabel}
                      size="small"
                      sx={{
                        mb: 2,
                        backgroundColor: statusColors[statusLabel] || 'rgba(31, 106, 214, 0.2)',
                        color: '#f2f4f8'
                      }}
                    />
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {product.title}
                    </Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 2 }}>
                      {product.category}
                    </Typography>
                    <Box className="musician-meta">
                      <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>{formatCurrency(product.price)}</Typography>
                      <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                        ID: {product.id.slice(0, 8)}...
                      </Typography>
                    </Box>
                  </CardContent>
                  <Box className="musician-actions">
                    {product.status === 'published' ? (
                      <Button variant="outlined" component={RouterLink} to={`/produto/${product.id}`} sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                        Ver pagina
                      </Button>
                    ) : (
                      <Typography sx={{ color: 'rgba(180, 188, 200, 0.75)' }}>
                        Produto em rascunho
                      </Typography>
                    )}
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default MusicianDashboard;
