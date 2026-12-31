//configuramos exprees middlewares y las rutas
import express from 'express';
import cors from 'cors';

const app = express();

//middlewares
app.use(express.json());
app.use(cors());

//rutass
import routerDonas from './routes/donas.routes.js';
import routerConfiguracion from './routes/configuracion.routers.js'
import errorHandle from './middlewares/errorHandle.js';
import routerAuth from './routes/auth.routes.js'
//import routerVentas from './routes/ventas.routes.js';


app.use('/api/donas', routerDonas);
app.use('/api/configuracion', routerConfiguracion);
app.use('/api/auth', routerAuth);
//app.use('/api/ventas', routerVentas);

app.use(errorHandle);
export default app;
