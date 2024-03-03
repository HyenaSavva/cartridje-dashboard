import { Password as PrimePassword } from 'primereact/password';
import { FC, ForwardedRef, forwardRef, ComponentProps } from 'react';
import { InputPlaceholder } from '@/shared/ui';

import styles from './password.module.css';

interface PasswordProps extends ComponentProps<typeof PrimePassword> {
  error?: string;
  label: string;
}

export const Password: FC<PasswordProps> = forwardRef(
  (
    { error, label, placeholder, id, ...props },
    ref: ForwardedRef<HTMLInputElement>
  ) => {
    return (
      <div className={styles.password}>
        <label htmlFor={id}>{label}</label>
        <PrimePassword
          feedback={false}
          placeholder={placeholder}
          toggleMask
          inputRef={ref}
          inputId={id}
          inputClassName={styles.primepassword}
          pt={{
            input: { ...props },
            showIcon: { cursor: 'pointer' },
            hideIcon: { cursor: 'pointer' },
          }}
          maxLength={34}
        />
        {error ? <small>{error}</small> : <InputPlaceholder />}
      </div>
    );
  }
);
