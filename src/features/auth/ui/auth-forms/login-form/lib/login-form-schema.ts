import * as z from 'zod';

export const loginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must contain 6 characters'),
  remember: z.boolean(),
});
