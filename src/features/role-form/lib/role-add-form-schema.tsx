import * as z from 'zod';
import { RoleType } from '@/entities/roles';

export const roleSchema = z.object({
  name: z.string().min(1).max(20),
  type: z.enum(Object.values(RoleType) as [RoleType, ...RoleType[]]), // Convert TypeScript enum to Zod enum
});
