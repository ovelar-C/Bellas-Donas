//Gestionamos los req y res
import donasService from "../services/donas.services.js";

class DonasController{
   async obtenerTodos(req, res, next) {
      try {
         const datos = await donasService.getAll();
         return res.status(200).json({
            success: true,
            data: datos
         });
      } catch(error) {
         next(error);
      }
   }
   async crearDona(req, res, next) {
      try {
         const datos = await donasService.crearDona(req.body);
         return res.status(201).json({
            success: true,
            data: datos
         });
      } catch (error) {
         next(error);
      }
   }

   async obtenerId(req, res, next) {
      try {
         const id = req.params.id;
         const datos = await donasService.obtenerId(id);
         if (!datos) {
            return res.status(404).json({
               mensaje: 'Dona no encontrada'
            });
         }
         return res.status(200).json({
            success: true,
            data: datos
         })
      } catch (error) {
         next(error);
      }
   }
}

export default new DonasController();
