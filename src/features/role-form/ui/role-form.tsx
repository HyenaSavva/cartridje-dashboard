import { Button } from 'primereact/button';
import { Dropdown, DropdownChangeEvent } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { FC, useState } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { Role, RoleCreateRequest, RoleType } from '@/entities/roles';
import { useFormValidation } from '@/shared/lib';
import { InputPlaceholder, useToast } from '@/shared/ui';
import { roleSchema } from '../lib';

import styles from './role-form.module.css';

interface RoleFormProps {
  hideForm: () => void;
  handleAction: (roleCreateRequest: RoleCreateRequest) => Promise<Role>;
  actionButtonLabel: string;
}

export const RoleForm: FC<RoleFormProps> = ({
  hideForm,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const { register, handleSubmit, errors } = useFormValidation<RoleCreateRequest>(roleSchema);
  const [selectedRoleType, setSelectedRoleType] = useState<Roles | null>(null);
  const { showSuccess, showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { onChange: registerOnChange, ...restTypeRegisterProps } = register('type');

  type Roles = keyof typeof RoleType;
  const roleTypeOptions = Object.entries(RoleType).map(([value]) => ({ value: value }));

  const onSubmit: SubmitHandler<RoleCreateRequest> = async (roleCreateRequest) => {
    setIsLoading(true);
    try {
      await handleAction(roleCreateRequest);
      showSuccess('Role processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    setIsLoading(false);
    hideForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.cell}>
        <label htmlFor='name'>Name</label>
        <InputText {...register('name')} placeholder='ex. Employee' type='text' id='name' />
        {errors.name ? (
          <span className={styles.error}>{errors.name.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>
      <div className={styles.cell}>
        <label htmlFor='type'>Type</label>
        <Dropdown
          value={selectedRoleType}
          options={roleTypeOptions}
          onChange={(e: DropdownChangeEvent) => {
            registerOnChange(e);
            setSelectedRoleType(e.value);
          }}
          {...restTypeRegisterProps}
          optionLabel='value'
          placeholder='Select type'
        />
        {errors.type ? (
          <span className={styles.error}>{errors.type.message}</span>
        ) : (
          <InputPlaceholder />
        )}
      </div>
      <div className={styles.footer}>
        <Button onClick={() => hideForm()} type='button' outlined className={styles.button}>
          Close
        </Button>
        <Button loading={isLoading} type='submit' className={styles.button}>
          {isLoading ? <></> : <>{actionButtonLabel}</>}
        </Button>
      </div>
    </form>
  );
};
