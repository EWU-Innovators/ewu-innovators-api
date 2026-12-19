import z from 'zod';

export const teamShowcaseSchema = z
  .object({
    image: z.url().trim().min(1, { error: 'Image url is required' }),
    displayOrder: z
      .number({ error: 'Display Order is required' })
      .nonnegative(),
    profileId: z.uuid(),
  })
  .strict();

export const updateTeamShowcaseSchema = teamShowcaseSchema.partial();

export type TeamShowcaseDto = z.infer<typeof teamShowcaseSchema>;
export type UpdateTeamShowcaseDto = z.infer<typeof updateTeamShowcaseSchema>;
