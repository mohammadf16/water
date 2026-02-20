
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { CheckCircleIcon, XCircleIcon, InfoIcon, ExclamationTriangleIcon } from '../components/common/Icons';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ConfirmationOptions {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

interface NotificationContextType {
  addToast: (message: string, type: ToastType) => void;
  showConfirmation: (options: ConfirmationOptions) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confirmation, setConfirmation] = useState<ConfirmationOptions | null>(null);

  const addToast = useCallback((message: string, type: ToastType) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);
  
  const showConfirmation = useCallback((options: ConfirmationOptions) => {
    setConfirmation(options);
  }, []);

  const handleConfirm = () => {
    if (confirmation) {
      confirmation.onConfirm();
      setConfirmation(null);
    }
  };

  const handleCancel = () => {
    if (confirmation) {
      confirmation.onCancel?.();
      setConfirmation(null);
    }
  };

  const portalElement = document.getElementById('portal-root');

  return (
    <NotificationContext.Provider value={{ addToast, showConfirmation }}>
      {children}
      {portalElement && ReactDOM.createPortal(
        <>
          <ToastContainer toasts={toasts} />
          {confirmation && (
            <ConfirmationModal
              {...confirmation}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
            />
          )}
        </>,
        portalElement
      )}
    </NotificationContext.Provider>
  );
};

const ToastContainer: React.FC<{ toasts: Toast[] }> = ({ toasts }) => (
  <div className="fixed bottom-5 right-5 z-50 space-y-3 w-80">
    {toasts.map(toast => (
      <Toast key={toast.id} {...toast} />
    ))}
  </div>
);

const toastIcons = {
  success: <CheckCircleIcon className="h-5 w-5" />,
  error: <XCircleIcon className="h-5 w-5" />,
  info: <InfoIcon className="h-5 w-5" />,
};

const toastColors = {
  success: 'bg-green-500',
  error: 'bg-danger',
  info: 'bg-blue-500',
}

const Toast: React.FC<Toast> = ({ message, type }) => (
  <div className={`slide-in-enter-active flex items-center p-4 rounded-lg shadow-lg text-white ${toastColors[type]}`}>
    <div className="mr-3">{toastIcons[type]}</div>
    <p className="text-sm font-medium">{message}</p>
  </div>
);

const ConfirmationModal: React.FC<ConfirmationOptions & { onConfirm: () => void; onCancel: () => void; }> = 
({ title, message, onConfirm, onCancel }) => (
  <div className="fade-enter-active fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6">
      <div className="flex items-start">
        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/50 sm:mx-0 sm:h-10 sm:w-10">
          <ExclamationTriangleIcon className="h-6 w-6 text-danger" aria-hidden="true" />
        </div>
        <div className="ml-4 text-left">
          <h3 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">{title}</h3>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">{message}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3">
        <button onClick={onCancel} className="mt-3 sm:mt-0 w-full inline-flex justify-center rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-700 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none sm:w-auto sm:text-sm">
          Cancel
        </button>
        <button onClick={onConfirm} className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-danger text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:w-auto sm:text-sm">
          Confirm
        </button>
      </div>
    </div>
  </div>
);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
