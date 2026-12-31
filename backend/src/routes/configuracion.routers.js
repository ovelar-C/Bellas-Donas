// post
// patch
// delete
// get?
import { Router } from "express";
import configuracionController from "../controllers/configuracion.controller.js";
import { validarConfig } from "../middlewares/configuracion.middleware.js";
import { verificarAuth } from "../middlewares/auth.middleware.js";

const router = Router();

router.get('/',verificarAuth, (req, res, next) =>
   configuracionController.obtenerTodos(req,res,next)
)
router.post('/:id',verificarAuth, validarConfig, (req, res, next) =>
   configuracionController.crearConfiguracion(req, res, next)
)
router.patch('/:id',verificarAuth, validarConfig, (req, res, next) =>
   configuracionController.editarConfiguracion(req, res, next)
 )
router.get('/:id', (req, res, next) =>
configuracionController.obtenerId(req, res, next)
)

export default router;
