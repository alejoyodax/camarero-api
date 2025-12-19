import { sequelize } from './config/database';
import { initUserModel } from './models/user.model';
import app from './app';

const PORT = process.env['PORT'] || 3000;

async function startServer() {
  try {
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('--> ✅ - Conexión a la base de datos exitosa.');
    
    // Registrar los modelos
    initUserModel(sequelize);
    
    // Sincronizar modelos
    await sequelize.sync({ force: true });
    console.log('--> ✅ - Las tablas de los modelos fueron creadas de nuevo (force: true)');

    // Levantar el servidor de express
    app.listen(PORT, () => {
      console.log(`--> ✅ - Servidor corriendo en http://localhost:${PORT}`);
    });
    
  } catch (error) {
    console.error('--> ❎ - Error al conectar a la base de datos:', error);
  }
}

startServer();