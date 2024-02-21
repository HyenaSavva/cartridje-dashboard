import { InputText, type InputTextProps } from 'primereact/inputtext';
import { FC, ForwardedRef } from 'react';

export const Input: FC<InputTextProps> = (
  { ...params },
  ref: ForwardedRef<HTMLInputElement>
) => <InputText {...params} ref={ref} />;
