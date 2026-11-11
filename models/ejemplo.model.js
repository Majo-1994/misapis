import mongoose from 'mongoose';

const ejemploSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String }
}, { timestamps: true });

const Ejemplo = mongoose.model('Ejemplo', ejemploSchema);

export default Ejemplo;