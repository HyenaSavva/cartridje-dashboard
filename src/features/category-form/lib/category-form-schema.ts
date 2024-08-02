import * as z from 'zod';

export const categorySchema = z.object({
  name: z.string().min(1).max(20),
  description: z.string().min(1).max(120),
  image: z.string().min(1).max(20),
});
