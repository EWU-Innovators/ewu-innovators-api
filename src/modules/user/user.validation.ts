import z from 'zod';
import { AccountStatus } from '../../generated/prisma/enums.js';

export const changeUserRoleShcema = z
  .object({
    role: z.enum(['ADMIN', 'SUPER_ADMIN', 'MEMBER'], {
      error: 'Only SUPER_ADMIN, ADMIN and MEMBER role is avalable',
    }),
  })
  .strict();

export const changeUserStatusSchema = z.object({
  status: z.enum(AccountStatus, {
    error: 'Status can be ACTIVE or SUSPENDED',
  }),
});

export const createInvitaionSchema = z.object({
  email: z.email({ error: 'Invalid email address' }).trim(),
  designation: z
    .string({ error: 'Designation is required' })
    .trim()
    .min(1, { error: 'Designation is required' }),
  isused: z.boolean().default(false),
});

export const acceptInvitationSchema = z.object({
  name: z
    .string({ error: 'Name is required' })
    .trim()
    .min(3, { error: 'Name must be at least 3 characters' }),
  email: z.email({ error: 'Invalid email address' }).trim(),
  password: z
    .string({ error: 'Password is required' })
    .min(6, { error: 'Password must be at least 6 characters' })
    .max(20)
    .regex(/[A-Z]/, {
      error: 'Password must contain at least one uppercase letter',
    })
    .regex(/[a-z]/, {
      error: 'Password must contain at least one lowercase letter',
    })
    .regex(/[0-9]/, { error: 'Password must contain at least one number' })
    .regex(/[^A-Za-z0-9]/, {
      error: 'Password must contain at least one special character',
    }),
  token: z
    .string({ error: 'Token is required' })
    .trim()
    .min(1, { error: 'Token is required' }),
});

export type ChangeUserRoleDto = z.infer<typeof changeUserRoleShcema>;

export type ChangeUserStatusDto = z.infer<typeof changeUserStatusSchema>;

export type CreateInvitationDto = z.infer<typeof createInvitaionSchema>;

export type AcceptInvitationDto = z.infer<typeof acceptInvitationSchema>;
