import { Toast as PrimeToast, ToastMessage } from 'primereact/toast';
import { createContext, useContext, ReactNode, useRef } from 'react';

type RestToastProps = Omit<ToastMessage, 'severity' | 'summary' | 'detail'>;
interface ToastContextType {
  showToast: (props: ToastMessage) => void;
  showSuccess: (message?: string, options?: RestToastProps) => void;
  showInfo: (message?: string, options?: RestToastProps) => void;
  showError: (message?: string, options?: RestToastProps) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const toastRef = useRef<PrimeToast>(null);

  const showToast = ({ severity, summary, detail, ...props }: ToastMessage) =>
    toastRef.current?.show({ severity, summary, detail, ...props });

  const showSuccess = (message = 'Success', options: RestToastProps = {}) =>
    showToast({ ...options, severity: 'success', summary: 'Success', detail: message });

  const showInfo = (message = 'Info', options: RestToastProps = {}) =>
    showToast({ ...options, severity: 'info', summary: 'Info', detail: message });

  const showError = (message = 'An error occurred', options: RestToastProps = {}) =>
    showToast({ ...options, severity: 'error', summary: 'Error', detail: message });

  return (
    <ToastContext.Provider value={{ showToast, showSuccess, showInfo, showError }}>
      <PrimeToast ref={toastRef} />
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }

  return context;
};
