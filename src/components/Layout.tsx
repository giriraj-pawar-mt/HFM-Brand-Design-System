import React from 'react';
import { colors, sizes, spacing, typography } from '../tokens';

export interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = React.forwardRef<HTMLDivElement, LayoutProps>(
  ({ children }, ref) => {
    const layoutStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: colors.backgroundLight,
      color: colors.textDark,
    };

    return (
      <div ref={ref} style={layoutStyles}>
        {children}
      </div>
    );
  }
);

Layout.displayName = 'Layout';

// Header component
export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const Header = React.forwardRef<HTMLDivElement, HeaderProps>(
  ({ title, subtitle, children, style, ...props }, ref) => {
    const headerStyles: React.CSSProperties = {
      height: sizes.headerHeight,
      padding: spacing.md,
      backgroundColor: colors.backgroundWhite,
      borderBottom: `1px solid ${colors.secondaryLight}`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      ...style,
    };

    return (
      <header ref={ref} style={headerStyles} {...props}>
        <h1
          style={{
            fontSize: typography.fontSize.xl,
            fontWeight: typography.fontWeight.bold,
            margin: 0,
            marginBottom: subtitle ? spacing.xs : 0,
            color: colors.textDark,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.textGray,
              margin: 0,
            }}
          >
            {subtitle}
          </p>
        )}
        {children}
      </header>
    );
  }
);

Header.displayName = 'Header';

// Content area component
export interface ContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Content = React.forwardRef<HTMLDivElement, ContentProps>(
  ({ children, style, ...props }, ref) => {
    const contentStyles: React.CSSProperties = {
      flex: 1,
      padding: spacing.md,
      overflowY: 'auto',
      overflowX: 'hidden',
      ...style,
    };

    return (
      <main ref={ref} style={contentStyles} {...props}>
        {children}
      </main>
    );
  }
);

Content.displayName = 'Content';

// Secondary info component
export interface SecondaryInfoProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const SecondaryInfo = React.forwardRef<HTMLDivElement, SecondaryInfoProps>(
  ({ children, style, ...props }, ref) => {
    const secondaryStyles: React.CSSProperties = {
      minHeight: sizes.secondaryInfoHeight,
      padding: spacing.md,
      backgroundColor: colors.backgroundWhite,
      borderTop: `1px solid ${colors.secondaryLight}`,
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      ...style,
    };

    return (
      <div ref={ref} style={secondaryStyles} {...props}>
        {children}
      </div>
    );
  }
);

SecondaryInfo.displayName = 'SecondaryInfo';

// Actions footer component
export interface ActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spacing?: 'compact' | 'normal';
}

export const Actions = React.forwardRef<HTMLDivElement, ActionsProps>(
  ({ children, spacing: spacingVar = 'normal', style, ...props }, ref) => {
    const actionStyles: React.CSSProperties = {
      padding: spacingVar === 'compact' ? spacing.sm : spacing.md,
      backgroundColor: colors.backgroundWhite,
      borderTop: `1px solid ${colors.secondaryLight}`,
      display: 'flex',
      flexDirection: 'column',
      gap: spacingVar === 'compact' ? spacing.sm : spacing.md,
      ...style,
    };

    return (
      <div ref={ref} style={actionStyles} {...props}>
        {children}
      </div>
    );
  }
);

Actions.displayName = 'Actions';
