import { prisma } from '../src/lib/prisma.js';

async function main() {
  const createRoles = await prisma.role.createMany({
    data: [
      {
        name: 'ADMIN',
      },
      {
        name: 'SUPER_ADMIN',
      },
    ],
  });
  console.log(createRoles);
}
main();
