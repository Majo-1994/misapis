import express from 'express';
import cors from 'cors';
import 'colors';
import indexRoutes from '../routes/index.routes.js';
import { conectarMongoDB } from '../db/cnn_mongodb.js';

export default class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.generalRoute = '/api';
    this.conectarDB();
    this.middlewares();
    this.routes();
  }

  async conectarDB() {
    await conectarMongoDB();
  }

  middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static('public'));
  }

  routes() {
    //localhost:3000/api/ejemplo
    this.app.use(this.generalRoute, indexRoutes);
  }

  listen() {
    this.app.listen(this.port, (error) => {
      if (error) {
        console.error('No se pudo iniciar el servidor:'.red, error.message);
        return;
      }
      console.log(`Servidor en http://localhost:${this.port}`.green);
    });
  }
}