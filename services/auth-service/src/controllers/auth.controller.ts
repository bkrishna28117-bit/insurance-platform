import { Request, Response } from 'express';
import { AppDataSource } from '../server';
import { User } from '../entities/User';
import bcrypt from 'bcryptjs';
import { signAccess, signRefresh } from '@insurance/common';

export async function register(req: Request, res: Response) {
  const { email, password, role } = req.body;
  const repo = AppDataSource.getRepository(User);
  const existing = await repo.findOne({ where: { email } });
  if (existing) return res.status(409).json({ message: 'email in use' });
  const hashed_password = await bcrypt.hash(password, 10);
  const user = repo.create({ email, hashed_password, role: role || 'USER' } as any);
  await repo.save(user);
  return res.status(201).json({ id: user.id, email: user.email, role: (user as any).role });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const repo = AppDataSource.getRepository(User);
  const user = await repo.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: 'invalid credentials' });
  const ok = await bcrypt.compare(password, (user as any).hashed_password || '');
  if (!ok) return res.status(401).json({ message: 'invalid credentials' });
  const access = signAccess({ sub: user.id, role: (user as any).role });
  const refresh = signRefresh({ sub: user.id });
  return res.json({ access, refresh });
}

export async function refresh(req: Request, res: Response) {
  const access = signAccess({ sub: 'todo', role: 'USER' });
  return res.json({ access });
}
