import React, { useEffect, useState } from 'react';
import { colors, typography, spacing, sizes } from '../tokens';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
  onClose?: () => void;
}

interface ToastProps extends ToastMessage {
  onClose: () => void;
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ id, type, title, message, duration = 5000, onClose }, ref) => {
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
      if (duration > 0) {
        const timer = setTimeout(() => {
          setIsClosing(true);
          setTimeout(onClose, 300);
        }, duration);
        return () => clearTimeout(timer);
      }
    }, [duration, onClose]);

    const getTypeConfig = (toastType: ToastType) => {
      switch (toastType) {
        case 'success':
          return {
            icon: '✓',
            bgColor: colors.successLight,
            borderColor: colors.success,
            textColor: colors.success,
          };
        case 'error':
          return {
            icon: '✕',
            bgColor: colors.errorLight,
            borderColor: colors.error,
            textColor: colors.error,
          };
        case 'warning':
          return {
            icon: '⚠',
            bgColor: colors.warningLight,
            borderColor: colors.warning,
            textColor: colors.warning,
          };
        case 'info':
          return {
            icon: 'ℹ',
            bgColor: '#d1ecf1',
            borderColor: '#17a2b8',
            textColor: '#17a2b8',
          };
      }
    };

    const config = getTypeConfig(type);

    const toastStyles: React.CSSProperties = {
      position: 'relative',
      display: 'flex',
      gap: spacing.md,
      padding: spacing.md,
      marginBottom: spacing.md,
      backgroundColor: config.bgColor,
      border: `3px solid ${config.borderColor}`,
      borderRadius: 4,
      transition: 'all 300ms ease-out',
      opacity: isClosing ? 0 : 1,
      transform: isClosing ? 'translateY(20px)' : 'translateY(0)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      minHeight: sizes.buttonSecondary.height,
      alignItems: 'center',
    };

    const iconStyles: React.CSSProperties = {
      fontSize: typography.fontSize.xxl,
      fontWeight: typography.fontWeight.bold,
      color: config.textColor,
      minWidth: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    const contentStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs,
      flex: 1,
    };

    const titleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
    };

    const messageStyles: React.CSSProperties = {
      fontSize: typography.fontSize.base,
      color: colors.textDark,
      margin: 0,
      lineHeight: typography.lineHeight.normal,
    };

    const closeButtonStyles: React.CSSProperties = {
      background: 'none',
      border: 'none',
      fontSize: typography.fontSize.lg,
      color: colors.textGray,
      cursor: 'pointer',
      padding: spacing.sm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'color 150ms ease-out',
      minWidth: '44px',
      minHeight: '44px',
    };

    return (
      <div ref={ref} style={toastStyles} role="alert" aria-live="polite">
        <div style={iconStyles}>{config.icon}</div>
        <div style={contentStyles}>
          {title && <h4 style={titleStyles}>{title}</h4>}
          <p style={messageStyles}>{message}</p>
        </div>
        <button
          style={closeButtonStyles}
          onClick={onClose}
          aria-label="Close notification"
        >
          ✕
        </button>
      </div>
    );
  }
);

Toast.displayName = 'Toast';

export { Toast };

export interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
  position?: 'top' | 'bottom';
}

export const ToastContainer = React.forwardRef<HTMLDivElement, ToastContainerProps>(
  ({ toasts, onRemove, position = 'bottom' }, ref) => {
    const containerStyles: React.CSSProperties = {
      position: 'fixed',
      [position]: 0,
      left: 0,
      right: 0,
      padding: spacing.md,
      pointerEvents: 'none',
      zIndex: 1000,
    };

    const listStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: position === 'bottom' ? 'column-reverse' : 'column',
      gap: spacing.sm,
      maxWidth: '600px',
      margin: '0 auto',
    };

    return (
      <div ref={ref} style={containerStyles}>
        <div style={listStyles}>
          {toasts.map((toast) => (
            <div key={toast.id} style={{ pointerEvents: 'auto' }}>
              <Toast
                {...toast}
                onClose={() => onRemove(toast.id)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
);

ToastContainer.displayName = 'ToastContainer';

// Context and Hook for managing toasts
const ToastContext = React.createContext<{
  addToast: (message: Omit<ToastMessage, 'id'>) => string;
  removeToast: (id: string) => void;
} | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: Omit<ToastMessage, 'id'>): string => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { ...message, id }]);
    return id;
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }

  return {
    success: (message: string, title?: string, duration?: number) =>
      context.addToast({ type: 'success', message, title, duration }),
    error: (message: string, title?: string, duration?: number) =>
      context.addToast({ type: 'error', message, title, duration }),
    warning: (message: string, title?: string, duration?: number) =>
      context.addToast({ type: 'warning', message, title, duration }),
    info: (message: string, title?: string, duration?: number) =>
      context.addToast({ type: 'info', message, title, duration }),
    remove: context.removeToast,
  };
};
