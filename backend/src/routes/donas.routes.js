//definimos los endopoints HTTP
//import express from 'express';
import { Router } from 'express';
import donasController from '../controllers/donasController.js';

const router = Router();
router.get('/', (req, res, next) =>
   donasController.obtenerTodos(req, res, next)
)
router.post('/', (req, res, next) =>
   donasController.crearDona(req, res, next)
)

export default router;

//get donas
// get donas/:id
// post /
// put /:id
// patch :id/estado desactivar o activar
// delete :id
