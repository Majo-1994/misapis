
import mongoose from "mongoose";

const clienteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true,
        unique: true
    },
    telefono: {
        type: String,
        required: true
    },
   direccion: {
    type: String,
    required: true
},
foto: {
    type: String,
    default: ""
}
    
});

const Cliente = mongoose.model("Cliente", clienteSchema);

export default Cliente;
