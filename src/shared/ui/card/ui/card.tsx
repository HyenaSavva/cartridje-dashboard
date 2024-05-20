import { FC } from 'react';
import styles from './card.module.css';

interface CardProps {}

export const Card: FC<CardProps> = () => {
  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <div className={styles.title}></div>
        <div className={styles.subtitle}></div>
      </header>
      <div className={styles.body}></div>
      <div className={styles.footer}></div>
    </div>
  );
};
