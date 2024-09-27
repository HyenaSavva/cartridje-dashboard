import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { FC } from 'react';
import { Controller, SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';

import { Marketable, MarketableRequest } from '@/entities/marketables';
import { useFormValidation } from '@/shared/lib';
import { FormField, useToast } from '@/shared/ui';
import { marketableSchema } from '../lib';  

import styles from './marketable-form.module.css';

interface MarketFormProps {
  marketable?: Marketable;
  hideDialog: () => void;
  handleAction: (marketableRequest: MarketableRequest) => Promise<Marketable>;
  actionButtonLabel: string;
}

export const MarketableForm: FC<MarketFormProps> = ({
  marketable,
  hideDialog,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const defaultValues = {
    id: marketable?.id,
  };
  const { showSuccess, showError } = useToast();
  const { handleSubmit, isSubmitting, errors, control } = useFormValidation<MarketableRequest>(
    marketableSchema,
    defaultValues,
    { reValidateMode: 'onSubmit' }
  );

  const onSubmit: SubmitHandler<MarketableRequest> = async (marketableRequest) => {
    try {
      await handleAction(marketableRequest);
      showSuccess('Marketable processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    hideDialog();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <FormField label='ID' error={errors.id?.message}>
        <Controller
          name='id'
          control={control}
          render={({ field }) => {
            const { value, onChange, ref, ...props } = field;
            return (
              <InputNumber
                {...props}
                useGrouping={false}
                value={value}
                onValueChange={onChange}
                inputRef={ref}
              />
            );
          }}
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
