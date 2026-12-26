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
         //next(error);
         return res.status(500).json({ error: error.message });
      }
   }
}

export default new DonasController();
