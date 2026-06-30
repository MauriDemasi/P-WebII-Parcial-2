import { Router } from 'express';
const router = Router();

import librosRoutes from './librosRoutes.js';
import talleresRoutes from './talleresRoutes.js';

router.use('/libros', librosRoutes);
router.use('/talleres', talleresRoutes)



export default router;
