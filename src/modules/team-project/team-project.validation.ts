import z from 'zod';
import { ContentStatus } from '../../generated/prisma/enums.js';

export const createTeamProjectSchema = z
  .object({
    title: z
      .string({ error: 'Title is required' })
      .trim()
      .min(1, { error: 'Title is required' })
      .max(150, { error: 'Title cannot exceed 150 characters' }),
    description: z.string().trim().optional(),
    coverImage: z.url({ error: 'Give a valid image URL' }).optional(),
    liveUrl: z.url({ error: 'Give a valid live URL' }).optional(),
    githubClientUrl: z
      .url({ error: 'Give a valid GitHub client URL' })
      .optional(),
    githubServerUrl: z
      .url({ error: 'Give a valid GitHub server URL' })
      .optional(),
    tags: z
      .array(z.string().trim().min(1, { error: 'Tag cannot be empty' }))
      .default([]),
    participantIds: z
      .array(z.uuid({ error: 'Each participant ID must be a valid UUID' }))
      .nonempty({ error: "Provide at least one participant's ID" }),
    teamId: z.uuid({ error: 'Give a valid team ID' }).optional(),
    status: z
      .enum(ContentStatus, {
        error: 'Status can be PENDING, PUBLISHED or REJECTED',
      })
      .default(ContentStatus.PENDING),
  })
  .strict();

export const updateTeamProjectSchema = createTeamProjectSchema
  .omit({
    status: true,
  })
  .partial();

export const rejectTeamProjectSchema = z
  .object({
    reasonForRejection: z
      .string({ error: 'Rejection reason is required' })
      .trim()
      .min(1, { error: 'Rejection reason cannot be empty' })
      .max(200, { error: "Can't exceed 200 characters" }),
  })
  .strict();

export type CreateTeamProjectDto = z.infer<typeof createTeamProjectSchema>;
export type UpdateTeamProjectDto = z.infer<typeof updateTeamProjectSchema>;
export type RejectTeamProjectDto = z.infer<typeof rejectTeamProjectSchema>;
