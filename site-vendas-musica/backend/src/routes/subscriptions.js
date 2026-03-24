import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { Subscription } from '../models/index.js';
import { preferenceClient } from '../config/mercadopago.js';
import { isLikelyValidCpf, normalizeDigits, normalizeText } from '../utils/validation.js';

const router = Router();

const FRONTEND_FALLBACK_URL = 'http://localhost:3000';

const PLAN_PRICING = {
  start: { monthly: 49, annual: 490 },
  platinium: { monthly: 99, annual: 990 },
  premium: { monthly: 179, annual: 1790 }
};

const PLAN_LABELS = {
  start: 'Start',
  platinium: 'Platinium',
  premium: 'Premium'
};

const getFrontendBaseUrl = () => (process.env.FRONTEND_URL || FRONTEND_FALLBACK_URL).replace(/\/+$/, '');

const toMoney = (value) => Number(Number(value).toFixed(2));

const createPreferenceWithFallback = async (payload) => {
  try {
    return await preferenceClient.create({ body: payload });
  } catch (error) {
    const message = String(error?.message || '').toLowerCase();
    const code = String(error?.error || '').toLowerCase();

    if (payload.auto_return && (message.includes('auto_return invalid') || code === 'invalid_auto_return')) {
      const fallbackPayload = { ...payload };
      delete fallbackPayload.auto_return;
      return preferenceClient.create({ body: fallbackPayload });
    }

    throw error;
  }
};

router.post('/checkout', authRequired, async (req, res) => {
  try {
    if (!process.env.MP_ACCESS_TOKEN || process.env.MP_ACCESS_TOKEN === 'change_me') {
      return res.status(500).json({
        error: 'Mercado Pago nao configurado. Defina MP_ACCESS_TOKEN no backend/.env e reinicie o backend.'
      });
    }

    const planId = String(req.body?.planId || '').trim().toLowerCase();
    const billingCycle = String(req.body?.billingCycle || '').trim().toLowerCase();
    const customerName = normalizeText(req.body?.customerName, { minLength: 5, maxLength: 120 });
    const customerDocument = normalizeDigits(req.body?.customerDocument);
    const customerPhone = normalizeDigits(req.body?.customerPhone);

    if (!PLAN_PRICING[planId]) {
      return res.status(400).json({ error: 'Plano invalido. Use start, platinium ou premium.' });
    }

    if (!['monthly', 'annual'].includes(billingCycle)) {
      return res.status(400).json({ error: 'Ciclo invalido. Use monthly ou annual.' });
    }

    if (!customerName || !isLikelyValidCpf(customerDocument) || customerPhone.length < 10 || customerPhone.length > 13) {
      return res.status(400).json({ error: 'Informe nome completo, CPF e telefone validos.' });
    }

    const amount = toMoney(PLAN_PRICING[planId][billingCycle]);

    const subscription = await Subscription.create({
      userId: req.user.id,
      planId,
      billingCycle,
      status: 'pending',
      amount,
      currency: 'BRL',
      provider: 'mercadopago',
      customerName,
      customerDocument,
      customerPhone
    });

    const frontendBaseUrl = getFrontendBaseUrl();
    const title = `Plano ${PLAN_LABELS[planId]} - ${billingCycle === 'annual' ? 'Anual' : 'Mensal'}`;

    const preferencePayload = {
      items: [
        {
          title,
          quantity: 1,
          currency_id: 'BRL',
          unit_price: amount
        }
      ],
      back_urls: {
        success: `${frontendBaseUrl}/planos?payment=success`,
        pending: `${frontendBaseUrl}/planos?payment=pending`,
        failure: `${frontendBaseUrl}/planos?payment=failure`
      },
      external_reference: subscription.id,
      metadata: {
        subscriptionId: String(subscription.id),
        userId: String(req.user.id),
        planId,
        billingCycle
      },
      payer: {
        name: customerName,
        email: req.user.email,
        phone: {
          number: customerPhone
        },
        identification: {
          type: 'CPF',
          number: customerDocument
        }
      },
      auto_return: 'approved'
    };

    if (process.env.MP_WEBHOOK_URL && process.env.MP_WEBHOOK_URL !== 'change_me') {
      preferencePayload.notification_url = process.env.MP_WEBHOOK_URL;
    }

    const preference = await createPreferenceWithFallback(preferencePayload);

    subscription.providerSubscriptionId = String(preference.id || '');
    await subscription.save();

    return res.status(201).json({
      subscriptionId: subscription.id,
      checkoutUrl: preference.init_point || preference.sandbox_init_point
    });
  } catch (error) {
    console.error('Subscription checkout error:', error);
    const providerMessage = String(error?.message || '').trim();

    if (providerMessage) {
      return res.status(500).json({ error: `Falha ao iniciar assinatura: ${providerMessage}` });
    }

    return res.status(500).json({ error: 'Falha ao iniciar assinatura' });
  }
});

router.get('/me', authRequired, async (req, res) => {
  try {
    const subscriptions = await Subscription.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });

    return res.json(subscriptions);
  } catch (error) {
    console.error('List subscriptions error:', error);
    return res.status(500).json({ error: 'Failed to list subscriptions' });
  }
});

export default router;
