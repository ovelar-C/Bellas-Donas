//validamos los datos
//validamos strings
function validarLongitud(dato) {
   return dato.trim().length > 150;
}

function validarString(dato) {
   if (!dato || typeof dato !== "string" || !dato.trim()) {
      return false;
   }
   return true;
}

function validarBooleanos(dato) {
   return (
      typeof dato === 'boolean'
   )
}

function validarNumber(dato) {
   //todos las condiciones deber ser true
   // si una es false todo lo es
   return typeof dato === "number" && Number.isFinite(dato) && dato > 0;
}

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

   //estamos validando todos los campos como obligaotios
   // es decir que tenemos que enviar si o si todos los campos
   // tenemos que validar solo los campos que lleguen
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
   if (!validarBooleanos(activo)) {
      return res.status(400).json({
         success: false,
         mensaje: "El estado debe ser un valor booleano",
      });
   }
   next();
};
