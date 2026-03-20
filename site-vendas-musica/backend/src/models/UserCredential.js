import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const UserCredential = sequelize.define(
  'UserCredential',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    tableName: 'user_credentials'
  }
);

export default UserCredential;
