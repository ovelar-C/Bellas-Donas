//ejecutamos la lógica de negocio
import database from "../config/database.js";

class DonaService {
   constructor() {
      this.prisma = database.prisma;
   }
   //agregar filtro por activas o desactivadas
   //Read
   async getAll() {
      return await this.prisma.dona.findMany({
         where: {
            activo: true
         },
         include: {
            configuracion: true,
         }
      });
   }
   //Create
   async crearDona(dataDona) {
      const { nombre, configuracion } = dataDona;
      return await this.prisma.dona.create({
         data: {
            nombre,
            configuracion: {
               create: configuracion.map((config) => ({
                  cantidad: config.cantidad,
                  precio: config.precio,
               })),
            },
         },
         include: {
            configuracion: true,
         },
      });
   }

   async obtenerId(id) {
      return await this.prisma.dona.findUnique({
         where: {
            id: Number(id),
         },
         include: {
            configuracion:true,
         },
      });
   }
   // dolo donas(nombre y activo)
   // las config son en otro endpoint
   //Update/delete
   async editarDona(id, dataDona) {
      console.log(id, dataDona);
      return await this.prisma.dona.update({
         where: {
            id: Number(id),
         },
         data : dataDona
      });
   }
}

export default new DonaService();
