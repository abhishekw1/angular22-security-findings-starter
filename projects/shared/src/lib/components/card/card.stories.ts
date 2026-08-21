import type { Meta, StoryObj } from '@storybook/angular';
import { Card } from './card';

const meta: Meta<Card> = {
  title: 'Card',
  component: Card,
};

export default meta;
type Story = StoryObj<Card>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <app-card>
        <h3 class="text-white font-bold text-xl">Card Title</h3>
        <p class="text-slate-300">This is sample content projected inside the card component.</p>
      </app-card>
    `,
  }),
};

export const Ready: Story = {
  render: (args) => ({
    props: args,
    template: `
      <app-card>
        <h3 class="text-white font-bold text-xl">Card Title</h3>
        <p class="text-slate-300">This is sample content projected inside the card component.</p>
      </app-card>
    `,
  }),
};

export const WithHeaderAndActions: Story = {
  render: (args) => ({
    props: args,
    template: `
      <app-card>
        <div class="flex justify-between items-center">
          <h3 class="text-white font-bold text-xl">Filters</h3>
          <button type="button" class="bg-amber-50 text-black px-3 py-1.5 rounded-md font-medium text-sm">
            Clear Filters
          </button>
        </div>
        <div class="text-slate-300">
          Filter inputs or details content goes here...
        </div>
      </app-card>
    `,
  }),
};
