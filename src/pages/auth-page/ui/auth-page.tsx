import { AuthForm } from '@/features/auth-form';

import styles from './auth-page.module.css';

type AuthPageProps = { props?: string };

export const AuthPage = (props: AuthPageProps) => {
  return (
    <div className={styles.container}>
      <AuthForm />
    </div>
  );
};
