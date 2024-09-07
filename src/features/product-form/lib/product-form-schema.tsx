import * as z from 'zod';
import { Currency } from '@/shared';

const enumCurrencies = Object.values(Currency) as [Currency, ...Currency[]];

export const productSchema = z.object({
  image: z.string().url('Image must be a valid URL').max(255).optional().or(z.literal('')),
  name: z.string().min(1, 'Name is required').max(40, 'Name is too long'),
  visible: z.boolean(),
  description: z.string().min(1, 'Description is required').max(255, 'Description is too long'),
  model: z.string().min(1, 'Model is required').max(40, 'Model is too long'),
  currency: z.enum(enumCurrencies, { errorMap: () => ({ message: 'Currency is required' }) }),
  price: z.number().positive('Price must be greater than zero'),
  stock: z.number().positive('Stock must be greater than zero'),
  categoryId: z.number().int().positive('Category is required'),
  manufacturerId: z.number().int().positive('Manufacturer is required'),
});
