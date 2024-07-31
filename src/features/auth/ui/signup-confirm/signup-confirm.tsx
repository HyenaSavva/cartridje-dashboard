import { FC } from 'react';
import { useValidateTokenQuery } from '@/entities/user';
import { useQueryParams } from '@/shared';
import { Confirm, ConfirmButton } from '@/shared/ui';

export const SignUpConfirm: FC = () => {
  const { email, token } = useQueryParams();
  const { error, data } = useValidateTokenQuery({ email, token });

  if (error) {
    return (
      <Confirm
        title='Error confirming your email!'
        subtitle='The token has expired. Please request a new confirmation email.'
        side={<i className='pi pi-exclamation-triangle' />}
      >
        <ConfirmButton />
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
        <ConfirmButton />
      </Confirm>
    );
  }
};
