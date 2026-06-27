import express from 'express';
import { obtenerClientes, crearCliente, eliminarCliente } from '../controllers/cliente.controller.js';

const router = express.Router();

// Servicio 1: Endpoint para obtener todos los clientes
// GET -> http://localhost:3000/api/clientes
router.get('/', obtenerClientes);

// Servicio 2: Endpoint para registrar un nuevo cliente
// POST -> http://localhost:3000/api/clientes
router.post('/', crearCliente);

// Servicio 3: Endpoint para eliminar un cliente por su ID
// DELETE -> http://localhost:3000/api/clientes/:id
router.delete('/:id', eliminarCliente);

export default router;