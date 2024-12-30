import { FC } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { useNavigate, useLocation, Link, ErrorResponse } from 'react-router-dom';

import { LoginRequest, setUser, useLoginMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import { useAppDispatch } from '@/shared/model';
import {
  Password,
  FormInput,
  FormTitle,
  FormOptions,
  useToast,
  AuthButton,
  MotionFallback,
} from '@/shared/ui';

import { loginFormSchema } from './login-form-schema';

export const LoginForm: FC = () => {
  const { register, handleSubmit, errors } = useFormValidation<LoginRequest>(loginFormSchema);
  const { password: passwordError, email: emailError } = errors;
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { showError } = useToast();

  const onSubmit: SubmitHandler<LoginRequest> = async (loginRequest) => {
    try {
      const payload = await login(loginRequest).unwrap();
      dispatch(setUser(payload));
    } catch (err) {
      showError((err as ErrorResponse).data?.message);
    }
  };

  return (
    <MotionFallback>
      <div className='form-block'>
        <FormTitle subtitle='Enter your account details below.'>Welcome</FormTitle>
        <form onSubmit={handleSubmit(onSubmit)} className='form'>
          <FormInput
            {...register('email')}
            error={emailError?.message}
            label='Email'
            placeholder='Email'
            icon='pi pi-envelope'
            type='email'
            id='email'
          />
          <Password
            {...register('password')}
            error={passwordError?.message}
            label='Password'
            placeholder='Password'
            id='password'
          />
          <FormOptions {...register('remember')} id='remember'>
            <div style={{ userSelect: 'none' }}>
              <Link to='/auth/forgot-password'>Forgot Password</Link>
            </div>
          </FormOptions>
          <AuthButton loading={isLoading} buttonLabel='Login' />
        </form>
      </div>
    </MotionFallback>
  );
};
