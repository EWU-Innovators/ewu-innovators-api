import { prisma } from '../src/lib/prisma.js';

async function main() {
  const createRoles = await prisma.role.create({
    data: {
      name: 'MEMBER',
    },
  });
  console.log(createRoles);
}
main();
