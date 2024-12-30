import { FC } from 'react';

interface InputPlaceholderProps {
  /**
   * The height of the placeholder. @default 4 = 1rem = 16px
   */
  height?: number;
}

export const InputPlaceholder: FC<InputPlaceholderProps> = ({ height = 4 }) => {
  return <div className={`h-${height}`}></div>;
};
