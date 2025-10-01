import jwt from 'jsonwebtoken';
import { config } from './config';

export function signAccess(payload: object) {
  return jwt.sign(payload as any, config.jwt.accessSecret, { expiresIn: config.jwt.accessTtlSec });
}
export function signRefresh(payload: object) {
  return jwt.sign(payload as any, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshTtlSec });
}
export function verifyAccess(token: string) {
  return jwt.verify(token, config.jwt.accessSecret);
}
export function verifyRefresh(token: string) {
  return jwt.verify(token, config.jwt.refreshSecret);
}
