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

   //tiene alguna aplicación?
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

   async editarConfiguracion(req, res, next) {
      try {
         console.log(req.body);
         const dona_id = req.params.id;
         const datos = req.body;
         const resultado = await configuracionServices.editarConfiguracion(dona_id,datos);
         if (!resultado) {
            return res.status(400).json({
               success: false,
               mensaje: "error al editar la configuracion"
            });
         }
         return res.status(200).json({
            success: true,
            data: resultado
         });
      } catch (error) {
         next(error);
      }
   }

   async crearConfiguracion(req, res, next) {
      try {
         const dona_id = req.params.id;
         const data = req.body;
         const resultado = await configuracionServices.crearConfiguracion(dona_id, data);
         if (!resultado) {
            return res.status(400).json({
               success: false,
               "mensaje": "error al agregar la configuracion"
            });
         }
         return res.status(203).json({
            success: true,
            data: resultado
         });
      } catch (error) {
         next(error);
      }
   }


}
export default new ConfiguracionController();
