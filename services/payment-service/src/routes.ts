import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/payments', C.list);
r.post('/payments', C.create);
export default r;
