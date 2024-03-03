import { InputText, type InputTextProps } from 'primereact/inputtext';
import { FC, ForwardedRef } from 'react';

export const Input: FC<InputTextProps> = (
  { ...props },
  ref: ForwardedRef<HTMLInputElement>
) => <InputText {...props} ref={ref} />;
