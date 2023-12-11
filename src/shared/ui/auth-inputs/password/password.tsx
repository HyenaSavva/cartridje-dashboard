import { Password as PrimePassword } from 'primereact/password';
import { ForwardedRef, forwardRef } from 'react';
import type { PasswordComponent } from './types';

export const Password: PasswordComponent = forwardRef(
  ({ error, ...params }, ref: ForwardedRef<PrimePassword>) => {
    return (
      <>
        <PrimePassword
          {...params}
          placeholder='Password'
          feedback={false}
          toggleMask
          ref={ref}
        />
        <label>{error}</label>
      </>
    );
  }
);
