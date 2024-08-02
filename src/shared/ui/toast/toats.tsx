import { Toast as PrimeToast, ToastMessage } from 'primereact/toast';
import { useRef, RefObject } from 'react';

interface ShowProps extends Omit<ToastMessage, 'detail'> {
  message?: string;
}

interface ToastReturnType {
  toastRef: RefObject<PrimeToast>;
  showToast: (props: ShowProps) => void;
  showSuccess: (message?: string) => void;
  showInfo: (message?: string) => void;
  showError: (message?: string) => void;
}

export const useToast = (): ToastReturnType => {
  const toastRef = useRef<PrimeToast>(null);

  const showToast = ({ severity, summary, message = 'Default message' }: ShowProps) =>
    toastRef.current?.show({ severity, summary, detail: message });

  const createShowFunction =
    (severity: 'success' | 'info' | 'error', defaultSummary: string) =>
    (message = defaultSummary) => {
      showToast({ severity, summary: defaultSummary, message });
    };

  const showSuccess = createShowFunction('success', 'Success');
  const showInfo = createShowFunction('info', 'Info');
  const showError = createShowFunction('error', 'An error occurred');

  return { toastRef, showToast, showSuccess, showInfo, showError };
};
