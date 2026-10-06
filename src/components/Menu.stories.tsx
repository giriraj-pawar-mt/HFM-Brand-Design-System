import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Menu, MenuItem, CategoryMenu, ActionMenu } from './Menu';
import { Layout, Header, Content, Actions } from './Layout';
import { Button } from './Button';

const meta = {
  title: 'Components/Menu',
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

// Individual MenuItem
export const MenuItemExample: StoryObj = {
  render: () => (
    <MenuItem
      id="picking"
      label="PICKING"
      icon="📦"
      description="Aisles 1-3, 12 items"
      shortcutKey="P"
      metadata={{
        count: 12,
        time: 15,
      }}
      onSelect={() => console.log('Selected: Picking')}
    />
  ),
};

export const MenuItemSelected: StoryObj = {
  render: () => (
    <MenuItem
      id="picking"
      label="PICKING"
      icon="📦"
      description="Aisles 1-3, 12 items"
      shortcutKey="P"
      metadata={{
        count: 12,
        time: 15,
      }}
      selected={true}
      onSelect={() => {}}
    />
  ),
};

export const MenuItemDisabled: StoryObj = {
  render: () => (
    <MenuItem
      id="receiving"
      label="RECEIVING"
      icon="📥"
      description="Dock A (in progress)"
      disabled={true}
      metadata={{
        status: 'IN PROGRESS',
      }}
      onSelect={() => {}}
    />
  ),
};

// Basic Menu with multiple items
export const BasicMenu: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState('picking');

    const items = [
      {
        id: 'picking',
        label: 'PICKING',
        icon: '📦',
        description: 'Aisles 1-3',
        shortcutKey: 'P',
        metadata: { count: 12, time: 15 },
        onSelect: () => setSelected('picking'),
      },
      {
        id: 'stockcheck',
        label: 'STOCK CHECK',
        icon: '✓',
        description: 'Aisles 4-6',
        shortcutKey: 'S',
        metadata: { count: 8, time: 10 },
        onSelect: () => setSelected('stockcheck'),
      },
      {
        id: 'receiving',
        label: 'RECEIVING',
        icon: '📥',
        description: 'Dock A',
        shortcutKey: 'R',
        metadata: { count: 5, hint: '2 pallets' },
        onSelect: () => setSelected('receiving'),
      },
    ];

    return (
      <Menu
        title="SELECT TASK TYPE"
        items={items}
        selectedId={selected}
        onSelect={setSelected}
        size="lg"
      />
    );
  },
};

// CategoryMenu - Task selection
export const TaskSelectionMenu: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState('picking');

    return (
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
          {
            id: 'receiving',
            name: 'RECEIVING',
            icon: '📥',
            itemCount: 5,
            estimatedTime: 20,
            shortcutKey: 'R',
          },
          {
            id: 'deli',
            name: 'DELI ORDERS',
            icon: '🍗',
            itemCount: 3,
            estimatedTime: 25,
            shortcutKey: 'D',
          },
        ]}
        selectedId={selected}
        onSelect={setSelected}
      />
    );
  },
};

// ActionMenu - Status/action selection
export const GoodsReceiptMenu: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState('accept');

    return (
      <ActionMenu
        title="PALLET #4521 - Action?"
        actions={[
          {
            id: 'accept',
            label: 'ACCEPT PALLET',
            icon: '✓',
            variant: 'primary',
            description: 'Confirm delivery, update stock',
            shortcutKey: 'A',
          },
          {
            id: 'inspect',
            label: 'INSPECT FIRST',
            icon: '🔍',
            variant: 'secondary',
            description: 'Quality check required',
            shortcutKey: 'I',
          },
          {
            id: 'reject',
            label: 'REJECT PALLET',
            icon: '✕',
            variant: 'destructive',
            description: 'Alert supervisor',
            shortcutKey: 'R',
          },
        ]}
        selectedId={selected}
        onSelect={setSelected}
      />
    );
  },
};

// Full page workflow - Task selection screen
const TaskSelectionWorkflow = () => {
  const [selected, setSelected] = useState('');

  return (
    <Layout>
      <Header
        title="HARRIS FARM - HANDHELD"
        subtitle="Select your task"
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
            {
              id: 'receiving',
              name: 'RECEIVING',
              icon: '📥',
              itemCount: 5,
              estimatedTime: 20,
              shortcutKey: 'R',
            },
            {
              id: 'deli',
              name: 'DELI ORDERS',
              icon: '🍗',
              itemCount: 3,
              estimatedTime: 25,
              shortcutKey: 'D',
            },
          ]}
          selectedId={selected}
          onSelect={setSelected}
        />
      </Content>
      <Actions>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!selected}
        >
          START TASK
        </Button>
      </Actions>
    </Layout>
  );
};

export const FullTaskSelection: StoryObj = {
  render: () => <TaskSelectionWorkflow />,
};

// Full page workflow - Goods receipt decision
const GoodsReceiptWorkflow = () => {
  const [selected, setSelected] = useState('accept');

  return (
    <Layout>
      <Header
        title="GOODS RECEIPT"
        subtitle="Order #4521 | ABC Produce"
      />
      <Content>
        <div style={{
          padding: '16px',
          backgroundColor: '#ecf0f1',
          borderRadius: '4px',
          marginBottom: '24px',
        }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 'bold' }}>
            Contents:
          </h3>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px' }}>
            <li>240× Tomatoes (Grade A)</li>
            <li>180× Lettuce (Organic)</li>
            <li>Status: Requires inspection</li>
          </ul>
        </div>

        <ActionMenu
          title="Action?"
          actions={[
            {
              id: 'accept',
              label: 'ACCEPT PALLET',
              icon: '✓',
              variant: 'primary',
              description: 'Confirm delivery',
              shortcutKey: 'A',
            },
            {
              id: 'inspect',
              label: 'INSPECT FIRST',
              icon: '🔍',
              variant: 'secondary',
              description: 'Quality check',
              shortcutKey: 'I',
            },
            {
              id: 'reject',
              label: 'REJECT PALLET',
              icon: '✕',
              variant: 'destructive',
              description: 'Alert supervisor',
              shortcutKey: 'R',
            },
          ]}
          selectedId={selected}
          onSelect={setSelected}
        />
      </Content>
      <Actions>
        <Button variant="primary" size="lg" fullWidth>
          {selected === 'accept'
            ? '✓ ACCEPT'
            : selected === 'inspect'
            ? '🔍 INSPECT'
            : '✕ REJECT'}
        </Button>
      </Actions>
    </Layout>
  );
};

export const FullGoodsReceipt: StoryObj = {
  render: () => <GoodsReceiptWorkflow />,
};

// Menu with many items (scrollable)
export const ScrollableMenu: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState('');

    const items = Array.from({ length: 12 }, (_, i) => ({
      id: `item-${i}`,
      label: `ITEM ${i + 1}`,
      icon: '📍',
      description: `Location ${String.fromCharCode(65 + i)}-${i + 1}`,
      metadata: { count: Math.floor(Math.random() * 20) + 5 },
      onSelect: () => setSelected(`item-${i}`),
    }));

    return (
      <Menu
        title="SELECT LOCATION"
        items={items}
        selectedId={selected}
        onSelect={setSelected}
        size="lg"
        maxHeight="400px"
      />
    );
  },
};

// Keyboard shortcuts demo
export const KeyboardShortcutsDemo: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState('');
    const [feedback, setFeedback] = useState('');

    const handleSelect = (id: string) => {
      setSelected(id);
      setFeedback(`Selected: ${id} (try pressing P, S, R, or D keys)`);
      setTimeout(() => setFeedback(''), 3000);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {feedback && (
          <div style={{
            padding: '12px',
            backgroundColor: '#d5f4e6',
            border: '2px solid #27ae60',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: 'bold',
            color: '#27ae60',
          }}>
            {feedback}
          </div>
        )}

        <CategoryMenu
          title="SELECT TASK (Try keyboard shortcuts)"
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
            {
              id: 'receiving',
              name: 'RECEIVING',
              icon: '📥',
              itemCount: 5,
              estimatedTime: 20,
              shortcutKey: 'R',
            },
            {
              id: 'deli',
              name: 'DELI ORDERS',
              icon: '🍗',
              itemCount: 3,
              estimatedTime: 25,
              shortcutKey: 'D',
            },
          ]}
          selectedId={selected}
          onSelect={handleSelect}
        />

        <div style={{
          padding: '12px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          fontSize: '12px',
          color: '#7f8c8d',
        }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>⌨️ Keyboard Shortcuts:</p>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>P - Picking</li>
            <li>S - Stock Check</li>
            <li>R - Receiving</li>
            <li>D - Deli Orders</li>
          </ul>
        </div>
      </div>
    );
  },
};
