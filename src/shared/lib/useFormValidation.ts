import { zodResolver } from '@hookform/resolvers/zod';
import { DefaultValues, FieldValues, useForm, UseFormProps } from 'react-hook-form';

import * as z from 'zod';

export const useFormValidation = <T extends FieldValues>(
  formSchema: z.Schema<T>,
  defaultValues?: DefaultValues<T>,
  options?: UseFormProps<T>
) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
    getFieldState,
    getValues,
  } = useForm<T>({
    resolver: zodResolver(formSchema),
    defaultValues,
    ...options,
  });

  return {
    register,
    handleSubmit,
    setValue,
    getFieldState,
    getValues,
    control,
    errors,
    isSubmitting,
  };
};
