import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Toast, ToastContainer, ToastProvider, useToast } from './Toast';
import { Button } from './Button';

const meta = {
  title: 'Components/Toast',
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

// Individual Toast Stories
export const SuccessToast: StoryObj = {
  render: () => (
    <Toast
      id="1"
      type="success"
      title="Order Complete"
      message="Order #5421 has been received and processed successfully"
      onClose={() => {}}
    />
  ),
};

export const ErrorToast: StoryObj = {
  render: () => (
    <Toast
      id="1"
      type="error"
      title="Scan Failed"
      message="Item not found in inventory. Try scanning again or enter manually."
      onClose={() => {}}
    />
  ),
};

export const WarningToast: StoryObj = {
  render: () => (
    <Toast
      id="1"
      type="warning"
      title="Low Stock"
      message="Only 5 items remaining for this product"
      onClose={() => {}}
    />
  ),
};

export const InfoToast: StoryObj = {
  render: () => (
    <Toast
      id="1"
      type="info"
      title="Sync in Progress"
      message="Uploading data to server..."
      onClose={() => {}}
    />
  ),
};

// Toast without title
export const ToastSimple: StoryObj = {
  render: () => (
    <Toast
      id="1"
      type="success"
      message="✓ Task completed successfully"
      onClose={() => {}}
    />
  ),
};

// Toast Container with multiple toasts
export const ToastContainerExample: StoryObj = {
  render: () => {
    const [toasts, setToasts] = useState([
      {
        id: '1',
        type: 'success' as const,
        title: 'Stocktake Complete',
        message: 'Aisle 3B: 47 items verified',
        duration: 0,
      },
      {
        id: '2',
        type: 'warning' as const,
        title: 'Temperature Alert',
        message: 'Cold room temperature below threshold',
        duration: 0,
      },
      {
        id: '3',
        type: 'error' as const,
        title: 'Network Error',
        message: 'Unable to sync data. Will retry when connection restored.',
        duration: 0,
      },
    ]);

    return (
      <div style={{ height: '600px', position: 'relative', border: '1px dashed #bdc3c7', borderRadius: '4px' }}>
        <div style={{ padding: '20px', color: '#7f8c8d', fontSize: '12px' }}>
          Fixed position container demo (see below)
        </div>
        <ToastContainer
          toasts={toasts}
          onRemove={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
          position="bottom"
        />
      </div>
    );
  },
};

// Interactive Toast with useToast hook
const ToastDemoContent = () => {
  const toast = useToast();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => toast.success('Order received!', 'Success')}
      >
        Show Success
      </Button>
      <Button
        variant="destructive"
        size="lg"
        fullWidth
        onClick={() => toast.error('Barcode not found', 'Error')}
      >
        Show Error
      </Button>
      <Button
        variant="secondary"
        size="lg"
        fullWidth
        onClick={() => toast.warning('Low inventory', 'Warning')}
      >
        Show Warning
      </Button>
      <Button
        variant="secondary"
        size="lg"
        fullWidth
        onClick={() => toast.info('Syncing data...', 'Info')}
      >
        Show Info
      </Button>
    </div>
  );
};

export const WithUseToastHook: StoryObj = {
  render: () => (
    <ToastProvider>
      <ToastDemoContent />
    </ToastProvider>
  ),
};

// Real-world workflow examples
const WorkflowExample = () => {
  const toast = useToast();
  const [itemScanned, setItemScanned] = useState(0);

  const handleScan = () => {
    const newCount = itemScanned + 1;
    setItemScanned(newCount);

    if (newCount % 10 === 0 && newCount > 0) {
      toast.info(`Scanned ${newCount} items`, 'Progress', 2000);
    }
  };

  const handleComplete = () => {
    toast.success('Stocktake complete! 47 items verified', 'Task Complete', 4000);
    setItemScanned(0);
  };

  const handleError = () => {
    toast.error('Item not recognized. Try again or scan manually', 'Scan Failed', 5000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '400px' }}>
      <div style={{
        padding: '16px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60' }}>
          {itemScanned}
        </div>
        <div style={{ fontSize: '12px', color: '#7f8c8d' }}>
          Items scanned
        </div>
      </div>

      <Button variant="primary" size="lg" fullWidth onClick={handleScan}>
        SCAN NEXT ITEM
      </Button>

      <Button
        variant="secondary"
        size="md"
        fullWidth
        onClick={handleError}
      >
        Simulate Error
      </Button>

      <Button
        variant="success"
        size="lg"
        fullWidth
        onClick={handleComplete}
        style={{ backgroundColor: '#27ae60', color: 'white', border: 'none' }}
      >
        COMPLETE TASK
      </Button>
    </div>
  );
};

export const StocktakeWorkflow: StoryObj = {
  render: () => (
    <ToastProvider>
      <WorkflowExample />
    </ToastProvider>
  ),
};

// Long-running operation example
const SyncExample = () => {
  const toast = useToast();
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    const syncId = toast.info('Uploading 47 items...', 'Sync Started', 0);

    // Simulate network delay
    setTimeout(() => {
      setSyncing(false);
      toast.success('Data uploaded and verified', 'Sync Complete', 5000);
    }, 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={handleSync}
        disabled={syncing}
      >
        {syncing ? '⏳ SYNCING...' : 'SYNC TO CLOUD'}
      </Button>

      <div style={{
        padding: '16px',
        backgroundColor: '#ecf0f1',
        borderRadius: '4px',
        fontSize: '12px',
        color: '#7f8c8d',
      }}>
        <p style={{ margin: 0, marginBottom: '8px' }}>
          📊 Toast Examples:
        </p>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li>Click button to see sync progress</li>
          <li>Toast auto-dismisses after completion</li>
          <li>Manual close (✕) available</li>
          <li>Accessible: role="alert" aria-live="polite"</li>
        </ul>
      </div>
    </div>
  );
};

export const SyncingExample: StoryObj = {
  render: () => (
    <ToastProvider>
      <SyncExample />
    </ToastProvider>
  ),
};
