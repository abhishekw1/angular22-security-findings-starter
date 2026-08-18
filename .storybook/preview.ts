import type { Preview } from '@storybook/angular';

const preview: Preview = {
  parameters: {
    a11y: { test: 'error' },
    backgrounds: {
      default: 'dashboard',
      values: [{ name: 'dashboard', value: '#020617' }],
    },
  },
};

export default preview;
