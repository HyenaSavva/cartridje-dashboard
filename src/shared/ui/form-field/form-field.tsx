import { FC, ReactElement } from 'react';
import { InputPlaceholder } from '..';

import styles from './form-field.module.css';

export const FormField: FC<{
  label?: string;
  error?: string;
  children: ReactElement | null;
}> = ({ label, error, children }) => (
  <div className={styles.cell}>
    {label && <label>{label}</label>}
    {children}
    {error ? <span className={styles.error}>{error}</span> : <InputPlaceholder height={16} />}
  </div>
);
