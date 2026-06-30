// productosRoutes.js define las rutas relacionadas con productos.
// Cada ruta asocia un método HTTP con una función del controller.

import { Router } from 'express';
const router = Router();

import libroController from '../controllers/libroController.js';

// GET /productos -> listar todos los productos.
router.get('/', libroController.obtener);

// GET /productos/:id -> ver un producto específico.
router.get('/:id', libroController.obtenerPorId);
 
export default router;