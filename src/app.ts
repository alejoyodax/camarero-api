// Servidor de expressjs
import express from 'express';
import dotenvFlow from 'dotenv-flow';
import userRoutes from './routes/user.routes'

// Carga los archivos .env según el NODE_ENV
dotenvFlow.config();

// console.log("Entorno: ", process.env['NODE_ENV']);
// console.log('Puerto en uso:', process.env['PORT']);

const app = express();

app.use(express.json());

// Cargar rutas de los routers
app.use('/api/user', userRoutes)

// Ruta de prueba
app.get('/', (_req, res) => {
  res.send('¡Hola mundo desde mi api!');
});

export default app;