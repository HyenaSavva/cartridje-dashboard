import * as z from 'zod';

export const manufacturerSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long'),
  description: z.string().min(1, 'Description must be provided'),
  image: z.string().url('Image must be a valid URL').optional().or(z.literal('')),
});
