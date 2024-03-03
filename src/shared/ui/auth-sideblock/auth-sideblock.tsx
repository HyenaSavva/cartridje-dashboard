import { FC } from 'react';
import imgSrc from '/auth.png';

import styles from './auth-sideblock.module.css';

export const AuthSideBlock: FC = () => {
  return (
    <section className={styles.side}>
      <img className={styles.img} src={imgSrc} alt='Auth Image' />
    </section>
  );
};
