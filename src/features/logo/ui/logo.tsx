import styles from './logo.module.css';
import logo from '/vite.svg';

type LogoProps = { props?: never };

export const Logo = (props: LogoProps) => {
  return (
    <div className={styles.logoContainer}>
      <img className={styles.logo} src={logo} />
    </div>
  );
};
