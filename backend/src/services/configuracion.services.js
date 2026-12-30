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
   async crearConfiguracion(dona_id, data) {
      const configuraciones = data.configuracion;
      return await this.prisma.$transaction(
         configuraciones.map(config =>
            this.prisma.configuracion.create({
               data: {
                  dona_id: Number(dona_id),
                  precio: config.precio,
                  cantidad: config.cantidad
               }
            })
         )
      )
   }
   //aplica para el borrado logico
   async editarConfiguracion(dona_id, data) {
      const configuraciones = data.configuracion;

      return await this.prisma.$transaction(
         configuraciones.map(config =>
            this.prisma.configuracion.update({
               where: {
                  id: Number(config.id),
                  dona_id: Number(dona_id)
               },
               data: {
                  precio: config.precio,
                  cantidad: config.cantidad,
                  activo: config.activo
               }
            })
        )
     )
   }


}

export default new ConfiguracionService;
