import { FC } from 'react';

interface InputPlaceholderProps {
  height?: number;
}

export const InputPlaceholder: FC<InputPlaceholderProps> = ({
  height = 16,
}) => {
  return <div style={{ height }}></div>;
};
