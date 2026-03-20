import React, { useEffect, useMemo, useState } from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Divider, Chip } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Link as RouterLink } from 'react-router-dom';
import './Cart.css';
import {
  getCartItems,
  removeFromCart,
  updateCartQuantity,
  subscribeCartChanges
} from '../utils/cart';
import { formatCurrency } from '../utils/api';

const Cart = () => {
  const [items, setItems] = useState(getCartItems());

  useEffect(() => {
    setItems(getCartItems());
    return subscribeCartChanges((nextItems) => setItems(nextItems));
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0),
    [items]
  );

  const handleIncrease = (item) => {
    updateCartQuantity(item.productId, Number(item.quantity || 1) + 1);
  };

  const handleDecrease = (item) => {
    const nextValue = Math.max(Number(item.quantity || 1) - 1, 1);
    updateCartQuantity(item.productId, nextValue);
  };

  return (
    <Box className="page-cart" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box
          className="cart-header"
          sx={{
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 },
            mb: 4
          }}
        >
          <Box>
            <Typography
              variant="h2"
              sx={{
                color: '#f2f4f8',
                fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
                lineHeight: 1.15
              }}
            >
              Seu carrinho
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
              Revise seus itens antes de finalizar o pagamento.
            </Typography>
          </Box>
          <Button variant="text" component={RouterLink} to="/marketplace" sx={{ color: '#f2f4f8' }}>
            Continuar comprando
          </Button>
        </Box>

        {items.length === 0 ? (
          <Box className="soft-card" sx={{ p: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
              Seu carrinho esta vazio.
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
              Adicione um produto no marketplace para iniciar o checkout com Mercado Pago.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/marketplace" sx={{ backgroundColor: '#c50912' }}>
              Ir para o marketplace
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography sx={{ color: '#f2f4f8', fontWeight: 600 }}>Itens selecionados</Typography>
                    <Chip
                      label={`${items.length} item${items.length > 1 ? 's' : ''}`}
                      size="small"
                      sx={{ backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }}
                    />
                  </Box>
                  <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 3 }} />

                  {items.map((item, index) => (
                    <Box key={item.productId}>
                      <Box
                        sx={{
                          display: 'flex',
                          gap: 3,
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          flexDirection: { xs: 'column', sm: 'row' }
                        }}
                      >
                        <Box
                          sx={
                            item.imageUrl
                              ? {
                                  width: { xs: '100%', sm: 120 },
                                  height: { xs: 160, sm: 90 },
                                  borderRadius: 2,
                                  backgroundImage: `url(${item.imageUrl})`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center'
                                }
                              : {
                                  width: { xs: '100%', sm: 120 },
                                  height: { xs: 160, sm: 90 },
                                  borderRadius: 2,
                                  background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.25) 0%, rgba(197, 9, 18, 0.25) 100%)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'rgba(242, 244, 248, 0.75)',
                                  fontSize: '0.8rem'
                                }
                          }
                        >
                          {item.imageUrl ? '' : 'Produto'}
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ color: '#f2f4f8', mb: 1, fontWeight: 600 }}>
                            {item.title}
                          </Typography>
                          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 1 }}>
                            Licenca digital • Download imediato
                          </Typography>
                          <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                            Criador: {item.ownerName || 'Escobar Store'}
                          </Typography>
                          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Button
                              variant="outlined"
                              size="small"
                              onClick={() => handleDecrease(item)}
                              sx={{ borderColor: 'rgba(255, 255, 255, 0.25)', color: '#f2f4f8', minWidth: 36 }}
                            >
                              -
                            </Button>
                            <Typography sx={{ color: '#f2f4f8', minWidth: 18, textAlign: 'center' }}>
                              {item.quantity}
                            </Typography>
                            <Button
                              variant="outlined"
                              size="small"
                              onClick={() => handleIncrease(item)}
                              sx={{ borderColor: 'rgba(255, 255, 255, 0.25)', color: '#f2f4f8', minWidth: 36 }}
                            >
                              +
                            </Button>
                          </Box>
                        </Box>
                        <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                          <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>
                            {formatCurrency(Number(item.price) * Number(item.quantity || 1))}
                          </Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteOutlineIcon />}
                            onClick={() => removeFromCart(item.productId)}
                            sx={{
                              color: 'rgba(180, 188, 200, 0.85)',
                              borderColor: 'rgba(255, 255, 255, 0.2)'
                            }}
                          >
                            Remover do carrinho
                          </Button>
                        </Box>
                      </Box>

                      {index < items.length - 1 ? (
                        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', my: 3 }} />
                      ) : null}
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card className="soft-card" sx={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <CardContent>
                  <Typography sx={{ color: '#f2f4f8', mb: 2, fontWeight: 600 }}>Resumo do pedido</Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Subtotal</Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>{formatCurrency(subtotal)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Descontos</Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0,00</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Taxas</Typography>
                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>R$ 0,00</Typography>
                  </Box>
                  <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography sx={{ color: '#f2f4f8', fontWeight: 600 }}>Total</Typography>
                    <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>{formatCurrency(subtotal)}</Typography>
                  </Box>
                  <Button
                    fullWidth
                    variant="contained"
                    component={RouterLink}
                    to="/checkout"
                    sx={{ backgroundColor: '#c50912' }}
                  >
                    Ir para pagamento
                  </Button>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)', mt: 2, fontSize: '0.85rem' }}>
                    Pagamento seguro com Mercado Pago.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Cart;
