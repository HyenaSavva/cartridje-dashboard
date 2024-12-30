import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';
import { FC, ForwardedRef, forwardRef, ComponentProps } from 'react';

interface FormInputProps extends ComponentProps<typeof InputText> {
  error?: string;
  icon?: string;
  className?: string;
  label: string;
}

export const FormInput: FC<FormInputProps> = forwardRef(
  ({ error, icon, label, ...props }, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <div className='flex flex-col w-full select-none'>
        <label htmlFor={props?.id}>{label}</label>
        <IconField>
          <InputIcon className={'mr-2.5 ' + icon}> </InputIcon>
          <InputText ref={ref} className='w-full' maxLength={34} {...props} />
        </IconField>
        <small className={`m-0 h-4 italic ${error ? 'animate-fadeIn' : 'animate-fadeOut'}`}>
          {error || ''}
        </small>
      </div>
    );
  }
);
