import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { FC } from 'react';
import { Controller, SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { TaxRequest, Tax, TaxType } from '@/entities/tax';
import { useFormValidation } from '@/shared/lib';
import { FormField, useToast } from '@/shared/ui';
import { taxFormSchema } from '../lib';

import styles from './tax-form.module.css';

interface TaxFormProps {
  tax?: Tax;
  hideDialog: () => void;
  handleAction: (taxRequest: TaxRequest) => Promise<Tax>;
  actionButtonLabel: string;
}

export const TaxForm: FC<TaxFormProps> = ({
  tax,
  hideDialog,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const defaultValues = {
    name: tax?.name || '',
    percent: tax?.percent || 0,
    type: tax?.type || TaxType.Markup,
  };
  const { showSuccess, showError } = useToast();
  const { handleSubmit, isSubmitting, errors, control } = useFormValidation<TaxRequest>(
    taxFormSchema,
    defaultValues,
    { reValidateMode: 'onSubmit' }
  );

  const taxTypeOptions = Object.entries(TaxType).map(([value]) => ({
    value: value.toLowerCase(),
    name: value,
  }));

  const onSubmit: SubmitHandler<TaxRequest> = async (taxRequest) => {
    try {
      await handleAction(taxRequest);
      showSuccess('Tax processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    hideDialog();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <FormField label='Name' error={errors.name?.message}>
        <Controller
          name='name'
          control={control}
          render={({ field: { value, ...props } }) => (
            <InputText {...props} value={value} placeholder='Tax name' />
          )}
        />
      </FormField>

      <FormField label='Percent' error={errors.percent?.message}>
        <Controller
          name='percent'
          control={control}
          render={({ field }) => {
            const { value, onChange, ref, ...props } = field;
            return (
              <InputNumber
                {...props}
                prefix='%'
                minFractionDigits={2}
                maxFractionDigits={2}
                value={value}
                onValueChange={onChange}
                inputRef={ref}
              />
            );
          }}
        />
      </FormField>

      <FormField label='Type' error={errors.type?.message}>
        <Controller
          name='type'
          control={control}
          render={({ field: { value, ...props } }) => (
            <Dropdown
              {...props}
              value={value}
              options={taxTypeOptions}
              optionLabel='name'
              optionValue='value'
              placeholder='Select Tax Type'
            />
          )}
        />
      </FormField>
      <div className={styles.footer}>
        <Button onClick={() => hideDialog()} type='button' outlined className={styles.button}>
          Close
        </Button>
        <Button loading={isSubmitting} type='submit' className={styles.button}>
          {isSubmitting ? <></> : <>{actionButtonLabel}</>}
        </Button>
      </div>
    </form>
  );
};
