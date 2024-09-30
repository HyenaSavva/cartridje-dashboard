import { Button } from 'primereact/button';
import { InputMask } from 'primereact/inputmask';
import { FC } from 'react';
import { Controller, SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';

import { Organization, OrganizationCreateRequest } from '@/entities/organizations';
import { useFormValidation } from '@/shared/lib';
import { FormField, useToast } from '@/shared/ui';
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
  const { handleSubmit, control, errors, isSubmitting } =
    useFormValidation<OrganizationCreateRequest>(organizationSchema);
  const { showSuccess, showError } = useToast();

  const onSubmit: SubmitHandler<OrganizationCreateRequest> = async (organizationCreateRequest) => {
    try {
      await handleAction(organizationCreateRequest);
      showSuccess('Organization processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    hideForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <FormField label='Inn' error={errors.inn?.message}>
        <Controller
          name='inn'
          control={control}
          render={({ field }) => (
            <InputMask
              {...field}
              unmask
              id='inn'
              mask='999-9999-999'
              placeholder='999-9999-999'
              tooltip='INN - International Nonproprietary Name'
              tooltipOptions={{ showDelay: 1000, hideDelay: 1000, position: 'top' }}
            />
          )}
        />
      </FormField>

      <FormField label='Bic' error={errors.bic?.message}>
        <Controller
          name='bic'
          control={control}
          render={({ field }) => (
            <InputMask
              {...field}
              unmask
              id='bic'
              mask='999-999-999'
              placeholder='999-999-999'
              tooltip='BIC - Bank Identifier Code'
              tooltipOptions={{ showDelay: 1000, hideDelay: 1000, position: 'top' }}
            />
          )}
        />
      </FormField>

      <FormField label='Checking' error={errors.checking?.message}>
        <Controller
          name='checking'
          control={control}
          render={({ field }) => (
            <InputMask
              {...field}
              unmask
              id='checking'
              mask='99999-99999-99999-99999'
              placeholder='99999-99999-99999-99999'
            />
          )}
        />
      </FormField>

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
