import z from 'zod';

export const updateProfileSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, { error: 'Full name must be at least 3 characters long' }),
    coverImage: z.url().trim(),
    username: z
      .string()
      .trim()
      .min(3, { error: 'Username must be at least 3 characters long' }),
    image: z.url({ error: 'Give a valid image url' }),
    studentId: z.string().length(13, {
      error: 'Invalid Student ID format. Example: 2026-2-60-211',
    }),
    bio: z
      .string()
      .trim()
      .max(300, { error: 'Bio must not exceed 300 characters' }),
    socialLinks: z.json(),
    skills: z.array(z.string().trim().min(1, { error: "Can't be empty" })),
  })
  .partial();

export const editDesignationSchema = z
  .object({
    designation: z
      .string({ error: 'Designation is required' })
      .trim()
      .min(1, { error: 'Designation is required' }),
  })
  .partial();

export type UpdateProfileDto = z.infer<typeof updateProfileSchema>;

export type EditDesignationDto = z.infer<typeof editDesignationSchema>;
