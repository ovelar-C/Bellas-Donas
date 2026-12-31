//FALTA VALIDAR LOS DATOS DE CONFIGURACION

import {
   validarBooleanos,
   validarNumber,
} from "../validators/validador.middleware.js";

export const validarConfig = (req, res, next) => {
   const id = Number(req.params.id);
   const { dona_id, precio, cantidad, activo } = req.body.configuracion[0];
   const campos = {
      id,
      dona_id,
      precio,
      cantidad,
   };

   for (const [campo, valor] of Object.entries(campos)) {
      if (!validarNumber(valor)) {
         return res.status(400).json({
            success: false,
            mensaje: `${campo} no valido`,
         });
      }
   }
   if (activo !== undefined) {
      if (!validarBooleanos(activo)) {
         return res.status(404).json({
            success: false,
            mensaje: "El estado debe ser booleano",
         });
      }
   }
   next();
};
