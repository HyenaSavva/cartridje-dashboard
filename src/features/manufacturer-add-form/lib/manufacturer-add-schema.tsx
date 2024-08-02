import * as z from 'zod';

export const manufacturerSchema = z.object({
  name: z.string(),
  description: z.string(),
  image: z.string(),
});
