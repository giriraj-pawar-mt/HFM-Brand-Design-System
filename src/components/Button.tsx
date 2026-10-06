import React from 'react';
import { colors, sizes, typography } from '../tokens';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'lg',
    fullWidth = false,
    disabled = false,
    children,
    className,
    ...props
  }, ref) => {
    const getVariantStyles = () => {
      switch (variant) {
        case 'primary':
          return {
            backgroundColor: colors.success,
            color: colors.backgroundWhite,
            border: 'none',
          };
        case 'secondary':
          return {
            backgroundColor: colors.secondary,
            color: colors.textDark,
            border: 'none',
          };
        case 'destructive':
          return {
            backgroundColor: colors.error,
            color: colors.backgroundWhite,
            border: 'none',
          };
        default:
          return {};
      }
    };

    const getSizeStyles = () => {
      switch (size) {
        case 'sm':
          return {
            height: sizes.buttonTertiary.height,
            minWidth: sizes.buttonTertiary.minWidth,
            fontSize: typography.fontSize.base,
            padding: '0 12px',
          };
        case 'md':
          return {
            height: sizes.buttonSecondary.height,
            minWidth: sizes.buttonSecondary.minWidth,
            fontSize: typography.fontSize.md,
            padding: '0 16px',
          };
        case 'lg':
          return {
            height: sizes.buttonPrimary.height,
            minWidth: sizes.buttonPrimary.minWidth,
            fontSize: typography.fontSize.lg,
            padding: '0 24px',
          };
        default:
          return {};
      }
    };

    const buttonStyles: React.CSSProperties = {
      fontFamily: typography.fontFamily.body,
      fontWeight: typography.fontWeight.bold,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      borderRadius: 4,
      transition: 'all 100ms ease-out',
      width: fullWidth ? '100%' : 'auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      userSelect: 'none',
      ...getVariantStyles(),
      ...getSizeStyles(),
    };

    return (
      <button
        ref={ref}
        style={buttonStyles}
        disabled={disabled}
        className={className}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
