import { Button } from 'primereact/button';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useValidateTokenQuery } from '@/entities/user';
import { useQueryParams } from '@/shared';
import { Confirm } from '@/shared/ui';

const ConfirmButton: FC = () => {
  const navigate = useNavigate();
  const redirectToLogin = () => navigate('auth/login');

  return <Button onClick={redirectToLogin}>Back to Login</Button>;
};

export const ResetPasswordConfirm: FC = () => {
  const { email, token } = useQueryParams();
  const { error, data } = useValidateTokenQuery({ email, token });

  if (error) {
    return (
      <Confirm
        title='Error reseting your email!'
        subtitle='The token has expired. Please request a new email reset.'
        side={<i className='pi pi-refresh' />}
      >
        <ConfirmButton />
      </Confirm>
    );
  }

  if (data) {
    return (
      <Confirm
        title='Your email was reseted!'
        subtitle='You can now login with your new password.'
        side={<i className='pi pi-verified' />}
      >
        <ConfirmButton />
      </Confirm>
    );
  }
};
