import pg from 'pg';
import 'dotenv/config';

import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';
//adaptador a postgresql
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, });
//instancia de Prisma
const prisma = new PrismaClient({
   adapter,
});

export default prisma;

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
