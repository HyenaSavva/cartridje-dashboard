import { Button } from 'primereact/button';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryParams } from '@/shared';
import { Confirm } from '@/shared/ui';

import styles from './signup-redirect.module.css';

export const SignUpRedirect: FC = () => {
  const { email } = useQueryParams();
  const navigate = useNavigate();
  const subtitle = `Confirm your email at address "${email}" by clicking the link we sent you.`;

  const resendConfirmation = () => {}; //TODO: implement resendConfirmation request

  return (
    <Confirm title='Confirm your email' subtitle={subtitle} side={<i className='pi pi-envelope' />}>
      <div className={styles.options}>
        <Button outlined onClick={() => navigate('auth/login')}>
          Back to Login
        </Button>
        <Button onClick={resendConfirmation}>Resend Confirmation</Button>
      </div>
    </Confirm>
  );
};
