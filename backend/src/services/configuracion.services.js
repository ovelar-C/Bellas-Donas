import database from "../config/database.js";

class ConfiguracionService{
   constructor(){
      this.prisma = database.prisma;
   }

   async obtenerTodos() {
      return await this.prisma.configuracion.findMany({
         include: {
            dona: true,
         }
      });
   }

   //no hace falta buscar por id si ya la dona lo hace xd
   async obtenerId(id) {
      return await this.prisma.configuracion.findUnique({
         where: {
            dona_id: Number(id)
         },
         include: {
            dona: true
         }
      })
   }
}

export default new ConfiguracionService;
