import z from 'zod';
import { ContentStatus } from '../../generated/prisma/enums.js';

export const createPostSchema = z
  .object({
    title: z
      .string({ error: 'Post title is required' })
      .trim()
      .min(1, { error: 'Post title is required' })
      .max(150, { error: 'Title cannot exceed 150 characters' }),
    content: z
      .string({ error: 'Post content is required' })
      .trim()
      .min(1, { error: 'Post content is required' }),
    coverImage: z.url({ error: 'Give a valid image URL' }).optional(),
    status: z
      .enum(ContentStatus, { error: 'Status can be PENDING or PUBLISHED' })
      .optional()
      .default(ContentStatus.PENDING),
  })
  .strict();

export const updatePostSchema = createPostSchema
  .omit({ status: true })
  .partial();

export type CreatePostDto = z.infer<typeof createPostSchema>;
export type UpdatePostDto = z.infer<typeof updatePostSchema>;
