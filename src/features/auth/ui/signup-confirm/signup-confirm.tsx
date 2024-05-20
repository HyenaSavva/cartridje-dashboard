import { Button } from 'primereact/button';
import { FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useValidateTokenQuery } from '@/entities/user';
import { Confirm } from '@/shared/ui';

import styles from './signup-confirm.module.css';

export const SignUpConfirm: FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const email = searchParams.get('email') as string;
  const token = searchParams.get('token') as string;
  const { error, data } = useValidateTokenQuery({ email, token });
  const redirectToLogin = () => navigate('auth/login');

  if (error) {
    return (
      <Confirm
        title='Error confirming your email!'
        subtitle='The token has expired. Please request a new confirmation email.'
        side={<i className='pi pi-exclamation-triangle' />}
      >
        <div className={styles.options}>
          <Button onClick={redirectToLogin}>Back to Login</Button>
        </div>
      </Confirm>
    );
  }

  if (data) {
    return (
      <Confirm
        title='Your email was confirmed!'
        subtitle='Thank you for confirming your email.'
        side={<i className='pi pi-verified' />}
      >
        <div className={styles.options}>
          <Button onClick={redirectToLogin}>Back to Login</Button>
        </div>
      </Confirm>
    );
  }
};
