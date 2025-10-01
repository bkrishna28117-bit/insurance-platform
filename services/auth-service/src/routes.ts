import { Router } from 'express';
import * as A from './controllers/auth.controller';
const r = Router();
r.post('/register', A.register);
r.post('/login', A.login);
r.post('/refresh', A.refresh);
export default r;
