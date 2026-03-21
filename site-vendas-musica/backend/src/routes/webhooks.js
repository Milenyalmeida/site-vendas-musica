import { Router } from 'express';
import { paymentClient } from '../config/mercadopago.js';
import { Payment, Order, Subscription, User } from '../models/index.js';

const router = Router();

const findOrderId = (paymentInfo) => {
  const metadataOrderId = paymentInfo?.metadata?.orderId || paymentInfo?.metadata?.order_id;
  if (metadataOrderId) return String(metadataOrderId);

  if (paymentInfo?.external_reference) {
    return String(paymentInfo.external_reference);
  }

  return null;
};

const findSubscriptionId = (paymentInfo) => {
  const metadataSubscriptionId =
    paymentInfo?.metadata?.subscriptionId || paymentInfo?.metadata?.subscription_id;

  if (metadataSubscriptionId) return String(metadataSubscriptionId);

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

const activateUserPlan = async (subscription) => {
  const user = await User.findByPk(subscription.userId);
  if (!user) return;

  user.type = 'musico';
  user.role = 'owner';
  user.subscriptionPlan = subscription.planId;
  user.subscriptionCycle = subscription.billingCycle;
  user.subscriptionStatus = 'active';
  user.subscriptionStartedAt = new Date();

  await user.save();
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
    const subscriptionId = findSubscriptionId(paymentInfo);
    const status = paymentInfo.status;
    const amount = Number(paymentInfo.transaction_amount || 0);

    if (!orderId && !subscriptionId) {
      return res.status(200).json({ received: true });
    }

    if (orderId) {
      const order = await Order.findByPk(orderId);
      if (order) {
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
      }
    }

    if (subscriptionId) {
      const subscription = await Subscription.findByPk(subscriptionId);
      if (subscription) {
        subscription.providerSubscriptionId = String(paymentInfo?.order?.id || paymentInfo?.id || '');

        if (status === 'approved') {
          subscription.status = 'active';
          await activateUserPlan(subscription);
        } else if (status === 'rejected' || status === 'cancelled') {
          subscription.status = 'canceled';
        } else {
          subscription.status = 'pending';
        }

        await subscription.save();
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Mercado Pago webhook error:', error);
    return res.status(200).json({ received: true });
  }
});

export default router;
