import express from 'express';
import { obtenerProductos, crearProducto, eliminarProducto } from '../controllers/producto.controller.js';

const router = express.Router();

// Servicio 4: Endpoint para obtener todos los productos
// GET -> http://localhost:3000/api/productos
router.get('/', obtenerProductos);

// Servicio 5: Endpoint para registrar un nuevo producto
// POST -> http://localhost:3000/api/productos
router.post('/', crearProducto);

// Servicio 6: Endpoint para eliminar un producto por su ID
// DELETE -> http://localhost:3000/api/productos/:id
router.delete('/:id', eliminarProducto);

export default router;