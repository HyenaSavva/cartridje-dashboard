import { Toast } from 'primereact/toast';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import {
  useNavigate,
  useLocation,
  Link,
  ErrorResponse,
} from 'react-router-dom';

import { SignupRequest, useRegisterMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import {
  Password,
  FormInput,
  FormTitle,
  useToast,
  AuthButton,
} from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { signupFormSchema } from '../lib';

export const SignUpForm: FC = memo(() => {
  const { register, handleSubmit, errors } =
    useFormValidation<SignupRequest>(signupFormSchema);
  const [registerUser, { isLoading }] = useRegisterMutation();
  const { toastRef, showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const passwordError = errors['password']?.message;
  const nameError = errors['name']?.message;
  const emailError = errors['email']?.message;
  const confirmPasswordError = errors['confirmPassword']?.message;

  const onSubmit: SubmitHandler<SignupRequest> = async (registerRequest) => {
    try {
      const payload = await registerUser(registerRequest).unwrap();
      console.log(payload);

      navigate(location.state?.from?.pathname);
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
      <FormTitle subtitle='To sign up, please fill in the fields below.'>
        Hello
      </FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <FormInput {...register('name')} error={nameError} label='Name' />
        <FormInput {...register('email')} error={emailError} label='Email' />
        <Password
          {...register('password')}
          error={passwordError}
          label='Password'
        />
        <Password
          {...register('confirmPassword')}
          error={confirmPasswordError}
          label='Confirm Password'
        />
        <div style={{ userSelect: 'none' }}>
          Already have an account ? <Link to='/auth/login'>Login</Link>
        </div>
        <Toast ref={toastRef} />
        <AuthButton loading={isLoading} buttonLabel='Register' />
      </form>
    </div>
  );
});
