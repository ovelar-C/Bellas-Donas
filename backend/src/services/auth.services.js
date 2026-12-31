import database from "../config/database.js";
import { comparar } from "../utils/bcrypt.js";

class AuthService{
   constructor(){
      this.prisma = database.prisma;
   }
   async login(data) {
      const { email, password } = data;
      const usuario = await this.prisma.usuario.findUnique({
         where: {
            email
         }
      });
      if (!usuario) {
         return false;
      }
      const passhash = await comparar(password, usuario.password_hash);
      if (!passhash) {
         return false;
      }

      return {
         id: usuario.id,
         nombre: usuario.nombre,
         email : usuario.email
      }



   }
}
export default new AuthService();
