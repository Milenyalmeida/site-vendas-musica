import React, { useState } from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Card, CardContent, Divider, Chip } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import './Checkout.css';
import { apiRequest, formatCurrency } from '../utils/api';
import { getCartItems, getCartTotal } from '../utils/cart';
import { getAuthToken } from '../utils/auth';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const cartItems = getCartItems();
  const total = getCartTotal();
  const paymentStatus = new URLSearchParams(location.search).get('status');

  const statusMessage =
    paymentStatus === 'pending'
      ? 'Seu pagamento esta pendente. Assim que for confirmado, o pedido sera liberado.'
      : paymentStatus === 'failure'
      ? 'Nao foi possivel concluir o pagamento. Revise os dados e tente novamente.'
      : '';

  const handleCheckout = async () => {
    setError('');

    if (!getAuthToken()) {
      navigate('/login');
      return;
    }

    if (!cartItems.length) {
      setError('Seu carrinho esta vazio.');
      return;
    }

    if (!fullName.trim() || !email.trim()) {
      setError('Informe pelo menos nome e email para continuar.');
      return;
    }

    setBusy(true);

    try {
      const payload = {
        items: cartItems.map((item) => ({
          productId: item.productId,
          quantity: Number(item.quantity || 1)
        })),
        buyer: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim()
        },
        paymentMethod
      };

      const data = await apiRequest('/orders/checkout', {
        method: 'POST',
        body: payload
      });

      if (!data?.checkoutUrl) {
        throw new Error('Checkout indisponivel no momento.');
      }

      window.location.assign(data.checkoutUrl);
    } catch (requestError) {
      if (requestError.status === 401) {
        navigate('/login');
        return;
      }

      const message = requestError.message || 'Nao foi possivel iniciar o pagamento.';

      if (message.toLowerCase().includes('mercado pago nao configurado')) {
        setError('Mercado Pago nao configurado no backend. Defina MP_ACCESS_TOKEN no backend/.env e rode: docker compose up -d --build backend');
      } else {
        setError(message);
      }

      setBusy(false);
    }
  };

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
            Confirme seus dados para gerar o pagamento com Mercado Pago.
          </Typography>
          {statusMessage ? <Typography sx={{ color: '#f5c36b', mt: 2 }}>{statusMessage}</Typography> : null}
        </Box>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <CardContent>
                <Typography sx={{ color: '#f2f4f8', mb: 2 }}>Dados do comprador</Typography>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  <TextField
                    placeholder="Nome completo"
                    fullWidth
                    size="small"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    InputProps={{ sx: { color: '#f2f4f8' } }}
                  />
                  <TextField
                    placeholder="Email"
                    fullWidth
                    size="small"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    InputProps={{ sx: { color: '#f2f4f8' } }}
                  />
                  <TextField
                    placeholder="Telefone"
                    fullWidth
                    size="small"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    InputProps={{ sx: { color: '#f2f4f8' } }}
                  />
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

                <Box
                  sx={{
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 2,
                    p: 3,
                    backgroundColor: 'rgba(255, 255, 255, 0.03)'
                  }}
                >
                  <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
                    Pagamento com Mercado Pago
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 2 }}>
                    Ao clicar em finalizar, voce sera redirecionado para o checkout oficial e seguro do Mercado Pago.
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={handleCheckout}
                    disabled={busy}
                    sx={{ backgroundColor: '#c50912', mt: 1 }}
                  >
                    {busy ? 'Gerando pagamento...' : 'Finalizar no Mercado Pago'}
                  </Button>
                  {!getAuthToken() ? (
                    <Typography sx={{ color: '#f5c36b', mt: 2 }}>
                      Voce precisa estar logado para continuar.
                    </Typography>
                  ) : null}
                  {error ? <Typography sx={{ color: '#f28f8f', mt: 2 }}>{error}</Typography> : null}
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={5}>
            <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <CardContent>
                <Typography sx={{ color: '#f2f4f8', mb: 2, fontWeight: 600 }}>Resumo</Typography>
                {cartItems.map((item) => (
                  <Box key={item.productId} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                      {item.title} x{item.quantity}
                    </Typography>
                    <Typography sx={{ color: '#f2f4f8' }}>
                      {formatCurrency(Number(item.price) * Number(item.quantity || 1))}
                    </Typography>
                  </Box>
                ))}

                {cartItems.length === 0 ? (
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                    Nenhum item no carrinho.
                  </Typography>
                ) : null}

                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Subtotal</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>{formatCurrency(total)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Taxas</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0,00</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Cupom</Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0,00</Typography>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#f2f4f8', fontWeight: 600 }}>Total</Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>{formatCurrency(total)}</Typography>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Chip label="Download imediato" size="small" sx={{ backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8', mr: 1 }} />
                  <Chip label="Pagamento seguro" size="small" sx={{ backgroundColor: 'rgba(197, 9, 18, 0.2)', color: '#f2f4f8' }} />
                </Box>
                <Button component={RouterLink} to="/carrinho" variant="text" sx={{ color: '#f2f4f8', mt: 2 }}>
                  Voltar ao carrinho
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Checkout;
