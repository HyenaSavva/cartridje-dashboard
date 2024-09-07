import { Currency } from '@/shared';

export type Product = {
  id: number;
  name: string;
  categoryId: number;
  manufacturerId: number;
  description: string;
  image: string;
  model: string;
  currency: Currency;
  price: number;
  stock: number;
  visible: boolean;
};

export type ProductRequest = {
  name: string;
  categoryId: number;
  manufacturerId: number;
  description: string;
  image?: string;
  model: string;
  currency: Currency;
  price: number;
  stock: number;
  visible: boolean;
};
