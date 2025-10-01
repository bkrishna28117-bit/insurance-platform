import 'reflect-metadata';
import express from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { DataSource } from 'typeorm';
import { config } from '@insurance/common';
import routes from './routes';
import { Notification } from './entities/Notification'

export const AppDataSource = new DataSource({
  type: 'mssql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 1433),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [Notification],
  options: { encrypt: False as any },
  synchronize: false,
});

async function main() {
  await AppDataSource.initialize();
  const app = express();
  app.use(express.json());
  app.use(morgan('combined'));
  app.get('/healthz', (_, res)=>res.send('ok'));
  app.get('/readyz', (_, res)=>res.send('ready'));
  app.use('/api/notification', routes);
  const openapi = {"openapi":"3.0.3","info":{"title":"notification-service","version":"1.0.0"}} as any;
  app.use('/swagger', swaggerUi.serve, swaggerUi.setup(openapi));
  app.listen(config.port, ()=> console.log('notification-service on :' + config.port));
}
main();
