//definimos los endopoints HTTP
//import express from 'express';
import { Router } from 'express';
import donasController from '../controllers/donas.controller.js';
import { validarCrearDona, validarEdicion } from '../middlewares/donas.middleware.js';
import { verificarAuth } from '../middlewares/auth.middleware.js';

const router = Router();
//consultas
router.get('/', (req, res, next) =>
   donasController.obtenerTodos(req, res, next)
)
//creacion
router.post('/',verificarAuth, validarCrearDona, (req, res, next) =>
   donasController.crearDona(req, res, next)
)
//Modificacoin
router.patch('/:id',verificarAuth,  validarEdicion, (req, res, next) =>
   donasController.editarDona(req, res, next)
)
//Consultas por ID
router.get('/:id', (req, res, next) =>
   donasController.obtenerId(req, res, next)
)

export default router;
