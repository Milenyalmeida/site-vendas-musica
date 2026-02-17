import React, { useState } from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Card, CardContent, Divider, Chip } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('pix');

  return (
    <Box className="page-checkout" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h2"
            sx={{
              color: '#f2f4f8',
              fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
              lineHeight: 1.15
            }}
          >
            Checkout
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
            Escolha o metodo de pagamento e finalize seu pedido.
          </Typography>
        </Box>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <CardContent>
                <Typography sx={{ color: '#f2f4f8', mb: 2 }}>Dados do comprador</Typography>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  <TextField placeholder="Nome completo" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                  <TextField placeholder="Email" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                  <TextField placeholder="Telefone" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                </Box>
                <Typography sx={{ color: '#f2f4f8', mt: 4, mb: 2 }}>Metodo de pagamento</Typography>
                <Box className="payment-toggle" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                  <Button
                    variant={paymentMethod === 'pix' ? 'contained' : 'outlined'}
                    onClick={() => setPaymentMethod('pix')}
                    sx={{
                      backgroundColor: paymentMethod === 'pix' ? '#c50912' : 'transparent',
                      borderColor: 'rgba(242, 244, 248, 0.35)',
                      color: '#f2f4f8'
                    }}
                  >
                    Pix
                  </Button>
                  <Button
                    variant={paymentMethod === 'card' ? 'contained' : 'outlined'}
                    onClick={() => setPaymentMethod('card')}
                    sx={{
                      backgroundColor: paymentMethod === 'card' ? '#c50912' : 'transparent',
                      borderColor: 'rgba(242, 244, 248, 0.35)',
                      color: '#f2f4f8'
                    }}
                  >
                    Cartao (debito/credito)
                  </Button>
                </Box>

                {paymentMethod === 'pix' && (
                  <Box sx={{
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 2,
                    p: 3,
                    backgroundColor: 'rgba(255, 255, 255, 0.03)'
                  }}>
                    <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
                      Pague com Pix
                    </Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 2 }}>
                      Gere o QR Code e finalize em poucos segundos. A liberacao e imediata.
                    </Typography>
                    <Box
                      sx={{
                        height: 140,
                        borderRadius: 2,
                        border: '1px dashed rgba(255, 255, 255, 0.18)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'rgba(242, 244, 248, 0.6)',
                        fontSize: '0.9rem'
                      }}
                    >
                      QR Code Pix
                    </Box>
                    <Button
                      variant="contained"
                      component={RouterLink}
                      to="/pedido/sucesso"
                      sx={{ backgroundColor: '#c50912', mt: 3 }}
                    >
                      Gerar Pix e finalizar
                    </Button>
                  </Box>
                )}

                {paymentMethod === 'card' && (
                  <Box sx={{ display: 'grid', gap: 2 }}>
                    <TextField placeholder="Numero do cartao" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                    <TextField placeholder="Nome impresso" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                    <Box sx={{ display: { xs: 'grid', sm: 'flex' }, gap: 2 }}>
                      <TextField placeholder="Validade" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                      <TextField placeholder="CVV" fullWidth size="small" InputProps={{ sx: { color: '#f2f4f8' } }} />
                    </Box>
                    <Button
                      variant="contained"
                      component={RouterLink}
                      to="/pedido/sucesso"
                      sx={{ backgroundColor: '#c50912', mt: 1 }}
                    >
                      Finalizar pagamento
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={5}>
            <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <CardContent>
                <Typography sx={{ color: '#f2f4f8', mb: 2, fontWeight: 600 }}>Resumo</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Preset Aurora Clean</Typography>
                  <Typography sx={{ color: '#f2f4f8' }}>R$ 59</Typography>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Subtotal</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 59</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Taxas</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Cupom</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0</Typography>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#f2f4f8', fontWeight: 600 }}>Total</Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>R$ 59</Typography>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Chip label="Download imediato" size="small" sx={{ backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8', mr: 1 }} />
                  <Chip label="Pagamento seguro" size="small" sx={{ backgroundColor: 'rgba(197, 9, 18, 0.2)', color: '#f2f4f8' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Checkout;
