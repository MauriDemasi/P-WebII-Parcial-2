// productosRoutes.js define las rutas relacionadas con productos.
// Cada ruta asocia un método HTTP con una función del controller.

import { Router } from 'express';
const router = Router();

import tallerController from '../controllers/tallerController.js';

// GET /productos -> listar todos los productos.
router.get('/', tallerController.obtener);

// GET /productos/:id -> ver un producto específico.
router.get('/:id', tallerController.obtenerPorId);
 
export default router;