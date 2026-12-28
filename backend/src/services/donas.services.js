//ejecutamos la lógica de negocio
import database from "../config/database.js";

class DonaService {
   constructor() {
      this.prisma = database.prisma;
   }
   async getAll() {
      return await this.prisma.dona.findMany({
         include: {
            configuracion: true,
         }
      });
   }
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
      });
   }

   //REHACER
   // mandar las id correcta para cada configuracion
   // detectar la id de cada config segun la ID de la dona
   async editarDona(id, dataDona) {
      const data = {};
         const configuraciones = await this.prisma.configuracion.findMany({
        where: {
            dona_id: Number(id)
        }
    });

    console.log("CONFIGURACIONES DE LA DONA:", configuraciones);

    console.log("CONFIGURACIONES RECIBIDAS:", dataDona.configuracion);

      // Actualizar nombre de Dona
      if (dataDona.nombre !== undefined) {
         data.nombre = dataDona.nombre;
      }

      // Actualizar configuraciones
      if (dataDona.configuracion !== undefined) {
         data.configuracion = {
            update: dataDona.configuracion.map((item) => {
               const { id, ...campos } = item;

               return {
                  where: { id: Number(id) },
                  data: campos,
               };
            }),
         };
      }

      return await this.prisma.dona.update({
         where: {
            id: Number(id),
         },
         data,
         include: {
            configuracion: true,
         },
      });
   }
}

export default new DonaService();
