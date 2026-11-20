import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from './prisma.js';

export const auth = betterAuth({
  appName: 'EWU Innovators',
  basePath: '/api/v1/auth',
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  advanced: {
    database: {
      generateId: 'uuid',
    },
  },
  user: {
    additionalFields: {
      roleId: {
        type: 'string',
        required: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const defaultRole = await prisma.role.findUnique({
            where: { name: 'MEMBER' },
          });

          if (!user.roleId && defaultRole) {
            return {
              data: {
                ...user,
                roleId: defaultRole?.id,
              },
            };
          }
          return { data: user };
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
});
