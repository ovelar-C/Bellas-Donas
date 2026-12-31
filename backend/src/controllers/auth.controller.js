import authServices from "../services/auth.services.js";
import { generarToken } from "../utils/token.js";

class AuthController{
   async login(req,res,next) {
      try {
         const data = req.body;
         const usuario = await authServices.login(data);
         if (!usuario) {
            return res.status(400).json({
               success: false,
               mensaje: "Error en las credenciales"
            });
         }
         const token = generarToken(usuario);
         if (!token) {
            return res.status(400).json({
               success: false,
               mensaje: "Error al generar token"
            });
         }
         return res.status(200).json({
            sucess: true,
            token: token,
            data: usuario
         });


      } catch (error) {
         next(error);
      }
   }
}
export default new AuthController();
