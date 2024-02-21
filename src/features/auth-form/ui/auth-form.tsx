import { Button } from 'primereact/button';

import { FC, memo } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';

import { LoginRequest } from '@/entities/user';
import { useAppDispatch } from '@/shared/model';
import { Password } from '@/shared/ui';
import { LoginInput } from '@/shared/ui';
import { useAuthFormValidation } from '../lib';

import styles from './auth-form.module.css';

export const AuthForm: FC = memo(() => {
  const { register, handleSubmit, errors } = useAuthFormValidation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit: SubmitHandler<LoginRequest> = async () => {};

  return (
    <div className={styles.formBlock}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.option}>
          <LoginInput {...register('email')} error={errors['email']?.message} />
        </div>
        <div className={styles.option}>
          <Password
            {...register('password')}
            error={errors['password']?.message}
          />
          <label></label>
        </div>
        <Button type='submit'>Submit</Button>
      </form>
    </div>
  );
});
