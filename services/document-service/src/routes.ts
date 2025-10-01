import { Router } from 'express';
import * as C from './simple.controller';
const r = Router();
r.get('/documents', C.list);
r.post('/documents', C.create);
export default r;
