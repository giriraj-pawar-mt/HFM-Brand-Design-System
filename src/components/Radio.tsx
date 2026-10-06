import React from 'react';
import { colors, typography, spacing } from '../tokens';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  size?: 'md' | 'lg';
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({
    label,
    helperText,
    size = 'lg',
    disabled = false,
    id,
    className,
    name,
    ...props
  }, ref) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

    const radioSize = size === 'lg' ? 44 : 32;
    const labelFontSize = size === 'lg' ? typography.fontSize.md : typography.fontSize.base;

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      gap: spacing.md,
      alignItems: 'flex-start',
      opacity: disabled ? 0.6 : 1,
    };

    const radioInputStyles: React.CSSProperties = {
      width: radioSize,
      height: radioSize,
      minWidth: radioSize,
      minHeight: radioSize,
      cursor: disabled ? 'not-allowed' : 'pointer',
      accentColor: colors.success,
    } as React.CSSProperties;

    const labelWrapperStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs,
      flex: 1,
      paddingTop: size === 'lg' ? 6 : 3,
    };

    const labelStyles: React.CSSProperties = {
      fontSize: labelFontSize,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      cursor: disabled ? 'not-allowed' : 'pointer',
      userSelect: 'none',
      display: 'block',
    };

    const helperStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      marginTop: spacing.xs,
    };

    return (
      <div style={containerStyles}>
        <input
          ref={ref}
          id={radioId}
          type="radio"
          style={radioInputStyles}
          disabled={disabled}
          name={name}
          className={className}
          {...props}
        />
        {(label || helperText) && (
          <label htmlFor={radioId} style={labelWrapperStyles}>
            {label && <span style={labelStyles}>{label}</span>}
            {helperText && <span style={helperStyles}>{helperText}</span>}
          </label>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';

// Group component for multiple radio buttons
export interface RadioGroupProps {
  label?: string;
  name: string;
  options: Array<{
    value: string;
    label: string;
    helperText?: string;
    disabled?: boolean;
  }>;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  size?: 'md' | 'lg';
  fullWidth?: boolean;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ label, name, options, value, onChange, error, size = 'lg', fullWidth = true }, ref) => {
    const containerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.md,
      width: fullWidth ? '100%' : 'auto',
    };

    const labelStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      marginBottom: spacing.xs,
    };

    const groupStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.md,
    };

    const errorStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.error,
      marginTop: spacing.xs,
    };

    return (
      <div ref={ref} style={containerStyles}>
        {label && <div style={labelStyles}>{label}</div>}
        <div style={groupStyles}>
          {options.map((option) => (
            <Radio
              key={option.value}
              name={name}
              value={option.value}
              label={option.label}
              helperText={option.helperText}
              size={size}
              disabled={option.disabled}
              checked={value === option.value}
              onChange={(e) => onChange?.(e.target.value)}
            />
          ))}
        </div>
        {error && <div style={errorStyles}>{error}</div>}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
