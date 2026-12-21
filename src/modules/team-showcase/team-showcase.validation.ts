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

export const updateTeamShowcaseSchema = teamShowcaseSchema
  .extend({
    designation: z
      .string({ error: 'Designation is required' })
      .trim()
      .min(1, { error: 'Designation is required' }),
  })
  .partial();

export type TeamShowcaseDto = z.infer<typeof teamShowcaseSchema>;
export type UpdateTeamShowcaseDto = z.infer<typeof updateTeamShowcaseSchema>;
