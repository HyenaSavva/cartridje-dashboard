import { TaxType } from './constants';

export type Severity = 'success' | 'info' | 'warning' | 'danger' | null | undefined;

export type Tax = {
  id: number;
  name: string;
  type: TaxType;
  percent: number;
};

export type TaxByIdRequest = { id: number };

export type CreateTaxRequest = {
  name: string;
  type: TaxType;
  percent: number;
};
export type TaxRequest = CreateTaxRequest;

export type DeleteTaxRequest = { id: number };

export type UpdateTaxRequest = CreateTaxRequest & { id: number };
