import { Currency } from '../model';

export const formatCurrency = (value: number, currency: Currency = Currency.rub) => {
  return currency.toUpperCase() + ' ' + value.toFixed(2);
};
