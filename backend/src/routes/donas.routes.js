//definimos los endopoints HTTP
//import express from 'express';
import { Router } from 'express';
import donasController from '../controllers/donasController.js';
import { validarCrearDona, validarEdicion } from '../middlewares/validate.middleware.js';

const router = Router();
//consultas
router.get('/', (req, res, next) =>
   donasController.obtenerTodos(req, res, next)
)

//creacion
router.post('/',validarCrearDona, (req, res, next) =>
   donasController.crearDona(req, res, next)
)
//Modificacoin
router.patch('/:id',validarEdicion, (req, res, next) =>
   donasController.editarDona(req, res, next)
)

//ELiminacion


//Consultas por ID
router.get('/:id', (req, res, next) =>
   donasController.obtenerId(req, res, next)
)

export default router;


//get donas
// get donas/:id
// post /
// put /:id
// patch :id/estado desactivar o activar
// delete :id
