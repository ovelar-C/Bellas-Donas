// post
// patch
// delete
// get?
import { Router } from "express";
import configuracionController from "../controllers/configuracion.controller.js";
import { validarConfig } from "../middlewares/configuracion.middleware.js";

const router = Router();

router.get('/', (req, res, next) =>
   configuracionController.obtenerTodos(req,res,next)
)
router.post('/:id', validarConfig, (req, res, next) =>
   configuracionController.crearConfiguracion(req, res, next)
)
router.patch('/:id',validarConfig, (req, res, next) =>
   configuracionController.editarConfiguracion(req, res, next)
 )
router.get('/:id', (req, res, next) =>
configuracionController.obtenerId(req, res, next)
)

export default router;
