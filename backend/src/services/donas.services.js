//ejecutamos la lógica de negocio
import database from '../config/database.js';

class DonaService {
   constructor() {
      this.prisma = database.prisma;
   }
   async getAll() {
      try {
         const dato = await this.prisma.dona.findMany();
         if (!dato) {
            return false;
         }
         return dato;
      } catch(error) {
         console.log("error", error);
      }
      throw error;
      //return await this.prisma.dona.findMany();
   }
}

export default new DonaService();
