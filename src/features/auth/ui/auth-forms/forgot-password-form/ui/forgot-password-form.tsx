import { Toast } from 'primereact/toast';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { Link, ErrorResponse } from 'react-router-dom';

import { ForgotPasswordRequest, useForgotPasswordMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import { AuthButton, FormInput, FormTitle, useToast } from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { forgotPasswordFormSchema } from '../lib';

export const ForgotPasswordForm: FC = memo(() => {
  const { register, handleSubmit, errors } = useFormValidation(forgotPasswordFormSchema);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const { toastRef, showToast } = useToast();
  const emailError = errors['email']?.message;

  const onSubmit: SubmitHandler<ForgotPasswordRequest> = async (forgotPasswordRequest) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { redirectTo } = await forgotPassword(forgotPasswordRequest).unwrap(); // TODO: make use of redirectTo
      showToast({
        severity: 'success',
        summary: 'Success',
        message: 'Password reset email sent. Check your inbox.',
        life: 8000,
      });
    } catch (err) {
      showToast({
        severity: 'error',
        summary: 'Error',
        message: (err as ErrorResponse).data?.message,
      });
    }
  };

  return (
    <div className={styles.formBlock}>
      <FormTitle subtitle='Enter your email below to reset your password.'>
        Forgot password ?
      </FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <FormInput {...register('email')} error={emailError} label='Email' />
        <div
          style={{
            userSelect: 'none',
            display: 'flex',
            gap: '0.5rem',
          }}
        >
          <span>Already have an account ?</span>
          <Link to='/auth/login'>Login</Link>
        </div>
        <Toast ref={toastRef} />
        <AuthButton loading={isLoading} buttonLabel='Send' />
      </form>
    </div>
  );
});
