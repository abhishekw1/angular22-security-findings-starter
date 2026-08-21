import type { Meta, StoryObj } from '@storybook/angular';
import { Chart } from './chart';
import { SeverityCountMap } from '../../core/finding.models';

const sampleData: SeverityCountMap = {
  critical: 14,
  high: 32,
  medium: 58,
  low: 21,
};

const emptyData: SeverityCountMap = {
  critical: 0,
  high: 0,
  medium: 0,
  low: 0,
};

const meta: Meta<Chart> = {
  title: 'Chart',
  component: Chart,
  render: (args) => ({
    props: args,
    template: `
      <div class="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-2xl">
        <h3 class="text-white font-bold text-xl mb-4">Findings by severity</h3>
        <app-chart [data]="data" [selectedSeverity]="selectedSeverity"></app-chart>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<Chart>;

export const Default: Story = {
  args: {
    data: sampleData,
    selectedSeverity: null,
  },
};

export const SelectedCriticalSeverity: Story = {
  args: {
    data: sampleData,
    selectedSeverity: 'critical',
  },
};

export const SelectedHighSeverity: Story = {
  args: {
    data: sampleData,
    selectedSeverity: 'high',
  },
};

export const SelectedMediumSeverity: Story = {
  args: {
    data: sampleData,
    selectedSeverity: 'medium',
  },
};

export const SelectedLowSeverity: Story = {
  args: {
    data: sampleData,
    selectedSeverity: 'low',
  },
};

export const NoData: Story = {
  args: {
    data: emptyData,
    selectedSeverity: null,
  },
};
