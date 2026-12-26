export default (err, req, res, next) => {
   console.error(err);
   // Registro duplicado en Prisma
   if (err.code === "P2002") {
      return res.status(409).json({
         success: false,
         mensaje: "El registro ya existe",
      });
   }
   // Registro no encontrado en Prisma
   if (err.code === "P2025") {
      return res.status(404).json({
         success: false,
         mensaje: "Registro no encontrado",
      });
   }
   // Error general
   return res.status(500).json({
      success: false,
      mensaje: "Error interno del servidor",
   });
};
