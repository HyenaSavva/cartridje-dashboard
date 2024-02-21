import { type PasswordProps as PrimePasswordProps } from 'primereact/password';
import { ForwardRefExoticComponent } from 'react';

export type PasswordProps = PrimePasswordProps & {
  error?: string;
};
export type PasswordComponent = ForwardRefExoticComponent<PasswordProps>;
