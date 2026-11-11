
import ejemplo from './ejemplo.routes.js';
import cliente from './cliente.routes.js';
import { Router } from 'express';

const indexRoutes = Router();

indexRoutes.use('/ejemplo', ejemplo);
indexRoutes.use('/clientes', cliente);

export default indexRoutes;
