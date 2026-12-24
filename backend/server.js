//iniciamios el servidor y escuchamos las conexiones
import 'dotenv/config';
import database from './src/config/database.js';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

async function iniciarServer() {
   try {
      await database.connect();
      //iniciamos express
      app.listen(PORT, () => {
         console.log(`Server iniciado en puerto ${PORT}`);
      });
   }
   catch (error) {
      console.log('Error al iniciar el servidor:', error);
      process.exit(1);
   }
}
iniciarServer();
