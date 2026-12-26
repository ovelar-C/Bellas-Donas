//ejecutamos la lógica de negocio
import database from "../config/database.js";

class DonaService {
   constructor() {
      this.prisma = database.prisma;
   }
   async getAll() {
      return await this.prisma.dona.findMany();
   }
   async crearDona(dataDona) {
      const { nombre, configuracion } = dataDona;
      return await this.prisma.dona.create({
         data: {
            nombre,
            configuracion: {
               create: configuracion.map(config => ({
                  cantidad: config.cantidad,
                  precio: config.precio
               }))
            }
         },
         include: {
            configuracion: true
         }
      });
   }
}

export default new DonaService();
