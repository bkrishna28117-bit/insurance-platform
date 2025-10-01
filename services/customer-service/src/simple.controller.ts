import { Request, Response } from 'express';
import { AppDataSource } from './server';
import { Customer } from './entities/Customer';

export async function list(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Customer);
  const rows = await repo.find();
  res.json(rows);
}

export async function create(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Customer);
  const obj = repo.create(req.body);
  await repo.save(obj);
  res.status(201).json(obj);
}
