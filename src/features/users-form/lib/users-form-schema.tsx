import * as z from 'zod';
import { UserStates } from '@/entities/user';

export const usersSchema = z.object({
  name: z.string().min(1),
  email: z.string().min(1),
  password: z.string().min(6, 'Password must contain 6 characters'),
  state: z.enum(Object.values(UserStates) as [UserStates, ...UserStates[]]),
  roleId: z.number().min(1).max(999),
});
