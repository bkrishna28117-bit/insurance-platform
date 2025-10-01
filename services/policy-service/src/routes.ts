import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/products', C.list);
r.post('/products', C.create);
export default r;
