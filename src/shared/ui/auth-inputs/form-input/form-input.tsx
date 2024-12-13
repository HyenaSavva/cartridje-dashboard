import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';
import { FC, ForwardedRef, forwardRef, ComponentProps } from 'react';
import { InputPlaceholder } from '@/shared/ui';

import styles from './form-input.module.css';

interface FormInputProps extends ComponentProps<typeof InputText> {
  error?: string;
  icon?: string;
  label: string;
}

export const FormInput: FC<FormInputProps> = forwardRef(
  ({ error, icon, label, ...props }, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <div className={styles.forminput}>
        <label htmlFor={props?.id}>{label}</label>
        <IconField>
          <InputIcon className={icon}> </InputIcon>
          <InputText {...props} ref={ref} className={styles.primeinput} maxLength={34} />
        </IconField>
        {error ? <small>{error}</small> : <InputPlaceholder />}
      </div>
    );
  }
);
