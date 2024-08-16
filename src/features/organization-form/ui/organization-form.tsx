import { Button } from 'primereact/button';
import { InputMask } from 'primereact/inputmask';
import { FC, useState } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { Organization, OrganizationCreateRequest } from '@/entities/organizations';
import { useFormValidation } from '@/shared/lib';
import { InputPlaceholder, useToast } from '@/shared/ui';
import { organizationSchema } from '../lib';

import styles from './organization-form.module.css';

interface OrganizationFormProps {
  hideForm: () => void;
  handleAction: (OrganizationCreateRequest: OrganizationCreateRequest) => Promise<Organization>;
  actionButtonLabel: string;
}

export const OrganizationForm: FC<OrganizationFormProps> = ({
  hideForm,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const { register, handleSubmit, errors } =
    useFormValidation<OrganizationCreateRequest>(organizationSchema);
  const { showSuccess, showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<OrganizationCreateRequest> = async (organizationCreateRequest) => {
    setIsLoading(true);
    const inn = organizationCreateRequest.inn.replace(/-/g, '');
    try {
      await handleAction({ inn });
      showSuccess('Organization processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    setIsLoading(false);
    hideForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.cell}>
        <label htmlFor='inn'>Inn</label>
        <InputMask
          {...register('inn')}
          id='inn'
          mask='999-999-999'
          placeholder='999-999-999'
          tooltip='INN - International Nonproprietary Name'
          tooltipOptions={{ showDelay: 1000, hideDelay: 1000, position: 'top' }}
        />
        {errors.inn ? (
          <span className={styles.error}>{errors.inn.message}</span>
        ) : (
          <InputPlaceholder height={16} />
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
