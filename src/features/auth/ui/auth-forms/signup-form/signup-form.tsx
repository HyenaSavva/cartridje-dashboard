import { FC } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { useNavigate, Link, ErrorResponse } from 'react-router-dom';

import { SignupRequest, useRegisterMutation } from '@/entities/user';
import { useFormValidation } from '@/shared/lib';
import { Password, FormInput, FormTitle, useToast, AuthButton, MotionFallback } from '@/shared/ui';

import { signupFormSchema } from './signup-form-schema';

export const SignUpForm: FC = () => {
  const { register, handleSubmit, errors } = useFormValidation<SignupRequest>(signupFormSchema);
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [{ showError }, navigate] = [useToast(), useNavigate()];
  const {
    password: passwordError,
    name: nameError,
    email: emailError,
    confirmPassword: confirmPasswordError,
  } = errors;

  const onSubmit: SubmitHandler<SignupRequest> = async (registerRequest) => {
    try {
      const payload = await registerUser(registerRequest).unwrap();
      const redirectTo = payload.redirectTo;
      navigate(`/redirect/${redirectTo}/?email=${registerRequest.email}`);
    } catch (err) {
      showError((err as ErrorResponse).data?.message);
    }
  };

  return (
    <MotionFallback>
      <div className='flex flex-col items-center w-100 gap-1'>
        <FormTitle subtitle='To sign up, please fill in the fields below.'>Hello</FormTitle>
        <form onSubmit={handleSubmit(onSubmit)} className='form'>
          <FormInput {...register('name')} error={nameError?.message} label='Name' />
          <FormInput {...register('email')} error={emailError?.message} label='Email' />
          <Password {...register('password')} error={passwordError?.message} label='Password' />
          <Password
            {...register('confirmPassword')}
            error={confirmPasswordError?.message}
            label='Confirm Password'
          />
          <div style={{ userSelect: 'none' }}>
            Already have an account ? <Link to='/auth/login'>Login</Link>
          </div>
          <AuthButton loading={isLoading} buttonLabel='Register' />
        </form>
      </div>
    </MotionFallback>
  );
};
