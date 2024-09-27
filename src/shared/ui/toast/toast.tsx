import { Toast as PrimeToast, ToastMessage } from 'primereact/toast';
import { createContext, useContext, ReactNode, useRef } from 'react';
interface ToastContextType {
  showToast: (props: ToastMessage) => void;
  showSuccess: (message?: string, options?: ToastMessage) => void;
  showInfo: (message?: string, options?: ToastMessage) => void;
  showError: (message?: string, options?: ToastMessage) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const toastRef = useRef<PrimeToast>(null);

  const showToast = ({ severity, summary, detail, ...props }: ToastMessage) =>
    toastRef.current?.show({ severity, summary, detail, ...props });

  const showSuccess = (message = 'Success', options: ToastMessage = {}) =>
    showToast({ severity: 'success', summary: 'Success', detail: message, ...options });

  const showInfo = (message = 'Info', options: ToastMessage = {}) =>
    showToast({ severity: 'info', summary: 'Info', detail: message, ...options });

  const showError = (message = 'An error occurred', options: ToastMessage = {}) =>
    showToast({ severity: 'error', summary: 'Error', detail: message, ...options });

  return (
    <ToastContext.Provider value={{ showToast, showSuccess, showInfo, showError }}>
      <PrimeToast ref={toastRef} />
      {children}
    </ToastContext.Provider>
  );
};

/**
 * Custom hook to access the toast context.
 * This hook provides methods to show different types of toast messages such as success, info, and error.
 * @returns {ToastContextType} The toast context containing methods to show toast messages.
 * @throws {Error} If the hook is used outside of a `ToastProvider`.
 * @example
 * ```tsx
 * import { useToast } from 'path/to/toast';
 * 
 * const MyComponent = () => {
 *   const { showSuccess, showError } = useToast();
 * 
 *   const handleClick = () => {
 *     showSuccess('Operation successful!');
 *   };
 * 
 *   return <button onClick={handleClick}>Show Success Toast</button>;
 * };
 * ```
 */

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }

  return context;
};
