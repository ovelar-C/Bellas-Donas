import prisma from '../config/database.js';

async function testConnection() {
  try {
    await prisma.$connect();

    console.log('Conexión con Prisma exitosa');

    const donas = await prisma.dona.findMany();

    console.log('Donas encontradas:', donas);
  } catch (error) {
    console.error('Error de conexión:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
