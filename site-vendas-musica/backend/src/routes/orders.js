import { Router } from 'express';
import { authRequired, ownerOnly } from '../middleware/auth.js';
import { Product, Order, OrderItem } from '../models/index.js';
import { preferenceClient } from '../config/mercadopago.js';
import { isValidUuid, normalizePositiveInteger } from '../utils/validation.js';

const router = Router();

const FRONTEND_FALLBACK_URL = 'http://localhost:3000';
const CHECKOUT_MAX_ITEMS = 50;
const MAX_QUANTITY_PER_ITEM = 20;

const getFrontendBaseUrl = () => (process.env.FRONTEND_URL || FRONTEND_FALLBACK_URL).replace(/\/+$/, '');

const toMoney = (value) => Number(Number(value).toFixed(2));

const isLocalFrontendUrl = (urlValue) => {
  try {
    const parsed = new URL(urlValue);
    return ['localhost', '127.0.0.1', '0.0.0.0'].includes(parsed.hostname);
  } catch (_error) {
    return true;
  }
};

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

router.get('/admin/summary', authRequired, ownerOnly, async (req, res) => {
  try {
    const [orderItems, totalProducts, publishedProducts, draftProducts] = await Promise.all([
      OrderItem.findAll({
        include: [
          {
            model: Product,
            required: true,
            attributes: ['id', 'ownerId'],
            where: { ownerId: req.user.id }
          },
          {
            model: Order,
            required: true,
            attributes: ['id', 'status', 'createdAt']
          }
        ]
      }),
      Product.count({ where: { ownerId: req.user.id } }),
      Product.count({ where: { ownerId: req.user.id, status: 'published' } }),
      Product.count({ where: { ownerId: req.user.id, status: 'draft' } })
    ]);

    const lastWeekDate = new Date();
    lastWeekDate.setDate(lastWeekDate.getDate() - 7);

    let grossRevenue = 0;
    let pendingRevenue = 0;
    let soldUnits = 0;
    let last7DaysRevenue = 0;

    const paidOrderIds = new Set();
    const pendingOrderIds = new Set();
    const last7DaysOrderIds = new Set();

    for (const item of orderItems) {
      const order = item.Order;
      const quantity = Number(item.quantity || 0);
      const unitPrice = Number(item.price || 0);
      const lineTotal = toMoney(unitPrice * quantity);

      if (order.status === 'paid') {
        grossRevenue = toMoney(grossRevenue + lineTotal);
        soldUnits += quantity;
        paidOrderIds.add(order.id);

        if (new Date(order.createdAt) >= lastWeekDate) {
          last7DaysRevenue = toMoney(last7DaysRevenue + lineTotal);
          last7DaysOrderIds.add(order.id);
        }
      }

      if (order.status === 'pending') {
        pendingRevenue = toMoney(pendingRevenue + lineTotal);
        pendingOrderIds.add(order.id);
      }
    }

    const paidOrders = paidOrderIds.size;
    const averageTicket = paidOrders > 0 ? toMoney(grossRevenue / paidOrders) : 0;

    return res.json({
      paidOrders,
      soldUnits,
      grossRevenue,
      averageTicket,
      pendingOrders: pendingOrderIds.size,
      pendingRevenue,
      last7DaysSales: last7DaysOrderIds.size,
      last7DaysRevenue,
      totalProducts,
      publishedProducts,
      draftProducts
    });
  } catch (error) {
    console.error('Dashboard summary error:', error);
    return res.status(500).json({ error: 'Failed to load dashboard summary' });
  }
});

router.post('/checkout', authRequired, async (req, res) => {
  try {
    if (!process.env.MP_ACCESS_TOKEN || process.env.MP_ACCESS_TOKEN === 'change_me') {
      return res.status(500).json({
        error: 'Mercado Pago nao configurado. Defina MP_ACCESS_TOKEN no backend/.env e reinicie o backend.'
      });
    }

    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items are required' });
    }

    if (items.length > CHECKOUT_MAX_ITEMS) {
      return res.status(400).json({ error: `Maximum ${CHECKOUT_MAX_ITEMS} items per checkout` });
    }

    const normalizedItems = items
      .map((item) => {
        const productId = String(item?.productId || '').trim();
        const quantity = normalizePositiveInteger(item?.quantity ?? 1, { min: 1, max: MAX_QUANTITY_PER_ITEM });

        if (!isValidUuid(productId) || quantity === null) {
          return null;
        }

        return { productId, quantity };
      })
      .filter(Boolean);

    const productIds = [...new Set(normalizedItems.map((item) => item.productId))];
    if (productIds.length === 0) {
      return res.status(400).json({ error: 'Invalid item payload' });
    }

    const products = await Product.findAll({
      where: { id: productIds, status: 'published' }
    });

    if (products.length === 0) {
      return res.status(400).json({ error: 'No valid products found' });
    }

    const productMap = new Map(products.map((product) => [product.id, product]));

    const orderItems = normalizedItems
      .map((item) => {
        const product = productMap.get(item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          price: Number(product.price)
        };
      })
      .filter(Boolean);

    if (orderItems.length === 0) {
      return res.status(400).json({ error: 'No valid products found' });
    }

    const total = toMoney(orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0));

    const order = await Order.create({
      userId: req.user.id,
      total,
      status: 'pending',
      currency: 'BRL',
      paymentProvider: 'mercadopago'
    });

    await Promise.all(
      orderItems.map((item) =>
        OrderItem.create({
          orderId: order.id,
          productId: item.product.id,
          quantity: item.quantity,
          price: toMoney(item.price)
        })
      )
    );

    const frontendBaseUrl = getFrontendBaseUrl();
    const preferencePayload = {
      items: orderItems.map((item) => ({
        title: item.product.title,
        quantity: item.quantity,
        currency_id: 'BRL',
        unit_price: toMoney(item.price)
      })),
      back_urls: {
        success: `${frontendBaseUrl}/pedido/sucesso`,
        pending: `${frontendBaseUrl}/checkout?status=pending`,
        failure: `${frontendBaseUrl}/checkout?status=failure`
      },
      external_reference: order.id,
      metadata: {
        orderId: String(order.id),
        userId: String(req.user.id)
      }
    };

    if (!isLocalFrontendUrl(frontendBaseUrl)) {
      preferencePayload.auto_return = 'approved';
    }

    if (process.env.MP_WEBHOOK_URL && process.env.MP_WEBHOOK_URL !== 'change_me') {
      preferencePayload.notification_url = process.env.MP_WEBHOOK_URL;
    }

    const preference = await createPreferenceWithFallback(preferencePayload);

    order.providerOrderId = String(preference.id || '');
    await order.save();

    return res.status(201).json({
      orderId: order.id,
      checkoutUrl: preference.init_point || preference.sandbox_init_point
    });
  } catch (error) {
    console.error('Checkout error:', error);

    const providerMessage = String(error?.message || '').trim();
    if (providerMessage) {
      return res.status(500).json({ error: `Failed to create checkout: ${providerMessage}` });
    }

    return res.status(500).json({ error: 'Failed to create checkout' });
  }
});

export default router;
