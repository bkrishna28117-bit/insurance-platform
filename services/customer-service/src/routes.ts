import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/customers', C.list);
r.post('/customers', C.create);
export default r;
