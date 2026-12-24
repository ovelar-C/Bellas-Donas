//ejecutamos la lógica de negocio
import database from '../config/database.js';

class DonaService {
   constructor() {
      this.prisma = database.prisma;
   }
   async getAll() {
      return await this.prisma.dona.findMany();
   }
}

export default new DonaService();
