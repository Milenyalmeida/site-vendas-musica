import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const toBool = (value, defaultValue = false) => {
  if (value === undefined || value === null || value === '') return defaultValue;
  const normalized = String(value).trim().toLowerCase();
  return ['1', 'true', 'yes', 'on'].includes(normalized);
};

const sslEnabled = toBool(process.env.DB_SSL, false);
const sslRejectUnauthorized = toBool(process.env.DB_SSL_REJECT_UNAUTHORIZED, false);

const commonOptions = {
  dialect: 'postgres',
  logging: false,
  dialectOptions: sslEnabled
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: sslRejectUnauthorized
        }
      }
    : {}
};

const databaseUrl = process.env.DATABASE_URL?.trim();

if (databaseUrl && !/^postgres(ql)?:\/\//i.test(databaseUrl)) {
  throw new Error(
    'DATABASE_URL invalida. Use o formato postgresql://USER:PASSWORD@HOST:5432/DB_NAME'
  );
}

const sequelize = databaseUrl
  ? new Sequelize(databaseUrl, commonOptions)
  : new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
      ...commonOptions,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432)
    });

export default sequelize;
