import React from 'react';
import { colors, typography, spacing } from '../tokens';

export interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  size?: 'md' | 'lg';
  min?: number;
  max?: number;
  step?: number;
}

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({
    label,
    error,
    helperText,
    fullWidth = true,
    size = 'lg',
    disabled = false,
    min = 0,
    max,
    step = 1,
    id,
    className,
    ...props
  }, ref) => {
    const inputId = id || `number-input-${Math.random().toString(36).substr(2, 9)}`;

    const inputHeight = size === 'lg' ? 60 : 44;
    const fontSize = size === 'lg' ? typography.fontSize.md : typography.fontSize.base;
    const padding = size === 'lg' ? spacing.md : spacing.sm;

    const inputStyles: React.CSSProperties = {
      width: fullWidth ? '100%' : 'auto',
      height: inputHeight,
      padding: `${padding}px ${padding + 4}px`,
      fontSize: fontSize,
      fontFamily: typography.fontFamily.mono,
      fontWeight: typography.fontWeight.bold,
      textAlign: 'center',
      border: `2px solid ${error ? colors.error : colors.secondary}`,
      borderRadius: 4,
      backgroundColor: disabled ? colors.secondaryLight : colors.backgroundWhite,
      color: colors.textDark,
      transition: 'all 150ms ease-out',
      cursor: disabled ? 'not-allowed' : 'text',
      opacity: disabled ? 0.6 : 1,
      letterSpacing: '2px',
    };

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.sm,
      width: fullWidth ? '100%' : 'auto',
    };

    const labelStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      display: 'block',
      marginBottom: spacing.xs,
    };

    const errorStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.error,
      marginTop: spacing.xs,
    };

    const helperStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      marginTop: spacing.xs,
    };

    return (
      <div style={containerStyles}>
        {label && (
          <label htmlFor={inputId} style={labelStyles}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type="number"
          style={inputStyles}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          className={className}
          {...props}
        />
        {error && <div style={errorStyles}>{error}</div>}
        {helperText && !error && <div style={helperStyles}>{helperText}</div>}
      </div>
    );
  }
);

NumberInput.displayName = 'NumberInput';
