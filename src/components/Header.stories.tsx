import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { HeaderApp, SyncStatusIndicator, SideMenu } from './Header';
import { SettingsPage, type DeviceSettings } from './Settings';
import { Layout, Header, Content, Actions } from './Layout';
import { CategoryMenu } from './Menu';
import { Button } from './Button';

const meta = {
  title: 'Components/Header & Navigation',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

// Sync Status Indicator Stories
export const SyncOnline: StoryObj = {
  render: () => (
    <SyncStatusIndicator status="online" lastSyncTime="Just now" />
  ),
};

export const SyncOffline: StoryObj = {
  render: () => (
    <SyncStatusIndicator status="offline" lastSyncTime="15 min ago" />
  ),
};

export const SyncSyncing: StoryObj = {
  render: () => (
    <SyncStatusIndicator status="syncing" lastSyncTime="In progress..." />
  ),
};

export const SyncError: StoryObj = {
  render: () => (
    <SyncStatusIndicator status="error" lastSyncTime="Failed" />
  ),
};

// Header Component Stories
export const HeaderWithOnlineStatus: StoryObj = {
  render: () => (
    <HeaderApp
      logo="🌾"
      appName="Harris Farm"
      syncStatus="online"
      lastSyncTime="Just now"
    />
  ),
};

export const HeaderWithOfflineStatus: StoryObj = {
  render: () => (
    <HeaderApp
      logo="🌾"
      appName="Harris Farm"
      syncStatus="offline"
      lastSyncTime="2 min ago"
    />
  ),
};

export const HeaderWithSyncingStatus: StoryObj = {
  render: () => (
    <HeaderApp
      logo="🌾"
      appName="Harris Farm"
      syncStatus="syncing"
      lastSyncTime="Uploading..."
    />
  ),
};

// Side Menu Stories
export const SideMenuExample: StoryObj = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <SideMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        userName="John Smith"
        deviceId="TC501-A42"
        appVersion="1.0.0"
        items={[
          {
            id: 'home',
            label: 'Home',
            icon: '🏠',
            onClick: () => console.log('Home'),
          },
          {
            id: 'tasks',
            label: 'My Tasks',
            icon: '📋',
            onClick: () => console.log('Tasks'),
          },
          {
            id: 'sync',
            label: 'Sync History',
            icon: '📊',
            onClick: () => console.log('Sync'),
          },
          {
            id: 'settings',
            label: 'Settings',
            icon: '⚙️',
            onClick: () => console.log('Settings'),
          },
          {
            id: 'logout',
            label: 'Logout',
            icon: '🚪',
            variant: 'destructive',
            onClick: () => console.log('Logout'),
          },
        ]}
      />
    );
  },
};

// Full App Header with Menu
const AppWithHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');

  const handleMenuSelect = (screen: string) => {
    setCurrentScreen(screen);
    setMenuOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <HeaderApp
        logo="🌾"
        appName="Harris Farm"
        syncStatus="online"
        lastSyncTime="Just now"
        menuOpen={menuOpen}
        onMenuClick={() => setMenuOpen(!menuOpen)}
      />

      <SideMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        userName="John Smith"
        deviceId="TC501-A42"
        appVersion="1.0.0"
        items={[
          {
            id: 'home',
            label: 'Home',
            icon: '🏠',
            onClick: () => handleMenuSelect('home'),
          },
          {
            id: 'tasks',
            label: 'My Tasks',
            icon: '📋',
            onClick: () => handleMenuSelect('tasks'),
          },
          {
            id: 'settings',
            label: 'Settings',
            icon: '⚙️',
            onClick: () => handleMenuSelect('settings'),
          },
          {
            id: 'logout',
            label: 'Logout',
            icon: '🚪',
            variant: 'destructive',
            onClick: () => handleMenuSelect('home'),
          },
        ]}
      />

      <div style={{ flex: 1, overflow: 'auto' }}>
        {currentScreen === 'home' && (
          <Layout>
            <Header
              title="Select Your Task"
              subtitle="What would you like to do?"
            />
            <Content>
              <div style={{
                padding: '20px',
                textAlign: 'center',
                color: '#7f8c8d',
              }}>
                <p>Select a task from the menu above or click the menu button (☰)</p>
              </div>
            </Content>
          </Layout>
        )}
        {currentScreen === 'tasks' && (
          <Layout>
            <Header
              title="My Tasks"
              subtitle="Available tasks"
            />
            <Content>
              <CategoryMenu
                title="SELECT TASK TYPE"
                categories={[
                  {
                    id: 'picking',
                    name: 'PICKING',
                    icon: '📦',
                    itemCount: 12,
                    estimatedTime: 15,
                    shortcutKey: 'P',
                  },
                  {
                    id: 'stockcheck',
                    name: 'STOCK CHECK',
                    icon: '✓',
                    itemCount: 8,
                    estimatedTime: 10,
                    shortcutKey: 'S',
                  },
                ]}
                onSelect={() => {}}
              />
            </Content>
          </Layout>
        )}
        {currentScreen === 'settings' && (
          <SettingsPage
            settings={{
              deviceId: 'TC501-A42',
              deviceName: 'Handheld #42',
              userName: 'John Smith',
              autoSync: true,
              hapticEnabled: true,
              audioEnabled: true,
              darkMode: false,
              volume: 75,
              brightness: 90,
              language: 'en',
            }}
            onSettingsChange={(settings) => console.log('Settings updated:', settings)}
            onBack={() => handleMenuSelect('home')}
          />
        )}
      </div>
    </div>
  );
};

export const FullAppExample: StoryObj = {
  render: () => <AppWithHeader />,
};

// Settings Page Stories
const DefaultSettings: DeviceSettings = {
  deviceId: 'TC501-A42',
  deviceName: 'Handheld Unit #42',
  userName: 'John Smith',
  autoSync: true,
  hapticEnabled: true,
  audioEnabled: true,
  darkMode: false,
  volume: 75,
  brightness: 90,
  language: 'en',
};

export const SettingsPageDefault: StoryObj = {
  render: () => (
    <SettingsPage
      settings={DefaultSettings}
      onSettingsChange={(settings) => console.log('Updated:', settings)}
      onReset={() => console.log('Reset to defaults')}
    />
  ),
};

export const SettingsPageWithChanges: StoryObj = {
  render: () => {
    const [settings, setSettings] = useState<DeviceSettings>({
      ...DefaultSettings,
      volume: 50,
      brightness: 60,
    });

    return (
      <SettingsPage
        settings={settings}
        onSettingsChange={(s) => {
          setSettings(s);
          console.log('Settings saved:', s);
        }}
        onReset={() => setSettings(DefaultSettings)}
      />
    );
  },
};

// Responsive Header Layout
export const ResponsiveLayout: StoryObj = {
  render: () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [syncStatus, setSyncStatus] = useState<'online' | 'offline' | 'syncing' | 'error'>('online');

    return (
      <div>
        <HeaderApp
          logo="🌾"
          appName="Harris Farm Retail"
          syncStatus={syncStatus}
          lastSyncTime="Just now"
          menuOpen={menuOpen}
          onMenuClick={() => setMenuOpen(!menuOpen)}
          showSync={true}
        />

        <SideMenu
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          userName="Maria Garcia"
          deviceId="TC501-B15"
          appVersion="1.0.0"
          items={[
            {
              id: 'home',
              label: 'Dashboard',
              icon: '📊',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'tasks',
              label: 'Active Tasks',
              icon: '📋',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'inventory',
              label: 'Inventory',
              icon: '📦',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'reports',
              label: 'Reports',
              icon: '📈',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'settings',
              label: 'Settings',
              icon: '⚙️',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'support',
              label: 'Help & Support',
              icon: '❓',
              onClick: () => setMenuOpen(false),
            },
            {
              id: 'logout',
              label: 'Sign Out',
              icon: '🚪',
              variant: 'destructive',
              onClick: () => setMenuOpen(false),
            },
          ]}
        />

        <Layout>
          <Header
            title="Dashboard"
            subtitle="Welcome back, Maria"
          />
          <Content>
            <div style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}>
              <div style={{
                padding: '16px',
                backgroundColor: '#ecf0f1',
                borderRadius: '4px',
              }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 'bold' }}>
                  Sync Status
                </h3>
                <select
                  value={syncStatus}
                  onChange={(e) => setSyncStatus(e.target.value as any)}
                  style={{
                    padding: '8px',
                    fontSize: '12px',
                    borderRadius: '4px',
                    border: '1px solid #bdc3c7',
                  }}
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                  <option value="syncing">Syncing</option>
                  <option value="error">Error</option>
                </select>
              </div>

              <p style={{ color: '#7f8c8d', fontSize: '12px' }}>
                Click the menu button (☰) to open the navigation menu.
              </p>
            </div>
          </Content>
        </Layout>
      </div>
    );
  },
};
