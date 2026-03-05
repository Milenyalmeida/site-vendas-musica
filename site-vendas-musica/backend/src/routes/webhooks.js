import { Router } from 'express';
import { paymentClient } from '../config/mercadopago.js';
import { Payment, Order } from '../models/index.js';

const router = Router();

router.post('/mercadopago', async (req, res) => {
  const { data, type } = req.body || {};
  const paymentId = data?.id;

  if (!paymentId || type !== 'payment') {
    return res.status(200).json({ received: true });
  }

  try {
    const paymentInfo = await paymentClient.get({ id: paymentId });
    const orderId = paymentInfo.metadata?.orderId;

    if (!orderId) {
      return res.status(200).json({ received: true });
    }

    const order = await Order.findByPk(orderId);
    if (!order) {
      return res.status(200).json({ received: true });
    }

    const status = paymentInfo.status;
    const amount = Number(paymentInfo.transaction_amount || 0);

    await Payment.upsert({
      orderId: order.id,
      provider: 'mercadopago',
      providerPaymentId: String(paymentId),
      status,
      amount,
      raw: paymentInfo
    });

    if (status === 'approved') {
      order.status = 'paid';
    } else if (status === 'rejected' || status === 'cancelled') {
      order.status = 'canceled';
    } else {
      order.status = 'pending';
    }

    await order.save();

    return res.status(200).json({ received: true });
  } catch (error) {
    return res.status(200).json({ received: true });
  }
});

export default router;
