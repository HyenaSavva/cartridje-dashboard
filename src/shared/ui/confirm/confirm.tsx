import { FC, ReactNode } from 'react';
import styles from './confirm.module.css';

interface ConfirmProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
  side?: ReactNode;
}

export const Confirm: FC<ConfirmProps> = ({ title, subtitle, children, side }) => {
  return (
    <div className={styles.cardContainer}>
      {side && <div className={styles.side}>{side}</div>}
      <div className={styles.card}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && children}
      </div>
    </div>
  );
};
