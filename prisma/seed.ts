import { prisma } from '../src/lib/prisma.js';

async function main() {
  const teamShowcase = await prisma.teamShowcase.create({
    data: {
      image:
        'https://res.cloudinary.com/kmgkfbsi/image/upload/v1797761139/maloy.png',
      displayOrder: 2,
      profileId: '91bb68e5-53dd-4a8e-be73-8e9a2ba3be7a',
    },
  });
  console.log(teamShowcase);
}
main();
