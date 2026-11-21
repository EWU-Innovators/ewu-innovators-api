import slug from 'slug';
import { prisma } from '../src/lib/prisma.js';

async function main() {
  const teams = await prisma.team.createMany({
    data: [
      {
        name: 'Web Developement',
        slug: slug('Web Developement'),
        description: 'This is a software development team',
      },
      {
        name: 'Cyber Security',
        slug: slug('Cyber Security'),
        description: 'This is a security team',
      },
    ],
  });
  console.log(teams);
}
main();
