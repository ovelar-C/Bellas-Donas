import configuracionServices from "../services/configuracion.services.js";

class ConfiguracionController {
   async obtenerTodos(req, res, next) {
      try {
         const data = await configuracionServices.obtenerTodos();
         console.log(data);
         return res.status(200).json({
            success: true,
            data: data,
         });
      } catch (error) {
         next(error);
      }
   }

   async obtenerId(req, res, next) {
      try {
         const id = req.params.id;
         const data = await configuracionServices.obtenerId(id);
         return res.status(200).json({
            success: true,
            data: data
         })
      } catch (error) {
         next(error);
      }
   }
}
export default new ConfiguracionController();
