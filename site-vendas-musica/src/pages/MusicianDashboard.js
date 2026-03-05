import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './MusicianDashboard.css';
import { getMusicianProfile } from '../utils/musicianAuth';

const productCards = [
  {
    id: 'aurora-clean',
    title: 'Preset Aurora Clean',
    type: 'Preset',
    price: 'R$ 59',
    status: 'Publicado',
    revenue: 'R$ 1.320'
  },
  {
    id: 'drive-fusion',
    title: 'Pack Drive Fusion',
    type: 'Pack',
    price: 'R$ 89',
    status: 'Em analise',
    revenue: 'R$ 580'
  },
  {
    id: 'rig-pro',
    title: 'Pedalboard Rig Pro',
    type: 'Pedalboard',
    price: 'R$ 560',
    status: 'Rascunho',
    revenue: 'R$ 0'
  }
];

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

const statusColors = {
  Publicado: 'rgba(31, 106, 214, 0.25)',
  'Em analise': 'rgba(197, 9, 18, 0.25)',
  Rascunho: 'rgba(180, 188, 200, 0.2)'
};

const MusicianDashboard = () => {
  const profile = getMusicianProfile();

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
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.75)' }}>{profile?.handle || '@palco.session'}</Typography>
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
          <Button variant="text" sx={{ color: '#f2f4f8' }}>
            Filtrar por status
          </Button>
        </Box>

        <Grid container spacing={3}>
          {productCards.map((product) => (
            <Grid item xs={12} md={4} key={product.id}>
              <Card className="soft-card musician-product" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <CardContent>
                  <Box className="product-cover">Imagem do produto</Box>
                  <Chip
                    label={product.status}
                    size="small"
                    sx={{
                      mb: 2,
                      backgroundColor: statusColors[product.status] || 'rgba(31, 106, 214, 0.2)',
                      color: '#f2f4f8'
                    }}
                  />
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {product.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 2 }}>
                    {product.type}
                  </Typography>
                  <Box className="musician-meta">
                    <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>{product.price}</Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>{product.revenue} no mes</Typography>
                  </Box>
                </CardContent>
                <Box className="musician-actions">
                  <Button variant="contained" sx={{ backgroundColor: '#1f6ad6' }}>
                    Editar
                  </Button>
                  <Button variant="outlined" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                    Ver pagina
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default MusicianDashboard;
