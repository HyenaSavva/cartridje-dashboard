import { Currency } from '@/shared';

export const currencyOptions = Object.values(Currency).map((currency) => ({
  value: currency,
  name: currency.toUpperCase(),
}));
