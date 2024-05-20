import { FC, ReactNode } from 'react';

import styles from './form-title.module.css';

interface FormTitleProps {
  children: ReactNode;
  subtitle?: string;
}

export const FormTitle: FC<FormTitleProps> = ({ children, subtitle }) => {
  return (
    <header className={styles.header}>
      <div className={styles.title}>{children}</div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
};
