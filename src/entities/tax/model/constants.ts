import { Severity } from './types';

export enum TaxType {
  Markup = 'markup',
  VAT = 'vat',
}

export const StatusSeverity: Record<TaxType, Severity> = {
  [TaxType.Markup]: 'warning',
  [TaxType.VAT]: 'info',
};
