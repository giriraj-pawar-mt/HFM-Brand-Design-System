import React from 'react';
import { colors, typography, spacing } from '../tokens';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  size?: 'md' | 'lg';
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({
    label,
    helperText,
    size = 'lg',
    disabled = false,
    id,
    className,
    ...props
  }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    const checkboxSize = size === 'lg' ? 44 : 32;
    const labelFontSize = size === 'lg' ? typography.fontSize.md : typography.fontSize.base;

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      gap: spacing.md,
      alignItems: 'flex-start',
      opacity: disabled ? 0.6 : 1,
    };

    const checkboxInputStyles: React.CSSProperties = {
      width: checkboxSize,
      height: checkboxSize,
      minWidth: checkboxSize,
      minHeight: checkboxSize,
      cursor: disabled ? 'not-allowed' : 'pointer',
      accentColor: colors.success,
      borderRadius: 4,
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
          id={checkboxId}
          type="checkbox"
          style={checkboxInputStyles}
          disabled={disabled}
          className={className}
          {...props}
        />
        {(label || helperText) && (
          <label htmlFor={checkboxId} style={labelWrapperStyles}>
            {label && <span style={labelStyles}>{label}</span>}
            {helperText && <span style={helperStyles}>{helperText}</span>}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

// Group component for multiple checkboxes
export interface CheckboxGroupProps {
  label?: string;
  options: Array<{
    value: string;
    label: string;
    helperText?: string;
    disabled?: boolean;
  }>;
  value?: string[];
  onChange?: (values: string[]) => void;
  error?: string;
  size?: 'md' | 'lg';
  fullWidth?: boolean;
}

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  ({ label, options, value = [], onChange, error, size = 'lg', fullWidth = true }, ref) => {
    const handleChange = (optionValue: string, checked: boolean) => {
      const newValue = checked
        ? [...value, optionValue]
        : value.filter((v) => v !== optionValue);
      onChange?.(newValue);
    };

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
            <Checkbox
              key={option.value}
              label={option.label}
              helperText={option.helperText}
              size={size}
              disabled={option.disabled}
              checked={value.includes(option.value)}
              onChange={(e) => handleChange(option.value, e.target.checked)}
            />
          ))}
        </div>
        {error && <div style={errorStyles}>{error}</div>}
      </div>
    );
  }
);

CheckboxGroup.displayName = 'CheckboxGroup';
