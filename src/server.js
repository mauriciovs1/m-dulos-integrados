import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Importación de las rutas de los tres módulos
import clienteRoutes from './routes/cliente.routes.js';
import productoRoutes from './routes/producto.routes.js';
import facturasRoutes from './routes/facturas.routes.js';

const app = express();
const PORT = 3000;

// 1. Middlewares obligatorios
app.use(cors()); // Permite peticiones desde el frontend
app.use(express.json()); // Permite procesar datos en formato JSON

// 2. Conexión a MongoDB
// Base de datos local "facturacionDB"
const MONGO_URI = 'mongodb://127.0.0.1:27017/facturacionDB';

mongoose.connect(MONGO_URI)
    .then(() => console.log('¡Conectado exitosamente a MongoDB!'))
    .catch((err) => console.error('Error al conectar a MongoDB:', err));

// 3. Registro de las rutas de los 3 módulos (9 servicios en total)
app.use('/api/clientes', clienteRoutes);    // Módulo 1 (Servicios 1, 2 y 3)
app.use('/api/productos', productoRoutes);  // Módulo 2 (Servicios 4, 5 y 6)
app.use('/api/facturas', facturasRoutes);    // Módulo 3 (Servicios 7, 8 y 9)

// Ruta de bienvenida general
app.get('/', (req, res) => {
    res.send('Servidor de Facturación MAVS - SENA Activo y Conectado con 3 Módulos y 9 Servicios');
});

// 4. Encendido del servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo perfectamente en http://localhost:${PORT}`);
});