import { hashear } from "../src/utils/bcrypt.js";
import database from "../src/config/database.js";
import 'dotenv/config';

const prisma = database.prisma;

async function main() {
   const nombre = process.env.ADMIN_NOMBRE
   const email = process.env.ADMIN_EMAIL;
   const password = process.env.ADMIN_PASSWORD;

   if (!nombre ||!email || !password) {
      throw new Error("Faltan credenciales iniciales");
   }

   const existeAdmin = await prisma.usuario.findUnique({
      where: {
         email
      }
   });
   if (existeAdmin) {
      console.log("el administrador ya existe");
      return;
   }

   const passHash = await hashear(password);
   await prisma.usuario.create({
      data: {
         nombre,
         email,
         password_hash: passHash
      }
   })
   console.log("administrador incial creado");

}
main()
   .catch((error) => {
      console.error("Error al crear admin", error);
      process.exitCode = 1;
   })
   .finally(async () => {
      await database.disconnect();
   });
