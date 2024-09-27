import { zodResolver } from '@hookform/resolvers/zod';
import { DefaultValues, FieldValues, useForm, UseFormProps } from 'react-hook-form';
import * as z from 'zod';

/**
 * Custom hook for form validation using `react-hook-form` and `zod`.
 *
 * @template T - The type of the form values.
 * @param {z.Schema<T>} formSchema - The Zod schema to validate the form values.
 * @param {DefaultValues<T>} [defaultValues] - The default values for the form fields.
 * @param {UseFormProps<T>} [options] - Additional options for the `useForm` hook.
 * @returns {object} An object containing form methods and state:
 * - `register`: Function to register an input or select element and apply validation rules.
 * - `handleSubmit`: Function to handle form submission.
 * - `setValue`: Function to set the value of a specific field.
 * - `getFieldState`: Function to get the state of a specific field.
 * - `getValues`: Function to get the current values of the form fields.
 * - `control`: The control object for the form.
 * - `errors`: An object containing form validation errors.
 * - `isSubmitting`: Boolean indicating if the form is currently being submitted.
 */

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
