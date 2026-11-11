import mongoose from 'mongoose';
import 'colors';

export const conectarMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('Conectado a MongoDB'.green);
    } catch (error) {
        console.log('Error al conectar a MongoDB:'.red, error.message);
    }
};