
import Cliente from "../models/cliente.model.js";

// Registrar un cliente
export const crearCliente = async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        const clienteGuardado = await nuevoCliente.save();

        res.status(201).json({
            mensaje: "Cliente registrado correctamente",
            cliente: clienteGuardado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: "Error al registrar el cliente",
            error: error.message
        });
    }
};

// Obtener todos los clientes
export const obtenerClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();

        res.status(200).json(clientes);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los clientes",
            error: error.message
        });
    }
};

// Obtener un cliente por su ID
export const obtenerClientePorId = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);

        if (!cliente) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.status(200).json(cliente);
    } catch (error) {
        res.status(400).json({
            mensaje: "ID de cliente no válido",
            error: error.message
        });
    }
};

// Actualizar un cliente
export const actualizarCliente = async (req, res) => {
    try {
        const clienteActualizado = await Cliente.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!clienteActualizado) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Cliente actualizado correctamente",
            cliente: clienteActualizado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: "Error al actualizar el cliente",
            error: error.message
        });
    }
};

// Eliminar un cliente
export const eliminarCliente = async (req, res) => {
    try {
        const clienteEliminado = await Cliente.findByIdAndDelete(
            req.params.id
        );

        if (!clienteEliminado) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Cliente eliminado correctamente",
            cliente: clienteEliminado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: "Error al eliminar el cliente",
            error: error.message
        });
    }
};
