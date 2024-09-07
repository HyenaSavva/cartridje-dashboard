import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputSwitch } from 'primereact/inputswitch';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';

import { FC } from 'react';
import { SubmitHandler, Controller } from 'react-hook-form';

import { useGetCategoriesQuery } from '@/entities/categories';
import { useGetManufacturersQuery } from '@/entities/manufacturers';
import type { Product, ProductRequest } from '@/entities/products';
import { useToast, useFormValidation, Currency } from '@/shared';
import { FormField } from '@/shared/ui';
import { productSchema, currencyOptions } from '../lib';

import styles from './product-form.module.css';

interface ProductFormProps {
  hideForm: () => void;
  handleAction: (productRequest: ProductRequest) => Promise<Product>;
  product?: Product;
  actionButtonLabel: string;
}

export const ProductForm: FC<ProductFormProps> = ({
  hideForm,
  handleAction,
  actionButtonLabel = 'Action',
  product,
}) => {
  const defaultValues = {
    name: product?.name || '',
    image: product?.image || '',
    description: product?.description || '',
    model: product?.model || '',
    price: product?.price || 0,
    stock: product?.stock || 0,
    visible: Boolean(product?.visible) ?? false,
    currency: product?.currency || Currency.rub,
    categoryId: product?.categoryId || 0,
    manufacturerId: product?.manufacturerId || 0,
  };

  const { data: manufacturerData } = useGetManufacturersQuery();
  const { data: categoryData } = useGetCategoriesQuery();

  const { handleSubmit, control, errors, isSubmitting } = useFormValidation<ProductRequest>(
    productSchema,
    defaultValues,
    { reValidateMode: 'onSubmit' }
  );
  const { showSuccess, showError } = useToast();

  const categoryOptions =
    categoryData?.map(({ id, name }) => ({ value: id, name: `${id} - ${name}` })) || [];
  const manufacturerOptions =
    manufacturerData?.map(({ id, name }) => ({ value: id, name: `${id} - ${name}` })) || [];

  const onSubmit: SubmitHandler<ProductRequest> = async ({ image, ...productRequest }) => {
    try {
      await handleAction({ ...(image ? { image } : {}), ...productRequest });
      showSuccess('Product processed successfully');
    } catch (err) {
      const {
        message,
        details: { cause },
      } = (err as ErrorResponse).data;
      showError(message, { summary: cause });
    }
    hideForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <FormField>
        <section className={styles.imageContainer}>
          {product?.image ? (
            <img src={product?.image} alt={product?.name} className={styles.image} />
          ) : (
            <div className={styles.image}>
              <i className='pi pi-image' style={{ fontSize: '2.5rem' }}></i>
            </div>
          )}
        </section>
      </FormField>

      <FormField label='Image' error={errors.image?.message}>
        <Controller
          name='image'
          control={control}
          render={({ field }) => <InputText {...field} placeholder='https://www.image.com' />}
        />
      </FormField>

      <div className={styles.nameField}>
        <FormField label='Name' error={errors.name?.message}>
          <Controller
            name='name'
            control={control}
            render={({ field }) => <InputText {...field} placeholder='ex. EPSON' />}
          />
        </FormField>

        <div>
          <FormField label='Visible' error={errors.visible?.message}>
            <Controller
              name='visible'
              control={control}
              render={({ field: { value, ...props } }) => (
                <InputSwitch checked={value} {...props} />
              )}
            />
          </FormField>
        </div>
      </div>

      <FormField label='Description' error={errors.description?.message}>
        <Controller
          name='description'
          control={control}
          render={({ field }) => <InputTextarea {...field} autoResize placeholder='Description' />}
        />
      </FormField>

      <FormField label='Model' error={errors.model?.message}>
        <Controller
          name='model'
          control={control}
          render={({ field }) => <InputText {...field} placeholder='ex. L3150' />}
        />
      </FormField>

      <div className={styles.formRow}>
        <FormField label='Currency' error={errors.currency?.message}>
          <Controller
            name='currency'
            control={control}
            render={({ field: { value, ...props } }) => (
              <Dropdown
                {...props}
                value={value}
                options={currencyOptions}
                optionLabel='name'
                optionValue='value'
                placeholder='Select currency'
              />
            )}
          />
        </FormField>

        <FormField label='Price' error={errors.price?.message}>
          <Controller
            name='price'
            control={control}
            render={({ field }) => {
              const { value, onChange, ref, ...props } = field;
              return (
                <InputNumber
                  {...props}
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

        <FormField label='Stock' error={errors.stock?.message}>
          <Controller
            name='stock'
            control={control}
            render={({ field }) => {
              const { value, onChange, ref, ...props } = field;
              return (
                <div className='p-inputgroup'>
                  <i
                    className='p-inputgroup-addon pi pi-box'
                    style={{ display: 'flex', alignContent: 'center' }}
                  />
                  <InputNumber {...props} value={value} onValueChange={onChange} inputRef={ref} />
                </div>
              );
            }}
          />
        </FormField>
      </div>

      <div className={styles.formRow}>
        <FormField label='Category Id' error={errors.categoryId?.message}>
          <Controller
            name='categoryId'
            control={control}
            render={({ field: { value, ...props } }) => (
              <Dropdown
                {...props}
                value={value}
                options={categoryOptions}
                optionLabel='name'
                optionValue='value'
                placeholder='Select currency'
              />
            )}
          />
        </FormField>

        <FormField label='Manufacturer Id' error={errors.categoryId?.message}>
          <Controller
            name='manufacturerId'
            control={control}
            render={({ field: { value, ...props } }) => (
              <Dropdown
                {...props}
                value={value}
                options={manufacturerOptions}
                optionLabel='name'
                optionValue='value'
                placeholder='Select manufacturer'
              />
            )}
          />
        </FormField>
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
