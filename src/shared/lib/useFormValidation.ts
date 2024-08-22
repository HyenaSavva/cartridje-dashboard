import { zodResolver } from '@hookform/resolvers/zod';
import { FieldValues, useForm } from 'react-hook-form';

import * as z from 'zod';
type FormProps<T> = z.Schema<T>; // validation schema

export const useFormValidation = <T extends FieldValues>(formSchema: FormProps<T>) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<T>({
    resolver: zodResolver(formSchema),
  });

  return { register, handleSubmit, setValue, errors, isSubmitting };
};
