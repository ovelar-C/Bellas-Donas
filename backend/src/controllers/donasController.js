//Gestionamos los req y res
import donasService from "../services/donas.services.js";

class DonasController{
   async obtenerTodos(req, res, next) {
      try {
         const datos = await donasService.getAll();
         return res.status(200).json({
            sucess: true,
            data: datos
         });
      } catch(error) {
         next(error);
      }
   }

}

export default new DonasController();
