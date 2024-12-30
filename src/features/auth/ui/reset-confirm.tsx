import { Button } from 'primereact/button';
import { FC } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useValidateTokenQuery } from '@/entities/user';
import { useQueryParams } from '@/shared';
import { Confirm, MotionFallback } from '@/shared/ui';

const ConfirmButton: FC = () => {
  const navigate = useNavigate();
  const redirectToLogin = () => navigate('auth/login');

  return <Button onClick={redirectToLogin}>Back to Login</Button>;
};

export const ResetPasswordConfirm: FC = () => {
  const { email, token } = useQueryParams();
  const { error, data } = useValidateTokenQuery({ email, token });

  return (
    <MotionFallback>
      {error ? (
        <Confirm
          title='Error resetting your email!'
          subtitle='The token has expired. Please request a new email reset.'
          side={<i className='pi pi-refresh' />}
        >
          <ConfirmButton />
        </Confirm>
      ) : data ? (
        <Confirm
          title='Your email was reset!'
          subtitle='You can now login with your new password.'
          side={<i className='pi pi-verified' />}
        >
          <ConfirmButton />
        </Confirm>
      ) : (
        <Navigate to='/404' replace />
      )}
    </MotionFallback>
  );
};
