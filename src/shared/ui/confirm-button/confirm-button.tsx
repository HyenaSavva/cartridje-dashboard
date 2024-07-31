import { Button } from 'primereact/button';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

export const ConfirmButton: FC = () => {
  const navigate = useNavigate();
  const redirectToLogin = () => navigate('auth/login');

  return (
    <div>
      <Button onClick={redirectToLogin}>Back to login</Button>
    </div>
  );
};
