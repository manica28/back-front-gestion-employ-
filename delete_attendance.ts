import prisma from './src/prisma/client.js';

async function main() {
  try {
    const result = await prisma.attendance.deleteMany({});
    console.log(`Supprimé ${result.count} enregistrements de présence.`);
    await prisma.$disconnect();
  } catch (error) {
    console.error('Erreur lors de la suppression des enregistrements de présence:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

main();