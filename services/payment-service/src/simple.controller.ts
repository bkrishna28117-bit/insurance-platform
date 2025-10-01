import { Request, Response } from 'express';
import { AppDataSource } from './server';
import { Payment } from './entities/Payment';

export async function list(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Payment);
  const rows = await repo.find();
  res.json(rows);
}

export async function create(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Payment);
  const obj = repo.create(req.body);
  await repo.save(obj);
  res.status(201).json(obj);
}
