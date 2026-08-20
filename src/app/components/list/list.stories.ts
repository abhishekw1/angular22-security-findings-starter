import type { Meta, StoryObj } from '@storybook/angular';
import { List } from './list';
import { Finding } from '../../core/finding.models';

const mockFindings: Finding[] = [
  {
    id: 'FIND-101',
    title: 'Unauthenticated Remote Code Execution',
    severity: 'critical',
    status: 'open',
    asset: 'auth-service.prod.net',
    description: 'Critical RCE vulnerability in input parser.',
    updatedAt: new Date('2026-08-19T14:30:00Z'),
  },
  {
    id: 'FIND-102',
    title: 'SQL Injection in Analytics API',
    severity: 'high',
    status: 'triaged',
    asset: 'analytics-db.internal',
    description: 'SQL injection flaw in report query generator.',
    updatedAt: new Date('2026-08-18T11:20:00Z'),
  },
  {
    id: 'FIND-103',
    title: 'Cross-Site Scripting (XSS) in Comments',
    severity: 'medium',
    status: 'open',
    asset: 'portal.example.com',
    description: 'Stored XSS vulnerability in comment component.',
    updatedAt: new Date('2026-08-17T09:45:00Z'),
  },
  {
    id: 'FIND-104',
    title: 'Missing Security Headers on Static CDN',
    severity: 'low',
    status: 'resolved',
    asset: 'cdn.example.com',
    description: 'HSTS and CSP headers missing from static responses.',
    updatedAt: new Date('2026-08-15T16:00:00Z'),
  },
  {
    id: 'FIND-1071',
    title: 'Unauthenticated Remote Code Execution',
    severity: 'critical',
    status: 'open',
    asset: 'auth-service.prod.net',
    description: 'Critical RCE vulnerability in input parser.',
    updatedAt: new Date('2026-08-19T14:30:00Z'),
  },
  {
    id: 'FIND-1502',
    title: 'SQL Injection in Analytics API',
    severity: 'high',
    status: 'triaged',
    asset: 'analytics-db.internal',
    description: 'SQL injection flaw in report query generator.',
    updatedAt: new Date('2026-08-18T11:20:00Z'),
  },
  {
    id: 'FIND-10345',
    title: 'Cross-Site Scripting (XSS) in Comments',
    severity: 'medium',
    status: 'open',
    asset: 'portal.example.com',
    description: 'Stored XSS vulnerability in comment component.',
    updatedAt: new Date('2026-08-17T09:45:00Z'),
  },
  {
    id: 'FIND-1304',
    title: 'Missing Security Headers on Static CDN',
    severity: 'low',
    status: 'resolved',
    asset: 'cdn.example.com',
    description: 'HSTS and CSP headers missing from static responses.',
    updatedAt: new Date('2026-08-15T16:00:00Z'),
  },
  {
    id: 'FIND-1301',
    title: 'Unauthenticated Remote Code Execution',
    severity: 'critical',
    status: 'open',
    asset: 'auth-service.prod.net',
    description: 'Critical RCE vulnerability in input parser.',
    updatedAt: new Date('2026-08-19T14:30:00Z'),
  },
  {
    id: 'FIND-1042',
    title: 'SQL Injection in Analytics API',
    severity: 'high',
    status: 'triaged',
    asset: 'analytics-db.internal',
    description: 'SQL injection flaw in report query generator.',
    updatedAt: new Date('2026-08-18T11:20:00Z'),
  },
  {
    id: 'FIND-10233',
    title: 'Cross-Site Scripting (XSS) in Comments',
    severity: 'medium',
    status: 'open',
    asset: 'portal.example.com',
    description: 'Stored XSS vulnerability in comment component.',
    updatedAt: new Date('2026-08-17T09:45:00Z'),
  },
  {
    id: 'FIND-1042',
    title: 'Missing Security Headers on Static CDN',
    severity: 'low',
    status: 'resolved',
    asset: 'cdn.example.com',
    description: 'HSTS and CSP headers missing from static responses.',
    updatedAt: new Date('2026-08-15T16:00:00Z'),
  },
];

const meta: Meta<List> = {
  title: 'List',
  component: List,
  render: (args) => ({
    props: args,
    template: `
      <div class="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-2xl">
        <h3 class="text-white font-bold text-xl mb-4">Findings List</h3>
        <app-list [findingsArray]="findingsArray"></app-list>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<List>;

export const Default: Story = {
  args: {
    findingsArray: mockFindings,
  },
};

export const Ready: Story = {
  args: {
    findingsArray: mockFindings,
  },
};

export const Empty: Story = {
  args: {
    findingsArray: [],
  },
};
