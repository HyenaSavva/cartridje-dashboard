import { Checkbox } from 'primereact/checkbox';
import { ComponentProps, FC, ForwardedRef, forwardRef, useState } from 'react';

import styles from './form-options.module.css';

interface FormOptionsProps
  extends Omit<ComponentProps<typeof Checkbox>, 'checked'> {
  id: string;
}

export const FormOptions: FC<FormOptionsProps> = forwardRef(
  ({ id, children, ...props }, ref: ForwardedRef<HTMLInputElement>) => {
    const [isChecked, setIsChecked] = useState(true);

    return (
      <section className={styles.signup}>
        <div className={styles.checkbox}>
          <Checkbox
            checked={isChecked}
            inputRef={ref}
            inputId={id}
            pt={{ input: { ...props, ref } }}
            onChange={(e) => setIsChecked(Boolean(e.checked))}
          />
          <label htmlFor={id}>Remember me</label>
        </div>
        {children}
      </section>
    );
  }
);
