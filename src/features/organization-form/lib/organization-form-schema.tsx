import * as z from 'zod';

export const organizationSchema = z.object({
  inn: z
    .string()
    .regex(/^\d+$/, 'INN must contain only digits')
    .length(10, 'INN should be exactly 10 digits'),
  bic: z
    .string()
    .length(9, 'BIC should be exactly 9 digits')
    .regex(/^\d+$/, 'BIC must contain only digits'),
  checking: z
    .string()
    .length(20, 'Checking account should be exactly 20 digits')
    .regex(/^\d+$/, 'Checking account must contain only digits'),
});
