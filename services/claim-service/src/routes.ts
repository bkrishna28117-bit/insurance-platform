import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/claims', C.list);
r.post('/claims', C.create);
export default r;
