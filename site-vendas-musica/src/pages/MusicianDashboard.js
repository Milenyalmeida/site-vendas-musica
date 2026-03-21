import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './MusicianDashboard.css';
import { formatCurrency, apiRequest } from '../utils/api';
import { getAuthUser } from '../utils/auth';

const statusLabels = {
  published: 'Publicado',
  draft: 'Rascunho'
};

const statusColors = {
  Publicado: 'rgba(31, 106, 214, 0.25)',
  Rascunho: 'rgba(180, 188, 200, 0.2)'
};

const getFriendlyErrorMessage = (error, fallbackMessage) => {
  const rawMessage = String(error?.message || '').trim();

  if (!rawMessage) {
    return fallbackMessage;
  }

  if (rawMessage.includes('<!DOCTYPE html>') || rawMessage.includes('Cannot GET')) {
    return fallbackMessage;
  }

  return rawMessage;
};

const getPlanPresentation = (profile) => {
  const planMap = {
    start: 'Start',
    platinium: 'Platinium',
    premium: 'Premium'
  };

  const cycleMap = {
    monthly: 'Mensal',
    annual: 'Anual'
  };

  const planKey = String(profile?.subscriptionPlan || 'none').toLowerCase();
  const cycleKey = String(profile?.subscriptionCycle || 'monthly').toLowerCase();
  const statusKey = String(profile?.subscriptionStatus || 'inactive').toLowerCase();

  if (statusKey !== 'active' || !planMap[planKey]) {
    return {
      label: 'Sem plano ativo',
      color: 'rgba(180, 188, 200, 0.2)'
    };
  }

  return {
    label: `Plano ${planMap[planKey]} - ${cycleMap[cycleKey] || 'Mensal'}`,
    color: 'rgba(31, 106, 214, 0.24)'
  };
};

const MusicianDashboard = () => {
  const profile = getAuthUser();
  const planPresentation = getPlanPresentation(profile);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [summaryError, setSummaryError] = useState('');
  const [deletingProductId, setDeletingProductId] = useState('');
  const [summary, setSummary] = useState({
    paidOrders: 0,
    soldUnits: 0,
    grossRevenue: 0,
    averageTicket: 0,
    pendingOrders: 0,
    pendingRevenue: 0,
    last7DaysSales: 0,
    last7DaysRevenue: 0,
    totalProducts: 0,
    publishedProducts: 0,
    draftProducts: 0
  });

  useEffect(() => {
    let canceled = false;

    const loadDashboard = async () => {
      setLoadingProducts(true);
      setLoadError('');
      setSummaryError('');

      try {
        const [productsResult, summaryResult] = await Promise.allSettled([
          apiRequest('/products/admin/all'),
          apiRequest('/orders/admin/summary')
        ]);

        if (!canceled) {
          if (productsResult.status === 'fulfilled') {
            setProducts(Array.isArray(productsResult.value) ? productsResult.value : []);
          } else {
            setLoadError(getFriendlyErrorMessage(productsResult.reason, 'Nao foi possivel carregar seus produtos.'));
          }

          if (summaryResult.status === 'fulfilled') {
            const summaryData = summaryResult.value;
            setSummary({
              paidOrders: Number(summaryData?.paidOrders || 0),
              soldUnits: Number(summaryData?.soldUnits || 0),
              grossRevenue: Number(summaryData?.grossRevenue || 0),
              averageTicket: Number(summaryData?.averageTicket || 0),
              pendingOrders: Number(summaryData?.pendingOrders || 0),
              pendingRevenue: Number(summaryData?.pendingRevenue || 0),
              last7DaysSales: Number(summaryData?.last7DaysSales || 0),
              last7DaysRevenue: Number(summaryData?.last7DaysRevenue || 0),
              totalProducts: Number(summaryData?.totalProducts || 0),
              publishedProducts: Number(summaryData?.publishedProducts || 0),
              draftProducts: Number(summaryData?.draftProducts || 0)
            });
          } else {
            setSummaryError(
              getFriendlyErrorMessage(summaryResult.reason, 'Indicadores de vendas indisponiveis no momento.')
            );
          }
        }
      } catch (error) {
        if (!canceled) {
          setLoadError(getFriendlyErrorMessage(error, 'Nao foi possivel carregar os dados do painel.'));
        }
      } finally {
        if (!canceled) {
          setLoadingProducts(false);
        }
      }
    };

    loadDashboard();

    return () => {
      canceled = true;
    };
  }, []);

  const insights = [
    { label: 'Vendas na ultima semana', value: String(summary.last7DaysSales) },
    { label: 'Receita na ultima semana', value: formatCurrency(summary.last7DaysRevenue) },
    { label: 'Itens vendidos', value: String(summary.soldUnits) },
    { label: 'Ticket medio', value: formatCurrency(summary.averageTicket) }
  ];

  const operationalHighlights = [
    { title: 'Pedidos pagos', desc: `${summary.paidOrders} pedidos aprovados.` },
    { title: 'Pedidos pendentes', desc: `${summary.pendingOrders} pedidos aguardando confirmacao.` },
    { title: 'Produtos ativos', desc: `${summary.publishedProducts} publicados de ${summary.totalProducts} cadastrados.` }
  ];

  const handleDeleteProduct = async (product) => {
    const productName = product?.title || 'este produto';
    const confirmed = window.confirm(`Deseja apagar ${productName}? Essa acao nao pode ser desfeita.`);

    if (!confirmed) {
      return;
    }

    setDeletingProductId(product.id);

    try {
      await apiRequest(`/products/${product.id}`, { method: 'DELETE' });
      setProducts((prev) => prev.filter((item) => item.id !== product.id));
    } catch (error) {
      setLoadError(getFriendlyErrorMessage(error, 'Nao foi possivel apagar o produto.'));
    } finally {
      setDeletingProductId('');
    }
  };

  return (
    <Box className="page-musician" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} md={8}>
            <Box className="musician-hero soft-card" sx={{ p: { xs: 3, md: 5 }, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.8, flexWrap: 'wrap' }}>
                <Box className="musician-badge" sx={{ mb: 0 }}>
                  <Typography variant="caption">Perfil verificado</Typography>
                </Box>
                <Chip
                  label={planPresentation.label}
                  size="small"
                  sx={{
                    backgroundColor: planPresentation.color,
                    color: '#f2f4f8',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    height: 34,
                    '& .MuiChip-label': {
                      px: 1.4,
                      fontWeight: 600
                    }
                  }}
                />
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
              <Typography variant="h6" sx={{ mb: 1 }}>Receita confirmada</Typography>
              <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.4rem' } }}>
                {formatCurrency(summary.grossRevenue)}
              </Typography>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 3 }}>
                Total vendido em pedidos pagos. Pendencias atuais: {formatCurrency(summary.pendingRevenue)}.
              </Typography>
              <Button variant="contained" sx={{ backgroundColor: '#1f6ad6', mb: 2 }}>
                Ver pedidos
              </Button>
              <Button variant="text" sx={{ color: 'rgba(242, 244, 248, 0.8)' }}>
                Produtos em rascunho: {summary.draftProducts}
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

        {summaryError ? (
          <Box className="soft-card" sx={{ p: 3, mb: 6, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f6c26f' }}>{summaryError}</Typography>
          </Box>
        ) : null}

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {operationalHighlights.map((highlight) => (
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
                    <Button
                      variant="contained"
                      component={RouterLink}
                      to={`/musico/novo?editar=${product.id}`}
                      sx={{ backgroundColor: '#1f6ad6' }}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="outlined"
                      onClick={() => handleDeleteProduct(product)}
                      disabled={deletingProductId === product.id}
                      sx={{ borderColor: 'rgba(197, 9, 18, 0.65)', color: '#f2f4f8' }}
                    >
                      {deletingProductId === product.id ? 'Apagando...' : 'Apagar'}
                    </Button>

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
