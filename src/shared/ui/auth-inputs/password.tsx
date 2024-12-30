import { Password as PrimePassword } from 'primereact/password';
import { FC, ForwardedRef, forwardRef, ComponentProps } from 'react';

interface PasswordProps extends ComponentProps<typeof PrimePassword> {
  error?: string;
  label?: string;
}

export const Password: FC<PasswordProps> = forwardRef(
  ({ error, label, placeholder, id, ...props }, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <div className='flex justify-center flex-col w-full select-none'>
        {label && <label htmlFor={id}>{label}</label>}
        <PrimePassword
          feedback={false}
          placeholder={placeholder}
          toggleMask
          inputRef={ref}
          inputId={id}
          inputClassName='w-full'
          className='flex flex-col'
          pt={{ input: { ...props } }}
          maxLength={34}
        />
        <small className={`m-0 h-4 italic ${error ? 'animate-fadeIn' : 'animate-fadeOut'}`}>
          {error || ''}
        </small>
      </div>
    );
  }
);
