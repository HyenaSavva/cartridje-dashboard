import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { FC, useState } from 'react';
import { SubmitHandler } from 'react-hook-form';
import { ErrorResponse } from 'react-router-dom';
import { Category, CategoryCreateRequest } from '@/entities/categories';
import { useFormValidation } from '@/shared/lib';
import { InputPlaceholder } from '@/shared/ui';
import { categorySchema } from '../lib';

import styles from './category-form.module.css';

type ToastFunction = (message: string) => void;

interface CategoryFormProps {
  setVisible: (value: boolean) => void;
  handleAction: (categoryRequest: CategoryCreateRequest) => Promise<Category>;
  actionButtonLabel: string;
  showSuccess: ToastFunction;
  showError: ToastFunction;
}

export const CategoryForm: FC<CategoryFormProps> = ({
  setVisible,
  handleAction,
  showSuccess,
  showError,
  actionButtonLabel = 'Action',
}) => {
  const { register, handleSubmit, errors } =
    useFormValidation<CategoryCreateRequest>(categorySchema);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<CategoryCreateRequest> = async (categoryRequest) => {
    setIsLoading(true);
    try {
      await handleAction(categoryRequest);
      showSuccess('Role processed successfully');
    } catch (err) {
      showError((err as ErrorResponse).data.message);
    }
    setIsLoading(false);
    setVisible(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.cell}>
        <label htmlFor='name'>Name</label>
        <InputText {...register('name')} placeholder='Name' type='text' id='name' />
        {errors.name ? (
          <span className={styles.error}>{errors.name.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>
      <div className={styles.cell}>
        <label htmlFor='description'>Description</label>
        <InputTextarea {...register('description')} placeholder='Description' id='description' />
        {errors.description ? (
          <span className={styles.error}>{errors.description.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>
      <div className={styles.cell}>
        <label htmlFor='image'>Image</label>
        <InputText {...register('image')} placeholder='Image' id='image' />
        {errors.image ? (
          <span className={styles.error}>{errors.image.message}</span>
        ) : (
          <InputPlaceholder height={16} />
        )}
      </div>
      <div className={styles.footer}>
        <Button onClick={() => setVisible(false)} type='button' outlined className={styles.button}>
          Close
        </Button>
        <Button loading={isLoading} type='submit' className={styles.button}>
          {isLoading ? <></> : <>{actionButtonLabel}</>}
        </Button>
      </div>
    </form>
  );
};
