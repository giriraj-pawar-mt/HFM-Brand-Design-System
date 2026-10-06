import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TextInput } from './TextInput';
import { NumberInput } from './NumberInput';
import { Checkbox, CheckboxGroup } from './Checkbox';
import { Radio, RadioGroup } from './Radio';

const meta = {
  title: 'Components/Inputs',
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

// TextInput Stories
export const TextInputBasic: StoryObj = {
  render: () => (
    <TextInput
      label="Item Name"
      placeholder="Enter item name"
      helperText="e.g., Widget A, Product B"
    />
  ),
};

export const TextInputLarge: StoryObj = {
  render: () => (
    <TextInput
      label="Location"
      size="lg"
      placeholder="Enter location"
      helperText="e.g., Aisle 3B, Dock A"
    />
  ),
};

export const TextInputWithError: StoryObj = {
  render: () => (
    <TextInput
      label="Barcode"
      error="Barcode not recognized"
      placeholder="Scan barcode"
    />
  ),
};

export const TextInputDisabled: StoryObj = {
  render: () => (
    <TextInput
      label="Item ID"
      value="12345"
      disabled
    />
  ),
};

// NumberInput Stories
export const NumberInputBasic: StoryObj = {
  render: () => (
    <NumberInput
      label="Quantity"
      min={0}
      max={999}
      step={1}
      placeholder="0"
    />
  ),
};

export const NumberInputLarge: StoryObj = {
  render: () => (
    <NumberInput
      label="Items Scanned"
      size="lg"
      min={0}
      step={1}
      defaultValue={23}
      helperText="Expected: 47"
    />
  ),
};

export const NumberInputWithError: StoryObj = {
  render: () => (
    <NumberInput
      label="Quantity"
      error="Quantity exceeds available stock"
      value={150}
      max={100}
    />
  ),
};

// Checkbox Stories
export const CheckboxBasic: StoryObj = {
  render: () => (
    <Checkbox
      label="Accept order"
      value="accept"
    />
  ),
};

export const CheckboxWithHelper: StoryObj = {
  render: () => (
    <Checkbox
      label="Verify all items"
      helperText="Confirm that all items are present and correct"
      value="verify"
    />
  ),
};

export const CheckboxDisabled: StoryObj = {
  render: () => (
    <Checkbox
      label="Processing"
      disabled
      checked
      value="processing"
    />
  ),
};

export const CheckboxGroupExample: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);

    return (
      <CheckboxGroup
        label="Quality Checks"
        options={[
          { value: 'appearance', label: 'Appearance OK', helperText: 'No visible damage' },
          { value: 'count', label: 'Count matches', helperText: 'All items present' },
          { value: 'temperature', label: 'Temperature OK', helperText: 'Product at correct temp' },
          { value: 'packaging', label: 'Packaging intact', helperText: 'No open or torn packages' },
        ]}
        value={selected}
        onChange={setSelected}
        size="lg"
      />
    );
  },
};

// Radio Stories
export const RadioBasic: StoryObj = {
  render: () => (
    <Radio
      name="action"
      label="Accept"
      value="accept"
    />
  ),
};

export const RadioWithHelper: StoryObj = {
  render: () => (
    <Radio
      name="status"
      label="Ready for Pickup"
      helperText="Order #547 is prepared and ready"
      value="ready"
    />
  ),
};

export const RadioDisabled: StoryObj = {
  render: () => (
    <Radio
      name="status"
      label="Processing"
      disabled
      value="processing"
    />
  ),
};

export const RadioGroupExample: StoryObj = {
  render: () => {
    const [selected, setSelected] = useState<string>('accept');

    return (
      <RadioGroup
        label="Goods Receipt Action"
        name="receipt-action"
        value={selected}
        onChange={setSelected}
        options={[
          { value: 'accept', label: 'ACCEPT PALLET', helperText: 'Confirm delivery and update stock' },
          { value: 'inspect', label: 'INSPECT FIRST', helperText: 'Quality check required' },
          { value: 'reject', label: 'REJECT PALLET', helperText: 'Alert supervisor' },
        ]}
        size="lg"
      />
    );
  },
};

// Full Form Example
export const CompleteFormExample: StoryObj = {
  render: () => {
    const [formData, setFormData] = useState({
      itemName: '',
      quantity: '',
      quality: [],
      action: 'accept',
      notes: '',
    });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '600px' }}>
        <TextInput
          label="Item Name"
          value={formData.itemName}
          onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
          placeholder="Enter item name"
          size="lg"
          fullWidth
        />

        <NumberInput
          label="Quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          min={0}
          max={999}
          size="lg"
          fullWidth
        />

        <CheckboxGroup
          label="Quality Checks"
          options={[
            { value: 'appearance', label: 'Appearance OK' },
            { value: 'count', label: 'Count matches' },
            { value: 'temperature', label: 'Temperature OK' },
          ]}
          value={formData.quality}
          onChange={(quality) => setFormData({ ...formData, quality })}
          size="lg"
        />

        <RadioGroup
          label="Action"
          name="action"
          options={[
            { value: 'accept', label: 'Accept' },
            { value: 'hold', label: 'Hold for inspection' },
            { value: 'reject', label: 'Reject' },
          ]}
          value={formData.action}
          onChange={(action) => setFormData({ ...formData, action })}
          size="lg"
        />

        <TextInput
          label="Notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Add any notes..."
          size="md"
          fullWidth
        />

        <div style={{
          padding: '16px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          fontSize: '13px',
          fontFamily: 'monospace',
          color: '#7f8c8d',
        }}>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </div>
      </div>
    );
  },
};
