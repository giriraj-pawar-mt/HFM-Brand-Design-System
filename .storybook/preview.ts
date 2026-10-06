import type { Preview } from '@storybook/react';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      viewports: {
        tc501: {
          name: 'Zebra TC501 (4.3")',
          styles: {
            width: '720px',
            height: '1280px',
          },
          type: 'mobile',
        },
      },
      defaultViewport: 'tc501',
    },
  },
};

export default preview;
