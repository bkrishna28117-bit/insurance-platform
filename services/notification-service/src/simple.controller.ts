import { Request, Response } from 'express';
import { AppDataSource } from './server';
import { Notification } from './entities/Notification';

export async function list(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Notification);
  const rows = await repo.find();
  res.json(rows);
}

export async function create(req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Notification);
  const obj = repo.create(req.body);
  await repo.save(obj);
  res.status(201).json(obj);
}
