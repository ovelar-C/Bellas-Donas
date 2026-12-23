//definimos los endopoints
import express from 'express';
const router = express.Router();
import donasController from '../controllers/donasController.js';

router.get('/', donasController.getAllDonas);

export default router;

//get donas
// get donas/:id
// post /
// put /:id
// patch :id/estado desactivar o activar
// delete :id
