import { Button } from 'primereact/button';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryParams } from '@/shared';
import { Confirm, MotionFallback } from '@/shared/ui';

export const SignUpRedirect: FC = () => {
  const { email } = useQueryParams();
  const navigate = useNavigate();
  const subtitle = `Confirm your email at address "${email}" by clicking the link we sent you.`;

  const resendConfirmation = () => {}; //TODO: implement resendConfirmation request

  return (
    <MotionFallback>
      <Confirm
        title='Confirm your email'
        subtitle={subtitle}
        side={<i className='pi pi-envelope' />}
      >
        <div className='flex justify-start gap-4'>
          <Button outlined onClick={() => navigate('auth/login')}>
            Back to Login
          </Button>
          <Button onClick={resendConfirmation}>Resend Confirmation</Button>
        </div>
      </Confirm>
    </MotionFallback>
  );
};
