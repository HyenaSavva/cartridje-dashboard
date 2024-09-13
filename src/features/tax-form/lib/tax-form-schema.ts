import * as z from 'zod';
import { TaxType } from '@/entities/tax';

const enumTypes = Object.values(TaxType) as [TaxType, ...TaxType[]];

export const taxFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(40, 'Name is too long'),
  percent: z
    .number()
    .positive('Percent must be greater than zero')
    .max(100, 'Percent must be less than 100'),
  type: z.enum(enumTypes, { errorMap: () => ({ message: 'Type is required' }) }),
});
