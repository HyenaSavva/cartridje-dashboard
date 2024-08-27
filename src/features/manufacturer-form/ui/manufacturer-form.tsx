import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { FC } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';

import { Manufacturer, ManufacturerCreateRequest } from '@/entities/manufacturers';
import { useFormValidation } from '@/shared/lib';
import { InputPlaceholder, useToast } from '@/shared/ui';
import { manufacturerSchema } from '../lib';

import styles from './manufacturer-form.module.css';

interface ManufacturerFormProps {
  hideForm: () => void;
  handleAction: (ManufacturerCreateRequest: ManufacturerCreateRequest) => Promise<Manufacturer>;
  actionButtonLabel: string;
}

export const ManufacturerForm: FC<ManufacturerFormProps> = ({
  hideForm,
  handleAction,
  actionButtonLabel = 'Action',
}) => {
  const { register, handleSubmit, errors, isSubmitting } =
    useFormValidation<ManufacturerCreateRequest>(manufacturerSchema);
  const { showSuccess, showError } = useToast();

  const onSubmit: SubmitHandler<ManufacturerCreateRequest> = async (manufacturerCreateRequest) => {
    const { image, ...rest } = manufacturerCreateRequest;
    const request = { ...(image ? { image } : {}), ...rest } as ManufacturerCreateRequest;

    try {
      await handleAction(request);
      showSuccess('Manufacturer created successfully!');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.cell}>
        <label htmlFor='name'>Name</label>
        <InputText {...register('name')} id='name' />
        {errors.name ? (
          <span className={styles.error}>{errors.name.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>

      <div className={styles.cell}>
        <label htmlFor='description'>Description</label>
        <InputText {...register('description')} id='description' />
        {errors.description ? (
          <span className={styles.error}>{errors.description.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>

      <div className={styles.cell}>
        <label htmlFor='image'>Image</label>
        <InputText {...register('image')} id='image' />
        {errors.image ? (
          <span className={styles.error}>{errors.image.message}</span>
        ) : (
          <InputPlaceholder height={16} />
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
