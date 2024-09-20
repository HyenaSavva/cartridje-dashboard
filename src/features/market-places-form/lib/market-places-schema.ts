import * as z from 'zod';

export const marketPlacesSchema = z.object({
  taxId: z.number().positive('TaxId must be greater than zero').max(14, 'TaxId is too long'),
});
