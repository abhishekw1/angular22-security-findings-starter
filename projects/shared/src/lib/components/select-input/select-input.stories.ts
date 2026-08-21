import type { Meta, StoryObj } from '@storybook/angular';
import { SelectInput } from './select-input';
import { SEVERITY_OPTIONS, FINDING_STATUS_OPTIONS, SORT_OPTIONS } from '../../core/finding.models';

const meta: Meta<SelectInput> = {
  title: 'SelectInput',
  component: SelectInput,
  render: (args) => ({
    props: args,
    template: `
      <div class="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-xs">
        <app-select-input
          [label]="label"
          [options]="options"
          [clearSelection]="clearSelection"
        ></app-select-input>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<SelectInput>;

export const Default: Story = {
  args: {
    label: 'Severity',
    options: SEVERITY_OPTIONS,
    clearSelection: false,
  },
};

export const Ready: Story = {
  args: {
    label: 'Severity',
    options: SEVERITY_OPTIONS,
    clearSelection: false,
  },
};

export const SeverityDropdown: Story = {
  args: {
    label: 'Severity',
    options: SEVERITY_OPTIONS,
    clearSelection: false,
  },
};

export const StatusDropdown: Story = {
  args: {
    label: 'Status',
    options: FINDING_STATUS_OPTIONS,
    clearSelection: false,
  },
};

export const SortDropdown: Story = {
  args: {
    label: 'Sort',
    options: SORT_OPTIONS,
    clearSelection: false,
  },
};

export const ClearedSelection: Story = {
  args: {
    label: 'Severity',
    options: SEVERITY_OPTIONS,
    clearSelection: true,
  },
};
