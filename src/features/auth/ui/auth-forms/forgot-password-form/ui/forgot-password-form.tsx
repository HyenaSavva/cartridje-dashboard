import { FC } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { Link, ErrorResponse } from 'react-router-dom';

import { ForgotPasswordRequest, useForgotPasswordMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import { AuthButton, FormInput, FormTitle, useToast } from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { forgotPasswordFormSchema } from '../lib';

export const ForgotPasswordForm: FC = () => {
  const { register, handleSubmit, errors } = useFormValidation(forgotPasswordFormSchema);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const { showError, showSuccess } = useToast();
  const emailError = errors['email']?.message;

  const onSubmit: SubmitHandler<ForgotPasswordRequest> = async (forgotPasswordRequest) => {
    try {
      const { redirectTo } = await forgotPassword(forgotPasswordRequest).unwrap(); // TODO: make use of redirectTo
      showSuccess('Password reset email sent. Check your inbox.', { life: 8000 });
    } catch (err) {
      showError((err as ErrorResponse).data?.message);
    }
  };

  return (
    <div className={styles.formBlock}>
      <FormTitle subtitle='Enter your email below to reset your password.'>
        Forgot password ?
      </FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <FormInput {...register('email')} error={emailError} label='Email' />
        <div className={styles.forgotOption}>
          <span>Already have an account ?</span>
          <Link to='/auth/login'>Login</Link>
        </div>
        <AuthButton loading={isLoading} buttonLabel='Send' />
      </form>
    </div>
  );
};
