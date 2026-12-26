import { betterAuth } from 'better-auth';
import { emailOTP } from 'better-auth/plugins';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from './prisma.js';
import { MailService } from '../modules/mail/mail.service.js';
import slug from 'slug';

const mailService = new MailService();

const isProd = process.env.NODE_ENV === 'production';

export const auth = betterAuth({
  appName: 'EWU Innovators',
  basePath: '/v1/auth',
  trustedOrigins: [
    'https://ewuinnovators.com',
    'https://www.ewuinnovators.com',
    'https://dev.ewuinnovators.com',
    'http://localhost:3000',
  ],
  rateLimit: {
    window: 60,
    max: 30,
  },
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  session: { expiresIn: 2 * 24 * 60 * 60 },
  advanced: {
    database: {
      generateId: 'uuid',
    },
    useSecureCookies: isProd,
    crossSubDomainCookies: {
      enabled: isProd,
      domain: isProd ? '.ewuinnovators.com' : undefined,
    },
    defaultCookieAttributes: {
      sameSite: 'lax',
      secure: isProd,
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
          const invitation = await prisma.invitation.findUnique({
            where: {
              email: user?.email,
            },
          });

          if (
            !invitation ||
            invitation?.isUsed ||
            invitation?.expiresAt < new Date()
          ) {
            throw new Error(
              'Sign-up is invite-only. Valid invitation required.',
            );
          }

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
        after: async (user) => {
          const baseSlug = slug(user.name);
          const uniqueSlug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;

          const invitation = await prisma.invitation.findUnique({
            where: {
              email: user?.email,
            },
          });

          await prisma.profile.create({
            data: {
              userId: user.id,
              fullName: user.name,
              username: uniqueSlug,
              designation: invitation?.designation,
            },
          });
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  plugins: [
    emailOTP({
      sendVerificationOnSignUp: true,
      async sendVerificationOTP({ email, otp, type }) {
        await mailService.sendOtpEmail(email, otp, type);
      },
    }),
  ],
});
