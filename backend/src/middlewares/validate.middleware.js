//validamos los datos

//validamos strings
// tenemos q validar la longitud de los caracterses
function validarString(dato) {
   if (!dato || typeof dato !== "string" || !dato.trim()) {
      return false;
   }
   return true;
}
function validarNumber(dato) {
   /*
   if (!dato || typeof dato !== "number" || dato <= 0) {
      return false;
   }
   return true;
   */

   //todos las condiciones deber ser true
   // si una es false todo lo es
   return (
      typeof dato === 'number' &&
      Number.isFinite(dato) &&
      dato > 0
   );
}

export const validarCrearDona = (req, res, next) => {
   const { nombre, configuracion } = req.body;

   if (!validarString(nombre)) {
      return res.status(400).json({
         success: false,
         mensaje: "Error al nombrar la dona",
      });
   }
   if (nombre.trim().length > 150) {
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
