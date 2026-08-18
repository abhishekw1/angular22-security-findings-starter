import type { Meta, StoryObj } from '@storybook/angular';
import { App } from './app';

const meta: Meta<App> = {
  title: 'Assessment/Starter',
  component: App,
};

export default meta;
type Story = StoryObj<App>;

export const Ready: Story = {};
