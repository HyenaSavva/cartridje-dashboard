import { Button } from 'primereact/button';
import { Dropdown, DropdownChangeEvent } from 'primereact/dropdown';
import { InputNumber, InputNumberValueChangeEvent } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { FC, ReactElement, useEffect, useState } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { UserStates } from '@/entities/user';
import { User, UserCreateRequest } from '@/entities/users';
import { useFormValidation } from '@/shared/lib';
import { InputPlaceholder, Password, useToast } from '@/shared/ui';
import { usersSchema } from '../lib';

import styles from './users-form.module.css';

interface UsersFormProps {
  hideForm: () => void;
  handleAction: (userCreateRequest: UserCreateRequest) => Promise<User>;
  user: User;
  actionButtonLabel: string;
}

export const UsersForm: FC<UsersFormProps> = ({
  hideForm,
  handleAction,
  actionButtonLabel = 'Action',
  user,
}) => {
  const [selectedState, setSelectedState] = useState<UserStates | null>(user?.state || null);
  const {
    register,
    handleSubmit,
    setValue: setFieldValue,
    errors,
    isSubmitting,
  } = useFormValidation<UserCreateRequest>(usersSchema);
  const { onChange: registerStateOnChange, ...restStateRegisterProps } = register('state');
  const [roleId, setRoleId] = useState<number>(user?.roleId || 0);
  const { showSuccess, showError } = useToast();

  const usersStateOptions = Object.entries(UserStates).map(([value]) => ({
    value: value.toLocaleLowerCase(),
  }));

  useEffect(() => {
    if (user) {
      setFieldValue('name', user.name);
      setFieldValue('email', user.email);
      setFieldValue('roleId', user.roleId);
      setFieldValue('state', user.state);
    }
  }, []);

  const FormField: FC<{
    label: string;
    error?: string;
    children: ReactElement;
  }> = ({ label, error, children }) => (
    <div className={styles.cell}>
      <label>{label}</label>
      {children}
      {error ? <span className={styles.error}>{error}</span> : <InputPlaceholder height={16} />}
    </div>
  );

  const onSubmit: SubmitHandler<UserCreateRequest> = async (userCreateRequest) => {
    try {
      await handleAction(userCreateRequest);
      showSuccess('User processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    hideForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <FormField label='Name' error={errors.name?.message}>
          <InputText
            {...register('name')}
            placeholder='John Doe'
            type='text'
            defaultValue={user?.name}
          />
        </FormField>

        <FormField label='Email' error={errors.email?.message}>
          <InputText
            {...register('email')}
            placeholder='example@example.com'
            type='email'
            defaultValue={user?.email}
          />
        </FormField>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <div className={styles.cell}>
          <label>Password</label>
          <Password
            {...register('password')}
            placeholder='Password'
            error={errors.password?.message}
          />
        </div>

        <FormField label='Role ID' error={errors.roleId?.message}>
          <InputNumber
            value={roleId}
            onValueChange={(e: InputNumberValueChangeEvent) => {
              const id = e.target.value as number;
              setRoleId(id);
              setFieldValue('roleId', id);
            }}
            placeholder='ex. 123'
          />
        </FormField>
      </div>

      <div className={styles.cell}>
        <label htmlFor='state'>State</label>
        <Dropdown
          value={selectedState}
          options={usersStateOptions}
          onChange={(e: DropdownChangeEvent) => {
            setSelectedState(e.value);
            registerStateOnChange(e);
          }}
          {...restStateRegisterProps}
          optionLabel='value'
          placeholder='Select state'
        />
        {errors.state ? (
          <span className={styles.error}>{errors.state.message}</span>
        ) : (
          <InputPlaceholder />
        )}
      </div>

      <div className={styles.footer}>
        <Button onClick={() => hideForm()} type='button' outlined className={styles.button}>
          Close
        </Button>
        <Button loading={isSubmitting} type='submit' className={styles.button}>
          {isSubmitting ? <></> : <>{actionButtonLabel}</>}
        </Button>
      </div>
    </form>
  );
};
