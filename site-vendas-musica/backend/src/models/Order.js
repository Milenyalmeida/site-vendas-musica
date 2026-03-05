import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define(
  'Order',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'pending'
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    currency: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'BRL'
    },
    paymentProvider: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'mercadopago'
    },
    providerOrderId: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    tableName: 'orders'
  }
);

export default Order;
