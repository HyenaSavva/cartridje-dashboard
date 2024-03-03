import { Toast as PrimeToast, ToastMessage } from 'primereact/toast';
import { useRef, RefObject } from 'react';

interface ShowProps extends ToastMessage {
  message?: string;
}

interface ToastReturnType {
  toastRef: RefObject<PrimeToast>;
  showToast: (props: ShowProps) => void;
}

export const useToast = (): ToastReturnType => {
  const toastRef = useRef<PrimeToast>(null);

  const showToast = ({
    severity,
    summary,
    message = 'Default message',
  }: ShowProps = {}) => {
    toastRef.current?.show({
      severity,
      summary,
      detail: message,
    });
  };

  return { toastRef, showToast };
};
