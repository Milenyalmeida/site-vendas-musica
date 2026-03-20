import { Router } from 'express';
import { paymentClient } from '../config/mercadopago.js';
import { Payment, Order } from '../models/index.js';

const router = Router();

const findOrderId = (paymentInfo) => {
  const metadataOrderId = paymentInfo?.metadata?.orderId || paymentInfo?.metadata?.order_id;
  if (metadataOrderId) return String(metadataOrderId);

  if (paymentInfo?.external_reference) {
    return String(paymentInfo.external_reference);
  }

  return null;
};

const savePayment = async ({ orderId, paymentId, status, amount, raw }) => {
  const providerPaymentId = String(paymentId);
  const existingPayment = await Payment.findOne({
    where: {
      provider: 'mercadopago',
      providerPaymentId
    }
  });

  if (existingPayment) {
    await existingPayment.update({
      orderId,
      status,
      amount,
      raw
    });
    return existingPayment;
  }

  return Payment.create({
    orderId,
    provider: 'mercadopago',
    providerPaymentId,
    status,
    amount,
    raw
  });
};

router.post('/mercadopago', async (req, res) => {
  const { data, type } = req.body || {};
  const queryType = req.query?.type;
  const queryPaymentId = req.query?.['data.id'];
  const paymentId = data?.id || queryPaymentId;
  const notificationType = type || queryType;

  if (!paymentId || notificationType !== 'payment') {
    return res.status(200).json({ received: true });
  }

  try {
    const paymentInfo = await paymentClient.get({ id: paymentId });
    const orderId = findOrderId(paymentInfo);

    if (!orderId) {
      return res.status(200).json({ received: true });
    }

    const order = await Order.findByPk(orderId);
    if (!order) {
      return res.status(200).json({ received: true });
    }

    const status = paymentInfo.status;
    const amount = Number(paymentInfo.transaction_amount || 0);

    await savePayment({
      orderId: order.id,
      paymentId,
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
    console.error('Mercado Pago webhook error:', error);
    return res.status(200).json({ received: true });
  }
});

export default router;
