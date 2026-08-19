import type { Meta, StoryObj } from '@storybook/angular';
import { Header } from './header';

const meta: Meta<Header> = {
  title: 'Header',
  component: Header,
  argTypes: {
    streamStatus: {
      control: 'select',
      options: ['connected', 'reconnecting', 'error', 'disconnected'],
    },
  },
};

export default meta;
type Story = StoryObj<Header>;

export const Connected: Story = {
  args: {
    streamStatus: 'connected',
    streamErrorMessage: null,
  },
};

export const Ready: Story = {
  args: {
    streamStatus: 'connected',
    streamErrorMessage: null,
  },
};

export const Reconnecting: Story = {
  args: {
    streamStatus: 'reconnecting',
    streamErrorMessage: null,
  },
};

export const ConnectionError: Story = {
  args: {
    streamStatus: 'error',
    streamErrorMessage: 'Failed to establish WebSocket connection to server.',
  },
};

export const Disconnected: Story = {
  args: {
    streamStatus: 'disconnected',
    streamErrorMessage: null,
  },
};
