import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { FC } from 'react';
import { Controller, SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { Market, MarketRequest } from '@/entities/market-places';
import { useFormValidation } from '@/shared/lib';
import { FormField, useToast } from '@/shared/ui';
import { marketPlacesSchema } from '../lib';

import styles from './market-places-form.module.css';

interface MarketFormProps {
  marketPlace?: Market;
  hideDialog: () => void;
  handleAction: (marketRequest: MarketRequest) => Promise<Market>;
  actionButtonLabel: string;
}

export const MarketPlacesForm: FC<MarketFormProps> = ({
  marketPlace,
  hideDialog,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const defaultValues = {
    taxId: marketPlace?.taxId,
  };
  const { showSuccess, showError } = useToast();
  const { handleSubmit, isSubmitting, errors, control } = useFormValidation<MarketRequest>(
    marketPlacesSchema,
    defaultValues,
    { reValidateMode: 'onSubmit' }
  );

  const onSubmit: SubmitHandler<MarketRequest> = async (marketRequest) => {
    try {
      await handleAction(marketRequest);
      showSuccess('Market processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    hideDialog();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <FormField label='Tax Id' error={errors.taxId?.message}>
        <Controller
          name='taxId'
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
