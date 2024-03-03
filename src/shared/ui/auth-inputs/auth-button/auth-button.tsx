import { Button, ButtonProps } from 'primereact/button';
import { FC } from 'react';

interface AuthButtonProps extends ButtonProps {
  buttonLabel: string;
}

export const AuthButton: FC<AuthButtonProps> = ({
  loading = false,
  buttonLabel,
}) => {
  return (
    <Button
      loading={loading}
      type='submit'
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
      }}
    >
      {loading ? <></> : <>{buttonLabel}</>}
    </Button>
  );
};
