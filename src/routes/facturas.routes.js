import express from 'express';
import { obtenerFacturas, crearFactura, eliminarFactura } from '../controllers/factura.controller.js';

const router = express.Router();

// Servicio 7: Endpoint para obtener todas las facturas (READ)
// GET -> http://localhost:3000/api/facturas
router.get('/', obtenerFacturas);

// Servicio 8: Endpoint para registrar una nueva factura (CREATE)
// POST -> http://localhost:3000/api/facturas
router.post('/', crearFactura);

// Servicio 9: Endpoint para eliminar una factura por su ID (DELETE)
// DELETE -> http://localhost:3000/api/facturas/:id
router.delete('/:id', eliminarFactura);

export default router;