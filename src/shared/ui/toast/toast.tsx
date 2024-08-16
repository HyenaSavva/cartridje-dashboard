import { Toast as PrimeToast, ToastMessage } from 'primereact/toast';
import { createContext, useContext, ReactNode, useRef } from 'react';

interface ToastContextType {
  showToast: (props: ToastMessage) => void;
  showSuccess: (message?: string) => void;
  showInfo: (message?: string) => void;
  showError: (message?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const toastRef = useRef<PrimeToast>(null);

  const showToast = ({ severity, summary, detail }: ToastMessage) =>
    toastRef.current?.show({ severity, summary, detail });

  const showSuccess = (message = 'Success') =>
    showToast({ severity: 'success', summary: 'Success', detail: message });

  const showInfo = (message = 'Info') =>
    showToast({ severity: 'info', summary: 'Info', detail: message });

  const showError = (message = 'An error occurred') =>
    showToast({ severity: 'error', summary: 'Error', detail: message });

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
