import mongoose from 'mongoose';

// Definimos la estructura de datos para la colección de Facturas en MongoDB
const facturaSchema = new mongoose.Schema({
    numeroFactura: { 
        type: String, 
        required: true,
        unique: true
    },
    cliente: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Cliente', 
        required: true 
    },
    productos: [{
        producto: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Producto', 
            required: true 
        },
        cantidad: { 
            type: Number, 
            required: true,
            default: 1
        }
    }],
    total: { 
        type: Number, 
        required: true,
        default: 0
    }
}, {
    timestamps: true // Registra automáticamente las fechas de creación y actualización
});

export default mongoose.model('Factura', facturaSchema);