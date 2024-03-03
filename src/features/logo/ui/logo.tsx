import styles from './logo.module.css';
import logo from '/vite.svg';

export const Logo = () => {
  return (
    <div className={styles.logoContainer}>
      <img className={styles.logo} src={logo} />
    </div>
  );
};
