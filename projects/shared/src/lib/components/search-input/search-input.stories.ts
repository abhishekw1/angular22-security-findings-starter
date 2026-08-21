import type { Meta, StoryObj } from '@storybook/angular';
import { SearchInput } from './search-input';

const meta: Meta<SearchInput> = {
  title: 'SearchInput',
  component: SearchInput,
  render: (args) => ({
    props: args,
    template: `
      <div class="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md">
        <app-search-input [clearSelection]="clearSelection"></app-search-input>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<SearchInput>;

export const Default: Story = {
  args: {
    clearSelection: false,
  },
};

export const Ready: Story = {
  args: {
    clearSelection: false,
  },
};

export const ClearedState: Story = {
  args: {
    clearSelection: true,
  },
};
