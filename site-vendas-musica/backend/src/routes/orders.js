import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { Product, Order, OrderItem } from '../models/index.js';
import { preferenceClient } from '../config/mercadopago.js';

const router = Router();

router.post('/checkout', authRequired, async (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Items are required' });
  }

  const productIds = items.map((item) => item.productId).filter(Boolean);
  const products = await Product.findAll({
    where: { id: productIds, status: 'published' }
  });

  if (products.length === 0) {
    return res.status(400).json({ error: 'No valid products found' });
  }

  const productMap = new Map(products.map((product) => [product.id, product]));

  const orderItems = items
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      const quantity = Math.max(Number(item.quantity || 1), 1);
      return {
        product,
        quantity,
        price: Number(product.price)
      };
    })
    .filter(Boolean);

  if (orderItems.length === 0) {
    return res.status(400).json({ error: 'No valid products found' });
  }

  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
        price: item.price
      })
    )
  );

  const preference = await preferenceClient.create({
    body: {
      items: orderItems.map((item) => ({
        title: item.product.title,
        quantity: item.quantity,
        currency_id: 'BRL',
        unit_price: Number(item.price)
      })),
      back_urls: {
        success: process.env.FRONTEND_URL || 'http://localhost:3000/pedido/sucesso',
        pending: process.env.FRONTEND_URL || 'http://localhost:3000/pedido/pendente',
        failure: process.env.FRONTEND_URL || 'http://localhost:3000/pedido/erro'
      },
      auto_return: 'approved',
      metadata: {
        orderId: order.id,
        userId: req.user.id
      },
      notification_url: process.env.MP_WEBHOOK_URL
    }
  });

  order.providerOrderId = preference.id;
  await order.save();

  return res.status(201).json({
    orderId: order.id,
    checkoutUrl: preference.init_point
  });
});

export default router;
