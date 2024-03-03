import { Toast } from 'primereact/toast';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';

import { ResetPasswordRequest, useResetPasswordMutation } from '@/entities/user';
import { useFormValidation, useGetQueryParams } from '@/shared/lib';
import {
  AuthButton,
  FormTitle,
  Password,
  useToast
} from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { resetPasswordFormSchema } from '../lib';

type FormValuesProps = {
  password: string;
  confirmPassword: string;
};

export const ResetPasswordForm: FC = memo(() => {
  const {
    register, handleSubmit, errors
  } = useFormValidation<FormValuesProps>(
    resetPasswordFormSchema
  );
  const [, { isLoading }] = useResetPasswordMutation();
  const { toastRef, showToast } = useToast();
  const { email, token } = useGetQueryParams(['email', 'token']);
  const { password: passwordError, confirmPassword: confirmPasswordError } = errors;

  const onSubmit: SubmitHandler<FormValuesProps> = async (credentials) => {
    try {
      const resetPasswordRequest: ResetPasswordRequest = {
        ...credentials,
        email: email || '',
        token: token || '',
      };
      console.log(resetPasswordRequest);
    } catch (err) {
      showToast({
        severity: 'error',
        summary: 'Error',
        message: (err as ErrorResponse).data?.message,
      });
      console.log(err);
    }
  };

  return (
    <div className={styles.formBlock}>
      <FormTitle subtitle='Enter your new password below.'>
        Reset password
      </FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <Password
          {...register('password')}
          error={passwordError?.message}
          label='Password'
        />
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
