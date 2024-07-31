import { Toast } from 'primereact/toast';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse, useNavigate } from 'react-router-dom';

import {
  ResetPasswordRequest,
  useResetPasswordMutation,
  useConfirmTokenQuery,
} from '@/entities/user';
import { useQueryParams } from '@/shared';
import { useFormValidation } from '@/shared/lib';
import { AuthButton, Confirm, FormTitle, Password, useToast, ConfirmButton } from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { resetPasswordFormSchema } from '../lib';

type FormValuesProps = {
  password: string;
  confirmPassword: string;
};

export const ResetPasswordForm: FC = memo(() => {
  const { register, handleSubmit, errors } =
    useFormValidation<FormValuesProps>(resetPasswordFormSchema);
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const { toastRef, showToast } = useToast();
  const navigate = useNavigate();
  const { email, token } = useQueryParams();
  const { error: tokenError } = useConfirmTokenQuery({ email, token });
  const { password: passwordError, confirmPassword: confirmPasswordError } = errors;

  const onSubmit: SubmitHandler<FormValuesProps> = async (credentials) => {
    try {
      const resetPasswordRequest: ResetPasswordRequest = {
        ...credentials,
        email: email || '',
        token: token || '',
      };

      await resetPassword(resetPasswordRequest).unwrap();

      navigate('auth/login');
    } catch (err) {
      showToast({
        severity: 'error',
        summary: 'Error',
        message: (err as ErrorResponse).data?.message,
      });
    }
  };

  if (tokenError) {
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

  return (
    <div className={styles.formBlock}>
      <FormTitle subtitle='Enter your new password below.'>Reset password</FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <Password {...register('password')} error={passwordError?.message} label='Password' />
        <Password
          {...register('confirmPassword')}
          error={confirmPasswordError?.message}
          label='Confirm Password'
        />
        <Toast ref={toastRef} />
        <AuthButton loading={isLoading} buttonLabel='Send' />
      </form>
    </div>
  );
});
