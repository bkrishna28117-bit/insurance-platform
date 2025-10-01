import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT || 3000),
  env: process.env.NODE_ENV || 'development',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'dev-access',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh',
    accessTtlSec: Number(process.env.JWT_ACCESS_TTL_SEC || 900),
    refreshTtlSec: Number(process.env.JWT_REFRESH_TTL_SEC || 2592000),
  },
  db: {
    host: process.env.DB_HOST || 'sqlserver',
    port: Number(process.env.DB_PORT || 1433),
    user: process.env.DB_USER || 'sa',
    pass: process.env.DB_PASS || 'YourStrong!Passw0rd',
    database: process.env.DB_NAME || 'insurancedb',
  },
  azure: {
    blob: {
      connectionString: process.env.AZURE_BLOB_CONN || '',
      container: process.env.AZURE_BLOB_CONTAINER || 'documents',
    }
  }
};
