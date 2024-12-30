import { Button, ButtonProps } from 'primereact/button';
import { FC } from 'react';

interface AuthButtonProps extends ButtonProps {
  buttonLabel: string;
}

export const AuthButton: FC<AuthButtonProps> = ({ loading = false, buttonLabel }) => {
  return (
    <Button loading={loading} type='submit' className='flex justify-center items-center w-full h-12'>
      {loading ? <></> : <>{buttonLabel}</>}
    </Button>
  );
};
