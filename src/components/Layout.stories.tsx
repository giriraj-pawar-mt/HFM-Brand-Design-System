import type { Meta, StoryObj } from '@storybook/react';
import { Layout, Header, Content, SecondaryInfo, Actions } from './Layout';
import { Button } from './Button';
import { Card, CardTitle, CardContent } from './Card';

const meta = {
  title: 'Components/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Layout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StocktakeScreen: Story = {
  render: () => (
    <Layout>
      <Header
        title="STOCKTAKE: Aisle 3B"
        subtitle="Status: Ready"
      />
      <Content>
        <Card variant="elevated">
          <CardTitle>SCANNED: 23 items</CardTitle>
          <CardContent>
            <div style={{ marginTop: '12px', fontSize: '14px' }}>
              <p style={{ marginBottom: '8px' }}>Expected: 47</p>
              <p>Variance: -24</p>
            </div>
          </CardContent>
        </Card>
        <div style={{ marginTop: '24px', fontSize: '14px' }}>
          <p style={{ marginBottom: '4px' }}>Last: Widget A</p>
          <p style={{ color: '#7f8c8d' }}>Time: 14:32</p>
        </div>
      </Content>
      <SecondaryInfo>
        <p style={{ fontSize: '12px', marginBottom: '4px' }}>5 items remaining</p>
        <p style={{ fontSize: '10px', color: '#bdc3c7' }}>Press SCAN button or tap below →</p>
      </SecondaryInfo>
      <Actions>
        <Button variant="primary" size="lg" fullWidth>
          SCAN NEXT ITEM
        </Button>
      </Actions>
    </Layout>
  ),
};

export const DataEntryScreen: Story = {
  render: () => (
    <Layout>
      <Header title="ENTER QUANTITY" />
      <Content>
        <Card variant="elevated">
          <div style={{
            fontSize: '24px',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            textAlign: 'center',
            padding: '24px',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            letterSpacing: '8px',
          }}>
            _ _ _ _
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '8px',
            marginTop: '20px',
          }}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '◄', 'C', '.'].map((num) => (
              <button
                key={num}
                style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  border: '1px solid #bdc3c7',
                  borderRadius: '4px',
                  backgroundColor: '#ffffff',
                  cursor: 'pointer',
                  aspectRatio: '1',
                }}
              >
                {num}
              </button>
            ))}
          </div>
        </Card>
      </Content>
      <Actions>
        <Button variant="primary" size="lg" fullWidth>
          ✓ CONFIRM
        </Button>
      </Actions>
    </Layout>
  ),
};

export const ConfirmationModal: Story = {
  render: () => (
    <Layout>
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}>
        <Card variant="elevated" style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '24px', marginBottom: '12px' }}>⚠</div>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0, marginBottom: '12px' }}>
              CONFIRM ACTION
            </h2>
            <p style={{ fontSize: '14px', color: '#7f8c8d', margin: 0 }}>
              Discard this order?
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Button variant="secondary" size="lg" fullWidth>
              NO, GO BACK
            </Button>
            <Button variant="destructive" size="lg" fullWidth>
              YES, DISCARD
            </Button>
          </div>
        </Card>
      </div>
    </Layout>
  ),
};

export const TaskCompleteScreen: Story = {
  render: () => (
    <Layout>
      <Content style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>
            TASK COMPLETE
          </h1>
          <p style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '24px' }}>
            Order #5421 received
          </p>
          <Card>
            <div style={{ fontSize: '12px', color: '#7f8c8d', textAlign: 'left' }}>
              <p style={{ marginBottom: '8px' }}>Scanned: 47 items</p>
              <p style={{ marginBottom: '8px' }}>Time: 12:45</p>
              <p>Location: Aisle 3B</p>
            </div>
          </Card>
        </div>
      </Content>
      <Actions>
        <Button variant="primary" size="lg" fullWidth>
          ✓ CONTINUE
        </Button>
      </Actions>
    </Layout>
  ),
};
