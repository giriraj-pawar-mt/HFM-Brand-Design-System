import React, { useState } from 'react';
import { colors, typography, spacing, sizes } from '../tokens';

export type SyncStatus = 'online' | 'offline' | 'syncing' | 'error';

export interface HeaderAppProps {
  logo?: React.ReactNode;
  appName?: string;
  onMenuClick?: () => void;
  syncStatus?: SyncStatus;
  lastSyncTime?: string;
  menuOpen?: boolean;
  showSync?: boolean;
}

// Sync Status Indicator
export const SyncStatusIndicator = React.forwardRef<
  HTMLDivElement,
  { status: SyncStatus; lastSyncTime?: string }
>(({ status, lastSyncTime }, ref) => {
  const getStatusConfig = (s: SyncStatus) => {
    switch (s) {
      case 'online':
        return {
          icon: '●',
          label: 'Online',
          color: colors.success,
          bgColor: colors.successLight,
        };
      case 'offline':
        return {
          icon: '●',
          label: 'Offline',
          color: '#e67e22',
          bgColor: '#fdebd0',
        };
      case 'syncing':
        return {
          icon: '⟳',
          label: 'Syncing',
          color: '#3498db',
          bgColor: '#d1ecf1',
        };
      case 'error':
        return {
          icon: '✕',
          label: 'Error',
          color: colors.error,
          bgColor: colors.errorLight,
        };
    }
  };

  const config = getStatusConfig(status);

  const indicatorStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.sm,
    padding: `${spacing.sm}px ${spacing.md}px`,
    backgroundColor: config.bgColor,
    border: `1px solid ${config.color}`,
    borderRadius: 4,
    minHeight: '32px',
  };

  const iconStyles: React.CSSProperties = {
    fontSize: typography.fontSize.lg,
    color: config.color,
    fontWeight: typography.fontWeight.bold,
    animation: status === 'syncing' ? 'spin 1s linear infinite' : 'none',
  };

  const textStyles: React.CSSProperties = {
    fontSize: typography.fontSize.sm,
    color: config.color,
    fontWeight: typography.fontWeight.bold,
    margin: 0,
  };

  const timeStyles: React.CSSProperties = {
    fontSize: typography.fontSize.xs || 10,
    color: colors.textGray,
    margin: 0,
  };

  return (
    <div ref={ref} style={indicatorStyles}>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={iconStyles}>{config.icon}</div>
      <div>
        <p style={textStyles}>{config.label}</p>
        {lastSyncTime && <p style={timeStyles}>{lastSyncTime}</p>}
      </div>
    </div>
  );
});

SyncStatusIndicator.displayName = 'SyncStatusIndicator';

// Main Header Component
export const HeaderApp = React.forwardRef<HTMLDivElement, HeaderAppProps>(
  ({
    logo,
    appName = 'Harris Farm',
    onMenuClick,
    syncStatus = 'online',
    lastSyncTime,
    menuOpen = false,
    showSync = true,
  }, ref) => {
    const headerStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: spacing.md,
      backgroundColor: colors.backgroundWhite,
      borderBottom: `2px solid ${colors.secondaryLight}`,
      minHeight: sizes.headerHeight,
      gap: spacing.md,
    };

    const leftSectionStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
      flex: 1,
      minWidth: 0,
    };

    const menuButtonStyles: React.CSSProperties = {
      background: 'none',
      border: 'none',
      fontSize: typography.fontSize.xxl,
      cursor: 'pointer',
      padding: spacing.sm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '44px',
      minHeight: '44px',
      color: colors.textDark,
      transition: 'all 150ms ease-out',
    };

    const logoStyles: React.CSSProperties = {
      fontSize: typography.fontSize.xxl,
      fontWeight: typography.fontWeight.bold,
      color: colors.success,
      margin: 0,
      whiteSpace: 'nowrap',
    };

    const appNameStyles: React.CSSProperties = {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    };

    const rightSectionStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
      flexShrink: 0,
    };

    return (
      <header ref={ref} style={headerStyles}>
        <div style={leftSectionStyles}>
          <button
            style={menuButtonStyles}
            onClick={onMenuClick}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, minWidth: 0 }}>
            {logo ? (
              <div style={logoStyles}>{logo}</div>
            ) : (
              <div style={logoStyles}>🌾</div>
            )}
            <div style={appNameStyles}>{appName}</div>
          </div>
        </div>

        {showSync && (
          <div style={rightSectionStyles}>
            <SyncStatusIndicator status={syncStatus} lastSyncTime={lastSyncTime} />
          </div>
        )}
      </header>
    );
  }
);

HeaderApp.displayName = 'HeaderApp';

// Hamburger Menu / Sidebar
export interface SideMenuItemType {
  id: string;
  label: string;
  icon?: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'destructive';
}

export interface SideMenuProps {
  items: SideMenuItemType[];
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  deviceId?: string;
  appVersion?: string;
}

export const SideMenu = React.forwardRef<HTMLDivElement, SideMenuProps>(
  ({ items, isOpen, onClose, userName, deviceId, appVersion }, ref) => {
    const overlayStyles: React.CSSProperties = {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      opacity: isOpen ? 1 : 0,
      pointerEvents: isOpen ? 'auto' : 'none',
      transition: 'opacity 300ms ease-out',
      zIndex: 999,
    };

    const menuStyles: React.CSSProperties = {
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      width: '100%',
      maxWidth: '320px',
      backgroundColor: colors.backgroundWhite,
      boxShadow: '2px 0 8px rgba(0, 0, 0, 0.15)',
      transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
      transition: 'transform 300ms ease-out',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    };

    const headerStyles: React.CSSProperties = {
      padding: spacing.md,
      borderBottom: `2px solid ${colors.secondaryLight}`,
      flexShrink: 0,
    };

    const titleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: '0 0 8px 0',
    };

    const infoStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      margin: 0,
      lineHeight: 1.4,
    };

    const itemsContainerStyles: React.CSSProperties = {
      flex: 1,
      overflowY: 'auto',
      padding: spacing.md,
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.sm,
    };

    const itemStyles = (variant: string): React.CSSProperties => ({
      padding: spacing.md,
      backgroundColor: variant === 'destructive' ? colors.errorLight : colors.backgroundLight,
      border: `2px solid ${variant === 'destructive' ? colors.error : colors.secondaryLight}`,
      borderRadius: 4,
      cursor: 'pointer',
      transition: 'all 150ms ease-out',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: '44px',
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: variant === 'destructive' ? colors.error : colors.textDark,
    });

    const footerStyles: React.CSSProperties = {
      padding: spacing.md,
      borderTop: `2px solid ${colors.secondaryLight}`,
      backgroundColor: colors.backgroundLight,
      fontSize: typography.fontSize.xs || 10,
      color: colors.textGray,
      textAlign: 'center',
      flexShrink: 0,
    };

    return (
      <>
        <div style={overlayStyles} onClick={onClose} />
        <div ref={ref} style={menuStyles}>
          <div style={headerStyles}>
            <h3 style={titleStyles}>Menu</h3>
            {userName && <p style={infoStyles}>👤 {userName}</p>}
            {deviceId && <p style={infoStyles}>📱 {deviceId}</p>}
          </div>

          <div style={itemsContainerStyles}>
            {items.map((item) => (
              <button
                key={item.id}
                style={{
                  ...itemStyles(item.variant || 'default'),
                  opacity: item.disabled ? 0.5 : 1,
                  cursor: item.disabled ? 'not-allowed' : 'pointer',
                }}
                onClick={item.onClick}
                disabled={item.disabled}
              >
                {item.icon && <span style={{ fontSize: '20px' }}>{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </div>

          {appVersion && (
            <div style={footerStyles}>
              <p style={{ margin: 0, marginBottom: '4px' }}>Harris Farm Handheld</p>
              <p style={{ margin: 0 }}>v{appVersion}</p>
            </div>
          )}
        </div>
      </>
    );
  }
);

SideMenu.displayName = 'SideMenu';
