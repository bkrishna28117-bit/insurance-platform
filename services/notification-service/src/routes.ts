import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/notifications', C.list);
r.post('/notifications', C.create);
export default r;
