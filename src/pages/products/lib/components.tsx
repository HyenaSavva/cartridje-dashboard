import { Product } from '@/entities/products';
import { formatCurrency } from '@/shared';

import styles from './components.module.css';

export const imageBodyTemplate = (rowData: Product) => {
  return <img src={rowData.image} alt={rowData.image!} className={styles.image} />;
};

export const priceBodyTemplate = (rowData: Product) => {
  return formatCurrency(rowData.price, rowData.currency);
};
