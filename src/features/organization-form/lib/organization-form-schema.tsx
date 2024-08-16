import * as z from 'zod';

export const organizationSchema = z.object({
  inn: z.string().min(1, 'INN is required'),
});
