import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Subscription = sequelize.define(
  'Subscription',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    planId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    billingCycle: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'monthly'
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'pending'
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    currency: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'BRL'
    },
    provider: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'mercadopago'
    },
    providerSubscriptionId: {
      type: DataTypes.STRING,
      allowNull: true
    },
    customerName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    customerDocument: {
      type: DataTypes.STRING,
      allowNull: false
    },
    customerPhone: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    tableName: 'subscriptions'
  }
);

export default Subscription;
