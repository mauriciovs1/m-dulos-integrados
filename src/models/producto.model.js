import mongoose from 'mongoose';

// Definimos la estructura de datos para la colección de Productos en MongoDB
const productoSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: true 
    },
    codigo: { 
        type: String, 
        required: true,
        unique: true
    },
    precio: { 
        type: Number, 
        required: true 
    },
    stock: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true // Crea automáticamente campos de fecha de creación y actualización
});

export default mongoose.model('Producto', productoSchema);