import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['primary', 'secondary', 'destructive'],
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    children: 'SCAN ITEM',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
    children: 'Cancel',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    size: 'md',
    children: 'Delete',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    disabled: true,
    children: 'Disabled Button',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Button size="sm">Small (44px)</Button>
      <Button size="md">Medium (60px)</Button>
      <Button size="lg">Large (70px - Primary Action)</Button>
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    fullWidth: true,
    children: 'Full Width Button',
  },
};
