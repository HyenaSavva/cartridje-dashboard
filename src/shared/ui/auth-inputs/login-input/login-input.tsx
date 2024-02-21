import { InputText } from 'primereact/inputtext';
import { FC, ForwardedRef, forwardRef } from 'react';

type LoginInputProps = {
  error?: string;
};

export const LoginInput: FC<LoginInputProps> = forwardRef(
  ({ error, ...params }, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <>
        <label htmlFor='email'>Email</label>
        <span className='p-input-icon-right'>
          <i className='pi pi-envelope' />
          <InputText
            {...params}
            placeholder='Email'
            type='email'
            id='email'
            ref={ref}
          />
        </span>
        <small>{error}</small>
      </>
    );
  }
);
