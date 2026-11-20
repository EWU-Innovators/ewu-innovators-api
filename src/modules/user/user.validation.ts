import z from 'zod';

export const changeUserRoleShcema = z
  .object({
    role: z.enum(['ADMIN', 'SUPER_ADMIN', 'MEMBER'], {
      error: 'Only SUPER_ADMIN, ADMIN and MEMBER role is avalable',
    }),
  })
  .strict();

export const changeUserStatusSchema = z.object({
  status: z.enum(['ACTIVE', 'SUSPENDED'], {
    error: 'Status can be ACTIVE or SUSPENDED',
  }),
});

export type ChangeUserRoleDto = z.infer<typeof changeUserRoleShcema>;

export type ChangeUserStatusDto = z.infer<typeof changeUserStatusSchema>;
