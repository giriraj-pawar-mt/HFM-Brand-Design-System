export const colors = {
  // Primary actions
  success: '#27ae60',
  successLight: '#d5f4e6',

  // Secondary actions
  secondary: '#bdc3c7',
  secondaryLight: '#ecf0f1',

  // Destructive actions
  error: '#e74c3c',
  errorLight: '#fadbd8',

  // Status colors
  warning: '#f39c12',
  warningLight: '#fdebd0',
  processing: '#e67e22',

  // Text colors
  textDark: '#1a1a1a',
  textGray: '#7f8c8d',
  textLight: '#bdc3c7',

  // Background colors
  backgroundLight: '#f5f5f5',
  backgroundWhite: '#ffffff',
  backgroundDark: '#2c3e50',
};

export const typography = {
  // Font families
  fontFamily: {
    body: "'Arial', 'Roboto', 'Helvetica', sans-serif",
    mono: "'Courier New', 'Roboto Mono', monospace",
  },

  // Font sizes (in px)
  fontSize: {
    xs: 10,
    sm: 11,
    base: 13,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    title: 24,
  },

  // Font weights
  fontWeight: {
    regular: 400,
    bold: 700,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const sizes = {
  // Button sizes
  buttonPrimary: { height: 70, minWidth: 60 },
  buttonSecondary: { height: 60, minWidth: 50 },
  buttonTertiary: { height: 50, minWidth: 44 },

  // Touch targets
  touchMinimum: 60,
  touchSpacing: 8,

  // Screen sections (typical 600x800px device)
  headerHeight: 50,
  contentHeight: 300,
  secondaryInfoHeight: 80,
  primaryActionHeight: 70,
  secondaryActionHeight: 60,
};

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
};

export const borderRadius = {
  none: 0,
  sm: 2,
  md: 4,
  lg: 8,
  full: 999,
};

export const feedbackPatterns = {
  haptic: {
    buttonTap: '100ms',
    scanSuccess: '200ms on, 100ms off, 200ms on',
    scanError: '3× quick pulses (50ms on/off)',
    alert: '500ms on, 300ms off (repeat)',
    critical: '1000ms continuous',
  },

  audio: {
    tapConfirm: '800Hz, 100ms',
    scanSuccess: '400→800Hz, 200ms each',
    scanError: '200Hz, 500ms',
    alert: '400→600Hz, 200ms each (3×)',
    critical: '300Hz, 2000ms',
  },
};

// Contrast ratios for accessibility
export const accessibility = {
  wcagAA: 4.5, // minimum for body text
  wcagAAA: 7.0, // preferred for critical data
};
