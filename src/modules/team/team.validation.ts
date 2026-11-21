import z from 'zod';

export const createTeamSchema = z
  .object({
    name: z
      .string({ error: 'Team name is required' })
      .trim()
      .min(1, { error: 'Team name is required' }),
    description: z
      .string({ error: 'Description is required' })
      .trim()
      .min(1, { error: 'Description is required' })
      .max(300, { error: 'Description cannot exceed 300 characters' }),
    coverImage: z.url({ error: 'Give a valid url' }).optional(),
  })
  .strict();

export const updateTeamSchema = createTeamSchema
  .extend({
    isActive: z.boolean(),
  })
  .partial();

export type CreateTeamDto = z.infer<typeof createTeamSchema>;
export type UpdateTeamDto = z.infer<typeof updateTeamSchema>;
