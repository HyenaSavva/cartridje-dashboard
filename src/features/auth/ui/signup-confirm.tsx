import { FC } from 'react';
import { Navigate } from 'react-router-dom';
import { useValidateTokenQuery } from '@/entities/user';
import { useQueryParams } from '@/shared';
import { Confirm, ConfirmButton, MotionFallback } from '@/shared/ui';

export const SignUpConfirm: FC = () => {
  const { email, token } = useQueryParams();
  const { error, data } = useValidateTokenQuery({ email, token });

  return (
    <MotionFallback>
      {error ? (
        <Confirm
          title='Error confirming your email!'
          subtitle='The token has expired. Please request a new confirmation email.'
          side={<i className='pi pi-exclamation-triangle' />}
        >
          <ConfirmButton />
        </Confirm>
      ) : data ? (
        <Confirm
          title='Your email was confirmed!'
          subtitle='Thank you for confirming your email.'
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
