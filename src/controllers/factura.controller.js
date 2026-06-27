import Factura from '../models/factura.model.js';

// Servicio 7: Obtener todas las facturas (READ)
// Trae la información detallada del cliente y los productos usando populate
export const obtenerFacturas = async (req, res) => {
    try {
        const facturas = await Factura.find()
            .populate('cliente')
            .populate('productos.producto');
        res.status(200).json(facturas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las facturas', error: error.message });
    }
};

// Servicio 8: Crear una nueva factura (CREATE)
export const crearFactura = async (req, res) => {
    try {
        const nuevaFactura = new Factura(req.body);
        const facturaGuardada = await nuevaFactura.save();
        res.status(201).json(facturaGuardada);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear la factura', error: error.message });
    }
};

// Servicio 9: Eliminar una factura por su ID (DELETE)
export const eliminarFactura = async (req, res) => {
    try {
        const { id } = req.params;
        const facturaEliminada = await Factura.findByIdAndDelete(id);
        if (!facturaEliminada) {
            return res.status(404).json({ mensaje: 'Factura no encontrada' });
        }
        res.status(200).json({ mensaje: 'Factura eliminada correctamente', factura: facturaEliminada });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la factura', error: error.message });
    }
};