import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'cliente'
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'client'
    },
    subscriptionPlan: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'none'
    },
    subscriptionCycle: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'monthly'
    },
    subscriptionStatus: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'inactive'
    },
    subscriptionStartedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    tableName: 'users'
  }
);

export default User;
