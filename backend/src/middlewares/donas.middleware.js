import {validarString, validarLongitud, validarNumber, validarBooleanos} from '../validators/validador.middleware.js'

export const validarCrearDona = (req, res, next) => {
   const { nombre, configuracion } = req.body;

   if (!validarString(nombre)) {
      return res.status(400).json({
         success: false,
         mensaje: "Error al nombrar la dona",
      });
   }

   if (validarLongitud(nombre)) {
      return res.status(400).json({
         success: false,
         mensaje: "El nombre no deberia superar los 150 caracteres",
      });
   }

   if (!Array.isArray(configuracion) || configuracion.length === 0) {
      return res.status(400).json({
         success: false,
         mensaje: "La dona debe tener almenos una configuracion",
      });
   }

   for (const config of configuracion) {
      if (!validarNumber(config.cantidad)) {
         return res.status(400).json({
            success: false,
            mensaje: "Cantidad debe ser un número positivo",
         });
      }
      if (!validarNumber(config.precio)) {
         return res.status(400).json({
            success: false,
            mensaje: "Precio debe ser un numero positivo",
         });
      }
   }
   next();
};

export const validarEdicion = (req, res, next) => {
   const { nombre, activo } = req.body;
   // y si el admin manda editar sin nada? deberia ser un error?
   if (nombre === undefined && activo === undefined) {
      return res.status(400).json({
         success: false,
         mensaje: "Debe mandar algún campo para editar "
      })
   }
   if (nombre !== undefined) {
      if (!validarString(nombre)) {
         return res.status(400).json({
            success: false,
            mensaje: "Error al editar la dona",
         });
      }

      if (validarLongitud(nombre)) {
         return res.status(400).json({
            success: false,
            mensaje: "El nombre no deberia superar los 150 caracteres",
         });
      }
   }

   if (activo !== undefined) {
      if (!validarBooleanos(activo)) {
         return res.status(400).json({
            success: false,
            mensaje: "El estado debe ser un valor booleano",
         });
      }
   }
   next();
};
