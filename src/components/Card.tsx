import React from 'react';
import { colors, spacing, shadows, typography } from '../tokens';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outlined' | 'elevated';
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', children, style, ...props }, ref) => {
    const getVariantStyles = () => {
      switch (variant) {
        case 'outlined':
          return {
            border: `1px solid ${colors.secondary}`,
            backgroundColor: colors.backgroundWhite,
          };
        case 'elevated':
          return {
            backgroundColor: colors.backgroundWhite,
            boxShadow: shadows.md,
          };
        case 'default':
        default:
          return {
            backgroundColor: colors.backgroundWhite,
            border: `1px solid ${colors.secondaryLight}`,
          };
      }
    };

    const cardStyles: React.CSSProperties = {
      borderRadius: 4,
      padding: spacing.md,
      ...getVariantStyles(),
      ...style,
    };

    return (
      <div ref={ref} style={cardStyles} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, style, ...props }, ref) => {
    const titleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      marginBottom: spacing.sm,
      margin: 0,
      ...style,
    };

    return (
      <h3 ref={ref} style={titleStyles} {...props}>
        {children}
      </h3>
    );
  }
);

CardTitle.displayName = 'CardTitle';

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, style, ...props }, ref) => {
    const contentStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      color: colors.textDark,
      lineHeight: typography.lineHeight.normal,
      ...style,
    };

    return (
      <div ref={ref} style={contentStyles} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = 'CardContent';
