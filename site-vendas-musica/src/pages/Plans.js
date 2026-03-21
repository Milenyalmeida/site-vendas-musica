import React, { useMemo, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, ToggleButton, ToggleButtonGroup, Chip, TextField } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { apiRequest, formatCurrency } from '../utils/api';
import { getAuthToken } from '../utils/auth';
import './Plans.css';

const planDefinitions = [
  {
    id: 'start',
    name: 'Start',
    monthly: 49,
    annual: 490,
    badge: 'Para iniciar',
    description: 'Ideal para quem esta publicando os primeiros produtos e quer validar audiencia.',
    features: ['Ate 8 produtos ativos', 'Taxa padrao de marketplace', 'Painel de vendas essencial', 'Suporte por email']
  },
  {
    id: 'platinium',
    name: 'Platinium',
    monthly: 99,
    annual: 990,
    badge: 'Mais escolhido',
    description: 'Plano equilibrado para escalar catalogo, melhorar conversao e vender com consistencia.',
    features: ['Ate 30 produtos ativos', 'Destaque em campanhas internas', 'Relatorios avancados de vendas', 'Suporte prioritario']
  },
  {
    id: 'premium',
    name: 'Premium',
    monthly: 179,
    annual: 1790,
    badge: 'Performance maxima',
    description: 'Para criadores com operacao madura e foco em volume, recorrencia e marca.',
    features: ['Produtos ilimitados', 'Curadoria para vitrine principal', 'Consultoria bimestral de conversao', 'Suporte dedicado']
  }
];

const Plans = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [busyPlanId, setBusyPlanId] = useState('');
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState({
    customerName: '',
    customerDocument: '',
    customerPhone: ''
  });

  const plans = useMemo(
    () =>
      planDefinitions.map((plan) => ({
        ...plan,
        price: billingCycle === 'annual' ? plan.annual : plan.monthly
      })),
    [billingCycle]
  );

  const paymentStatus = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('payment') || '';
  }, [location.search]);

  const handleSubscribe = async (planId) => {
    setFeedback('');

    const authToken = getAuthToken();
    if (!authToken) {
      navigate(`/login?plan=${planId}&cycle=${billingCycle}`);
      return;
    }

    const customerName = form.customerName.trim();
    const customerDocument = form.customerDocument.trim();
    const customerPhone = form.customerPhone.trim();

    if (!customerName || customerDocument.length < 11 || customerPhone.length < 10) {
      setFeedback('Preencha nome, CPF e telefone para continuar com a assinatura.');
      return;
    }

    setBusyPlanId(planId);

    try {
      const payload = await apiRequest('/subscriptions/checkout', {
        method: 'POST',
        body: {
          planId,
          billingCycle,
          customerName,
          customerDocument,
          customerPhone
        }
      });

      if (payload?.checkoutUrl) {
        window.location.href = payload.checkoutUrl;
        return;
      }

      setFeedback('Nao foi possivel obter o link de pagamento.');
    } catch (error) {
      setFeedback(error.message || 'Nao foi possivel ativar o plano agora.');
    } finally {
      setBusyPlanId('');
    }
  };

  return (
    <Box className="page-plans" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box className="soft-card" sx={{ p: { xs: 3, md: 5 }, mb: 5, border: '1px solid rgba(255, 255, 255, 0.08)', background: 'linear-gradient(165deg, rgba(31, 106, 214, 0.15), rgba(9, 13, 20, 0.96))' }}>
          <Typography variant="overline" sx={{ letterSpacing: '0.12em', color: 'rgba(180, 188, 200, 0.8)' }}>
            Assinaturas para anunciar
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontSize: { xs: '2rem', md: '2.8rem' } }}>
            Escolha o plano ideal para vender no ArtemusX
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.88)', maxWidth: 780, mb: 3 }}>
            Compare Start, Platinium e Premium com cobranca mensal ou anual. Nos planos anuais, o valor equivale a 10 meses no total.
          </Typography>

          {paymentStatus === 'success' ? (
            <Typography sx={{ color: '#9be5bc', mb: 2 }}>
              Pagamento aprovado. Sua assinatura sera ativada automaticamente em instantes.
            </Typography>
          ) : null}

          {paymentStatus === 'pending' ? (
            <Typography sx={{ color: '#f6c26f', mb: 2 }}>
              Pagamento pendente. Assim que o pagamento for confirmado, seu plano sera ativado.
            </Typography>
          ) : null}

          {paymentStatus === 'failure' ? (
            <Typography sx={{ color: '#f28f8f', mb: 2 }}>
              Pagamento nao concluido. Tente novamente.
            </Typography>
          ) : null}

          {feedback ? (
            <Typography sx={{ color: feedback.includes('sucesso') ? '#9be5bc' : '#f28f8f', mb: 2 }}>
              {feedback}
            </Typography>
          ) : null}

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Nome completo"
                placeholder="Nome do responsavel pela assinatura"
                value={form.customerName}
                onChange={(event) => setForm((prev) => ({ ...prev, customerName: event.target.value }))}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="CPF"
                placeholder="Somente numeros"
                value={form.customerDocument}
                onChange={(event) => setForm((prev) => ({ ...prev, customerDocument: event.target.value }))}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Telefone"
                placeholder="DDD + numero"
                value={form.customerPhone}
                onChange={(event) => setForm((prev) => ({ ...prev, customerPhone: event.target.value }))}
              />
            </Grid>
          </Grid>

          <ToggleButtonGroup
            value={billingCycle}
            exclusive
            onChange={(_event, nextValue) => {
              if (nextValue) setBillingCycle(nextValue);
            }}
            sx={{
              backgroundColor: 'rgba(10, 16, 24, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 999,
              p: 0.5,
              '& .MuiToggleButton-root': {
                color: '#f2f4f8',
                border: 'none',
                borderRadius: 999,
                px: 2.2,
                py: 0.7,
                textTransform: 'none'
              },
              '& .Mui-selected': {
                backgroundColor: '#1f6ad6 !important'
              }
            }}
          >
            <ToggleButton value="monthly">Mensal</ToggleButton>
            <ToggleButton value="annual">Anual (2 meses gratis)</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Grid container spacing={3}>
          {plans.map((plan) => {
            const isFeatured = plan.id === 'platinium';
            return (
              <Grid item xs={12} md={4} key={plan.id}>
                <Card
                  className="soft-card"
                  sx={{
                    height: '100%',
                    border: isFeatured
                      ? '1px solid rgba(31, 106, 214, 0.75)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    background: isFeatured
                      ? 'linear-gradient(165deg, rgba(31, 106, 214, 0.2), rgba(8, 12, 18, 0.95))'
                      : 'rgba(10, 16, 24, 0.86)',
                    boxShadow: isFeatured ? '0 18px 40px rgba(31, 106, 214, 0.18)' : 'none'
                  }}
                >
                  <CardContent sx={{ p: 3.2, display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5 }}>
                      <Typography variant="h4" sx={{ fontSize: { xs: '1.7rem', md: '2rem' } }}>
                        {plan.name}
                      </Typography>
                      <Chip
                        size="small"
                        label={plan.badge}
                        sx={{ backgroundColor: 'rgba(197, 9, 18, 0.22)', color: '#f2f4f8' }}
                      />
                    </Box>

                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', minHeight: 72 }}>
                      {plan.description}
                    </Typography>

                    <Box sx={{ minHeight: 92 }}>
                      <Typography sx={{ color: '#1f6ad6', fontSize: '2.15rem', fontWeight: 700, lineHeight: 1.1 }}>
                        {formatCurrency(plan.price)}
                      </Typography>
                      <Typography sx={{ color: 'rgba(180, 188, 200, 0.75)' }}>
                        {billingCycle === 'annual' ? 'por ano' : 'por mes'}
                      </Typography>
                      {billingCycle === 'annual' ? (
                        <Typography sx={{ color: '#9be5bc', fontSize: '0.85rem', mt: 0.8 }}>
                          Economia equivalente a 2 meses
                        </Typography>
                      ) : null}
                    </Box>

                    <Box sx={{ display: 'grid', gap: 1, minHeight: 138 }}>
                      {plan.features.map((feature) => (
                        <Box key={feature} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                          <CheckCircleOutlineIcon sx={{ color: '#1f6ad6', mt: '2px', fontSize: '1rem' }} />
                          <Typography sx={{ color: 'rgba(242, 244, 248, 0.9)', lineHeight: 1.35 }}>
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <Button
                      variant={isFeatured ? 'contained' : 'outlined'}
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={Boolean(busyPlanId)}
                      sx={
                        isFeatured
                          ? { mt: 'auto', backgroundColor: '#c50912' }
                          : {
                              mt: 'auto',
                              borderColor: 'rgba(242, 244, 248, 0.35)',
                              color: '#f2f4f8'
                            }
                      }
                    >
                      {busyPlanId === plan.id ? 'Processando...' : `Assinar ${plan.name}`}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default Plans;
