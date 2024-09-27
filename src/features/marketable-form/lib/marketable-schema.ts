import * as z from 'zod';

export const marketableSchema = z.object({
  id: z.number().positive('ID must be greater than zero').max(999, 'ID is too long'),
});
