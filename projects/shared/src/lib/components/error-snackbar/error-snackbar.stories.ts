import type { Meta, StoryObj } from '@storybook/angular';
import { ErrorSnackbar } from './error-snackbar';

const meta: Meta<ErrorSnackbar> = {
  title: 'ErrorSnackbar',
  component: ErrorSnackbar,
  render: (args) => ({
    props: args,
    template: `
      <div class="h-40 relative bg-slate-900 p-6 rounded-xl overflow-hidden">
        <app-error-snackbar [error]="error"></app-error-snackbar>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<ErrorSnackbar>;

export const Default: Story = {
  args: {
    error: 'Failed to load security findings from backend service.',
  },
};

export const NetworkError: Story = {
  args: {
    error: 'Network connection lost. Please check your internet connection.',
  },
};

export const ServerError: Story = {
  args: {
    error: 'HTTP 500 Internal Server Error: Unable to query database.',
  },
};

export const NoError: Story = {
  args: {
    error: null,
  },
};
