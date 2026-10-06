import React, { useState } from 'react';
import { colors, typography, spacing, sizes } from '../tokens';
import { Layout, Header, Content, Actions } from './Layout';
import { Button } from './Button';
import { TextInput } from './TextInput';
import { Checkbox } from './Checkbox';

export interface DeviceSettings {
  deviceId: string;
  deviceName: string;
  userName: string;
  autoSync: boolean;
  hapticEnabled: boolean;
  audioEnabled: boolean;
  darkMode: boolean;
  volume: number;
  brightness: number;
  language: 'en' | 'es' | 'fr';
}

export interface SettingsPageProps {
  settings: DeviceSettings;
  onSettingsChange: (settings: DeviceSettings) => void;
  onReset?: () => void;
  onBack?: () => void;
}

export const SettingsPage = React.forwardRef<HTMLDivElement, SettingsPageProps>(
  ({ settings, onSettingsChange, onReset, onBack }, ref) => {
    const [localSettings, setLocalSettings] = useState(settings);
    const [hasChanges, setHasChanges] = useState(false);

    const handleChange = (key: keyof DeviceSettings, value: any) => {
      const updated = { ...localSettings, [key]: value };
      setLocalSettings(updated);
      setHasChanges(true);
    };

    const handleSave = () => {
      onSettingsChange(localSettings);
      setHasChanges(false);
    };

    const handleReset = () => {
      if (window.confirm('Reset all settings to defaults? This cannot be undone.')) {
        onReset?.();
      }
    };

    const sectionStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.md,
      padding: spacing.md,
      backgroundColor: colors.backgroundLight,
      borderRadius: 4,
      marginBottom: spacing.md,
    };

    const sectionTitleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
      marginBottom: spacing.sm,
      paddingBottom: spacing.sm,
      borderBottom: `1px solid ${colors.secondaryLight}`,
    };

    const settingRowStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.sm,
    };

    const labelStyles: React.CSSProperties = {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
    };

    const sliderContainerStyles: React.CSSProperties = {
      display: 'flex',
      gap: spacing.md,
      alignItems: 'center',
    };

    const sliderStyles: React.CSSProperties = {
      flex: 1,
      height: '8px',
      borderRadius: '4px',
      backgroundColor: colors.secondaryLight,
      outline: 'none',
      WebkitAppearance: 'slider-horizontal',
    };

    const valueStyles: React.CSSProperties = {
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
      color: colors.success,
      minWidth: '40px',
      textAlign: 'right',
    };

    return (
      <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Layout>
          <Header
            title="SETTINGS"
            subtitle="Device Configuration"
          />
          <Content>
            {/* Device Info Section */}
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>📱 Device Info</h3>

              <div style={settingRowStyles}>
                <label style={labelStyles}>Device ID</label>
                <div style={{
                  padding: spacing.md,
                  backgroundColor: colors.backgroundWhite,
                  border: `1px solid ${colors.secondaryLight}`,
                  borderRadius: 4,
                  fontSize: typography.fontSize.base,
                  fontFamily: typography.fontFamily.mono,
                  color: colors.textGray,
                }}>
                  {localSettings.deviceId}
                </div>
              </div>

              <TextInput
                label="Device Name"
                value={localSettings.deviceName}
                onChange={(e) => handleChange('deviceName', e.target.value)}
                size="lg"
                fullWidth
              />

              <TextInput
                label="User Name"
                value={localSettings.userName}
                onChange={(e) => handleChange('userName', e.target.value)}
                size="lg"
                fullWidth
              />
            </div>

            {/* Connectivity Section */}
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>🌐 Connectivity</h3>

              <Checkbox
                label="Auto Sync"
                helperText="Automatically sync data when WiFi available"
                checked={localSettings.autoSync}
                onChange={(e) => handleChange('autoSync', e.target.checked)}
                size="lg"
              />
            </div>

            {/* Feedback Section */}
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>📢 Feedback</h3>

              <Checkbox
                label="Haptic Feedback"
                helperText="Vibration on button press"
                checked={localSettings.hapticEnabled}
                onChange={(e) => handleChange('hapticEnabled', e.target.checked)}
                size="lg"
              />

              <Checkbox
                label="Audio Feedback"
                helperText="Beep on scan and button press"
                checked={localSettings.audioEnabled}
                onChange={(e) => handleChange('audioEnabled', e.target.checked)}
                size="lg"
              />

              <div style={settingRowStyles}>
                <label style={labelStyles}>Volume</label>
                <div style={sliderContainerStyles}>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={localSettings.volume}
                    onChange={(e) => handleChange('volume', parseInt(e.target.value))}
                    style={sliderStyles}
                    aria-label="Volume level"
                  />
                  <span style={valueStyles}>{localSettings.volume}%</span>
                </div>
              </div>
            </div>

            {/* Display Section */}
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>🎨 Display</h3>

              <div style={settingRowStyles}>
                <label style={labelStyles}>Brightness</label>
                <div style={sliderContainerStyles}>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={localSettings.brightness}
                    onChange={(e) => handleChange('brightness', parseInt(e.target.value))}
                    style={sliderStyles}
                    aria-label="Brightness level"
                  />
                  <span style={valueStyles}>{localSettings.brightness}%</span>
                </div>
              </div>

              <Checkbox
                label="Dark Mode"
                helperText="Easier on eyes in dark warehouse"
                checked={localSettings.darkMode}
                onChange={(e) => handleChange('darkMode', e.target.checked)}
                size="lg"
              />
            </div>

            {/* System Section */}
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>⚙️ System</h3>

              <div style={settingRowStyles}>
                <label style={labelStyles}>Language</label>
                <select
                  value={localSettings.language}
                  onChange={(e) => handleChange('language', e.target.value as any)}
                  style={{
                    padding: spacing.md,
                    fontSize: typography.fontSize.base,
                    border: `2px solid ${colors.secondary}`,
                    borderRadius: 4,
                    backgroundColor: colors.backgroundWhite,
                    color: colors.textDark,
                    height: '50px',
                    cursor: 'pointer',
                  }}
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                </select>
              </div>
            </div>

            {/* Danger Zone */}
            <div style={{
              ...sectionStyles,
              borderLeft: `4px solid ${colors.error}`,
            }}>
              <h3 style={{ ...sectionTitleStyles, color: colors.error }}>⚠️ Danger Zone</h3>
              <p style={{ fontSize: typography.fontSize.sm, color: colors.textGray, margin: 0 }}>
                Reset all settings to factory defaults. This action cannot be undone.
              </p>
            </div>
          </Content>

          <Actions spacing="compact">
            {hasChanges && (
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => {
                  setLocalSettings(settings);
                  setHasChanges(false);
                }}
              >
                DISCARD CHANGES
              </Button>
            )}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleSave}
              disabled={!hasChanges}
            >
              {hasChanges ? '💾 SAVE CHANGES' : '✓ SAVED'}
            </Button>
            <Button
              variant="destructive"
              size="md"
              fullWidth
              onClick={handleReset}
            >
              RESET TO DEFAULT
            </Button>
            {onBack && (
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={onBack}
              >
                ← BACK
              </Button>
            )}
          </Actions>
        </Layout>
      </div>
    );
  }
);

SettingsPage.displayName = 'SettingsPage';
