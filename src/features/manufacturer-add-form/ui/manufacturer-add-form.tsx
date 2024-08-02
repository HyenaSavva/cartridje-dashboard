import { Dispatch } from '@reduxjs/toolkit';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';
import { FC, SetStateAction } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import {
  Manufacturer,
  ManufacturerCreateRequest,
  useCreateManufacturerMutation,
} from '@/entities/manufacturers';
import { useFormValidation } from '@/shared/lib';
import { useToast } from '@/shared/ui';
import { manufacturerSchema } from '../lib';

import styles from './manufacturer-add-form.module.css';

interface ManufacturerAddFormProps {
  // @ts-expect-error - dispatch type is wierd
  setManufacturers: Dispatch<SetStateAction<Manufacturer[] | null>>;
}

export const ManufacturerAddForm: FC<ManufacturerAddFormProps> = ({ setManufacturers }) => {
  const { register, handleSubmit } =
    useFormValidation<ManufacturerCreateRequest>(manufacturerSchema);
  const [createManufacturer, { isLoading }] = useCreateManufacturerMutation();
  const { toastRef, showToast } = useToast();

  const onSubmit: SubmitHandler<ManufacturerCreateRequest> = async (manufacturerCreateRequest) => {
    const { image, ...rest } = manufacturerCreateRequest;

    const request = {
      ...(image ? { image } : {}),
      ...rest,
    } as ManufacturerCreateRequest;

    try {
      const manufacturer = await createManufacturer(request).unwrap();
      setManufacturers((prev) => (prev ? [...prev, manufacturer] : [manufacturer]));

      showToast({
        severity: 'success',
        summary: 'Success',
        message: 'Manufacturer created successfully!',
      });
    } catch (err) {
      showToast({
        severity: 'error',
        summary: 'Error',
        message: (err as ErrorResponse).data.message,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <InputText {...register('name')} placeholder='Name' type='text' id='name' />
      <InputText {...register('description')} placeholder='Description' id='description' />
      <InputText {...register('image')} placeholder='Image' id='image' />

      <Toast ref={toastRef} />
      <Button loading={isLoading} type='submit' className={styles.button}>
        {isLoading ? <></> : <>Create</>}
      </Button>
    </form>
  );
};
