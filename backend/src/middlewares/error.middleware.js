//controlamos y manejamos los errores que se puedan producir
export default (err, req, res, next) => {
   console.log(err);

   return res.status(err.status || 500).json({
      success: false,
      mensaje: err.message || 'Error interno del servidor'
   });
}
