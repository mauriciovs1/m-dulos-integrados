import mongoose from 'mongoose';

// Definimos la estructura de datos para la colección de Clientes en MongoDB
const clienteSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: true 
    },
    documento: { 
        type: String, 
        required: true,
        unique: true
    },
    email: { 
        type: String, 
        required: false 
    },
    telefono: {
        type: String,
        required: false
    }
}, {
    timestamps: true // Crea campos createdAt y updatedAt automáticamente
});

export default mongoose.model('Cliente', clienteSchema);