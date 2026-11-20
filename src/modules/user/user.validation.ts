import z from 'zod';

export const changeUserRoleShcema = z
  .object({
    role: z.enum(['ADMIN', 'SUPER_ADMIN', 'MEMBER'], {
      error: 'Only ADMIN and SUPER_ADMIN role is avalable',
    }),
  })
  .strict();

export type ChangeUserDto = z.infer<typeof changeUserRoleShcema>;
