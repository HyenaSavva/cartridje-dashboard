import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import {
  useNavigate,
  useLocation,
  Link,
  ErrorResponse,
} from 'react-router-dom';

import { LoginRequest, setUser, useLoginMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import { useAppDispatch } from '@/shared/model';
import {
  Password,
  FormInput,
  FormTitle,
  FormOptions,
  useToast,
} from '@/shared/ui';
import styles from '../../auth-forms.module.css';
import { loginFormSchema } from '../lib';

export const LoginForm: FC = memo(() => {
  const { register, handleSubmit, errors } =
    useFormValidation<LoginRequest>(loginFormSchema);
  const [login, { isLoading }] = useLoginMutation();
  const { toastRef, showToast } = useToast();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const passwordError = errors['password']?.message;
  const emailError = errors['email']?.message;

  const onSubmit: SubmitHandler<LoginRequest> = async (loginRequest) => {
    try {
      const payload = await login(loginRequest).unwrap();
      dispatch(setUser(payload));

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
      <FormTitle subtitle='Enter your account details below.'>
        Welcome
      </FormTitle>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <FormInput
          {...register('email')}
          error={emailError}
          label='Email'
          placeholder='Email'
          icon='pi pi-envelope'
          type='email'
          id='email'
        />
        <Password
          {...register('password')}
          error={passwordError}
          label='Password'
          placeholder='Password'
          id='password'
        />
        <FormOptions {...register('remember')} id='remember'>
          <div style={{ userSelect: 'none' }}>
            <Link to='/auth/forgot-password'>Forgot Password</Link>
          </div>
        </FormOptions>
        <Toast ref={toastRef} />
        <Button
          loading={isLoading}
          type='submit'
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {isLoading ? <></> : <>Login</>}
        </Button>
      </form>
    </div>
  );
});
