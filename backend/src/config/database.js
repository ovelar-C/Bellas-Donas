import pg from 'pg';
import 'dotenv/config';

import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';

class Database {
   constructor() {
      this.adapter = new PrismaPg({
         connectionString: process.env.DATABASE_URL,
      });
      this.prisma = new PrismaClient({
         adapter: this.adapter,
      });
   }

   async connect() {
      try {
         await this.prisma.$queryRaw`SELECT 1`;
         console.log("PostgreSQL conectado correctamente");
      } catch (error) {
         console.log('Error al conectar con PostgreSQL', error);
         throw error;
      }
   }
   async disconnect() {
      await this.prisma.$disconnect();
      console.log("PostgreSQL desconectado");
   }
}

const database = new Database();
export default database;
/*
const { Pool } = pg;
const pool = new Pool({
   host: process.env.DB_HOST,
   port: process.env.DB_PORT,
   user: process.env.DB_USER,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_NAME,
   max: 10,

});

pool
   .query("SELECT 1 + 1 AS solucion")
   .then((result) => {
      console.log("DB conectada. test query", result.rows[0].solucion);
   })
   .catch((error) => {
      console.error("ERROR al conectar a DB:", error.message);
   });

export default pool;
*/
